(()=>{var ed=0,Xc=1,td=2;var aa=1,nd=2,Ks=3,En=0,on=1,Ot=2,os=0,js=1,hi=2,$c=3,Yc=4,id=5;var ls=100,sd=101,rd=102,ad=103,od=104,ld=200,cd=201,hd=202,ud=203,Zc=204,Jc=205,dd=206,fd=207,pd=208,md=209,gd=210,vd=211,yd=212,xd=213,_d=214,ao=0,oo=1,lo=2,Fs=3,co=4,ho=5,uo=6,fo=7,Kc=0,bd=1,Md=2,$n=0,jc=1,Qc=2,eh=3,oa=4,th=5,nh=6,ih=7;var sh=300,cs=301,Qs=302,Wo=303,qo=304,Zi=1e3,Gn=1001,po=1002,qt=1003,Sd=1004;var la=1005;var rn=1006,Xo=1007;var ui=1008;var ln=1009,rh=1010,ah=1011,er=1012,$o=1013,On=1014,Tn=1015,kn=1016,Yo=1017,Zo=1018,hs=1020,oh=35902,lh=35899,ch=1021,hh=1022,Bn=1023,oi=1026,di=1027,Jo=1028,Ko=1029,Ni=1030,jo=1031;var Qo=1033,ca=33776,ha=33777,ua=33778,da=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,al=37496,ol=37488,ll=37489,fa=37490,cl=37491,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,vl=37815,yl=37816,xl=37817,_l=37818,bl=37819,Ml=37820,Sl=37821,wl=36492,El=36494,Tl=36495,Al=36283,Rl=36284,pa=36285,Cl=36286;var Tr=2300,mo=2301,so=2302,Nc=2303,Uc=2400,Fc=2401,Oc=2402;var wd=3200;var Il=0,Ed=1,fi="",It="srgb",Ar="srgb-linear",Rr="linear",mt="srgb";var ro=7680;var Td=519,Ad=512,Rd=513,Cd=514,uh=515,Id=516,Pd=517,dh=518,fh=519,ph=35044,us=35048;var mh="300 es",Mn=2e3,Os=2001;function up(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ld(){let i=Cr("canvas");return i.style.display="block",i}var fu={},ks=null;function Ir(...i){let e="THREE."+i.shift();ks?ks("log",e,...i):console.log(e,...i)}function Dd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=Dd(i);let e="THREE."+i.shift();if(ks)ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=Dd(i);let e="THREE."+i.shift();if(ks)ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function br(...i){let e=i.join(" ");e in fu||(fu[e]=!0,Ve(...i))}function Nd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ud={[ao]:ao,[lo]:uo,[co]:co,[Fs]:ho,[oo]:oo,[uo]:lo,[fo]:fo,[ho]:Fs},Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pu=1234567,Mr=Math.PI/180,Bs=180/Math.PI;function pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function gh(i,e){return(i%e+e)%e}function fp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pp(i,e,t){return i!==e?(t-i)/(e-i):0}function Sr(i,e,t){return(1-t)*i+t*e}function mp(i,e,t,n){return Sr(i,e,1-Math.exp(-t*n))}function gp(i,e=1){return e-Math.abs(gh(i,e*2)-e)}function vp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function yp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _p(i,e){return i+Math.random()*(e-i)}function bp(i){return i*(.5-Math.random())}function Mp(i){i!==void 0&&(pu=i);let e=pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sp(i){return i*Mr}function wp(i){return i*Bs}function Ep(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Tp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ap(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),u=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*u,o*h,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yh(i,e){if(e.constructor===Float32Array)return i;let t=Pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xh(i,e){if(e.constructor===Float32Array)return i;let t=Pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ll={DEG2RAD:Mr,RAD2DEG:Bs,generateUUID:pi,clamp:nt,euclideanModulo:gh,mapLinear:fp,inverseLerp:pp,lerp:Sr,damp:mp,pingpong:gp,smoothstep:vp,smootherstep:yp,randInt:xp,randFloat:_p,randFloatSpread:bp,seededRandom:Mp,degToRad:Sp,radToDeg:wp,isPowerOfTwo:Ep,ceilPowerOfTwo:Tp,floorPowerOfTwo:vh,setQuaternionFromProperEuler:Ap,normalize:xh,denormalize:yh},Eh=class Eh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eh.prototype.isVector2=!0;var se=Eh,Xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],m=r[a+2],x=r[a+3];if(f!==x||l!==d||c!==u||h!==m){let g=l*d+c*u+h*m+f*x;g<0&&(d=-d,u=-u,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);p=Math.sin(p*v)/S,o=Math.sin(o*v)/S,l=l*p+d*o,c=c*p+u*o,h=h*p+m*o,f=f*p+x*o}else{l=l*p+d*o,c=c*p+u*o,h=h*p+m*o,f=f*p+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return e[t]=o*m+h*f+l*u-c*d,e[t+1]=l*m+h*d+c*f-o*u,e[t+2]=c*m+h*u+o*d-l*f,e[t+3]=h*m-o*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Th=class Th{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Th.prototype.isVector3=!0;var C=Th,cc=new C,mu=new Xt,Ah=class Ah{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],S=s[4],_=s[7],T=s[2],w=s[5],y=s[8];return r[0]=a*x+o*v+l*T,r[3]=a*g+o*S+l*w,r[6]=a*p+o*_+l*y,r[1]=c*x+h*v+f*T,r[4]=c*g+h*S+f*w,r[7]=c*p+h*_+f*y,r[2]=d*x+u*v+m*T,r[5]=d*g+u*S+m*w,r[8]=d*p+u*_+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,m=t*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=u*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(e,t)),this}rotate(e){return br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ah.prototype.isMatrix3=!0;var qe=Ah,hc=new qe,gu=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let i={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ar]:{primaries:e,whitePoint:n,transfer:Rr,toXYZ:gu,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:gu,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}var lt=Rp();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=Cr("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cp=0,zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uc(s[a].image)):r.push(uc(s[a]))}else r=uc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function uc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Ip=0,dc=new C,an=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=rn,a=ui,o=Bn,l=ln,c=i.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=pi(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zi:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zi:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=sh;an.DEFAULT_ANISOTROPY=1;var Rh=class Rh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,_=(u+1)/2,T=(p+1)/2,w=(h+d)/4,y=(f+x)/4,M=(m+g)/4;return S>_&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=y/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=y/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rh.prototype.isVector4=!0;var wt=Rh,vo=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pr=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Go=class Go{constructor(e,t,n,s,r,a,o,l,c,h,f,d,u,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,u,m,x,g)}set(e,t,n,s,r,a,o,l,c,h,f,d,u,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Go().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),r=1/ys.setFromMatrixColumn(e,1).length(),a=1/ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*f,m=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+m*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=m+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,m=c*h,x=c*f;t[0]=d+x*o,t[4]=m*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-m,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,m=c*h,x=c*f;t[0]=d-x*o,t[4]=-a*f,t[8]=m+u*o,t[1]=u+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*f,m=o*h,x=o*f;t[0]=l*h,t[4]=m*c-u,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=u*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-d*f,t[8]=m*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+m,t[10]=d-x*f}else if(e.order==="XZY"){let d=a*l,u=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+x,t[5]=a*h,t[9]=u*f-m,t[2]=m*f-u,t[6]=o*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pp,e,Lp)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),xi.crossVectors(n,hn),xi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),xi.crossVectors(n,hn)),xi.normalize(),Ra.crossVectors(hn,xi),s[0]=xi.x,s[4]=Ra.x,s[8]=hn.x,s[1]=xi.y,s[5]=Ra.y,s[9]=hn.y,s[2]=xi.z,s[6]=Ra.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],S=n[7],_=n[11],T=n[15],w=s[0],y=s[4],M=s[8],I=s[12],R=s[1],D=s[5],O=s[9],V=s[13],L=s[2],B=s[6],H=s[10],k=s[14],X=s[3],z=s[7],$=s[11],J=s[15];return r[0]=a*w+o*R+l*L+c*X,r[4]=a*y+o*D+l*B+c*z,r[8]=a*M+o*O+l*H+c*$,r[12]=a*I+o*V+l*k+c*J,r[1]=h*w+f*R+d*L+u*X,r[5]=h*y+f*D+d*B+u*z,r[9]=h*M+f*O+d*H+u*$,r[13]=h*I+f*V+d*k+u*J,r[2]=m*w+x*R+g*L+p*X,r[6]=m*y+x*D+g*B+p*z,r[10]=m*M+x*O+g*H+p*$,r[14]=m*I+x*V+g*k+p*J,r[3]=v*w+S*R+_*L+T*X,r[7]=v*y+S*D+_*B+T*z,r[11]=v*M+S*O+_*H+T*$,r[15]=v*I+S*V+_*k+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],m=e[3],x=e[7],g=e[11],p=e[15],v=l*u-c*d,S=o*u-c*f,_=o*d-l*f,T=a*u-c*h,w=a*d-l*h,y=a*f-o*h;return t*(x*v-g*S+p*_)-n*(m*v-g*T+p*w)+s*(m*S-x*T+p*y)-r*(m*_-x*w+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=t*o-n*a,S=t*l-s*a,_=t*c-r*a,T=n*l-s*o,w=n*c-r*o,y=s*c-r*l,M=h*x-f*m,I=h*g-d*m,R=h*p-u*m,D=f*g-d*x,O=f*p-u*x,V=d*p-u*g,L=v*V-S*O+_*D+T*R-w*I+y*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return e[0]=(o*V-l*O+c*D)*B,e[1]=(s*O-n*V-r*D)*B,e[2]=(x*y-g*w+p*T)*B,e[3]=(d*w-f*y-u*T)*B,e[4]=(l*R-a*V-c*I)*B,e[5]=(t*V-s*R+r*I)*B,e[6]=(g*_-m*y-p*S)*B,e[7]=(h*y-d*_+u*S)*B,e[8]=(a*O-o*R+c*M)*B,e[9]=(n*R-t*O-r*M)*B,e[10]=(m*w-x*_+p*v)*B,e[11]=(f*_-h*w-u*v)*B,e[12]=(o*I-a*D-l*M)*B,e[13]=(t*D-n*I+s*M)*B,e[14]=(x*S-m*T-g*v)*B,e[15]=(h*T-f*S+d*v)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,m=r*f,x=a*h,g=a*f,p=o*f,v=l*c,S=l*h,_=l*f,T=n.x,w=n.y,y=n.z;return s[0]=(1-(x+p))*T,s[1]=(u+_)*T,s[2]=(m-S)*T,s[3]=0,s[4]=(u-_)*w,s[5]=(1-(d+p))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(m+S)*y,s[9]=(g-v)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,h=1/o,f=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,t.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Mn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Mn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Os)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Mn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Mn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Os)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Go.prototype.isMatrix4=!0;var ct=Go,ys=new C,Pn=new ct,Pp=new C(0,0,0),Lp=new C(1,1,1),xi=new C,Ra=new C,hn=new C,yu=new ct,xu=new Xt,Un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xu.setFromEuler(this),this.setFromQuaternion(xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dp=0,_u=new C,xs=new Xt,ei=new ct,Ca=new C,hr=new C,Np=new C,Up=new Xt,bu=new C(1,0,0),Mu=new C(0,1,0),Su=new C(0,0,1),wu={type:"added"},Fp={type:"removed"},_s={type:"childadded",child:null},fc={type:"childremoved",child:null},vt=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Un,n=new Xt,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new qe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(Mu,e)}rotateZ(e){return this.rotateOnAxis(Su,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(Mu,e)}translateZ(e){return this.translateOnAxis(Su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(hr,Ca,this.up):ei.lookAt(Ca,hr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(ei),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wu),_s.child=e,this.dispatchEvent(_s),_s.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fp),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wu),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,Np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vt.DEFAULT_UP=new C(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pt=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Op={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Op)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=gh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pc(a,r,e+1/3),this.g=pc(a,r,e),this.b=pc(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=Fd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return lt.workingToColorSpace(jt.copy(this),e),Math.round(nt(jt.r*255,0,255))*65536+Math.round(nt(jt.g*255,0,255))*256+Math.round(nt(jt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=It){lt.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(Ia);let n=Sr(_i.h,Ia.h,t),s=Sr(_i.s,Ia.s,t),r=Sr(_i.l,Ia.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Ae;Ae.NAMES=Fd;var Dr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ji=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ln=new C,ti=new C,mc=new C,ni=new C,bs=new C,Ms=new C,Eu=new C,gc=new C,vc=new C,yc=new C,xc=new wt,_c=new wt,bc=new wt,ri=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),ti.subVectors(n,t),mc.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(ti),l=Ln.dot(mc),c=ti.dot(ti),h=ti.dot(mc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return xc.setScalar(0),_c.setScalar(0),bc.setScalar(0),xc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(_c,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),ti.subVectors(e,t),Ln.cross(ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Ln.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),Ms.subVectors(r,n),gc.subVectors(e,n);let l=bs.dot(gc),c=Ms.dot(gc);if(l<=0&&c<=0)return t.copy(n);vc.subVectors(e,s);let h=bs.dot(vc),f=Ms.dot(vc);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(bs,a);yc.subVectors(e,r);let u=bs.dot(yc),m=Ms.dot(yc);if(m>=0&&u<=m)return t.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ms,o);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Eu.subVectors(r,s),o=(f-h)/(f-h+(u-m)),t.copy(s).addScaledVector(Eu,o);let p=1/(g+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(bs,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),La.subVectors(this.max,ur),Ss.subVectors(e.a,ur),ws.subVectors(e.b,ur),Es.subVectors(e.c,ur),bi.subVectors(ws,Ss),Mi.subVectors(Es,ws),Wi.subVectors(Ss,Es);let t=[0,-bi.z,bi.y,0,-Mi.z,Mi.y,0,-Wi.z,Wi.y,bi.z,0,-bi.x,Mi.z,0,-Mi.x,Wi.z,0,-Wi.x,-bi.y,bi.x,0,-Mi.y,Mi.x,0,-Wi.y,Wi.x,0];return!Mc(t,Ss,ws,Es,La)||(t=[1,0,0,0,1,0,0,0,1],!Mc(t,Ss,ws,Es,La))?!1:(Da.crossVectors(bi,Mi),t=[Da.x,Da.y,Da.z],Mc(t,Ss,ws,Es,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new C,new C,new C,new C,new C,new C,new C,new C],Dn=new C,Pa=new qn,Ss=new C,ws=new C,Es=new C,bi=new C,Mi=new C,Wi=new C,ur=new C,La=new C,Da=new C,qi=new C;function Mc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ut=new C,Na=new se,kp=0,_t=class extends Wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=e!==void 0?Pl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xh(e,this.array)}};var Nr=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ur=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bp=new qn,dr=new C,Sc=new C,Xn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(Sc)),this.expandByPoint(dr.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zp=0,bn=new ct,wc=new vt,Ts=new C,un=new qn,fr=new qn,Gt=new C,ut=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(up(e)?Ur:Nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(un.min,fr.min),un.expandByPoint(Gt),Gt.addVectors(un.max,fr.max),un.expandByPoint(Gt)):(un.expandByPoint(fr.min),un.expandByPoint(fr.max))}un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gt.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(e,c),Gt.add(Ts)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new C,l[I]=new C;let h=new C,f=new C,d=new C,u=new se,m=new se,x=new se,g=new C,p=new C;function v(I,R,D){c[I]=c[R]=c[D]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),u.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),f.sub(h),d.sub(h),m.sub(u),x.sub(u);let O=1/(m.x*x.y-x.x*m.y);isFinite(O)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(O),p.copy(d).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(O),o[I].add(g),o[R].add(g),o[D].add(g),l[I].add(p),l[R].add(p),l[D].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,R=S.length;I<R;++I){let D=S[I],O=D.start,V=D.count;for(let L=O,B=O+V;L<B;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new C,T=new C,w=new C,y=new C;function M(I){w.fromBufferAttribute(s,I),y.copy(w);let R=o[I];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(y,R);let O=T.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,O)}for(let I=0,R=n.count;I<R;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,f=new C;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[u++]}return new _t(d,h,f)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ph,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var sn=new C,Vs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Pl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ir("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ir("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xh(e,this.data.array)}},Ec=new C,Hp=new C,Vp=new qe,Nn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ec.subVectors(n,t).cross(Hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vp.getNormalMatrix(e),s=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gp=0,Fn=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=js,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ro,this.stencilZFail=ro,this.stencilZPass=ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wi=class extends Fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},As,pr=new C,Rs=new C,Cs=new C,Is=new se,mr=new se,Od=new ct,Ua=new C,gr=new C,Fa=new C,Au=new se,Tc=new se,Ru=new se,Ki=class extends vt{constructor(e=new wi){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fr(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Vs(n,3,0,!1)),As.setAttribute("uv",new Vs(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Od.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Oa(Ua.set(-.5,-.5,0),Cs,a,Rs,s,r),Oa(gr.set(.5,-.5,0),Cs,a,Rs,s,r),Oa(Fa.set(.5,.5,0),Cs,a,Rs,s,r),Au.set(0,0),Tc.set(1,0),Ru.set(1,1);let o=e.ray.intersectTriangle(Ua,gr,Fa,!1,pr);if(o===null&&(Oa(gr.set(-.5,.5,0),Cs,a,Rs,s,r),Tc.set(0,1),o=e.ray.intersectTriangle(Ua,Fa,gr,!1,pr),o===null))return;let l=e.ray.origin.distanceTo(pr);l<e.near||l>e.far||t.push({distance:l,point:pr.clone(),uv:ri.getInterpolation(pr,Ua,gr,Fa,Au,Tc,Ru,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Oa(i,e,t,n,s,r){Is.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(mr.x=r*Is.x-s*Is.y,mr.y=s*Is.x+r*Is.y):mr.copy(Is),i.copy(e),i.x+=mr.x,i.y+=mr.y,i.applyMatrix4(Od)}var si=new C,Ac=new C,ka=new C,Ba=new C,Gs=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ac.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Ba.copy(this.origin).sub(Ac);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ka),o=Ba.dot(this.direction),l=-Ba.dot(ka),c=Ba.lengthSq(),h=Math.abs(1-a*a),f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ac).addScaledVector(ka,d),u}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,u=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,p=n.x-a.x,v=n.y-a.y,S=n.z-a.z,_=Math.abs(l),T=Math.abs(c),w=Math.abs(h),y,M,I,R,D,O,V,L,B,H,k,X;if(_>=T&&_>=w?(I=l,O=f,B=m,X=p,l>=0?(y=c,M=h,R=d,D=u,V=x,L=g,H=v,k=S):(y=h,M=c,R=u,D=d,V=g,L=x,H=S,k=v)):T>=w?(I=c,O=d,B=x,X=v,c>=0?(y=h,M=l,R=u,D=f,V=g,L=m,H=S,k=p):(y=l,M=h,R=f,D=u,V=m,L=g,H=p,k=S)):(I=h,O=u,B=g,X=S,h>=0?(y=l,M=c,R=f,D=d,V=m,L=x,H=p,k=v):(y=c,M=l,R=d,D=f,V=x,L=m,H=v,k=p)),I===0)return null;let z=y/I,$=M/I,J=1/I,Ee=R-z*O,Ne=D-$*O,j=V-z*B,le=L-$*B,be=H-z*X,Oe=k-$*X,xe=be*le-Oe*j,ke=Ee*Oe-Ne*be,je=j*Ne-le*Ee;if(s){if(xe<0||ke<0||je<0)return null}else if((xe<0||ke<0||je<0)&&(xe>0||ke>0||je>0))return null;let ze=xe+ke+je;if(ze===0)return null;let Ze=J*(xe*O+ke*B+je*X);return(ze>0?Ze<0:Ze>0)?null:this.at(Ze/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ji=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cu=new ct,Xi=new Gs,za=new Xn,Iu=new C,Ha=new C,Va=new C,Ga=new C,Rc=new C,Wa=new C,Pu=new C,qa=new C,Ye=class extends vt{constructor(e=new ut,t=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Rc.fromBufferAttribute(f,e),a?Wa.addScaledVector(Rc,h):Wa.addScaledVector(Rc.sub(t),h))}t.add(Wa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(za.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(za,Iu)===null||Xi.origin.distanceToSquared(Iu)>(e.far-e.near)**2))&&(Cu.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,u.start),S=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let _=v,T=S;_<T;_+=3){let w=o.getX(_),y=o.getX(_+1),M=o.getX(_+2);s=Xa(this,p,e,n,c,h,f,w,y,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),S=o.getX(g+1),_=o.getX(g+2);s=Xa(this,a,e,n,c,h,f,v,S,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let _=v,T=S;_<T;_+=3){let w=_,y=_+1,M=_+2;s=Xa(this,p,e,n,c,h,f,w,y,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let v=g,S=g+1,_=g+2;s=Xa(this,a,e,n,c,h,f,v,S,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Wp(i,e,t,n,s,r,a,o){let l;if(e.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===En,o),l===null)return null;qa.copy(o),qa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:i}}function Xa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ha),i.getVertexPosition(l,Va),i.getVertexPosition(c,Ga);let h=Wp(i,e,t,n,Ha,Va,Ga,Pu);if(h){let f=new C;ri.getBarycoord(Pu,Ha,Va,Ga,f),s&&(h.uv=ri.getInterpolatedAttribute(s,o,l,c,f,new se)),r&&(h.uv1=ri.getInterpolatedAttribute(r,o,l,c,f,new se)),a&&(h.normal=ri.getInterpolatedAttribute(a,o,l,c,f,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};ri.getNormal(Ha,Va,Ga,d.normal),h.face=d,h.barycoord=f}return h}var Or=class extends an{constructor(e=null,t=1,n=1,s,r,a,o,l,c=qt,h=qt,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new ct,Lu=new ct,$a=[],Du=new qn,qp=new ct,vr=new Ye,yr=new Xn,Qi=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Du.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),yr.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),e.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),Lu.multiplyMatrices(n,Ps),vr.matrixWorld=Lu,vr.raycast(e,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=r,l.object=this,t.push(l)}$a.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Or(new Float32Array(s*this.count),s,this.count,Jo,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$i=new Xn,Xp=new se(.5,.5),Ya=new C,Ti=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],S=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,p-m,T-v).normalize(),s[1].setComponents(c+a,u+h,p+m,T+v).normalize(),s[2].setComponents(c+o,u+f,p+x,T+S).normalize(),s[3].setComponents(c-o,u-f,p-x,T-S).normalize(),n)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,u-d,p-g,T-_).normalize();else if(s[4].setComponents(c-l,u-d,p-g,T-_).normalize(),t===Mn)s[5].setComponents(c+l,u+d,p+g,T+_).normalize();else if(t===Os)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=Xp.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ya.x=s.normal.x>0?e.max.x:e.min.x,Ya.y=s.normal.y>0?e.max.y:e.min.y,Ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nu=new ct,xo=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ti),n[s].setFromProjectionMatrix(Nu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ti),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ai=class extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_o=new C,bo=new C,Uu=new ct,xr=new Gs,Za=new Xn,Cc=new C,Fu=new C,Ws=class extends vt{constructor(e=new ut,t=new Ai){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)_o.fromBufferAttribute(t,s-1),bo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=_o.distanceTo(bo);e.setAttribute("lineDistance",new Xe(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;Uu.copy(s).invert(),xr.copy(e.ray).applyMatrix4(Uu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=u,g=m-1;x<g;x+=c){let p=h.getX(x),v=h.getX(x+1),S=Ja(this,e,xr,l,p,v,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(u),p=Ja(this,e,xr,l,x,g,m-1);p&&t.push(p)}}else{let u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=u,g=m-1;x<g;x+=c){let p=Ja(this,e,xr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ja(this,e,xr,l,m-1,u,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ja(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(_o.fromBufferAttribute(o,s),bo.fromBufferAttribute(o,r),t.distanceSqToSegment(_o,bo,Cc,Fu)>n)return;Cc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Cc);if(!(c<e.near||c>e.far))return{distance:c,point:Fu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ou=new C,ku=new C,kr=class extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ou.fromBufferAttribute(t,s),ku.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ou.distanceTo(ku);e.setAttribute("lineDistance",new Xe(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Mo=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bu=new ct,kc=new Gs,Ka=new Xn,ja=new C,Br=class extends vt{constructor(e=new ut,t=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;Bu.copy(s).invert(),kc.copy(e.ray).applyMatrix4(Bu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=d,x=u;m<x;m++){let g=c.getX(m);ja.fromBufferAttribute(f,g),zu(ja,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=d,x=u;m<x;m++)ja.fromBufferAttribute(f,m),zu(ja,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zu(i,e,t,n,s,r,a){let o=kc.distanceSqToPoint(i);if(o<t){let l=new C;kc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var zr=class extends an{constructor(e=[],t=cs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},es=class extends an{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends an{constructor(e,t,n=On,s,r,a,o=qt,l=qt,c,h=oi,f=1){if(h!==oi&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Hr=class extends li{constructor(e,t=On,n=cs,s,r,a=qt,o=qt,l,c=oi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vr=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ri=class i extends ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(f,2));function m(x,g,p,v,S,_,T,w,y,M,I){let R=_/y,D=T/M,O=_/2,V=T/2,L=w/2,B=y+1,H=M+1,k=0,X=0,z=new C;for(let $=0;$<H;$++){let J=$*D-V;for(let Ee=0;Ee<B;Ee++){let Ne=Ee*R-O;z[x]=Ne*v,z[g]=J*S,z[p]=L,c.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[p]=w>0?1:-1,h.push(z.x,z.y,z.z),f.push(Ee/y),f.push(1-$/M),k+=1}}for(let $=0;$<M;$++)for(let J=0;J<y;J++){let Ee=d+J+B*$,Ne=d+J+B*($+1),j=d+(J+1)+B*($+1),le=d+(J+1)+B*$;l.push(Ee,Ne,le),l.push(Ne,j,le),X+=6}o.addGroup(u,X,I),u+=X,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gr=class i extends ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=n+f/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fn=class i extends ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,x=[],g=n/2,p=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(u,2));function v(){let _=new C,T=new C,w=0,y=(t-e)/n;for(let M=0;M<=r;M++){let I=[],R=M/r,D=R*(t-e)+e;for(let O=0;O<=s;O++){let V=O/s,L=V*l+o,B=Math.sin(L),H=Math.cos(L);T.x=D*B,T.y=-R*n+g,T.z=D*H,f.push(T.x,T.y,T.z),_.set(B,y,H).normalize(),d.push(_.x,_.y,_.z),u.push(V,1-R),I.push(m++)}x.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let R=x[I][M],D=x[I+1][M],O=x[I+1][M+1],V=x[I][M+1];(e>0||I!==0)&&(h.push(R,D,V),w+=3),(t>0||I!==r-1)&&(h.push(D,O,V),w+=3)}c.addGroup(p,w,0),p+=w}function S(_){let T=m,w=new se,y=new C,M=0,I=_===!0?e:t,R=_===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*R,0),d.push(0,R,0),u.push(.5,.5),m++;let D=m;for(let O=0;O<=s;O++){let L=O/s*l+o,B=Math.cos(L),H=Math.sin(L);y.x=I*H,y.y=g*R,y.z=I*B,f.push(y.x,y.y,y.z),d.push(0,R,0),w.x=B*.5+.5,w.y=H*.5*R+.5,u.push(w.x,w.y),m++}for(let O=0;O<s;O++){let V=T+O,L=D+O;_===!0?h.push(L,L+1,V):h.push(L+1,L,V),M+=3}c.addGroup(p,M,_===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wr=class i extends fn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},So=class i extends ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new C,_=new C,T=new C;for(let w=0;w<t.length;w+=3)u(t[w+0],S),u(t[w+1],_),u(t[w+2],T),l(S,_,T,v)}function l(v,S,_,T){let w=T+1,y=[];for(let M=0;M<=w;M++){y[M]=[];let I=v.clone().lerp(_,M/w),R=S.clone().lerp(_,M/w),D=w-M;for(let O=0;O<=D;O++)O===0&&M===w?y[M][O]=I:y[M][O]=I.clone().lerp(R,O/D)}for(let M=0;M<w;M++)for(let I=0;I<2*(w-M)-1;I++){let R=Math.floor(I/2);I%2===0?(d(y[M][R+1]),d(y[M+1][R]),d(y[M][R])):(d(y[M][R+1]),d(y[M+1][R+1]),d(y[M+1][R]))}}function c(v){let S=new C;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(v),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let v=new C;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let _=g(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;a.push(_,1-T)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let S=a[v+0],_=a[v+2],T=a[v+4],w=Math.max(S,_,T),y=Math.min(S,_,T);w>.9&&y<.1&&(S<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,S){let _=v*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function m(){let v=new C,S=new C,_=new C,T=new C,w=new se,y=new se,M=new se;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),_.set(r[I+6],r[I+7],r[I+8]),w.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),T.copy(v).add(S).add(_).divideScalar(3);let D=g(T);x(w,R+0,v,D),x(y,R+2,S,D),x(M,R+4,_,D)}}function x(v,S,_,T){T<0&&v.x===1&&(a[S]=v.x-1),_.x===0&&_.z===0&&(a[S]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new se:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],a=[],o=new C,l=new ct;for(let u=0;u<=e;u++){let m=u/e;s[u]=this.getTangentAt(m,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(nt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(nt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qs=class extends pn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wo=class extends qs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _h(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Hu=new C,Vu=new C,Ic=new _h,Pc=new _h,Lc=new _h,Sn=class extends pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Vu.subVectors(s[0],s[1]).add(s[0]),c=Vu);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Hu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ic.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,x,g),Pc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,x,g),Lc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Pc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Lc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Ic.calc(l),Pc.calc(l),Lc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function $p(i,e){let t=1-i;return t*t*e}function Yp(i,e){return 2*(1-i)*i*e}function Zp(i,e){return i*i*e}function wr(i,e,t,n){return $p(i,e)+Yp(i,t)+Zp(i,n)}function Jp(i,e){let t=1-i;return t*t*t*e}function Kp(i,e){let t=1-i;return 3*t*t*i*e}function jp(i,e){return 3*(1-i)*i*i*e}function Qp(i,e){return i*i*i*e}function Er(i,e,t,n,s){return Jp(i,e)+Kp(i,t)+jp(i,n)+Qp(i,s)}var qr=class extends pn{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(e,s.x,r.x,a.x,o.x),Er(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eo=class extends pn{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(e,s.x,r.x,a.x,o.x),Er(e,s.y,r.y,a.y,o.y),Er(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xr=class extends pn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends pn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends pn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(e,s.x,r.x,a.x),wr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends pn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(e,s.x,r.x,a.x),wr(e,s.y,r.y,a.y),wr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Gu(o,l.x,c.x,h.x,f.x),Gu(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Ao=Object.freeze({__proto__:null,ArcCurve:wo,CatmullRomCurve3:Sn,CubicBezierCurve:qr,CubicBezierCurve3:Eo,EllipseCurve:qs,LineCurve:Xr,LineCurve3:To,QuadraticBezierCurve:$r,QuadraticBezierCurve3:Yr,SplineCurve:Zr}),Ro=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ao[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ao[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ci=class extends Ro{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xr(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new $r(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new qr(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new qs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xs=class extends Ci{constructor(e){super(e),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ci().fromJSON(s))}return this}};function em(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=kd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=rm(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let d=t;d<s;d+=t){let u=i[d],m=i[d+1];u<o&&(o=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Jr(r,a,t,o,l,c,0),a}function kd(i,e,t,n,s){let r;if(s===gm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Wu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Wu(a/n|0,i[a],i[a+1],r);return r&&$s(r,r.next)&&(jr(r),r=r.next),r}function ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($s(t,t.next)||Rt(t.prev,t,t.next)===0)){if(jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Jr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&hm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?nm(i,n,s,r):tm(i)){e.push(l.i,i.i,c.i),jr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=im(ts(i),e),Jr(i,e,t,n,s,r,2)):a===2&&sm(i,e,t,n,s,r):Jr(ts(i),e,t,n,s,r,1);break}}}function tm(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&_r(s,o,r,l,a,c,m.x,m.y)&&Rt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function nm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Rt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),m=Math.min(h,f,d),x=Math.max(o,l,c),g=Math.max(h,f,d),p=Bc(u,m,e,t,n),v=Bc(x,g,e,t,n),S=i.prevZ,_=i.nextZ;for(;S&&S.z>=p&&_&&_.z<=v;){if(S.x>=u&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&_r(o,h,l,f,c,d,S.x,S.y)&&Rt(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&_r(o,h,l,f,c,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=p;){if(S.x>=u&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&_r(o,h,l,f,c,d,S.x,S.y)&&Rt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=v;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&_r(o,h,l,f,c,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function im(i,e){let t=i;do{let n=t.prev,s=t.next.next;!$s(n,s)&&zd(n,t,t.next,s)&&Kr(n,s)&&Kr(s,n)&&(e.push(n.i,t.i,s.i),jr(t),jr(t.next),t=i=s),t=t.next}while(t!==i);return ts(t)}function sm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fm(a,o)){let l=Hd(a,o);a=ts(a,a.next),l=ts(l,l.next),Jr(a,e,t,n,s,r,0),Jr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function rm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=kd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(dm(c))}s.sort(am);for(let r=0;r<s.length;r++)t=om(s[r],t);return t}function am(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function om(i,e){let t=lm(i,e);if(!t)return e;let n=Hd(t,i);return ts(n,n.next),ts(t,t.next)}function lm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if($s(i,t))return t;do{if($s(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Bd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Kr(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&cm(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function cm(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function hm(i,e,t,n){let s=i;do s.z===0&&(s.z=Bc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,um(s)}function um(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Bc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function dm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function _r(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Bd(i,e,t,n,s,r,a,o)}function fm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!pm(i,e)&&(Kr(i,e)&&Kr(e,i)&&mm(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||$s(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $s(i,e){return i.x===e.x&&i.y===e.y}function zd(i,e,t,n){let s=eo(Rt(i,e,t)),r=eo(Rt(i,e,n)),a=eo(Rt(t,n,i)),o=eo(Rt(t,n,e));return!!(s!==r&&a!==o||s===0&&Qa(i,t,e)||r===0&&Qa(i,n,e)||a===0&&Qa(t,i,n)||o===0&&Qa(t,e,n))}function Qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function eo(i){return i>0?1:i<0?-1:0}function pm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&zd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kr(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function mm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Hd(i,e){let t=zc(i.i,i.x,i.y),n=zc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wu(i,e,t,n){let s=zc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Hc=class{static triangulate(e,t,n=2){return em(e,t,n)}},Yi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];qu(e),Xu(n,e);let a=e.length;t.forEach(qu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Xu(n,t[l]);let o=Hc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function qu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qr=class i extends ut{constructor(e=new Xs([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:vm,S,_=!1,T,w,y,M;if(p){S=p.getSpacedPoints(h),_=!0,d=!1;let ie=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(h,ie),w=new C,y=new C,M=new C}d||(g=0,u=0,m=0,x=0);let I=o.extractPoints(c),R=I.shape,D=I.holes;if(!Yi.isClockWise(R)){R=R.reverse();for(let ie=0,de=D.length;ie<de;ie++){let ce=D[ie];Yi.isClockWise(ce)&&(D[ie]=ce.reverse())}}function V(ie){let ce=10000000000000001e-36,Te=ie[0];for(let _e=1;_e<=ie.length;_e++){let Je=_e%ie.length,Ue=ie[Je],st=Ue.x-Te.x,rt=Ue.y-Te.y,ft=st*st+rt*rt,F=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Te.x),Math.abs(Te.y)),Dt=ce*F*F;if(ft<=Dt){ie.splice(Je,1),_e--;continue}Te=Ue}}V(R),D.forEach(V);let L=D.length,B=R;for(let ie=0;ie<L;ie++){let de=D[ie];R=R.concat(de)}function H(ie,de,ce){return de||Ge("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(de,ce)}let k=R.length;function X(ie,de,ce){let Te,_e,Je,Ue=ie.x-de.x,st=ie.y-de.y,rt=ce.x-ie.x,ft=ce.y-ie.y,F=Ue*Ue+st*st,Dt=Ue*ft-st*rt;if(Math.abs(Dt)>Number.EPSILON){let it=Math.sqrt(F),yt=Math.sqrt(rt*rt+ft*ft),ge=de.x-st/it,Ct=de.y+Ue/it,He=ce.x-ft/yt,We=ce.y+rt/yt,P=((He-ge)*ft-(We-Ct)*rt)/(Ue*ft-st*rt);Te=ge+Ue*P-ie.x,_e=Ct+st*P-ie.y;let E=Te*Te+_e*_e;if(E<=2)return new se(Te,_e);Je=Math.sqrt(E/2)}else{let it=!1;Ue>Number.EPSILON?rt>Number.EPSILON&&(it=!0):Ue<-Number.EPSILON?rt<-Number.EPSILON&&(it=!0):Math.sign(st)===Math.sign(ft)&&(it=!0),it?(Te=-st,_e=Ue,Je=Math.sqrt(F)):(Te=Ue,_e=st,Je=Math.sqrt(F/2))}return new se(Te/Je,_e/Je)}let z=[];for(let ie=0,de=B.length,ce=de-1,Te=ie+1;ie<de;ie++,ce++,Te++)ce===de&&(ce=0),Te===de&&(Te=0),z[ie]=X(B[ie],B[ce],B[Te]);let $=[],J,Ee=z.concat();for(let ie=0,de=L;ie<de;ie++){let ce=D[ie];J=[];for(let Te=0,_e=ce.length,Je=_e-1,Ue=Te+1;Te<_e;Te++,Je++,Ue++)Je===_e&&(Je=0),Ue===_e&&(Ue=0),J[Te]=X(ce[Te],ce[Je],ce[Ue]);$.push(J),Ee=Ee.concat(J)}let Ne;if(g===0)Ne=Yi.triangulateShape(B,D);else{let ie=[],de=[];for(let ce=0;ce<g;ce++){let Te=ce/g,_e=u*Math.cos(Te*Math.PI/2),Je=m*Math.sin(Te*Math.PI/2)+x;for(let Ue=0,st=B.length;Ue<st;Ue++){let rt=H(B[Ue],z[Ue],Je);ke(rt.x,rt.y,-_e),Te===0&&ie.push(rt)}for(let Ue=0,st=L;Ue<st;Ue++){let rt=D[Ue];J=$[Ue];let ft=[];for(let F=0,Dt=rt.length;F<Dt;F++){let it=H(rt[F],J[F],Je);ke(it.x,it.y,-_e),Te===0&&ft.push(it)}Te===0&&de.push(ft)}}Ne=Yi.triangulateShape(ie,de)}let j=Ne.length,le=m+x;for(let ie=0;ie<k;ie++){let de=d?H(R[ie],Ee[ie],le):R[ie];_?(y.copy(T.normals[0]).multiplyScalar(de.x),w.copy(T.binormals[0]).multiplyScalar(de.y),M.copy(S[0]).add(y).add(w),ke(M.x,M.y,M.z)):ke(de.x,de.y,0)}for(let ie=1;ie<=h;ie++)for(let de=0;de<k;de++){let ce=d?H(R[de],Ee[de],le):R[de];_?(y.copy(T.normals[ie]).multiplyScalar(ce.x),w.copy(T.binormals[ie]).multiplyScalar(ce.y),M.copy(S[ie]).add(y).add(w),ke(M.x,M.y,M.z)):ke(ce.x,ce.y,f/h*ie)}for(let ie=g-1;ie>=0;ie--){let de=ie/g,ce=u*Math.cos(de*Math.PI/2),Te=m*Math.sin(de*Math.PI/2)+x;for(let _e=0,Je=B.length;_e<Je;_e++){let Ue=H(B[_e],z[_e],Te);ke(Ue.x,Ue.y,f+ce)}for(let _e=0,Je=D.length;_e<Je;_e++){let Ue=D[_e];J=$[_e];for(let st=0,rt=Ue.length;st<rt;st++){let ft=H(Ue[st],J[st],Te);_?ke(ft.x,ft.y+S[h-1].y,S[h-1].x+ce):ke(ft.x,ft.y,f+ce)}}}be(),Oe();function be(){let ie=s.length/3;if(d){let de=0,ce=k*de;for(let Te=0;Te<j;Te++){let _e=Ne[Te];je(_e[2]+ce,_e[1]+ce,_e[0]+ce)}de=h+g*2,ce=k*de;for(let Te=0;Te<j;Te++){let _e=Ne[Te];je(_e[0]+ce,_e[1]+ce,_e[2]+ce)}}else{for(let de=0;de<j;de++){let ce=Ne[de];je(ce[2],ce[1],ce[0])}for(let de=0;de<j;de++){let ce=Ne[de];je(ce[0]+k*h,ce[1]+k*h,ce[2]+k*h)}}n.addGroup(ie,s.length/3-ie,0)}function Oe(){let ie=s.length/3,de=0;xe(B,de),de+=B.length;for(let ce=0,Te=D.length;ce<Te;ce++){let _e=D[ce];xe(_e,de),de+=_e.length}n.addGroup(ie,s.length/3-ie,1)}function xe(ie,de){let ce=ie.length;for(;--ce>=0;){let Te=ce,_e=ce-1;_e<0&&(_e=ie.length-1);for(let Je=0,Ue=h+g*2;Je<Ue;Je++){let st=k*Je,rt=k*(Je+1),ft=de+Te+st,F=de+_e+st,Dt=de+_e+rt,it=de+Te+rt;ze(ft,F,Dt,it)}}}function ke(ie,de,ce){l.push(ie),l.push(de),l.push(ce)}function je(ie,de,ce){Ze(ie),Ze(de),Ze(ce);let Te=s.length/3,_e=v.generateTopUV(n,s,Te-3,Te-2,Te-1);tt(_e[0]),tt(_e[1]),tt(_e[2])}function ze(ie,de,ce,Te){Ze(ie),Ze(de),Ze(Te),Ze(de),Ze(ce),Ze(Te);let _e=s.length/3,Je=v.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);tt(Je[0]),tt(Je[1]),tt(Je[3]),tt(Je[1]),tt(Je[2]),tt(Je[3])}function Ze(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function tt(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ym(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ao[s.type]().fromJSON(s)),new i(n,e.options)}},vm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new se(r,a),new se(o,l),new se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new se(a,1-l),new se(c,1-f),new se(d,1-m),new se(x,1-p)]:[new se(o,1-l),new se(h,1-f),new se(u,1-m),new se(g,1-p)]}};function ym(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ns=class i extends So{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ea=class i extends ut{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new C,d=new se,u=new C,m=new C,x=new C,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,u.x=p*1,u.y=-g,u.z=p*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(m)}for(let v=0;v<=t;v++){let S=n+v*h*s,_=Math.sin(S),T=Math.cos(S);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*_,f.y=e[w].y,f.z=e[w].x*T,a.push(f.x,f.y,f.z),d.x=v/t,d.y=w/(e.length-1),o.push(d.x,d.y);let y=l[3*w+0]*_,M=l[3*w+1],I=l[3*w+0]*T;c.push(y,M,I)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let _=S+v*e.length,T=_,w=_+e.length,y=_+e.length+1,M=_+1;r.push(T,w,M),r.push(y,M,w)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var is=class i extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,u=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*d-a;for(let S=0;S<c;S++){let _=S*f-r;m.push(_,-v,0),x.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let S=v+c*p,_=v+c*(p+1),T=v+1+c*(p+1),w=v+1+c*p;u.push(S,_,w),u.push(_,T,w)}this.setIndex(u),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ta=class i extends ut{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,d=(t-e)/s,u=new C,m=new se;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;u.x=f*Math.cos(p),u.y=f*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/t+1)/2,m.y=(u.y/t+1)/2,h.push(m.x,m.y)}f+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let v=p+g,S=v,_=v+n+1,T=v+n+2,w=v+1;o.push(S,_,w),o.push(_,T,w)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ii=class i extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new C,d=new C,u=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],S=p/n,_=a+S*o,T=e*Math.cos(_),w=Math.sqrt(e*e-T*T),y=0;p===0&&a===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let I=M/t,R=s+I*r;f.x=-w*Math.cos(R),f.y=T,f.z=w*Math.sin(R),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(I+y,1-S),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let S=h[p][v+1],_=h[p][v],T=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&u.push(S,_,w),(p!==n-1||l<Math.PI)&&u.push(_,T,w)}this.setIndex(u),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ss=class i extends ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new C,u=new C,m=new C;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let p=0;p<=s;p++){let v=p/s*r;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),c.push(u.x,u.y,u.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(u,d).normalize(),h.push(m.x,m.y,m.z),f.push(p/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,S=(s+1)*(x-1)+g,_=(s+1)*x+g;l.push(p,v,_),l.push(v,S,_)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var rs=class i extends ut{constructor(e=new Yr(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new se,h=new C,f=[],d=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(u,2));function x(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),v(),p()}function g(S){h=e.getPointAt(S/t,h);let _=a.normals[S],T=a.binormals[S];for(let w=0;w<=s;w++){let y=w/s*Math.PI*2,M=Math.sin(y),I=-Math.cos(y);l.x=I*_.x+M*T.x,l.y=I*_.y+M*T.y,l.z=I*_.z+M*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=t;S++)for(let _=1;_<=s;_++){let T=(s+1)*(S-1)+(_-1),w=(s+1)*S+(_-1),y=(s+1)*S+_,M=(s+1)*(S-1)+_;m.push(T,w,M),m.push(w,y,M)}}function v(){for(let S=0;S<=t;S++)for(let _=0;_<=s;_++)c.x=S/t,c.y=_/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ao[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if($u(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if($u(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=ds(i[t]);for(let s in n)e[s]=n[s]}return e}function $u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Vd={clone:ds,merge:Qt},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Co=class extends wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Et=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Io=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Po=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function to(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lo=class extends Pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=e,o=2*t-n;break;case Oc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:a=e,l=2*n-t;break;case Oc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,S=(-1-u)*g+(1.5+u)*x+.5*m,_=u*g-u*x;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+v*a[c+T]+S*a[l+T]+_*a[f+T];return r}},Do=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},No=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Uo=class extends Pi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),x=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*m;return r}let d=o*2,u=e-1;for(let m=0;m!==o;++m){let x=a[c+m],g=a[l+m],p=u*d+m*2,v=f[p],S=f[p+1],_=e*d+m*2,T=h[_],w=h[_+1],y=Sm(n,t,v,T,s);r[m]=Gd(y,x,S,w,g)}return r}};function Gd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Mm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Sm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Gd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Mm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),to(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Uo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tr:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case so:t=this.InterpolantFactoryMethodSmooth;break;case Nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return so;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;to(this.settings)&&(Yu(this.settings.inTangents,e),Yu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;to(this.settings)&&(Zu(this.settings.inTangents,e),Zu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&dp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===so,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let x=t[f+m];if(x!==t[d+m]||x!==t[u+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,to(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=mo;var Li=class extends mn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Tr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Fo.prototype.ValueTypeName="color";var Oo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Oo.prototype.ValueTypeName="number";var ko=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Xt.slerpFlat(r,0,a,c-o,a,c,l);return r}},na=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends mn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Tr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Bo.prototype.ValueTypeName="vector";var zo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wd=new zo,Ho=class{constructor(e){this.manager=e!==void 0?e:Wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},as=class extends Ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Dc=new ct,Ju=new C,Ku=new C,ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ju),Ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ku),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Dc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},no=new C,io=new Xt,Vn=new C,sa=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(no,io,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(no,io,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Si=new C,ju=new se,Qu=new se,Wt=class extends sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Qu),t.subVectors(Qu,ju)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Vc=class extends ia{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},ci=class extends Ys{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ra=class extends sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gc=class extends ia{constructor(){super(new ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ds=-90,Ns=1,Js=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Ds,Ns,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Ds,Ns,e,t);r.layers=this.layers,this.add(r);let a=new Wt(Ds,Ns,e,t);a.layers=this.layers,this.add(a);let o=new Wt(Ds,Ns,e,t);o.layers=this.layers,this.add(o);let l=new Wt(Ds,Ns,e,t);l.layers=this.layers,this.add(l);let c=new Wt(Ds,Ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Vo=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",wm=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",Em="[^"+Mh.replace("\\.","")+"]",Tm=/((?:WC+[\/:])*)/.source.replace("WC",Sh),Am=/(WCOD+)?/.source.replace("WCOD",Em),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),Im=new RegExp("^"+Tm+Am+Rm+Cm+"$"),Pm=["material","materials","bones","map"],Wc=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(e){let t=Im.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Wc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r_=new Float32Array(1);var Ch=class Ch{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ch.prototype.isMatrix2=!0;var qc=Ch;function wh(i,e,t,n){let s=Lm(n);switch(t){case ch:return i*e;case Jo:return i*e/s.components*s.byteLength;case Ko:return i*e/s.components*s.byteLength;case Ni:return i*e*2/s.components*s.byteLength;case jo:return i*e*2/s.components*s.byteLength;case hh:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case Qo:return i*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(i,16)*Math.max(e,8)/4;case el:case nl:return Math.max(i,8)*Math.max(e,8)/2;case sl:case rl:case ol:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case al:case fa:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wl:case El:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Al:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pa:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lm(i){switch(i){case ln:case rh:return{byteLength:1,components:1};case er:case ah:case kn:return{byteLength:2,components:1};case Yo:case Zo:return{byteLength:2,components:4};case On:case $o:case Tn:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ff(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Om(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let x=f[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,lg=`vec3 transformedNormal = objectNormal;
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
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wg=`#ifdef USE_GRADIENTMAP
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
}`,Eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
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
#endif`,Ug=`uniform sampler2D dfgLUT;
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
}`,Fg=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$g=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,e0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M0=`float getShadowMask() {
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
}`,S0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform float backgroundBlurriness;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,W0=`#if DEPTH_PACKING == 3200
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
}`,q0=`#define DISTANCE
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
}`,X0=`#define DISTANCE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,ev=`#define LAMBERT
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
}`,tv=`#define MATCAP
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
}`,nv=`#define MATCAP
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
}`,iv=`#define NORMAL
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
}`,sv=`#define NORMAL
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
}`,rv=`#define PHONG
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
}`,av=`#define PHONG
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
}`,ov=`#define STANDARD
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
}`,lv=`#define STANDARD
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
}`,cv=`#define TOON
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
}`,hv=`#define TOON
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
}`,uv=`uniform float size;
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
}`,dv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,pv=`uniform vec3 color;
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
}`,mv=`uniform float rotation;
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
}`,gv=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:km,alphahash_pars_fragment:Bm,alphamap_fragment:zm,alphamap_pars_fragment:Hm,alphatest_fragment:Vm,alphatest_pars_fragment:Gm,aomap_fragment:Wm,aomap_pars_fragment:qm,batching_pars_vertex:Xm,batching_vertex:$m,begin_vertex:Ym,beginnormal_vertex:Zm,bsdfs:Jm,iridescence_fragment:Km,bumpmap_pars_fragment:jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:tg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:ag,common:og,defaultnormal_vertex:lg,displacementmap_pars_vertex:cg,displacementmap_vertex:hg,emissivemap_fragment:ug,emissivemap_pars_fragment:dg,colorspace_fragment:fg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:vg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Cg,envmap_vertex:xg,fog_vertex:_g,fog_pars_vertex:bg,fog_fragment:Mg,fog_pars_fragment:Sg,gradientmap_pars_fragment:wg,lightmap_pars_fragment:Eg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Rg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Pg,lights_phong_fragment:Lg,lights_phong_pars_fragment:Dg,lights_physical_fragment:Ng,lights_physical_pars_fragment:Ug,lights_fragment_begin:Fg,lights_fragment_maps:Og,lights_fragment_end:kg,lightprobes_pars_fragment:Bg,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Gg,map_fragment:Wg,map_pars_fragment:qg,map_particle_fragment:Xg,map_particle_pars_fragment:$g,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:Zg,morphinstance_vertex:Jg,morphcolor_vertex:Kg,morphnormal_vertex:jg,morphtarget_pars_vertex:Qg,morphtarget_vertex:e0,normal_fragment_begin:t0,normal_fragment_maps:n0,normal_pars_fragment:i0,normal_pars_vertex:s0,normal_vertex:r0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:l0,clearcoat_pars_fragment:c0,iridescence_pars_fragment:h0,opaque_fragment:u0,packing:d0,premultiplied_alpha_fragment:f0,project_vertex:p0,dithering_fragment:m0,dithering_pars_fragment:g0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:_0,shadowmap_vertex:b0,shadowmask_pars_fragment:M0,skinbase_vertex:S0,skinning_pars_vertex:w0,skinning_vertex:E0,skinnormal_vertex:T0,specularmap_fragment:A0,specularmap_pars_fragment:R0,tonemapping_fragment:C0,tonemapping_pars_fragment:I0,transmission_fragment:P0,transmission_pars_fragment:L0,uv_pars_fragment:D0,uv_pars_vertex:N0,uv_vertex:U0,worldpos_vertex:F0,background_vert:O0,background_frag:k0,backgroundCube_vert:B0,backgroundCube_frag:z0,cube_vert:H0,cube_frag:V0,depth_vert:G0,depth_frag:W0,distance_vert:q0,distance_frag:X0,equirect_vert:$0,equirect_frag:Y0,linedashed_vert:Z0,linedashed_frag:J0,meshbasic_vert:K0,meshbasic_frag:j0,meshlambert_vert:Q0,meshlambert_frag:ev,meshmatcap_vert:tv,meshmatcap_frag:nv,meshnormal_vert:iv,meshnormal_frag:sv,meshphong_vert:rv,meshphong_frag:av,meshphysical_vert:ov,meshphysical_frag:lv,meshtoon_vert:cv,meshtoon_frag:hv,points_vert:uv,points_frag:dv,shadow_vert:fv,shadow_frag:pv,sprite_vert:mv,sprite_frag:gv},Se={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Zn={basic:{uniforms:Qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Qt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Qt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Qt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Qt([Se.points,Se.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Qt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Qt([Se.common,Se.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Qt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Qt([Se.sprite,Se.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Qt([Se.common,Se.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Qt([Se.lights,Se.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Zn.physical={uniforms:Qt([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Dl={r:0,b:0,g:0},vv=new ct,pf=new qe;pf.set(-1,0,0,0,1,0,0,0,1);function yv(i,e,t,n,s,r){let a=new Ae(0),o=s===!0?0:1,l,c,h=null,f=0,d=null;function u(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let _=v.backgroundBlurriness>0;S=e.get(S,_)}return S}function m(v){let S=!1,_=u(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,S){let _=u(S);_&&_.isCubeTexture?(c===void 0&&(c=new Ye(new Ri(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:ds(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vv.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pf),c.material.toneMapped=lt.getTransfer(_.colorSpace)!==mt,(h!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ye(new is(2,2),new wn({name:"BackgroundMaterial",uniforms:ds(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=lt.getTransfer(_.colorSpace)!==mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,S){v.getRGB(Dl,bh(i)),t.buffers.color.setClear(Dl.r,Dl.g,Dl.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:x,dispose:p}}function xv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,O,V,L,B){let H=!1,k=f(D,L,V,O);r!==k&&(r=k,c(r.object)),H=u(D,L,V,B),H&&m(D,L,V,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(D,O,V,L),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,O,V,L){let B=L.wireframe===!0,H=n[O.id];H===void 0&&(H={},n[O.id]=H);let k=D.isInstancedMesh===!0?D.id:0,X=H[k];X===void 0&&(X={},H[k]=X);let z=X[V.id];z===void 0&&(z={},X[V.id]=z);let $=z[B];return $===void 0&&($=d(l()),z[B]=$),$}function d(D){let O=[],V=[],L=[];for(let B=0;B<t;B++)O[B]=0,V[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:L,object:D,attributes:{},index:null}}function u(D,O,V,L){let B=r.attributes,H=O.attributes,k=0,X=V.getAttributes();for(let z in X)if(X[z].location>=0){let J=B[z],Ee=H[z];if(Ee===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(Ee=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(Ee=D.instanceColor)),J===void 0||J.attribute!==Ee||Ee&&J.data!==Ee.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function m(D,O,V,L){let B={},H=O.attributes,k=0,X=V.getAttributes();for(let z in X)if(X[z].location>=0){let J=H[z];J===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(J=D.instanceColor));let Ee={};Ee.attribute=J,J&&J.data&&(Ee.data=J.data),B[z]=Ee,k++}r.attributes=B,r.attributesNum=k,r.index=L}function x(){let D=r.newAttributes;for(let O=0,V=D.length;O<V;O++)D[O]=0}function g(D){p(D,0)}function p(D,O){let V=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;V[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),B[D]!==O&&(i.vertexAttribDivisor(D,O),B[D]=O)}function v(){let D=r.newAttributes,O=r.enabledAttributes;for(let V=0,L=O.length;V<L;V++)O[V]!==D[V]&&(i.disableVertexAttribArray(V),O[V]=0)}function S(D,O,V,L,B,H,k){k===!0?i.vertexAttribIPointer(D,O,V,B,H):i.vertexAttribPointer(D,O,V,L,B,H)}function _(D,O,V,L){x();let B=L.attributes,H=V.getAttributes(),k=O.defaultAttributeValues;for(let X in H){let z=H[X];if(z.location>=0){let $=B[X];if($===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let J=$.normalized,Ee=$.itemSize,Ne=e.get($);if(Ne===void 0)continue;let j=Ne.buffer,le=Ne.type,be=Ne.bytesPerElement,Oe=le===i.INT||le===i.UNSIGNED_INT||$.gpuType===$o;if($.isInterleavedBufferAttribute){let xe=$.data,ke=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,je=$.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let ze=0;ze<z.locationSize;ze++)p(z.location+ze,xe.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let ze=0;ze<z.locationSize;ze++)g(z.location+ze);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ze=0;ze<z.locationSize;ze++)S(z.location+ze,Ee/z.locationSize,le,J,ke*be,(je+Ee/z.locationSize*ze)*be,Oe)}else{if($.isInstancedBufferAttribute){for(let xe=0;xe<z.locationSize;xe++)p(z.location+xe,$.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xe=0;xe<z.locationSize;xe++)g(z.location+xe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let xe=0;xe<z.locationSize;xe++)S(z.location+xe,Ee/z.locationSize,le,J,Ee*be,Ee/z.locationSize*xe*be,Oe)}}else if(k!==void 0){let J=k[X];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(z.location,J);break;case 3:i.vertexAttrib3fv(z.location,J);break;case 4:i.vertexAttrib4fv(z.location,J);break;default:i.vertexAttrib1fv(z.location,J)}}}}v()}function T(){I();for(let D in n){let O=n[D];for(let V in O){let L=O[V];for(let B in L){let H=L[B];for(let k in H)h(H[k].object),delete H[k];delete L[B]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let V in O){let L=O[V];for(let B in L){let H=L[B];for(let k in H)h(H[k].object),delete H[k];delete L[B]}}delete n[D.id]}function y(D){for(let O in n){let V=n[O];for(let L in V){let B=V[L];if(B[D.id]===void 0)continue;let H=B[D.id];for(let k in H)h(H[k].object),delete H[k];delete B[D.id]}}}function M(D){for(let O in n){let V=n[O],L=D.isInstancedMesh===!0?D.id:0,B=V[L];if(B!==void 0){for(let H in B){let k=B[H];for(let X in k)h(k[X].object),delete k[X];delete B[H]}delete V[L],Object.keys(V).length===0&&delete n[O]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function _v(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Bn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ln&&y!==Tn&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:T,samples:w}}function Mv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,S=v*4,_=p.clippingState||null;l.value=_,_=h(m,d,S,u);for(let T=0;T!==S;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=u+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,_=u;S!==x;++S,_+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var va=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:os});r.uniforms.tEquirect.value=t;let a=new Ye(s,r),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=rn),new Js(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},qd=256,Sv=3,wv=20,mf=256,gf=16,Ev=3,Tv=new C,Av=new Ae,Ul=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Js(1,10,null),this._boxMesh=new Ye(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Tv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Av));let g=new Js(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qd,vh(e))}_fromTexture(e,t){e.mapping===cs||e.mapping===Qs?this._setSize(e.image.length===0?qd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xd(e,!1,!1),n=Math.log2(e)-Sv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cs||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$d()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rv(),this._integrationMaterial=Cv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ev)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(mf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Iv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Xd(i,e,t){return new va(i,{minFilter:ui,generateMipmaps:e,type:kn,colorSpace:Ar,depthBuffer:t})}function ya(i,e,t){return new wn({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:on,blending:os,depthTest:!1,depthWrite:!1})}function Rv(){return ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mf}u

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
	`)}function Cv(){return ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gf}},`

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
	`)}function Iv(){return ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wv}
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
	`)}function $d(){return ya("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yd(){return ya("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Pv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Wo||u===qo)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new va(m.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===Wo||u===qo,x=u===cs||u===Qs;if(m||x){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Ul(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Ul(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,u){return u===Wo?d.mapping=cs:u===qo&&(d.mapping=Qs),d}function l(d){let u=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Lv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&br("WebGLRenderer: "+n+" extension not supported."),s}}}function Dv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function f(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,S=g.count>=65535?Ur:Nr,_=new S(Math.ceil(v/3)*6,1),T=_.array;if(x!==null){let y=x.array;p=x.version;for(let M=0,I=0;M<v;M+=3){let R=y[M+0],D=y[M+1],O=y[M+2];T[I++]=R,T[I++]=D,T[I++]=D,T[I++]=O,T[I++]=O,T[I++]=R}}else{p=g.version;for(let y=0,M=0;y<v;y+=3){let I=y+0,R=y+1,D=y+2;T[M++]=I,T[M++]=R,T[M++]=R,T[M++]=D,T[M++]=D,T[M++]=I}}_.version=p;let w=r.get(m);w&&e.remove(w),r.set(m,_)}function d(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function Nv(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let x=0;for(let g=0;g<u;g++)x+=d[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Uv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fv(i,e,t){let n=new WeakMap,s=new wt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let I=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;u===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let _=o.attributes.position.count*S,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*T*4*f),y=new Pr(w,_,T,f);y.type=Tn,y.needsUpdate=!0;let M=S*4;for(let R=0;R<f;R++){let D=g[R],O=p[R],V=v[R],L=_*T*4*R;for(let B=0;B<D.count;B++){let H=B*M;u===!0&&(s.fromBufferAttribute(D,B),w[L+H+0]=s.x,w[L+H+1]=s.y,w[L+H+2]=s.z,w[L+H+3]=0),m===!0&&(s.fromBufferAttribute(O,B),w[L+H+4]=s.x,w[L+H+5]=s.y,w[L+H+6]=s.z,w[L+H+7]=0),x===!0&&(s.fromBufferAttribute(V,B),w[L+H+8]=s.x,w[L+H+9]=s.y,w[L+H+10]=s.z,w[L+H+11]=V.itemSize===4?s.w:1)}}d={count:f,texture:y,size:new se(_,T)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ov(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var kv={[jc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[eh]:"CINEON_TONE_MAPPING",[oa]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function Bv(i,e,t,n,s,r){let a=new dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ut;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let f=new Co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ye(h,f),u=new ra(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,v=null,S=[],_=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let y=0;y<S.length;y++){let M=S[y];M.setSize&&M.setSize(T,w)}},this.setEffects=function(T){S=T,_=S.length>0&&S[0].isRenderPass===!0;let w=a.width,y=a.height;S.length>0&&o===null&&(o=new dn(w,y,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(w,y,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(I=>I.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new li(w,y),r===!0&&(c.format=di,c.type=hs)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let I=0;I<S.length;I++){let R=S[I];R.setSize&&R.setSize(w,y),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(g||T.toneMapping===$n&&S.length===0)return!1;if(v=w,w!==null){let y=w.width,M=w.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return _===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=$n,!0},this.hasRenderPass=function(){return _},this.end=function(T,w){T.toneMapping=p,g=!0;let y=a,M=o;for(let I=0;I<S.length;I++){let R=S[I];R.enabled!==!1&&(R.render(T,M,y,w),R.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,f.defines={},lt.getTransfer(m)===mt&&(f.defines.SRGB_TRANSFER="");let I=kv[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(v),T.render(d,u),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var vf=new an,yf=new li(1,1),xf=new Hr(1),_f=new Pr,bf=new yo,Mf=new zr,Zd=[],Jd=[],Kd=new Float32Array(16),jd=new Float32Array(9),Qd=new Float32Array(4);function ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zd[s];if(r===void 0&&(r=new Float32Array(s),Zd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fl(i,e){let t=Jd[e];t===void 0&&(t=new Int32Array(e),Jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;Qd.set(n),i.uniformMatrix2fv(this.addr,!1,Qd),Bt(t,n)}}function qv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;jd.set(n),i.uniformMatrix3fv(this.addr,!1,jd),Bt(t,n)}}function Xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;Kd.set(n),i.uniformMatrix4fv(this.addr,!1,Kd),Bt(t,n)}}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Ol(i){return i.version===0&&(i.compareFunction=fh,i.needsUpdate=!0),i}function ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ol(yf):r=vf,t.setTexture2D(e||r,s)}function ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bf,s)}function iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ol(xf):r=Mf,t.setTextureCube(e||r,s)}function sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_f,s)}function ry(i){switch(i){case 5126:return zv;case 35664:return Hv;case 35665:return Vv;case 35666:return Gv;case 35674:return Wv;case 35675:return qv;case 35676:return Xv;case 5124:case 35670:return $v;case 35667:case 35671:return Yv;case 35668:case 35672:return Zv;case 35669:case 35673:return Jv;case 5125:return Kv;case 36294:return jv;case 36295:return Qv;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(i,e){i.uniform1fv(this.addr,e)}function oy(i,e){let t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function ly(i,e){let t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function cy(i,e){let t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function hy(i,e){let t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function uy(i,e){let t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dy(i,e){let t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fy(i,e){i.uniform1iv(this.addr,e)}function py(i,e){i.uniform2iv(this.addr,e)}function my(i,e){i.uniform3iv(this.addr,e)}function gy(i,e){i.uniform4iv(this.addr,e)}function vy(i,e){i.uniform1uiv(this.addr,e)}function yy(i,e){i.uniform2uiv(this.addr,e)}function xy(i,e){i.uniform3uiv(this.addr,e)}function _y(i,e){i.uniform4uiv(this.addr,e)}function by(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ol(yf):a=vf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function My(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bf,r[a])}function Sy(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ol(xf):a=Mf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function wy(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_f,r[a])}function Ey(i){switch(i){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return vy;case 36294:return yy;case 36295:return xy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return wy}}var Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}},Dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ey(t.type)}},Nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function ef(i,e){i.seq.push(e),i.map[e.id]=e}function Ty(i,e,t){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),a=Ih.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ef(t,c===void 0?new Lh(o,i,e):new Dh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Nh(o),ef(t,f)),t=f}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ty(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function tf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ay=37297,Ry=0;function Cy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var nf=new qe;function Iy(i){lt._getMatrix(nf,lt.workingColorSpace,i);let e=`mat3( ${nf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Rr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cy(i.getShaderSource(e),o)}else return r}function Py(i,e){let t=Iy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ly={[jc]:"Linear",[Qc]:"Reinhard",[eh]:"Cineon",[oa]:"ACESFilmic",[nh]:"AgX",[ih]:"Neutral",[th]:"Custom"};function Dy(i,e){let t=Ly[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nl=new C;function Ny(){lt.getLuminanceCoefficients(Nl);let i=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function Fy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ga(i){return i!==""}function rf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function af(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(ky,By)}function By(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uh(t)}var zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(i){return i.replace(zy,Hy)}function Hy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Vy={[aa]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function Gy(i){return Vy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wy={[Qs]:"ENVMAP_MODE_REFRACTION"};function qy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xy={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[bd]:"ENVMAP_BLENDING_MIX",[Md]:"ENVMAP_BLENDING_ADD"};function $y(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xy[i.combine]||"ENVMAP_BLENDING_NONE"}function Yy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Gy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qy(t),f=$y(t),d=Uy(t),u=Fy(r),m=s.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ga).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ga).join(`
`),g.length>0&&(g+=`
`)):(x=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),g=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?et.tonemapping_pars_fragment:"",t.toneMapping!==$n?Dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Py("linearToOutputTexel",t.outputColorSpace),Ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),a=Uh(a),a=rf(a,t),a=af(a,t),o=Uh(o),o=rf(o,t),o=af(o,t),a=of(a),o=of(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+x+a,S=p+g+o,_=tf(s,s.VERTEX_SHADER,v),T=tf(s,s.FRAGMENT_SHADER,S);s.attachShader(m,_),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(_)||"",V=s.getShaderInfoLog(T)||"",L=D.trim(),B=O.trim(),H=V.trim(),k=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,T);else{let z=sf(s,_,"vertex"),$=sf(s,T,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+z+`
`+$)}else L!==""?Ve("WebGLProgram: Program Info Log:",L):(B===""||H==="")&&(X=!1);X&&(R.diagnostics={runnable:k,programLog:L,vertexShader:{log:B,prefix:x},fragmentShader:{log:H,prefix:g}})}s.deleteShader(_),s.deleteShader(T),y=new tr(s,m),M=Oy(s,m)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Ay)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ry++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=T,this}var Zy=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oh(e),t.set(e,n)),n}},Oh=class{constructor(e){this.id=Zy++,this.code=e,this.usedTimes=0}};function Jy(i){return i===Ni||i===fa||i===pa}function Ky(i,e,t,n,s,r){let a=new Lr,o=new Fh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,I,R,D,O){let V=R.fog,L=D.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||B,H),X=d[y.type],z=n.precision;y.precision!==null&&(z=n.getMaxPrecision(y.precision),z!==y.precision&&Ve("WebGLProgram.getParameters:",y.precision,"not supported, using",z,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,J=$!==void 0?$.length:0,Ee=0;L.morphAttributes.position!==void 0&&(Ee=1),L.morphAttributes.normal!==void 0&&(Ee=2),L.morphAttributes.color!==void 0&&(Ee=3);let Ne,j,le,be;if(X){let Me=Zn[X];Ne=Me.vertexShader,j=Me.fragmentShader}else{Ne=y.vertexShader,j=y.fragmentShader;let Me=o.getVertexShaderStage(y),gt=o.getFragmentShaderStage(y);o.update(y,Me,gt),le=Me.id,be=gt.id}let Oe=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),ke=D.isInstancedMesh===!0,je=D.isBatchedMesh===!0,ze=!!y.map,Ze=!!y.matcap,tt=!!k,ie=tt&&k.isPMREMTexture===!0,de=!!y.aoMap,ce=!!y.lightMap,Te=!!y.bumpMap&&y.wireframe===!1,_e=!!y.normalMap,Je=!!y.displacementMap,Ue=!!y.emissiveMap,st=!!y.metalnessMap,rt=!!y.roughnessMap,ft=y.anisotropy>0,F=y.clearcoat>0,Dt=y.diffuseRoughness>0,it=y.dispersion>0,yt=y.retroreflectivity>0,ge=y.iridescence>0,Ct=y.sheen>0,He=y.transmission>0,We=ft&&!!y.anisotropyMap,P=F&&!!y.clearcoatMap,E=F&&!!y.clearcoatNormalMap,W=F&&!!y.clearcoatRoughnessMap,re=Dt&&!!y.diffuseRoughnessMap,ne=ge&&!!y.iridescenceMap,he=ge&&!!y.iridescenceThicknessMap,ve=Ct&&!!y.sheenColorMap,Q=Ct&&!!y.sheenRoughnessMap,ee=!!y.specularMap,fe=!!y.specularColorMap,N=!!y.specularIntensityMap,te=He&&!!y.transmissionMap,K=He&&!!y.thicknessMap,pe=!!y.gradientMap,oe=!!y.alphaMap,ue=y.alphaTest>0,Fe=!!y.alphaHash,Qe=!!y.extensions,ae=$n;y.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Be=ie?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ke={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:Ne,fragmentShader:j,defines:y.defines,customVertexShaderID:le,customFragmentShaderID:be,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:z,batching:je,batchingColor:je&&D._colorsTexture!==null,instancing:ke,instancingColor:ke&&D.instanceColor!==null,instancingMorph:ke&&D.morphTexture!==null,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ze,matcap:Ze,envMap:tt,envMapMode:tt&&k.mapping,envMapPMREM:ie,envMapMaxLod:ie?Be.length-1:null,envMapSize:ie?Be[0].width:null,aoMap:de,lightMap:ce,bumpMap:Te,normalMap:_e,displacementMap:Je,emissiveMap:Ue,normalMapObjectSpace:_e&&y.normalMapType===Ed,normalMapTangentSpace:_e&&y.normalMapType===Il,packedNormalMap:_e&&y.normalMapType===Il&&Jy(y.normalMap.format),metalnessMap:st,roughnessMap:rt,anisotropy:ft,anisotropyMap:We,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Dt,diffuseRoughnessMap:re,dispersion:it,retroreflection:yt,iridescence:ge,iridescenceMap:ne,iridescenceThicknessMap:he,sheen:Ct,sheenColorMap:ve,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:fe,specularIntensityMap:N,transmission:He,transmissionMap:te,thicknessMap:K,gradientMap:pe,opaque:y.transparent===!1&&y.blending===js&&y.alphaToCoverage===!1,alphaMap:oe,alphaTest:ue,alphaHash:Fe,combine:y.combine,mapUv:ze&&u(y.map.channel),aoMapUv:de&&u(y.aoMap.channel),lightMapUv:ce&&u(y.lightMap.channel),bumpMapUv:Te&&u(y.bumpMap.channel),normalMapUv:_e&&u(y.normalMap.channel),displacementMapUv:Je&&u(y.displacementMap.channel),emissiveMapUv:Ue&&u(y.emissiveMap.channel),metalnessMapUv:st&&u(y.metalnessMap.channel),roughnessMapUv:rt&&u(y.roughnessMap.channel),anisotropyMapUv:We&&u(y.anisotropyMap.channel),clearcoatMapUv:P&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&u(y.sheenRoughnessMap.channel),specularMapUv:ee&&u(y.specularMap.channel),specularColorMapUv:fe&&u(y.specularColorMap.channel),specularIntensityMapUv:N&&u(y.specularIntensityMap.channel),transmissionMapUv:te&&u(y.transmissionMap.channel),thicknessMapUv:K&&u(y.thicknessMap.channel),alphaMapUv:oe&&u(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_e||ft),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(ze||oe),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&_e===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Ee,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:O.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:ze&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===mt,decodeVideoTextureEmissive:Ue&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ot,flipSided:y.side===on,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Qe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&y.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function x(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)M.push(I),M.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(M,y),p(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function p(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let M=d[y.type],I;if(M){let R=Zn[M];I=Vd.clone(R.uniforms)}else I=y.uniforms;return I}function S(y,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new Yy(i,M,y,s),c.push(I),h.set(M,I)),I}function _(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:w}}function jy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,m,x,g,p){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:u,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:p},i[e]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=m,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=p),e++,v}function l(d,u,m,x,g,p,v){v.reversedDepth===!0&&(g=-g);let S=o(d,u,m,x,g,p);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(d,u,m,x,g,p){let v=o(d,u,m,x,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,u){t.length>1&&t.sort(d||Qy),n.length>1&&n.sort(u||cf),s.length>1&&s.sort(u||cf)}function f(){for(let d=e,u=i.length;d<u;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function ex(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hf,i.set(n,[a])):s>=r.length?(a=new hf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ae};break;case"SpotLight":t={position:new C,direction:new C,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function nx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ix=0;function sx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rx(i){let e=new tx,t=nx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new ct,a=new ct;function o(c){let h=0,f=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,v=0,S=0,_=0,T=0,w=0,y=0,M=0,I=0,R=0;c.sort(sx);for(let O=0,V=c.length;O<V;O++){let L=c[O],B=L.color,H=L.intensity,k=L.distance,X=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ni?X=L.shadow.map.texture:X=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*H,f+=B.g*H,d+=B.b*H;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],H);R++}else if(L.isSunLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,J=t.get(L);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=X;let Ee=$.getViewportCount();for(let Ne=0;Ne<Ee;Ne++)n.sunShadowMatrix[x+Ne]=$.getMatrix(Ne),n.sunShadowCascade[x+Ne]=$._cascadeData[Ne];x+=Ee,m++}n.sun[u]=z,u++}else if(L.isDirectionalLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,J=t.get(L);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=L.shadow.matrix,T++}n.directional[g]=z,g++}else if(L.isSpotLight){let z=e.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(B).multiplyScalar(H),z.distance=k,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[v]=z;let $=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,$.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[v]=$.matrix,L.castShadow){let J=t.get(L);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=X,y++}v++}else if(L.isRectAreaLight){let z=e.get(L);z.color.copy(B).multiplyScalar(H),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=z,S++}else if(L.isPointLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let $=L.shadow,J=t.get(L);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,J.shadowCameraNear=$.camera.near,J.shadowCameraFar=$.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=L.shadow.matrix,w++}n.point[p]=z,p++}else if(L.isHemisphereLight){let z=e.get(L);z.skyColor.copy(L.color).multiplyScalar(H),z.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[_]=z,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let D=n.hash;(D.sunLength!==u||D.directionalLength!==g||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==S||D.hemiLength!==_||D.numSunShadows!==m||D.numDirectionalShadows!==T||D.numPointShadows!==w||D.numSpotShadows!==y||D.numSpotMaps!==M||D.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=g,n.spot.length=v,n.rectArea.length=S,n.point.length=p,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,D.sunLength=u,D.directionalLength=g,D.pointLength=p,D.spotLength=v,D.rectAreaLength=S,D.hemiLength=_,D.numSunShadows=m,D.numDirectionalShadows=T,D.numPointShadows=w,D.numSpotShadows=y,D.numSpotMaps=M,D.numLightProbes=R,n.version=ix++)}function l(c,h){let f=0,d=0,u=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let _=c[v];if(_.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(p),f++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(_.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function uf(i){let e=new rx(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ax(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new uf(i),e.set(s,[o])):r>=a.length?(o=new uf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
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
}`,cx=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],hx=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],df=new ct,ma=new C,Ph=new C;function ux(i,e,t){let n=new Ti,s=new se,r=new se,a=new wt,o=new Io,l=new Po,c={},h=t.maxTextureSize,f={[En]:on,[on]:En,[Ot]:Ot},d=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:ox,fragmentShader:lx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new ut;m.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ye(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let p=this.type;this.render=function(w,y,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===nd&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(os),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=p!==this.type;V&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=w.length;L<B;L++){let H=w[L],k=H.shadow;if(k===void 0){Ve("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let X=k.getFrameExtents();s.multiply(X),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,k.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=z,k.map===null||V===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ks){if(H.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new dn(s.x,s.y,{format:Ni,type:kn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new li(s.x,s.y,Tn),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=oi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=qt,k.map.depthTexture.magFilter=qt}else H.isPointLight?(k.map=new va(s.x),k.map.depthTexture=new Hr(s.x,On)):(k.map=new dn(s.x,s.y),k.map.depthTexture=new li(s.x,s.y,On)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=oi,this.type===aa?(k.map.depthTexture.compareFunction=z?dh:uh,k.map.depthTexture.minFilter=rn,k.map.depthTexture.magFilter=rn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=qt,k.map.depthTexture.magFilter=qt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,M);let J=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let Ee=0;Ee<$;Ee++){let Ne=k.getCamera(Ee);if(H.isPointLight){let j=k.camera,le=k.matrix,be=H.distance||j.far;be!==j.far&&(j.far=be,j.updateProjectionMatrix()),ma.setFromMatrixPosition(H.matrixWorld),j.position.copy(ma),Ph.copy(j.position),Ph.add(cx[Ee]),j.up.copy(hx[Ee]),j.lookAt(Ph),j.updateMatrixWorld(),le.makeTranslation(-ma.x,-ma.y,-ma.z),df.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(df,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(k.map),i.clear());let j=k.getViewport(Ee);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),O.viewport(a)}n=k.getFrustum(Ee),_(y,M,Ne,H,J,this.type)}k.isPointLightShadow!==!0&&this.type===Ks&&v(k,M),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,R,D)};function v(w,y){let M=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new dn(s.x,s.y,{format:Ni,type:kn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(y,null,M,d,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(y,null,M,u,x,null)}function S(w,y,M,I){let R=null,D=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=R.uuid,V=y.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let B=L[V];B===void 0&&(B=R.clone(),L[V]=B,y.addEventListener("dispose",T)),R=B}if(R.visible=y.visible,R.wireframe=y.wireframe,I===Ks?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:f[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=M}return R}function _(w,y,M,I,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Ks)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let L=e.update(w),B=w.material;if(Array.isArray(B)){let H=L.groups;for(let k=0,X=H.length;k<X;k++){let z=H[k],$=B[z.materialIndex];if($&&$.visible){let J=S(w,$,I,D);w.onBeforeShadow(i,w,y,M,L,J,z),i.renderBufferDirect(M,null,L,J,w,z),w.onAfterShadow(i,w,y,M,L,J,z)}}}else if(B.visible){let H=S(w,B,I,D);w.onBeforeShadow(i,w,y,M,L,H,null),i.renderBufferDirect(M,null,L,H,w,null),w.onAfterShadow(i,w,y,M,L,H,null)}}let V=w.children;for(let L=0,B=V.length;L<B;L++)_(V[L],y,M,I,R,D)}function T(w){w.target.removeEventListener("dispose",T);for(let M in c){let I=c[M],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function dx(i,e){function t(){let N=!1,te=new wt,K=null,pe=new wt(0,0,0,0);return{setMask:function(oe){K!==oe&&!N&&(i.colorMask(oe,oe,oe,oe),K=oe)},setLocked:function(oe){N=oe},setClear:function(oe,ue,Fe,Qe,ae){ae===!0&&(oe*=Qe,ue*=Qe,Fe*=Qe),te.set(oe,ue,Fe,Qe),pe.equals(te)===!1&&(i.clearColor(oe,ue,Fe,Qe),pe.copy(te))},reset:function(){N=!1,K=null,pe.set(-1,0,0,0)}}}function n(){let N=!1,te=!1,K=null,pe=null,oe=null;return{setReversed:function(ue){if(te!==ue){let Fe=e.get("EXT_clip_control");ue?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),te=ue;let Qe=oe;oe=null,this.setClear(Qe)}},getReversed:function(){return te},setTest:function(ue){ue?xe(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(ue){K!==ue&&!N&&(i.depthMask(ue),K=ue)},setFunc:function(ue){if(te&&(ue=Ud[ue]),pe!==ue){switch(ue){case ao:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case lo:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case ho:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=ue}},setLocked:function(ue){N=ue},setClear:function(ue){oe!==ue&&(oe=ue,te&&(ue=1-ue),i.clearDepth(ue))},reset:function(){N=!1,K=null,pe=null,oe=null,te=!1}}}function s(){let N=!1,te=null,K=null,pe=null,oe=null,ue=null,Fe=null,Qe=null,ae=null;return{setTest:function(Be){N||(Be?xe(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Be){te!==Be&&!N&&(i.stencilMask(Be),te=Be)},setFunc:function(Be,Ke,Me){(K!==Be||pe!==Ke||oe!==Me)&&(i.stencilFunc(Be,Ke,Me),K=Be,pe=Ke,oe=Me)},setOp:function(Be,Ke,Me){(ue!==Be||Fe!==Ke||Qe!==Me)&&(i.stencilOp(Be,Ke,Me),ue=Be,Fe=Ke,Qe=Me)},setLocked:function(Be){N=Be},setClear:function(Be){ae!==Be&&(i.clearStencil(Be),ae=Be)},reset:function(){N=!1,te=null,K=null,pe=null,oe=null,ue=null,Fe=null,Qe=null,ae=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],x=null,g=!1,p=null,v=null,S=null,_=null,T=null,w=null,y=null,M=new Ae(0,0,0),I=0,R=!1,D=null,O=null,V=null,L=null,B=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=X>=2);let $=null,J={},Ee=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),j=new wt().fromArray(Ee),le=new wt().fromArray(Ne);function be(N,te,K,pe){let oe=new Uint8Array(4),ue=i.createTexture();i.bindTexture(N,ue),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<K;Fe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(te+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return ue}let Oe={};Oe[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(Fs),Te(!1),_e(Xc),xe(i.CULL_FACE),de(os);function xe(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ke(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function je(N,te){return d[N]!==te?(i.bindFramebuffer(N,te),d[N]=te,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function ze(N,te){let K=m,pe=!1;if(N){K=u.get(te),K===void 0&&(K=[],u.set(te,K));let oe=N.textures;if(K.length!==oe.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Fe=oe.length;ue<Fe;ue++)K[ue]=i.COLOR_ATTACHMENT0+ue;K.length=oe.length,pe=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,pe=!0);pe&&i.drawBuffers(K)}function Ze(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let tt={[ls]:i.FUNC_ADD,[sd]:i.FUNC_SUBTRACT,[rd]:i.FUNC_REVERSE_SUBTRACT};tt[ad]=i.MIN,tt[od]=i.MAX;let ie={[ld]:i.ZERO,[cd]:i.ONE,[hd]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[dd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[vd]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[xd]:i.CONSTANT_ALPHA,[_d]:i.ONE_MINUS_CONSTANT_ALPHA};function de(N,te,K,pe,oe,ue,Fe,Qe,ae,Be){if(N===os){g===!0&&(ke(i.BLEND),g=!1);return}if(g===!1&&(xe(i.BLEND),g=!0),N!==id){if(N!==p||Be!==R){if((v!==ls||T!==ls)&&(i.blendEquation(i.FUNC_ADD),v=ls,T=ls),Be)switch(N){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",N);break}else switch(N){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $c:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",N);break}S=null,_=null,w=null,y=null,M.set(0,0,0),I=0,p=N,R=Be}return}oe=oe||te,ue=ue||K,Fe=Fe||pe,(te!==v||oe!==T)&&(i.blendEquationSeparate(tt[te],tt[oe]),v=te,T=oe),(K!==S||pe!==_||ue!==w||Fe!==y)&&(i.blendFuncSeparate(ie[K],ie[pe],ie[ue],ie[Fe]),S=K,_=pe,w=ue,y=Fe),(Qe.equals(M)===!1||ae!==I)&&(i.blendColor(Qe.r,Qe.g,Qe.b,ae),M.copy(Qe),I=ae),p=N,R=!1}function ce(N,te){N.side===Ot?ke(i.CULL_FACE):xe(i.CULL_FACE);let K=N.side===on;te&&(K=!K),Te(K),N.blending===js&&N.transparent===!1?de(os):de(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let pe=N.stencilWrite;o.setTest(pe),pe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ue(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function _e(N){N!==ed?(xe(i.CULL_FACE),N!==O&&(N===Xc?i.cullFace(i.BACK):N===td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),O=N}function Je(N){N!==V&&(k&&i.lineWidth(N),V=N)}function Ue(N,te,K){N?(xe(i.POLYGON_OFFSET_FILL),(L!==te||B!==K)&&(L=te,B=K,a.getReversed()&&(te=-te,K=-K),i.polygonOffset(te,K))):ke(i.POLYGON_OFFSET_FILL)}function st(N){N?xe(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function rt(N){N===void 0&&(N=i.TEXTURE0+H-1),$!==N&&(i.activeTexture(N),$=N)}function ft(N,te,K){K===void 0&&($===null?K=i.TEXTURE0+H-1:K=$);let pe=J[K];pe===void 0&&(pe={type:void 0,texture:void 0},J[K]=pe),(pe.type!==N||pe.texture!==te)&&($!==K&&(i.activeTexture(K),$=K),i.bindTexture(N,te||Oe[N]),pe.type=N,pe.texture=te)}function F(){let N=J[$];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Dt(){try{i.compressedTexImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function yt(){try{i.texSubImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function ge(){try{i.texSubImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function We(){try{i.texStorage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function P(){try{i.texStorage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function E(){try{i.texImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function W(){try{i.texImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function re(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function ne(N,te){f[N]!==te&&(i.pixelStorei(N,te),f[N]=te)}function he(N){j.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function ve(N){le.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),le.copy(N))}function Q(N,te){let K=c.get(te);K===void 0&&(K=new WeakMap,c.set(te,K));let pe=K.get(N);pe===void 0&&(pe=i.getUniformBlockIndex(te,N.name),i.uniformBlockBinding(te,pe,pe),K.set(N,pe))}function ee(N,te,K){let oe=c.get(te).get(N);l[oe]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,K),l[oe]=K)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},$=null,J={},d={},l={},u=new WeakMap,m=[],x=null,g=!1,p=null,v=null,S=null,_=null,T=null,w=null,y=null,M=new Ae(0,0,0),I=0,R=!1,D=null,O=null,V=null,L=null,B=null,j.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:ke,bindFramebuffer:je,drawBuffers:ze,useProgram:Ze,setBlending:de,setMaterial:ce,setFlipSided:Te,setCullFace:_e,setLineWidth:Je,setPolygonOffset:Ue,setScissorTest:st,activeTexture:rt,bindTexture:ft,unbindTexture:F,compressedTexImage2D:Dt,compressedTexImage3D:it,texImage2D:E,texImage3D:W,pixelStorei:ne,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:We,texStorage3D:P,texSubImage2D:yt,texSubImage3D:ge,compressedTexSubImage2D:Ct,compressedTexSubImage3D:He,scissor:he,viewport:ve,reset:fe}}function fx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,f=new Set,d,u=new WeakMap,m=new Set,x=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return g?new OffscreenCanvas(P,E):Cr("canvas")}function v(P,E,W){let re=1,ne=We(P);if((ne.width>W||ne.height>W)&&(re=W/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let he=Math.floor(re*ne.width),ve=Math.floor(re*ne.height);d===void 0&&(d=p(he,ve));let Q=E?p(he,ve):d;return Q.width=he,Q.height=ve,Q.getContext("2d").drawImage(P,0,0,he,ve),Ve("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+he+"x"+ve+")."),Q}else return"data"in P&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function S(P){return P.generateMipmaps}function _(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,E,W,re,ne,he=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ve;re&&(ve=e.get("EXT_texture_norm16"),ve||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&ve&&(Q=ve.R16_EXT),W===i.SHORT&&ve&&(Q=ve.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),E===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&ve&&(Q=ve.RG16_EXT),W===i.SHORT&&ve&&(Q=ve.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&ve&&(Q=ve.RGB16_EXT),W===i.SHORT&&ve&&(Q=ve.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let ee=he?Rr:lt.getTransfer(ne);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=ee===mt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ve&&(Q=ve.RGBA16_EXT),W===i.SHORT&&ve&&(Q=ve.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(P,E){let W;return P?E===null||E===On||E===hs?W=i.DEPTH24_STENCIL8:E===Tn?W=i.DEPTH32F_STENCIL8:E===er&&(W=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===On||E===hs?W=i.DEPTH_COMPONENT24:E===Tn?W=i.DEPTH_COMPONENT32F:E===er&&(W=i.DEPTH_COMPONENT16),W}function M(P,E){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==qt&&P.minFilter!==rn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function I(P){let E=new WeakRef(P);n.get(P).__ref=E,m.add(E),x.register(P,E,E)}function R(P){let E=n.get(P).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function D(P){V(P.target)}function O(P){L(P.target)}function V(P){P.removeEventListener("dispose",D),R(P),H(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function L(P){P.removeEventListener("dispose",O),R(P),X(P)}function B(){for(let P of m){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):V(E))}m.clear(),f.clear()}function H(P){let E=n.get(P);if(E.__webglInit===void 0)return;let W=P.source,re=u.get(W);if(re){let ne=re[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&k(P),Object.keys(re).length===0&&u.delete(W)}n.remove(P)}function k(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let W=P.source,re=u.get(W);delete re[E.__cacheKey],a.memory.textures--}function X(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&V(W),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let he=0;he<E.__webglFramebuffer[ne].length;he++)i.deleteFramebuffer(E.__webglFramebuffer[ne][he]);else i.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)i.deleteFramebuffer(E.__webglFramebuffer[ne]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let re=P.textures;for(let ne=0,he=re.length;ne<he;ne++){let ve=n.get(re[ne]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(re[ne])}n.remove(P)}let z=0;function $(){z=0}function J(){return z}function Ee(P){z=P}function Ne(){let P=z;return P>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,P}function j(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function le(P,E){let W=n.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let re=P.image;if(re===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(W,P,E);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function be(P,E){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){ce(W,P,E);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function Oe(P,E){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){ce(W,P,E);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function xe(P,E){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Te(W,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let ke={[Zi]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},je={[qt]:i.NEAREST,[Sd]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Xo]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},ze={[Ad]:i.NEVER,[fh]:i.ALWAYS,[Rd]:i.LESS,[uh]:i.LEQUAL,[Cd]:i.EQUAL,[dh]:i.GEQUAL,[Id]:i.GREATER,[Pd]:i.NOTEQUAL};function Ze(P,E){if(E.type===Tn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===rn||E.magFilter===Xo||E.magFilter===la||E.magFilter===ui||E.minFilter===rn||E.minFilter===Xo||E.minFilter===la||E.minFilter===ui)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ke[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ke[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ke[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,je[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,je[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ze[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qt||E.minFilter!==la&&E.minFilter!==ui||E.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function tt(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",D),I(E));let re=E.source,ne=u.get(re);ne===void 0&&(ne={},u.set(re,ne));let he=j(E);if(he!==P.__cacheKey){ne[he]===void 0&&(ne[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[he].usedTimes++;let ve=ne[P.__cacheKey];ve!==void 0&&(ne[P.__cacheKey].usedTimes--,ve.usedTimes===0&&k(E)),P.__cacheKey=he,P.__webglTexture=ne[he].texture}return W}function ie(P,E,W){return Math.floor(Math.floor(P/W)/E)}function de(P,E,W,re){let he=P.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,re,E.data);else{he.sort((N,te)=>N.start-te.start);let ve=0;for(let N=1;N<he.length;N++){let te=he[ve],K=he[N],pe=te.start+te.count,oe=ie(K.start,E.width,4),ue=ie(te.start,E.width,4);K.start<=pe+1&&oe===ue&&ie(K.start+K.count-1,E.width,4)===oe?te.count=Math.max(te.count,K.start+K.count-te.start):(++ve,he[ve]=K)}he.length=ve+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let N=0,te=he.length;N<te;N++){let K=he[N],pe=Math.floor(K.start/4),oe=Math.ceil(K.count/4),ue=pe%E.width,Fe=Math.floor(pe/E.width),Qe=oe,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,ue,Fe,Qe,ae,W,re,E.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function ce(P,E,W){let re=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=i.TEXTURE_3D);let ne=tt(P,E),he=E.source;t.bindTexture(re,P.__webglTexture,i.TEXTURE0+W);let ve=n.get(he);if(he.version!==ve.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){let ae=lt.getPrimaries(lt.workingColorSpace),Be=E.colorSpace===fi?null:lt.getPrimaries(E.colorSpace),Ke=E.colorSpace===fi||ae===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=v(E.image,!1,s.maxTextureSize);ee=He(E,ee);let fe=r.convert(E.format,E.colorSpace),N=r.convert(E.type),te=w(E.internalFormat,fe,N,E.normalized,E.colorSpace,E.isVideoTexture);Ze(re,E);let K,pe=E.mipmaps,oe=E.isVideoTexture!==!0,ue=ve.__version===void 0||ne===!0,Fe=he.dataReady,Qe=M(E,ee);if(E.isDepthTexture)te=y(E.format===di,E.type),ue&&(oe?t.texStorage2D(i.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,N,null));else if(E.isDataTexture)if(pe.length>0){oe&&ue&&t.texStorage2D(i.TEXTURE_2D,Qe,te,pe[0].width,pe[0].height);for(let ae=0,Be=pe.length;ae<Be;ae++)K=pe[ae],oe?Fe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,K.width,K.height,fe,N,K.data):t.texImage2D(i.TEXTURE_2D,ae,te,K.width,K.height,0,fe,N,K.data);E.generateMipmaps=!1}else oe?(ue&&t.texStorage2D(i.TEXTURE_2D,Qe,te,ee.width,ee.height),Fe&&de(E,ee,fe,N)):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,N,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){oe&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,te,pe[0].width,pe[0].height,ee.depth);for(let ae=0,Be=pe.length;ae<Be;ae++)if(K=pe[ae],E.format!==Bn)if(fe!==null)if(oe){if(Fe)if(E.layerUpdates.size>0){let Ke=wh(K.width,K.height,E.format,E.type);for(let Me of E.layerUpdates){let gt=K.data.subarray(Me*Ke/K.data.BYTES_PER_ELEMENT,(Me+1)*Ke/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Me,K.width,K.height,1,fe,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,ee.depth,fe,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,te,K.width,K.height,ee.depth,0,K.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,ee.depth,fe,N,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,te,K.width,K.height,ee.depth,0,fe,N,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{oe&&ue&&t.texStorage2D(i.TEXTURE_2D,Qe,te,pe[0].width,pe[0].height);for(let ae=0,Be=pe.length;ae<Be;ae++)K=pe[ae],E.format!==Bn?fe!==null?oe?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,K.width,K.height,fe,K.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,te,K.width,K.height,0,K.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Fe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,K.width,K.height,fe,N,K.data):t.texImage2D(i.TEXTURE_2D,ae,te,K.width,K.height,0,fe,N,K.data)}else if(E.isDataArrayTexture)if(oe){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,te,ee.width,ee.height,ee.depth),Fe)if(E.layerUpdates.size>0){let ae=wh(ee.width,ee.height,E.format,E.type);for(let Be of E.layerUpdates){let Ke=ee.data.subarray(Be*ae/ee.data.BYTES_PER_ELEMENT,(Be+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,ee.width,ee.height,1,fe,N,Ke)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,N,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,fe,N,ee.data);else if(E.isData3DTexture)oe?(ue&&t.texStorage3D(i.TEXTURE_3D,Qe,te,ee.width,ee.height,ee.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,N,ee.data)):t.texImage3D(i.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,fe,N,ee.data);else if(E.isFramebufferTexture){if(ue)if(oe)t.texStorage2D(i.TEXTURE_2D,Qe,te,ee.width,ee.height);else{let ae=ee.width,Be=ee.height;for(let Ke=0;Ke<Qe;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,te,ae,Be,0,fe,N,null),ae>>=1,Be>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ee.parentNode!==ae){ae.appendChild(ee),f.add(E),ae.onpaint=Be=>{let Ke=Be.changedElements;for(let Me of f)Ke.includes(Me.image)&&(Me.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let Ke=i.RGBA,Me=i.RGBA,gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ke,Me,gt,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(oe&&ue){let ae=We(pe[0]);t.texStorage2D(i.TEXTURE_2D,Qe,te,ae.width,ae.height)}for(let ae=0,Be=pe.length;ae<Be;ae++)K=pe[ae],oe?Fe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,fe,N,K):t.texImage2D(i.TEXTURE_2D,ae,te,fe,N,K);E.generateMipmaps=!1}else if(oe){if(ue){let ae=We(ee);t.texStorage2D(i.TEXTURE_2D,Qe,te,ae.width,ae.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,N,ee)}else t.texImage2D(i.TEXTURE_2D,0,te,fe,N,ee);S(E)&&E.mipmapsAutoUpdate===!0&&_(re),ve.__version=he.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Te(P,E,W){if(E.image.length!==6)return;let re=tt(P,E),ne=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let he=n.get(ne);if(ne.version!==he.__version||re===!0){t.activeTexture(i.TEXTURE0+W);let ve=lt.getPrimaries(lt.workingColorSpace),Q=E.colorSpace===fi?null:lt.getPrimaries(E.colorSpace),ee=E.colorSpace===fi||ve===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let fe=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,te=[];for(let Me=0;Me<6;Me++)!fe&&!N?te[Me]=v(E.image[Me],!0,s.maxCubemapSize):te[Me]=N?E.image[Me].image:E.image[Me],te[Me]=He(E,te[Me]);let K=te[0],pe=r.convert(E.format,E.colorSpace),oe=r.convert(E.type),ue=w(E.internalFormat,pe,oe,E.normalized,E.colorSpace),Fe=E.isVideoTexture!==!0,Qe=he.__version===void 0||re===!0,ae=ne.dataReady,Be=M(E,K);Ze(i.TEXTURE_CUBE_MAP,E);let Ke;if(E.isDepthTexture){if(ue=y(E.format===di,E.type),Qe)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,K.width,K.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ue,K.width,K.height,0,pe,oe,null)}else if(fe){Fe&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,ue,K.width,K.height);for(let Me=0;Me<6;Me++){Ke=te[Me].mipmaps;for(let gt=0;gt<Ke.length;gt++){let Ht=Ke[gt];E.format!==Bn?pe!==null?Fe?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt,0,0,Ht.width,Ht.height,pe,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt,ue,Ht.width,Ht.height,0,Ht.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt,0,0,Ht.width,Ht.height,pe,oe,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt,ue,Ht.width,Ht.height,0,pe,oe,Ht.data)}}}else{if(Ke=E.mipmaps,Fe&&Qe){Ke.length>0&&Be++;let Me=We(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,ue,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(N){Fe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,te[Me].width,te[Me].height,pe,oe,te[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ue,te[Me].width,te[Me].height,0,pe,oe,te[Me].data);for(let gt=0;gt<Ke.length;gt++){let vi=Ke[gt].image[Me].image;Fe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt+1,0,0,vi.width,vi.height,pe,oe,vi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt+1,ue,vi.width,vi.height,0,pe,oe,vi.data)}}else{Fe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,pe,oe,te[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ue,pe,oe,te[Me]);for(let gt=0;gt<Ke.length;gt++){let Ht=Ke[gt];Fe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt+1,0,0,pe,oe,Ht.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,gt+1,ue,pe,oe,Ht.image[Me])}}}S(E)&&E.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),he.__version=ne.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function _e(P,E,W,re,ne,he){let ve=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),ee=w(W.internalFormat,ve,Q,W.normalized,W.colorSpace),fe=n.get(E),N=n.get(W);if(N.__renderTarget=E,!fe.__hasExternalTextures){let te=Math.max(1,E.width>>he),K=Math.max(1,E.height>>he);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,he,ee,te,K,E.depth,0,ve,Q,null):t.texImage2D(ne,he,ee,te,K,0,ve,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ge(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ne,N.__webglTexture,0,yt(E)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ne,N.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(P,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let re=E.depthTexture,ne=re&&re.isDepthTexture?re.type:null,he=y(E.stencilBuffer,ne),ve=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(E),he,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(E),he,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,he,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,P)}else{let re=E.textures;for(let ne=0;ne<re.length;ne++){let he=re[ne],ve=r.convert(he.format,he.colorSpace),Q=r.convert(he.type),ee=w(he.internalFormat,ve,Q,he.normalized,he.colorSpace);ge(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(E),ee,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(E),ee,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ee,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(P,E,W){let re=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(E.depthTexture);ne.__renderTarget=E;let he=re?E.depthTexture.image[0]:E.depthTexture.image;(!ne.__webglTexture||he.width!==E.width||he.height!==E.height)&&(he.width=E.width,he.height=E.height,E.depthTexture.needsUpdate=!0),re?xe(E.depthTexture,0):le(E.depthTexture,0);let ve=ne.__webglTexture,Q=yt(E),ee=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,fe=E.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===oi)ge(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ee,ve,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,fe,ee,ve,0);else if(E.depthTexture.format===di)ge(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ee,ve,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,fe,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(P){let E=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),re){let ne=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),E.__depthDisposeCallback=ne}E.__boundDepthTexture=re}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)Ue(E.__webglFramebuffer[re],P,re);else P.texture.mipmaps.length>0?Ue(E.__webglFramebuffer[0],P,0):Ue(E.__webglFramebuffer,P,0);else if(W){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]===void 0)E.__webglDepthbuffer[re]=i.createRenderbuffer(),Je(E.__webglDepthbuffer[re],P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,he)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Je(E.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(P,E,W){let re=n.get(P);E!==void 0&&_e(re.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&st(P)}function ft(P){let E=P.texture,W=n.get(P),re=n.get(E);P.addEventListener("dispose",O),I(P);let ne=P.textures,he=P.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=E.version,a.memory.textures++),he){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let ee=0;ee<E.mipmaps.length;ee++)W.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ve)for(let Q=0,ee=ne.length;Q<ee;Q++){let fe=n.get(ne[Q]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ge(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let ee=ne[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let fe=r.convert(ee.format,ee.colorSpace),N=r.convert(ee.type),te=w(ee.internalFormat,fe,N,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),K=yt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,te,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)_e(W.__webglFramebuffer[Q][ee],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else _e(W.__webglFramebuffer[Q],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(E)?_(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let Q=0,ee=ne.length;Q<ee;Q++){let fe=ne[Q],N=n.get(fe),te=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,N.__webglTexture),Ze(te,fe),_e(W.__webglFramebuffer,P,fe,i.COLOR_ATTACHMENT0+Q,te,0),S(fe)&&_(te)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),Ze(Q,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)_e(W.__webglFramebuffer[ee],P,E,i.COLOR_ATTACHMENT0,Q,ee);else _e(W.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,Q,0);S(E)?_(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&st(P)}function F(P){let E=P.textures;for(let W=0,re=E.length;W<re;W++){let ne=E[W];if(S(ne)&&ne.mipmapsAutoUpdate===!0){let he=T(P),ve=n.get(ne).__webglTexture;t.bindTexture(he,ve),_(he),t.unbindTexture()}}}let Dt=[];function it(P){if(P.samples>0){if(ge(P)===!1){let E=P.textures,W=P.width,re=P.height,ne=i.COLOR_BUFFER_BIT,he=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(P),Q=E.length>1;if(Q)for(let fe=0;fe<E.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let fe=0;fe<E.length;fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);let N=n.get(E[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,W,re,0,0,W,re,ne,i.NEAREST),l===!0&&(Dt.length=0,Dt.push(i.COLOR_ATTACHMENT0+fe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Dt.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let fe=0;fe<E.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);let N=n.get(E[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function yt(P){return Math.min(s.maxSamples,P.samples)}function ge(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ct(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function He(P,E){let W=P.colorSpace,re=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Ar&&W!==fi&&(lt.getTransfer(W)===mt?(re!==Bn||ne!==ln)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",W)),E}function We(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=$,this.getTextureUnits=J,this.setTextureUnits=Ee,this.setTexture2D=le,this.setTexture2DArray=be,this.setTexture3D=Oe,this.setTextureCube=xe,this.rebindTextures=rt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ge,this.dispose=B}function px(i,e){function t(n,s=fi){let r,a=lt.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===ah)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===$o)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===Bn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Jo)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===jo)return i.RG_INTEGER;if(n===Qo)return i.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===da)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===al||n===ol||n===ll||n===fa||n===cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ol)return r.COMPRESSED_R11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===vl||n===yl||n===xl||n===_l||n===bl||n===Ml||n===Sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===El||n===Tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===Rl||n===pa||n===Cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gx=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wn({vertexShader:mx,fragmentShader:gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends Wn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,x=typeof XRWebGLBinding!="undefined",g=new kh,p={},v=t.getContextAttributes(),S=null,_=null,T=[],w=[],y=new se,M=null,I=null,R=new Wt;R.viewport=new wt;let D=new Wt;D.viewport=new wt;let O=[R,D],V=new Vo,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let le=T[j];return le===void 0&&(le=new Hs,T[j]=le),le.getTargetRaySpace()},this.getControllerGrip=function(j){let le=T[j];return le===void 0&&(le=new Hs,T[j]=le),le.getGripSpace()},this.getHand=function(j){let le=T[j];return le===void 0&&(le=new Hs,T[j]=le),le.getHandSpace()};function H(j){let le=w.indexOf(j.inputSource);if(le===-1)return;let be=T[le];be!==void 0&&(be.update(j.inputSource,j.frame,c||a),be.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let j=0;j<T.length;j++){let le=w[j];le!==null&&(w[j]=null,T[j].disconnect(le))}L=null,B=null,g.reset();for(let j in p)delete p[j];if(e.setRenderTarget(S),u=null,d=null,f=null,s=null,_=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Oe=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?di:oi,Oe=v.stencil?hs:On);let ke={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new dn(d.textureWidth,d.textureHeight,{format:Bn,type:ln,depthTexture:new li(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new dn(u.framebufferWidth,u.framebufferHeight,{format:Bn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(j){for(let le=0;le<j.removed.length;le++){let be=j.removed[le],Oe=w.indexOf(be);Oe>=0&&(w[Oe]=null,T[Oe].disconnect(be))}for(let le=0;le<j.added.length;le++){let be=j.added[le],Oe=w.indexOf(be);if(Oe===-1){for(let ke=0;ke<T.length;ke++)if(ke>=w.length){w.push(be),Oe=ke;break}else if(w[ke]===null){w[ke]=be,Oe=ke;break}if(Oe===-1)break}let xe=T[Oe];xe&&xe.connect(be)}}function z(j,le){le===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(le.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let le=j.near,be=j.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(be=g.depthFar)),V.near=D.near=R.near=le,V.far=D.far=R.far=be,(L!==V.near||B!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),L=V.near,B=V.far),V.layers.mask=j.layers.mask|6,R.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let Oe=j.parent,xe=V.cameras;z(V,Oe);for(let ke=0;ke<xe.length;ke++)z(xe[ke],Oe);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),$(j,V,Oe)};function $(j,le,be){be===null?j.matrix.copy(le.matrixWorld):(j.matrix.copy(be.matrixWorld),j.matrix.invert(),j.matrix.multiply(le.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(le.projectionMatrix),j.projectionMatrixInverse.copy(le.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Bs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(j){return p[j]};let J=null;function Ee(j,le){if(h=le.getViewerPose(c||a),m=le,h!==null){let be=h.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let Oe=!1;be.length!==V.cameras.length&&(V.cameras.length=0,Oe=!0);for(let ze=0;ze<be.length;ze++){let Ze=be[ze],tt=null;if(u!==null)tt=u.getViewport(Ze);else{let de=f.getViewSubImage(d,Ze);tt=de.viewport,ze===0&&(e.setRenderTargetTextures(_,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(_))}let ie=O[ze];ie===void 0&&(ie=new Wt,ie.layers.enable(ze),ie.viewport=new wt,O[ze]=ie),ie.matrix.fromArray(Ze.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Ze.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(tt.x,tt.y,tt.width,tt.height),ze===0&&(V.matrix.copy(ie.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Oe===!0&&V.cameras.push(ie)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ze=f.getDepthInformation(be[0]);ze&&ze.isValid&&ze.texture&&g.init(ze,s.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let ze=0;ze<be.length;ze++){let Ze=be[ze].camera;if(Ze){let tt=p[Ze];tt||(tt=new Vr,p[Ze]=tt);let ie=f.getCameraImage(Ze);tt.sourceTexture=ie}}}}for(let be=0;be<T.length;be++){let Oe=w[be],xe=T[be];Oe!==null&&xe!==void 0&&xe.update(Oe,le,c||a)}J&&J(j,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}let Ne=new ff;Ne.setAnimationLoop(Ee),this.setAnimationLoop=function(j){J=j},this.dispose=function(){}}},vx=new ct,Sf=new qe;Sf.set(-1,0,0,0,1,0,0,0,1);function yx(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,bh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,S,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),S=v.envMap,_=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Sf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xx(i,e,t,n){let s={},r={};function a(v,S){let _=S.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,S){let _=s[v.id];_===void 0&&(m(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",g));let T=S.program;n.updateUBOMapping(v,T);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let S=i.createBuffer(),_=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,y=_.length;w<y;w++){let M=_[w];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)h(M[I],w,I,T);else h(M,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,_,T){if(d(v,S,_,T)===!0){let w=v.__offset,y=v.value;if(Array.isArray(y)){let M=0;for(let I=0;I<y.length;I++){let R=y[I],D=x(R,!0);f(R,v.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function f(v,S,_){typeof v=="number"||typeof v=="boolean"?S[_]=v:v.isMatrix3?(S[_]=v.elements[0],S[_+1]=v.elements[1],S[_+2]=v.elements[2],S[_+3]=0,S[_+4]=v.elements[3],S[_+5]=v.elements[4],S[_+6]=v.elements[5],S[_+7]=0,S[_+8]=v.elements[6],S[_+9]=v.elements[7],S[_+10]=v.elements[8],S[_+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-_),_):v.toArray(S,_)}function d(v,S,_,T){let w=v.value,y=S+"_"+_;if(Array.isArray(w)){T[y]===void 0&&(T[y]=[]);let M=T[y],I=!1;for(let R=0;R<w.length;R++)u(w[R],M,R)===!0&&(I=!0);return I}return u(w,T,y)}function u(v,S,_){if(S[_]===void 0)return typeof v=="number"||typeof v=="boolean"?S[_]=v:ArrayBuffer.isView(v)?S[_]=v.slice():S[_]=v.clone(),!0;{let T=S[_];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){let S=v.uniforms,_=0,T=16;for(let y=0,M=S.length;y<M;y++){let I=Array.isArray(S[y])?S[y]:[S[y]];for(let R=0,D=I.length;R<D;R++){let O=I[R],V=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(S[y])||Array.isArray(O.value),B=_;for(let k=0,X=V.length;k<X;k++){let z=V[k],$=x(z,L),J=_%T,Ee=J%$.boundary,Ne=J+Ee;_+=Ee,Ne!==0&&T-Ne<$.storage&&(_+=T-Ne),k===0&&(B=_),_+=$.storage}let H=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new H((_-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}let w=_%T;return w>0&&(_+=T-w),v.__size=_,v.__cache={},this}function x(v,S){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let S=v.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var _x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function bx(){return Yn===null&&(Yn=new Or(_x,16,16,Ni,kn),Yn.name="DFG_LUT",Yn.minFilter=rn,Yn.magFilter=rn,Yn.wrapS=Gn,Yn.wrapT=Gn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var nr=class{constructor(e={}){let{canvas:t=Ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ln}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=u,g=new Set([Qo,jo,Ko]),p=new Set([ln,On,er,hs,Yo,Zo]),v=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,w=null,y=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,V=null,L=null,B=null;this._outputColorSpace=It;let H=0,k=0,X=null,z=-1,$=null,J=new wt,Ee=new wt,Ne=null,j=new Ae(0),le=0,be=t.width,Oe=t.height,xe=1,ke=null,je=null,ze=new wt(0,0,be,Oe),Ze=new wt(0,0,be,Oe),tt=!1,ie=new Ti,de=new xo,ce=!1,Te=!1,_e=new ct,Je=new C,Ue=new wt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ft(){return X===null?xe:1}let F=n;function Dt(A,U){return t.getContext(A,U)}let it,yt,ge,Ct,He,We,P,E,W,re,ne,he,ve,Q,ee,fe,N,te,K,pe,oe,ue,Fe;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Me,!1),F===null){let U="webgl2";if(F=Dt(U,A),F===null)throw Dt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(A){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ge("WebGLRenderer: "+A.message),A}function Qe(){it=new Lv(F),it.init(),oe=new px(F,it),yt=new bv(F,it,e,oe),ge=new dx(F,it),yt.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),V=F.createFramebuffer(),L=F.createFramebuffer(),B=F.createFramebuffer(),Ct=new Uv(F),He=new jy,We=new fx(F,it,ge,He,yt,oe,Ct),P=new Pv(R),E=new Om(F),ue=new xv(F,E),W=new Dv(F,E,Ct,ue),re=new Ov(F,W,E,ue,Ct),te=new Fv(F,yt,We),ee=new Mv(He),ne=new Ky(R,P,it,yt,ue,ee),he=new yx(R,He),ve=new ex,Q=new ax(it),N=new yv(R,P,ge,re,m,l),fe=new ux(R,re,yt),Fe=new xx(F,Ct,yt,ge),K=new _v(F,it,Ct),pe=new Nv(F,it,Ct),Ct.programs=ne.programs,R.capabilities=yt,R.extensions=it,R.properties=He,R.renderLists=ve,R.shadowMap=fe,R.state=ge,R.info=Ct}x!==ln&&(I=new Bv(x,t.width,t.height,o,s,r));let ae=new Bh(R,F);this.xr=ae,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=it.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=it.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(A){A!==void 0&&(xe=A,this.setSize(be,Oe,!1))},this.getSize=function(A){return A.set(be,Oe)},this.setSize=function(A,U,Y=!0){if(ae.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}be=A,Oe=U,t.width=Math.floor(A*xe),t.height=Math.floor(U*xe),Y===!0&&(t.style.width=A+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(be*xe,Oe*xe).floor()},this.setDrawingBufferSize=function(A,U,Y){be=A,Oe=U,xe=Y,t.width=Math.floor(A*Y),t.height=Math.floor(U*Y),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===ln){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(ze)},this.setViewport=function(A,U,Y,G){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,U,Y,G),ge.viewport(J.copy(ze).multiplyScalar(ft()).round())},this.getScissor=function(A){return A.copy(Ze)},this.setScissor=function(A,U,Y,G){A.isVector4?Ze.set(A.x,A.y,A.z,A.w):Ze.set(A,U,Y,G),ge.scissor(Ee.copy(Ze).multiplyScalar(ft()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(A){ge.setScissorTest(tt=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){je=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,Y=!0){let G=0;if(A){let q=!1;if(X!==null){let ye=X.texture.format;q=g.has(ye)}if(q){let ye=X.texture.type,Re=p.has(ye),me=N.getClearColor(),we=N.getClearAlpha(),Le=me.r,$e=me.g,at=me.b;Re?(v[0]=Le,v[1]=$e,v[2]=at,v[3]=we,F.clearBufferuiv(F.COLOR,0,v)):(S[0]=Le,S[1]=$e,S[2]=at,S[3]=we,F.clearBufferiv(F.COLOR,0,S))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),N.dispose(),ve.dispose(),Q.dispose(),We.dispose(),He.dispose(),P.dispose(),re.dispose(),W.dispose(),ue.dispose(),Fe.dispose(),ne.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",iu),ae.removeEventListener("sessionend",su),Hi.stop()};function Be(A){A.preventDefault(),Ir("WebGLRenderer: Context Lost."),D=!0}function Ke(){Ir("WebGLRenderer: Context Restored."),D=!1;let A=Ct.autoReset,U=fe.enabled,Y=fe.autoUpdate,G=fe.needsUpdate,q=fe.type;Qe(),Ct.autoReset=A,fe.enabled=U,fe.autoUpdate=Y,fe.needsUpdate=G,fe.type=q}function Me(A){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function gt(A){let U=A.target;U.removeEventListener("dispose",gt),Ht(U)}function Ht(A){vi(A),He.remove(A)}function vi(A){let U=He.get(A).programs;U!==void 0&&(U.forEach(function(Y){ne.releaseProgram(Y)}),A.isShaderMaterial&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,Y,G,q,ye){U===null&&(U=st);let Re=q.isMesh&&q.matrixWorld.determinantAffine()<0,me=lp(A,U,Y,G,q);ge.setMaterial(G,Re);let we=Y.index,Le=1;if(G.wireframe===!0){if(we=W.getWireframeAttribute(Y),we===void 0)return;Le=2}let $e=Y.drawRange,at=Y.attributes.position,Ie=$e.start*Le,ot=($e.start+$e.count)*Le;ye!==null&&(Ie=Math.max(Ie,ye.start*Le),ot=Math.min(ot,(ye.start+ye.count)*Le)),we!==null?(Ie=Math.max(Ie,0),ot=Math.min(ot,we.count)):at!=null&&(Ie=Math.max(Ie,0),ot=Math.min(ot,at.count));let Nt=ot-Ie;if(Nt<0||Nt===1/0)return;ue.setup(q,G,me,Y,we);let Mt,xt=K;if(we!==null&&(Mt=E.get(we),xt=pe,xt.setIndex(Mt)),q.isMesh)G.wireframe===!0?(ge.setLineWidth(G.wireframeLinewidth*ft()),xt.setMode(F.LINES)):xt.setMode(F.TRIANGLES);else if(q.isLine){let Zt=G.linewidth;Zt===void 0&&(Zt=1),ge.setLineWidth(Zt*ft()),q.isLineSegments?xt.setMode(F.LINES):q.isLineLoop?xt.setMode(F.LINE_LOOP):xt.setMode(F.LINE_STRIP)}else q.isPoints?xt.setMode(F.POINTS):q.isSprite&&xt.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(it.get("WEBGL_multi_draw"))xt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Zt=q._multiDrawStarts,Pe=q._multiDrawCounts,nn=q._multiDrawCount,pt=we?E.get(we).bytesPerElement:1,Vi=He.get(G).currentProgram.getUniforms();for(let Jt=0;Jt<nn;Jt++)Vi.setValue(F,"_gl_DrawID",Jt),xt.render(Zt[Jt]/pt,Pe[Jt])}else if(q.isInstancedMesh)xt.renderInstances(Ie,Nt,q.count);else if(Y.isInstancedBufferGeometry){let Zt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pe=Math.min(Y.instanceCount,Zt);xt.renderInstances(Ie,Nt,Pe)}else xt.render(Ie,Nt)};function nu(A,U,Y,G){O!==null&&A.isNodeMaterial&&O.setObject(G,A),ce===!0&&ee.setState(A,Y,!1),A.transparent===!0&&A.side===Ot&&A.forceSinglePass===!1?(A.side=on,A.needsUpdate=!0,cr(A,U,G),A.side=En,A.needsUpdate=!0,cr(A,U,G),A.side=Ot):cr(A,U,G)}this.compile=function(A,U,Y=null){Y===null&&(Y=A),O!==null&&O.renderStart(A,U,Y),w=Q.get(Y),w.init(U),M.push(w),Y.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),A!==Y&&A.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Te=this.localClippingEnabled,ce=ee.init(this.clippingPlanes,Te),ce===!0&&ee.setGlobalState(this.clippingPlanes,U),O!==null&&fe.render(w.state.shadowsArray,Y,U);let G=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ye=q.material;if(ye)if(Array.isArray(ye))for(let Re=0;Re<ye.length;Re++){let me=ye[Re];nu(me,Y,U,q),G.add(me)}else nu(ye,Y,U,q),G.add(ye)}),w=M.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(A,U,Y=null){let G=this.compile(A,U,Y);return new Promise(q=>{function ye(){if(G.forEach(function(Re){let we=He.get(Re).currentProgram;(we===void 0||we.isReady())&&G.delete(Re)}),G.size===0){q(A);return}setTimeout(ye,10)}it.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let oc=null;function ap(A){oc&&oc(A)}function iu(){Hi.stop()}function su(){Hi.start()}let Hi=new ff;Hi.setAnimationLoop(ap),typeof self!="undefined"&&Hi.setContext(self),this.setAnimationLoop=function(A){oc=A,ae.setAnimationLoop(A),A===null?Hi.stop():Hi.start()},ae.addEventListener("sessionstart",iu),ae.addEventListener("sessionend",su),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(A,U);let Y=ae.enabled===!0&&ae.isPresenting===!0,G=I!==null&&(X===null||Y)&&I.begin(R,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(U),U=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,X),w=Q.get(A,M.length),w.init(U),w.state.textureUnits=We.getTextureUnits(),M.push(w),_e.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?de.setFromArrayCamera(U):ie.setFromProjectionMatrix(_e,Mn,U.reversedDepth),Te=this.localClippingEnabled,ce=ee.init(this.clippingPlanes,Te),T=ve.get(A,y.length),T.init(),y.push(T),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();Re!==null&&lc(Re,U,-1/0,R.sortObjects)}lc(A,U,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(ke,je),rt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,rt&&N.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),ce===!0&&ee.beginShadows();let q=w.state.shadowsArray;if(fe.render(q,A,U),ce===!0&&ee.endShadows(),(G&&I.hasRenderPass())===!1){let Re=T.opaque,me=T.transmissive;if(w.setupLights(),U.isArrayCamera){let we=U.cameras;if(me.length>0)for(let Le=0,$e=we.length;Le<$e;Le++){let at=we[Le];au(Re,me,A,at)}rt&&N.render(A);for(let Le=0,$e=we.length;Le<$e;Le++){let at=we[Le];ru(T,A,at,at.viewport)}}else me.length>0&&au(Re,me,A,U),rt&&N.render(A),ru(T,A,U)}X!==null&&k===0&&(We.updateMultisampleRenderTarget(X),We.updateRenderTargetMipmap(X)),G&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),ue.resetDefaultState(),z=-1,$=null,M.pop(),M.length>0?(w=M[M.length-1],We.setTextureUnits(w.state.textureUnits),ce===!0&&ee.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,O!==null&&O.renderEnd()};function lc(A,U,Y,G){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Re=U.isArrayCamera?de:ie;if(!A.frustumCulled||A.intersectsFrustum(Re)){G&&Ue.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_e);let me=re.update(A),we=A.material;we.visible&&T.push(A,me,we,Y,Ue.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Re=U.isArrayCamera?de:ie;if(!A.frustumCulled||A.intersectsFrustum(Re)){let me=re.update(A),we=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ue.copy(A.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ue.copy(me.boundingSphere.center)),Ue.applyMatrix4(A.matrixWorld).applyMatrix4(_e)),Array.isArray(we)){let Le=me.groups;for(let $e=0,at=Le.length;$e<at;$e++){let Ie=Le[$e],ot=we[Ie.materialIndex];ot&&ot.visible&&T.push(A,me,ot,Y,Ue.z,Ie,U)}}else we.visible&&T.push(A,me,we,Y,Ue.z,null,U)}}}let ye=A.children;for(let Re=0,me=ye.length;Re<me;Re++)lc(ye[Re],U,Y,G)}function ru(A,U,Y,G){let{opaque:q,transmissive:ye,transparent:Re}=A;w.setupLightsView(Y),ce===!0&&ee.setGlobalState(R.clippingPlanes,Y),G&&ge.viewport(J.copy(G)),q.length>0&&Ta(q,U,Y),ye.length>0&&Ta(ye,U,Y),Re.length>0&&Ta(Re,U,Y),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function au(A,U,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Ie=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new dn(1,1,{generateMipmaps:!0,type:Ie?kn:ln,minFilter:ui,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let ye=w.state.transmissionRenderTarget[G.id],Re=G.viewport||J;ye.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let me=R.getRenderTarget(),we=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(j),le=R.getClearAlpha(),le<1&&R.setClearColor(16777215,.5),R.clear(),rt&&N.render(Y);let $e=R.toneMapping;R.toneMapping=$n;let at=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),ce===!0&&ee.setGlobalState(R.clippingPlanes,G),Ta(A,Y,G),We.updateMultisampleRenderTarget(ye),We.updateRenderTargetMipmap(ye),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ot=0,Nt=U.length;ot<Nt;ot++){let Mt=U[ot],{object:xt,geometry:Zt,material:Pe,group:nn}=Mt;if(Pe.side===Ot&&xt.layers.test(G.layers)){let pt=Pe.side;Pe.side=on,Pe.needsUpdate=!0,ou(xt,Y,G,Zt,Pe,nn),Pe.side=pt,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&(We.updateMultisampleRenderTarget(ye),We.updateRenderTargetMipmap(ye))}R.setRenderTarget(me,we,Le),R.setClearColor(j,le),at!==void 0&&(G.viewport=at),R.toneMapping=$e}function Ta(A,U,Y){let G=U.isScene===!0?U.overrideMaterial:null;for(let q=0,ye=A.length;q<ye;q++){let Re=A[q],{object:me,geometry:we,group:Le}=Re,$e=Re.material;$e.allowOverride===!0&&G!==null&&($e=G),me.layers.test(Y.layers)&&ou(me,U,Y,we,$e,Le)}}function ou(A,U,Y,G,q,ye){O!==null&&q.isNodeMaterial&&O.setObject(A,q),A.onBeforeRender(R,U,Y,G,q,ye),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(R,U,Y,G,A,ye),q.transparent===!0&&q.side===Ot&&q.forceSinglePass===!1?(q.side=on,q.needsUpdate=!0,R.renderBufferDirect(Y,U,G,q,A,ye),q.side=En,q.needsUpdate=!0,R.renderBufferDirect(Y,U,G,q,A,ye),q.side=Ot):R.renderBufferDirect(Y,U,G,q,A,ye),A.onAfterRender(R,U,Y,G,q,ye)}function lu(A){let U=0;for(let Y of A)Y.texture!==null&&U++;return U}function cr(A,U,Y){U.isScene!==!0&&(U=st);let G=He.get(A),q=w.state.lights,ye=w.state.shadowsArray,Re=q.state.version,me=ne.getParameters(A,q.state,ye,U,Y,w.state.lightProbeGridArray),we=ne.getProgramCacheKey(me),Le=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let $e=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=P.get(A.envMap||G.environment,$e),G.envMapRotation=G.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",gt),Le=new Map,G.programs=Le,G.programVariants=new Map);let at=Le.get(we);if(at!==void 0){if(G.currentProgram===at&&G.lightsStateVersion===Re)return hu(A,me),at}else me.uniforms=ne.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,Y,me),A.onBeforeCompile(me,R),at=ne.acquireProgram(me,we),Le.set(we,at),G.uniforms=me.uniforms;let Ie=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=ee.uniform),hu(A,me),G.needsLights=hp(A),G.lightsStateVersion=Re,G.needsLights&&(Ie.ambientLightColor.value=q.state.ambient,Ie.lightProbe.value=q.state.probe,Ie.sunLights.value=q.state.sun,Ie.sunLightShadows.value=q.state.sunShadow,Ie.directionalLights.value=q.state.directional,Ie.directionalLightShadows.value=q.state.directionalShadow,Ie.spotLights.value=q.state.spot,Ie.spotLightShadows.value=q.state.spotShadow,Ie.rectAreaLights.value=q.state.rectArea,Ie.ltc_1.value=q.state.rectAreaLTC1,Ie.ltc_2.value=q.state.rectAreaLTC2,Ie.pointLights.value=q.state.point,Ie.pointLightShadows.value=q.state.pointShadow,Ie.hemisphereLights.value=q.state.hemi,Ie.sunShadowMatrix.value=q.state.sunShadowMatrix,Ie.sunShadowCascade.value=q.state.sunShadowCascade,Ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ie.spotLightMatrix.value=q.state.spotLightMatrix,Ie.spotLightMap.value=q.state.spotLightMap,Ie.pointShadowMatrix.value=q.state.pointShadowMatrix),G.numLightProbeGrids=lu(w.state.lightProbeGridArray),G.currentProgram=at,G.uniformsList=null,at}function op(A,U,Y,G,q){let ye=He.get(A),Re=ye.currentProgram.id+","+G+","+q,me=ye.programVariants.get(Re);return me===void 0?(me=cr(A,U,Y),ye.programVariants.set(Re,me)):(ye.currentProgram=me,ye.uniformsList=null,ye.outputColorSpace=G,ye.toneMapping=q),me}function cu(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=tr.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function hu(A,U){let Y=He.get(A);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function lp(A,U,Y,G,q){U.isScene!==!0&&(U=st),We.resetTextureUnits();let ye=U.fog,Re=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,me=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:lt.workingColorSpace,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Le=P.get(G.envMap||Re,we),$e=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,at=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!Y.morphAttributes.position,ot=!!Y.morphAttributes.normal,Nt=!!Y.morphAttributes.color,Mt=$n;G.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Mt=R.toneMapping);let xt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Zt=xt!==void 0?xt.length:0,Pe=He.get(G),nn=w.state.lights;if(ce===!0&&(Te===!0||A!==$)){let At=A===$&&G.id===z;ee.setState(G,A,At)}let pt=!1,Vi=!1;G.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==nn.state.version||q.isBatchedMesh&&Pe.batching===!1||!q.isBatchedMesh&&Pe.batching===!0||q.isBatchedMesh&&Pe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Pe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Pe.instancing===!1||!q.isInstancedMesh&&Pe.instancing===!0||q.isSkinnedMesh&&Pe.skinning===!1||!q.isSkinnedMesh&&Pe.skinning===!0||q.isInstancedMesh&&Pe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Pe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Pe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Pe.instancingMorph===!1&&q.morphTexture!==null||Pe.envMap!==Le||G.fog===!0&&Pe.fog!==ye||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ee.numPlanes||Pe.numIntersection!==ee.numIntersection)||Pe.vertexAlphas!==$e||Pe.vertexTangents!==at||Pe.morphTargets!==Ie||Pe.morphNormals!==ot||Pe.morphColors!==Nt||Pe.morphTargetsCount!==Zt||Pe.numLightProbeGrids!==lu(w.state.lightProbeGridArray)?pt=!0:(Pe.outputColorSpace!==me||Pe.toneMapping!==Mt)&&(Vi=!0):(pt=!0,Pe.__version=G.version);let Jt=Pe.currentProgram;(pt===!0||Vi===!0)&&(Jt=Vi===!0?op(G,U,q,me,Mt):cr(G,U,q),O&&G.isNodeMaterial&&O.onUpdateProgram(G,Jt,Pe));let Aa=!1,yi=!1,Gi=!1,dt=Jt.getUniforms(),Yt=Pe.uniforms;if(ge.useProgram(Jt.program)&&(Aa=!0,yi=!0,Gi=!0),G.id!==z&&(z=G.id,yi=!0),Aa||$!==A){ge.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(F,"projectionMatrix",A.projectionMatrix),dt.setValue(F,"viewMatrix",A.matrixWorldInverse);let Vt=dt.map.cameraPosition;Vt!==void 0&&Vt.setValue(F,Je.setFromMatrixPosition(A.matrixWorld)),yt.logarithmicDepthBuffer&&dt.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&dt.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,yi=!0,Gi=!0)}if(Pe.needsLights&&(nn.state.sunShadowMap.length>0&&dt.setValue(F,"sunShadowMap",nn.state.sunShadowMap,We),nn.state.directionalShadowMap.length>0&&dt.setValue(F,"directionalShadowMap",nn.state.directionalShadowMap,We),nn.state.spotShadowMap.length>0&&dt.setValue(F,"spotShadowMap",nn.state.spotShadowMap,We),nn.state.pointShadowMap.length>0&&dt.setValue(F,"pointShadowMap",nn.state.pointShadowMap,We)),q.isSkinnedMesh){dt.setOptional(F,q,"bindMatrix"),dt.setOptional(F,q,"bindMatrixInverse");let At=q.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),dt.setValue(F,"boneTexture",At.boneTexture,We))}q.isBatchedMesh&&(dt.setOptional(F,q,"batchingTexture"),dt.setValue(F,"batchingTexture",q._matricesTexture,We),dt.setOptional(F,q,"batchingIdTexture"),dt.setValue(F,"batchingIdTexture",q._indirectTexture,We),dt.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&dt.setValue(F,"batchingColorTexture",q._colorsTexture,We));let In=Y.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&te.update(q,Y,Jt),(yi||Pe.receiveShadow!==q.receiveShadow)&&(Pe.receiveShadow=q.receiveShadow,dt.setValue(F,"receiveShadow",q.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Yt.envMapIntensity.value=U.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=bx()),yi){if(dt.setValue(F,"toneMappingExposure",R.toneMappingExposure),Pe.needsLights&&cp(Yt,Gi),ye&&G.fog===!0&&he.refreshFogUniforms(Yt,ye),he.refreshMaterialUniforms(Yt,G,xe,Oe,w.state.transmissionRenderTarget[A.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let At=_,Vt=0;for(let Qn of w.state.lightProbeGridArray)Qn.texture!==null&&(At.textures[Vt]=Qn.texture,At.min[Vt]=Qn.boundingBox.min,At.max[Vt]=Qn.boundingBox.max,At.resolution[Vt]=Qn.resolution,Vt++);for(let Qn in At)At[Qn].length=Vt;Yt.probesSH.value=At.textures,Yt.probesMin.value=At.min,Yt.probesMax.value=At.max,Yt.probesResolution.value=At.resolution}tr.upload(F,cu(Pe),Yt,We)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(tr.upload(F,cu(Pe),Yt,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&dt.setValue(F,"center",q.center),dt.setValue(F,"modelViewMatrix",q.modelViewMatrix),dt.setValue(F,"normalMatrix",q.normalMatrix),dt.setValue(F,"modelMatrix",q.matrixWorld),G.uniformsGroups!==void 0){let At=G.uniformsGroups;for(let Vt=0,Qn=At.length;Vt<Qn;Vt++){let du=At[Vt];Fe.update(du,Jt),Fe.bind(du,Jt)}}return Jt}function cp(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function hp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,U,Y){let G=He.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),He.get(A.texture).__webglTexture=U,He.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let Y=He.get(A);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,Y=0){X=A,H=U,k=Y;let G=null,q=!1,ye=!1;if(A){let me=He.get(A);if(me.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(F.FRAMEBUFFER,me.__webglFramebuffer),J.copy(A.viewport),Ee.copy(A.scissor),Ne=A.scissorTest,ge.viewport(J),ge.scissor(Ee),ge.setScissorTest(Ne),z=-1;return}else if(me.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(me.__hasExternalTextures)We.rebindTextures(A,He.get(A.texture).__webglTexture,He.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let $e=A.depthTexture;if(me.__boundDepthTexture!==$e){if($e!==null&&He.has($e)&&(A.width!==$e.image.width||A.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}let we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ye=!0);let Le=He.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Le[U])?G=Le[U][Y]:G=Le[U],q=!0):A.samples>0&&We.useMultisampledRTT(A)===!1?G=He.get(A).__webglMultisampledFramebuffer:Array.isArray(Le)?G=Le[Y]:G=Le,J.copy(A.viewport),Ee.copy(A.scissor),Ne=A.scissorTest}else J.copy(ze).multiplyScalar(xe).floor(),Ee.copy(Ze).multiplyScalar(xe).floor(),Ne=tt;if(Y!==0&&(G=V),ge.bindFramebuffer(F.FRAMEBUFFER,G)&&ge.drawBuffers(A,G),ge.viewport(J),ge.scissor(Ee),ge.setScissorTest(Ne),q){let me=He.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,me.__webglTexture,Y)}else if(ye){let me=U;for(let we=0;we<A.textures.length;we++){let Le=He.get(A.textures[we]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+we,Le.__webglTexture,Y,me)}}else if(A!==null&&Y!==0){let me=He.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,me.__webglTexture,Y)}z=-1};function uu(A){let U=He.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=yt.textureFormatReadable(A.format),U.__typeReadable=yt.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,Y,G,q,ye,Re,me=0){if(!(A&&A.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re],Array.isArray(we)&&(we=we[0])),we){ge.bindFramebuffer(F.FRAMEBUFFER,we);try{let Le=A.textures[me],$e=Le.format,at=Le.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let Ie=uu(Le);if(Ie.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-G&&Y>=0&&Y<=A.height-q&&F.readPixels(U,Y,G,q,oe.convert($e),oe.convert(at),ye)}finally{let Le=X!==null?He.get(X).__webglFramebuffer:null;ge.bindFramebuffer(F.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,U,Y,G,q,ye,Re,me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re],Array.isArray(we)&&(we=we[0])),we)if(U>=0&&U<=A.width-G&&Y>=0&&Y<=A.height-q){ge.bindFramebuffer(F.FRAMEBUFFER,we);let Le=A.textures[me],$e=Le.format,at=Le.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let Ie=uu(Le);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ot),F.bufferData(F.PIXEL_PACK_BUFFER,ye.byteLength,F.STREAM_READ),F.readPixels(U,Y,G,q,oe.convert($e),oe.convert(at),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Nt=X!==null?He.get(X).__webglFramebuffer:null;ge.bindFramebuffer(F.FRAMEBUFFER,Nt);let Mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nd(F,Mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ot),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ye),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ot),F.deleteSync(Mt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,Y=0){let G=Math.pow(2,-Y),q=Math.floor(A.image.width*G),ye=Math.floor(A.image.height*G),Re=U!==null?U.x:0,me=U!==null?U.y:0;We.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Re,me,q,ye),ge.unbindTexture()},this.copyTextureToTexture=function(A,U,Y=null,G=null,q=0,ye=0){let Re,me,we,Le,$e,at,Ie,ot,Nt,Mt=A.isCompressedTexture?A.mipmaps[ye]:A.image;if(Y!==null)Re=Y.max.x-Y.min.x,me=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,Le=Y.min.x,$e=Y.min.y,at=Y.isBox3?Y.min.z:0;else{let dt=Math.pow(2,-q);Re=Math.floor(Mt.width*dt),me=Math.floor(Mt.height*dt),A.isDataArrayTexture?we=Mt.depth:A.isData3DTexture?we=Math.floor(Mt.depth*dt):we=1,Le=0,$e=0,at=0}G!==null?(Ie=G.x,ot=G.y,Nt=G.z):(Ie=0,ot=0,Nt=0);let xt=oe.convert(U.format),Zt=oe.convert(U.type),Pe;U.isData3DTexture?(We.setTexture3D(U,0),Pe=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(We.setTexture2DArray(U,0),Pe=F.TEXTURE_2D_ARRAY):(We.setTexture2D(U,0),Pe=F.TEXTURE_2D),ge.activeTexture(F.TEXTURE0),ge.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ge.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ge.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let nn=ge.getParameter(F.UNPACK_ROW_LENGTH),pt=ge.getParameter(F.UNPACK_IMAGE_HEIGHT),Vi=ge.getParameter(F.UNPACK_SKIP_PIXELS),Jt=ge.getParameter(F.UNPACK_SKIP_ROWS),Aa=ge.getParameter(F.UNPACK_SKIP_IMAGES);ge.pixelStorei(F.UNPACK_ROW_LENGTH,Mt.width),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Mt.height),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,Le),ge.pixelStorei(F.UNPACK_SKIP_ROWS,$e),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,at);let yi=A.isDataArrayTexture||A.isData3DTexture,Gi=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let dt=He.get(A),Yt=He.get(U),In=He.get(dt.__renderTarget),At=He.get(Yt.__renderTarget);ge.bindFramebuffer(F.READ_FRAMEBUFFER,In.__webglFramebuffer),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Vt=0;Vt<we;Vt++)yi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.get(A).__webglTexture,q,at+Vt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.get(U).__webglTexture,ye,Nt+Vt)),F.blitFramebuffer(Le,$e,Le+Re,$e+me,Ie,ot,Ie+Re,ot+me,F.DEPTH_BUFFER_BIT,F.NEAREST);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||He.has(A)){let dt=He.get(A),Yt=He.get(U);ge.bindFramebuffer(F.READ_FRAMEBUFFER,L),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let In=0;In<we;In++)yi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dt.__webglTexture,q,at+In):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,q),Gi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.__webglTexture,ye,Nt+In):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yt.__webglTexture,ye),q!==0?F.blitFramebuffer(Le,$e,Le+Re,$e+me,Ie,ot,Ie+Re,ot+me,F.COLOR_BUFFER_BIT,F.NEAREST):Gi?F.copyTexSubImage3D(Pe,ye,Ie,ot,Nt+In,Le,$e,Re,me):F.copyTexSubImage2D(Pe,ye,Ie,ot,Le,$e,Re,me);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Gi?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Pe,ye,Ie,ot,Nt,Re,me,we,xt,Zt,Mt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Pe,ye,Ie,ot,Nt,Re,me,we,xt,Mt.data):F.texSubImage3D(Pe,ye,Ie,ot,Nt,Re,me,we,xt,Zt,Mt):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ye,Ie,ot,Re,me,xt,Zt,Mt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ye,Ie,ot,Mt.width,Mt.height,xt,Mt.data):F.texSubImage2D(F.TEXTURE_2D,ye,Ie,ot,Re,me,xt,Zt,Mt);ge.pixelStorei(F.UNPACK_ROW_LENGTH,nn),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,Vi),ge.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,Aa),ye===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Pe),ge.unbindTexture()},this.initRenderTarget=function(A){He.get(A).__webglFramebuffer===void 0&&We.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?We.setTextureCube(A,0):A.isData3DTexture?We.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?We.setTexture2DArray(A,0):We.setTexture2D(A,0),ge.unbindTexture()},this.resetState=function(){H=0,k=0,X=null,ge.reset(),ue.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function sr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ut;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=wf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][d]);let m=wf(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function wf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new _t(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);o.setComponent(d+f,m,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function kl(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],f=["getX","getY","getZ","getW"],d=e*.5,u=Math.log10(1/e),m=Math.pow(10,u),x=d*m;for(let p=0;p<r;p++){let v=n?n.getX(p):p,S="";for(let _=0,T=o.length;_<T;_++){let w=o[_],y=i.getAttribute(w),M=y.itemSize;for(let I=0;I<M;I++)S+=`${Math.trunc(y[f[I]](v)*m+x)},`}S in t?h.push(t[S]):(l.push(v),t[S]=a,h.push(a),a++)}let g=i.clone();for(let p in i.attributes)g.setAttribute(p,Ef(i.attributes[p],l,c));for(let p in i.morphAttributes)g.morphAttributes[p]=i.morphAttributes[p].map(v=>Ef(v,l,c));return g.setIndex(h),g}function Ef(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var Mx=new C(0,1,0),$t=new C,cn=new C,vn=new C,Sx=i=>i*i*(3-2*i),xa=class{constructor(e,t,{closed:n=!1,samplesPerSeg:s=60,margin:r=.28}={}){this.cps=e,this.closed=n,this.sps=s,this.margin=r,this.regionNames=t;let a=e.length,o=n?a:a-1;this.nSeg=o;let l=o*s+(n?0:1);this.M=l;let c=new Sn(e.map(p=>new C(...p.p)),n,"centripetal",.5);this.curve=c,this.pos=new Float32Array(l*3),this.tan=new Float32Array(l*3),this.nor=new Float32Array(l*3),this.bin=new Float32Array(l*3),this.r=new Float32Array(l),this.allowed=new Float32Array(l),this.beat=new Float32Array(l*3),this.speed=new Float32Array(l),this.rough=new Float32Array(l),this.col=new Float32Array(l*3),this.region=new Uint8Array(l),this.s=new Float64Array(l+1);let h=e.map(p=>p.r),f=p=>n?(p%a+a)%a:Math.max(0,Math.min(a-1,p)),d=h.map((p,v)=>{let S=p-h[f(v-1)],_=h[f(v+1)]-p;if(!n&&(v===0||v===a-1)||S*_<=0)return 0;let T=(S+_)/2,w=3*Math.min(Math.abs(S),Math.abs(_));return Math.sign(T)*Math.min(Math.abs(T),w)}),u=e.map(p=>{var v;return new Ae((v=p.col)!=null?v:8926003)}),m=p=>Math.max(0,t.indexOf(p)),x=new C;for(let p=0;p<l;p++){let v=p/(o*s);c.getPoint(Math.min(v,1),x),this.pos.set([x.x,x.y,x.z],p*3);let S=Math.floor(p/s);S>=o&&(S=o-1);let _=p/s-S,T=S,w=f(S+1),y=e[T],M=e[w],I=2*_*_*_-3*_*_+1,R=_*_*_-2*_*_+_,D=-2*_*_*_+3*_*_,O=_*_*_-_*_;this.r[p]=I*h[T]+R*d[T]+D*h[w]+O*d[w];let V=Sx(_),L=(H,k)=>H+(k-H)*V;this.beat[p*3]=L(y.atr,M.atr),this.beat[p*3+1]=L(y.ven,M.ven),this.beat[p*3+2]=L(y.art,M.art),this.speed[p]=L(y.v,M.v),this.rough[p]=L(y.rough,M.rough),$t.set(u[T].r,u[T].g,u[T].b).lerp(cn.set(u[w].r,u[w].g,u[w].b),V),this.col.set([$t.x,$t.y,$t.z],p*3),this.region[p]=m(y.region);let B=this.r[p]*(1-.1*this.beat[p*3]-.16*this.beat[p*3+1]-this.rough[p]-.04);this.allowed[p]=Math.max(.04,B-r)}let g=new C(1,0,0);for(let p=0;p<l;p++){let v=n?(p-1+l)%l:Math.max(0,p-1),S=n?(p+1)%l:Math.min(l-1,p+1);$t.fromArray(this.pos,S*3).sub(cn.fromArray(this.pos,v*3)).normalize(),this.tan.set([$t.x,$t.y,$t.z],p*3),vn.crossVectors($t,Mx),vn.lengthSq()<1e-4?vn.copy(g):vn.normalize(),g.copy(vn),this.bin.set([vn.x,vn.y,vn.z],p*3),cn.crossVectors(vn,$t).normalize(),this.nor.set([cn.x,cn.y,cn.z],p*3)}this.s[0]=0;for(let p=1;p<l;p++)this.s[p]=this.s[p-1]+$t.fromArray(this.pos,p*3).distanceTo(cn.fromArray(this.pos,(p-1)*3));this.length=n?this.s[l-1]+$t.fromArray(this.pos,0).distanceTo(cn.fromArray(this.pos,(l-1)*3)):this.s[l-1],this.s[l]=this.length,this.cpS=e.map((p,v)=>this.s[Math.min(v*s,l-1)]),n&&this.cpS.push(this.length),this._out=this.makeSample(),this._near={k:0,s:0,dist:0,allowed:0,center:new C,beyond:!1}}makeSample(){return{pos:new C,tan:new C,nor:new C,bin:new C,r:0,allowed:0,beat:new C,speed:0,rough:0,col:new Ae,region:0,regionName:"",k:0,f:0,s:0}}wrapS(e){return this.closed?(e%this.length+this.length)%this.length:Math.max(0,Math.min(this.length,e))}wrapDelta(e){if(!this.closed)return e;let t=this.length;return e=(e%t+t)%t,e>t/2?e-t:e}findK(e){let t=0,n=this.closed?this.M:this.M-1;for(;n-t>1;){let s=t+n>>1;this.s[s]<=e?t=s:n=s}return t}sampleAt(e,t=this._out){e=this.wrapS(e);let n=this.findK(e),s=this.closed?(n+1)%this.M:Math.min(this.M-1,n+1),r=this.s[n+1]-this.s[n],a=r>0?Math.min(1,Math.max(0,(e-this.s[n])/r)):0,o=(h,f,d)=>h[f]+(h[d]-h[f])*a,l=(h,f)=>f.set(o(h,n*3,s*3),o(h,n*3+1,s*3+1),o(h,n*3+2,s*3+2));l(this.pos,t.pos),l(this.tan,t.tan).normalize(),l(this.nor,t.nor).normalize(),l(this.bin,t.bin).normalize(),l(this.beat,t.beat);let c=l(this.col,vn);return t.col.setRGB(c.x,c.y,c.z),t.r=o(this.r,n,s),t.allowed=o(this.allowed,n,s),t.speed=o(this.speed,n,s),t.rough=o(this.rough,n,s),t.region=this.region[n],t.regionName=this.regionNames[t.region],t.k=n,t.f=a,t.s=e,t}sAtCp(e){let t=e*this.sps,n=Math.floor(t),s=t-n,r=this.s[Math.min(n,this.M)],a=this.s[Math.min(n+1,this.M)];return r+(a-r)*s}cpAtS(e){let t=this.findK(this.wrapS(e)),n=this.s[t+1]-this.s[t];return(t+(n>0?(this.wrapS(e)-this.s[t])/n:0))/this.sps}pointAt(e,t,n,s=new C){let r=this.sampleAt(e);return s.copy(r.pos).addScaledVector(r.nor,Math.cos(t)*n).addScaledVector(r.bin,Math.sin(t)*n)}nearest(e,t=-1,n=160){let s=this.M,r=this.pos,a=-1,o=1/0,l=g=>{let p=r[g*3]-e.x,v=r[g*3+1]-e.y,S=r[g*3+2]-e.z,_=p*p+v*v+S*S;_<o&&(o=_,a=g)};if(t<0){for(let p=0;p<s;p+=3)l(p);let g=a;for(let p=-4;p<=4;p++)l(this.closed?(g+p+s)%s:Math.max(0,Math.min(s-1,g+p)))}else{let g=Math.round(t);for(let p=-n;p<=n;p++){let v=g+p;if(this.closed)v=(v%s+s)%s;else if(v<0||v>=s)continue;l(v)}}let c=this._near,h=a,f=!1,d=1/0;for(let g of[-1,1]){let p=a+g;if(this.closed)p=(p+s)%s;else if(p<0||p>=s)continue;$t.fromArray(r,a*3),cn.fromArray(r,p*3).sub($t);let v=cn.lengthSq();if(v===0)continue;let S=Math.max(0,Math.min(1,vn.copy(e).sub($t).dot(cn)/v)),_=vn.copy($t).addScaledVector(cn,S).distanceToSquared(e);_<d&&(d=_,h=a+g*S)}if(this.closed)h=(h+s)%s;else{if(a===0||a===s-1){$t.fromArray(r,a*3),cn.fromArray(this.tan,a*3);let g=vn.copy(e).sub($t).dot(cn);(a===0&&g<-.05||a===s-1&&g>.05)&&(f=!0)}h=Math.max(0,Math.min(s-1,h))}let u=Math.floor(h),m=h-u,x=this.closed?(u+1)%s:Math.min(s-1,u+1);return c.center.set(r[u*3]+(r[x*3]-r[u*3])*m,r[u*3+1]+(r[x*3+1]-r[u*3+1])*m,r[u*3+2]+(r[x*3+2]-r[u*3+2])*m),c.k=h,c.s=this.s[u]+(this.s[u+1]-this.s[u])*m,c.dist=c.center.distanceTo(e),c.allowed=this.allowed[u]+(this.allowed[x]-this.allowed[u])*m,c.beyond=f,c}};var De=(i,e,t,n={})=>{var s,r;return{p:i,r:e,region:t,atr:n.atr||0,ven:n.ven||0,art:n.art||0,v:(s=n.v)!=null?s:3,rough:(r=n.rough)!=null?r:.02,col:n.col,valve:n.valve||null}},Tf=["vein","vc","ra","rv","pa","lung","pv","la","lv","aorta","syscap"],Af=[De([-11,-1,-70],1.3,"vein",{v:2.2,col:6038064}),De([-14,-1,-64],2.2,"vein",{v:3,col:6038064}),De([-15,0,-57],2.4,"vein",{v:3,col:6038064}),De([-15,1,-51],2,"vein",{v:3.2,col:6038064,valve:"venous"}),De([-14,2,-44],3.2,"vc",{v:3.4,col:6234153}),De([-16,3,-35],3.4,"vc",{v:3.4,col:6234153}),De([-15,2,-27],3.4,"vc",{v:3.4,col:6234153}),De([-14,1,-21],4.6,"ra",{atr:.4,v:2.6,rough:.05,col:8203056}),De([-13,0,-14.5],7,"ra",{atr:1,v:2.2,rough:.1,col:8203056}),De([-13,-1,-8.5],6.4,"ra",{atr:1,v:2.4,rough:.1,col:8203056}),De([-13,-2,-3],3.7,"rv",{atr:.3,ven:.3,v:3,rough:.04,col:8794159,valve:"tricuspid"}),De([-13,-3,3],7,"rv",{ven:1,v:2.6,rough:.15,col:8794159}),De([-12,-2,9],7,"rv",{ven:1,v:2.8,rough:.15,col:8794159}),De([-13,0,14],4.4,"rv",{ven:.5,v:3.4,rough:.07,col:8794159}),De([-13,2,18.5],3,"pa",{ven:.1,art:.3,v:5,rough:.02,col:10240072,valve:"pulmonary"}),De([-14,4,25],3.6,"pa",{art:1,v:5,col:10240072}),De([-16,5,34],3.6,"pa",{art:.9,v:5,col:10240072}),De([-14,4,43],3.3,"pa",{art:.7,v:4.6,col:10240072}),De([-12,3,50],2.6,"pa",{art:.4,v:4,col:10240072}),De([-10,2,56],1.35,"lung",{art:.1,v:2.4,col:11754088}),De([-7,1,61],.8,"lung",{v:1.3,col:13794442}),De([-3,2,64.5],.75,"lung",{v:1.2,col:13794442}),De([1,0,66],.75,"lung",{v:1.2,col:13794442}),De([5,2,64],.75,"lung",{v:1.2,col:13794442}),De([8,1,60],.85,"lung",{v:1.4,col:13794442}),De([10,2,55],1.5,"pv",{v:2.6,col:11684432}),De([12,3,49],2.6,"pv",{v:3.6,col:10893888}),De([14,4,41],3,"pv",{v:3.8,col:10893888}),De([15,3,33],3.1,"pv",{v:3.8,col:10893888}),De([14,2,25.5],3.2,"pv",{v:3.6,col:10893888}),De([13,1,19.5],4.3,"la",{atr:.4,v:2.6,rough:.04,col:9383729}),De([13,0,14],6.2,"la",{atr:1,v:2.2,rough:.08,col:9383729}),De([13,-1,9],5.8,"la",{atr:1,v:2.4,rough:.08,col:9383729}),De([13,-2,3.5],3.6,"lv",{atr:.3,ven:.3,v:3,rough:.04,col:9054762,valve:"bicuspid"}),De([13,-3,-2.5],6.4,"lv",{ven:1,v:2.6,rough:.17,col:9054762}),De([12,-2,-8.5],6.4,"lv",{ven:1,v:2.8,rough:.17,col:9054762}),De([13,0,-13],4.2,"lv",{ven:.5,v:3.6,rough:.07,col:9054762}),De([13,2,-17.5],3.3,"aorta",{ven:.1,art:.3,v:6,rough:.02,col:11882586,valve:"aortic"}),De([13,5,-22],4,"aorta",{art:1,v:6,col:11882586}),De([12,11,-28],4,"aorta",{art:1,v:6,col:11882586}),De([10,15,-36],4,"aorta",{art:.9,v:6,col:11882586}),De([11,12,-45],3.8,"aorta",{art:.7,v:5.6,col:11882586}),De([13,6,-52],3.5,"aorta",{art:.5,v:5,col:11882586}),De([14,2,-59],2.8,"aorta",{art:.3,v:4.2,col:11882586}),De([12,1,-65],1.35,"syscap",{art:.1,v:2.4,col:12082536}),De([8,0,-70],.8,"syscap",{v:1.3,col:13135996}),De([4,1,-73],.75,"syscap",{v:1.2,col:13135996}),De([0,-1,-74.5],.75,"syscap",{v:1.2,col:13135996}),De([-4,0,-74],.75,"syscap",{v:1.2,col:13135996}),De([-8,-1,-73],.85,"syscap",{v:1.4,col:11557480})],zh=[[19.7,24.3],[44.7,49.3]],Rf=37.45,Cf=[De([22.5,3.5,-20],1.55,"coronary",{art:.3,v:3.4,col:11882586}),De([25.5,1.5,-15.5],1.5,"coronary",{art:.2,v:3.2,col:11882586}),De([26.5,0,-10.5],1.45,"coronary",{art:.1,v:3,col:11685206}),De([26.5,-2,-5.5],1.4,"coronary",{v:3,col:11685206}),De([25.5,-4,-.5],1.05,"myo",{v:2,col:11030620}),De([24.5,-5,3],.8,"myo",{v:1.3,col:12610168}),De([23.8,-5.8,5.6],.6,"myo",{v:1,col:12610168})],Hh=[.4,.6],If={venous:{leaves:2,kind:"venous",name:"Valve in a vein"},tricuspid:{leaves:3,kind:"av",name:"Tricuspid valve"},pulmonary:{leaves:3,kind:"sl",name:"Pulmonary valve"},bicuspid:{leaves:2,kind:"av",name:"Bicuspid (mitral) valve"},aortic:{leaves:3,kind:"sl",name:"Aortic valve"}};var An=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),Kn=new Uint8Array(512),_a=new Uint8Array(512);(function(e){let t=new Uint8Array(256);for(let n=0;n<256;n++)t[n]=n;for(let n=255;n>0;n--){e=e*16807%2147483647;let s=e%(n+1),r=t[n];t[n]=t[s],t[s]=r}for(let n=0;n<512;n++)Kn[n]=t[n&255],_a[n]=Kn[n]%12})(1337);var wx=1/3,Jn=1/6;function Rn(i,e,t){let n,s,r,a,o=(i+e+t)*wx,l=Math.floor(i+o),c=Math.floor(e+o),h=Math.floor(t+o),f=(l+c+h)*Jn,d=i-(l-f),u=e-(c-f),m=t-(h-f),x,g,p,v,S,_;d>=u?u>=m?(x=1,g=0,p=0,v=1,S=1,_=0):d>=m?(x=1,g=0,p=0,v=1,S=0,_=1):(x=0,g=0,p=1,v=1,S=0,_=1):u<m?(x=0,g=0,p=1,v=0,S=1,_=1):d<m?(x=0,g=1,p=0,v=0,S=1,_=1):(x=0,g=1,p=0,v=1,S=1,_=0);let T=d-x+Jn,w=u-g+Jn,y=m-p+Jn,M=d-v+2*Jn,I=u-S+2*Jn,R=m-_+2*Jn,D=d-1+3*Jn,O=u-1+3*Jn,V=m-1+3*Jn,L=l&255,B=c&255,H=h&255,k=.6-d*d-u*u-m*m;if(k<0)n=0;else{let J=_a[L+Kn[B+Kn[H]]]*3;k*=k,n=k*k*(An[J]*d+An[J+1]*u+An[J+2]*m)}let X=.6-T*T-w*w-y*y;if(X<0)s=0;else{let J=_a[L+x+Kn[B+g+Kn[H+p]]]*3;X*=X,s=X*X*(An[J]*T+An[J+1]*w+An[J+2]*y)}let z=.6-M*M-I*I-R*R;if(z<0)r=0;else{let J=_a[L+v+Kn[B+S+Kn[H+_]]]*3;z*=z,r=z*z*(An[J]*M+An[J+1]*I+An[J+2]*R)}let $=.6-D*D-O*O-V*V;if($<0)a=0;else{let J=_a[L+1+Kn[B+1+Kn[H+1]]]*3;$*=$,a=$*$*(An[J]*D+An[J+1]*O+An[J+2]*V)}return 32*(n+s+r+a)}function Cn(i=1){let e=i>>>0||1;return()=>(e^=e<<13,e^=e>>>17,e^=e<<5,(e>>>0)%1e6/1e6)}function Bl(i,e,t,{ringStep:n=.35,radial:s=40,texLen:r=7,texAround:a=4}={}){let o=Math.max(2,Math.ceil((t-e)/n)+1),l=s+1,c=o*l,h=new Float32Array(c*3),f=new Float32Array(c*2),d=new Float32Array(c*3),u=new Float32Array(c*3),m=new Float32Array(c*3),x=i.makeSample(),g=new C;for(let _=0;_<o;_++){let T=e+(t-e)*_/(o-1);i.sampleAt(T,x);let w=Math.min(1,x.rough/.12);for(let y=0;y<l;y++){let M=y%s/s*Math.PI*2,I=Math.cos(M),R=Math.sin(M);g.copy(x.nor).multiplyScalar(I).addScaledVector(x.bin,R);let D=Rn(T*.33,I*1.8,R*1.8),O=Rn(T*.11+17.3,I*4.2,R*4.2),V=Math.pow(1-Math.abs(O),5),L=Rn(T*.9,I*6,R*6),B=.028*D+.012*L-x.rough*V,H=x.r*(1+B),k=(_*l+y)*3;h[k]=x.pos.x+g.x*H,h[k+1]=x.pos.y+g.y*H,h[k+2]=x.pos.z+g.z*H,u[k]=x.pos.x,u[k+1]=x.pos.y,u[k+2]=x.pos.z,m[k]=x.beat.x,m[k+1]=x.beat.y,m[k+2]=x.beat.z;let X=.82+.16*D+.45*V*w+.06*L;d[k]=Math.min(1,x.col.r*X),d[k+1]=Math.min(1,x.col.g*X),d[k+2]=Math.min(1,x.col.b*X);let z=(_*l+y)*2;f[z]=T/r,f[z+1]=y/s*a}}let p=[];for(let _=0;_<o-1;_++)for(let T=0;T<s;T++){let w=_*l+T,y=(_+1)*l+T,M=y+1,I=w+1;p.push(w,y,I,y,M,I)}let v=new ut;v.setIndex(p),v.setAttribute("position",new _t(h,3)),v.setAttribute("uv",new _t(f,2)),v.setAttribute("color",new _t(d,3)),v.setAttribute("aCenter",new _t(u,3)),v.setAttribute("aBeat",new _t(m,3)),v.computeVertexNormals();let S=v.attributes.normal.array;for(let _=0;_<o;_++){let T=_*l*3,w=(_*l+s)*3;for(let y=0;y<3;y++){let M=(S[T+y]+S[w+y])/2;S[T+y]=S[w+y]=M}}return v.computeBoundingSphere(),v}var fs={uA:{value:0},uV:{value:0},uP:{value:0},uAmp:{value:1},uTime:{value:0}};function ba({map:i=null,translucent:e=!1,opacity:t=.42,rim:n=16738906,rimStrength:s=.35,hole:r=null,key:a="wall"}={}){let o=new Et({vertexColors:!0,map:i,bumpMap:i,bumpScale:e?.3:.9,roughness:e?.35:.48,metalness:0,transparent:e,opacity:e?t:1,side:e?Ot:En,depthWrite:!e}),l=r||{uHoleC:{value:new C},uHoleR:{value:0}};o.userData.hole=l;let c={uRimColor:{value:new Ae(n)},uRim:{value:s}};return o.onBeforeCompile=h=>{Object.assign(h.uniforms,fs,l,c),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 aCenter; attribute vec3 aBeat;
        uniform float uA; uniform float uV; uniform float uP; uniform float uAmp;
        varying vec3 vWPos;`).replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
        float beatScale = 1.0 - uAmp * (0.10 * aBeat.x * uA + 0.16 * aBeat.y * uV - 0.05 * aBeat.z * uP);
        transformed = aCenter + (transformed - aCenter) * beatScale;`).replace("#include <project_vertex>",`#include <project_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uHoleC; uniform float uHoleR; uniform vec3 uRimColor; uniform float uRim;
        varying vec3 vWPos;`).replace("void main() {",`void main() {
        if (uHoleR > 0.0 && distance(vWPos, uHoleC) < uHoleR) discard;`).replace("#include <opaque_fragment>",`
        float rimF = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
        outgoingLight += uRimColor * rimF * uRim;
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>a+(e?"-t":"-o"),o}function Vh(i){let e=document.createElement("canvas");return e.width=e.height=i,e}function Pf(i=512){let e=Vh(i),t=e.getContext("2d"),n=t.createImageData(i,i),s=n.data,r=6,a=12,o=Cn(77),l=[];for(let f=0;f<a;f++)for(let d=0;d<r;d++)l.push([(d+.15+.7*o())/r,(f+.15+.7*o())/a]);let c=.45;for(let f=0;f<i;f++){let d=f/i,u=Math.floor(d*a);for(let m=0;m<i;m++){let x=m/i,g=Math.floor(x*r),p=9,v=9;for(let M=-1;M<=1;M++)for(let I=-1;I<=1;I++){let R=(g+I+r)%r,D=(u+M+a)%a,O=l[D*r+R],V=O[0]+Math.floor((g+I)/r)*0-x,L=O[1]-d;V-=Math.round(V),L-=Math.round(L);let B=Math.sqrt(V*c*(V*c)+L*L);B<p?(v=p,p=B):B<v&&(v=B)}let S=Math.min(1,(v-p)/.018),_=Math.max(0,1-p/.022),T=.5+.5*Math.sin((d*64+Math.sin(x*Math.PI*4)*.6)*Math.PI*2),w=175+55*S+20*_-10*T;w=Math.max(0,Math.min(255,w));let y=(f*i+m)*4;s[y]=w,s[y+1]=w,s[y+2]=w,s[y+3]=255}}t.putImageData(n,0,0);let h=new es(e);return h.wrapS=h.wrapT=Zi,h.colorSpace=It,h.anisotropy=4,h}function Lf(i=256){let e=Vh(i),t=e.getContext("2d");t.fillStyle="#d9a0a0",t.fillRect(0,0,i,i);for(let r=0;r<i;r+=8)t.fillStyle="rgba(110,30,40,0.45)",t.fillRect(r,0,3,i),t.fillStyle="rgba(255,220,220,0.25)",t.fillRect(r+4,0,2,i);let n=Cn(5);for(let r=0;r<6;r++)t.fillStyle="rgba(80,40,110,0.55)",t.beginPath(),t.ellipse(n()*i,n()*i,14,5,0,0,Math.PI*2),t.fill();let s=new es(e);return s.wrapS=s.wrapT=Zi,s.colorSpace=It,s}function Df(i=64){let e=Vh(i),t=e.getContext("2d"),n=t.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.65)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,i,i);let s=new es(e);return s.colorSpace=It,s}var jn=new C,zl=class{constructor(e,t){this.cl=e,this.group=new Pt,this.items=[];let n=new Et({color:15779008,roughness:.55,side:Ot,transparent:!0,opacity:.93,emissive:3803658}),s=new Et({color:15258312,roughness:.7}),r=new Ai({color:15982034,transparent:!0,opacity:.85}),a=t==="low"?8:14,o=t==="low"?5:9;e.cps.forEach((l,c)=>{if(!l.valve)return;let h=If[l.valve],f=e.cpS[c],d=e.sampleAt(f,e.makeSample()),u=d.r*.97,m=d.pos.clone(),x=d.tan.clone(),g=d.nor.clone(),p=d.bin.clone(),v=h.leaves,S=h.kind==="av"?1*u:h.kind==="venous"?1.1*u:.7*u,_=[],T=[],w=[],y=(L,B)=>B.copy(g).multiplyScalar(Math.cos(L)).addScaledVector(p,Math.sin(L)),M=[];for(let L=0;L<v;L++){let B=L*Math.PI*2/v+.02,H=(L+1)*Math.PI*2/v-.02,k=_.length/3;for(let X=0;X<=o;X++){let z=X/o;for(let $=0;$<=a;$++){let J=$/a,Ee=B+(H-B)*J;y(Ee,jn);let Ne=Math.sin(Math.PI*J),j=-u*(h.kind==="sl"?.26:.16)*Math.sin(Math.PI*z)*(.4+.6*Ne),le=m.clone().addScaledVector(jn,u*(1-z)).addScaledVector(x,j),be=m.clone().addScaledVector(jn,u*(.96-.12*z-.06*Ne*z)).addScaledVector(x,S*z);_.push(le.x,le.y,le.z),T.push(be.x,be.y,be.z)}}for(let X=0;X<o;X++)for(let z=0;z<a;z++){let $=k+X*(a+1)+z,J=$+a+1;w.push($,J,$+1,J,J+1,$+1)}if(h.kind==="av")for(let X of[.2,.5,.8]){let z=B+(H-B)*X,$=e.pointAt(f+u*1.6,z,e.sampleAt(f+u*1.6).r*.72);M.push({f:X,th:z,u:.85,anchor:$})}}let I=new ut;I.setIndex(w),I.setAttribute("position",new Xe(_,3)),I.computeVertexNormals();let R=new ut;R.setIndex(w),R.setAttribute("position",new Xe(T,3)),R.computeVertexNormals(),I.morphAttributes.position=[R.attributes.position],I.morphAttributes.normal=[R.attributes.normal];let D=new Ye(I,n);D.morphTargetInfluences=[0],this.group.add(D);let O=new Ye(new ss(u*1,u*.07,8,48),s);O.position.copy(m),O.quaternion.setFromUnitVectors(new C(0,0,1),x),this.group.add(O);let V=null;if(M.length){let L=new ut;L.setAttribute("position",new Xe(new Float32Array(M.length*6),3)),V=new kr(L,r),V.frustumCulled=!1,this.group.add(V);let B=new Et({color:9054762,roughness:.6});for(let H=0;H<M.length;H+=3){let k=M[H+1].anchor,X=new Ye(new Wr(u*.16,u*.5,10),B);X.position.copy(k);let z=d.pos.clone().sub(k).normalize();X.quaternion.setFromUnitVectors(new C(0,1,0),z.negate()),X.position.addScaledVector(z,-u*.12),this.group.add(X)}}this.items.push({id:l.valve,info:h,s:f,cpIndex:c,mesh:D,C:m,T:x,N:g,B:p,R:u,L:S,freePts:M,chords:V,open:0})})}update(e,t){for(let n of this.items){let s;if(n.info.kind==="av"?s=e.av:n.info.kind==="sl"?s=e.sl:s=.55+.45*Math.sin(t*1.4),n.open=s,n.mesh.morphTargetInfluences[0]=s,n.chords){let r=n.chords.geometry.attributes.position.array;n.freePts.forEach((a,o)=>{jn.copy(n.N).multiplyScalar(Math.cos(a.th)).addScaledVector(n.B,Math.sin(a.th));let l=Math.sin(Math.PI*a.f),c=-n.R*.16*Math.sin(Math.PI*a.u)*(.4+.6*l),h=n.C.x+jn.x*n.R*(1-a.u)+n.T.x*c,f=n.C.y+jn.y*n.R*(1-a.u)+n.T.y*c,d=n.C.z+jn.z*n.R*(1-a.u)+n.T.z*c,u=n.R*(.96-.12*a.u-.06*l*a.u),m=n.C.x+jn.x*u+n.T.x*n.L*a.u,x=n.C.y+jn.y*u+n.T.y*n.L*a.u,g=n.C.z+jn.z*u+n.T.z*n.L*a.u;r[o*6]=h+(m-h)*s,r[o*6+1]=f+(x-f)*s,r[o*6+2]=d+(g-d)*s,r[o*6+3]=a.anchor.x,r[o*6+4]=a.anchor.y,r[o*6+5]=a.anchor.z}),n.chords.geometry.attributes.position.needsUpdate=!0}}}};function Of(i,e){let t=new ns(i,e);return t.deleteAttribute("normal"),t.deleteAttribute("uv"),kl(t)}var Hl=.42;function Ma(i=Hl,e=28,t=14){let n=[],s=a=>.5*Math.sqrt(Math.max(0,1-a*a))*(.81+7.83*a*a-4.39*a**4)/3.91;for(let a=0;a<=t;a++){let o=Math.sin(a/t*Math.PI/2);n.push(new se(o*i+1e-4,s(o)*i))}for(let a=t-1;a>=0;a--){let o=Math.sin(a/t*Math.PI/2);n.push(new se(o*i+1e-4,-s(o)*i))}let r=new ea(n,e);return r.computeVertexNormals(),r}function kf(i=.8){let e=Of(i,4),t=e.attributes.position,n=new C;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);let r=Rn(n.x*4,n.y*4,n.z*4)*.08+Rn(n.x*11,n.y*11,n.z*11)*.035;n.multiplyScalar(1+r),t.setXYZ(s,n.x,n.y,n.z)}return e.computeVertexNormals(),e}function Bf(i=.16){let e=Of(i,2),t=e.attributes.position,n=new C;for(let s=0;s<t.count;s++)n.fromBufferAttribute(t,s),n.y*=.45,n.multiplyScalar(1+.25*Rn(n.x*20,n.y*20,n.z*20)),t.setXYZ(s,n.x,n.y,n.z);return e.computeVertexNormals(),e}var Ex=new Ae(5901075),Tx=new Ae(14164524);function Ax(i,e){return e.copy(Ex).lerp(Tx,Math.max(0,Math.min(1,i)))}var Nf=new ct,Gh=new Xt,Uf=new Xt,Wh=new C,Ff=new C,Rx=new Ae,Cx=new C(0,1,0),ps=class{constructor({cl:e,count:t,geometry:n,material:s,kind:r="rbc",windowAhead:a=55,windowBehind:o=18,cellRadius:l=Hl,oxyFn:c=null,wallBias:h=0,speedMul:f=1,seed:d=3,branch:u=!1}){this.cl=e,this.count=t,this.kind=r,this.ahead=a,this.behind=o,this.cellRadius=l,this.oxyFn=c,this.wallBias=h,this.speedMul=f,this.branch=u,this.mesh=new Qi(n,s,t),this.mesh.instanceMatrix.setUsage(us),this.mesh.frustumCulled=!1,c&&(this.mesh.instanceColor=new Ei(new Float32Array(t*3),3),this.mesh.instanceColor.setUsage(us)),this.rand=Cn(d),this.s=new Float32Array(t),this.ang=new Float32Array(t),this.rad=new Float32Array(t),this.rot=new Float32Array(t),this.spin=new Float32Array(t),this.scale=new Float32Array(t),this.axes=[];for(let m=0;m<t;m++)this.axes.push(new C(this.rand()-.5,this.rand()-.5,this.rand()-.5).normalize());this.smp=e.makeSample(),this.active=t,this.extraSpeed=null,this.radiusFn=null,this.seeded=!1}setActive(e){this.active=Math.min(this.count,e),this.mesh.count=this.active}spawnS(e,t){let n=this.cl;for(let s=0;s<8;s++){let r;this.branch?r=t?this.rand()*n.length*.98:this.rand()*1.5:r=t?e-this.behind+this.rand()*(this.ahead+this.behind):e-this.behind+this.rand()*this.behind*.6;let a=n.sampleAt(r,this.smp).r;if(this.rand()<a*a/16+.04||s===7)return r}}init(e,t,n){this.s[e]=this.spawnS(t,n),this.ang[e]=this.rand()*Math.PI*2;let s=this.rand();this.rad[e]=this.wallBias>0?.75+.25*s:Math.sqrt(s)*.95,this.rot[e]=this.rand()*Math.PI*2,this.spin[e]=(this.rand()-.5)*2.2,this.scale[e]=.9+this.rand()*.2}reseed(e){for(let t=0;t<this.count;t++)this.init(t,e,!0);this.seeded=!0}update(e,t,n,s=null,r=1.15){let a=r*r;this.seeded||this.reseed(t);let o=this.cl,l=this.smp;for(let c=0;c<this.active;c++){o.sampleAt(this.s[c],l);let h=l.speed*this.speedMul;l.beat.z>.2&&(h*=1+(n.surge()-1)*l.beat.z);let f=this.rad[c];if(h*=1-.55*f*f,this.extraSpeed&&(h*=this.extraSpeed(this.s[c])),this.s[c]+=h*e,this.branch)this.s[c]>o.length-.4&&this.init(c,0,!1);else{let p=o.wrapDelta(this.s[c]-t);(p>this.ahead||p<-this.behind-2)&&this.init(c,t,!1)}o.sampleAt(this.s[c],l);let d=l.r*(1-n.amp*(.1*l.beat.x*n.A+.16*l.beat.y*n.V))*(1-l.rough);this.radiusFn&&(d=this.radiusFn(this.s[c],d));let u=this.scale[c],m=d-this.cellRadius*u*1.05;m<0&&(u*=Math.max(.35,d/(this.cellRadius*1.05)));let x=Math.max(0,m)*this.rad[c],g=this.ang[c]+this.s[c]*.05;if(Wh.copy(l.pos).addScaledVector(l.nor,Math.cos(g)*x).addScaledVector(l.bin,Math.sin(g)*x),this.rot[c]+=this.spin[c]*e,Gh.setFromAxisAngle(this.axes[c],this.rot[c]),this.kind==="rbc"&&l.r<1.7){Uf.setFromUnitVectors(Cx,l.tan);let p=Math.min(1,(1.7-l.r)/.7);Gh.slerp(Uf,p)}if(s){let p=Wh.distanceToSquared(s);if(p<a)u=1e-4;else if(l.r<1.3&&p<20){let v=Math.min(1,Math.max(0,(Math.sqrt(p)-1.6)/2.9));u*=v*v*(3-2*v)||1e-4}}Ff.setScalar(u),Nf.compose(Wh,Gh,Ff),this.mesh.setMatrixAt(c,Nf),this.oxyFn&&this.mesh.setColorAt(c,Ax(this.oxyFn(this.s[c],l),Rx))}this.mesh.instanceMatrix.needsUpdate=!0,this.oxyFn&&(this.mesh.instanceColor.needsUpdate=!0)}};var Ix=new Ae(10479871),Px=new Ae(16757575),rr=class{constructor({cl:e,s0:t,s1:n,sources:s,mode:r,count:a,glowTex:o,seed:l=9}){this.cl=e,this.s0=t,this.s1=n,this.sources=s,this.mode=r,this.count=a,this.rand=Cn(l),this.rate=1;let c=new ut;this.posA=new Float32Array(a*3),this.colA=new Float32Array(a*3),this.alphaA=new Float32Array(a),c.setAttribute("position",new _t(this.posA,3).setUsage(us)),c.setAttribute("color",new _t(this.colA,3)),c.setAttribute("aAlpha",new _t(this.alphaA,1).setUsage(us)),this.mat=new wn({uniforms:{map:{value:o},uSize:{value:.32},uScale:{value:400}},vertexShader:`attribute float aAlpha; attribute vec3 color; varying vec3 vC; varying float vA; uniform float uSize; uniform float uScale;
        void main(){ vC = color; vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = uSize * uScale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map; varying vec3 vC; varying float vA;
        void main(){ vec4 t = texture2D(map, gl_PointCoord); if (t.a * vA < 0.02) discard; gl_FragColor = vec4(vC * 1.4, t.a * vA); }`,transparent:!0,depthWrite:!1,blending:hi}),this.points=new Br(c,this.mat),this.points.frustumCulled=!1,this.parts=[];for(let h=0;h<a;h++){let f={type:h%2,a:new C,b:new C,t:this.rand(),dur:2+this.rand()*2.5,on:!0,wob:this.rand()*10};this.respawn(f,h),f.t=this.rand(),this.parts.push(f)}this.centre=new C,s.forEach(h=>this.centre.add(h.c)),this.centre.multiplyScalar(1/Math.max(1,s.length))}respawn(e,t){let n=this.sources[Math.floor(this.rand()*this.sources.length)],s=Math.min(this.s1,Math.max(this.s0,n.sNear+(this.rand()-.5)*3)),r=this.cl.sampleAt(s).r,a=this.cl.pointAt(s,this.rand()*Math.PI*2,this.rand()*r*.55,new C),o=a.clone().sub(n.c).normalize(),l=new C(this.rand()-.5,this.rand()-.5,this.rand()-.5).multiplyScalar(n.r*.7),c=n.c.clone().addScaledVector(o,n.r*.45).add(l);this.mode==="lung"==(e.type===0)?(e.a.copy(c),e.b.copy(a)):(e.a.copy(a),e.b.copy(c)),e.t=0,e.dur=2.2+this.rand()*2.5,e.on=e.type===1?!0:this.rand()<this.rate;let f=e.type===0?Ix:Px;this.colA[t*3]=f.r,this.colA[t*3+1]=f.g,this.colA[t*3+2]=f.b}update(e,t,n,s){if(this.points.visible=s&&n.distanceTo(this.centre)<45,!this.points.visible)return;for(let a=0;a<this.count;a++){let o=this.parts[a];o.t+=e/o.dur,o.t>=1&&this.respawn(o,a);let l=o.t*o.t*(3-2*o.t),c=Math.sin(t*2+o.wob)*.12;this.posA[a*3]=o.a.x+(o.b.x-o.a.x)*l+c,this.posA[a*3+1]=o.a.y+(o.b.y-o.a.y)*l+Math.cos(t*1.7+o.wob)*.12,this.posA[a*3+2]=o.a.z+(o.b.z-o.a.z)*l-c,this.alphaA[a]=o.on?Math.min(1,o.t*6,(1-o.t)*6):0}let r=this.points.geometry;r.attributes.position.needsUpdate=!0,r.attributes.aAlpha.needsUpdate=!0,r.attributes.color.needsUpdate=!0}};var qh=i=>Math.max(0,Math.min(1,i)),Vl=(i,e,t)=>{let n=qh((t-i)/(e-i));return n*n*(3-2*n)},Tt={bpm:60,phase:0,amp:1,paused:!1,A:0,V:0,P:0,av:1,sl:0,listeners:[],on(i){this.listeners.push(i)},update(i){if(this.paused)return;let e=this.phase;this.phase=(this.phase+i*this.bpm/60)%1;let t=this.phase;this.A=t<.14?Math.sin(Math.PI*t/.14):0,this.V=t>.16&&t<.5?Math.pow(Math.sin(Math.PI*(t-.16)/.34),.8):0;let n=(t-.06+1)%1;this.P=n>.16&&n<.55?Math.sin(Math.PI*(n-.16)/.39):0,this.av=1-qh(Vl(.12,.17,t)-Vl(.5,.57,t)),this.sl=qh(Vl(.19,.25,t)-Vl(.45,.51,t));let s=r=>e<r&&t>=r||e>t&&(r>e||r<=t);s(.15)&&this.listeners.forEach(r=>r("lub")),s(.49)&&this.listeners.forEach(r=>r("dub"))},surge(){return .55+.9*this.P}};var Xh={high:{ringStep:.3,radial:44,rbc:700,platelets:40,wbc:6,corRbc:140,particles:150,tex:512,pixelRatio:1.5},low:{ringStep:.6,radial:24,rbc:320,platelets:16,wbc:3,corRbc:60,particles:60,tex:256,pixelRatio:.85}},zf={vein:1901832,vc:2032904,ra:2360842,rv:2360842,pa:2492171,lung:3874087,pv:3802889,la:3802889,lv:3671818,aorta:3999755,syscap:3413017,coronary:3803147,myo:3413017},Gl=new C,Hf=new C,Ui=()=>new Promise(i=>requestAnimationFrame(()=>i())),Wl=class{constructor(e,t,n="high"){this.scene=e,this.camera=t,this.qualityName=n,this.q=Xh[n],this.root=new Pt,e.add(this.root),this.disposables=[],this.narrowing=.55,this.stent=!1,this.oxygenSupply=1,this.fogColor=new Ae(zf.vc),this.showMolecules=!0}track(e){return this.disposables.push(e),e}async build(e=()=>{}){let t=this.q;e(.05,"Mapping the circulatory route\u2026"),this.main=new xa(Af,Tf,{closed:!0,samplesPerSeg:60,margin:.3}),await Ui(),e(.12,"Growing tissue textures\u2026"),this.liningTex=this.track(Pf(t.tex)),this.striationTex=this.track(Lf(256)),this.glowTex=this.track(Df(64)),await Ui();let n=this.main.sAtCp(Rf),s=this.main.sampleAt(n,this.main.makeSample()),r=new C(1,0,0);r.addScaledVector(s.tan,-r.dot(s.tan)).normalize(),this.junction={s:n,centre:s.pos.clone(),r:s.r,dir:r.clone(),ostium:s.pos.clone().addScaledVector(r,s.r)};let a=s.pos.clone().addScaledVector(r,s.r*.55),o=s.pos.clone().addScaledVector(r,s.r+1.8).addScaledVector(s.tan,.6),l=[De(a.toArray(),1.7,"coronary",{art:.3,v:3.4,col:11882586}),De(o.toArray(),1.6,"coronary",{art:.3,v:3.4,col:11882586}),...Cf];this.cor=new xa(l,["coronary","myo"],{closed:!1,samplesPerSeg:50,margin:.26}),this.corAllowedBase=Float32Array.from(this.cor.allowed),this.plaqueS=[Hh[0]*this.cor.length,Hh[1]*this.cor.length],e(.2,"Building vessel and chamber walls\u2026"),this.wallMat=this.track(ba({map:this.liningTex,key:"main",hole:{uHoleC:{value:this.junction.ostium.clone()},uHoleR:{value:1.45}}})),this.capMat=this.track(ba({map:this.liningTex,translucent:!0,opacity:.36,rim:16751272,rimStrength:.5,key:"cap"})),this.corMat=this.track(ba({map:this.liningTex,key:"cor",hole:{uHoleC:{value:this.junction.centre.clone()},uHoleR:{value:s.r*.93}}})),this.myoMat=this.track(ba({map:this.liningTex,translucent:!0,opacity:.38,rim:16751272,rimStrength:.5,key:"myo"}));let c=new Set([0,this.main.cps.length]);for(let p=1;p<this.main.cps.length;p++)this.main.cps[p].region!==this.main.cps[p-1].region&&c.add(p);zh.forEach(([p,v])=>{c.add(p),c.add(v)});let h=[...c].sort((p,v)=>p-v);for(let p=0;p<h.length-1;p++){let v=h[p],S=h[p+1],_=zh.some(([y,M])=>v>=y-1e-6&&S<=M+1e-6),T=this.track(Bl(this.main,this.main.sAtCp(v),this.main.sAtCp(S),{ringStep:t.ringStep*(_?.7:1),radial:_?Math.round(t.radial*.6):t.radial})),w=new Ye(T,_?this.capMat:this.wallMat);_&&(w.renderOrder=2),this.root.add(w),p%3===0&&(e(.2+.25*p/h.length,"Building vessel and chamber walls\u2026"),await Ui())}let f=this.cor.cpS[6],d=this.track(Bl(this.cor,0,f,{ringStep:t.ringStep*.8,radial:Math.round(t.radial*.75)}));this.root.add(new Ye(d,this.corMat));let u=this.track(Bl(this.cor,f,this.cor.length,{ringStep:t.ringStep*.7,radial:Math.round(t.radial*.6)})),m=new Ye(u,this.myoMat);m.renderOrder=2,this.root.add(m);let x=this.cor.sampleAt(this.cor.length-.01,this.cor.makeSample()),g=new Ye(new Gr(x.r*1.15,24),new ji({color:2755088}));g.position.copy(x.pos),g.lookAt(x.pos.clone().sub(x.tan)),this.root.add(g),e(.5,"Fitting heart valves\u2026"),await Ui(),this.valves=new zl(this.main,this.qualityName),this.root.add(this.valves.group),e(.58,"Inflating alveoli\u2026"),await Ui(),this.buildLungs(),e(.66,"Growing muscle tissue\u2026"),await Ui(),this.buildTissues(),this.buildMyocardium(),this.buildPlaque(),this.buildStent(),this.buildPacemaker(),e(.76,"Releasing blood cells\u2026"),await Ui(),this.buildCells(),e(.86,"Switching on the expedition lights\u2026"),this.buildLights(),this.scene.fog=new Dr(this.fogColor.getHex(),.03),this.scene.background=this.fogColor.clone(),e(.92,"Calibrating instruments\u2026"),await Ui()}buildLungs(){let e=this.main,t=Cn(21),n=e.sAtCp(20),s=e.sAtCp(24.2),r=[];for(let v=e.sAtCp(18.5);v<e.sAtCp(25.6);v+=.6){let S=e.sampleAt(v);r.push({p:S.pos.clone(),r:S.r})}let a=[];for(let v=n+.6;v<s;v+=1.9)for(let S=0;S<2;S++){let _=1.9+t()*.9,T=t()*Math.PI*2,w=e.sampleAt(v).r,y=e.pointAt(v,T,w+_+.12,new C),M=r.every(R=>R.p.distanceTo(y)>=_+R.r+.08),I=a.every(R=>R.c.distanceTo(y)>=(R.r+_)*.92);M&&I&&a.push({c:y,r:_,sNear:v})}this.alveoli=a;let o=[],l=[];a.forEach((v,S)=>{let _=new ns(v.r,this.qualityName==="low"?2:3);_.deleteAttribute("normal"),_.deleteAttribute("uv"),_=kl(_);let T=_.attributes.position,w=new C;for(let y=0;y<T.count;y++){w.fromBufferAttribute(T,y);let M=Rn(w.x*.9+S,w.y*.9,w.z*.9)*.07;w.multiplyScalar(1+M).add(v.c),T.setXYZ(y,w.x,w.y,w.z)}_.computeVertexNormals(),o.push(_);for(let y=0;y<4;y++){let M=new C(t()-.5,t()-.5,t()-.5).normalize(),I=new C(t()-.5,t()-.5,t()-.5).cross(M).normalize(),R=[],D=1.6+t()*1.6;for(let O=0;O<=10;O++)R.push(I.clone().applyAxisAngle(M,D*O/10).multiplyScalar(v.r+.08).add(v.c));l.push(new rs(new Sn(R),16,.09,5))}});let c=this.track(new Et({color:16040648,emissive:4200482,roughness:.4,transparent:!0,opacity:.26,side:Ot,depthWrite:!1})),h=this.track(sr(o));o.forEach(v=>v.dispose());let f=new Ye(h,c);f.renderOrder=3,this.root.add(f);let d=this.track(new Et({color:11018284,emissive:5244942,roughness:.5,transparent:!0,opacity:.8})),u=this.track(sr(l));l.forEach(v=>v.dispose()),this.root.add(new Ye(u,d));let m=a.length?a[Math.floor(a.length/2)].c:e.sampleAt((n+s)/2).pos,x=new Sn([m.clone().add(new C(0,3,2)),m.clone().add(new C(1,8,5)),m.clone().add(new C(0,16,10))]),g=new Ye(this.track(new rs(x,20,1.3,12)),c);g.renderOrder=3,this.root.add(g);let p=new ci(16770282,9,30,1.2);p.position.copy(m).add(new C(0,4,0)),this.root.add(p),this.lungExchange=new rr({cl:e,s0:n,s1:s,sources:a,mode:"lung",count:this.q.particles,glowTex:this.glowTex,seed:4}),this.root.add(this.lungExchange.points)}buildTissues(){let e=this.main,t=Cn(31),n=e.sAtCp(45),s=e.sAtCp(49.2),r=[];for(let _=e.sAtCp(43);_<e.sAtCp(51);_+=.6){let T=e.sampleAt(_);r.push({p:T.pos.clone(),r:T.r})}let a=e.sampleAt(n).pos.clone(),o=e.sampleAt(s).pos.clone(),l=o.clone().sub(a).normalize(),c=a.clone().add(o).multiplyScalar(.5),h=new C(0,1,0).cross(l).normalize(),f=l.clone().cross(h).normalize(),d=[],u=1.15,m=24,x=(_,T,w,y)=>{let M=Math.max(-y,Math.min(y,Gl.copy(_).sub(T).dot(w)));return Hf.copy(T).addScaledVector(w,M).distanceTo(_)};for(let _=-9;_<=9;_+=2.5)for(let T=-7;T<=7;T+=2.5){let w=c.clone().addScaledVector(h,_+(t()-.5)).addScaledVector(f,T+(t()-.5)).addScaledVector(l,(t()-.5)*4),y=l.clone().add(new C(t()-.5,t()-.5,t()-.5).multiplyScalar(.12)).normalize();r.every(I=>x(I.p,w,y,m/2)>=u+I.r+.15)&&d.every(I=>I.c.distanceTo(w)>2.4)&&d.push({c:w,dir:y})}this.fibres=d;let g=d.map(_=>{let T=new fn(u,u*.95,m,18,1,!1);return T.applyQuaternion(new Xt().setFromUnitVectors(new C(0,1,0),_.dir)),T.translate(_.c.x,_.c.y,_.c.z),T});this.striationTex.repeat.set(1,6);let p=this.track(new Et({map:this.striationTex,color:14191248,roughness:.6,emissive:2753800}));if(g.length){let _=this.track(sr(g));g.forEach(T=>T.dispose()),this.root.add(new Ye(_,p))}let v=[];for(let _=n;_<s;_+=1.6){let T=e.sampleAt(_).pos,w=null,y=1e9;d.forEach(M=>{let I=Math.max(-m/2,Math.min(m/2,Gl.copy(T).sub(M.c).dot(M.dir))),R=M.c.clone().addScaledVector(M.dir,I),D=R.distanceTo(T);D<y&&(y=D,w=R)}),w&&y<6&&v.push({c:w.clone().addScaledVector(T.clone().sub(w).normalize(),.4),r:.9,sNear:_})}this.tissueExchange=new rr({cl:e,s0:n,s1:s,sources:v.length?v:[{c,r:1,sNear:(n+s)/2}],mode:"tissue",count:this.q.particles,glowTex:this.glowTex,seed:6}),this.root.add(this.tissueExchange.points);let S=new ci(16767192,8,30,1.2);S.position.copy(c).addScaledVector(f,6),this.root.add(S)}buildMyocardium(){let e=this.cor,t=Cn(41),n=e.cpS[6]-1,s=e.length-.3,r=[];for(let d=e.cpS[4];d<e.length;d+=.5){let u=e.sampleAt(d);r.push({p:u.pos.clone(),r:u.r})}let a=e.sampleAt((n+s)/2).pos.clone(),o=[],l=[],c=new C(1,.2,.3).normalize();for(let d=0;d<60&&l.length<16;d++){let u=a.clone().add(new C(t()-.5,t()-.5,t()-.5).multiplyScalar(14)),m=c.clone().add(new C(t()-.5,t()-.5,t()-.5).multiplyScalar(.5)).normalize();if(!(r.every(p=>{let v=Math.max(-3.5,Math.min(3.5,Gl.copy(p.p).sub(u).dot(m)));return Hf.copy(u).addScaledVector(m,v).distanceTo(p.p)>.85+p.r+.15})&&l.every(p=>p.distanceTo(u)>2.2)))continue;l.push(u);let g=new fn(.85,.85,7,12);g.applyQuaternion(new Xt().setFromUnitVectors(new C(0,1,0),m)),g.translate(u.x,u.y,u.z),o.push(g)}if(this.myoCellMat=this.track(new Et({map:this.striationTex,color:12079192,roughness:.6,emissive:2753800})),o.length){let d=this.track(sr(o));o.forEach(u=>u.dispose()),this.myoMesh=new Ye(d,this.myoCellMat),this.root.add(this.myoMesh)}let h=l.map(d=>{let u=e.nearest(d,-1);return{c:d.clone().lerp(u.center,.3),r:.8,sNear:Math.max(n,Math.min(s,u.s))}});this.myoExchange=new rr({cl:e,s0:n,s1:s,sources:h.length?h:[{c:a,r:1,sNear:(n+s)/2}],mode:"tissue",count:Math.round(this.q.particles*.6),glowTex:this.glowTex,seed:8}),this.root.add(this.myoExchange.points);let f=new ci(16765136,7,22,1.2);f.position.copy(a).add(new C(0,4,0)),this.root.add(f)}plaqueProfile(e){let[t,n]=this.plaqueS;return e<=t||e>=n?0:Math.pow(Math.sin(Math.PI*(e-t)/(n-t)),.7)}effectiveNarrowing(){return this.stent?Math.min(this.narrowing,.12):this.narrowing}buildPlaque(){this.plaqueMesh&&(this.root.remove(this.plaqueMesh),this.plaqueMesh.geometry.dispose());let e=this.cor,t=this.effectiveNarrowing(),[n,s]=this.plaqueS,r=48,a=32,o=a+1,l=new Float32Array((r+1)*o*3),c=new Float32Array((r+1)*o*3),h=e.makeSample(),f=new C,d=2.2,u=new Ae(15254634),m=new Ae(13212232),x=new Ae;for(let v=0;v<=r;v++){let S=n-.4+(s-n+.8)*v/r;e.sampleAt(S,h);let _=this.plaqueProfile(S);for(let T=0;T<=a;T++){let w=T%a/a*Math.PI*2;f.copy(h.nor).multiplyScalar(Math.cos(w)).addScaledVector(h.bin,Math.sin(w));let y=1+.12*Rn(S*1.4,Math.cos(w)*2,Math.sin(w)*2),M=.6+.4*Math.cos(w-d),I=Math.min(.97,t*_*M*y*1.05),R=h.r*(.985-I),D=(v*o+T)*3;l[D]=h.pos.x+f.x*R,l[D+1]=h.pos.y+f.y*R,l[D+2]=h.pos.z+f.z*R,x.copy(u).lerp(m,.5+.5*Rn(S*3,Math.cos(w)*3,Math.sin(w)*3)),c[D]=x.r,c[D+1]=x.g,c[D+2]=x.b}}let g=[];for(let v=0;v<r;v++)for(let S=0;S<a;S++){let _=v*o+S,T=(v+1)*o+S;g.push(_,T,_+1,T,T+1,_+1)}let p=new ut;p.setIndex(g),p.setAttribute("position",new _t(l,3)),p.setAttribute("color",new _t(c,3)),p.computeVertexNormals(),this.plaqueMat||(this.plaqueMat=this.track(new Et({vertexColors:!0,roughness:.35,emissive:2759168,side:Ot,polygonOffset:!0,polygonOffsetFactor:-2}))),this.plaqueMesh=new Ye(p,this.plaqueMat),this.root.add(this.plaqueMesh);for(let v=0;v<e.M;v++){let S=this.plaqueProfile(e.s[v]),_=e.r[v]*(1-t*S)*.94-e.margin;e.allowed[v]=Math.max(0,Math.min(this.corAllowedBase[v],_))}this.updateOxygenSupply()}buildStent(){let e=this.cor,[t,n]=this.plaqueS,s=[],r=6;for(let o of[1,-1])for(let l=0;l<r;l++){let c=[];for(let h=0;h<=40;h++){let f=t-.6+(n-t+1.2)*h/40,d=e.sampleAt(f),u=d.r*(1-.12*this.plaqueProfile(f))*.9,m=l/r*Math.PI*2+o*h/40*Math.PI*2.2;c.push(d.pos.clone().addScaledVector(d.nor,Math.cos(m)*u).addScaledVector(d.bin,Math.sin(m)*u))}s.push(new rs(new Sn(c),80,.035,4))}let a=this.track(sr(s));s.forEach(o=>o.dispose()),this.stentMesh=new Ye(a,this.track(new Et({color:13160664,metalness:.9,roughness:.25,emissive:2107440}))),this.stentMesh.visible=!1,this.root.add(this.stentMesh)}setNarrowing(e){this.narrowing=Math.max(0,Math.min(.9,e)),this.buildPlaque()}setStent(e){this.stent=!!e,this.stentMesh.visible=this.stent,this.buildPlaque()}flowFactor(){let e=this.effectiveNarrowing(),t=Math.max(0,(e-.35)/.6);return Math.max(.04,1-Math.pow(Math.min(1,t),1.6)*.96)}updateOxygenSupply(){this.oxygenSupply=this.flowFactor(),this.myoExchange&&(this.myoExchange.rate=this.oxygenSupply),this.myoCellMat&&this.myoCellMat.color.setHex(12079192).lerp(new Ae(4862024),1-this.oxygenSupply)}buildPacemaker(){let e=this.positionFor({tube:"main",cp:7.6,ang:25,rad:.88}),t=new Pt;t.position.copy(e);let n=new Et({color:16765088,emissive:16751168,emissiveIntensity:.6,roughness:.4}),s=Cn(12);for(let a=0;a<14;a++){let o=new Ye(new Ii(.16+s()*.12,10,8),n);o.position.set((s()-.5)*1.3,(s()-.5)*.6,(s()-.5)*1.3),t.add(o)}let r=new Ki(new wi({map:this.glowTex,color:16756832,transparent:!0,blending:hi,depthWrite:!1}));r.scale.setScalar(3.5),t.add(r),this.pacemaker={group:t,mat:n,spr:r},this.root.add(t)}buildCells(){let e=this.q;this.rbcGeo=this.track(Ma(Hl,this.qualityName==="low"?16:28,this.qualityName==="low"?8:14));let t=this.track(new Et({color:16777215,roughness:.38,metalness:0,emissive:2228224})),n=this.main,s=(u,m)=>{let x=(m.k+m.f)/n.sps;return x>=19.8&&x<44.8?x<22?Math.min(1,Math.max(.05,(x-19.8)/2.2)):1:x>=44.8&&x<49.6?Math.max(.05,1-(x-44.8)/4.8*.95):.05};this.oxyMain=s,this.rbc=new ps({cl:n,count:e.rbc,geometry:this.rbcGeo,material:t,kind:"rbc",oxyFn:s,seed:5}),this.root.add(this.rbc.mesh);let r=this.track(new Et({color:15656156,roughness:.75,emissive:1709072}));this.wbcGeo=this.track(kf(.8)),this.wbc=new ps({cl:n,count:e.wbc,geometry:this.wbcGeo,material:r,kind:"wbc",cellRadius:.8,wallBias:1,speedMul:.45,seed:7,windowAhead:40}),this.root.add(this.wbc.mesh);let a=this.track(new Et({color:15257482,roughness:.6,emissive:1709056}));this.platGeo=this.track(Bf(.16)),this.plt=new ps({cl:n,count:e.platelets,geometry:this.platGeo,material:a,kind:"platelet",cellRadius:.16,seed:9}),this.root.add(this.plt.mesh);let o=this.cor,l=(u,m)=>{let x=(m.k+m.f)/o.sps;return x<6?1:Math.max(.1,1-(x-6)/2.2*.9)};this.corRbc=new ps({cl:o,count:e.corRbc,geometry:this.rbcGeo,material:t,kind:"rbc",oxyFn:l,branch:!0,seed:11}),this.corRbc.extraSpeed=u=>{let m=this.plaqueProfile(u),x=this.effectiveNarrowing(),g=Math.max(.12,1-x*m);return this.flowFactor()*Math.min(4,1/(g*g))},this.corRbc.radiusFn=(u,m)=>m*(1-this.effectiveNarrowing()*this.plaqueProfile(u)*.95),this.root.add(this.corRbc.mesh),this.specimens=new Pt,this.root.add(this.specimens);let c=new ji({color:8380628,transparent:!0,opacity:.55}),h=(u,m,x,g)=>{let p=new Pt;p.position.copy(this.positionFor(x));let v=new Ye(u,m);v.scale.setScalar(g),p.add(v);let S=new Ye(new ss(g*.95,.025,6,48),c);return p.add(S),p.userData.spin=v,p.userData.ring=S,this.specimens.add(p),p},f=new Et({color:7999512,roughness:.35,emissive:2097152});h(this.rbcGeo,f,{tube:"main",cp:2.35,ang:230,rad:.5},2.2),h(this.wbcGeo,r,{tube:"main",cp:38.6,ang:250,rad:.55},1.3),h(this.platGeo,a,{tube:"main",cp:39.3,ang:120,rad:.55},4.5).userData.ring.scale.setScalar(.18)}buildLights(){this.hemi=new as(16761008,2753544,.8),this.scene.add(this.hemi),this.headlamp=new ci(16773866,13,55,1.15),this.camera.add(this.headlamp),this.headlamp.position.set(.2,.3,0),this.camera.parent||this.scene.add(this.camera),[[8.5,10168874],[11.5,10168874],[31,12070960],[34.5,12070960]].forEach(([e,t])=>{let n=new ci(t,14,22,1.4);n.position.copy(this.main.sampleAt(this.main.sAtCp(e)).pos),this.root.add(n)})}positionFor(e,t=new C){var a;let n=e.tube==="cor"?this.cor:this.main,s=n.sAtCp(e.cp)+(e.ds||0),r=n.sampleAt(s);return n.pointAt(s,(e.ang||0)*Math.PI/180,((a=e.rad)!=null?a:0)*r.r,t)}stopPose(e){let t=e.tube==="cor"?this.cor:this.main,n=t.sAtCp(e.cp),s=t.sampleAt(n,t.makeSample()),r=s.pos.clone().addScaledVector(s.nor,(e.lift||0)*s.r),a;return e.lookCp!=null?a=t.sampleAt(t.sAtCp(e.lookCp)).pos.clone().sub(r).normalize():a=s.tan.clone(),{pos:r,look:a,s:n,tube:e.tube||"main"}}route(e,t){let n=[],s=(l,c)=>{c<l&&(c+=this.main.length);for(let h=l;h<=c;h+=1)n.push(this.main.sampleAt(h).pos.clone());n.push(this.main.sampleAt(c).pos.clone())},r=(l,c)=>{let h=c>=l?1:-1;for(let f=l;h>0?f<=c:f>=c;f+=h)n.push(this.cor.sampleAt(f).pos.clone());n.push(this.cor.sampleAt(c).pos.clone())},a=this.stopPose(e),o=this.stopPose(t);return a.tube==="main"&&o.tube==="main"?s(a.s,o.s):a.tube==="main"&&o.tube==="cor"?(s(a.s,this.junction.s),r(1.5,o.s)):a.tube==="cor"&&o.tube==="main"?(r(a.s,1.5),s(this.junction.s+.5,o.s)):r(a.s,o.s),n[0].copy(a.pos),n[n.length-1].copy(o.pos),n.filter((l,c)=>c===0||l.distanceTo(n[c-1])>.05)}locate(e,t){var r;let n=this.main.nearest(e,(r=t.mainK)!=null?r:-1,140);if(n.dist>n.allowed+4){let a=this.main.nearest(e,-1);Object.assign(n,a)}if(t.mainK=n.k,t.mainS=n.s,t.mainDist=n.dist,t.mainAllowed=n.allowed,t.mainCentre=(t.mainCentre||new C).copy(n.center),t.inMain=n.dist<=n.allowed,e.distanceTo(this.junction.centre)<14||t.tube==="cor"||t.corK==null){let a=this.cor.nearest(e,t.tube==="cor"?t.corK:-1,120);t.corK=a.k,t.corS=a.s,t.corDist=a.dist,t.corAllowed=a.allowed,t.corBeyond=a.beyond,t.corCentre=(t.corCentre||new C).copy(a.center),t.inCor=!a.beyond&&a.dist<=a.allowed}else t.inCor=!1;return t.inCor&&(!t.inMain||t.corS>2.2)?t.tube="cor":t.inMain&&(t.tube="main"),t}regionName(e){return e.tube==="cor"?this.cor.regionNames[this.cor.region[Math.round(Math.min(this.cor.M-1,e.corK))]]:this.main.regionNames[this.main.region[Math.round(e.mainK)%this.main.M]]}inLumen(e,t=-1){let n=this.main.nearest(e,t,300);if(n.dist<this.main.sampleAt(n.s).r*.92)return!0;if(e.distanceTo(this.junction.centre)<45){let s=this.cor.nearest(e,-1);if(!s.beyond&&s.dist<this.cor.sampleAt(s.s).r*.92)return!0}return!1}anchorPosition(e){var s,r;if(e.anchor==="ostium")return this.junction.ostium.clone().lerp(this.junction.centre,.18);let t=this.main.sAtCp(e.cp),n=this.main.sampleAt(t).pos.clone();if(e.anchor==="alveolus"&&((s=this.alveoli)!=null&&s.length)){let a=this.alveoli[0];return this.alveoli.forEach(o=>{o.c.distanceTo(n)<a.c.distanceTo(n)&&(a=o)}),a.c.clone().lerp(n,.25)}if(e.anchor==="fibre"&&((r=this.fibres)!=null&&r.length)){let a=null,o=1e9;return this.fibres.forEach(l=>{let c=Math.max(-11,Math.min(11,Gl.copy(n).sub(l.c).dot(l.dir))),h=l.c.clone().addScaledVector(l.dir,c),f=h.distanceTo(n);f<o&&(o=f,a=h)}),a.lerp(n,.35)}return n}valveList(){return this.valves.items.map(e=>({id:e.id,s:e.s,name:e.info.name}))}update(e,t,n,s,r){var g,p;Tt.update(e),fs.uA.value=Tt.A,fs.uV.value=Tt.V,fs.uP.value=Tt.P,fs.uAmp.value=Tt.amp,fs.uTime.value=t,this.valves.update(Tt,t);let a=(g=s.mainS)!=null?g:0;this.rbc.update(e,a,Tt,n),this.wbc.update(e,a,Tt,n,1.6),this.plt.update(e,a,Tt,n,.5);let o=s.tube==="cor"||n.distanceTo(this.junction.centre)<30;this.corRbc.mesh.visible=o,o&&this.corRbc.update(e,0,Tt,n);let l=r.showMolecules!==!1;this.lungExchange.update(e,t,n,l),this.tissueExchange.update(e,t,n,l),this.myoExchange.update(e,t,n,l);let c=window.innerHeight*(this.renderScale||1)/2/Math.tan(Ll.degToRad(this.camera.fov/2));[this.lungExchange,this.tissueExchange,this.myoExchange].forEach(v=>{v.mat.uniforms.uScale.value=c});let h=Tt.phase,f=h>.92||h<.05?1:.15;this.pacemaker.mat.emissiveIntensity+=(f*1.6-this.pacemaker.mat.emissiveIntensity)*Math.min(1,e*12),this.pacemaker.spr.material.opacity=.25+.6*Math.min(1,this.pacemaker.mat.emissiveIntensity/1.6),this.myoMesh&&this.myoMesh.scale.setScalar(1),this.specimens.children.forEach((v,S)=>{v.userData.spin.rotation.x=t*.4+S,v.userData.spin.rotation.y=t*.25,v.userData.ring.rotation.y=t*.6,v.userData.ring.rotation.x=Math.PI/2+Math.sin(t*.5)*.3});let d=this.regionName(s),u=Lx.setHex((p=zf[d])!=null?p:2492171);this.fogColor.lerp(u,Math.min(1,e*1.5)),this.scene.fog.color.copy(this.fogColor),this.scene.background.copy(this.fogColor);let x=d==="lung"||d==="syscap"||d==="myo"?.018:.03;this.scene.fog.density+=(x-this.scene.fog.density)*Math.min(1,e*2)}dispose(){this.scene.remove(this.root),this.hemi&&this.scene.remove(this.hemi),this.headlamp&&this.camera.remove(this.headlamp),this.root.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>t.dispose())}),this.disposables.forEach(e=>e.dispose&&e.dispose())}},Lx=new Ae;var Vf="bloodstreamExpedition.progress.v1",Gf="bloodstreamExpedition.settings.v1",Dx=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Nx={quality:"auto",reducedMotion:Dx,mouseLock:!0,sensitivity:1,invertY:!1,moveSpeed:4,flightSpeed:8,audio:!1,volume:.6,autoNarrate:!1,largeText:!1,dyslexia:!1,showMolecules:!0,flowAssist:!1,bpm:60};function $h(){return{version:1,name:"",created:new Date().toISOString(),visited:{},unlocked:{0:!0},hotspots:{},answers:{},observations:{},predictions:{},investigations:{},badges:{},lastStop:0,introSeen:!1}}var ql=class{constructor(){this.l={}}on(e,t){return(this.l[e]=this.l[e]||[]).push(t),()=>this.off(e,t)}off(e,t){this.l[e]=(this.l[e]||[]).filter(n=>n!==t)}emit(e,...t){(this.l[e]||[]).forEach(n=>{try{n(...t)}catch(s){console.error(s)}})}};function Wf(i,e){try{let t=localStorage.getItem(i);return t?{...e,...JSON.parse(t)}:e}catch{return e}}var qf=(()=>{try{return localStorage.setItem("__t","1"),localStorage.removeItem("__t"),!0}catch{return!1}})(),Xl=class extends ql{constructor(){super(),this.data=Wf(Gf,{...Nx})}get(e){return this.data[e]}set(e,t){this.data[e]=t;try{localStorage.setItem(Gf,JSON.stringify(this.data))}catch{}this.emit("change",e,t)}},$l=class extends ql{constructor(){super(),this.data=Wf(Vf,$h());let e=$h();for(let t of Object.keys(e))this.data[t]==null&&(this.data[t]=e[t]);this._t=null}save(){clearTimeout(this._t),this._t=setTimeout(()=>{try{localStorage.setItem(Vf,JSON.stringify(this.data))}catch{}},250)}change(e){this.save(),this.emit("change",e)}reset(){this.data=$h(),this.data.introSeen=!0,this.change("reset")}visit(e){this.data.visited[e]||(this.data.visited[e]=Date.now(),this.data.unlocked[e]=!0,this.change("visit"))}unlock(e){this.data.unlocked[e]||(this.data.unlocked[e]=!0,this.change("unlock"))}discover(e){return this.data.hotspots[e]?!1:(this.data.hotspots[e]=Date.now(),this.change("hotspot"),!0)}answer(e){return this.data.answers[e]}setAnswer(e,t){this.data.answers[e]={...this.data.answers[e]||{},...t},this.change("answer")}setText(e,t,n){this.data[e][t]=n,this.save()}inv(e){return this.data.investigations[e]||(this.data.investigations[e]={})}setInv(e,t){this.data.investigations[e]={...this.inv(e),...t},this.change("investigation")}};var Yl=class{constructor(e){this.settings=e,this.ctx=null,this.enabled=!1,this.speechOK=typeof window!="undefined"&&"speechSynthesis"in window}ensure(){if(this.ctx)return!0;let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;try{this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.settings.get("volume"),this.master.connect(this.ctx.destination);let t=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=n.getChannelData(0),r=0;for(let o=0;o<t;o++)r=(r+.02*(Math.random()*2-1))/1.02,s[o]=r*3.5;this.noiseBuf=n;let a=this.ctx.createBufferSource();return a.buffer=n,a.loop=!0,this.ambFilter=this.ctx.createBiquadFilter(),this.ambFilter.type="lowpass",this.ambFilter.frequency.value=400,this.ambGain=this.ctx.createGain(),this.ambGain.gain.value=0,a.connect(this.ambFilter).connect(this.ambGain).connect(this.master),a.start(),!0}catch{return this.ctx=null,!1}}setEnabled(e){if(this.enabled=e,e){if(!this.ensure())return!1;this.ctx.resume()}else this.ctx&&this.ctx.suspend();return e||this.stopSpeech(),!0}setVolume(e){this.master&&(this.master.gain.value=e)}beat(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e==="lub"?58:74,t),n.frequency.exponentialRampToValueAtTime(34,t+.16),s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(e==="lub"?.9:.6,t+.015),s.gain.exponentialRampToValueAtTime(1e-4,t+.22),n.connect(s).connect(this.master),n.start(t),n.stop(t+.25)}update(e,t){if(!this.enabled||!this.ctx)return;let n=["pa","aorta","coronary"].includes(e),s=["lung","syscap","myo"].includes(e),r=s?.05:n?.12+.28*t.P:.1;this.ambGain.gain.setTargetAtTime(r,this.ctx.currentTime,.05),this.ambFilter.frequency.setTargetAtTime(s?900:n?300+500*t.P:260,this.ctx.currentTime,.08)}speak(e,t){if(!this.speechOK)return!1;this.stopSpeech();let n=new SpeechSynthesisUtterance(e),s=speechSynthesis.getVoices(),r=s.find(a=>/en-GB/i.test(a.lang))||s.find(a=>/^en/i.test(a.lang));return r&&(n.voice=r),n.lang="en-GB",n.rate=.95,n.onend=()=>t&&t(),n.onerror=()=>t&&t(),speechSynthesis.speak(n),!0}stopSpeech(){this.speechOK&&speechSynthesis.cancel()}};function b(i,e={},...t){let n=document.createElement(i);for(let[s,r]of Object.entries(e||{}))r==null||r===!1||(s==="class"?n.className=r:s==="html"?n.innerHTML=r:s.startsWith("on")&&typeof r=="function"?n.addEventListener(s.slice(2).toLowerCase(),r):s==="style"&&typeof r=="object"?Object.assign(n.style,r):r===!0?n.setAttribute(s,""):n.setAttribute(s,r));for(let s of t.flat(1/0))s==null||s===!1||n.append(s instanceof Node?s:document.createTextNode(String(s)));return n}var Ft=i=>String(i!=null?i:"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Fi=[];function Yh(){return Fi.length>0}function yn({title:i,content:e,wide:t=!1,className:n="",onClose:s,labelledIcon:r=""}){let a=document.getElementById("modal-root"),o=document.activeElement,l="m"+Math.random().toString(36).slice(2,8),c=b("div",{class:"modal-body"}),h=()=>{let g=Fi.indexOf(x);g>=0&&Fi.splice(g,1),m.remove(),document.removeEventListener("keydown",f,!0),s&&s(),o&&o.focus&&o.focus()},f=g=>{if(g.key==="Escape"&&Fi[Fi.length-1]===x&&(g.stopPropagation(),h()),g.key==="Tab"&&Fi[Fi.length-1]===x){let p=[...u.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(v=>!v.disabled&&v.offsetParent!==null);if(!p.length)return;g.shiftKey&&document.activeElement===p[0]?(g.preventDefault(),p[p.length-1].focus()):!g.shiftKey&&document.activeElement===p[p.length-1]&&(g.preventDefault(),p[0].focus())}},d=b("button",{class:"icon-btn close","aria-label":"Close",onclick:h},"\u2715"),u=b("div",{class:`modal ${t?"wide":""} ${n}`,role:"dialog","aria-modal":"true","aria-labelledby":l},b("div",{class:"modal-head"},b("h2",{id:l},r,i),d),c),m=b("div",{class:"modal-wrap",onmousedown:g=>{g.target===m&&h()}},u);e&&c.append(e),a.append(m),document.addEventListener("keydown",f,!0);let x={el:u,body:c,close:h};return Fi.push(x),setTimeout(()=>d.focus(),30),document.pointerLockElement&&document.exitPointerLock(),x}function Lt(i,e="info",t=4200){let n=document.getElementById("toasts"),s=b("div",{class:`toast ${e}`,role:e==="warn"?"alert":"status"},i);for(n.append(s),setTimeout(()=>s.classList.add("out"),t),setTimeout(()=>s.remove(),t+500);n.children.length>4;)n.firstChild.remove()}var bt=[{id:"vc",checkpoint:"c1",name:"Vena cava",tube:"main",cp:2,lookCp:3.4,zone:[0,7]},{id:"ra",checkpoint:"c2",name:"Right atrium",tube:"main",cp:7.75,lookCp:10,zone:[7,10]},{id:"rv",checkpoint:"c3",name:"Right ventricle",tube:"main",cp:11.2,lookCp:14,zone:[10,14]},{id:"pa",checkpoint:"c4",name:"Pulmonary artery",tube:"main",cp:15,lookCp:16.6,zone:[14,19]},{id:"lung",checkpoint:"c5",name:"Pulmonary capillaries & alveoli",tube:"main",cp:21,lookCp:21.8,zone:[19,25]},{id:"pv",checkpoint:"c6",name:"Pulmonary vein",tube:"main",cp:27,lookCp:28.2,zone:[25,30]},{id:"la",checkpoint:"c6",name:"Left atrium",tube:"main",cp:30.6,lookCp:33,zone:[30,33]},{id:"lv",checkpoint:"c7",name:"Left ventricle",tube:"main",cp:34,lookCp:37,zone:[33,37]},{id:"aorta",checkpoint:"c8",name:"Aorta",tube:"main",cp:38.25,lookCp:39.2,zone:[37,44]},{id:"coronary",checkpoint:"c8",name:"Coronary artery",tube:"cor",cp:2.35,lookCp:3.3,zone:[0,9]},{id:"syscap",checkpoint:"c9",name:"Body capillaries & tissues",tube:"main",cp:46,lookCp:46.8,zone:[44,50]}],en=[{id:"c1",n:1,title:"Vena cava",stops:["vc"],circuit:"Systemic (returning)",brief:"You have been injected into a vein in the leg and swept towards the heart. Blood here has given up much of its oxygen to body cells.",focus:"Veins, valves and the components of blood."},{id:"c2",n:2,title:"Right atrium",stops:["ra"],circuit:"Heart \u2013 right side",brief:"The first chamber of the heart. Watch the thin atrial walls squeeze and look for the cells that set the pace of every heartbeat.",focus:"Atria, the pacemaker and atrioventricular valves."},{id:"c3",n:3,title:"Right ventricle",stops:["rv"],circuit:"Heart \u2013 right side",brief:"A powerful pumping chamber. Notice the muscular ridges and the cords holding the valve flaps.",focus:"Ventricles, valves and the start of the pulmonary circuit."},{id:"c4",n:4,title:"Pulmonary artery",stops:["pa"],circuit:"Pulmonary",brief:"Blood surges with each beat on its way to the lungs. This artery carries deoxygenated blood \u2013 a key exam fact.",focus:"Arteries and the double circulatory system."},{id:"c5",n:5,title:"Lungs: capillaries & alveoli",stops:["lung"],circuit:"Pulmonary",brief:"You are squeezed into a capillary so narrow that red blood cells pass in single file. Air sacs press against the vessel wall.",focus:"Gas exchange, diffusion and adaptations of the alveoli."},{id:"c6",n:6,title:"Pulmonary vein & left atrium",stops:["pv","la"],circuit:"Pulmonary (returning) \u2192 heart",brief:"Bright red, oxygenated blood flows back to the heart. A vein that carries oxygenated blood? Investigate why.",focus:"Defining arteries and veins correctly."},{id:"c7",n:7,title:"Left ventricle",stops:["lv"],circuit:"Heart \u2013 left side",brief:"The most muscular chamber of the heart. Feel the force as it contracts.",focus:"Wall thickness, the septum and semilunar valves.",investigation:"A"},{id:"c8",n:8,title:"Aorta & coronary artery",stops:["aorta","coronary"],circuit:"Systemic",brief:"The largest artery. Just above the aortic valve, a side branch supplies the heart muscle itself \u2013 and here it is diseased.",focus:"Arteries, coronary circulation and coronary heart disease.",investigation:"C"},{id:"c9",n:9,title:"Body capillaries & tissues",stops:["syscap"],circuit:"Systemic",brief:"Deep in a muscle. Oxygen and glucose leave the blood; carbon dioxide enters. Then the journey begins again.",focus:"Capillaries, diffusion and comparing blood vessels.",investigation:"B"}];var Zl=i=>en.find(e=>e.stops.includes(i));var ht=(i,e,t="AO1")=>({type:"mcq",prompt:i,options:e,ao:t}),Sa=(i,e,t="AO1")=>({type:"short",prompt:i,points:e,ao:t}),Z=(i,e,t)=>({t:i,ok:!!e,fb:t}),zt=[{id:"h_vein_valve",stop:"vc",tube:"main",cp:2.85,ang:15,rad:.25,title:"Valve in a vein",text:"Pocket-shaped flaps project into the vein. When blood starts to slip backwards, the pockets fill and the flaps press together, closing the vein.",sf:"Blood in veins is at low pressure, so valves are needed to stop it flowing backwards and keep it moving towards the heart.",vocab:["valve","vein","backflow"],misconception:"Valves do not pump blood. Muscles (the heart, or skeletal muscles squeezing veins) move blood; valves only stop it going the wrong way.",q:ht("Why do veins need valves but most arteries do not?",[Z("Blood in veins is at low pressure and could flow backwards",!0,"Correct. Pressure in veins is low, so without valves blood could pool or flow backwards."),Z("Veins carry deoxygenated blood",!1,"Oxygen content is not the reason \u2013 the pulmonary vein carries oxygenated blood. Think about pressure."),Z("Valves pump blood up the leg",!1,"Valves do not pump. They only prevent backflow."),Z("Veins have thicker walls than arteries",!1,"Veins have thinner walls than arteries. Think about blood pressure.")])},{id:"h_vein_wall",stop:"vc",tube:"main",cp:1.8,ang:300,rad:.8,title:"Vein wall and wide lumen",text:"Compare this with an artery later: the wall here is relatively thin, with little muscle or elastic tissue, and the space inside (lumen) is wide.",sf:"Blood returns at low pressure, so a thick wall is not needed. A wide lumen lets blood flow back easily with little resistance.",vocab:["vein","lumen"],misconception:"A vein is defined as a vessel carrying blood TOWARDS the heart \u2013 not as a vessel carrying deoxygenated blood.",q:ht("Which definition of a vein is correct?",[Z("A vessel that carries blood towards the heart",!0,"Yes \u2013 direction relative to the heart defines arteries and veins."),Z("A vessel that carries deoxygenated blood",!1,"The pulmonary vein carries oxygenated blood, so this cannot be the definition."),Z("A vessel with a pulse",!1,"Arteries have a pulse, because of the pressure surges from the heart."),Z("A vessel that carries blood away from the heart",!1,"That describes an artery.")])},{id:"h_rbc",stop:"vc",tube:"main",cp:2.35,ang:230,rad:.5,title:"Red blood cell (specimen)",text:"A biconcave disc \u2013 thin in the centre, thicker at the rim. It contains the red pigment haemoglobin and has no nucleus. (This specimen is enlarged; real red blood cells are about 7\u20138 \xB5m across.)",sf:"The biconcave shape gives a large surface area for oxygen to diffuse in and out. No nucleus means more room for haemoglobin to carry oxygen.",vocab:["red blood cell","haemoglobin","biconcave","oxyhaemoglobin"],misconception:"Deoxygenated blood is not blue. It is dark red. Diagrams use blue only as a colour code.",q:Sa("Give two ways a red blood cell is adapted to carry oxygen. (2 marks)",["Biconcave shape gives a large surface area (for diffusion of oxygen)","No nucleus, so more room for haemoglobin","Contains haemoglobin, which binds to oxygen","Small and flexible so it can squeeze through capillaries"])},{id:"h_plasma",stop:"vc",tube:"main",cp:2.55,ang:120,rad:.45,title:"Plasma",text:"The pale yellow liquid part of blood (about 55% of blood volume). The cells you see are suspended in it. Here it looks red because it is packed with red blood cells.",sf:"Plasma transports dissolved substances: carbon dioxide from organs to the lungs, soluble products of digestion (such as glucose) from the small intestine, urea from the liver to the kidneys, hormones and proteins.",vocab:["plasma","urea","hormone"],misconception:"Most carbon dioxide is carried dissolved in plasma, not by haemoglobin \u2013 haemoglobin mainly carries oxygen.",q:ht("Blood is described as a tissue. Why?",[Z("It is made of different cells and fluid working together to perform a function",!0,"Good. A tissue is a group of cells with a similar structure and function \u2013 blood is an unusual, liquid tissue."),Z("It is found inside organs",!1,"Being inside organs does not make something a tissue."),Z("It is only made of red blood cells",!1,"Blood also contains plasma, white blood cells and platelets."),Z("It contains oxygen",!1,"Containing oxygen does not define a tissue.")])},{id:"h_vena_cava",stop:"vc",tube:"main",cp:4.4,ang:0,rad:.4,title:"Vena cava",text:"The largest vein in the body. It collects deoxygenated blood from the body and empties it into the right atrium.",sf:"Its wide lumen carries a large volume of blood back to the heart at low pressure.",vocab:["vena cava","deoxygenated","right atrium"],q:ht("Which chamber does the vena cava empty into?",[Z("Right atrium",!0,"Correct \u2013 deoxygenated blood from the body enters the right atrium."),Z("Left atrium",!1,"The left atrium receives oxygenated blood from the pulmonary vein."),Z("Right ventricle",!1,"Blood reaches the right ventricle after passing through the right atrium."),Z("Left ventricle",!1,"The left ventricle pumps blood out into the aorta.")])},{id:"h_ra",stop:"ra",tube:"main",cp:8.4,ang:300,rad:.75,title:"Right atrium",text:"An upper chamber with a relatively thin muscular wall. It receives deoxygenated blood from the vena cava and contracts to push it into the right ventricle.",sf:"Atria only pump blood a short distance into the ventricles below, so they need less muscle than the ventricles.",vocab:["atrium","deoxygenated"],misconception:"In diagrams the heart is drawn as if you are facing the person, so the RIGHT side of the heart appears on the LEFT of the page.",q:ht("Why are the walls of the atria thinner than the walls of the ventricles?",[Z("Atria only pump blood a short distance, into the ventricles",!0,"Correct \u2013 less force is needed."),Z("Atria do not contain muscle",!1,"Atria are muscular \u2013 they contract \u2013 but have less muscle."),Z("Atria carry oxygenated blood",!1,"The right atrium carries deoxygenated blood. Wall thickness relates to pumping distance and pressure."),Z("Atria contain valves",!1,"Valve position is not the reason for wall thickness.")],"AO2")},{id:"h_pacemaker",stop:"ra",tube:"main",cp:7.6,ang:25,rad:.72,title:"The natural pacemaker",text:"A group of cells in the wall of the right atrium controls the natural resting heart rate. (The glow is illustrative \u2013 it represents the electrical impulse, not real light.)",sf:"These cells send out regular impulses that make the heart muscle contract. If they do not work properly, an artificial pacemaker \u2013 an electrical device \u2013 can correct irregularities in heart rate.",vocab:["pacemaker","heart rate"],misconception:'"Pacemaker" does not only mean an implanted device \u2013 everyone has a natural pacemaker made of cells.',q:ht("Where are the cells that control the natural resting heart rate?",[Z("In the right atrium",!0,"Correct \u2013 this is stated in the AQA specification."),Z("In the brain",!1,"The brain can change heart rate, but the pacemaker cells that set the resting rate are in the heart."),Z("In the left ventricle",!1,"Not quite \u2013 they are in an atrium."),Z("In the aorta",!1,"They are in the heart wall.")])},{id:"h_tricuspid",stop:"ra",tube:"main",cp:9.85,ang:0,rad:.2,title:"Tricuspid valve",ext:!0,text:"The valve between the right atrium and right ventricle has three flaps. Watch it: open while the atrium fills the ventricle, then snapping shut when the ventricle contracts.",sf:'It prevents blood flowing back into the atrium when the ventricle contracts. Its closing makes the first heart sound ("lub").',vocab:["valve","atrioventricular valve","backflow"],misconception:'At GCSE you can simply call it a valve; the name "tricuspid" is extra detail.',q:ht("When does this valve close?",[Z("When the right ventricle contracts",!0,"Correct \u2013 pressure in the ventricle rises and pushes the flaps shut, preventing backflow."),Z("When the right atrium contracts",!1,"When the atrium contracts the valve is open, letting blood into the ventricle."),Z("When blood enters the vena cava",!1,"Think about which chamber is squeezing blood towards the valve from below."),Z("It never closes",!1,"Watch the flaps \u2013 they close every heartbeat.")],"AO2")},{id:"h_rv",stop:"rv",tube:"main",cp:11.6,ang:90,rad:.8,title:"Right ventricle",text:"This chamber pumps deoxygenated blood to the lungs through the pulmonary artery. Ridges of muscle line the inside wall.",sf:"Its wall is muscular but thinner than the left ventricle because the lungs are close to the heart and lower pressure avoids damaging the delicate lung capillaries.",vocab:["ventricle","pulmonary artery"],q:ht("Where does the right ventricle pump blood to?",[Z("The lungs",!0,"Correct \u2013 via the pulmonary artery."),Z("The rest of the body",!1,"That is the left ventricle's job."),Z("The left ventricle",!1,"The two sides of the heart are separated by the septum."),Z("The heart muscle",!1,"Heart muscle is supplied by the coronary arteries.")])},{id:"h_chordae",stop:"rv",tube:"main",cp:10.6,ang:200,rad:.55,title:"Tendinous cords",ext:!0,text:"The thin strings attached to the valve flaps are tendinous cords. They anchor the flaps to small muscles in the ventricle wall.",sf:"They stop the valve flaps turning inside out when the ventricle contracts at high pressure.",vocab:["valve"],misconception:"These cords do not pull the valve open \u2013 the valve opens and closes because of pressure differences either side of it.",q:ht("What makes a heart valve close?",[Z("Blood pressure pushing the flaps together",!0,"Correct \u2013 a pressure difference pushes the flaps shut."),Z("Nerves telling the valve to close",!1,"Valves are passive flaps; they respond to pressure."),Z("The tendinous cords pulling them",!1,"The cords stop the flaps inverting; they do not close the valve."),Z("The pacemaker",!1,"The pacemaker controls contraction rate, not valves directly.")],"AO2")},{id:"h_pulm_valve",stop:"rv",tube:"main",cp:13.9,ang:0,rad:.22,title:"Pulmonary valve",ext:!0,text:"Three pocket-shaped (semilunar) flaps at the exit to the pulmonary artery. They open when the ventricle contracts and close as it relaxes.",sf:'Prevents blood flowing back from the pulmonary artery into the right ventricle. Semilunar valves closing make the second heart sound ("dub").',vocab:["valve","semilunar valve"],q:Sa("Explain why the heart needs valves. (2 marks)",["Valves prevent the backflow of blood","so blood flows in one direction through the heart / is pumped efficiently"])},{id:"h_pa",stop:"pa",tube:"main",cp:16,ang:0,rad:.45,title:"Pulmonary artery",text:"Carries blood from the right ventricle to the lungs. It is an artery because it carries blood AWAY from the heart \u2013 even though the blood is deoxygenated.",sf:"Like all arteries it has thick, muscular, elastic walls to withstand the pressure surges from the ventricle.",vocab:["pulmonary artery","artery","deoxygenated"],misconception:"Not all arteries carry oxygenated blood. The pulmonary artery carries deoxygenated blood.",q:ht("Which statement explains why the pulmonary artery is classed as an artery?",[Z("It carries blood away from the heart",!0,"Correct \u2013 direction relative to the heart is what matters."),Z("It carries oxygenated blood",!1,"It carries deoxygenated blood \u2013 this is a classic trap."),Z("It carries blood to the heart",!1,"That would make it a vein."),Z("It has valves along its length",!1,"Valves along the length are a feature of veins.")],"AO2")},{id:"h_artery_wall",stop:"pa",tube:"main",cp:15.6,ang:250,rad:.8,title:"Artery wall",text:"Feel the wall bulge with every heartbeat. Arteries have thick walls containing muscle and elastic fibres, and a relatively narrow lumen.",sf:"Thick walls withstand high pressure. Elastic fibres stretch as blood surges in, then recoil, keeping blood flowing smoothly between beats. This surge is the pulse you can feel.",vocab:["artery","elastic fibres","lumen","pulse"],q:Sa("Explain how the structure of an artery is related to its function. (3 marks)",["Thick walls / thick layer of muscle","to withstand / cope with high pressure (from the ventricles)","Elastic fibres stretch and recoil to even out / maintain the flow (pressure) of blood"],"AO2")},{id:"h_double_circ",stop:"pa",tube:"main",cp:17,ang:120,rad:.5,title:"A double circulatory system",text:"Blood passes through the heart twice for every complete circuit of the body: heart \u2192 lungs \u2192 heart (pulmonary circuit), then heart \u2192 body \u2192 heart (systemic circuit). You are now in the pulmonary circuit.",sf:"Blood returning from the lungs is pumped again, at high pressure, so oxygen reaches body tissues quickly. Oxygenated and deoxygenated blood are kept separate.",vocab:["double circulatory system","pulmonary circulation","systemic circulation"],q:ht("Why is a double circulatory system an advantage to humans?",[Z("Blood is re-pumped after the lungs, so it reaches the body at high pressure",!0,"Correct \u2013 after the lungs blood pressure is low, so it is pumped again by the left ventricle."),Z("Blood passes through the lungs twice",!1,"Blood passes through the HEART twice per circuit, not the lungs."),Z("It means the heart only needs two chambers",!1,"The human heart has four chambers."),Z("It mixes oxygenated and deoxygenated blood",!1,"It keeps them separate.")],"AO2")},{id:"h_alveolus",stop:"lung",anchor:"alveolus",cp:21.4,los:!1,title:"Alveolus (air sac)",text:"Each translucent sac is an alveolus \u2013 millions of them make up the lungs. Its wall is one cell thick and covered in capillaries. (Shown enlarged and simplified.)",sf:"Alveoli are adapted for gas exchange: a very large surface area, thin walls for a short diffusion distance, a moist lining, and a rich blood supply that keeps the concentration gradient steep.",vocab:["alveolus","surface area","diffusion","gas exchange"],q:Sa("Describe three ways the alveoli are adapted for efficient gas exchange. (3 marks)",["Large surface area (many alveoli)","Thin walls / one cell thick / short diffusion distance","Good blood supply / many capillaries (maintains concentration gradient)","Moist lining (gases dissolve)"])},{id:"h_lung_cap",stop:"lung",tube:"main",cp:21.6,ang:0,rad:.35,title:"Pulmonary capillary",text:"You are now inside a capillary. Its wall is just one cell thick and the lumen is so narrow that red blood cells pass in single file.",sf:"One-cell-thick walls give a short diffusion distance. Red cells pressed against the wall are very close to the air in the alveoli. Blood flows slowly here, allowing more time for exchange.",vocab:["capillary","diffusion"],misconception:"Gas exchange does not happen through artery or vein walls \u2013 they are too thick. It happens across capillary walls.",q:ht("Which feature of a capillary most helps diffusion?",[Z("Walls one cell thick",!0,"Correct \u2013 a short diffusion distance."),Z("Thick elastic walls",!1,"That describes arteries \u2013 thick walls would slow diffusion."),Z("Valves",!1,"Capillaries do not have valves."),Z("A wide lumen",!1,"Capillaries have a very narrow lumen.")])},{id:"h_gas_exchange",stop:"lung",tube:"main",cp:22.2,ang:180,rad:.35,title:"Diffusion of oxygen and carbon dioxide",text:"Blue-white dots: oxygen moving from alveolus air into the blood. Amber dots: carbon dioxide moving from blood into the alveolus. These dots are ILLUSTRATIVE \u2013 real molecules are far too small to see.",sf:"Each gas diffuses from a higher to a lower concentration. Breathing (ventilation) and blood flow keep the concentration gradients steep.",vocab:["diffusion","concentration gradient","gas exchange"],misconception:"Oxygen is not pumped or actively transported into the blood. Diffusion is passive \u2013 no energy from respiration is needed.",q:ht("Why does oxygen move from the alveoli into the blood?",[Z("The concentration of oxygen is higher in the alveoli than in the blood",!0,"Correct \u2013 net movement down a concentration gradient."),Z("The heart pumps oxygen into the blood",!1,"The heart pumps blood, not oxygen across membranes."),Z("Red blood cells actively absorb it using energy",!1,"This is diffusion, a passive process."),Z("Carbon dioxide pushes it in",!1,"Each gas moves down its own concentration gradient.")],"AO2")},{id:"h_haemoglobin",stop:"lung",tube:"main",cp:21.15,ang:270,rad:.35,title:"Haemoglobin picks up oxygen",text:"Watch the cells change from dark red to bright red as they move through this capillary. Haemoglobin binds oxygen to form oxyhaemoglobin.",sf:"In the tissues, where oxygen concentration is low, oxyhaemoglobin releases its oxygen.",vocab:["haemoglobin","oxyhaemoglobin","oxygenated"],misconception:"Blood never turns blue. Oxygenated blood is bright red; deoxygenated blood is dark red.",q:ht("What happens to haemoglobin in the lungs?",[Z("It combines with oxygen to form oxyhaemoglobin",!0,"Correct."),Z("It releases oxygen",!1,"That happens in respiring tissues."),Z("It combines with glucose",!1,"Glucose is carried dissolved in plasma."),Z("It is made into new red blood cells",!1,"Red blood cells are made in bone marrow.")])},{id:"h_pv",stop:"pv",tube:"main",cp:27.8,ang:0,rad:.45,title:"Pulmonary vein",text:"Carries oxygenated blood from the lungs back to the left atrium. It is a vein because it carries blood TOWARDS the heart.",sf:"Like other veins it has a relatively thin wall and wide lumen; the blood is at low pressure after passing through the lung capillaries.",vocab:["pulmonary vein","vein","oxygenated"],misconception:"The pulmonary vein is the only vein in the adult body that carries oxygenated blood \u2013 proof that veins are defined by direction, not oxygen.",q:ht('A student says: "Veins carry deoxygenated blood." Which vessel shows this is wrong?',[Z("Pulmonary vein",!0,"Correct \u2013 it carries oxygenated blood to the heart."),Z("Vena cava",!1,"The vena cava does carry deoxygenated blood."),Z("Pulmonary artery",!1,"This is an artery \u2013 it shows that arteries can carry deoxygenated blood."),Z("Aorta",!1,"The aorta is an artery carrying oxygenated blood.")],"AO2")},{id:"h_oxy_blood",stop:"pv",tube:"main",cp:27.4,ang:220,rad:.55,title:"Oxygenated blood",text:"The red blood cells here are brighter red because their haemoglobin is carrying oxygen as oxyhaemoglobin.",sf:"Blood leaving the lungs has a high concentration of oxygen and a lower concentration of carbon dioxide.",vocab:["oxygenated","oxyhaemoglobin"],misconception:"On the minimap, blue is used to show deoxygenated blood. This is only a colour code \u2013 real blood is always red.",q:ht("Compared with blood in the pulmonary artery, blood in the pulmonary vein has\u2026",[Z("more oxygen and less carbon dioxide",!0,"Correct \u2013 gas exchange has happened in the lungs."),Z("less oxygen and more carbon dioxide",!1,"That is the reverse."),Z("more oxygen and more carbon dioxide",!1,"Carbon dioxide diffused out into the alveoli."),Z("the same amount of both gases",!1,"Gas exchange in the lungs changes both.")],"AO2")},{id:"h_la",stop:"la",tube:"main",cp:31.3,ang:60,rad:.75,title:"Left atrium",text:"Receives oxygenated blood from the pulmonary vein and contracts to push it into the left ventricle.",sf:"Like the right atrium, it has a relatively thin muscular wall because it only pumps blood a short distance.",vocab:["atrium","oxygenated"],q:ht("Which blood vessel brings blood into the left atrium?",[Z("Pulmonary vein",!0,"Correct."),Z("Vena cava",!1,"The vena cava enters the right atrium."),Z("Aorta",!1,"The aorta leaves the left ventricle."),Z("Pulmonary artery",!1,"The pulmonary artery leaves the right ventricle.")])},{id:"h_bicuspid",stop:"la",tube:"main",cp:32.85,ang:0,rad:.2,title:"Bicuspid (mitral) valve",ext:!0,text:"The valve between the left atrium and left ventricle has two flaps. Like the tricuspid valve, it is held by tendinous cords.",sf:"Prevents backflow into the left atrium when the powerful left ventricle contracts.",vocab:["valve","atrioventricular valve"],q:ht("A faulty valve does not close fully. Suggest the effect.",[Z("Some blood leaks backwards, so the heart pumps less efficiently",!0,"Correct \u2013 leaky valves reduce the volume of blood pumped forward. Faulty valves can be replaced with biological or mechanical valves."),Z("The heart stops beating",!1,"The heart keeps beating, but less efficiently."),Z("Blood becomes deoxygenated",!1,"Oxygenation happens in the lungs."),Z("There is no effect",!1,"Backflow reduces how much blood is pumped forward.")],"AO2")},{id:"h_lv",stop:"lv",tube:"main",cp:34.6,ang:90,rad:.8,title:"Left ventricle",text:"The most muscular chamber. It pumps oxygenated blood into the aorta and around the whole body.",sf:"It has the thickest wall to contract with enough force to produce high pressure, pushing blood all around the body.",vocab:["ventricle","aorta"],q:ht("Which chamber of the heart has the thickest muscular wall?",[Z("Left ventricle",!0,"Correct."),Z("Right ventricle",!1,"The right ventricle only pumps to the lungs."),Z("Left atrium",!1,"Atria have thin walls."),Z("Right atrium",!1,"Atria have thin walls.")])},{id:"h_lv_wall",stop:"lv",tube:"main",cp:35.6,ang:180,rad:.75,title:"Measuring wall thickness",text:"You cannot see wall thickness from inside a chamber. Open Investigation A to compare the walls of the two ventricles in cross-section.",sf:"Thicker wall = more muscle = more force when it contracts = higher blood pressure.",vocab:["ventricle"],action:{label:"Open Investigation A",investigation:"A"},q:ht("Thicker heart muscle can contract with\u2026",[Z("more force, producing higher pressure",!0,"Correct."),Z("less force, producing lower pressure",!1,"More muscle produces more force."),Z("more oxygen",!1,"Wall thickness relates to force and pressure."),Z("a slower heart rate",!1,"Heart rate is set by the pacemaker.")])},{id:"h_septum",stop:"lv",tube:"main",cp:35,ang:270,rad:.8,title:"Septum",ext:!0,text:"The muscular wall between the left and right sides of the heart. On the other side of this wall is the right ventricle.",sf:"It keeps oxygenated and deoxygenated blood apart, so blood pumped to the body has as much oxygen as possible.",vocab:["septum"],q:ht("A baby is born with a hole in the septum. Suggest why the baby may be short of energy.",[Z("Oxygenated and deoxygenated blood mix, so less oxygen reaches cells for respiration",!0,"Correct \u2013 less aerobic respiration releases less energy."),Z("The baby's blood cannot clot",!1,"Clotting depends on platelets."),Z("No blood reaches the lungs",!1,"Blood still reaches the lungs."),Z("The valves cannot open",!1,"The septum and valves are different structures.")],"AO3")},{id:"h_aortic_valve",stop:"lv",tube:"main",cp:36.9,ang:0,rad:.22,title:"Aortic valve",ext:!0,text:"Three semilunar flaps at the entrance to the aorta. Watch them burst open as the left ventricle contracts.",sf:"Prevents backflow from the aorta into the left ventricle when the ventricle relaxes.",vocab:["valve","semilunar valve"],q:ht("While the left ventricle contracts, the aortic valve is ___ and the bicuspid valve is ___.",[Z("open; closed",!0,"Correct \u2013 blood is forced into the aorta and prevented from going back into the atrium."),Z("closed; open",!1,"Reverse it: the exit valve opens, the entry valve closes."),Z("open; open",!1,"Then blood would flow back into the atrium."),Z("closed; closed",!1,"Then blood could not leave the ventricle.")],"AO2")},{id:"h_aorta",stop:"aorta",tube:"main",cp:39.2,ang:20,rad:.4,title:"Aorta",text:"The largest artery. It carries oxygenated blood from the left ventricle to the rest of the body. It arches over the heart before running down through the body.",sf:"It has very thick, elastic walls to withstand the highest blood pressure in the circulation.",vocab:["aorta","artery","oxygenated"],q:ht("Put these in order of blood pressure, highest first:",[Z("aorta \u2192 capillaries \u2192 vena cava",!0,"Correct \u2013 pressure falls as blood moves further from the left ventricle."),Z("vena cava \u2192 capillaries \u2192 aorta",!1,"That is lowest first."),Z("capillaries \u2192 aorta \u2192 vena cava",!1,"Capillary pressure is lower than in the aorta."),Z("aorta \u2192 vena cava \u2192 capillaries",!1,"The vena cava has the lowest pressure.")],"AO2")},{id:"h_elastic",stop:"aorta",tube:"main",cp:38.9,ang:190,rad:.8,title:"Elastic recoil",text:"Each beat stretches the aorta wall outwards; between beats it springs back. You can see and hear the surge.",sf:"The recoil pushes blood onwards between heartbeats, smoothing the flow and maintaining pressure.",vocab:["elastic fibres","pulse"],q:ht("Why does an artery have a pulse but a vein does not?",[Z("Pressure surges from each heartbeat stretch artery walls; by the time blood reaches veins the pressure is low and steady",!0,"Correct."),Z("Veins have valves",!1,"Valves stop backflow; they do not stop a pulse."),Z("Arteries contain oxygenated blood",!1,"The pulmonary artery has a pulse but contains deoxygenated blood."),Z("Veins are further from the skin",!1,"Many veins are close to the skin.")],"AO2")},{id:"h_coronary_opening",stop:"aorta",anchor:"ostium",title:"Opening of a coronary artery",text:"Just above the aortic valve, a coronary artery branches off. Coronary arteries supply the heart muscle itself with oxygenated blood.",sf:"The heart is a muscle that respires continuously, so it needs its own constant supply of oxygen and glucose.",vocab:["coronary artery"],misconception:"Only a small fraction of blood leaving the heart enters the coronary arteries. It is a branch of the systemic circulation \u2013 not a stop on every red blood cell's journey.",action:{label:"Visit the coronary artery",stop:"coronary"},q:ht("Why can't heart muscle simply use oxygen from the blood inside its chambers?",[Z("The wall is too thick for oxygen to diffuse through quickly enough",!0,"Correct \u2013 diffusion is only fast over short distances, so the muscle needs its own capillaries."),Z("Blood in the chambers has no oxygen",!1,"Blood in the left chambers is oxygenated."),Z("Heart muscle does not need oxygen",!1,"Heart muscle respires aerobically all the time."),Z("The valves block it",!1,"Valves are not the reason.")],"AO3")},{id:"h_wbc",stop:"aorta",tube:"main",cp:38.6,ang:250,rad:.55,title:"White blood cell (specimen)",text:"Larger than a red blood cell, with a nucleus. White blood cells are part of the immune system. (Enlarged specimen.)",sf:"Some engulf pathogens (phagocytosis); others produce antibodies or antitoxins. Having a nucleus lets them make the proteins they need.",vocab:["white blood cell","pathogen","phagocytosis"],q:ht("How can you tell a white blood cell from a red blood cell in a micrograph?",[Z("It has a nucleus",!0,"Correct \u2013 mature red blood cells have no nucleus."),Z("It is red",!1,"White blood cells are not red."),Z("It is smaller",!1,"Most white blood cells are larger than red blood cells."),Z("It is biconcave",!1,"That is the red blood cell shape.")])},{id:"h_platelet",stop:"aorta",tube:"main",cp:39.3,ang:120,rad:.55,title:"Platelets (specimen)",text:"Small fragments of cells, with no nucleus. They help blood to clot at the site of a wound.",sf:"A clot seals the wound, preventing blood loss and stopping pathogens entering.",vocab:["platelet","clot"],misconception:"Platelets are not whole cells \u2013 they are fragments of larger cells.",q:ht("What is the function of platelets?",[Z("Help blood to clot",!0,"Correct."),Z("Carry oxygen",!1,"That is red blood cells."),Z("Make antibodies",!1,"Some white blood cells do that."),Z("Carry urea",!1,"Urea is dissolved in plasma.")])},{id:"h_coronary",stop:"coronary",tube:"cor",cp:2.7,ang:0,rad:.45,title:"Coronary artery",text:"This artery runs over the surface of the heart and branches into the heart muscle. Ahead, its lumen is narrowed.",sf:"It delivers oxygen and glucose so that the cardiac muscle cells can respire and keep contracting.",vocab:["coronary artery","cardiac muscle"],misconception:"Coronary circulation is a branch of the systemic circulation. Most red blood cells never pass through it.",q:ht("Coronary circulation is part of\u2026",[Z("the systemic circulation \u2013 it branches from the aorta",!0,"Correct."),Z("the pulmonary circulation",!1,"Pulmonary circulation goes to the lungs."),Z("a third circuit that all blood passes through",!1,"Only some blood enters the coronary arteries."),Z("the lymphatic system",!1,"Not part of the GCSE circulatory system.")])},{id:"h_plaque",stop:"coronary",tube:"cor",cp:3.45,ang:0,rad:0,title:"Fatty plaque (coronary heart disease)",text:"In coronary heart disease, layers of fatty material (including cholesterol) build up inside the coronary arteries, narrowing them. Try to fly past it!",sf:"The narrowed lumen reduces blood flow, so heart muscle receives less oxygen. This can cause chest pain or a heart attack.",vocab:["coronary heart disease","plaque","cholesterol"],action:{label:"Open Investigation C",investigation:"C"},q:Sa("Explain how a build-up of fatty material in a coronary artery could cause a heart attack. (3 marks)",["Fatty material narrows the coronary artery / lumen","reducing blood flow to the heart muscle","so less oxygen reaches the heart muscle (for respiration), so muscle cells are damaged / die"],"AO2")},{id:"h_stent",stop:"coronary",tube:"cor",cp:3,ang:270,rad:.45,title:"Stents",text:"A stent is a small mesh tube placed inside a narrowed artery and expanded to hold it open. Try one in Investigation C.",sf:"Keeps the coronary artery open so blood flow \u2013 and oxygen supply \u2013 to the heart muscle is restored quickly.",vocab:["stent"],misconception:"A stent treats the narrowed section, but does not remove the cause. Fatty material can still build up elsewhere.",q:ht("Which is a disadvantage of a stent?",[Z("It requires a surgical procedure, with a risk of complications such as blood clots",!0,"Correct \u2013 fitting a stent involves surgery, and there is a risk of clots forming."),Z("It must be taken as a tablet every day",!1,"That describes statins."),Z("It takes years to have an effect",!1,"Stents work immediately."),Z("It increases cholesterol",!1,"Stents do not affect cholesterol.")],"AO3")},{id:"h_statin",stop:"coronary",tube:"cor",cp:2.9,ang:60,rad:.45,title:"Statins",text:"Statins are drugs that reduce blood cholesterol levels. They are widely used to lower the risk of coronary heart disease.",sf:"Less cholesterol in the blood slows down the rate at which fatty material is deposited in the arteries.",vocab:["statin","cholesterol"],misconception:"Statins do not unblock arteries that are already narrowed \u2013 they slow further build-up.",q:ht("How do statins reduce the risk of coronary heart disease?",[Z("They lower blood cholesterol, slowing fatty deposits",!0,"Correct."),Z("They dissolve existing plaque immediately",!1,"They slow deposition rather than removing plaque."),Z("They widen the artery like a stent",!1,"That is how a stent works."),Z("They increase heart rate",!1,"Statins do not act on heart rate.")])},{id:"h_heart_muscle",stop:"coronary",tube:"cor",cp:6.7,ang:0,rad:.2,title:"Cardiac muscle cells",text:"Coronary capillaries pass between cardiac muscle cells (simplified here). Their colour dims if oxygen supply falls in Investigation C.",sf:"Cardiac muscle cells contain many mitochondria for aerobic respiration, so they need a continuous supply of oxygen.",vocab:["cardiac muscle","aerobic respiration"],q:ht("What happens to heart muscle cells if their oxygen supply is cut off for a long time?",[Z("They can be damaged or die because they cannot respire aerobically",!0,"Correct \u2013 this is a heart attack."),Z("They switch to photosynthesis",!1,"Animal cells cannot photosynthesise."),Z("Nothing \u2013 they store oxygen",!1,"Cells cannot store enough oxygen."),Z("They divide faster",!1,"Lack of oxygen damages cells.")],"AO2")},{id:"h_sys_cap",stop:"syscap",tube:"main",cp:46.5,ang:0,rad:.35,title:"Capillary in a muscle",text:"Arteries branch into narrower arterioles, then into capillaries that pass close to every cell. Then capillaries join up to form veins.",sf:"Capillaries have walls one cell thick and a very narrow lumen, giving a short diffusion distance between blood and cells. Huge numbers give a large surface area.",vocab:["capillary","diffusion","surface area"],q:ht("Why do capillaries not need thick walls?",[Z("Blood pressure is lower in capillaries, and thin walls allow diffusion",!0,"Correct."),Z("They carry deoxygenated blood",!1,"Capillaries carry both, depending on where they are."),Z("They have valves",!1,"Capillaries have no valves."),Z("They are near the heart",!1,"Capillaries are everywhere in the body.")],"AO2")},{id:"h_tissue_cells",stop:"syscap",anchor:"fibre",cp:46.5,los:!1,title:"Respiring muscle cells",text:"These striped fibres are muscle cells (simplified and enlarged). They respire constantly, using oxygen and glucose and producing carbon dioxide.",sf:"Respiration keeps oxygen concentration low and carbon dioxide high in the cells, so both gases keep diffusing in the right direction.",vocab:["aerobic respiration","concentration gradient"],q:ht("During exercise, muscle cells respire faster. What happens to the concentration gradient for oxygen between blood and muscle?",[Z("It becomes steeper, so oxygen diffuses into the muscle faster",!0,"Correct \u2013 cells use oxygen faster, lowering its concentration."),Z("It becomes less steep",!1,"Faster use of oxygen lowers its concentration in the cells."),Z("It reverses",!1,"Oxygen still moves into cells."),Z("It stays the same",!1,"The rate of use affects the gradient.")],"AO2")},{id:"h_diffusion_tissue",stop:"syscap",tube:"main",cp:47.3,ang:180,rad:.35,title:"Exchange with body cells",text:"Here the direction is reversed compared with the lungs: oxygen (blue-white) leaves the blood for the cells, and carbon dioxide (amber) enters the blood. Glucose also diffuses out. Dots are illustrative.",sf:"Red blood cells turn darker red as oxyhaemoglobin releases oxygen where its concentration is low.",vocab:["diffusion","oxyhaemoglobin","deoxygenated"],q:ht("Which substance diffuses from body cells INTO the blood in capillaries?",[Z("Carbon dioxide",!0,"Correct \u2013 it is a waste product of respiration."),Z("Oxygen",!1,"Oxygen diffuses out of the blood into cells."),Z("Glucose",!1,"Glucose diffuses from blood into cells."),Z("Haemoglobin",!1,"Haemoglobin stays inside red blood cells.")])},{id:"h_cap_network",stop:"syscap",tube:"main",cp:48.8,ang:90,rad:.35,title:"Back towards the heart",text:"The capillaries join to form small veins, which join into larger veins. Follow the flow and you will return to the vena cava \u2013 completing a full circuit.",sf:"Blood returns to the right side of the heart, ready to be pumped to the lungs again.",vocab:["vein","capillary"],q:ht("After leaving body capillaries, blood next passes through\u2026",[Z("veins, then the vena cava, then the right atrium",!0,"Correct \u2013 the loop is complete."),Z("arteries, then the aorta",!1,"Arteries carry blood away from the heart."),Z("the pulmonary vein",!1,"The pulmonary vein comes from the lungs."),Z("the left atrium",!1,"Deoxygenated blood from the body enters the right atrium.")])}],DS=Object.fromEntries(zt.map(i=>[i.id,i]));var Ce=(i,e,t)=>({t:i,ok:!!e,fb:t}),Ux=(i,e)=>`<table class="data"><thead><tr>${i.map(t=>`<th scope="col">${t}</th>`).join("")}</tr></thead><tbody>${e.map(t=>`<tr>${t.map(n=>`<td>${n}</td>`).join("")}</tr>`).join("")}</tbody></table>`,mi={c1:[{id:"q1_1",type:"match",ao:"AO1",marks:4,prompt:"Match each component of blood to its function.",choices:["Carries oxygen","Defends against pathogens","Helps blood to clot","Transports dissolved substances such as glucose, urea and carbon dioxide"],pairs:[{left:"Red blood cells",answer:"Carries oxygen"},{left:"White blood cells",answer:"Defends against pathogens"},{left:"Platelets",answer:"Helps blood to clot"},{left:"Plasma",answer:"Transports dissolved substances such as glucose, urea and carbon dioxide"}]},{id:"q1_2",type:"short",ao:"AO2",marks:2,prompt:"Veins have valves and a wide lumen. Explain how each feature helps veins to carry out their function.",points:["Valves prevent the backflow of blood (because blood in veins is at low pressure)","A wide lumen lets blood flow back to the heart easily / with less resistance at low pressure"]}],c2:[{id:"q2_1",type:"mcq",ao:"AO2",marks:1,prompt:"A patient's heart beats irregularly because their natural pacemaker cells are not working properly. Which treatment is most suitable?",options:[Ce("Fitting an artificial pacemaker",!0,"Correct \u2013 an artificial pacemaker is an electrical device that corrects irregularities in heart rate."),Ce("Fitting a stent",!1,"Stents hold narrowed arteries open; they do not affect heart rhythm."),Ce("Taking statins",!1,"Statins lower cholesterol; they do not control heart rhythm."),Ce("Replacing a heart valve",!1,"Valves prevent backflow; they do not control rate.")]},{id:"q2_2",type:"mcq",ao:"AO2",marks:1,prompt:"A student counts 18 pulse beats in 15 seconds. What is their heart rate in beats per minute?",options:[Ce("72 beats per minute",!0,"Correct: 18 \xD7 (60 \xF7 15) = 18 \xD7 4 = 72."),Ce("18 beats per minute",!1,"That is the count in 15 seconds. Scale up to 60 seconds."),Ce("33 beats per minute",!1,"You added 18 and 15. Multiply instead: 60 \xF7 15 = 4."),Ce("270 beats per minute",!1,"You multiplied 18 by 15. Multiply by (60 \xF7 15) instead.")]}],c3:[{id:"q3_1",type:"order",ao:"AO1",marks:2,prompt:"Put these structures in the order that blood passes through them, starting with blood returning from the body.",items:["Vena cava","Right atrium","Right ventricle","Pulmonary artery","Lungs"]},{id:"q3_2",type:"mcq",ao:"AO2",marks:1,prompt:"When the right ventricle contracts, which is correct?",options:[Ce("The tricuspid valve closes and the pulmonary valve opens",!0,"Correct \u2013 blood is pushed into the pulmonary artery and cannot flow back into the atrium."),Ce("The tricuspid valve opens and the pulmonary valve closes",!1,"That would push blood back into the atrium."),Ce("Both valves open",!1,"Blood would flow back into the atrium."),Ce("Both valves close",!1,"Blood could not leave the ventricle.")]}],c4:[{id:"q4_1",type:"mcq",ao:"AO1",marks:1,prompt:"Which row correctly describes the pulmonary artery?",options:[Ce("Carries blood away from the heart; blood is deoxygenated",!0,"Correct."),Ce("Carries blood away from the heart; blood is oxygenated",!1,"Blood going to the lungs has not yet picked up oxygen."),Ce("Carries blood towards the heart; blood is deoxygenated",!1,"Towards the heart would make it a vein."),Ce("Carries blood towards the heart; blood is oxygenated",!1,"That describes the pulmonary vein.")]},{id:"q4_2",type:"short",ao:"AO1",marks:2,prompt:"Describe what is meant by a double circulatory system.",points:["Blood passes through the heart twice for each complete circuit of the body","One circuit goes to the lungs (pulmonary) and the other to the rest of the body (systemic)"]}],c5:[{id:"q5_1",type:"mcq",ao:"AO2",marks:1,prompt:"The table shows the percentage of gases in inhaled and exhaled air. How many times greater is the percentage of carbon dioxide in exhaled air than in inhaled air?",figure:Ux(["Gas","Inhaled air (%)","Exhaled air (%)"],[["Oxygen","21","16"],["Carbon dioxide","0.04","4"],["Nitrogen","78","78"]]),options:[Ce("100 times",!0,"Correct: 4 \xF7 0.04 = 100."),Ce("10 times",!1,"Check the decimal places: 4 \xF7 0.04."),Ce("3.96 times",!1,"3.96 is the difference (4 \u2212 0.04), not how many times greater."),Ce("1000 times",!1,"Check the division: 4 \xF7 0.04.")]},{id:"q5_2",type:"short",ao:"AO3",marks:3,prompt:"Emphysema is a lung disease that breaks down the walls between alveoli, so there are fewer, larger air sacs. Explain why a person with emphysema becomes breathless during exercise.",points:["The surface area of the alveoli is reduced","so less oxygen diffuses into the blood / the rate of diffusion is lower","so less oxygen reaches muscle cells for (aerobic) respiration, so the person breathes faster/deeper to compensate"]}],c6:[{id:"q6_1",type:"match",ao:"AO1",marks:4,prompt:"Complete the description of each blood vessel.",choices:["Away from heart; deoxygenated","Towards heart; oxygenated","Away from heart; oxygenated","Towards heart; deoxygenated"],pairs:[{left:"Pulmonary artery",answer:"Away from heart; deoxygenated"},{left:"Pulmonary vein",answer:"Towards heart; oxygenated"},{left:"Aorta",answer:"Away from heart; oxygenated"},{left:"Vena cava",answer:"Towards heart; deoxygenated"}]},{id:"q6_2",type:"mcq",ao:"AO3",marks:1,prompt:"A textbook diagram shows the pulmonary vein coloured red and the pulmonary artery coloured blue. What does the blue colour represent?",options:[Ce("A colour code for deoxygenated blood \u2013 real deoxygenated blood is dark red",!0,"Correct \u2013 blue is a diagram convention only."),Ce("Blood that is actually blue because it lacks oxygen",!1,"Blood is never blue. Veins can look bluish through skin because of how light passes through tissue."),Ce("Veins",!1,"The pulmonary vein is red on this diagram, so the colour is not showing vessel type."),Ce("Blood containing carbon dioxide only",!1,"All blood contains both gases; the colour codes oxygen level.")]}],c7:[{id:"q7_1",type:"short",ao:"AO2",marks:3,prompt:"Explain why the wall of the left ventricle is thicker than the wall of the right ventricle.",points:["The left ventricle has more muscle, so it contracts with more force / produces higher pressure","because it pumps blood all around the body (a longer distance)","whereas the right ventricle only pumps blood to the lungs, which are close by (lower pressure avoids damaging lung capillaries)"]},{id:"q7_2",type:"mcq",ao:"AO2",marks:1,prompt:"Maximum pressure in the left ventricle is about 120 mmHg and in the right ventricle about 25 mmHg. How many times higher is the pressure in the left ventricle?",options:[Ce("4.8 times",!0,"Correct: 120 \xF7 25 = 4.8."),Ce("95 times",!1,"95 mmHg is the difference, not a ratio."),Ce("0.21 times",!1,"You divided 25 by 120. Divide the larger value by the smaller."),Ce("3 times",!1,"Check the division: 120 \xF7 25.")]}],c8:[{id:"q8_1",type:"mcq",ao:"AO1",marks:1,prompt:"What causes coronary heart disease?",options:[Ce("Layers of fatty material build up inside the coronary arteries, narrowing them",!0,"Correct."),Ce("The heart valves become leaky",!1,"That is a different heart problem (faulty valves)."),Ce("The pacemaker cells stop working",!1,"That affects heart rhythm."),Ce("A pathogen infects the heart muscle",!1,"Coronary heart disease is a non-communicable disease.")]},{id:"q8_2",type:"match",ao:"AO3",marks:4,prompt:"Evaluate the treatments. Decide whether each statement applies to stents, statins or both.",choices:["Stents","Statins","Both"],pairs:[{left:"Works immediately to restore blood flow",answer:"Stents"},{left:"Must be taken regularly over a long time; may cause side effects",answer:"Statins"},{left:"Involves a surgical procedure",answer:"Stents"},{left:"Aims to reduce the risk of a heart attack",answer:"Both"}]},{id:"q8_3",type:"mcq",ao:"AO2",marks:1,prompt:"Which statement about coronary circulation is correct?",options:[Ce("It is a branch of the systemic circulation; only some blood passes through it",!0,"Correct."),Ce("Every red blood cell passes through the coronary arteries on each circuit",!1,"Most blood continues along the aorta to the rest of the body."),Ce("It is part of the pulmonary circulation",!1,"It branches from the aorta, not the pulmonary artery."),Ce("It carries deoxygenated blood to the heart muscle",!1,"Coronary arteries carry oxygenated blood.")]}],c9:[{id:"q9_1",type:"match",ao:"AO1",marks:4,prompt:"Match each feature to the type of blood vessel.",choices:["Artery","Vein","Capillary"],pairs:[{left:"Thick layers of muscle and elastic fibres",answer:"Artery"},{left:"Valves to prevent backflow",answer:"Vein"},{left:"Wall only one cell thick",answer:"Capillary"},{left:"Wide lumen with thin walls; low blood pressure",answer:"Vein"}]},{id:"q9_2",type:"order",ao:"AO1",marks:2,prompt:"Put these in the order blood flows from the left ventricle back to the heart.",items:["Left ventricle","Aorta","Artery","Capillary","Vein","Vena cava","Right atrium"]},{id:"q9_3",type:"mcq",ao:"AO2",marks:1,prompt:"At rest, the heart pumps 4800 cm\xB3 of blood in one minute. Calculate the mean rate of blood flow in cm\xB3 per second.",options:[Ce("80 cm\xB3/s",!0,"Correct: 4800 \xF7 60 = 80 cm\xB3 per second."),Ce("288 000 cm\xB3/s",!1,"You multiplied by 60. There are 60 seconds in a minute, so divide."),Ce("4800 cm\xB3/s",!1,"That is per minute. Convert to per second."),Ce("48 cm\xB3/s",!1,"Divide by 60, not 100.")]}]},Fx=`<svg viewBox="0 0 320 300" class="diagram" role="img" aria-label="Simplified front view of the heart with numbered labels 1 to 8">
  <rect x="0" y="0" width="320" height="300" fill="#0f1720"/>
  <rect x="60" y="70" width="90" height="70" rx="18" fill="#3a5a9a" stroke="#9fb3c8"/>
  <rect x="170" y="70" width="90" height="70" rx="18" fill="#a33a3a" stroke="#9fb3c8"/>
  <path d="M60 150 h90 v40 q-20 70 -60 70 q-30 0 -30 -50 z" fill="#3a5a9a" stroke="#9fb3c8"/>
  <path d="M170 150 h90 v40 q0 80 -70 80 q-20 0 -20 -50 z" fill="#a33a3a" stroke="#9fb3c8"/>
  <rect x="152" y="70" width="16" height="200" fill="#5a2a2a"/>
  <path d="M75 143 l15 8 l15 -8 M195 143 l15 8 l15 -8" stroke="#eee" stroke-width="2" fill="none"/>
  <path d="M80 72 V22" stroke="#6b7fd7" stroke-width="16" fill="none"/>
  <path d="M182 165 V48 C182 18 118 18 116 44" stroke="#d14b4b" stroke-width="14" fill="none"/>
  <path d="M138 165 V56 C138 36 220 34 268 32" stroke="#6b7fd7" stroke-width="13" fill="none"/>
  <path d="M312 105 H258" stroke="#d14b4b" stroke-width="12" fill="none"/>
  ${[[80,34,1],[150,16,2],[276,46,3],[300,92,4],[105,105,5],[215,105,6],[100,205,7],[215,212,8]].map(([i,e,t])=>`<g><circle cx="${i}" cy="${e}" r="11" fill="#fff"/><text x="${i}" y="${e+4}" text-anchor="middle" font-size="12" font-weight="700" fill="#111">${t}</text></g>`).join("")}
  <text x="160" y="284" fill="#9fb3c8" font-size="10" text-anchor="middle">Front view: the right side of the heart is on the LEFT of the diagram.</text>
  <text x="160" y="296" fill="#9fb3c8" font-size="10" text-anchor="middle">Blue/red = colour code only (deoxygenated/oxygenated). Real blood is always red.</text>
</svg>`,Ox=(()=>{let e=[["Aorta",95],["Arteries",90],["Arterioles",60],["Capillaries",25],["Venules",15],["Veins",8],["Vena cava",3]].map(([t,n],s)=>{let r=50+s*38,a=n*1.8;return`<rect x="${r}" y="${200-a}" width="26" height="${a}" fill="#4fb3c8"/><text x="${r+13}" y="${195-a}" fill="#e6edf3" font-size="10" text-anchor="middle">${n}</text><text x="${r+13}" y="214" fill="#c9d6e2" font-size="9" text-anchor="middle" transform="rotate(25 ${r+13} 214)">${t}</text>`}).join("");return`<svg viewBox="0 0 330 250" class="diagram" role="img" aria-label="Bar chart of mean blood pressure: aorta 95, arteries 90, arterioles 60, capillaries 25, venules 15, veins 8, vena cava 3 millimetres of mercury">
    <rect width="330" height="250" fill="#0f1720"/>
    <line x1="45" y1="200" x2="320" y2="200" stroke="#9fb3c8"/><line x1="45" y1="20" x2="45" y2="200" stroke="#9fb3c8"/>
    ${[0,25,50,75,100].map(t=>`<text x="40" y="${204-t*1.8}" fill="#9fb3c8" font-size="9" text-anchor="end">${t}</text><line x1="45" x2="320" y1="${200-t*1.8}" y2="${200-t*1.8}" stroke="#2a3a4a" stroke-dasharray="2 3"/>`).join("")}
    <text x="12" y="120" fill="#c9d6e2" font-size="10" transform="rotate(-90 12 120)" text-anchor="middle">Mean pressure / mmHg</text>
    ${e}
    <text x="182" y="246" fill="#9fb3c8" font-size="9" text-anchor="middle">Typical approximate resting values (illustrative)</text>
  </svg>`})(),tn=[{id:"secA",title:"A. Multiple choice",questions:[{id:"e_a1",type:"mcq",ao:"AO1",marks:1,prompt:"Which blood vessel carries blood from the lungs to the heart?",options:[Ce("Pulmonary vein",!0,"Correct."),Ce("Pulmonary artery",!1,"This carries blood from the heart to the lungs."),Ce("Aorta",!1,"The aorta leaves the left ventricle."),Ce("Vena cava",!1,"The vena cava returns blood from the body.")]},{id:"e_a2",type:"mcq",ao:"AO1",marks:1,prompt:"Which feature of red blood cells increases the surface area for oxygen diffusion?",options:[Ce("Biconcave shape",!0,"Correct."),Ce("No nucleus",!1,"This gives more room for haemoglobin, not more surface area."),Ce("Haemoglobin",!1,"Haemoglobin binds oxygen; it does not change surface area."),Ce("Flexibility",!1,"Flexibility helps cells squeeze through capillaries.")]},{id:"e_a3",type:"mcq",ao:"AO2",marks:1,prompt:"Blood in the capillaries of a working muscle is compared with blood in the aorta. The capillary blood has\u2026",options:[Ce("less oxygen and more carbon dioxide",!0,"Correct \u2013 respiring cells take in oxygen and release carbon dioxide."),Ce("more oxygen and less carbon dioxide",!1,"Muscle cells remove oxygen from the blood."),Ce("the same composition",!1,"Diffusion changes the composition."),Ce("no oxygen at all",!1,"Some oxygen remains in blood leaving tissues.")]},{id:"e_a4",type:"mcq",ao:"AO1",marks:1,prompt:"Where is the group of cells that controls the natural resting heart rate?",options:[Ce("Right atrium",!0,"Correct."),Ce("Left atrium",!1,"It is on the right side."),Ce("Left ventricle",!1,"It is in an atrium."),Ce("Septum",!1,"It is in the right atrium wall.")]},{id:"e_a5",type:"mcq",ao:"AO2",marks:1,prompt:"Which explains why the walls of arteries contain elastic fibres?",options:[Ce("To stretch and recoil, maintaining blood flow between heartbeats",!0,"Correct."),Ce("To allow diffusion of oxygen",!1,"Artery walls are too thick for diffusion; capillaries do this."),Ce("To prevent backflow",!1,"That is the function of valves."),Ce("To pump blood",!1,"The heart pumps blood.")]}]},{id:"secB",title:"B. Sequencing blood flow",questions:[{id:"e_b1",type:"order",ao:"AO1",marks:3,prompt:"Put these structures in the correct order to show one complete circuit of the double circulatory system, starting at the vena cava.",items:["Vena cava","Right atrium","Right ventricle","Pulmonary artery","Capillaries in the lungs","Pulmonary vein","Left atrium","Left ventricle","Aorta","Capillaries in body tissues"]}]},{id:"secC",title:"C. Identifying structures",questions:[{id:"e_c1",type:"match",ao:"AO1",marks:4,prompt:"Identify the structures labelled 1\u20138 on the diagram.",figure:Fx,choices:["Vena cava","Aorta","Pulmonary artery","Pulmonary vein","Right atrium","Left atrium","Right ventricle","Left ventricle"],pairs:[{left:"1",answer:"Vena cava"},{left:"2",answer:"Aorta"},{left:"3",answer:"Pulmonary artery"},{left:"4",answer:"Pulmonary vein"},{left:"5",answer:"Right atrium"},{left:"6",answer:"Left atrium"},{left:"7",answer:"Right ventricle"},{left:"8",answer:"Left ventricle"}]}]},{id:"secD",title:"D. Data interpretation",questions:[{id:"e_d1",type:"mcq",ao:"AO2",marks:1,prompt:"Use the chart. By how much does mean blood pressure fall between the arteries and the capillaries?",figure:Ox,options:[Ce("65 mmHg",!0,"Correct: 90 \u2212 25 = 65 mmHg."),Ce("25 mmHg",!1,"That is the capillary value. Subtract it from the artery value."),Ce("115 mmHg",!1,"You added them."),Ce("3.6 mmHg",!1,"That is a ratio, and the question asks for a difference.")]},{id:"e_d2",type:"short",ao:"AO3",marks:2,prompt:"Use the chart to explain why veins have valves but arteries do not.",points:["Blood pressure in veins is very low (e.g. 8 mmHg, or 3 mmHg in the vena cava) compared with arteries (90 mmHg)","so blood could flow backwards in veins; valves prevent backflow (high pressure in arteries keeps blood moving forwards)"]},{id:"e_d3",type:"short",ao:"AO3",marks:3,prompt:"Suggest why it is an advantage that blood pressure and flow are low in capillaries.",points:["Capillary walls are only one cell thick / thin","so high pressure could damage / burst them","slower flow gives more time for diffusion / exchange of substances with cells"]}]},{id:"secE",title:"E. Structured questions",questions:[{id:"e_e1",type:"short",ao:"AO2",marks:2,prompt:"The pulmonary vein carries oxygenated blood. Explain why it is still classed as a vein.",points:["Veins are defined by the direction of blood flow / veins carry blood towards the heart","The pulmonary vein carries blood from the lungs towards the heart (left atrium)"]},{id:"e_e2",type:"short",ao:"AO2",marks:3,prompt:"A person has a narrowed coronary artery. Explain why they may get chest pain when they exercise but not at rest.",points:["During exercise the heart beats faster / harder, so heart muscle needs more oxygen (for respiration)","The narrowed artery cannot supply enough blood / oxygen to meet this demand","Heart muscle is short of oxygen / respires anaerobically, causing pain"]},{id:"e_e3",type:"short",ao:"AO3",marks:3,prompt:"Compare the use of stents and statins to treat coronary heart disease.",points:["Stents work immediately / restore blood flow quickly; statins take time / act long term","Stents need surgery (risk of complications, e.g. infection or blood clots); statins are tablets but must be taken regularly and may have side effects","Statins reduce cholesterol to slow further fatty deposits anywhere; stents only treat one narrowed section"]}]},{id:"secF",title:"F. Extended response",questions:[{id:"e_f1",type:"extended",ao:"AO1/AO2",marks:6,prompt:"Describe how the structures of the heart and blood vessels make sure that muscle cells in the leg receive a good supply of oxygen.",points:["Deoxygenated blood returns from the body in the vena cava to the right atrium","The right ventricle pumps blood through the pulmonary artery to the lungs","In lung capillaries, oxygen diffuses from the alveoli into the blood and binds to haemoglobin","Oxygenated blood returns in the pulmonary vein to the left atrium (double circulation)","The left ventricle has a thick muscular wall, contracting with force to pump blood at high pressure around the body","Valves prevent backflow, so blood flows in one direction; the septum keeps oxygenated and deoxygenated blood separate","The aorta and arteries have thick, muscular, elastic walls to withstand high pressure and maintain flow","Capillaries have walls one cell thick, giving a short diffusion distance, and a large surface area","Oxygen diffuses from high concentration in the blood to low concentration in respiring muscle cells"],levels:[{level:3,marks:"5\u20136",desc:"A detailed and coherent explanation. Structures of the heart AND blood vessels are clearly linked to their functions, in a logical sequence, ending with diffusion into muscle cells."},{level:2,marks:"3\u20134",desc:"Several relevant structures are described with some links to function. The sequence may be incomplete or some links missing."},{level:1,marks:"1\u20132",desc:"Simple statements about the heart or vessels with few or no links to function."},{level:0,marks:"0",desc:"No relevant content."}]}]}],US=tn.flatMap(i=>i.questions);var wa={"aerobic respiration":"Respiration using oxygen; glucose + oxygen \u2192 carbon dioxide + water, releasing energy.",alveolus:"A tiny air sac in the lungs where gas exchange takes place (plural: alveoli).",aorta:"The largest artery; carries oxygenated blood from the left ventricle to the body.",artery:"A blood vessel that carries blood away from the heart. Thick muscular and elastic walls.","atrioventricular valve":"A valve between an atrium and a ventricle (tricuspid on the right, bicuspid on the left).",atrium:"An upper chamber of the heart that receives blood from veins (plural: atria).",backflow:"Blood flowing in the wrong direction. Valves prevent it.",biconcave:"Dished inwards on both sides \u2013 the shape of a red blood cell.",capillary:"A tiny blood vessel with walls one cell thick, where substances are exchanged with cells.","cardiac muscle":"The type of muscle in the heart wall; it contracts continuously without tiring.",cholesterol:"A fatty substance carried in the blood; high levels increase the risk of coronary heart disease.",clot:"A plug formed (with help from platelets) to seal a wound.","concentration gradient":"A difference in concentration between two areas; substances diffuse down it.","coronary artery":"An artery branching from the aorta that supplies the heart muscle with oxygenated blood.","coronary heart disease":"Disease in which fatty material builds up inside the coronary arteries, narrowing them.",deoxygenated:"Blood with a lower concentration of oxygen \u2013 dark red, never blue.",diffusion:"The net movement of particles from an area of higher concentration to an area of lower concentration. Passive.","double circulatory system":"A system in which blood passes through the heart twice for each complete circuit of the body.","elastic fibres":"Fibres in artery walls that stretch and recoil, smoothing blood flow.","gas exchange":"Oxygen diffusing into the blood and carbon dioxide diffusing out (in the lungs), or the reverse (in tissues).",haemoglobin:"The red protein in red blood cells that binds to oxygen.","heart rate":"The number of times the heart beats per minute.",hormone:"A chemical messenger carried in the blood plasma.",lumen:"The space inside a blood vessel through which blood flows.",oxygenated:"Blood with a high concentration of oxygen \u2013 bright red.",oxyhaemoglobin:"Haemoglobin combined with oxygen.",pacemaker:"A group of cells in the right atrium that controls the natural resting heart rate. An artificial pacemaker is an electrical device that corrects irregular heart rhythms.",pathogen:"A microorganism that causes disease.",phagocytosis:"When a white blood cell engulfs and digests a pathogen.",plaque:"A build-up of fatty material in an artery wall.",plasma:"The liquid part of blood that carries cells and dissolved substances such as carbon dioxide, glucose, urea and hormones.",platelet:"A small fragment of a cell that helps blood to clot.","pulmonary artery":"The artery carrying deoxygenated blood from the right ventricle to the lungs.","pulmonary circulation":"The circuit from the heart to the lungs and back.","pulmonary vein":"The vein carrying oxygenated blood from the lungs to the left atrium.",pulse:"The surge of pressure in an artery with each heartbeat.","red blood cell":"A biconcave cell with no nucleus, packed with haemoglobin, that carries oxygen.","right atrium":"The chamber that receives deoxygenated blood from the vena cava.","semilunar valve":"A valve with pocket-shaped flaps at the exit of each ventricle (pulmonary and aortic valves).",septum:"The wall of muscle separating the left and right sides of the heart.",statin:"A drug that reduces blood cholesterol, slowing the deposit of fatty material in arteries.",stent:"A mesh tube inserted into an artery to keep it open.","surface area":"The total area of a surface; a large surface area increases the rate of diffusion.","systemic circulation":"The circuit from the heart to the body tissues and back.",urea:"A waste product made in the liver and carried in plasma to the kidneys.",valve:"A structure that prevents blood flowing backwards.",vein:"A blood vessel that carries blood towards the heart. Thin walls, wide lumen, valves.","vena cava":"The largest vein; returns deoxygenated blood from the body to the right atrium.",ventricle:"A lower, muscular chamber of the heart that pumps blood out into an artery.","white blood cell":"A cell of the immune system that defends the body against pathogens; it has a nucleus."};var kx=new C(0,1,0),Bx=i=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,i))),zx=(i,e)=>{let t=e-i;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t},Jl=class{constructor({camera:e,world:t,canvas:n,settings:s,stops:r,hooks:a}){this.camera=e,this.world=t,this.canvas=n,this.settings=s,this.stops=r,this.hooks=a,this.pos=new C,this.yaw=0,this.pitch=0,this.vel=new C,this.track={},this.mode="guided",this.stopIndex=0,this.flight=null,this.keys=new Set,this.locked=!1,this.dragging=!1,this.lastToast={},this.tmpTrack={},this.fadeEl=document.getElementById("fade"),this.bind()}bind(){let e=()=>{let a=document.activeElement;return a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.tagName==="SELECT"||a.isContentEditable)};this._kd=a=>{if(e()||this.hooks.inputBlocked())return;let o=a.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(o)&&this.mode==="free"&&a.preventDefault(),this.keys.add(o)},this._ku=a=>this.keys.delete(a.code),this._blur=()=>this.keys.clear(),window.addEventListener("keydown",this._kd),window.addEventListener("keyup",this._ku),window.addEventListener("blur",this._blur);let t=0,n=0,s=0;this.canvas.addEventListener("pointerdown",a=>{var o,l;this.locked||a.button!==0||(this.dragging=!0,s=0,t=a.clientX,n=a.clientY,(l=(o=this.canvas).setPointerCapture)==null||l.call(o,a.pointerId))}),this.canvas.addEventListener("pointermove",a=>{if(this.locked){this.look(a.movementX,a.movementY);return}if(!this.dragging||this.flight)return;let o=a.clientX-t,l=a.clientY-n;t=a.clientX,n=a.clientY,s+=Math.abs(o)+Math.abs(l),this.look(-o*1.1,-l*1.1)});let r=a=>{this.dragging&&(this.dragging=!1,s<4&&this.mode==="free"&&this.settings.get("mouseLock")&&!this.hooks.inputBlocked()&&this.requestLock())};this.canvas.addEventListener("pointerup",r),this.canvas.addEventListener("pointercancel",()=>{this.dragging=!1}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas,this.hooks.onLockChange(this.locked)}),document.addEventListener("pointerlockerror",()=>this.hooks.toast("Mouse lock is not available here \u2013 drag with the mouse to look around instead.","info"))}requestLock(){try{let e=this.canvas.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}}exitLock(){document.pointerLockElement&&document.exitPointerLock()}look(e,t){let n=.0022*this.settings.get("sensitivity"),s=this.settings.get("invertY")?-1:1;this.yaw-=e*n,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch-t*n*s))}setLook(e){this.yaw=Math.atan2(-e.x,-e.z),this.pitch=Math.asin(Math.max(-1,Math.min(1,e.y)))}applyCamera(){this.camera.position.copy(this.pos),this.camera.rotation.order="YXZ",this.camera.rotation.set(this.pitch,this.yaw,0)}teleportToStop(e){let t=this.world.stopPose(this.stops[e]);this.pos.copy(t.pos),this.setLook(t.look),this.vel.set(0,0,0),this.track={},this.world.locate(this.pos,this.track),this.stopIndex=e,this.flight=null,this.applyCamera(),this.hooks.onTeleport(this.track),this.hooks.onArrive(e)}fadeTo(e){let t=this.fadeEl;t.classList.add("on"),setTimeout(()=>{e(),requestAnimationFrame(()=>t.classList.remove("on"))},380)}goToStop(e,t="auto"){if(e<0||e>=this.stops.length)return;let n=this.settings.get("reducedMotion");if(t==="auto"&&(t=n?"fade":"fly"),this.exitLock(),t==="fly"){let s=this.world.route(this.stops[this.stopIndex],this.stops[e]);if(s.length<2)return this.fadeTo(()=>this.teleportToStop(e));let r=new Sn(s,!1,"centripetal"),a=r.getLength(),o=this.settings.get("flightSpeed")||8;this.flight={curve:r,len:a,t:0,dur:Math.max(2.5,Math.min(16,a/o)),to:e},this.hooks.onFlight(!0,this.stops[e])}else this.fadeTo(()=>this.teleportToStop(e))}skipFlight(){if(this.flight){let e=this.flight.to;this.flight=null,this.hooks.onFlight(!1),this.fadeTo(()=>this.teleportToStop(e))}}setMode(e){if(e!==this.mode){if(this.mode=e,this.vel.set(0,0,0),this.flight){let t=this.flight.to;this.flight=null,this.hooks.onFlight(!1),this.teleportToStop(t)}e==="guided"&&(this.exitLock(),this.fadeTo(()=>this.teleportToStop(this.nearestStop())))}}nearestStop(){let e=this.stopIndex,t=1/0;return this.stops.forEach((n,s)=>{if(!this.hooks.isUnlocked(s))return;let r=this.world.stopPose(n).pos.distanceTo(this.pos);r<t&&(t=r,e=s)}),e}resetPosition(){this.fadeTo(()=>this.teleportToStop(this.mode==="free"?this.nearestStop():this.stopIndex))}toast(e,t){let n=performance.now();this.lastToast[e]&&n-this.lastToast[e]<3500||(this.lastToast[e]=n,this.hooks.toast(t,"warn"))}update(e){let t=this.keys;if(!this.flight){let n=1.6*e*(this.settings.get("sensitivity")||1);t.has("KeyJ")&&(this.yaw+=n),t.has("KeyL")&&(this.yaw-=n),t.has("KeyI")&&(this.pitch=Math.min(1.45,this.pitch+n)),t.has("KeyK")&&(this.pitch=Math.max(-1.45,this.pitch-n))}if(this.flight)this.updateFlight(e);else if(this.mode==="free")this.updateFree(e);else if(this.mode==="guided"){let n=1.4*e;(t.has("ArrowLeft")||t.has("KeyA"))&&(this.yaw+=n),(t.has("ArrowRight")||t.has("KeyD"))&&(this.yaw-=n),(t.has("ArrowUp")||t.has("KeyW"))&&(this.pitch=Math.min(1.45,this.pitch+n)),(t.has("ArrowDown")||t.has("KeyS"))&&(this.pitch=Math.max(-1.45,this.pitch-n))}this.world.locate(this.pos,this.track),this.applyCamera(),this.checkZones()}updateFlight(e){let t=this.flight;t.t+=e/t.dur;let n=Bx(t.t);t.curve.getPointAt(Math.min(1,n),this.pos);let s=t.curve.getTangentAt(Math.min(.999,n+.02)),r=Math.atan2(-s.x,-s.z),a=Math.asin(Math.max(-1,Math.min(1,s.y))),o=1-Math.exp(-e*3.5);if(this.yaw+=zx(this.yaw,r)*o,this.pitch+=(a*.8-this.pitch)*o,t.t>=1){let l=t.to;this.flight=null,this.hooks.onFlight(!1);let c=this.world.stopPose(this.stops[l]);this.pos.copy(c.pos),this.stopIndex=l,this.hooks.onArrive(l)}}updateFree(e){let t=this.keys,n=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyR")||t.has("Space")?1:0)-(t.has("KeyF")||t.has("KeyC")?1:0),a=new C(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)),o=new C(Math.cos(this.yaw),0,-Math.sin(this.yaw)),l=new C().addScaledVector(a,n).addScaledVector(o,s).addScaledVector(kx,r);l.lengthSq()>1&&l.normalize();let c=this.settings.get("moveSpeed")||4;(t.has("ShiftLeft")||t.has("ShiftRight"))&&(c*=2);let h=this.track.tube==="cor"?this.track.corAllowed:this.track.mainAllowed;if(h!=null&&h<1&&(c*=.45+.55*Math.max(0,h)),l.multiplyScalar(c),this.settings.get("flowAssist")){let u=(this.track.tube==="cor"?this.world.cor:this.world.main).sampleAt(this.track.tube==="cor"?this.track.corS:this.track.mainS);l.addScaledVector(u.tan,u.speed*.8*(this.track.tube==="cor"?this.world.flowFactor():1))}if(this.vel.lerp(l,1-Math.exp(-e*7)),this.vel.lengthSq()<1e-6)return;let f=this.pos.clone().addScaledVector(this.vel,e);this.resolve(f)}resolve(e){let t=this.world,n=this.track,s=this.tmpTrack;if(Object.assign(s,{mainK:n.mainK,corK:n.corK,tube:n.tube}),t.locate(e,s),!s.inMain&&!s.inCor){if(n.tube==="cor"){if(s.corBeyond&&s.corS>t.cor.length*.5){this.vel.set(0,0,0),this.toast("end","The capillary narrows further into the heart muscle \u2013 too small to follow from here.");return}if(s.corAllowed<.12){this.vel.multiplyScalar(-.2),this.toast("plaque","Blocked! The plaque has narrowed the coronary artery so much that you cannot squeeze past \u2013 this is exactly how blood flow is restricted.");return}e.sub(s.corCentre).setLength(s.corAllowed*.995).add(s.corCentre)}else e.sub(s.mainCentre).setLength(Math.max(.01,s.mainAllowed*.995)).add(s.mainCentre);if(Object.assign(s,{mainK:n.mainK,corK:n.corK,tube:n.tube}),t.locate(e,s),!s.inMain&&!s.inCor)return}if(n.tube==="main"&&s.tube==="main"&&n.mainS!=null)for(let r of t.valveList()){let a=t.main.wrapDelta(n.mainS-r.s),o=t.main.wrapDelta(s.mainS-r.s);if(a>=0&&o<0&&a<4){this.vel.set(0,0,0),this.toast("valve"+r.id,`The ${r.name.toLowerCase()} closes to stop blood flowing backwards \u2013 you can only pass through it in the direction of blood flow.`);return}}this.pos.copy(e)}checkZones(){var n,s;let e=this.track,t=e.tube==="cor"?((n=e.corK)!=null?n:0)/this.world.cor.sps:((s=e.mainK)!=null?s:0)/this.world.main.sps;for(let r=0;r<this.stops.length;r++){let a=this.stops[r];if((a.tube||"main")!==(e.tube||"main"))continue;let[o,l]=a.zone;if(t>=o&&t<l){this.currentZone!==r&&(this.currentZone=r,this.hooks.onZone(r));return}}}dispose(){window.removeEventListener("keydown",this._kd),window.removeEventListener("keyup",this._ku),window.removeEventListener("blur",this._blur)}};var Kl={vein:[[66,226],[22,226],[22,196]],vc:[[22,196],[22,112],[52,112]],ra:[[52,112],[74,112],[74,130]],rv:[[74,130],[74,155],[92,155]],pa:[[92,155],[100,147],[100,46]],lung:[[100,46],[72,42],[62,28],[100,20],[138,28],[140,44]],pv:[[140,44],[172,52],[172,112],[148,112]],la:[[148,112],[126,112],[126,130]],lv:[[126,130],[126,165]],aorta:[[126,165],[126,200],[132,208]],syscap:[[132,208],[120,224],[100,216],[84,228],[66,226]],coronary:[[126,172],[110,182],[99,177]]},Oi="#5b7be0",ki="#e04848",Hx={vein:Oi,vc:Oi,ra:Oi,rv:Oi,pa:Oi,lung:"url(#gLung)",pv:ki,la:ki,lv:ki,aorta:ki,syscap:"url(#gBody)",coronary:ki};function Vx(i){let e=0;for(let t=1;t<i.length;t++)e+=Math.hypot(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1]);return e}function Zh(i,e){e=Math.max(0,Math.min(1,e));let t=Vx(i)*e;for(let n=1;n<i.length;n++){let s=Math.hypot(i[n][0]-i[n-1][0],i[n][1]-i[n-1][1]);if(t<=s||n===i.length-1){let r=s?Math.min(1,t/s):0;return[i[n-1][0]+(i[n][0]-i[n-1][0])*r,i[n-1][1]+(i[n][1]-i[n-1][1])*r]}t-=s}return i[i.length-1]}var jl=class{constructor(e,t,{onTravel:n,isUnlocked:s,isVisited:r}){this.world=t,this.onTravel=n,this.isUnlocked=s,this.isVisited=r;let a=t.main.cps;this.extents={},a.forEach((f,d)=>{let u=this.extents[f.region]||(this.extents[f.region]=[d,d+1]);u[1]=d+1});let o="http://www.w3.org/2000/svg",l=document.createElementNS(o,"svg");l.setAttribute("viewBox","0 0 200 250"),l.setAttribute("class","minimap-svg"),l.setAttribute("role","img"),l.setAttribute("aria-label","Schematic map of the double circulatory system showing your position");let c=Object.entries(Kl).map(([f,d])=>`<polyline points="${d.map(u=>u.join(",")).join(" ")}" fill="none" stroke="${Hx[f]}" stroke-width="${f==="coronary"||f==="lung"||f==="syscap"?3:5}" stroke-linecap="round" stroke-linejoin="round" ${f==="coronary"?'stroke-dasharray="3 2"':""}/>`).join("");l.innerHTML=`
      <defs>
        <linearGradient id="gLung" x1="62" x2="140" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${Oi}"/><stop offset="1" stop-color="${ki}"/></linearGradient>
        <linearGradient id="gBody" x1="66" x2="132" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${Oi}"/><stop offset="1" stop-color="${ki}"/></linearGradient>
      </defs>
      <rect x="54" y="8" width="92" height="44" rx="12" class="mm-organ"/><text x="100" y="62" class="mm-lbl">Lungs</text>
      <rect x="56" y="200" width="88" height="40" rx="12" class="mm-organ"/><text x="100" y="248" class="mm-lbl">Body tissues</text>
      <rect x="48" y="94" width="50" height="78" rx="8" class="mm-heart"/><rect x="102" y="94" width="50" height="78" rx="8" class="mm-heart"/>
      <text x="73" y="90" class="mm-lbl">Right</text><text x="127" y="90" class="mm-lbl">Left</text>
      <line x1="48" y1="128" x2="98" y2="128" class="mm-div"/><line x1="102" y1="128" x2="152" y2="128" class="mm-div"/>
      ${c}
      <g id="mm-stops"></g>
      <circle id="mm-you" r="5" class="mm-you"/>
      <circle id="mm-you-ring" r="9" class="mm-you-ring"/>`,this.svg=l,this.you=l.querySelector("#mm-you"),this.ring=l.querySelector("#mm-you-ring");let h=l.querySelector("#mm-stops");this.stopEls=bt.map((f,d)=>{let[u,m]=this.mapStop(f),x=document.createElementNS(o,"g");return x.setAttribute("class","mm-stop"),x.setAttribute("tabindex","0"),x.setAttribute("role","button"),x.innerHTML=`<circle cx="${u}" cy="${m}" r="5.5"/><text x="${u}" y="${m+2.5}">${d+1}</text><title>${f.name}</title>`,x.addEventListener("click",()=>this.travel(d)),x.addEventListener("keydown",g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),this.travel(d))}),h.append(x),x}),e.append(l,b("p",{class:"mm-legend"},b("span",{class:"sw",style:{background:ki}})," oxygenated  ",b("span",{class:"sw",style:{background:Oi}})," deoxygenated"),b("p",{class:"mm-note"},"Schematic only. Blue is a colour code \u2013 real deoxygenated blood is dark red. Heart drawn from the front, so its right side is on the left. Numbered stops: select to travel (unlocked stops only).")),this.refresh()}travel(e){this.isUnlocked(e)&&this.onTravel(e)}mapMain(e){let t=this.world.main.cps,n=t.length;e=(e%n+n)%n;let s=t[Math.min(n-1,Math.floor(e))].region,[r,a]=this.extents[s];return Zh(Kl[s],(e-r)/(a-r))}mapStop(e){return e.tube==="cor"?Zh(Kl.coronary,.75):this.mapMain(e.cp)}refresh(){this.stopEls.forEach((e,t)=>{e.classList.toggle("unlocked",!!this.isUnlocked(t)),e.classList.toggle("visited",!!this.isVisited(t)),e.setAttribute("aria-label",`Stop ${t+1}: ${bt[t].name}${this.isUnlocked(t)?"":" (locked)"}`),e.setAttribute("aria-disabled",this.isUnlocked(t)?"false":"true")})}update(e){let t,n;e.tube==="cor"?[t,n]=Zh(Kl.coronary,(e.corS||0)/this.world.cor.length):[t,n]=this.mapMain((e.mainK||0)/this.world.main.sps),this.you.setAttribute("cx",t),this.you.setAttribute("cy",n),this.ring.setAttribute("cx",t),this.ring.setAttribute("cy",n)}};var ms=new C,Xf=new C,Ql=class{constructor({world:e,camera:t,scene:n,layerEl:s,store:r,glowTex:a,onOpen:o}){this.world=e,this.camera=t,this.layer=s,this.store=r,this.onOpen=o,this.items=zt.map(l=>{let c=l.anchor?e.anchorPosition(l):e.positionFor(l),h=b("button",{class:"hs",type:"button","aria-label":`Investigate: ${l.title}`,title:l.title},b("span",{class:"hs-dot","aria-hidden":"true"}),b("span",{class:"hs-label"},l.title));h.addEventListener("click",d=>{d.stopPropagation(),o(l)}),h.hidden=!0,s.append(h);let f=new Ki(new wi({map:a,color:7336928,transparent:!0,depthWrite:!1,blending:hi,opacity:.8}));return f.position.copy(c),f.scale.setScalar(.9),n.add(f),{def:l,pos:c,btn:h,spr:f,visible:!1,los:!0,phase:Math.random()*6}}),this.frame=0,this.target=null,this.locked=!1}setLocked(e){this.locked=e}update(e,t){let n=this.camera,s=window.innerWidth,r=window.innerHeight;n.getWorldDirection(Xf),this.frame++;let a=null,o=1/0;return this.items.forEach((l,c)=>{var p;let h=!!this.store.data.hotspots[l.def.id];l.spr.material.color.setHex(h?10475775:7336928),l.spr.scale.setScalar((h?.55:.85)+Math.sin(e*3+l.phase)*.12);let f=l.pos.distanceTo(n.position),d=l.def.los===!1?16:30,u=f<d&&ms.copy(l.pos).sub(n.position).dot(Xf)>.2;if(u&&l.def.los!==!1&&(c+this.frame)%8===0){l.los=!0;for(let v=1;v<=6;v++)if(ms.copy(n.position).lerp(l.pos,v/7),!this.world.inLumen(ms,(p=t.mainK)!=null?p:-1)){l.los=!1;break}}if(l.def.los!==!1&&(u=u&&l.los),l.spr.visible=f<40,!u){l.btn.hidden||(l.btn.hidden=!0),l.visible=!1;return}if(ms.copy(l.pos).project(n),ms.z>1){l.btn.hidden=!0,l.visible=!1;return}let m=(ms.x*.5+.5)*s,x=(-ms.y*.5+.5)*r;l.btn.hidden=!1,l.visible=!0,l.btn.style.transform=`translate(${m.toFixed(1)}px, ${x.toFixed(1)}px)`,l.btn.classList.toggle("found",h),l.btn.classList.toggle("near",f<12);let g=Math.hypot(m-s/2,x-r/2);g<90&&f<18&&g<o&&(o=g,a=l)}),this.items.forEach(l=>l.btn.classList.toggle("targeted",l===a&&this.locked)),this.target=a,a}openTarget(){this.target&&this.onOpen(this.target.def)}dispose(e){this.items.forEach(t=>{e.remove(t.spr),t.spr.material.dispose(),t.btn.remove()})}};function $f(i,e){let t=0;for(let s of e)t=t*31+s.charCodeAt(0)>>>0;let n=i.slice();for(let s=n.length-1;s>0;s--){t=t*1103515245+12345>>>0;let r=t%(s+1);[n[s],n[r]]=[n[r],n[s]]}return n.every((s,r)=>s===i[r])&&n.length>1&&([n[0],n[1]]=[n[1],n[0]]),n}var Gx=i=>b("span",{class:"tag ao"},i.ao||"AO1"),Wx=i=>i.marks?b("span",{class:"tag marks"},`${i.marks} mark${i.marks>1?"s":""}`):null;function zn(i,e,{onDone:t,compact:n=!1}={}){let s=b("div",{class:`question q-${i.type}`});s.append(b("div",{class:"q-head"},Gx(i),Wx(i))),s.append(b("p",{class:"q-prompt"},i.prompt)),i.figure&&s.append(b("div",{class:"q-figure",html:i.figure}));let r=b("div",{class:"feedback",role:"status","aria-live":"polite"}),a=()=>e.answer(i.id)||{},o=x=>{e.setAnswer(i.id,{...x,done:!0,max:i.marks||1}),t&&t(i)},l={mcq:c,order:h,match:f,short:u,extended:m}[i.type];return l&&l(),s.append(r),s;function c(){let x=b("div",{class:"options",role:"group","aria-label":"Answer options"}),g=a();if(i.options.forEach((p,v)=>{let S=b("button",{class:"option",type:"button"},b("span",{class:"opt-letter"},"ABCD"[v]||"\u2022"),b("span",{},p.t));S.addEventListener("click",()=>{let _=a(),T=(_.attempts||0)+1;p.ok?(S.classList.add("correct"),x.querySelectorAll("button").forEach(w=>w.disabled=!0),r.className="feedback good",r.textContent="\u2714 "+p.fb,o({attempts:T,correct:!0,correctFirst:T===1&&!_.done,score:T===1?i.marks||1:0,choice:v})):(S.classList.add("wrong"),S.disabled=!0,r.className="feedback bad",r.textContent="\u2718 Not quite. "+p.fb+" Try again.",e.setAnswer(i.id,{attempts:T}))}),x.append(S)}),s.append(x),g.done){let p=i.options.findIndex(v=>v.ok);x.children[p].classList.add("correct"),x.querySelectorAll("button").forEach(v=>v.disabled=!0),r.className="feedback good",r.textContent=`\u2714 ${i.options[p].fb} ${g.correctFirst?"(Correct first time.)":`(Answered after ${g.attempts} attempts.)`}`}}function h(){let x=a(),g=x.order||$f(i.items,i.id),p=b("ol",{class:"order-list"}),v=T=>{p.innerHTML="",g.forEach((w,y)=>{let M=b("li",{class:T?T[y]?"ok":"no":""},b("span",{class:"ord-n"},y+1),b("span",{class:"ord-t"},w),b("span",{class:"ord-btns"},b("button",{class:"mini",type:"button","aria-label":`Move ${w} up`,disabled:y===0||!!a().done,onclick:()=>{var I;[g[y-1],g[y]]=[g[y],g[y-1]],v(),(I=p.querySelectorAll("button")[Math.max(0,(y-1)*2)])==null||I.focus()}},"\u25B2"),b("button",{class:"mini",type:"button","aria-label":`Move ${w} down`,disabled:y===g.length-1||!!a().done,onclick:()=>{[g[y+1],g[y]]=[g[y],g[y+1]],v()}},"\u25BC")));p.append(M)})};v(x.done?g.map((T,w)=>T===i.items[w]):null);let S=b("button",{class:"btn primary",type:"button",disabled:x.done},"Check order"),_=b("button",{class:"btn",type:"button",hidden:!0},"Show correct order");S.addEventListener("click",()=>{let T=g.map((M,I)=>M===i.items[I]),w=T.filter(Boolean).length,y=(a().attempts||0)+1;if(v(T),w===g.length)r.className="feedback good",r.textContent="\u2714 Perfect sequence. Notice how blood passes through the heart twice in each complete circuit.",S.disabled=!0,_.hidden=!0,o({attempts:y,correct:!0,correctFirst:y===1,score:y===1?i.marks:Math.max(0,i.marks-1),order:g.slice()});else{let M=T.indexOf(!1);r.className="feedback bad",r.textContent=`${w} of ${g.length} are in the right place. Hint: what comes after "${g[M-1]||"the start"}"? Think about which chamber or vessel blood must enter next, and remember valves only allow one-way flow.`,e.setAnswer(i.id,{attempts:y,order:g.slice()}),y>=3&&(_.hidden=!1)}}),_.addEventListener("click",()=>{g=i.items.slice(),v(g.map(()=>!0)),r.className="feedback",r.textContent="Correct order shown. Read it through, then try to recall it without looking.",S.disabled=!0,_.hidden=!0,o({attempts:a().attempts,correct:!1,score:0,order:g.slice()})}),s.append(p,b("div",{class:"row"},S,_))}function f(){let x=a(),g=[],p=b("div",{class:"match"}),v=$f(i.choices,i.id+"c");i.pairs.forEach((w,y)=>{let M=b("select",{"aria-label":`Answer for ${w.left}`},b("option",{value:""},"Choose\u2026"),...v.map(I=>b("option",{value:I},I)));x.picks&&x.picks[y]&&(M.value=x.picks[y]),M.disabled=!!x.done,g.push(M),p.append(b("div",{class:"match-row"},b("span",{class:"match-left"},w.left),M,b("span",{class:"match-mark","aria-hidden":"true"})))});let S=b("button",{class:"btn primary",type:"button",disabled:!!x.done},"Check answers"),_=b("button",{class:"btn",type:"button",hidden:!0},"Show answers"),T=()=>{let w=0;return g.forEach((y,M)=>{let I=y.value===i.pairs[M].answer;I&&w++;let R=p.children[M].querySelector(".match-mark");R.textContent=I?"\u2714":"\u2718",p.children[M].className="match-row "+(I?"ok":"no")}),w};x.done&&T(),S.addEventListener("click",()=>{if(g.some(R=>!R.value)){r.className="feedback",r.textContent="Choose an answer for every row first.";return}let w=T(),y=(a().attempts||0)+1,M=g.map(R=>R.value),I=Math.round(w/i.pairs.length*(i.marks||i.pairs.length));w===i.pairs.length?(r.className="feedback good",r.textContent="\u2714 All correct.",g.forEach(R=>R.disabled=!0),S.disabled=!0,_.hidden=!0,o({attempts:y,correct:!0,correctFirst:y===1,score:y===1?i.marks:I,picks:M})):(r.className="feedback bad",r.textContent=`${w} of ${i.pairs.length} correct. Change the rows marked \u2718 and check again.`,e.setAnswer(i.id,{attempts:y,picks:M}),y>=2&&(_.hidden=!1))}),_.addEventListener("click",()=>{g.forEach((w,y)=>{w.value=i.pairs[y].answer,w.disabled=!0}),T(),r.className="feedback",r.textContent="Answers shown. Cover them up and test yourself again later.",S.disabled=!0,_.hidden=!0,o({attempts:a().attempts,correct:!1,score:0,picks:g.map(w=>w.value)})}),s.append(p,b("div",{class:"row"},S,_))}function d(x){let g=a(),p=b("textarea",{rows:x?9:n?3:4,"aria-label":"Your answer",placeholder:x?"Plan first: heart \u2192 lungs \u2192 heart \u2192 arteries \u2192 capillaries \u2192 muscle cells. Then write in full sentences.":"Write your answer here\u2026"});p.value=g.text||"";let v=b("span",{class:"wordcount"}),S=()=>{v.textContent=`${p.value.trim()?p.value.trim().split(/\s+/).length:0} words`};S();let _;p.addEventListener("input",()=>{S(),clearTimeout(_),_=setTimeout(()=>e.setAnswer(i.id,{text:p.value}),400)});let T=b("button",{class:"btn primary",type:"button"},x?"Show indicative content & levels":"Show marking points"),w=b("div",{class:"scheme",hidden:!0});s.append(p,b("div",{class:"row"},T,v),w);let y=()=>{w.innerHTML="",w.hidden=!1,T.hidden=!0;let M=a();w.append(b("p",{class:"scheme-note"},x?"Indicative content \u2013 you do not need every point. Tick the points your answer includes, then choose the level that best matches the quality of your answer.":`Tick each point your answer includes. Award yourself 1 mark per point, up to ${i.marks}. Be honest \u2013 this is how examiners think.`));let I=M.ticks||[],R=i.points.map((B,H)=>{let k=b("input",{type:"checkbox",id:`${i.id}-p${H}`});return k.checked=!!I[H],b("label",{class:"point",for:`${i.id}-p${H}`},k,b("span",{},B))});w.append(b("div",{class:"points"},R));let D=null,O=null;if(x){w.append(b("h4",{},"Level descriptors"));let B=b("div",{class:"levels"});i.levels.forEach(H=>{let k=b("input",{type:"radio",name:i.id+"-lvl",value:H.level});M.level===H.level&&(k.checked=!0),B.append(b("label",{class:"level"},k,b("span",{},b("strong",{},`Level ${H.level} (${H.marks} marks): `),H.desc)))}),w.append(B),O=b("select",{"aria-label":"Your mark out of 6"},...[0,1,2,3,4,5,6].map(H=>b("option",{value:H},`${H} / 6`))),M.score!=null&&(O.value=M.score),w.append(b("div",{class:"row"},b("label",{},"My mark: ",O))),D=B,w.append(b("div",{class:"tip"},"Top-level answers link each structure to its function in a logical sequence, and use scientific words such as diffusion, concentration gradient, pressure and backflow."))}let V=b("button",{class:"btn primary",type:"button"},"Save self-assessment"),L=b("span",{class:"saved"});V.addEventListener("click",()=>{let B=R.map(k=>k.querySelector("input").checked),H;if(x){let k=D.querySelector("input:checked");if(!k){L.textContent="Choose a level first.";return}H=Number(O.value),o({text:p.value,ticks:B,level:Number(k.value),score:H})}else H=Math.min(i.marks,B.filter(Boolean).length),o({text:p.value,ticks:B,score:H});L.textContent=`Saved: ${H} / ${i.marks}`}),w.append(b("div",{class:"row"},V,L)),M.done&&(L.textContent=`Saved: ${M.score} / ${i.marks}`)};T.addEventListener("click",()=>{if(!p.value.trim()){r.className="feedback",r.textContent="Have a go at writing your answer first \u2013 then compare it with the marking points.",p.focus();return}r.textContent="",e.setAnswer(i.id,{text:p.value}),y()}),g.done&&y()}function u(){d(!1)}function m(){d(!0)}}var Yf=(i,e)=>!!(i.answers[e]&&i.answers[e].done),Zf=i=>bt.findIndex(e=>e.id===i);function xn(i,e){return(mi[e]||[]).every(t=>Yf(i,t.id))}function qx(i){let e=en.find(t=>t.id===i);return zt.filter(t=>e.stops.includes(t.stop))}function gi(i,e){let n=en.find(o=>o.id===e).stops.every(o=>i.visited[Zf(o)]),s=qx(e),r=s.filter(o=>i.hotspots[o.id]).length,a=xn(i,e);return{visited:n,found:r,total:s.length,challenge:a,complete:n&&r===s.length&&a}}function _n(i,e){return!!(i.investigations[e]&&i.investigations[e].done)}function ar(i,e){return e.questions.every(t=>Yf(i,t.id))}function or(i){let e=bt.filter((o,l)=>i.visited[l]).length/bt.length,t=zt.filter(o=>i.hotspots[o.id]).length/zt.length,n=en.filter(o=>xn(i,o.id)).length/en.length,s=["A","B","C"].filter(o=>_n(i,o)).length/3,r=tn.filter(o=>ar(i,o)).length/tn.length;return{pct:Math.round(100*(.15*e+.3*t+.25*n+.15*s+.15*r)),v:e,h:t,c:n,inv:s,ex:r}}var ec=(i,e)=>e.every(t=>i.hotspots[t]),Xx=zt.filter(i=>["ra","rv","la","lv"].includes(i.stop)).map(i=>i.id),$x=zt.filter(i=>i.stop==="lung").map(i=>i.id),Bi=[{id:"heart",name:"Heart Explorer",icon:"\u2665",desc:"Visit all four chambers and discover every structure inside the heart.",check:i=>["ra","rv","la","lv"].every(e=>i.visited[Zf(e)])&&ec(i,Xx)},{id:"vessels",name:"Blood Vessel Specialist",icon:"\u25CE",desc:"Examine artery, vein and capillary walls, complete Investigation B and the body-tissues challenge.",check:i=>ec(i,["h_vein_wall","h_artery_wall","h_sys_cap"])&&_n(i,"B")&&xn(i,"c9")},{id:"gas",name:"Gas Exchange Expert",icon:"\u21C4",desc:"Discover every lung hotspot and exchange in the tissues, and complete the lungs challenge.",check:i=>ec(i,$x)&&ec(i,["h_diffusion_tissue"])&&xn(i,"c5")},{id:"cv",name:"Cardiovascular Investigator",icon:"\u2695",desc:"Complete Investigations A and C and the aorta & coronary artery challenge.",check:i=>_n(i,"A")&&_n(i,"C")&&xn(i,"c8")},{id:"observer",name:"Keen Observer",icon:"\u25C9",desc:"Discover every information hotspot on the expedition.",check:i=>zt.every(e=>i.hotspots[e.id])},{id:"master",name:"Circulatory System Master",icon:"\u2605",desc:"Complete all nine checkpoints, sequence the full circulation correctly and attempt every exam section.",check:i=>en.every(e=>gi(i,e.id).visited&&xn(i,e.id))&&tn.every(e=>ar(i,e))&&i.answers.e_b1&&i.answers.e_b1.correct}];function Jf(i){let e=i.data,t=[];return Bi.forEach(n=>{!e.badges[n.id]&&n.check(e)&&(e.badges[n.id]=Date.now(),t.push(n))}),t.length&&i.save(),t}function gs(i){let e=[];return bt.forEach((t,n)=>{i.visited[n]||e.push(`Visit: ${t.name}`)}),["A","B","C"].forEach(t=>{_n(i,t)||e.push(`Complete Investigation ${t}`)}),tn.forEach(t=>{ar(i,t)||e.push(`Exam practice: ${t.title}`)}),{ready:e.length===0,missing:e}}var Kf=()=>new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});function Jh(i){let e=Bi.filter(t=>i.badges[t.id]);return`<div class="certificate">
    <p style="letter-spacing:.2em;text-transform:uppercase;margin:0">Certificate of completion</p>
    <h1>Bloodstream Expedition</h1>
    <p>This certifies that</p>
    <div class="name">${Ft(i.name||"Expedition scientist")}</div>
    <p>has completed a virtual field trip through the human double circulatory system,<br>investigating the heart, blood vessels, blood, gas exchange and coronary heart disease<br>(AQA GCSE Biology 8461 \xB7 4.2 Organisation).</p>
    <div class="badges-row">${e.map(t=>`<span>${Ft(t.name)}</span>`).join("")}</div>
    <p style="margin-top:18px">Awarded ${Kf()}</p>
  </div>`}function tc(i,e,t,n){let s=i.answers[e];return!s||!(s.text||"").trim()?"":`<div class="pr-sec"><p><em>${Ft(n)}</em><br><strong>${Ft(t)}</strong></p><div class="pr-answer">${Ft(s.text)}</div>
    <p>${s.done?`Self-assessed mark: ${s.score} / ${s.max}${s.level!=null?` (Level ${s.level})`:""}`:"Not yet self-assessed"}</p></div>`}function jf(i){let e=i.store.data,t=or(e),n=gs(e),s="";return n.ready&&(s+=Jh(e)),s+=`<h1>Bloodstream Expedition \u2013 Field Journal Report</h1>
  <p><strong>Name:</strong> ${Ft(e.name||"\u2014")} &nbsp; <strong>Date:</strong> ${Kf()} &nbsp; <strong>Progress:</strong> ${t.pct}%</p>
  <p><strong>Badges:</strong> ${Bi.filter(r=>e.badges[r.id]).map(r=>Ft(r.name)).join(", ")||"none yet"}</p>
  <h2>Checkpoints</h2><table><thead><tr><th>Checkpoint</th><th>Visited</th><th>Hotspots</th><th>Challenge</th></tr></thead><tbody>
  ${en.map(r=>{let a=gi(e,r.id);return`<tr><td>${r.n}. ${Ft(r.title)}</td><td>${a.visited?"Yes":"No"}</td><td>${a.found}/${a.total}</td><td>${xn(e,r.id)?"Complete":"Incomplete"}</td></tr>`}).join("")}
  </tbody></table>
  <h2>Observations</h2>
  ${en.map(r=>`<div class="pr-sec"><h3>${r.n}. ${Ft(r.title)}</h3><p><em>${Ft(Kh[r.id])}</em></p><div class="pr-answer">${Ft(e.observations[r.id]||"")}</div>
    <p>Discoveries: ${zt.filter(a=>r.stops.includes(a.stop)&&e.hotspots[a.id]).map(a=>Ft(a.title)).join("; ")||"none"}</p></div>`).join("")}
  <h2>Predictions and reflections</h2>
  ${jh.map(r=>`<div class="pr-sec"><strong>${Ft(r.q)}</strong><div class="pr-answer">${Ft(e.predictions[r.id]||"")}</div><p><em>Reflection:</em></p><div class="pr-answer">${Ft(e.predictions[r.id+"_r"]||"")}</div></div>`).join("")}
  <h2>Investigations</h2>
  ${["A","B","C"].map(r=>`<div class="pr-sec"><h3>Investigation ${r} ${_n(e,r)?"(complete)":"(incomplete)"}</h3><p><em>Prediction:</em></p><div class="pr-answer">${Ft((e.investigations[r]||{}).prediction||"")}</div>
    ${tc(e,"inv"+r+"_q","Explanation / evaluation",`Investigation ${r}`)}</div>`).join("")}
  <h2>Written responses</h2>
  ${zt.filter(r=>r.q.type==="short").map(r=>tc(e,r.id+"_q",r.q.prompt,"Hotspot: "+r.title)).join("")}
  ${Object.entries(mi).flatMap(([r,a])=>a.filter(o=>o.type==="short").map(o=>tc(e,o.id,o.prompt,`Checkpoint ${r.slice(1)} challenge (${o.marks} marks)`))).join("")}
  <h2>Exam practice</h2>
  <table><thead><tr><th>Section</th><th>Answered</th><th>Marks</th></tr></thead><tbody>
  ${tn.map(r=>{let a=r.questions.filter(c=>{var h;return(h=e.answers[c.id])==null?void 0:h.done}).length,o=r.questions.reduce((c,h)=>{var f;return c+((f=e.answers[h.id])!=null&&f.done&&e.answers[h.id].score||0)},0),l=r.questions.reduce((c,h)=>c+(h.marks||1),0);return`<tr><td>${Ft(r.title)}</td><td>${a}/${r.questions.length}</td><td>${o}/${l}</td></tr>`}).join("")}
  </tbody></table>
  ${tn.flatMap(r=>r.questions.filter(a=>a.type==="short"||a.type==="extended").map(a=>tc(e,a.id,a.prompt,`${r.title} (${a.marks} marks)`))).join("")}
  <h2>Final expedition summary</h2><p><em>${Ft(Qh)}</em></p><div class="pr-answer">${Ft(e.observations.summary||"")}</div>
  <p style="margin-top:20px;font-size:9pt">Written answers were self-assessed by the pupil against indicative marking points. Multiple-choice marks count first attempts.</p>`,s}function Qf(i){let e=document.getElementById("print-root");e.innerHTML=jf(i),setTimeout(()=>window.print(),50)}function ep(i){let e=`<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>Bloodstream Expedition report</title>
  <style>body{font-family:Arial,sans-serif;max-width:860px;margin:20px auto;padding:0 16px;line-height:1.5;color:#111}
  .pr-answer{border:1px solid #999;padding:6px 8px;white-space:pre-wrap;min-height:2em}table{border-collapse:collapse}td,th{border:1px solid #999;padding:3px 8px}
  .certificate{background:#fffdf6;border:10px double #b48a2c;padding:30px 40px;text-align:center;font-family:Georgia,serif;margin-bottom:30px}.certificate h1{color:#7a1018}
  .certificate .name{font-size:1.8rem;border-bottom:2px solid #b48a2c;display:inline-block;padding:0 30px}.badges-row span{border:1px solid #b48a2c;border-radius:999px;padding:2px 10px;margin:3px;display:inline-block}</style>
  </head><body>${jf(i)}</body></html>`;try{let t=URL.createObjectURL(new Blob([e],{type:"text/html"})),n=b("a",{href:t,download:"bloodstream-expedition-report.html"});document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e3)}catch{Lt("Download is not available in this browser \u2013 use Print instead.","warn")}}function nc(i){let e=i.store.data;if(!gs(e).ready){Lt("Complete all stops, investigations and exam sections to unlock your certificate.","warn");return}let n=b("div",{},b("div",{html:Jh(e)}),b("div",{class:"row"},b("button",{class:"btn primary",onclick:()=>{document.getElementById("print-root").innerHTML=Jh(e),setTimeout(()=>window.print(),50)}},"Print certificate"),e.name?null:b("span",{class:"small muted"},"Add your name in Settings to personalise it.")));yn({title:"Expedition complete!",content:n,wide:!0})}var ic=class{constructor(e,{distance:t=7,fov:n=40,reducedMotion:s=!1}={}){this.container=e,this.renderer=new nr({antialias:!0,alpha:!1}),this.renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1)),this.renderer.outputColorSpace=It,this.scene=new Ji,this.scene.background=new Ae(461584),this.camera=new Wt(n,1,.05,100),this.dist=t,this.rotX=-.35,this.rotY=.5,this.pivot=new Pt,this.scene.add(this.pivot),this.scene.add(new as(16777215,3153952,1.4));let r=new Zs(16777215,2.2);r.position.set(3,5,4),this.scene.add(r);let a=new Zs(10469631,.8);a.position.set(-4,-2,-3),this.scene.add(a),this.labelLayer=b("div",{class:"viewer-labels","aria-hidden":"true"}),this.labels=[],e.append(this.renderer.domElement,this.labelLayer,b("div",{class:"viewer-hint"},"Drag to rotate \xB7 scroll or +/\u2212 to zoom"),b("div",{class:"viewer-tools"},b("button",{class:"icon-btn","aria-label":"Zoom in",onclick:()=>{this.dist=Math.max(2,this.dist*.85)}},"+"),b("button",{class:"icon-btn","aria-label":"Zoom out",onclick:()=>{this.dist=Math.min(30,this.dist*1.15)}},"\u2212"),b("button",{class:"icon-btn","aria-label":"Reset view",onclick:()=>{this.rotX=-.35,this.rotY=.5,this.dist=t}},"\u27F2")));let o=this.renderer.domElement;o.setAttribute("tabindex","0"),o.setAttribute("aria-label","Rotatable 3D model. Use arrow keys to rotate.");let l=!1,c=0,h=0;o.addEventListener("pointerdown",d=>{var u;l=!0,c=d.clientX,h=d.clientY,(u=o.setPointerCapture)==null||u.call(o,d.pointerId)}),o.addEventListener("pointermove",d=>{l&&(this.rotY+=(d.clientX-c)*.01,this.rotX=Math.max(-1.4,Math.min(1.4,this.rotX+(d.clientY-h)*.01)),c=d.clientX,h=d.clientY)}),o.addEventListener("pointerup",()=>{l=!1}),o.addEventListener("wheel",d=>{d.preventDefault(),this.dist=Math.max(2,Math.min(30,this.dist*(d.deltaY>0?1.08:.92)))},{passive:!1}),o.addEventListener("keydown",d=>{let u={ArrowLeft:[0,-.1],ArrowRight:[0,.1],ArrowUp:[-.1,0],ArrowDown:[.1,0]}[d.key];u&&(d.preventDefault(),this.rotX=Math.max(-1.4,Math.min(1.4,this.rotX+u[0])),this.rotY+=u[1])}),this.onFrame=null,this.last=performance.now(),this.t=0,this.running=!0,this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.resize();let f=()=>{this.running&&(this.raf=requestAnimationFrame(f),this.render())};f()}resize(){let e=Math.max(10,this.container.clientWidth),t=Math.max(10,this.container.clientHeight);this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}addLabel(e,t,n=new C){let s=b("div",{class:"vlabel"},e);this.labelLayer.append(s);let r={el:s,obj:t,offset:n,visible:!0};return this.labels.push(r),r}clearLabels(){this.labels.forEach(e=>e.el.remove()),this.labels=[]}render(){let e=performance.now(),t=Math.min(.05,(e-this.last)/1e3);this.last=e,this.t+=t;let n=this.t;this.onFrame&&this.onFrame(t,n),this.camera.position.set(Math.sin(this.rotY)*Math.cos(this.rotX)*this.dist,-Math.sin(this.rotX)*this.dist,Math.cos(this.rotY)*Math.cos(this.rotX)*this.dist),this.camera.lookAt(0,0,0),this.renderer.render(this.scene,this.camera);let s=this.container.clientWidth,r=this.container.clientHeight,a=new C;this.labels.forEach(o=>{if(!o.visible||o.obj&&!o.obj.visible&&o.obj.parent){o.el.style.display="none";return}o.obj?o.obj.getWorldPosition(a):a.set(0,0,0),a.add(o.offset).project(this.camera),o.el.style.display=a.z>1?"none":"",o.el.style.left=(a.x*.5+.5)*s+"px",o.el.style.top=(-a.y*.5+.5)*r+"px"})}dispose(){this.running=!1,cancelAnimationFrame(this.raf),this.ro.disconnect(),this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&[].concat(e.material).forEach(t=>{t.map&&t.map.dispose(),t.dispose()})}),this.renderer.dispose();try{this.renderer.forceContextLoss()}catch{}this.renderer.domElement.remove()}};var sc={A:{title:"Investigation A: Ventricular wall thickness",short:"Compare the walls of the right and left ventricles in cross-section."},B:{title:"Investigation B: Blood vessel adaptations",short:"Compare arteries, veins and capillaries using interactive cross-sections."},C:{title:"Investigation C: Coronary heart disease",short:"Narrow a coronary artery, observe the effect on oxygen supply, and compare stents and statins."}};function tp(i){let e=b("div",{class:"grid2"},["A","B","C"].map(n=>b("div",{class:"card"},b("h3",{},sc[n].title,_n(i.store.data,n)?" \u2713":""),b("p",{class:"small"},sc[n].short),b("button",{class:"btn primary",onclick:()=>{t.close(),lr(i,n)}},_n(i.store.data,n)?"Revisit":"Start")))),t=yn({title:"Investigations",content:e})}function lr(i,e){let t={A:Yx,B:Kx,C:jx}[e],n=null,s=b("div",{class:"inv-layout"}),r=b("div",{class:"viewer"}),a=b("div",{class:"steps"});s.append(r,a);let o=yn({title:sc[e].title,content:s,wide:!0,onClose:()=>{n&&n.dispose(),i.renderPanel()}});try{n=new ic(r,{distance:e==="B"?8:7,reducedMotion:i.settings.get("reducedMotion")})}catch{r.append(b("p",{style:{padding:"12px"}},"The 3D model could not be displayed on this device, but you can still complete the activity using the information and data."))}t(i,n,a,o)}function eu(i,e,t){let n=b("textarea",{rows:3,"aria-label":t,placeholder:"I predict that\u2026 because\u2026"});n.value=i.store.inv(e).prediction||"";let s;return n.addEventListener("input",()=>{clearTimeout(s),s=setTimeout(()=>i.store.setInv(e,{prediction:n.value}),400)}),b("div",{class:"step active"},b("h4",{},"1. Predict"),b("p",{class:"small"},t),n)}function tu(i,e,t,n){let s=i.store.inv(e),r=t.map(([a,o])=>[a,o(s)]);n.innerHTML="",n.append(b("ul",{class:"checklist"},r.map(([a,o])=>b("li",{class:o?"done":""},b("span",{class:"tick"},o?"\u2713":""),a)))),r.every(a=>a[1])&&!s.done&&(i.store.setInv(e,{done:!0}),Lt(`${sc[e].title} complete!`,"badge")),i.store.inv(e).done&&n.append(b("p",{class:"saved"},"Investigation complete \u2013 recorded in your journal."))}var Hn=(i,e={})=>new Et({color:i,roughness:.6,side:Ot,...e});function Yx(i,e,t){let s=new se(.7,0),r=1.65,a=.75,o=new se(-.55,.1),l=2.05,c=2.35,h=new Xs,f=(M,I,R)=>{let D=Math.cos(R),O=Math.sin(R),V=D*M.x+O*M.y,L=M.x*M.x+M.y*M.y-I*I,B=V*V-L;return B<0?0:V+Math.sqrt(B)};for(let M=0;M<=160;M++){let I=M/160*Math.PI*2,R=Math.max(f(o,c,I),f(s,r,I));M===0?h.moveTo(Math.cos(I)*R,Math.sin(I)*R):h.lineTo(Math.cos(I)*R,Math.sin(I)*R)}let d=new Ci;d.absarc(s.x,s.y,a,0,Math.PI*2,!0),h.holes.push(d);let u=[];for(let M=0;M<360;M++){let I=M/360*Math.PI*2,R=new se(o.x+Math.cos(I)*l,o.y+Math.sin(I)*l);R.distanceTo(s)>r&&u.push(R)}for(let M=359;M>=0;M--){let I=M/360*Math.PI*2,R=new se(s.x+Math.cos(I)*r,s.y+Math.sin(I)*r);R.distanceTo(o)<l&&I>Math.PI/2&&I<Math.PI*1.5&&u.push(R)}h.holes.push(new Ci(u));let m=new Qr(h,{depth:1.4,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2,curveSegments:48});m.translate(0,0,-.7);let x=new Ye(m,[Hn(14121848),Hn(8004132)]),g=new Pt;g.add(x),g.rotation.x=-.9,e&&e.pivot.add(g);let p=(M,I)=>{let R=new vt;return R.position.set(M,I,.75),g.add(R),R},v={},S=(M,I,R)=>{let D=new Pt,O=new Ai({color:16766282}),V=new ut().setFromPoints([new C(M,-.25,.8),new C(M,.25,.8),new C(M,0,.8),new C(I,0,.8),new C(I,-.25,.8),new C(I,.25,.8)]);D.add(new Ws(V,O)),D.visible=!1,g.add(D);let L=new vt;return L.position.set((M+I)/2,.45,.8),D.add(L),{grp:D,labelObj:L,label:R}};v.rv=S(o.x-c,o.x-l,"Right ventricle wall \u2248 3\u20135 mm"),v.lv=S(s.x+a,s.x+r,"Left ventricle wall \u2248 8\u201312 mm"),e&&(e.addLabel("Left ventricle",p(s.x,s.y)),e.addLabel("Right ventricle",p(-2,.1)),e.addLabel("Septum",p(-.5,-.9)),Object.values(v).forEach(M=>{M.lab=e.addLabel(M.label,M.labelObj),M.lab.el.classList.add("hl")}),e.onFrame=()=>{let M=1-.04*Tt.V*Tt.amp;x.scale.set(M,M,1)});let _=b("div"),T=[["Prediction written",M=>!!(M.prediction||"").trim()],["Both walls measured",M=>M.mRV&&M.mLV],["Pressure data interpreted",()=>{var M;return!!((M=i.store.answer("invA_data"))!=null&&M.done)}],["Explanation self-assessed",()=>{var M;return!!((M=i.store.answer("invA_q"))!=null&&M.done)}]],w=()=>tu(i,"A",T,_),y=i.store.inv("A");y.mRV&&(v.rv.grp.visible=!0),y.mLV&&(v.lv.grp.visible=!0),t.append(b("p",{class:"small muted"},"Model: a slice across both ventricles, viewed from below. Proportions are simplified; the measurements given are typical approximate values for an adult heart."),eu(i,"A","Which ventricle do you think will have the thicker wall? Why?"),b("div",{class:"step"},b("h4",{},"2. Measure"),b("p",{class:"small"},"Rotate the model and use the virtual callipers on each ventricle wall."),b("div",{class:"row"},b("button",{class:"btn",onclick:()=>{v.rv.grp.visible=!0,i.store.setInv("A",{mRV:!0}),w()}},"Measure right ventricle wall"),b("button",{class:"btn",onclick:()=>{v.lv.grp.visible=!0,i.store.setInv("A",{mLV:!0}),w()}},"Measure left ventricle wall"))),b("div",{class:"step"},b("h4",{},"3. Interpret data"),zn({id:"invA_data",type:"mcq",ao:"AO2",marks:1,prompt:"The table shows typical maximum pressures. Which conclusion is best supported by the data and your measurements?",figure:'<table class="data"><thead><tr><th>Chamber</th><th>Typical max pressure / mmHg</th><th>Wall thickness</th></tr></thead><tbody><tr><td>Right ventricle</td><td>25</td><td>\u2248 3\u20135 mm</td></tr><tr><td>Left ventricle</td><td>120</td><td>\u2248 8\u201312 mm</td></tr></tbody></table>',options:[{t:"The ventricle with the thicker wall produces the higher pressure",ok:!0,fb:"Correct \u2013 more muscle contracts with more force, producing higher pressure."},{t:"The left ventricle pumps more blood per beat than the right ventricle",ok:!1,fb:"Both ventricles pump the same volume per beat \u2013 otherwise blood would build up in one circuit. The difference is pressure."},{t:"Thicker walls mean slower heart rate",ok:!1,fb:"Both ventricles beat at the same rate."},{t:"The right ventricle needs no muscle",ok:!1,fb:"It is muscular, just less so."}]},i.store,{onDone:w})),b("div",{class:"step"},b("h4",{},"4. Explain"),zn({id:"invA_q",type:"short",ao:"AO2",marks:3,prompt:"Explain why the left ventricle has a thicker muscular wall than the right ventricle.",points:["More muscle means it can contract with more force / generate higher pressure","The left ventricle pumps blood around the whole body (longer distance, more resistance)","The right ventricle only pumps blood to the nearby lungs; lower pressure avoids damaging the delicate lung capillaries"]},i.store,{onDone:w})),b("div",{class:"step"},b("h4",{},"Progress"),_)),w()}function Zx(i,e,t,n,s=Math.PI*1.5){let r=new Pt,a=Hn(n),o=new Ye(new fn(e,e,t,48,1,!0,0,s),a),l=new Ye(new fn(i,i,t,48,1,!0,0,s),a),c=new ta(i,e,48,1,0,s),h=new Ye(c,Hn(new Ae(n).multiplyScalar(1.15).getHex()));h.rotation.x=-Math.PI/2,h.position.y=t/2,h.rotation.z=0,h.rotation.set(-Math.PI/2,0,-Math.PI/2);let f=h.clone();f.position.y=-t/2;let d=u=>{let m=new Ye(new is(e-i,t),a);return m.position.set(Math.sin(u)*(i+e)/2,0,Math.cos(u)*(i+e)/2),m.rotation.y=u+Math.PI/2,m};return r.add(o,l,h,f,d(0),d(s)),r}function Jx(i){let e=new Pt,t=[],n=2.6,s=(r,a,o,l)=>{let c=Zx(r,a,n,o);e.add(c);let h=new vt;h.position.set(-((r+a)/2)*.72,n/2+.05,(r+a)/2*.72),e.add(h),t.push([l,h])};if(i==="artery"){s(.45,.5,15914704,"Smooth lining (endothelium)"),s(.5,1.05,12601422,"Thick muscle & elastic fibres"),s(1.05,1.25,14268826,"Tough outer layer");let r=new vt;r.position.set(0,-n/2-.25,0),e.add(r),t.push(["Narrow lumen",r])}else if(i==="vein"){s(.95,1,15914704,"Smooth lining"),s(1,1.12,11555930,"Thin muscle & elastic layer"),s(1.12,1.28,14268826,"Outer layer");let r=Hn(15779008,{transparent:!0,opacity:.9});for(let l of[0,Math.PI]){let c=new Ye(new Ii(.94,24,10,l,Math.PI,0,Math.PI/2),r);c.scale.set(1,.9,1),c.position.y=.1,e.add(c)}let a=new vt;a.position.set(0,.6,0),e.add(a),t.push(["Valve flaps",a]);let o=new vt;o.position.set(0,-n/2-.25,0),e.add(o),t.push(["Wide lumen",o])}else{s(.32,.38,15245480,"Wall one cell thick");let r=new Ye(Ma(.28,24,10),Hn(10098720));r.rotation.x=.3,e.add(r);let a=new vt;a.position.set(0,0,.5),e.add(a),t.push(["Red blood cell (single file)",a]);let o=new vt;o.position.set(0,-n/2-.25,0),e.add(o),t.push(["Capillary \u2013 drawn far larger than real scale",o])}return e.rotation.z=Math.PI/2,{g:e,labels:t}}function Kx(i,e,t){let s={},r=null,a=f=>{if(e){if(e.clearLabels(),Object.values(s).forEach(d=>{d.g.visible=!1}),f==="compare")["artery","vein","capillary"].forEach((d,u)=>{let m=s[d];m.g.visible=!0,m.g.position.set(0,2.6-u*2.6,0),m.g.scale.setScalar(d==="capillary"?1:.9)}),e.addLabel("Artery",s.artery.g,new C(-2.3,0,0)),e.addLabel("Vein",s.vein.g,new C(-2.3,0,0)),e.addLabel("Capillary (enlarged)",s.capillary.g,new C(-2.3,0,0)),e.dist=11;else{let d=s[f];d.g.visible=!0,d.g.position.set(0,0,0),d.g.scale.setScalar(f==="capillary"?2.6:1.4),d.labels.forEach(([m,x])=>e.addLabel(m,x)),e.dist=8;let u={...i.store.inv("B").seen||{}};u[f]=!0,i.store.setInv("B",{seen:u}),h()}r=f,o.querySelectorAll("button").forEach(d=>d.setAttribute("aria-pressed",String(d.dataset.t===f)))}};e&&(["artery","vein","capillary"].forEach(f=>{s[f]=Jx(f),e.pivot.add(s[f].g)}),e.onFrame=()=>{let f=s.artery.g,d=1+.05*Tt.P*Tt.amp,u=r==="artery"?1.4:.9;f.scale.set(u,u*d,u*d)});let o=b("div",{class:"vessel-tabs seg",role:"group","aria-label":"Choose a vessel"},...[["artery","Artery"],["vein","Vein"],["capillary","Capillary"],["compare","Compare all"]].map(([f,d])=>b("button",{"data-t":f,onclick:()=>a(f)},d))),l=b("div"),c=[["Prediction written",f=>!!(f.prediction||"").trim()],["Examined all three vessels",f=>f.seen&&f.seen.artery&&f.seen.vein&&f.seen.capillary],["Matching task complete",()=>{var f;return!!((f=i.store.answer("invB_match"))!=null&&f.done)}],["Explanation self-assessed",()=>{var f;return!!((f=i.store.answer("invB_q"))!=null&&f.done)}]],h=()=>tu(i,"B",c,l);t.append(b("p",{class:"small muted"},"Cut-away models: a quarter of each vessel wall is removed so you can see the layers. Sizes are simplified and not to scale."),eu(i,"B","Predict which vessel will have the thickest wall and which will have the thinnest. Explain why."),b("div",{class:"step"},b("h4",{},"2. Examine each vessel"),o,b("p",{class:"small"},"Watch the artery: its wall stretches with each pulse and then recoils.")),b("div",{class:"step"},b("h4",{},"3. Relate structure to function"),zn({id:"invB_match",type:"match",ao:"AO2",marks:6,prompt:"Which vessel does each adaptation belong to, and why? Choose the vessel for each feature.",choices:["Artery","Vein","Capillary"],pairs:[{left:"Thick muscular, elastic wall \u2013 withstands high pressure",answer:"Artery"},{left:"Elastic fibres recoil to keep blood flowing between beats",answer:"Artery"},{left:"Valves prevent backflow at low pressure",answer:"Vein"},{left:"Wide lumen lets blood return easily",answer:"Vein"},{left:"Wall one cell thick \u2013 short diffusion distance",answer:"Capillary"},{left:"Narrow lumen \u2013 cells pass close to the wall",answer:"Capillary"}]},i.store,{onDone:h})),b("table",{class:"compare"},b("thead",{},b("tr",{},b("th",{},""),b("th",{},"Artery"),b("th",{},"Vein"),b("th",{},"Capillary"))),b("tbody",{},b("tr",{},b("th",{},"Direction"),b("td",{},"Away from heart"),b("td",{},"Towards heart"),b("td",{},"Links arterioles to venules")),b("tr",{},b("th",{},"Pressure"),b("td",{},"High, pulsing"),b("td",{},"Low"),b("td",{},"Low")),b("tr",{},b("th",{},"Wall"),b("td",{},"Thick, muscular, elastic"),b("td",{},"Thin"),b("td",{},"One cell thick")),b("tr",{},b("th",{},"Lumen"),b("td",{},"Narrow"),b("td",{},"Wide"),b("td",{},"Very narrow")),b("tr",{},b("th",{},"Valves"),b("td",{},"No (except at heart exits)"),b("td",{},"Yes"),b("td",{},"No")))),b("div",{class:"step"},b("h4",{},"4. Explain"),zn({id:"invB_q",type:"short",ao:"AO2",marks:3,prompt:"Explain how the structure of a capillary is related to its function.",points:["Walls are one cell thick / thin","giving a short diffusion distance for substances such as oxygen and glucose to diffuse into cells (and carbon dioxide out)","Narrow lumen / huge numbers give a large surface area and bring blood close to every cell"]},i.store,{onDone:h})),b("div",{class:"step"},b("h4",{},"Progress"),l)),a("artery"),h()}function jx(i,e,t){let s=i.world,r=s.narrowing,a=s.stent,o=!1,l,c,h,f,d=[],u,m=1,x=7;if(e){let X=new Ye(new fn(m+.12,m+.12,x,40,1,!0,Math.PI/2,Math.PI),Hn(11882586));X.rotation.z=Math.PI/2,e.pivot.add(X);let z=new Ye(new fn(m,m,x,40,1,!0,Math.PI/2,Math.PI),Hn(13135996));z.rotation.z=Math.PI/2,e.pivot.add(z),l=new Ye(new Ii(1,32,16),Hn(15254634,{roughness:.4,emissive:2759168})),e.pivot.add(l),c=new Ye(new fn(m*.93,m*.93,2.8,16,6,!0),new Et({color:13687008,metalness:.8,roughness:.3,wireframe:!0})),c.rotation.z=Math.PI/2,e.pivot.add(c),u=Hn(12079192,{side:En}),h=new Ye(new Ri(1.6,2.6,2.6),u),h.position.set(x/2+1,0,0),e.pivot.add(h);let $=70;f=new Qi(Ma(.17,18,8),Hn(13114920),$),e.pivot.add(f);for(let be=0;be<$;be++)d.push({x:-x/2+Math.random()*x,y:Math.random()*1.6-.8,z:-Math.random()*.8,rot:Math.random()*6,on:!0});e.addLabel("Fatty plaque",l,new C(0,.3,.3)),e.addLabel("Coronary artery (cut open)",X,new C(-2.5,1.3,0)),e.addLabel("Cardiac muscle supplied by this artery",h,new C(0,1.6,0));let J=e.addLabel("Stent",c,new C(0,-1.2,.4));e.rotY=.15,e.rotX=-.25,e.dist=9;let Ee=new ct,Ne=new Xt,j=new C(1,1,1),le=new C;e.onFrame=be=>{let Oe=a?Math.min(r,.12):r,xe=2*Oe;l.scale.set(1.5,Math.max(.001,xe),.95),l.position.set(0,-m,-.05),l.visible=Oe>.01,c.visible=a,J.visible=a;let ke=s.flowFactor();d.forEach((je,ze)=>{let Ze=-m+(Math.abs(je.x)<1.5?xe*Math.sqrt(Math.max(0,1-(je.x/1.5)**2)):0),tt=Math.max(.12,(m-Ze)/(2*m));je.x+=be*2.2*ke*Math.min(4,.5/tt),je.x>x/2&&(je.x=-x/2,je.on=Math.random()<.15+.85*ke,je.y=Math.random());let ie=Ze+.18+(m-.18-Ze-.18)*je.y;je.rot+=be*2,le.set(je.x,Math.min(m-.2,ie),je.z),Ne.setFromEuler(new Un(je.rot,je.rot*.7,0)),j.setScalar(je.on?1:1e-4),Ee.compose(le,Ne,j),f.setMatrixAt(ze,Ee)}),f.instanceMatrix.needsUpdate=!0}}let g=X=>{let z=b("div"),$=b("span",{class:"small"});return{row:b("div",{class:"meter-row"},b("span",{},X),b("div",{class:"meter"},z),$),bar:z,val:$}},p=g("Blood flow"),v=g("O\u2082 supply to muscle"),S=g("O\u2082 demand"),_=b("p",{role:"status","aria-live":"polite"}),T=X=>X>.85?"normal":X>.6?"slightly reduced":X>.35?"reduced":X>.12?"greatly reduced":"severely reduced",w=b("input",{type:"range",min:0,max:90,step:1,value:Math.round(r*100),"aria-label":"Degree of narrowing (percent of diameter)"}),y=b("strong",{},`${Math.round(r*100)}%`),M=()=>{let X=s.flowFactor(),z=o?.85:.45,$=X;p.bar.style.width=X*100+"%",p.bar.style.background=X>.6?"#4fd1c5":X>.3?"#f6c453":"#ff8a80",p.val.textContent=T(X),v.bar.style.width=$*100+"%",v.bar.style.background=$>=z?"#7ee0a1":"#ff8a80",v.val.textContent=T($),S.bar.style.width=z*100+"%",S.bar.style.background="#8fb8ff",S.val.textContent=o?"high (exercise)":"resting";let J=$<z;_.textContent=J?$<.2?"Heart muscle is severely short of oxygen. If blood supply stops completely, muscle cells can be damaged or die \u2013 a heart attack.":"Supply is lower than demand: the heart muscle is short of oxygen. This can cause chest pain (angina), especially during exercise.":"Oxygen supply meets demand. At rest, flow is often maintained until narrowing becomes severe.",u&&u.color.setHex(12079192).lerp(new Ae(4862024),Math.max(0,Math.min(1,(z-$)/z*1.6))),y.textContent=`${Math.round(r*100)}%`,R.textContent=a?"Remove stent":"Fit a stent",D.setAttribute("aria-pressed",String(!o)),O.setAttribute("aria-pressed",String(o))},I;w.addEventListener("input",()=>{r=Number(w.value)/100,clearTimeout(I),I=setTimeout(()=>s.setNarrowing(r),120),s.narrowing=r,M(),r>=.7&&!i.store.inv("C").severe&&(i.store.setInv("C",{severe:!0}),k())});let R=b("button",{class:"btn",onclick:()=>{a=!a,s.setStent(a),a&&(i.store.setInv("C",{stentTried:!0}),k()),M()}},"Fit a stent"),D=b("button",{onclick:()=>{o=!1,M()}},"At rest"),O=b("button",{onclick:()=>{o=!0,i.store.setInv("C",{exercised:!0}),M(),k()}},"Exercising"),V=b("div",{class:"small"}),L=()=>{let X=Math.round(r*100),z=Math.min(90,X+25),$=Math.min(90,X+8);V.innerHTML="",V.append(b("p",{},`Illustrative 10-year projection from ${X}% narrowing:`),b("div",{class:"meter-row"},b("span",{},"No statins"),b("div",{class:"meter"},b("div",{style:{width:z/.9+"%",background:"#ff8a80"}})),b("span",{},`\u2248 ${z}%`)),b("div",{class:"meter-row"},b("span",{},"With statins"),b("div",{class:"meter"},b("div",{style:{width:$/.9+"%",background:"#7ee0a1"}})),b("span",{},`\u2248 ${$}%`)),b("p",{},"Statins lower blood cholesterol, which slows the rate at which fatty material is deposited. They do not remove existing plaque or work instantly. These numbers are invented to illustrate the idea, not real patient data.")),i.store.setInv("C",{statinSim:!0}),k()},B=b("div"),H=[["Prediction written",X=>!!(X.prediction||"").trim()],["Explored severe narrowing (70% or more)",X=>X.severe],["Compared rest and exercise",X=>X.exercised],["Tried a stent",X=>X.stentTried],["Ran the statin simulation",X=>X.statinSim],["Evaluation self-assessed",()=>{var X;return!!((X=i.store.answer("invC_q"))!=null&&X.done)}]],k=()=>tu(i,"C",H,B);t.append(b("div",{class:"disclaimer"},b("strong",{},"Simplified biological model. "),"This simulation shows qualitative trends only. It is not clinically validated and cannot predict what would happen to a real patient."),eu(i,"C","Predict what will happen to the oxygen supply to the heart muscle as the coronary artery becomes narrower."),b("div",{class:"step"},b("h4",{},"2. Narrow the artery"),b("label",{},"Degree of narrowing: ",y),w,b("div",{class:"row"},b("div",{class:"seg",role:"group","aria-label":"Activity level"},D,O)),p.row,v.row,S.row,_,b("p",{class:"small muted"},"The plaque in the 3D expedition changes too \u2013 visit the coronary artery to see it from inside.")),b("div",{class:"step"},b("h4",{},"3. Treatments"),b("div",{class:"row"},R,b("button",{class:"btn",onclick:L},"Statins: simulate 10 years")),V,b("table",{class:"compare",style:{marginTop:"8px"}},b("thead",{},b("tr",{},b("th",{},""),b("th",{},"Stent"),b("th",{},"Statins"))),b("tbody",{},b("tr",{},b("th",{},"How it works"),b("td",{},"Mesh tube holds the narrowed artery open"),b("td",{},"Drug lowers blood cholesterol, slowing fatty deposits")),b("tr",{},b("th",{},"Speed"),b("td",{},"Immediate"),b("td",{},"Slow, long-term")),b("tr",{},b("th",{},"Advantages"),b("td",{},"Restores blood flow quickly; recovery is usually fast"),b("td",{},"No surgery; reduces risk throughout the body")),b("tr",{},b("th",{},"Disadvantages"),b("td",{},"Surgical procedure with risks (e.g. infection, blood clots); artery can narrow again"),b("td",{},"Must be taken regularly, often for life; possible side effects; does not remove existing plaque"))))),b("div",{class:"step"},b("h4",{},"4. Evaluate"),zn({id:"invC_q",type:"short",ao:"AO3",marks:4,prompt:"A doctor is deciding whether to treat a patient with a stent or statins. Evaluate the two treatments.",points:["Stent restores blood flow immediately / statins act slowly","Stent needs surgery with risks such as infection or blood clots; statins avoid surgery","Statins must be taken long term and may have side effects; they slow further build-up but do not remove plaque","A justified conclusion, e.g. stent for a severe narrowing now, statins to reduce future risk (or both)"]},i.store,{onDone:k})),b("div",{class:"step"},b("h4",{},"Progress"),B)),M(),k()}var Kh={c1:"Describe the vein wall and lumen. What did the valve do, and why is it needed?",c2:"What did you notice about the wall of the atrium? Where are the pacemaker cells?",c3:"Describe the valves you saw at the entrance and exit of the right ventricle. When did each one close?",c4:"How did the pulmonary artery wall behave with each heartbeat? Why is it an artery even though the blood is deoxygenated?",c5:"Describe how the alveoli and capillaries are arranged. What happened to the colour of the red blood cells?",c6:"Compare the blood here with the blood in the pulmonary artery. Why is the pulmonary vein a vein?",c7:"How did the left ventricle compare with the right ventricle? What does the septum do?",c8:"Describe the opening of the coronary artery and the plaque you found. How might it affect the heart?",c9:"Describe the exchange of substances between capillaries and muscle cells. Where does the blood go next?"},jh=[{id:"p1",q:"Which chamber of the heart do you predict will have the thickest muscular wall? Explain your prediction."},{id:"p2",q:"Predict how blood will change as it passes through the capillaries in the lungs."},{id:"p3",q:"Predict what will happen to heart muscle if one of its coronary arteries becomes narrowed."}],Qh="Summarise the journey of a red blood cell from the vena cava all the way round and back again. Name each chamber, vessel and valve, and say where oxygen is picked up and released.",Qx={"Vena cava":["h_vena_cava"],"Right atrium":["h_ra"],"Right ventricle":["h_rv"],"Pulmonary artery":["h_pa"],"Pulmonary vein":["h_pv"],"Left atrium":["h_la"],"Left ventricle":["h_lv"],Aorta:["h_aorta"],Septum:["h_septum"],Valves:["h_tricuspid","h_pulm_valve","h_bicuspid","h_aortic_valve"],"Coronary artery":["h_coronary","h_coronary_opening"],"Pacemaker cells":["h_pacemaker"]};function e_(i){let e=n=>(Qx[n]||[]).some(s=>i[s])?n:"?",t=(n,s,r,a,o,l="start")=>`<line x1="${n}" y1="${s}" x2="${r}" y2="${a}" stroke="#9fb3c8" stroke-width="1"/><circle cx="${n}" cy="${s}" r="2.5" fill="#fff"/><text x="${r+(l==="end"?-4:4)}" y="${a+4}" fill="${e(o)==="?"?"#7e8fa0":"#eef3f7"}" font-size="12" text-anchor="${l}">${e(o)}</text>`;return`<svg viewBox="0 0 460 330" class="diagram" role="img" aria-label="Labelled diagram of the heart. Labels appear when you discover each structure.">
    <rect width="460" height="330" fill="#0f1720" rx="8"/>
    <g transform="translate(70,10)">
    <rect x="60" y="70" width="90" height="70" rx="18" fill="#3a5a9a" stroke="#9fb3c8"/>
    <rect x="170" y="70" width="90" height="70" rx="18" fill="#a33a3a" stroke="#9fb3c8"/>
    <path d="M60 150 h90 v40 q-20 70 -60 70 q-30 0 -30 -50 z" fill="#3a5a9a" stroke="#9fb3c8"/>
    <path d="M170 150 h90 v40 q0 80 -70 80 q-20 0 -20 -50 z" fill="#a33a3a" stroke="#9fb3c8"/>
    <rect x="152" y="70" width="16" height="200" fill="#5a2a2a"/>
    <path d="M75 143 l15 8 l15 -8 M195 143 l15 8 l15 -8" stroke="#eee" stroke-width="2" fill="none"/>
    <path d="M80 72 V22" stroke="#6b7fd7" stroke-width="16" fill="none"/>
    <path d="M182 165 V48 C182 18 118 18 116 44" stroke="#d14b4b" stroke-width="14" fill="none"/>
    <path d="M138 165 V56 C138 36 220 34 268 32" stroke="#6b7fd7" stroke-width="13" fill="none"/>
    <path d="M312 105 H258" stroke="#d14b4b" stroke-width="12" fill="none"/>
    <path d="M182 168 q30 10 60 40" stroke="#d14b4b" stroke-width="4" fill="none" stroke-dasharray="4 3"/>
    <circle cx="72" cy="80" r="5" fill="#ffb060"/>
    </g>
    ${t(150,40,60,30,"Vena cava","end")}
    ${t(205,25,230,8,"Aorta")}
    ${t(320,44,360,30,"Pulmonary artery")}
    ${t(370,115,380,140,"Pulmonary vein")}
    ${t(150,115,30,110,"Right atrium")}
    ${t(270,105,330,75,"Left atrium")}
    ${t(150,220,20,240,"Right ventricle")}
    ${t(285,225,340,250,"Left ventricle")}
    ${t(230,230,230,300,"Septum")}
    ${t(160,160,30,175,"Valves")}
    ${t(300,200,340,205,"Coronary artery")}
    ${t(142,90,30,75,"Pacemaker cells")}
    <text x="10" y="322" fill="#8ea2b5" font-size="10">Front view (right side of heart on the left). Blue/red = colour code only. Labels show \u201C?\u201D until discovered.</text>
  </svg>`}function t_(){return`<svg viewBox="0 0 420 300" class="diagram" role="img" aria-label="Double circulation diagram: heart to lungs and back (pulmonary circuit), heart to body and back (systemic circuit)">
    <rect width="420" height="300" fill="#0f1720" rx="8"/>
    <rect x="140" y="14" width="140" height="50" rx="14" fill="#1a2735" stroke="#3a4f63"/><text x="210" y="44" fill="#eef3f7" text-anchor="middle" font-size="14">Lungs</text>
    <rect x="140" y="236" width="140" height="50" rx="14" fill="#1a2735" stroke="#3a4f63"/><text x="210" y="266" fill="#eef3f7" text-anchor="middle" font-size="14">Body tissues</text>
    <rect x="150" y="110" width="55" height="80" rx="8" fill="#2a1a22" stroke="#5a3a46"/><rect x="215" y="110" width="55" height="80" rx="8" fill="#2a1a22" stroke="#5a3a46"/>
    <text x="177" y="155" fill="#eef3f7" text-anchor="middle" font-size="11">Right</text><text x="242" y="155" fill="#eef3f7" text-anchor="middle" font-size="11">Left</text>
    <path d="M165 110 V80 H120 V40 H140" stroke="#5b7be0" stroke-width="6" fill="none"/><text x="70" y="70" fill="#9fb3c8" font-size="11">Pulmonary artery</text>
    <path d="M280 40 H300 V80 H255 V110" stroke="#e04848" stroke-width="6" fill="none"/><text x="305" y="70" fill="#9fb3c8" font-size="11">Pulmonary vein</text>
    <path d="M255 190 V215 H300 V260 H280" stroke="#e04848" stroke-width="6" fill="none"/><text x="305" y="232" fill="#9fb3c8" font-size="11">Aorta</text>
    <path d="M140 260 H120 V215 H165 V190" stroke="#5b7be0" stroke-width="6" fill="none"/><text x="45" y="232" fill="#9fb3c8" font-size="11">Vena cava</text>
    <text x="210" y="96" fill="#cfe" text-anchor="middle" font-size="12">PULMONARY circuit \u2191</text>
    <text x="210" y="212" fill="#cfe" text-anchor="middle" font-size="12">SYSTEMIC circuit \u2193</text>
    <text x="10" y="294" fill="#8ea2b5" font-size="10">Blood passes through the heart TWICE per complete circuit. Blue = colour code for deoxygenated blood.</text>
  </svg>`}function rc(i,e,t,n=4,s=""){let r=b("textarea",{rows:n,placeholder:s,"aria-label":s||"Your response"});r.value=i.data[e][t]||"";let a;return r.addEventListener("input",()=>{clearTimeout(a),a=setTimeout(()=>i.setText(e,t,r.value),300)}),r.addEventListener("blur",()=>i.setText(e,t,r.value)),r}function np(i,e="observations"){let t=i.store,n=t.data,s=[["observations","Observations"],["diagrams","Diagrams"],["vocab","Vocabulary"],["tasks","Tasks"],["predictions","Predictions"],["responses","My responses"],["exam","Exam practice"],["summary","Summary & export"]],r=b("div",{class:"tabs",role:"tablist"}),a=b("div",{role:"tabpanel"}),o=h=>{[...r.children].forEach(f=>f.setAttribute("aria-selected",String(f.dataset.k===h))),a.innerHTML="",a.append(l[h]()),a.setAttribute("aria-label",s.find(f=>f[0]===h)[1])};s.forEach(([h,f])=>r.append(b("button",{role:"tab","data-k":h,onclick:()=>o(h)},f)));let l={observations(){let h=b("div",{class:"grid2"});return en.forEach(f=>{let d=gi(t.data,f.id),u=zt.filter(m=>f.stops.includes(m.stop)&&t.data.hotspots[m.id]);h.append(b("div",{class:"card"},b("h3",{},`${f.n}. ${f.title} `,b("span",{class:`status-pill ${d.complete?"ok":"todo"}`},d.complete?"complete":d.visited?"in progress":"not visited")),b("p",{class:"small muted"},`Discoveries: ${d.found}/${d.total}`),u.length?b("ul",{class:"disc-list small"},u.map(m=>b("li",{},b("strong",{},m.title+": "),m.sf))):b("p",{class:"small muted"},"No discoveries recorded yet."),b("label",{class:"small"},Kh[f.id]),rc(t,"observations",f.id,3,"My observations\u2026")))}),h},diagrams(){return b("div",{class:"grid2"},b("div",{class:"card"},b("h3",{},"The heart"),b("div",{html:e_(t.data.hotspots)})),b("div",{class:"card"},b("h3",{},"The double circulatory system"),b("div",{html:t_()}),b("p",{class:"small"},"Arteries carry blood AWAY from the heart; veins carry blood TOWARDS the heart \u2013 whatever its oxygen content.")))},vocab(){let h=new Set(zt.filter(d=>t.data.hotspots[d.id]).flatMap(d=>d.vocab)),f=Object.keys(wa).sort();return b("div",{},b("p",{class:"muted"},`${f.filter(d=>h.has(d)).length} of ${f.length} terms collected. Discover hotspots to unlock more.`),b("div",{class:"vocab-grid"},f.map(d=>h.has(d)?b("div",{class:"vocab-item"},b("strong",{},d),b("br"),b("span",{class:"small"},wa[d])):b("div",{class:"vocab-item locked"},b("strong",{},d),b("br"),b("span",{class:"small"},"Not yet discovered")))))},tasks(){let h=(d,u)=>b("li",{class:d?"done":""},b("span",{class:"tick"},d?"\u2713":""),u),f=b("ul",{class:"checklist"});return bt.forEach((d,u)=>f.append(h(!!t.data.visited[u],`Visit stop ${u+1}: ${d.name}`))),en.forEach(d=>{let u=gi(t.data,d.id);f.append(h(u.found===u.total,`Discover all hotspots at checkpoint ${d.n} (${u.found}/${u.total})`)),f.append(h(xn(t.data,d.id),`Complete the checkpoint ${d.n} challenge`))}),["A","B","C"].forEach(d=>f.append(h(_n(t.data,d),`Complete Investigation ${d}`))),tn.forEach(d=>f.append(h(ar(t.data,d),`Exam practice ${d.title}`))),f.append(h(!!(t.data.observations.summary||"").trim(),"Write your final expedition summary")),b("div",{},b("p",{class:"muted"},"Completed tasks are ticked automatically."),f)},predictions(){let h=b("div",{});return h.append(b("p",{class:"muted"},"Scientists make predictions before investigating. Write yours, then come back after the expedition and reflect: were you right?")),jh.forEach(f=>h.append(b("div",{class:"card",style:{marginBottom:"10px"}},b("h3",{},f.q),rc(t,"predictions",f.id,3,"My prediction\u2026"),b("label",{class:"small muted"},"After the expedition \u2013 was your prediction supported? Explain."),rc(t,"predictions",f.id+"_r",2,"My reflection\u2026")))),["A","B","C"].forEach(f=>{let d=t.inv(f);h.append(b("div",{class:"card",style:{marginBottom:"10px"}},b("h3",{},`Investigation ${f} prediction`),b("p",{},d.prediction?d.prediction:b("span",{class:"muted"},"Not written yet.")),b("button",{class:"btn small",onclick:()=>lr(i,f)},`Open Investigation ${f}`)))}),h},responses(){let h=b("div",{}),f=[...zt.filter(u=>u.q.type==="short").map(u=>({id:u.id+"_q",prompt:u.q.prompt,src:`Hotspot: ${u.title}`})),...Object.entries(mi).flatMap(([u,m])=>m.filter(x=>x.type==="short").map(x=>({id:x.id,prompt:x.prompt,src:`Checkpoint ${u.slice(1)} challenge`,marks:x.marks}))),...tn.flatMap(u=>u.questions.filter(m=>m.type==="short"||m.type==="extended").map(m=>({id:m.id,prompt:m.prompt,src:`Exam practice ${u.title}`,marks:m.marks})))],d=!1;return f.forEach(u=>{let m=t.data.answers[u.id];!m||!(m.text||"").trim()||(d=!0,h.append(b("div",{class:"card",style:{marginBottom:"8px"}},b("p",{class:"small muted",style:{margin:0}},u.src),b("p",{style:{margin:"4px 0"}},b("strong",{},u.prompt)),b("p",{style:{whiteSpace:"pre-wrap"}},m.text),m.done?b("span",{class:"status-pill ok"},`Self-assessed: ${m.score}${m.max?" / "+m.max:""}`):b("span",{class:"status-pill todo"},"Not yet self-assessed"))))}),["A","B","C"].forEach(u=>{let m=t.inv(u);m.explanation&&(d=!0,h.append(b("div",{class:"card",style:{marginBottom:"8px"}},b("p",{class:"small muted",style:{margin:0}},`Investigation ${u}`),b("p",{style:{whiteSpace:"pre-wrap"}},m.explanation))))}),d||h.append(b("p",{class:"muted"},"Your written answers will appear here as you complete hotspot questions, challenges, investigations and exam practice.")),h},exam(){let h=b("div",{}),f=b("p",{class:"muted"}),d=()=>{let u=tn.flatMap(p=>p.questions),m=u.reduce((p,v)=>p+(t.data.answers[v.id]&&t.data.answers[v.id].done&&t.data.answers[v.id].score||0),0),x=u.reduce((p,v)=>p+(v.marks||1),0),g=u.filter(p=>{var v;return(v=t.data.answers[p.id])==null?void 0:v.done}).length;f.textContent=`Answered ${g} of ${u.length} questions \xB7 Score so far ${m} / ${x}. Multiple-choice marks count first attempts only; written answers are self-assessed.`};return d(),h.append(b("p",{},"Original AQA-style questions covering the whole expedition. AO1 = knowledge, AO2 = application, AO3 = analysis and evaluation."),f),tn.forEach(u=>{h.append(b("h3",{},u.title)),u.questions.forEach(m=>h.append(zn(m,t,{onDone:d})))}),h},summary(){let h=or(t.data),f=Bi.filter(u=>t.data.badges[u.id]),d=gs(t.data);return b("div",{},b("div",{class:"grid2"},b("div",{class:"card"},b("h3",{},`Expedition progress: ${h.pct}%`),b("ul",{class:"small"},b("li",{},`Stops visited: ${bt.filter((u,m)=>t.data.visited[m]).length} / ${bt.length}`),b("li",{},`Hotspots discovered: ${zt.filter(u=>t.data.hotspots[u.id]).length} / ${zt.length}`),b("li",{},`Checkpoint challenges: ${en.filter(u=>xn(t.data,u.id)).length} / 9`),b("li",{},`Investigations: ${["A","B","C"].filter(u=>_n(t.data,u)).length} / 3`),b("li",{},`Exam sections: ${tn.filter(u=>ar(t.data,u)).length} / ${tn.length}`),b("li",{},`Badges: ${f.length?f.map(u=>u.name).join(", "):"none yet"}`))),b("div",{class:"card"},b("h3",{},"Export your journal"),b("p",{class:"small"},"Create a printable report of your observations, predictions, answers and badges \u2013 print it or save it as a PDF to hand in."),b("div",{class:"row"},b("button",{class:"btn primary",onclick:()=>Qf(i)},"Print / save as PDF"),b("button",{class:"btn",onclick:()=>ep(i)},"Download report (HTML)")),b("div",{class:"row"},b("button",{class:"btn",disabled:!d.ready,onclick:()=>nc(i)},d.ready?"View certificate":`Certificate: ${d.missing.length} task${d.missing.length===1?"":"s"} left`)))),b("div",{class:"card",style:{marginTop:"12px"}},b("h3",{},"Final expedition summary"),b("p",{},Qh),rc(t,"observations","summary",7,"Start at the vena cava\u2026"),b("details",{class:"more"},b("summary",{},"Check your summary against a model sequence"),b("p",{class:"small"},"Vena cava \u2192 right atrium \u2192 (tricuspid valve) \u2192 right ventricle \u2192 (pulmonary valve) \u2192 pulmonary artery \u2192 capillaries in the lungs: oxygen diffuses in, carbon dioxide diffuses out \u2192 pulmonary vein \u2192 left atrium \u2192 (bicuspid valve) \u2192 left ventricle \u2192 (aortic valve) \u2192 aorta \u2192 arteries \u2192 arterioles \u2192 capillaries in body tissues: oxygen and glucose diffuse to cells, carbon dioxide diffuses into blood \u2192 venules \u2192 veins (with valves) \u2192 vena cava. A small proportion of blood leaving the aorta enters the coronary arteries to supply the heart muscle."))))}},c=b("div",{},r,a);yn({title:"Field journal",content:c,wide:!0}),o(e in l?e:"observations")}var ip={vein:{name:"Vein from the body",circuit:"Systemic circulation",blood:"deoxy"},vc:{name:"Vena cava",circuit:"Systemic circulation",blood:"deoxy"},ra:{name:"Right atrium",circuit:"Heart \u2013 right side",blood:"deoxy"},rv:{name:"Right ventricle",circuit:"Heart \u2013 right side",blood:"deoxy"},pa:{name:"Pulmonary artery",circuit:"Pulmonary circulation",blood:"deoxy"},lung:{name:"Lung capillaries & alveoli",circuit:"Pulmonary circulation",blood:"loading"},pv:{name:"Pulmonary vein",circuit:"Pulmonary circulation",blood:"oxy"},la:{name:"Left atrium",circuit:"Heart \u2013 left side",blood:"oxy"},lv:{name:"Left ventricle",circuit:"Heart \u2013 left side",blood:"oxy"},aorta:{name:"Aorta",circuit:"Systemic circulation",blood:"oxy"},syscap:{name:"Body capillaries & tissues",circuit:"Systemic circulation",blood:"unloading"},coronary:{name:"Coronary artery",circuit:"Coronary (branch of systemic)",blood:"oxy"},myo:{name:"Capillaries in heart muscle",circuit:"Coronary (branch of systemic)",blood:"unloading"}},n_={oxy:"Oxygenated blood",deoxy:"Deoxygenated blood",loading:"Blood picking up oxygen",unloading:"Blood giving up oxygen"},ac=class{constructor({renderer:e,scene:t,camera:n,world:s,settings:r,store:a,audio:o}){Object.assign(this,{renderer:e,scene:t,camera:n,world:s,settings:r,store:a,audio:o}),this.cardDef=null,this.fpsSamples=[],this.lowFpsWarned=!1}init(){let e=this.settings,t=this.store;this.applyDisplaySettings(),Tt.bpm=e.get("bpm"),Tt.amp=e.get("reducedMotion")?.35:1,this.world.showMolecules=e.get("showMolecules"),this.nav=new Jl({camera:this.camera,world:this.world,canvas:this.renderer.domElement,settings:e,stops:bt,hooks:{inputBlocked:()=>Yh(),onLockChange:s=>this.onLockChange(s),toast:(s,r)=>Lt(s,r),onTeleport:s=>{this.world.rbc.reseed(s.mainS||0),this.world.wbc.reseed(s.mainS||0),this.world.plt.reseed(s.mainS||0)},onArrive:s=>this.onArrive(s),onFlight:(s,r)=>this.onFlight(s,r),onZone:s=>this.onZone(s),isUnlocked:s=>!!t.data.unlocked[s]}}),this.minimap=new jl(document.getElementById("minimap-body"),this.world,{onTravel:s=>this.travelTo(s),isUnlocked:s=>!!t.data.unlocked[s],isVisited:s=>!!t.data.visited[s]}),this.hotspots=new Ql({world:this.world,camera:this.camera,scene:this.scene,layerEl:document.getElementById("hotspot-layer"),store:t,glowTex:this.world.glowTex,onOpen:s=>this.openCard(s)}),this.bindTopbar(),this.bindKeys(),Tt.on(s=>this.audio.beat(s)),t.on("change",()=>this.onStoreChange()),e.on("change",(s,r)=>this.onSetting(s,r));let n=Math.min(bt.length-1,t.data.lastStop||0);this.nav.teleportToStop(n),this.renderNavbar(),this.renderPanel(),this.updateProgress(),qf||Lt("Your browser is blocking local storage, so progress will not be saved after you close this page. Use \u201CExport report\u201D in the journal to keep your work.","warn",9e3),t.data.introSeen||this.openIntro()}onArrive(e){let t=this.store;t.visit(e),t.data.lastStop=e,t.save(),e+1<bt.length&&t.unlock(e+1),this.currentStop=e,this.renderNavbar(),this.renderPanel(),this.minimap.refresh();let n=bt[e],s=document.getElementById("loc-name");s&&(s.textContent=n.name)}onZone(e){if(this.nav.mode!=="free")return;let t=!this.store.data.visited[e];this.store.visit(e),this.currentStop=e,this.nav.stopIndex=e,this.store.data.lastStop=e,this.store.save(),t&&Lt(`Checkpoint reached: ${bt[e].name}. Look for the glowing hotspots.`,"info"),this.renderPanel(),this.renderNavbar(),this.minimap.refresh()}onFlight(e,t){this.flying=e,this.flightTarget=t,this.renderNavbar()}onLockChange(e){document.getElementById("crosshair").hidden=!e,this.hotspots.setLocked(e),e||(document.getElementById("interact-prompt").hidden=!0),this.renderNavbar()}onStoreChange(){this.updateProgress(),Jf(this.store).forEach(t=>Lt(b("span",{},b("strong",{},`Badge earned: ${t.name}`),b("br"),t.desc),"badge",6500)),clearTimeout(this._rp),this._rp=setTimeout(()=>{this.renderPanel(),this.minimap.refresh()},60)}onSetting(e,t){e==="reducedMotion"&&(Tt.amp=t?.35:1,this.applyDisplaySettings()),e==="bpm"&&(Tt.bpm=t),e==="showMolecules"&&(this.world.showMolecules=t),(e==="largeText"||e==="dyslexia")&&this.applyDisplaySettings(),e==="volume"&&this.audio.setVolume(t),(e==="mouseLock"||e==="flowAssist"||e==="moveSpeed")&&this.renderNavbar()}applyDisplaySettings(){let e=document.documentElement,t=this.settings;e.classList.toggle("large-text",!!t.get("largeText")),e.classList.toggle("dyslexia",!!t.get("dyslexia")),e.classList.toggle("reduce-motion",!!t.get("reducedMotion"))}travelTo(e){if(!this.store.data.unlocked[e]){Lt("That stop is still locked \u2013 follow the blood flow to reach it first.","warn");return}this.nav.mode==="guided"&&e===this.nav.stopIndex+1&&!this.nav.flight?this.nav.goToStop(e,"auto"):this.nav.goToStop(e,"fade")}bindTopbar(){let e=t=>document.getElementById(t);e("btn-panel").addEventListener("click",()=>{let n=e("panel-left").classList.toggle("collapsed");e("btn-panel").setAttribute("aria-expanded",String(!n))}),e("btn-mm").addEventListener("click",()=>{let n=e("minimap-panel").classList.toggle("collapsed");e("btn-mm").setAttribute("aria-expanded",String(!n)),e("btn-mm").textContent=n?"+":"\u2013"}),e("btn-journal").addEventListener("click",()=>this.openJournal()),e("btn-invest").addEventListener("click",()=>tp(this)),e("btn-badges").addEventListener("click",()=>this.openBadges()),e("btn-settings").addEventListener("click",()=>this.openSettings()),e("btn-help").addEventListener("click",()=>this.openHelp()),e("btn-full").addEventListener("click",()=>this.toggleFullscreen()),e("btn-audio").addEventListener("click",()=>this.toggleAudio()),this.setAudioIcon(!1)}toggleAudio(){let e=!this.audio.enabled;if(!this.audio.setEnabled(e)&&e){Lt("Sound is not supported in this browser.","warn");return}this.settings.set("audio",e),this.setAudioIcon(e),Lt(e?"Sound on: heartbeat and blood-flow sounds. Use \u201CListen\u201D on information cards for narration.":"Sound off.","info",3e3)}setAudioIcon(e){document.getElementById("btn-audio").setAttribute("aria-pressed",String(e)),document.getElementById("audio-icon").innerHTML=e?'<svg class="ico" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2"/></svg>':'<svg class="ico" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2"/></svg>'}toggleFullscreen(){let e=document.documentElement;try{document.fullscreenElement?(document.exitFullscreen||document.webkitExitFullscreen).call(document):(e.requestFullscreen||e.webkitRequestFullscreen).call(e)}catch{Lt("Full screen is not available in this browser or frame.","warn")}}bindKeys(){window.addEventListener("keydown",e=>{let t=document.activeElement;t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT")||Yh()||(e.code==="KeyE"||e.code==="Enter"&&this.nav.locked?this.hotspots.target&&(e.preventDefault(),this.nav.exitLock(),this.hotspots.openTarget()):e.code==="KeyH"?this.openHelp():e.code==="KeyM"?document.getElementById("btn-mm").click():e.code==="KeyG"&&!e.repeat?this.setMode(this.nav.mode==="guided"?"free":"guided"):this.nav.mode==="guided"&&e.code==="KeyN"?this.next():this.nav.mode==="guided"&&e.code==="KeyP"?this.prev():e.code==="Escape"&&!this.nav.locked&&this.cardDef&&this.closeCard())})}setMode(e){e==="free"&&this.nav.mode!=="free"&&Lt(this.settings.get("mouseLock")?"Free exploration: click the view to lock the mouse, then use W A S D or the arrow keys to move. Press Esc to release the mouse.":"Free exploration: drag with the mouse to look, and use W A S D or the arrow keys to move.","info",6e3),this.nav.setMode(e),this.renderNavbar()}next(){if(this.nav.flight){this.nav.skipFlight();return}let e=this.nav.stopIndex;e+1<bt.length?(this.store.unlock(e+1),this.nav.goToStop(e+1,"auto")):(Lt("You have completed a full circuit! Continue to the vena cava to go round again.","info"),this.store.unlock(0),this.nav.goToStop(0,"fade"))}prev(){if(this.nav.flight)return;let e=this.nav.stopIndex;e>0&&this.nav.goToStop(e-1,"fade")}renderNavbar(){var s;let e=document.getElementById("navbar");e.innerHTML="";let t=this.nav.mode,n=b("div",{class:"seg",role:"group","aria-label":"Exploration mode"},b("button",{"aria-pressed":String(t==="guided"),onclick:()=>this.setMode("guided"),title:"Guided field trip (G)"},"Guided trip"),b("button",{"aria-pressed":String(t==="free"),onclick:()=>this.setMode("free"),title:"Free exploration (G)"},"Free explore"));if(e.append(n),t==="guided"){let r=this.nav.stopIndex,a=bt[r],o=bt[(r+1)%bt.length];e.append(b("button",{class:"btn",onclick:()=>this.prev(),disabled:r===0||this.flying,title:"Previous stop (P)"},"\u25C0 Previous"),b("div",{class:"nav-stop"},this.flying?[b("strong",{},`Travelling to ${((s=this.flightTarget)==null?void 0:s.name)||""}\u2026`),b("span",{},"Following the flow of blood")]:[b("strong",{},`Stop ${r+1} of ${bt.length}: ${a.name}`),b("span",{},"Drag or use arrow keys to look around")]),b("button",{class:"btn primary",onclick:()=>this.next(),title:this.flying?"Skip the journey":"Next stop (N)"},this.flying?"Skip \u25B6\u25B6":r+1<bt.length?`Next: ${o.name} \u25B6`:"Start new circuit \u25B6"))}else{let r=b("div",{class:"free-ctrls"});this.settings.get("mouseLock")&&r.append(b("button",{class:"btn primary",onclick:()=>this.nav.requestLock()},this.nav.locked?"Mouse locked (Esc to release)":"Lock mouse to look"));let a=b("input",{type:"range",min:1,max:10,step:.5,value:this.settings.get("moveSpeed"),"aria-label":"Movement speed"});a.addEventListener("input",()=>this.settings.set("moveSpeed",Number(a.value)));let o=b("input",{type:"checkbox",class:"switch"});o.checked=!!this.settings.get("flowAssist"),o.addEventListener("change",()=>this.settings.set("flowAssist",o.checked)),r.append(b("label",{},"Speed",a),b("label",{title:"Drift along with the blood flow"},o,"Ride the flow"),b("button",{class:"btn",onclick:()=>this.nav.resetPosition(),title:"Return to the nearest checkpoint"},"Reset position"),b("span",{class:"keyhint"},b("kbd",{},"W"),b("kbd",{},"A"),b("kbd",{},"S"),b("kbd",{},"D")," / arrows move \xB7 ",b("kbd",{},"R"),b("kbd",{},"F")," up/down \xB7 ",b("kbd",{},"E")," examine")),e.append(r)}}renderPanel(){var d;let e=document.getElementById("panel-left");if(!e)return;let t=(d=this.currentStop)!=null?d:this.nav.stopIndex,n=bt[t],s=Zl(n.id),r=this.store.data,a=gi(r,s.id);e.innerHTML="",e.append(b("div",{class:"panel-head"},b("span",{class:"cp-kicker"},`Checkpoint ${s.n} of 9 \xB7 ${s.circuit}`)),b("h2",{class:"cp-title"},s.title),b("p",{class:"cp-brief"},s.brief),b("p",{class:"cp-focus"},b("strong",{},"Focus: "),s.focus));let o=mi[s.id]||[],l=xn(r,s.id);e.append(b("ul",{class:"checklist"},b("li",{class:a.visited?"done":""},b("span",{class:"tick"},a.visited?"\u2713":""),`Reach ${s.stops.length>1?"both locations":"this location"}`),b("li",{class:a.found===a.total?"done":""},b("span",{class:"tick"},a.found===a.total?"\u2713":""),`Discover hotspots (${a.found}/${a.total})`),b("li",{class:l?"done":""},b("span",{class:"tick"},l?"\u2713":""),`Checkpoint challenge (${o.filter(u=>{var m;return(m=r.answers[u.id])==null?void 0:m.done}).length}/${o.length})`)));let c=b("div",{class:"btn-col"},b("button",{class:"btn primary",onclick:()=>this.openChallenge(s.id)},l?"Review checkpoint challenge":"Start checkpoint challenge"),b("button",{class:"btn",onclick:()=>this.openJournal("observations")},"Record an observation"));s.investigation&&c.append(b("button",{class:"btn",onclick:()=>lr(this,s.investigation)},`Investigation ${s.investigation}`)),e.append(c);let h=b("details",{class:"more",open:!0},b("summary",{},"All stops")),f=b("ul",{class:"cp-list"});bt.forEach((u,m)=>{let x=Zl(u.id),g=gi(r,x.id),p=!!r.unlocked[m],v=!!r.visited[m];f.append(b("li",{},b("button",{class:`${m===t?"current":""} ${g.complete?"complete":v?"visited":""}`,disabled:!p,onclick:()=>this.travelTo(m),"aria-label":`Stop ${m+1}: ${u.name}${p?"":" (locked)"}${g.complete?" \u2013 checkpoint complete":""}`},b("span",{class:"cp-n"},g.complete?"\u2713":m+1),u.name,b("span",{class:"cp-meta"},p?v?`CP${x.n}`:"unlocked":"\u{1F512}"))))}),h.append(f),e.append(h)}updateProgress(){let e=or(this.store.data);document.getElementById("progress-fill").style.width=e.pct+"%",document.getElementById("progress-pct").textContent=e.pct+"%",document.querySelector(".progress").setAttribute("aria-valuenow",e.pct)}openCard(e){this.nav.exitLock();let t=document.getElementById("card");this.store.discover(e.id)&&Lt(`New discovery: ${e.title}`,"info",2500),this.cardDef=e,t.innerHTML="";let s=Zl(e.stop),r=`${e.title}. ${e.text} ${e.sf} ${e.misconception?"Common misconception: "+e.misconception:""}`,a=b("button",{class:"btn small",onclick:()=>{if(!this.audio.speechOK){Lt("Narration is not supported in this browser.","warn");return}if(a.dataset.on==="1"){this.audio.stopSpeech(),a.dataset.on="0",a.textContent="\u25B6 Listen";return}a.dataset.on="1",a.textContent="\u25A0 Stop",this.audio.speak(r,()=>{a.dataset.on="0",a.textContent="\u25B6 Listen"})}},"\u25B6 Listen"),o=b("div",{class:"card-top"},b("div",{},b("span",{class:"tag"},`Checkpoint ${s.n}`),e.ext?b("span",{class:"tag ext",title:"This name or detail goes beyond the GCSE specification"},"Beyond GCSE"):null),b("button",{class:"icon-btn","aria-label":"Close information card",onclick:()=>this.closeCard()},"\u2715"));t.append(...[o,b("h2",{tabindex:"-1",id:"card-title"},e.title),b("div",{class:"row"},a),b("div",{class:"card-sec"},b("h4",{},"What you are looking at"),b("p",{},e.text)),b("div",{class:"card-sec sf"},b("h4",{},"Structure \u2192 function"),b("p",{},e.sf)),b("div",{class:"card-sec"},b("h4",{},"Key vocabulary"),b("div",{class:"vocab"},e.vocab.map(l=>b("span",{title:wa[l]||""},l)))),e.misconception?b("div",{class:"card-sec misc"},b("h4",{},"Common misconception"),b("p",{},e.misconception)):null,e.action?b("div",{class:"row"},b("button",{class:"btn primary",onclick:()=>{if(e.action.investigation&&lr(this,e.action.investigation),e.action.stop){let l=bt.findIndex(c=>c.id===e.action.stop);this.store.unlock(l),this.closeCard(),this.nav.goToStop(l,"auto")}}},e.action.label)):null,b("div",{class:"card-sec"},b("h4",{},"Quick check"),zn({id:e.id+"_q",...e.q,marks:e.q.type==="short"?Number((e.q.prompt.match(/\((\d) marks?\)/)||[])[1])||Math.min(3,e.q.points.length):1},this.store,{compact:!0}))].filter(Boolean)),t.hidden=!1,t.querySelector("#card-title").focus(),this.settings.get("autoNarrate")&&this.audio.speechOK&&a.click()}closeCard(){let e=document.getElementById("card");e.hidden=!0,this.cardDef=null,this.audio.stopSpeech(),this.renderer.domElement.focus()}openChallenge(e){let t=en.find(r=>r.id===e),n=mi[e]||[],s=b("div",{},b("p",{class:"muted"},"Answer each question. You get feedback straight away and can try again \u2013 understanding matters more than speed."));n.forEach(r=>s.append(zn(r,this.store,{}))),yn({title:`Checkpoint ${t.n} challenge: ${t.title}`,content:s})}openJournal(e){np(this,e)}openBadges(){let e=this.store.data,t=b("div",{class:"badge-grid"},Bi.map(r=>b("div",{class:`badge ${e.badges[r.id]?"earned":""}`},b("div",{class:"b-icon","aria-hidden":"true"},r.icon),b("div",{},b("h4",{},r.name,e.badges[r.id]?" \u2713":""),b("p",{class:"small muted",style:{margin:0}},r.desc))))),n=gs(e),s=b("div",{},b("p",{class:"muted"},"Badges reward exploring carefully and understanding the science \u2013 not speed."),t,b("h3",{},"Expedition completion certificate"),n.ready?b("p",{},"You have completed the expedition!"):b("div",{},b("p",{},"Still to do before your certificate:"),b("ul",{class:"small"},n.missing.slice(0,12).map(r=>b("li",{},r)),n.missing.length>12?b("li",{},`\u2026and ${n.missing.length-12} more`):null)),b("button",{class:"btn primary",disabled:!n.ready,onclick:()=>nc(this)},"View certificate"));yn({title:"Badges & certificate",content:s})}openHelp(){let e=(n,s)=>b("tr",{},b("td",{},n),b("td",{},s)),t=b("div",{},b("h3",{},"Your mission"),b("p",{},"You have been miniaturised and injected into a vein. Follow the blood around the double circulatory system, discover how each structure is adapted to its function, and investigate coronary heart disease."),b("h3",{},"Controls"),b("table",{class:"compare"},b("tbody",{},e("Guided trip","Next / Previous buttons, or N and P keys. Drag the view or use the arrow keys to look around at each stop."),e("Free exploration","W A S D or arrow keys to move; R / Space up; F / C down; hold Shift to go faster."),e("Looking around","Click the view to lock the mouse (Esc releases it), or drag with the mouse. Keyboard: I J K L."),e("Hotspots","Select a glowing + marker. With the mouse locked, aim at it and press E."),e("Other keys","G switch mode \xB7 M map \xB7 H help \xB7 Esc close a panel or release the mouse."))),b("h3",{},"Reading what you see"),b("ul",{},b("li",{},"Bright red cells = oxygenated blood; dark red cells = deoxygenated blood. Blood is never blue \u2013 blue appears only on the schematic map as a colour code."),b("li",{},"Glowing blue-white and amber dots show the direction oxygen and carbon dioxide diffuse. They are illustrative \u2013 real molecules are invisible."),b("li",{},"Nothing is to scale. Blood cells are drawn hugely enlarged so you can see them; vessels and chambers are simplified."),b("li",{},"Items tagged \u201CBeyond GCSE\u201D give extra names or detail that you do not need to learn for the exam.")),b("h3",{},"Saving"),b("p",{},"Progress saves automatically in this browser on this device. Use the journal\u2019s \u201CExport / print report\u201D to keep a copy or hand in your work."),b("div",{class:"row"},b("button",{class:"btn",onclick:()=>this.openIntro()},"Show the mission briefing again")));yn({title:"Help & controls",content:t})}openSettings(){let e=this.settings,t=(l,c,h)=>{let f=b("input",{type:"checkbox",class:"switch",id:"set-"+l});return f.checked=!!e.get(l),f.addEventListener("change",()=>e.set(l,f.checked)),b("div",{class:"set-row"},b("label",{for:"set-"+l},c,h?b("small",{},h):null),f)},n=(l,c,h,f,d,u=m=>m)=>{let m=b("span",{class:"muted"},u(e.get(l))),x=b("input",{type:"range",min:h,max:f,step:d,value:e.get(l),id:"set-"+l});return x.addEventListener("input",()=>{e.set(l,Number(x.value)),m.textContent=u(Number(x.value))}),b("div",{class:"set-row"},b("label",{for:"set-"+l},c,b("small",{},m)),x)},s=b("select",{id:"set-quality"},...[["auto","Automatic"],["high","High"],["low","Low (older laptops)"]].map(([l,c])=>b("option",{value:l},c)));s.value=e.get("quality"),s.addEventListener("change",()=>{e.set("quality",s.value),Lt("Graphics quality changes after the page reloads \u2013 your progress is saved.","info"),r.hidden=!1});let r=b("button",{class:"btn primary",hidden:!0,onclick:()=>location.reload()},"Reload now"),a=b("input",{type:"text",id:"set-name",value:this.store.data.name||"",maxlength:60,placeholder:"Your name (for the certificate)",style:{width:"100%",background:"#0b141d",border:"1px solid #33485c",borderRadius:"8px",padding:"6px 8px"}});a.addEventListener("input",()=>{this.store.data.name=a.value,this.store.save()});let o=b("div",{class:"settings-grid"},b("div",{class:"set-row"},b("label",{for:"set-quality"},"Graphics quality",b("small",{},`Currently running: ${this.world.qualityName}. Low reduces cells, detail and resolution.`)),b("div",{},s,r)),t("reducedMotion","Reduced motion","Fades instead of flights, gentler heartbeat movement."),t("mouseLock","Use mouse lock in free exploration","Turn off to look around by dragging instead."),n("sensitivity","Look sensitivity",.3,2.5,.1,l=>l.toFixed(1)+"\xD7"),t("invertY","Invert vertical look"),n("moveSpeed","Movement speed (free exploration)",1,10,.5),n("flightSpeed","Guided travel speed",4,16,1),n("bpm","Heart rate (beats per minute)",40,140,5,l=>`${l} bpm${l>=100?" \u2013 like during exercise":""}`),t("showMolecules","Show illustrative O\u2082 / CO\u2082 particles"),n("volume","Sound volume",0,1,.05,l=>Math.round(l*100)+"%"),t("autoNarrate","Read information cards aloud automatically","Uses your browser\u2019s built-in voice."),t("largeText","Larger text"),t("dyslexia","Dyslexia-friendly display","Wider letter and line spacing, cream-tinted panels."),b("div",{class:"set-row"},b("label",{for:"set-name"},"Name for certificate & report"),a),b("div",{class:"set-row"},b("span",{},"Reset all progress",b("small",{},"Deletes discoveries, answers and journal entries in this browser.")),b("button",{class:"btn",onclick:()=>{confirm("Delete all expedition progress on this device? This cannot be undone.")&&(this.store.reset(),location.reload())}},"Reset\u2026")));yn({title:"Settings",content:o})}openIntro(){let e=b("input",{type:"text",value:this.store.data.name||"",maxlength:60,"aria-label":"Your name (optional)",placeholder:"Your name (optional, for your certificate)",style:{width:"100%",background:"#0b141d",border:"1px solid #33485c",borderRadius:"8px",padding:"8px 10px"}}),t,n=r=>{this.store.data.name=e.value,this.store.data.introSeen=!0,this.store.save(),t.close(),this.setMode(r),r==="guided"&&Lt("Press \u201CNext\u201D to follow the blood. Select glowing + markers to investigate.","info",6e3)},s=b("div",{},b("div",{class:"intro-hero"},b("p",{style:{margin:0,fontSize:"1.1rem"}},b("strong",{},"Mission briefing. "),"You have been miniaturised to smaller than a red blood cell and injected into a vein in the leg."),b("p",{},"Your task: travel all the way round the double circulatory system, investigate how each structure is adapted to its function, and find out how coronary heart disease affects the heart.")),b("ul",{},b("li",{},"11 environments grouped into 9 checkpoints, from the vena cava to the capillaries of a working muscle."),b("li",{},"Discover glowing hotspots, record observations in your field journal and complete three investigations."),b("li",{},"Earn badges for understanding \u2013 take your time.")),e,b("div",{class:"intro-modes"},b("button",{class:"mode-card",onclick:()=>n("guided")},b("strong",{},"Guided field trip \u2192"),"Travel automatically between stops. Pause, look around and investigate at each one. Recommended first."),b("button",{class:"mode-card",onclick:()=>n("free")},b("strong",{},"Free exploration \u2192"),"Fly yourself with the keyboard and mouse. Valves only let you travel in the direction of blood flow!")),b("p",{class:"small muted"},"Comfort: if motion makes you feel unwell, turn on \u201CReduced motion\u201D in Settings. Nothing in this model is to scale; colours of blood are explained in Help."));t=yn({title:"Bloodstream Expedition",content:s,onClose:()=>{this.store.data.introSeen=!0,this.store.save()}})}frame(e,t){this.nav.update(e),this.world.update(e,t,this.camera.position,this.nav.track,this.settings.data);let n=this.hotspots.update(t,this.nav.track),s=document.getElementById("interact-prompt");this.nav.locked&&n?(s.hidden=!1,s.textContent=`Press E to examine: ${n.def.title}`):s.hidden||(s.hidden=!0),this.minimap.update(this.nav.track);let r=this.world.regionName(this.nav.track);if(r!==this.lastRegion){this.lastRegion=r;let a=ip[r]||ip.vc;document.getElementById("loc-name").textContent=a.name,document.getElementById("loc-circuit").textContent=a.circuit;let o=document.getElementById("loc-blood");o.textContent=n_[a.blood],o.className="chip blood "+(a.blood==="oxy"||a.blood==="unloading"?"oxy":"deoxy"),document.getElementById("legend").hidden=!(["lung","syscap","myo"].includes(r)&&this.settings.get("showMolecules"))}this.audio.update(r,Tt),e>0&&(this.fpsSamples.push(1/e),this.fpsSamples.length>240&&this.fpsSamples.shift(),!this.lowFpsWarned&&this.world.qualityName==="high"&&this.fpsSamples.length===240&&this.fpsSamples.reduce((o,l)=>o+l,0)/240<24&&(this.lowFpsWarned=!0,Lt(b("span",{},"Running slowly? ",b("button",{class:"btn small",onclick:()=>{this.settings.set("quality","low"),location.reload()}},"Switch to low graphics")),"warn",12e3)))}};var zi=i=>document.getElementById(i);function Ea(i,e,t=[]){let n=zi("fatal");n.hidden=!1,n.innerHTML="";let s=document.createElement("div");s.className="fatal-box",s.innerHTML=`<h2>${i}</h2><p>${e}</p>${t.length?`<ul>${t.map(r=>`<li>${r}</li>`).join("")}</ul>`:""}
    <p><button class="btn primary" onclick="location.reload()">Try again</button></p>`,n.append(s),zi("loading").classList.add("done")}function i_(){try{let i=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(i.getContext("webgl2")||i.getContext("webgl")))}catch{return!1}}function s_(i,e){if(i==="high"||i==="low")return i;let t=e.getContext(),n=navigator.hardwareConcurrency||4,r=/Mobi|Android|iPad|iPhone/i.test(navigator.userAgent)||n<=2||e.capabilities.maxTextureSize<8192;try{let a=t.getExtension("WEBGL_debug_renderer_info"),o=a?String(t.getParameter(a.UNMASKED_RENDERER_WEBGL)):"";/SwiftShader|llvmpipe|Software|Basic Render/i.test(o)&&(r=!0)}catch{}return r?"low":"high"}async function sp(){let i=zi("load-fill"),e=zi("load-msg"),t=(p,v)=>{i.style.width=Math.round(p*100)+"%",v&&(e.textContent=v)};if(window.addEventListener("error",p=>{rp?console.error(p.error||p.message):Ea("Something went wrong while starting the expedition",`Error: ${String(p.message||p.error||"unknown")}`,["Reload the page.","Try a different up-to-date browser (Chrome, Edge, Firefox or Safari)."])}),location.protocol==="file:"&&console.info("Running from a local file."),!i_()){Ea("3D graphics (WebGL) are not available","This expedition needs WebGL, which lets the browser draw 3D graphics. Your browser or device has it switched off or does not support it.",["Use an up-to-date version of Chrome, Edge, Firefox or Safari.","In Chrome/Edge, check Settings \u2192 System \u2192 \u201CUse graphics acceleration when available\u201D is switched on.","Ask your IT technician whether hardware acceleration is disabled on school computers."]);return}let n=new Xl,s=new $l;t(.02,"Preparing miniaturisation chamber\u2026");let r;try{r=new nr({canvas:zi("scene"),antialias:!1,powerPreference:"high-performance"})}catch{Ea("Could not start 3D graphics","The browser refused to create a WebGL context. This can happen if the graphics driver is blocked or too many 3D pages are open.",["Close other tabs that use 3D graphics and reload.","Restart the browser.","Try another browser."]);return}let a=s_(n.get("quality"),r),o=Xh[a];r.setPixelRatio(Math.min(window.devicePixelRatio||1,o.pixelRatio)),r.setSize(window.innerWidth,window.innerHeight,!1),r.outputColorSpace=It,r.toneMapping=oa,r.toneMappingExposure=1.15;let l=new Ji,c=new Wt(70,window.innerWidth/window.innerHeight,.03,220);l.add(c);let h=new Wl(l,c,a);h.renderScale=r.getPixelRatio();try{await h.build(t)}catch(p){console.error(p),Ea("The 3D environment could not be built",`Details: ${String(p&&p.message||p)}`,["Try the Low graphics setting: add <code>?quality=low</code> to the address and reload.","Reload the page."]);return}t(.96,"Opening the field journal\u2026");let f=new Yl(n),d=new ac({renderer:r,scene:l,camera:c,world:h,settings:n,store:s,audio:f});d.init(),window.__expedition=d;let u=()=>{r.setSize(window.innerWidth,window.innerHeight,!1),c.aspect=window.innerWidth/window.innerHeight,c.updateProjectionMatrix()};window.addEventListener("resize",u),r.domElement.addEventListener("webglcontextlost",p=>{p.preventDefault(),Ea("The graphics card stopped responding","The browser lost the 3D graphics context (this sometimes happens on busy or older computers). Your progress has been saved.",["Select \u201CTry again\u201D to reload.","If it keeps happening, choose Low graphics quality in Settings."])});let m=performance.now(),x=0,g=()=>{requestAnimationFrame(g);let p=performance.now(),v=Math.min(.05,(p-m)/1e3);m=p,x+=v;try{d.frame(v,x),r.render(l,c)}catch(S){g.errShown||(g.errShown=!0,console.error(S))}};t(1,"Ready."),rp=!0,zi("app").removeAttribute("aria-hidden"),setTimeout(()=>zi("loading").classList.add("done"),150),setTimeout(()=>zi("loading").remove(),900),g()}var rp=!1;try{let i=new URLSearchParams(location.search).get("quality");(i==="low"||i==="high")&&localStorage.setItem("bloodstreamExpedition.settings.v1",JSON.stringify({...JSON.parse(localStorage.getItem("bloodstreamExpedition.settings.v1")||"{}"),quality:i}))}catch{}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",sp):sp();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
//# sourceMappingURL=app.js.map
