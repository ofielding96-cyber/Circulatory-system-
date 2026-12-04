(()=>{var _u=0,ch=1,bu=2;var _a=1,wu=2,hr=3,Ln=0,ln=1,Nt=2,ys=0,qi=1,ba=2,hh=3,dh=4,Mu=5;var xs=100,Su=101,Eu=102,Tu=103,Au=104,Ru=200,Cu=201,Iu=202,Pu=203,uh=204,fh=205,Lu=206,Nu=207,Du=208,ku=209,Uu=210,Fu=211,Ou=212,Bu=213,Hu=214,bo=0,wo=1,Mo=2,$s=3,So=4,Eo=5,To=6,Ao=7,ph=0,zu=1,Vu=2,ii=0,mh=1,gh=2,vh=3,yh=4,xh=5,_h=6,wa=7;var bh=300,_s=301,dr=302,sl=303,rl=304,cs=1e3,Yn=1001,Ro=1002,Yt=1003,Gu=1004;var Ma=1005;var an=1006,al=1007;var wi=1008;var fn=1009,wh=1010,Mh=1011,ur=1012,ol=1013,Gn=1014,Nn=1015,Wn=1016,ll=1017,cl=1018,bs=1020,Sh=35902,Eh=35899,Th=1021,Ah=1022,qn=1023,vi=1026,Mi=1027,hl=1028,dl=1029,Xi=1030,ul=1031;var fl=1033,Sa=33776,Ea=33777,Ta=33778,Aa=33779,pl=35840,ml=35841,gl=35842,vl=35843,yl=36196,xl=37492,_l=37496,bl=37488,wl=37489,Ra=37490,Ml=37491,Sl=37808,El=37809,Tl=37810,Al=37811,Rl=37812,Cl=37813,Il=37814,Pl=37815,Ll=37816,Nl=37817,Dl=37818,kl=37819,Ul=37820,Fl=37821,Ol=36492,Bl=36494,Hl=36495,zl=36283,Vl=36284,Ca=36285,Gl=36286;var Gr=2300,Co=2301,xo=2302,Kc=2303,jc=2400,Qc=2401,eh=2402;var Wu=3200;var Wl=0,qu=1,Si="",kt="srgb",Wr="srgb-linear",qr="linear",vt="srgb";var _o=7680;var Xu=519,$u=512,Yu=513,Zu=514,Rh=515,Ju=516,Ku=517,Ch=518,Ih=519,Ph=35044,ws=35048;var Lh="300 es",Cn=2e3,Ys=2001;function zp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){let i=Xr("canvas");return i.style.display="block",i}var Nd={},Zs=null;function $r(...i){let e="THREE."+i.shift();Zs?Zs("log",e,...i):console.log(e,...i)}function Qu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=Qu(i);let e="THREE."+i.shift();if(Zs)Zs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=Qu(i);let e="THREE."+i.shift();if(Zs)Zs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Or(...i){let e=i.join(" ");e in Nd||(Nd[e]=!0,We(...i))}function ef(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var tf={[bo]:bo,[Mo]:To,[So]:So,[$s]:Eo,[wo]:wo,[To]:Mo,[Ao]:Ao,[Eo]:$s},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,Br=Math.PI/180,Js=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Nh(i,e){return(i%e+e)%e}function Gp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Wp(i,e,t){return i!==e?(t-i)/(e-i):0}function Hr(i,e,t){return(1-t)*i+t*e}function qp(i,e,t,n){return Hr(i,e,1-Math.exp(-t*n))}function Xp(i,e=1){return e-Math.abs(Nh(i,e*2)-e)}function $p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Yp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Jp(i,e){return i+Math.random()*(e-i)}function Kp(i){return i*(.5-Math.random())}function jp(i){i!==void 0&&(Dd=i);let e=Dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qp(i){return i*Br}function em(i){return i*Js}function tm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function nm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Dh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function im(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kh(i,e){if(e.constructor===Float32Array)return i;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Uh(i,e){if(e.constructor===Float32Array)return i;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Xl={DEG2RAD:Br,RAD2DEG:Js,generateUUID:Ei,clamp:it,euclideanModulo:Nh,mapLinear:Gp,inverseLerp:Wp,lerp:Hr,damp:qp,pingpong:Xp,smoothstep:$p,smootherstep:Yp,randInt:Zp,randFloat:Jp,randFloatSpread:Kp,seededRandom:jp,degToRad:Qp,radToDeg:em,isPowerOfTwo:tm,ceilPowerOfTwo:nm,floorPowerOfTwo:Dh,setQuaternionFromProperEuler:im,normalize:Uh,denormalize:kh},Vh=class Vh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vh.prototype.isVector2=!0;var se=Vh,Ut=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*v;m<0&&(u=-u,d=-d,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),M=Math.sin(x);p=Math.sin(p*x)/M,o=Math.sin(o*x)/M,l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+v*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-o*d,e[t+2]=c*g+h*d+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gh=class Gh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gh.prototype.isVector3=!0;var I=Gh,Tc=new I,kd=new Ut,Wh=class Wh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],M=s[4],b=s[7],E=s[2],S=s[5],y=s[8];return r[0]=a*v+o*x+l*E,r[3]=a*m+o*M+l*S,r[6]=a*p+o*b+l*y,r[1]=c*v+h*x+f*E,r[4]=c*m+h*M+f*S,r[7]=c*p+h*b+f*y,r[2]=u*v+d*x+g*E,r[5]=u*m+d*M+g*S,r[8]=u*p+d*b+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(e,t)),this}rotate(e){return Or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-e)),this}translate(e,t){return Or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wh.prototype.isMatrix3=!0;var Ze=Wh,Ac=new Ze,Ud=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){let i={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wr]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var dt=sm();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,Io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=Xr("canvas")),Rs.width=e.width,Rs.height=e.height;let s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rm=0,Ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rc(s[a].image)):r.push(Rc(s[a]))}else r=Rc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Rc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var am=0,Cc=new I,on=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=an,a=wi,o=qn,l=fn,c=i.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Ei(),this.name="",this.source=new Ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cs:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cs:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=bh;on.DEFAULT_ANISOTROPY=1;var qh=class qh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(d+1)/2,E=(p+1)/2,S=(h+u)/4,y=(f+v)/4,w=(g+m)/4;return M>b&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=y/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=y/r,s=w/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qh.prototype.isVector4=!0;var _t=qh,Po=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ks(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yr=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var il=class il{constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new il().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,g=o*h,v=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,v=c*f;t[0]=u+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,v=c*f;t[0]=u-v*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,g=o*h,v=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(om,e,lm)}lookAt(e,t,n){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ni.crossVectors(n,gn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ni.crossVectors(n,gn)),Ni.normalize(),Va.crossVectors(gn,Ni),s[0]=Ni.x,s[4]=Va.x,s[8]=gn.x,s[1]=Ni.y,s[5]=Va.y,s[9]=gn.y,s[2]=Ni.z,s[6]=Va.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],M=n[7],b=n[11],E=n[15],S=s[0],y=s[4],w=s[8],C=s[12],R=s[1],N=s[5],k=s[9],H=s[13],L=s[2],F=s[6],z=s[10],B=s[14],$=s[3],V=s[7],G=s[11],W=s[15];return r[0]=a*S+o*R+l*L+c*$,r[4]=a*y+o*N+l*F+c*V,r[8]=a*w+o*k+l*z+c*G,r[12]=a*C+o*H+l*B+c*W,r[1]=h*S+f*R+u*L+d*$,r[5]=h*y+f*N+u*F+d*V,r[9]=h*w+f*k+u*z+d*G,r[13]=h*C+f*H+u*B+d*W,r[2]=g*S+v*R+m*L+p*$,r[6]=g*y+v*N+m*F+p*V,r[10]=g*w+v*k+m*z+p*G,r[14]=g*C+v*H+m*B+p*W,r[3]=x*S+M*R+b*L+E*$,r[7]=x*y+M*N+b*F+E*V,r[11]=x*w+M*k+b*z+E*G,r[15]=x*C+M*H+b*B+E*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15],x=l*d-c*u,M=o*d-c*f,b=o*u-l*f,E=a*d-c*h,S=a*u-l*h,y=a*f-o*h;return t*(v*x-m*M+p*b)-n*(g*x-m*E+p*S)+s*(g*M-v*E+p*y)-r*(g*b-v*S+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=t*o-n*a,M=t*l-s*a,b=t*c-r*a,E=n*l-s*o,S=n*c-r*o,y=s*c-r*l,w=h*v-f*g,C=h*m-u*g,R=h*p-d*g,N=f*m-u*v,k=f*p-d*v,H=u*p-d*m,L=x*H-M*k+b*N+E*R-S*C+y*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return e[0]=(o*H-l*k+c*N)*F,e[1]=(s*k-n*H-r*N)*F,e[2]=(v*y-m*S+p*E)*F,e[3]=(u*S-f*y-d*E)*F,e[4]=(l*R-a*H-c*C)*F,e[5]=(t*H-s*R+r*C)*F,e[6]=(m*b-g*y-p*M)*F,e[7]=(h*y-u*b+d*M)*F,e[8]=(a*k-o*R+c*w)*F,e[9]=(n*R-t*k-r*w)*F,e[10]=(g*S-v*b+p*x)*F,e[11]=(f*b-h*S-d*x)*F,e[12]=(o*C-a*N-l*w)*F,e[13]=(t*N-n*C+s*w)*F,e[14]=(v*M-g*E-m*x)*F,e[15]=(h*E-f*M+u*x)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,v=a*h,m=a*f,p=o*f,x=l*c,M=l*h,b=l*f,E=n.x,S=n.y,y=n.z;return s[0]=(1-(v+p))*E,s[1]=(d+b)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(u+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+M)*y,s[9]=(m-x)*y,s[10]=(1-(u+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),l=Cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,h=1/o,f=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,t.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Cn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Cn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ys)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Cn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Cn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ys)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};il.prototype.isMatrix4=!0;var at=il,Cs=new I,Fn=new at,om=new I(0,0,0),lm=new I(1,1,1),Ni=new I,Va=new I,gn=new I,Od=new at,Bd=new Ut,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Od,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cm=0,Hd=new I,Is=new Ut,hi=new at,Ga=new I,Ar=new I,hm=new I,dm=new Ut,zd=new I(1,0,0),Vd=new I(0,1,0),Gd=new I(0,0,1),Wd={type:"added"},um={type:"removed"},Ps={type:"childadded",child:null},Ic={type:"childremoved",child:null},yt=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new zn,n=new Ut,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Ze}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(zd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Gd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ga.copy(e):Ga.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Ar,Ga,this.up):hi.lookAt(Ga,Ar,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(hi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wd),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(um),Ic.child=e,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wd),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yt.DEFAULT_UP=new I(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Et=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},fm={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function Pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Nh(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pc(a,r,e+1/3),this.g=Pc(a,r,e),this.b=Pc(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=nf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return dt.workingToColorSpace(tn.copy(this),e),Math.round(it(tn.r*255,0,255))*65536+Math.round(it(tn.g*255,0,255))*256+Math.round(it(tn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=kt){dt.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Wa);let n=Hr(Di.h,Wa.h,t),s=Hr(Di.s,Wa.s,t),r=Hr(Di.l,Wa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ce;Ce.NAMES=nf;var Jr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var hs=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new I,di=new I,Lc=new I,ui=new I,Ls=new I,Ns=new I,qd=new I,Nc=new I,Dc=new I,kc=new I,Uc=new _t,Fc=new _t,Oc=new _t,mi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),di.subVectors(n,t),Lc.subVectors(e,t);let a=On.dot(On),o=On.dot(di),l=On.dot(Lc),c=di.dot(di),h=di.dot(Lc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Uc.setScalar(0),Fc.setScalar(0),Oc.setScalar(0),Uc.fromBufferAttribute(e,t),Fc.fromBufferAttribute(e,n),Oc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Uc,r.x),a.addScaledVector(Fc,r.y),a.addScaledVector(Oc,r.z),a}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),di.subVectors(e,t),On.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),di.subVectors(this.a,this.b),On.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ls.subVectors(s,n),Ns.subVectors(r,n),Nc.subVectors(e,n);let l=Ls.dot(Nc),c=Ns.dot(Nc);if(l<=0&&c<=0)return t.copy(n);Dc.subVectors(e,s);let h=Ls.dot(Dc),f=Ns.dot(Dc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ls,a);kc.subVectors(e,r);let d=Ls.dot(kc),g=Ns.dot(kc);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ns,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return qd.subVectors(r,s),o=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(qd,o);let p=1/(m+v+u);return a=v*p,o=u*p,t.copy(n).addScaledVector(Ls,a).addScaledVector(Ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),Xa.subVectors(this.max,Rr),Ds.subVectors(e.a,Rr),ks.subVectors(e.b,Rr),Us.subVectors(e.c,Rr),ki.subVectors(ks,Ds),Ui.subVectors(Us,ks),rs.subVectors(Ds,Us);let t=[0,-ki.z,ki.y,0,-Ui.z,Ui.y,0,-rs.z,rs.y,ki.z,0,-ki.x,Ui.z,0,-Ui.x,rs.z,0,-rs.x,-ki.y,ki.x,0,-Ui.y,Ui.x,0,-rs.y,rs.x,0];return!Bc(t,Ds,ks,Us,Xa)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,Ds,ks,Us,Xa))?!1:($a.crossVectors(ki,Ui),t=[$a.x,$a.y,$a.z],Bc(t,Ds,ks,Us,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new I,new I,new I,new I,new I,new I,new I,new I],Bn=new I,qa=new Kn,Ds=new I,ks=new I,Us=new I,ki=new I,Ui=new I,rs=new I,Rr=new I,Xa=new I,$a=new I,as=new I;function Bc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){as.fromArray(i,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=e.dot(as),c=t.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zt=new I,Ya=new se,pm=0,bt=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ph,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uh(e,this.array)}};var Kr=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jr=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},mm=new Kn,Cr=new I,Hc=new I,jn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(Hc)),this.expandByPoint(Cr.copy(e.center).sub(Hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gm=0,Rn=new at,zc=new yt,Fs=new I,vn=new Kn,Ir=new Kn,Xt=new I,ot=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zp(e)?jr:Kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(vn.min,Ir.min),vn.expandByPoint(Xt),Xt.addVectors(vn.max,Ir.max),vn.expandByPoint(Xt)):(vn.expandByPoint(Ir.min),vn.expandByPoint(Ir.max))}vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xt.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(e,c),Xt.add(Fs)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new I,l[C]=new I;let h=new I,f=new I,u=new I,d=new se,g=new se,v=new se,m=new I,p=new I;function x(C,R,N){c[C]=c[R]=c[N]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),d.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),f.sub(h),u.sub(h),g.sub(d),v.sub(d);let k=1/(g.x*v.y-v.x*g.y);isFinite(k)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(k),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(k),o[C].add(m),o[R].add(m),o[N].add(m),l[C].add(p),l[R].add(p),l[N].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,R=M.length;C<R;++C){let N=M[C],k=N.start,H=N.count;for(let L=k,F=k+H;L<F;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new I,E=new I,S=new I,y=new I;function w(C){S.fromBufferAttribute(s,C),y.copy(S);let R=o[C];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),E.crossVectors(y,R);let k=E.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,k)}for(let C=0,R=n.count;C<R;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,f=new I;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new bt(u,h,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ph,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Xd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var rn=new I,Qs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ql(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uh(e,this.data.array)}},Vc=new I,vm=new I,ym=new Ze,Hn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vc.subVectors(n,t).cross(vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ym.getNormalMatrix(e),s=this.coplanarPoint(Vc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xm=0,Vn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=qi,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=fh,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Oi=class extends Vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Os,Pr=new I,Bs=new I,Hs=new I,zs=new se,Lr=new se,sf=new at,Za=new I,Nr=new I,Ja=new I,$d=new se,Gc=new se,Yd=new se,ds=class extends yt{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qr(t,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new Qs(n,3,0,!1)),Os.setAttribute("uv",new Qs(n,2,3,!1))}this.geometry=Os,this.material=e,this.center=new se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),sf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-Hs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ka(Za.set(-.5,-.5,0),Hs,a,Bs,s,r),Ka(Nr.set(.5,-.5,0),Hs,a,Bs,s,r),Ka(Ja.set(.5,.5,0),Hs,a,Bs,s,r),$d.set(0,0),Gc.set(1,0),Yd.set(1,1);let o=e.ray.intersectTriangle(Za,Nr,Ja,!1,Pr);if(o===null&&(Ka(Nr.set(-.5,.5,0),Hs,a,Bs,s,r),Gc.set(0,1),o=e.ray.intersectTriangle(Za,Ja,Nr,!1,Pr),o===null))return;let l=e.ray.origin.distanceTo(Pr);l<e.near||l>e.far||t.push({distance:l,point:Pr.clone(),uv:mi.getInterpolation(Pr,Za,Nr,Ja,$d,Gc,Yd,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ka(i,e,t,n,s,r){zs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Lr.x=r*zs.x-s*zs.y,Lr.y=s*zs.x+r*zs.y):Lr.copy(zs),i.copy(e),i.x+=Lr.x,i.y+=Lr.y,i.applyMatrix4(sf)}var pi=new I,Wc=new I,ja=new I,Qa=new I,er=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wc.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),Qa.copy(this.origin).sub(Wc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ja),o=Qa.dot(this.direction),l=-Qa.dot(ja),c=Qa.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wc).addScaledVector(ja,u),d}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,M=n.z-a.z,b=Math.abs(l),E=Math.abs(c),S=Math.abs(h),y,w,C,R,N,k,H,L,F,z,B,$;if(b>=E&&b>=S?(C=l,k=f,F=g,$=p,l>=0?(y=c,w=h,R=u,N=d,H=v,L=m,z=x,B=M):(y=h,w=c,R=d,N=u,H=m,L=v,z=M,B=x)):E>=S?(C=c,k=u,F=v,$=x,c>=0?(y=h,w=l,R=d,N=f,H=m,L=g,z=M,B=p):(y=l,w=h,R=f,N=d,H=g,L=m,z=p,B=M)):(C=h,k=d,F=m,$=M,h>=0?(y=l,w=c,R=f,N=u,H=g,L=v,z=p,B=x):(y=c,w=l,R=u,N=f,H=v,L=g,z=x,B=p)),C===0)return null;let V=y/C,G=w/C,W=1/C,ae=R-V*k,Ee=N-G*k,Z=H-V*F,re=L-G*F,ue=z-V*$,_e=B-G*$,ce=ue*re-_e*Z,ke=ae*_e-Ee*ue,Je=Z*Ee-re*ae;if(s){if(ce<0||ke<0||Je<0)return null}else if((ce<0||ke<0||Je<0)&&(ce>0||ke>0||Je>0))return null;let He=ce+ke+Je;if(He===0)return null;let Ye=W*(ce*k+ke*F+Je*$);return(He>0?Ye<0:Ye>0)?null:this.at(Ye/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zd=new at,os=new er,eo=new jn,Jd=new I,to=new I,no=new I,io=new I,qc=new I,so=new I,Kd=new I,ro=new I,Oe=class extends yt{constructor(e=new ot,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){so.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(qc.fromBufferAttribute(f,e),a?so.addScaledVector(qc,h):so.addScaledVector(qc.sub(t),h))}t.add(so)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(eo.containsPoint(os.origin)===!1&&(os.intersectSphere(eo,Jd)===null||os.origin.distanceToSquared(Jd)>(e.far-e.near)**2))&&(Zd.copy(r).invert(),os.copy(e.ray).applyMatrix4(Zd),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=x,E=M;b<E;b+=3){let S=o.getX(b),y=o.getX(b+1),w=o.getX(b+2);s=ao(this,p,e,n,c,h,f,S,y,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);s=ao(this,a,e,n,c,h,f,x,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=x,E=M;b<E;b+=3){let S=b,y=b+1,w=b+2;s=ao(this,p,e,n,c,h,f,S,y,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=m,M=m+1,b=m+2;s=ao(this,a,e,n,c,h,f,x,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function _m(i,e,t,n,s,r,a,o){let l;if(e.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ln,o),l===null)return null;ro.copy(o),ro.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ro);return c<t.near||c>t.far?null:{distance:c,point:ro.clone(),object:i}}function ao(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,to),i.getVertexPosition(l,no),i.getVertexPosition(c,io);let h=_m(i,e,t,n,to,no,io,Kd);if(h){let f=new I;mi.getBarycoord(Kd,to,no,io,f),s&&(h.uv=mi.getInterpolatedAttribute(s,o,l,c,f,new se)),r&&(h.uv1=mi.getInterpolatedAttribute(r,o,l,c,f,new se)),a&&(h.normal=mi.getInterpolatedAttribute(a,o,l,c,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};mi.getNormal(to,no,io,u.normal),h.face=u,h.barycoord=f}return h}var ea=class extends on{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Yt,h=Yt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vs=new at,jd=new at,oo=[],Qd=new Kn,bm=new at,Dr=new Oe,kr=new jn,yi=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Qd.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Qd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),kr.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),jd.multiplyMatrices(n,Vs),Dr.matrixWorld=jd,Dr.raycast(e,oo);for(let a=0,o=oo.length;a<o;a++){let l=oo[a];l.instanceId=r,l.object=this,t.push(l)}oo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(s*this.count),s,this.count,hl,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ls=new jn,wm=new se(.5,.5),lo=new I,Bi=class{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],M=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,p-g,E-x).normalize(),s[1].setComponents(c+a,d+h,p+g,E+x).normalize(),s[2].setComponents(c+o,d+f,p+v,E+M).normalize(),s[3].setComponents(c-o,d-f,p-v,E-M).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,d-u,p-m,E-b).normalize();else if(s[4].setComponents(c-l,d-u,p-m,E-b).normalize(),t===Cn)s[5].setComponents(c+l,d+u,p+m,E+b).normalize();else if(t===Ys)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=wm.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(lo.x=s.normal.x>0?e.max.x:e.min.x,lo.y=s.normal.y>0?e.max.y:e.min.y,lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eu=new at,No=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(eu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hi=class extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Do=new I,ko=new I,tu=new at,Ur=new er,co=new jn,Xc=new I,nu=new I,tr=class extends yt{constructor(e=new ot,t=new Hi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Do.fromBufferAttribute(t,s-1),ko.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Do.distanceTo(ko);e.setAttribute("lineDistance",new qe(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,e.ray.intersectsSphere(co)===!1)return;tu.copy(s).invert(),Ur.copy(e.ray).applyMatrix4(tu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=h.getX(v),x=h.getX(v+1),M=ho(this,e,Ur,l,p,x,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),p=ho(this,e,Ur,l,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=ho(this,e,Ur,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=ho(this,e,Ur,l,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ho(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Do.fromBufferAttribute(o,s),ko.fromBufferAttribute(o,r),t.distanceSqToSegment(Do,ko,Xc,nu)>n)return;Xc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xc);if(!(c<e.near||c>e.far))return{distance:c,point:nu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var iu=new I,su=new I,ta=class extends tr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)iu.fromBufferAttribute(t,s),su.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+iu.distanceTo(su);e.setAttribute("lineDistance",new qe(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Uo=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ru=new at,th=new er,uo=new jn,fo=new I,na=class extends yt{constructor(e=new ot,t=new Uo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,e.ray.intersectsSphere(uo)===!1)return;ru.copy(s).invert(),th.copy(e.ray).applyMatrix4(ru);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,v=d;g<v;g++){let m=c.getX(g);fo.fromBufferAttribute(f,m),au(fo,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,v=d;g<v;g++)fo.fromBufferAttribute(f,g),au(fo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function au(i,e,t,n,s,r,a){let o=th.distanceSqToPoint(i);if(o<t){let l=new I;th.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ia=class extends on{constructor(e=[],t=_s,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},us=class extends on{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends on{constructor(e,t,n=Gn,s,r,a,o=Yt,l=Yt,c,h=vi,f=1){if(h!==vi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends xi{constructor(e,t=Gn,n=_s,s,r,a=Yt,o=Yt,l,c=vi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ra=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ei=class i extends ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2));function g(v,m,p,x,M,b,E,S,y,w,C){let R=b/y,N=E/w,k=b/2,H=E/2,L=S/2,F=y+1,z=w+1,B=0,$=0,V=new I;for(let G=0;G<z;G++){let W=G*N-H;for(let ae=0;ae<F;ae++){let Ee=ae*R-k;V[v]=Ee*x,V[m]=W*M,V[p]=L,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[p]=S>0?1:-1,h.push(V.x,V.y,V.z),f.push(ae/y),f.push(1-G/w),B+=1}}for(let G=0;G<w;G++)for(let W=0;W<y;W++){let ae=u+W+F*G,Ee=u+W+F*(G+1),Z=u+(W+1)+F*(G+1),re=u+(W+1)+F*G;l.push(ae,Ee,re),l.push(Ee,Z,re),$+=6}o.addGroup(d,$,C),d+=$,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var nr=class i extends ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xn=class i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,v=[],m=n/2,p=0;x(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new qe(f,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(d,2));function x(){let b=new I,E=new I,S=0,y=(t-e)/n;for(let w=0;w<=r;w++){let C=[],R=w/r,N=R*(t-e)+e;for(let k=0;k<=s;k++){let H=k/s,L=H*l+o,F=Math.sin(L),z=Math.cos(L);E.x=N*F,E.y=-R*n+m,E.z=N*z,f.push(E.x,E.y,E.z),b.set(F,y,z).normalize(),u.push(b.x,b.y,b.z),d.push(H,1-R),C.push(g++)}v.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let R=v[C][w],N=v[C+1][w],k=v[C+1][w+1],H=v[C][w+1];(e>0||C!==0)&&(h.push(R,N,H),S+=3),(t>0||C!==r-1)&&(h.push(N,k,H),S+=3)}c.addGroup(p,S,0),p+=S}function M(b){let E=g,S=new se,y=new I,w=0,C=b===!0?e:t,R=b===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),g++;let N=g;for(let k=0;k<=s;k++){let L=k/s*l+o,F=Math.cos(L),z=Math.sin(L);y.x=C*z,y.y=m*R,y.z=C*F,f.push(y.x,y.y,y.z),u.push(0,R,0),S.x=F*.5+.5,S.y=z*.5*R+.5,d.push(S.x,S.y),g++}for(let k=0;k<s;k++){let H=E+k,L=N+k;b===!0?h.push(L,L+1,H):h.push(L+1,L,H),w+=3}c.addGroup(p,w,b===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fs=class i extends xn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fo=class i extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new I,b=new I,E=new I;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],b),d(t[S+2],E),l(M,b,E,x)}function l(x,M,b,E){let S=E+1,y=[];for(let w=0;w<=S;w++){y[w]=[];let C=x.clone().lerp(b,w/S),R=M.clone().lerp(b,w/S),N=S-w;for(let k=0;k<=N;k++)k===0&&w===S?y[w][k]=C:y[w][k]=C.clone().lerp(R,k/N)}for(let w=0;w<S;w++)for(let C=0;C<2*(S-w)-1;C++){let R=Math.floor(C/2);C%2===0?(u(y[w][R+1]),u(y[w+1][R]),u(y[w][R])):(u(y[w][R+1]),u(y[w+1][R+1]),u(y[w+1][R]))}}function c(x){let M=new I;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(x),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let x=new I;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let b=m(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;a.push(b,1-E)}g(),f()}function f(){for(let x=0;x<a.length;x+=6){let M=a[x+0],b=a[x+2],E=a[x+4],S=Math.max(M,b,E),y=Math.min(M,b,E);S>.9&&y<.1&&(M<.2&&(a[x+0]+=1),b<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,M){let b=x*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function g(){let x=new I,M=new I,b=new I,E=new I,S=new se,y=new se,w=new se;for(let C=0,R=0;C<r.length;C+=9,R+=6){x.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),S.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),E.copy(x).add(M).add(b).divideScalar(3);let N=m(E);v(S,R+0,x,N),v(y,R+2,M,N),v(w,R+4,b,N)}}function v(x,M,b,E){E<0&&x.x===1&&(a[M]=x.x-1),b.x===0&&b.z===0&&(a[M]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new se:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new at;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(it(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(it(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oo=class extends ir{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ou=new I,lu=new I,$c=new Fh,Yc=new Fh,Zc=new Fh,Kt=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(lu.subVectors(s[0],s[1]).add(s[0]),c=lu);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ou.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ou),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),$c.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,v,m),Yc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,v,m),Zc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Yc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Zc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set($c.calc(l),Yc.calc(l),Zc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Mm(i,e){let t=1-i;return t*t*e}function Sm(i,e){return 2*(1-i)*i*e}function Em(i,e){return i*i*e}function zr(i,e,t,n){return Mm(i,e)+Sm(i,t)+Em(i,n)}function Tm(i,e){let t=1-i;return t*t*t*e}function Am(i,e){let t=1-i;return 3*t*t*i*e}function Rm(i,e){return 3*(1-i)*i*i*e}function Cm(i,e){return i*i*i*e}function Vr(i,e,t,n,s){return Tm(i,e)+Am(i,t)+Rm(i,n)+Cm(i,s)}var aa=class extends _n{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(e,s.x,r.x,a.x,o.x),Vr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends _n{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(e,s.x,r.x,a.x,o.x),Vr(e,s.y,r.y,a.y,o.y),Vr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends _n{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends _n{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends _n{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends _n{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y),zr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(cu(o,l.x,c.x,h.x,f.x),cu(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},zo=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:Kt,CubicBezierCurve:aa,CubicBezierCurve3:Bo,EllipseCurve:ir,LineCurve:oa,LineCurve3:Ho,QuadraticBezierCurve:la,QuadraticBezierCurve3:ca,SplineCurve:ha}),Vo=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new zo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},zi=class extends Vo{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oa(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new la(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new aa(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ir(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_i=class extends zi{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new zi().fromJSON(s))}return this}};function Im(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=rf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=km(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],g=i[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return da(r,a,t,o,l,c,0),a}function rf(i,e,t,n,s){let r;if(s===Xm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=hu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=hu(a/n|0,i[a],i[a+1],r);return r&&sr(r,r.next)&&(fa(r),r=r.next),r}function ps(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(sr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(fa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function da(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Hm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Lm(i,n,s,r):Pm(i)){e.push(l.i,i.i,c.i),fa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Nm(ps(i),e),da(i,e,t,n,s,r,2)):a===2&&Dm(i,e,t,n,s,r):da(ps(i),e,t,n,s,r,1);break}}}function Pm(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Fr(s,o,r,l,a,c,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,f,u),v=Math.max(o,l,c),m=Math.max(h,f,u),p=nh(d,g,e,t,n),x=nh(v,m,e,t,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=p&&b&&b.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Fr(o,h,l,f,c,u,M.x,M.y)&&Pt(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Fr(o,h,l,f,c,u,b.x,b.y)&&Pt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Fr(o,h,l,f,c,u,M.x,M.y)&&Pt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=x;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Fr(o,h,l,f,c,u,b.x,b.y)&&Pt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Nm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!sr(n,s)&&of(n,t,t.next,s)&&ua(n,s)&&ua(s,n)&&(e.push(n.i,t.i,s.i),fa(t),fa(t.next),t=i=s),t=t.next}while(t!==i);return ps(t)}function Dm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gm(a,o)){let l=lf(a,o);a=ps(a,a.next),l=ps(l,l.next),da(a,e,t,n,s,r,0),da(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function km(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=rf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Vm(c))}s.sort(Um);for(let r=0;r<s.length;r++)t=Fm(s[r],t);return t}function Um(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Fm(i,e){let t=Om(i,e);if(!t)return e;let n=lf(t,i);return ps(n,n.next),ps(t,t.next)}function Om(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(sr(i,t))return t;do{if(sr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&af(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ua(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Bm(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Bm(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function Hm(i,e,t,n){let s=i;do s.z===0&&(s.z=nh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zm(s)}function zm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function nh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Vm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function af(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Fr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&af(i,e,t,n,s,r,a,o)}function Gm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Wm(i,e)&&(ua(i,e)&&ua(e,i)&&qm(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||sr(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function sr(i,e){return i.x===e.x&&i.y===e.y}function of(i,e,t,n){let s=mo(Pt(i,e,t)),r=mo(Pt(i,e,n)),a=mo(Pt(t,n,i)),o=mo(Pt(t,n,e));return!!(s!==r&&a!==o||s===0&&po(i,t,e)||r===0&&po(i,n,e)||a===0&&po(t,i,n)||o===0&&po(t,e,n))}function po(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function mo(i){return i>0?1:i<0?-1:0}function Wm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&of(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ua(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function qm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lf(i,e){let t=ih(i.i,i.x,i.y),n=ih(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hu(i,e,t,n){let s=ih(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var sh=class{static triangulate(e,t,n=2){return Im(e,t,n)}},Zn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];du(e),uu(n,e);let a=e.length;t.forEach(du);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,uu(n,t[l]);let o=sh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function du(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function uu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var pa=class i extends ot{constructor(e=new _i([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:$m,M,b=!1,E,S,y,w;if(p){M=p.getSpacedPoints(h),b=!0,u=!1;let ne=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,ne),S=new I,y=new I,w=new I}u||(m=0,d=0,g=0,v=0);let C=o.extractPoints(c),R=C.shape,N=C.holes;if(!Zn.isClockWise(R)){R=R.reverse();for(let ne=0,ge=N.length;ne<ge;ne++){let fe=N[ne];Zn.isClockWise(fe)&&(N[ne]=fe.reverse())}}function H(ne){let fe=10000000000000001e-36,Ie=ne[0];for(let Se=1;Se<=ne.length;Se++){let Qe=Se%ne.length,Be=ne[Qe],rt=Be.x-Ie.x,lt=Be.y-Ie.y,mt=rt*rt+lt*lt,O=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ie.x),Math.abs(Ie.y)),Bt=fe*O*O;if(mt<=Bt){ne.splice(Qe,1),Se--;continue}Ie=Be}}H(R),N.forEach(H);let L=N.length,F=R;for(let ne=0;ne<L;ne++){let ge=N[ne];R=R.concat(ge)}function z(ne,ge,fe){return ge||Xe("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ge,fe)}let B=R.length;function $(ne,ge,fe){let Ie,Se,Qe,Be=ne.x-ge.x,rt=ne.y-ge.y,lt=fe.x-ne.x,mt=fe.y-ne.y,O=Be*Be+rt*rt,Bt=Be*mt-rt*lt;if(Math.abs(Bt)>Number.EPSILON){let st=Math.sqrt(O),wt=Math.sqrt(lt*lt+mt*mt),be=ge.x-rt/st,Lt=ge.y+Be/st,Ge=fe.x-mt/wt,$e=fe.y+lt/wt,P=((Ge-be)*mt-($e-Lt)*lt)/(Be*mt-rt*lt);Ie=be+Be*P-ne.x,Se=Lt+rt*P-ne.y;let T=Ie*Ie+Se*Se;if(T<=2)return new se(Ie,Se);Qe=Math.sqrt(T/2)}else{let st=!1;Be>Number.EPSILON?lt>Number.EPSILON&&(st=!0):Be<-Number.EPSILON?lt<-Number.EPSILON&&(st=!0):Math.sign(rt)===Math.sign(mt)&&(st=!0),st?(Ie=-rt,Se=Be,Qe=Math.sqrt(O)):(Ie=Be,Se=rt,Qe=Math.sqrt(O/2))}return new se(Ie/Qe,Se/Qe)}let V=[];for(let ne=0,ge=F.length,fe=ge-1,Ie=ne+1;ne<ge;ne++,fe++,Ie++)fe===ge&&(fe=0),Ie===ge&&(Ie=0),V[ne]=$(F[ne],F[fe],F[Ie]);let G=[],W,ae=V.concat();for(let ne=0,ge=L;ne<ge;ne++){let fe=N[ne];W=[];for(let Ie=0,Se=fe.length,Qe=Se-1,Be=Ie+1;Ie<Se;Ie++,Qe++,Be++)Qe===Se&&(Qe=0),Be===Se&&(Be=0),W[Ie]=$(fe[Ie],fe[Qe],fe[Be]);G.push(W),ae=ae.concat(W)}let Ee;if(m===0)Ee=Zn.triangulateShape(F,N);else{let ne=[],ge=[];for(let fe=0;fe<m;fe++){let Ie=fe/m,Se=d*Math.cos(Ie*Math.PI/2),Qe=g*Math.sin(Ie*Math.PI/2)+v;for(let Be=0,rt=F.length;Be<rt;Be++){let lt=z(F[Be],V[Be],Qe);ke(lt.x,lt.y,-Se),Ie===0&&ne.push(lt)}for(let Be=0,rt=L;Be<rt;Be++){let lt=N[Be];W=G[Be];let mt=[];for(let O=0,Bt=lt.length;O<Bt;O++){let st=z(lt[O],W[O],Qe);ke(st.x,st.y,-Se),Ie===0&&mt.push(st)}Ie===0&&ge.push(mt)}}Ee=Zn.triangulateShape(ne,ge)}let Z=Ee.length,re=g+v;for(let ne=0;ne<B;ne++){let ge=u?z(R[ne],ae[ne],re):R[ne];b?(y.copy(E.normals[0]).multiplyScalar(ge.x),S.copy(E.binormals[0]).multiplyScalar(ge.y),w.copy(M[0]).add(y).add(S),ke(w.x,w.y,w.z)):ke(ge.x,ge.y,0)}for(let ne=1;ne<=h;ne++)for(let ge=0;ge<B;ge++){let fe=u?z(R[ge],ae[ge],re):R[ge];b?(y.copy(E.normals[ne]).multiplyScalar(fe.x),S.copy(E.binormals[ne]).multiplyScalar(fe.y),w.copy(M[ne]).add(y).add(S),ke(w.x,w.y,w.z)):ke(fe.x,fe.y,f/h*ne)}for(let ne=m-1;ne>=0;ne--){let ge=ne/m,fe=d*Math.cos(ge*Math.PI/2),Ie=g*Math.sin(ge*Math.PI/2)+v;for(let Se=0,Qe=F.length;Se<Qe;Se++){let Be=z(F[Se],V[Se],Ie);ke(Be.x,Be.y,f+fe)}for(let Se=0,Qe=N.length;Se<Qe;Se++){let Be=N[Se];W=G[Se];for(let rt=0,lt=Be.length;rt<lt;rt++){let mt=z(Be[rt],W[rt],Ie);b?ke(mt.x,mt.y+M[h-1].y,M[h-1].x+fe):ke(mt.x,mt.y,f+fe)}}}ue(),_e();function ue(){let ne=s.length/3;if(u){let ge=0,fe=B*ge;for(let Ie=0;Ie<Z;Ie++){let Se=Ee[Ie];Je(Se[2]+fe,Se[1]+fe,Se[0]+fe)}ge=h+m*2,fe=B*ge;for(let Ie=0;Ie<Z;Ie++){let Se=Ee[Ie];Je(Se[0]+fe,Se[1]+fe,Se[2]+fe)}}else{for(let ge=0;ge<Z;ge++){let fe=Ee[ge];Je(fe[2],fe[1],fe[0])}for(let ge=0;ge<Z;ge++){let fe=Ee[ge];Je(fe[0]+B*h,fe[1]+B*h,fe[2]+B*h)}}n.addGroup(ne,s.length/3-ne,0)}function _e(){let ne=s.length/3,ge=0;ce(F,ge),ge+=F.length;for(let fe=0,Ie=N.length;fe<Ie;fe++){let Se=N[fe];ce(Se,ge),ge+=Se.length}n.addGroup(ne,s.length/3-ne,1)}function ce(ne,ge){let fe=ne.length;for(;--fe>=0;){let Ie=fe,Se=fe-1;Se<0&&(Se=ne.length-1);for(let Qe=0,Be=h+m*2;Qe<Be;Qe++){let rt=B*Qe,lt=B*(Qe+1),mt=ge+Ie+rt,O=ge+Se+rt,Bt=ge+Se+lt,st=ge+Ie+lt;He(mt,O,Bt,st)}}}function ke(ne,ge,fe){l.push(ne),l.push(ge),l.push(fe)}function Je(ne,ge,fe){Ye(ne),Ye(ge),Ye(fe);let Ie=s.length/3,Se=x.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);je(Se[0]),je(Se[1]),je(Se[2])}function He(ne,ge,fe,Ie){Ye(ne),Ye(ge),Ye(Ie),Ye(ge),Ye(fe),Ye(Ie);let Se=s.length/3,Qe=x.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);je(Qe[0]),je(Qe[1]),je(Qe[3]),je(Qe[1]),je(Qe[2]),je(Qe[3])}function Ye(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function je(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ym(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new zo[s.type]().fromJSON(s)),new i(n,e.options)}},$m={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new se(r,a),new se(o,l),new se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new se(a,1-l),new se(c,1-f),new se(u,1-g),new se(v,1-p)]:[new se(o,1-l),new se(h,1-f),new se(d,1-g),new se(m,1-p)]}};function Ym(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ms=class i extends Fo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},rr=class i extends ot{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=it(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new I,u=new se,d=new I,g=new I,v=new I,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=t;x++){let M=n+x*h*s,b=Math.sin(M),E=Math.cos(M);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*b,f.y=e[S].y,f.z=e[S].x*E,a.push(f.x,f.y,f.z),u.x=x/t,u.y=S/(e.length-1),o.push(u.x,u.y);let y=l[3*S+0]*b,w=l[3*S+1],C=l[3*S+0]*E;c.push(y,w,C)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){let b=M+x*e.length,E=b,S=b+e.length,y=b+e.length+1,w=b+1;r.push(E,S,w),r.push(y,w,S)}this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(o,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var gs=class i extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*u-a;for(let M=0;M<c;M++){let b=M*f-r;g.push(b,-x,0),v.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let M=x+c*p,b=x+c*(p+1),E=x+1+c*(p+1),S=x+1+c*p;d.push(M,b,S),d.push(b,E,S)}this.setIndex(d),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ma=class i extends ot{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new I,g=new se;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let x=p+m,M=x,b=x+n+1,E=x+n+2,S=x+1;o.push(M,b,S),o.push(b,E,S)}}this.setIndex(o),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ar=class i extends ot{constructor(e=new _i([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,g=u.holes;Zn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let x=g[m];Zn.isClockWise(x)===!0&&(g[m]=x.reverse())}let v=Zn.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let x=g[m];d=d.concat(x)}for(let m=0,p=d.length;m<p;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,p=v.length;m<p;m++){let x=v[m],M=x[0]+f,b=x[1]+f,E=x[2]+f;n.push(M,b,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Zm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Zm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var bn=class i extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new I,u=new I,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],M=p/n,b=a+M*o,E=e*Math.cos(b),S=Math.sqrt(e*e-E*E),y=0;p===0&&a===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let C=w/t,R=s+C*r;f.x=-S*Math.cos(R),f.y=E,f.z=S*Math.sin(R),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(C+y,1-M),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let M=h[p][x+1],b=h[p][x],E=h[p+1][x],S=h[p+1][x+1];(p!==0||a>0)&&d.push(M,b,S),(p!==n-1||l<Math.PI)&&d.push(b,E,S)}this.setIndex(d),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ti=class i extends ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new I,d=new I,g=new I;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let p=0;p<=s;p++){let x=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,M=(s+1)*(v-1)+m,b=(s+1)*v+m;l.push(p,x,b),l.push(x,M,b)}this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var bi=class i extends ot{constructor(e=new ca(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new se,h=new I,f=[],u=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new qe(f,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(d,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),x(),p()}function m(M){h=e.getPointAt(M/t,h);let b=a.normals[M],E=a.binormals[M];for(let S=0;S<=s;S++){let y=S/s*Math.PI*2,w=Math.sin(y),C=-Math.cos(y);l.x=C*b.x+w*E.x,l.y=C*b.y+w*E.y,l.z=C*b.z+w*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let b=1;b<=s;b++){let E=(s+1)*(M-1)+(b-1),S=(s+1)*M+(b-1),y=(s+1)*M+b,w=(s+1)*(M-1)+b;g.push(E,S,w),g.push(S,y,w)}}function x(){for(let M=0;M<=t;M++)for(let b=0;b<=s;b++)c.x=M/t,c.y=b/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new zo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(fu(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(fu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=Ms(i[t]);for(let s in n)e[s]=n[s]}return e}function fu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Oh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var cf={clone:Ms,merge:nn},Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=Jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Go=class extends Pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ft=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wo=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qo=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends Vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qc:r=e,o=2*t-n;break;case eh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:a=e,l=2*n-t;break;case eh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,M=(-1-d)*m+(1.5+d)*v+.5*g,b=d*m-d*v;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+x*a[c+E]+M*a[l+E]+b*a[f+E];return r}},$o=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Yo=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zo=class extends Vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let u=o*2,d=e-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],p=d*u+g*2,x=f[p],M=f[p+1],b=e*u+g*2,E=h[b],S=h[b+1],y=eg(n,t,x,E,s);r[g]=hf(y,v,M,S,m)}return r}};function hf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function eg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=hf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),go(e.settings)&&(n.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case Co:t=this.InterpolantFactoryMethodLinear;break;case xo:t=this.InterpolantFactoryMethodSmooth;break;case Kc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;go(this.settings)&&(pu(this.settings.inTangents,e),pu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;go(this.settings)&&(mu(this.settings.inTangents,e),mu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Vp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[u+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Co;var Gi=class extends wn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Gr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Jo.prototype.ValueTypeName="color";var Ko=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Ko.prototype.ValueTypeName="number";var jo=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ut.slerpFlat(r,0,a,c-o,a,c,l);return r}},ga=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends wn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Gr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Qo.prototype.ValueTypeName="vector";var el=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},df=new el,tl=class{constructor(e){this.manager=e!==void 0?e:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vs=class extends or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jc=new at,gu=new I,vu=new I,va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(gu),vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ys||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vo=new I,yo=new Ut,$n=new I,ya=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vo,yo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vo,yo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,$n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fi=new I,yu=new se,xu=new se,$t=class extends ya{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,yu,xu),t.subVectors(xu,yu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Br*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rh=class extends va{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},ni=class extends or{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xa=class extends ya{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ah=class extends va{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ws=-90,qs=1,cr=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Ws,qs,e,t);s.layers=this.layers,this.add(s);let r=new $t(Ws,qs,e,t);r.layers=this.layers,this.add(r);let a=new $t(Ws,qs,e,t);a.layers=this.layers,this.add(a);let o=new $t(Ws,qs,e,t);o.layers=this.layers,this.add(o);let l=new $t(Ws,qs,e,t);l.layers=this.layers,this.add(l);let c=new $t(Ws,qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},nl=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bh="\\[\\]\\.:\\/",tg=new RegExp("["+Bh+"]","g"),Hh="[^"+Bh+"]",ng="[^"+Bh.replace("\\.","")+"]",ig=/((?:WC+[\/:])*)/.source.replace("WC",Hh),sg=/(WCOD+)?/.source.replace("WCOD",ng),rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),og=new RegExp("^"+ig+sg+rg+ag+"$"),lg=["material","materials","bones","map"],oh=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tg,"")}static parseTrackName(e){let t=og.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=oh;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nb=new Float32Array(1);var Xh=class Xh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Xh.prototype.isMatrix2=!0;var lh=Xh;function zh(i,e,t,n){let s=cg(n);switch(t){case Th:return i*e;case hl:return i*e/s.components*s.byteLength;case dl:return i*e/s.components*s.byteLength;case Xi:return i*e*2/s.components*s.byteLength;case ul:return i*e*2/s.components*s.byteLength;case Ah:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case fl:return i*e*4/s.components*s.byteLength;case Sa:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:case vl:return Math.max(i,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(e,8)/2;case yl:case xl:case bl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:case Ra:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Bl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cg(i){switch(i){case fn:case wh:return{byteLength:1,components:1};case ur:case Mh:case Wn:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case Gn:case ol:case Nn:return{byteLength:4,components:1};case Sh:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Nf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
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
#endif`,vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bg=`#ifdef USE_AOMAP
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
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mg=`#ifdef USE_BATCHING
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
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Cg=`#ifdef USE_BUMPMAP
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Bg=`vec3 transformedNormal = objectNormal;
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
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,u0=`uniform sampler2D dfgLUT;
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
}`,f0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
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
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,ev=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iv=`#ifdef USE_SKINNING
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
#endif`,sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mv=`uniform sampler2D t2D;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform float backgroundBlurriness;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`#include <common>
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
}`,bv=`#if DEPTH_PACKING == 3200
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
}`,wv=`#define DISTANCE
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
}`,Mv=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`uniform float scale;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#define LAMBERT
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
}`,Lv=`#define MATCAP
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
}`,Dv=`#define NORMAL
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
}`,kv=`#define NORMAL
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
}`,Uv=`#define PHONG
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
}`,Fv=`#define PHONG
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
}`,Ov=`#define STANDARD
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
}`,Bv=`#define STANDARD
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
}`,zv=`#define TOON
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,Xv=`uniform float rotation;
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
}`,$v=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:vg,alphamap_pars_fragment:yg,alphatest_fragment:xg,alphatest_pars_fragment:_g,aomap_fragment:bg,aomap_pars_fragment:wg,batching_pars_vertex:Mg,batching_vertex:Sg,begin_vertex:Eg,beginnormal_vertex:Tg,bsdfs:Ag,iridescence_fragment:Rg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Ig,clipping_planes_pars_fragment:Pg,clipping_planes_pars_vertex:Lg,clipping_planes_vertex:Ng,color_fragment:Dg,color_pars_fragment:kg,color_pars_vertex:Ug,color_vertex:Fg,common:Og,defaultnormal_vertex:Bg,displacementmap_pars_vertex:Hg,displacementmap_vertex:zg,emissivemap_fragment:Vg,emissivemap_pars_fragment:Gg,colorspace_fragment:Wg,colorspace_pars_fragment:qg,envmap_fragment:Xg,envmap_common_pars_fragment:$g,envmap_pars_fragment:Yg,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:a0,envmap_vertex:Jg,fog_vertex:Kg,fog_pars_vertex:jg,fog_fragment:Qg,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:o0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:d0,lights_physical_pars_fragment:u0,lights_fragment_begin:f0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:_0,map_fragment:b0,map_pars_fragment:w0,map_particle_fragment:M0,map_particle_pars_fragment:S0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:T0,morphinstance_vertex:A0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:I0,morphtarget_vertex:P0,normal_fragment_begin:L0,normal_fragment_maps:N0,normal_pars_fragment:D0,normal_pars_vertex:k0,normal_vertex:U0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:z0,opaque_fragment:V0,packing:G0,premultiplied_alpha_fragment:W0,project_vertex:q0,dithering_fragment:X0,dithering_pars_fragment:$0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:K0,shadowmap_vertex:j0,shadowmask_pars_fragment:Q0,skinbase_vertex:ev,skinning_pars_vertex:tv,skinning_vertex:nv,skinnormal_vertex:iv,specularmap_fragment:sv,specularmap_pars_fragment:rv,tonemapping_fragment:av,tonemapping_pars_fragment:ov,transmission_fragment:lv,transmission_pars_fragment:cv,uv_pars_fragment:hv,uv_pars_vertex:dv,uv_vertex:uv,worldpos_vertex:fv,background_vert:pv,background_frag:mv,backgroundCube_vert:gv,backgroundCube_frag:vv,cube_vert:yv,cube_frag:xv,depth_vert:_v,depth_frag:bv,distance_vert:wv,distance_frag:Mv,equirect_vert:Sv,equirect_frag:Ev,linedashed_vert:Tv,linedashed_frag:Av,meshbasic_vert:Rv,meshbasic_frag:Cv,meshlambert_vert:Iv,meshlambert_frag:Pv,meshmatcap_vert:Lv,meshmatcap_frag:Nv,meshnormal_vert:Dv,meshnormal_frag:kv,meshphong_vert:Uv,meshphong_frag:Fv,meshphysical_vert:Ov,meshphysical_frag:Bv,meshtoon_vert:Hv,meshtoon_frag:zv,points_vert:Vv,points_frag:Gv,shadow_vert:Wv,shadow_frag:qv,sprite_vert:Xv,sprite_frag:$v},Ae={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ri={basic:{uniforms:nn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:nn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:nn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:nn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:nn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ce(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:nn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:nn([Ae.points,Ae.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:nn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:nn([Ae.common,Ae.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:nn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:nn([Ae.sprite,Ae.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:nn([Ae.common,Ae.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:nn([Ae.lights,Ae.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ri.physical={uniforms:nn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var $l={r:0,b:0,g:0},Yv=new at,Df=new Ze;Df.set(-1,0,0,0,1,0,0,0,1);function Zv(i,e,t,n,s,r){let a=new Ce(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let b=x.backgroundBlurriness>0;M=e.get(M,b)}return M}function g(x){let M=!1,b=d(x);b===null?m(a,o):b&&b.isColor&&(m(b,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,M){let b=d(M);b&&b.isCubeTexture?(c===void 0&&(c=new Oe(new ei(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Ms(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Df),c.material.toneMapped=dt.getTransfer(b.colorSpace)!==vt,(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Oe(new gs(2,2),new Pn({name:"BackgroundMaterial",uniforms:Ms(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=dt.getTransfer(b.colorSpace)!==vt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,M){x.getRGB($l,Oh(i)),t.buffers.color.setClear($l.r,$l.g,$l.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:v,dispose:p}}function Jv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,k,H,L,F){let z=!1,B=f(N,L,H,k);r!==B&&(r=B,c(r.object)),z=d(N,L,H,F),z&&g(N,L,H,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(N,k,H,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,k,H,L){let F=L.wireframe===!0,z=n[k.id];z===void 0&&(z={},n[k.id]=z);let B=N.isInstancedMesh===!0?N.id:0,$=z[B];$===void 0&&($={},z[B]=$);let V=$[H.id];V===void 0&&(V={},$[H.id]=V);let G=V[F];return G===void 0&&(G=u(l()),V[F]=G),G}function u(N){let k=[],H=[],L=[];for(let F=0;F<t;F++)k[F]=0,H[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:H,attributeDivisors:L,object:N,attributes:{},index:null}}function d(N,k,H,L){let F=r.attributes,z=k.attributes,B=0,$=H.getAttributes();for(let V in $)if($[V].location>=0){let W=F[V],ae=z[V];if(ae===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor)),W===void 0||W.attribute!==ae||ae&&W.data!==ae.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function g(N,k,H,L){let F={},z=k.attributes,B=0,$=H.getAttributes();for(let V in $)if($[V].location>=0){let W=z[V];W===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(W=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(W=N.instanceColor));let ae={};ae.attribute=W,W&&W.data&&(ae.data=W.data),F[V]=ae,B++}r.attributes=F,r.attributesNum=B,r.index=L}function v(){let N=r.newAttributes;for(let k=0,H=N.length;k<H;k++)N[k]=0}function m(N){p(N,0)}function p(N,k){let H=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;H[N]=1,L[N]===0&&(i.enableVertexAttribArray(N),L[N]=1),F[N]!==k&&(i.vertexAttribDivisor(N,k),F[N]=k)}function x(){let N=r.newAttributes,k=r.enabledAttributes;for(let H=0,L=k.length;H<L;H++)k[H]!==N[H]&&(i.disableVertexAttribArray(H),k[H]=0)}function M(N,k,H,L,F,z,B){B===!0?i.vertexAttribIPointer(N,k,H,F,z):i.vertexAttribPointer(N,k,H,L,F,z)}function b(N,k,H,L){v();let F=L.attributes,z=H.getAttributes(),B=k.defaultAttributeValues;for(let $ in z){let V=z[$];if(V.location>=0){let G=F[$];if(G===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(G=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(G=N.instanceColor)),G!==void 0){let W=G.normalized,ae=G.itemSize,Ee=e.get(G);if(Ee===void 0)continue;let Z=Ee.buffer,re=Ee.type,ue=Ee.bytesPerElement,_e=re===i.INT||re===i.UNSIGNED_INT||G.gpuType===ol;if(G.isInterleavedBufferAttribute){let ce=G.data,ke=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Je=G.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let He=0;He<V.locationSize;He++)p(V.location+He,ce.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let He=0;He<V.locationSize;He++)m(V.location+He);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let He=0;He<V.locationSize;He++)M(V.location+He,ae/V.locationSize,re,W,ke*ue,(Je+ae/V.locationSize*He)*ue,_e)}else{if(G.isInstancedBufferAttribute){for(let ce=0;ce<V.locationSize;ce++)p(V.location+ce,G.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ce=0;ce<V.locationSize;ce++)m(V.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ce=0;ce<V.locationSize;ce++)M(V.location+ce,ae/V.locationSize,re,W,ae*ue,ae/V.locationSize*ce*ue,_e)}}else if(B!==void 0){let W=B[$];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(V.location,W);break;case 3:i.vertexAttrib3fv(V.location,W);break;case 4:i.vertexAttrib4fv(V.location,W);break;default:i.vertexAttrib1fv(V.location,W)}}}}x()}function E(){C();for(let N in n){let k=n[N];for(let H in k){let L=k[H];for(let F in L){let z=L[F];for(let B in z)h(z[B].object),delete z[B];delete L[F]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let H in k){let L=k[H];for(let F in L){let z=L[F];for(let B in z)h(z[B].object),delete z[B];delete L[F]}}delete n[N.id]}function y(N){for(let k in n){let H=n[k];for(let L in H){let F=H[L];if(F[N.id]===void 0)continue;let z=F[N.id];for(let B in z)h(z[B].object),delete z[B];delete F[N.id]}}}function w(N){for(let k in n){let H=n[k],L=N.isInstancedMesh===!0?N.id:0,F=H[L];if(F!==void 0){for(let z in F){let B=F[z];for(let $ in B)h(B[$].object),delete B[$];delete F[z]}delete H[L],Object.keys(H).length===0&&delete n[k]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Kv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==qn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let w=y===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==fn&&y!==Nn&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:b,maxSamples:E,samples:S}}function Qv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Hn,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,M=x*4,b=p.clippingState||null;l.value=b,b=h(g,u,M,d);for(let E=0;E!==M;++E)b[E]=t[E];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,b=d;M!==v;++M,b+=4)a.copy(f[M]).applyMatrix4(x,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var La=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ys});r.uniforms.tEquirect.value=t;let a=new Oe(s,r),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=an),new cr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},uf=256,ey=3,ty=20,kf=256,Uf=16,ny=3,iy=new I,sy=new Ce,Zl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cr(1,10,null),this._boxMesh=new Oe(new ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=iy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(sy));let m=new cr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uf,Dh(e))}_fromTexture(e,t){e.mapping===_s||e.mapping===dr?this._setSize(e.image.length===0?uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ff(e,!1,!1),n=Math.log2(e)-ey;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ff(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_s||e.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ry(),this._integrationMaterial=ay());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ny)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(kf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=oy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function ff(i,e,t){return new La(i,{minFilter:wi,generateMipmaps:e,type:Wn,colorSpace:Wr,depthBuffer:t})}function Na(i,e,t){return new Pn({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:ln,blending:ys,depthTest:!1,depthWrite:!1})}function ry(){return Na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kf}u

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
	`)}function ay(){return Na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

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
	`)}function oy(){return Na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ty}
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
	`)}function pf(){return Na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mf(){return Na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ly(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===sl||d===rl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new La(g.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===sl||d===rl,v=d===_s||d===dr;if(g||v){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Zl(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return g&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Zl(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===sl?u.mapping=_s:d===rl&&(u.mapping=dr),u}function l(u){let d=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function cy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Or("WebGLRenderer: "+n+" extension not supported."),s}}}function hy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,M=m.count>=65535?jr:Kr,b=new M(Math.ceil(x/3)*6,1),E=b.array;if(v!==null){let y=v.array;p=v.version;for(let w=0,C=0;w<x;w+=3){let R=y[w+0],N=y[w+1],k=y[w+2];E[C++]=R,E[C++]=N,E[C++]=N,E[C++]=k,E[C++]=k,E[C++]=R}}else{p=m.version;for(let y=0,w=0;y<x;y+=3){let C=y+0,R=y+1,N=y+2;E[w++]=C,E[w++]=R,E[w++]=R,E[w++]=N,E[w++]=N,E[w++]=C}}b.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,b)}function u(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function dy(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function uy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fy(i,e,t){let n=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let C=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let b=o.attributes.position.count*M,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*E*4*f),y=new Yr(S,b,E,f);y.type=Nn,y.needsUpdate=!0;let w=M*4;for(let R=0;R<f;R++){let N=m[R],k=p[R],H=x[R],L=b*E*4*R;for(let F=0;F<N.count;F++){let z=F*w;d===!0&&(s.fromBufferAttribute(N,F),S[L+z+0]=s.x,S[L+z+1]=s.y,S[L+z+2]=s.z,S[L+z+3]=0),g===!0&&(s.fromBufferAttribute(k,F),S[L+z+4]=s.x,S[L+z+5]=s.y,S[L+z+6]=s.z,S[L+z+7]=0),v===!0&&(s.fromBufferAttribute(H,F),S[L+z+8]=s.x,S[L+z+9]=s.y,S[L+z+10]=s.z,S[L+z+11]=H.itemSize===4?s.w:1)}}u={count:f,texture:y,size:new se(b,E)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function py(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var my={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[vh]:"CINEON_TONE_MAPPING",[yh]:"ACES_FILMIC_TONE_MAPPING",[_h]:"AGX_TONE_MAPPING",[wa]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function gy(i,e,t,n,s,r){let a=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ot;h.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qe([0,2,0,0,2,0],2));let f=new Go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Oe(h,f),d=new xa(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,x=null,M=[],b=!1;this.setSize=function(E,S){a.setSize(E,S),o!==null&&o.setSize(E,S),l!==null&&l.setSize(E,S);for(let y=0;y<M.length;y++){let w=M[y];w.setSize&&w.setSize(E,S)}},this.setEffects=function(E){M=E,b=M.length>0&&M[0].isRenderPass===!0;let S=a.width,y=a.height;M.length>0&&o===null&&(o=new yn(S,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(S,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new xi(S,y),r===!0&&(c.format=Mi,c.type=bs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<M.length;C++){let R=M[C];R.setSize&&R.setSize(S,y),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,S){if(m||E.toneMapping===ii&&M.length===0)return!1;if(x=S,S!==null){let y=S.width,w=S.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return b===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=ii,!0},this.hasRenderPass=function(){return b},this.end=function(E,S){E.toneMapping=p,m=!0;let y=a,w=o;for(let C=0;C<M.length;C++){let R=M[C];R.enabled!==!1&&(R.render(E,w,y,S),R.needsSwap!==!1&&(y=w,w=w===o?l:o))}if(g!==E.outputColorSpace||v!==E.toneMapping){g=E.outputColorSpace,v=E.toneMapping,f.defines={},dt.getTransfer(g)===vt&&(f.defines.SRGB_TRANSFER="");let C=my[v];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(x),E.render(u,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Ff=new on,Of=new xi(1,1),Bf=new sa(1),Hf=new Yr,zf=new Lo,Vf=new ia,gf=[],vf=[],yf=new Float32Array(16),xf=new Float32Array(9),_f=new Float32Array(4);function mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jl(i,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function by(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;_f.set(n),i.uniformMatrix2fv(this.addr,!1,_f),Gt(t,n)}}function wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;xf.set(n),i.uniformMatrix3fv(this.addr,!1,xf),Gt(t,n)}}function My(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;yf.set(n),i.uniformMatrix4fv(this.addr,!1,yf),Gt(t,n)}}function Sy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function Ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function Kl(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function Ly(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kl(Of):r=Ff,t.setTexture2D(e||r,s)}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zf,s)}function Dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kl(Bf):r=Vf,t.setTextureCube(e||r,s)}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hf,s)}function Uy(i){switch(i){case 5126:return vy;case 35664:return yy;case 35665:return xy;case 35666:return _y;case 35674:return by;case 35675:return wy;case 35676:return My;case 5124:case 35670:return Sy;case 35667:case 35671:return Ey;case 35668:case 35672:return Ty;case 35669:case 35673:return Ay;case 5125:return Ry;case 36294:return Cy;case 36295:return Iy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return ky}}function Fy(i,e){i.uniform1fv(this.addr,e)}function Oy(i,e){let t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function By(i,e){let t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Hy(i,e){let t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function zy(i,e){let t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vy(i,e){let t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gy(i,e){let t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wy(i,e){i.uniform1iv(this.addr,e)}function qy(i,e){i.uniform2iv(this.addr,e)}function Xy(i,e){i.uniform3iv(this.addr,e)}function $y(i,e){i.uniform4iv(this.addr,e)}function Yy(i,e){i.uniform1uiv(this.addr,e)}function Zy(i,e){i.uniform2uiv(this.addr,e)}function Jy(i,e){i.uniform3uiv(this.addr,e)}function Ky(i,e){i.uniform4uiv(this.addr,e)}function jy(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kl(Of):a=Ff;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Qy(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zf,r[a])}function ex(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Kl(Bf):a=Vf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function tx(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hf,r[a])}function nx(i){switch(i){case 5126:return Fy;case 35664:return Oy;case 35665:return By;case 35666:return Hy;case 35674:return zy;case 35675:return Vy;case 35676:return Gy;case 5124:case 35670:return Wy;case 35667:case 35671:return qy;case 35668:case 35672:return Xy;case 35669:case 35673:return $y;case 5125:return Yy;case 36294:return Zy;case 36295:return Jy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}var Zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Uy(t.type)}},Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nx(t.type)}},Kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},$h=/(\w+)(\])?(\[|\.)?/g;function bf(i,e){i.seq.push(e),i.map[e.id]=e}function ix(i,e,t){let n=i.name,s=n.length;for($h.lastIndex=0;;){let r=$h.exec(n),a=$h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bf(t,c===void 0?new Zh(o,i,e):new Jh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Kh(o),bf(t,f)),t=f}}}var fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ix(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function wf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var sx=37297,rx=0;function ax(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Mf=new Ze;function ox(i){dt._getMatrix(Mf,dt.workingColorSpace,i);let e=`mat3( ${Mf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ax(i.getShaderSource(e),o)}else return r}function lx(i,e){let t=ox(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cx={[mh]:"Linear",[gh]:"Reinhard",[vh]:"Cineon",[yh]:"ACESFilmic",[_h]:"AgX",[wa]:"Neutral",[xh]:"Custom"};function hx(i,e){let t=cx[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yl=new I;function dx(){dt.getLuminanceCoefficients(Yl);let i=Yl.x.toFixed(4),e=Yl.y.toFixed(4),t=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function fx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function px(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pa(i){return i!==""}function Ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(i){return i.replace(mx,gx)}function gx(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jh(t)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(i){return i.replace(vx,yx)}function yx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var xx={[_a]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function _x(i){return xx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bx={[dr]:"ENVMAP_MODE_REFRACTION"};function wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mx={[ph]:"ENVMAP_BLENDING_MULTIPLY",[zu]:"ENVMAP_BLENDING_MIX",[Vu]:"ENVMAP_BLENDING_ADD"};function Sx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ex(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=_x(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wx(t),f=Sx(t),u=ux(t),d=fx(r),g=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pa).join(`
`),m.length>0&&(m+=`
`)):(v=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),m=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?nt.tonemapping_pars_fragment:"",t.toneMapping!==ii?hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,lx("linearToOutputTexel",t.outputColorSpace),dx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),a=jh(a),a=Ef(a,t),a=Tf(a,t),o=jh(o),o=Ef(o,t),o=Tf(o,t),a=Af(a),o=Af(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+v+a,M=p+m+o,b=wf(s,s.VERTEX_SHADER,x),E=wf(s,s.FRAGMENT_SHADER,M);s.attachShader(g,b),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(b)||"",H=s.getShaderInfoLog(E)||"",L=N.trim(),F=k.trim(),z=H.trim(),B=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,E);else{let V=Sf(s,b,"vertex"),G=Sf(s,E,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+V+`
`+G)}else L!==""?We("WebGLProgram: Program Info Log:",L):(F===""||z==="")&&($=!1);$&&(R.diagnostics={runnable:B,programLog:L,vertexShader:{log:F,prefix:v},fragmentShader:{log:z,prefix:m}})}s.deleteShader(b),s.deleteShader(E),y=new fr(s,g),w=px(s,g)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,sx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=E,this}var Tx=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ed(e),t.set(e,n)),n}},ed=class{constructor(e){this.id=Tx++,this.code=e,this.usedTimes=0}};function Ax(i){return i===Xi||i===Ra||i===Ca}function Rx(i,e,t,n,s,r){let a=new Zr,o=new Qh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,w,C,R,N,k){let H=R.fog,L=N.geometry,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=e.get(y.envMap||F,z),$=u[y.type],V=n.precision;y.precision!==null&&(V=n.getMaxPrecision(y.precision),V!==y.precision&&We("WebGLProgram.getParameters:",y.precision,"not supported, using",V,"instead."));let G=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=G!==void 0?G.length:0,ae=0;L.morphAttributes.position!==void 0&&(ae=1),L.morphAttributes.normal!==void 0&&(ae=2),L.morphAttributes.color!==void 0&&(ae=3);let Ee,Z,re,ue;if($){let Te=ri[$];Ee=Te.vertexShader,Z=Te.fragmentShader}else{Ee=y.vertexShader,Z=y.fragmentShader;let Te=o.getVertexShaderStage(y),xt=o.getFragmentShaderStage(y);o.update(y,Te,xt),re=Te.id,ue=xt.id}let _e=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),ke=N.isInstancedMesh===!0,Je=N.isBatchedMesh===!0,He=!!y.map,Ye=!!y.matcap,je=!!B,ne=je&&B.isPMREMTexture===!0,ge=!!y.aoMap,fe=!!y.lightMap,Ie=!!y.bumpMap&&y.wireframe===!1,Se=!!y.normalMap,Qe=!!y.displacementMap,Be=!!y.emissiveMap,rt=!!y.metalnessMap,lt=!!y.roughnessMap,mt=y.anisotropy>0,O=y.clearcoat>0,Bt=y.diffuseRoughness>0,st=y.dispersion>0,wt=y.retroreflectivity>0,be=y.iridescence>0,Lt=y.sheen>0,Ge=y.transmission>0,$e=mt&&!!y.anisotropyMap,P=O&&!!y.clearcoatMap,T=O&&!!y.clearcoatNormalMap,X=O&&!!y.clearcoatRoughnessMap,oe=Bt&&!!y.diffuseRoughnessMap,ie=be&&!!y.iridescenceMap,pe=be&&!!y.iridescenceThicknessMap,we=Lt&&!!y.sheenColorMap,Q=Lt&&!!y.sheenRoughnessMap,ee=!!y.specularMap,ve=!!y.specularColorMap,D=!!y.specularIntensityMap,te=Ge&&!!y.transmissionMap,j=Ge&&!!y.thicknessMap,ye=!!y.gradientMap,he=!!y.alphaMap,me=y.alphaTest>0,ze=!!y.alphaHash,tt=!!y.extensions,le=ii;y.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(le=i.toneMapping);let Ve=ne?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,et={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:Ee,fragmentShader:Z,defines:y.defines,customVertexShaderID:re,customFragmentShaderID:ue,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:V,batching:Je,batchingColor:Je&&N._colorsTexture!==null,instancing:ke,instancingColor:ke&&N.instanceColor!==null,instancingMorph:ke&&N.morphTexture!==null,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:He,matcap:Ye,envMap:je,envMapMode:je&&B.mapping,envMapPMREM:ne,envMapMaxLod:ne?Ve.length-1:null,envMapSize:ne?Ve[0].width:null,aoMap:ge,lightMap:fe,bumpMap:Ie,normalMap:Se,displacementMap:Qe,emissiveMap:Be,normalMapObjectSpace:Se&&y.normalMapType===qu,normalMapTangentSpace:Se&&y.normalMapType===Wl,packedNormalMap:Se&&y.normalMapType===Wl&&Ax(y.normalMap.format),metalnessMap:rt,roughnessMap:lt,anisotropy:mt,anisotropyMap:$e,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:Bt,diffuseRoughnessMap:oe,dispersion:st,retroreflection:wt,iridescence:be,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:Lt,sheenColorMap:we,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ve,specularIntensityMap:D,transmission:Ge,transmissionMap:te,thicknessMap:j,gradientMap:ye,opaque:y.transparent===!1&&y.blending===qi&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:me,alphaHash:ze,combine:y.combine,mapUv:He&&d(y.map.channel),aoMapUv:ge&&d(y.aoMap.channel),lightMapUv:fe&&d(y.lightMap.channel),bumpMapUv:Ie&&d(y.bumpMap.channel),normalMapUv:Se&&d(y.normalMap.channel),displacementMapUv:Qe&&d(y.displacementMap.channel),emissiveMapUv:Be&&d(y.emissiveMap.channel),metalnessMapUv:rt&&d(y.metalnessMap.channel),roughnessMapUv:lt&&d(y.roughnessMap.channel),anisotropyMapUv:$e&&d(y.anisotropyMap.channel),clearcoatMapUv:P&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:we&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(y.sheenRoughnessMap.channel),specularMapUv:ee&&d(y.specularMap.channel),specularColorMapUv:ve&&d(y.specularColorMap.channel),specularIntensityMapUv:D&&d(y.specularIntensityMap.channel),transmissionMapUv:te&&d(y.transmissionMap.channel),thicknessMapUv:j&&d(y.thicknessMap.channel),alphaMapUv:he&&d(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Se||mt),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(He||he),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Se===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ce,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ae,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:He&&y.map.isVideoTexture===!0&&dt.getTransfer(y.map.colorSpace)===vt,decodeVideoTextureEmissive:Be&&y.emissiveMap.isVideoTexture===!0&&dt.getTransfer(y.emissiveMap.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Nt,flipSided:y.side===ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:tt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&y.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function v(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)w.push(C),w.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(w,y),p(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function p(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let w=u[y.type],C;if(w){let R=ri[w];C=cf.clone(R.uniforms)}else C=y.uniforms;return C}function M(y,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Ex(i,w,y,s),c.push(C),h.set(w,C)),C}function b(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:S}}function Cx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ix(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function If(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,v,m,p){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},i[e]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=g,x.materialVariant=a(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=m,x.group=p),e++,x}function l(u,d,g,v,m,p,x){x.reversedDepth===!0&&(m=-m);let M=o(u,d,g,v,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(u,d,g,v,m,p){let x=o(u,d,g,v,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,d){t.length>1&&t.sort(u||Ix),n.length>1&&n.sort(d||Cf),s.length>1&&s.sort(d||Cf)}function f(){for(let u=e,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Px(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new If,i.set(n,[a])):s>=r.length?(a=new If,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ce};break;case"SpotLight":t={position:new I,direction:new I,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Nx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Dx=0;function kx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ux(i){let e=new Lx,t=Nx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new at,a=new at;function o(c){let h=0,f=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,M=0,b=0,E=0,S=0,y=0,w=0,C=0,R=0;c.sort(kx);for(let k=0,H=c.length;k<H;k++){let L=c[k],F=L.color,z=L.intensity,B=L.distance,$=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Xi?$=L.shadow.map.texture:$=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*z,f+=F.g*z,u+=F.b*z;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],z);R++}else if(L.isSunLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,W=t.get(L);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=W,n.sunShadowMap[g]=$;let ae=G.getViewportCount();for(let Ee=0;Ee<ae;Ee++)n.sunShadowMatrix[v+Ee]=G.getMatrix(Ee),n.sunShadowCascade[v+Ee]=G._cascadeData[Ee];v+=ae,g++}n.sun[d]=V,d++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,W=t.get(L);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=V,m++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(F).multiplyScalar(z),V.distance=B,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[x]=V;let G=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,G.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[x]=G.matrix,L.castShadow){let W=t.get(L);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=$,y++}x++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(F).multiplyScalar(z),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=V,M++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let G=L.shadow,W=t.get(L);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=L.shadow.matrix,S++}n.point[p]=V,p++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(z),V.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[b]=V,b++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let N=n.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==x||N.rectAreaLength!==M||N.hemiLength!==b||N.numSunShadows!==g||N.numDirectionalShadows!==E||N.numPointShadows!==S||N.numSpotShadows!==y||N.numSpotMaps!==w||N.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=M,n.point.length=p,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,N.sunLength=d,N.directionalLength=m,N.pointLength=p,N.spotLength=x,N.rectAreaLength=M,N.hemiLength=b,N.numSunShadows=g,N.numDirectionalShadows=E,N.numPointShadows=S,N.numSpotShadows=y,N.numSpotMaps=w,N.numLightProbes=R,n.version=Dx++)}function l(c,h){let f=0,u=0,d=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let b=c[x];if(b.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),f++}else if(b.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(b.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Pf(i){let e=new Ux(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Pf(i),e.set(s,[o])):r>=a.length?(o=new Pf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
}`,Hx=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],zx=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Lf=new at,Ia=new I,Yh=new I;function Vx(i,e,t){let n=new Bi,s=new se,r=new se,a=new _t,o=new Wo,l=new qo,c={},h=t.maxTextureSize,f={[Ln]:ln,[ln]:Ln,[Nt]:Nt},u=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Ox,fragmentShader:Bx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new ot;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Oe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let p=this.type;this.render=function(S,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===wu&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ys),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let H=p!==this.type;H&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=S.length;L<F;L++){let z=S[L],B=z.shadow;if(B===void 0){We("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let $=B.getFrameExtents();s.multiply($),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,B.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||H===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===hr){if(z.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new yn(s.x,s.y,{format:Xi,type:Wn,minFilter:an,magFilter:an,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new xi(s.x,s.y,Nn),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=vi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Yt,B.map.depthTexture.magFilter=Yt}else z.isPointLight?(B.map=new La(s.x),B.map.depthTexture=new sa(s.x,Gn)):(B.map=new yn(s.x,s.y),B.map.depthTexture=new xi(s.x,s.y,Gn)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=vi,this.type===_a?(B.map.depthTexture.compareFunction=V?Ch:Rh,B.map.depthTexture.minFilter=an,B.map.depthTexture.magFilter=an):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Yt,B.map.depthTexture.magFilter=Yt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let G=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();z.isPointLight!==!0&&B.updateMatrices(z,w);let W=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let ae=0;ae<G;ae++){let Ee=B.getCamera(ae);if(z.isPointLight){let Z=B.camera,re=B.matrix,ue=z.distance||Z.far;ue!==Z.far&&(Z.far=ue,Z.updateProjectionMatrix()),Ia.setFromMatrixPosition(z.matrixWorld),Z.position.copy(Ia),Yh.copy(Z.position),Yh.add(Hx[ae]),Z.up.copy(zx[ae]),Z.lookAt(Yh),Z.updateMatrixWorld(),re.makeTranslation(-Ia.x,-Ia.y,-Ia.z),Lf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Lf,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(ae);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),k.viewport(a)}n=B.getFrustum(ae),b(y,w,Ee,z,W,this.type)}B.isPointLightShadow!==!0&&this.type===hr&&x(B,w),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,N)};function x(S,y){let w=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new yn(s.x,s.y,{format:Xi,type:Wn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,w,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,w,d,v,null)}function M(S,y,w,C){let R=null,N=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let k=R.uuid,H=y.uuid,L=c[k];L===void 0&&(L={},c[k]=L);let F=L[H];F===void 0&&(F=R.clone(),L[H]=F,y.addEventListener("dispose",E)),R=F}if(R.visible=y.visible,R.wireframe=y.wireframe,C===hr?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:f[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=w}return R}function b(S,y,w,C,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===hr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let L=e.update(S),F=S.material;if(Array.isArray(F)){let z=L.groups;for(let B=0,$=z.length;B<$;B++){let V=z[B],G=F[V.materialIndex];if(G&&G.visible){let W=M(S,G,C,N);S.onBeforeShadow(i,S,y,w,L,W,V),i.renderBufferDirect(w,null,L,W,S,V),S.onAfterShadow(i,S,y,w,L,W,V)}}}else if(F.visible){let z=M(S,F,C,N);S.onBeforeShadow(i,S,y,w,L,z,null),i.renderBufferDirect(w,null,L,z,S,null),S.onAfterShadow(i,S,y,w,L,z,null)}}let H=S.children;for(let L=0,F=H.length;L<F;L++)b(H[L],y,w,C,R,N)}function E(S){S.target.removeEventListener("dispose",E);for(let w in c){let C=c[w],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Gx(i,e){function t(){let D=!1,te=new _t,j=null,ye=new _t(0,0,0,0);return{setMask:function(he){j!==he&&!D&&(i.colorMask(he,he,he,he),j=he)},setLocked:function(he){D=he},setClear:function(he,me,ze,tt,le){le===!0&&(he*=tt,me*=tt,ze*=tt),te.set(he,me,ze,tt),ye.equals(te)===!1&&(i.clearColor(he,me,ze,tt),ye.copy(te))},reset:function(){D=!1,j=null,ye.set(-1,0,0,0)}}}function n(){let D=!1,te=!1,j=null,ye=null,he=null;return{setReversed:function(me){if(te!==me){let ze=e.get("EXT_clip_control");me?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),te=me;let tt=he;he=null,this.setClear(tt)}},getReversed:function(){return te},setTest:function(me){me?ce(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(me){j!==me&&!D&&(i.depthMask(me),j=me)},setFunc:function(me){if(te&&(me=tf[me]),ye!==me){switch(me){case bo:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=me}},setLocked:function(me){D=me},setClear:function(me){he!==me&&(he=me,te&&(me=1-me),i.clearDepth(me))},reset:function(){D=!1,j=null,ye=null,he=null,te=!1}}}function s(){let D=!1,te=null,j=null,ye=null,he=null,me=null,ze=null,tt=null,le=null;return{setTest:function(Ve){D||(Ve?ce(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Ve){te!==Ve&&!D&&(i.stencilMask(Ve),te=Ve)},setFunc:function(Ve,et,Te){(j!==Ve||ye!==et||he!==Te)&&(i.stencilFunc(Ve,et,Te),j=Ve,ye=et,he=Te)},setOp:function(Ve,et,Te){(me!==Ve||ze!==et||tt!==Te)&&(i.stencilOp(Ve,et,Te),me=Ve,ze=et,tt=Te)},setLocked:function(Ve){D=Ve},setClear:function(Ve){le!==Ve&&(i.clearStencil(Ve),le=Ve)},reset:function(){D=!1,te=null,j=null,ye=null,he=null,me=null,ze=null,tt=null,le=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],v=null,m=!1,p=null,x=null,M=null,b=null,E=null,S=null,y=null,w=new Ce(0,0,0),C=0,R=!1,N=null,k=null,H=null,L=null,F=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=$>=2);let G=null,W={},ae=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),Z=new _t().fromArray(ae),re=new _t().fromArray(Ee);function ue(D,te,j,ye){let he=new Uint8Array(4),me=i.createTexture();i.bindTexture(D,me),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<j;ze++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(te+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return me}let _e={};_e[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc($s),Ie(!1),Se(ch),ce(i.CULL_FACE),ge(ys);function ce(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function ke(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Je(D,te){return u[D]!==te?(i.bindFramebuffer(D,te),u[D]=te,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=te),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=te),!0):!1}function He(D,te){let j=g,ye=!1;if(D){j=d.get(te),j===void 0&&(j=[],d.set(te,j));let he=D.textures;if(j.length!==he.length||j[0]!==i.COLOR_ATTACHMENT0){for(let me=0,ze=he.length;me<ze;me++)j[me]=i.COLOR_ATTACHMENT0+me;j.length=he.length,ye=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ye=!0);ye&&i.drawBuffers(j)}function Ye(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let je={[xs]:i.FUNC_ADD,[Su]:i.FUNC_SUBTRACT,[Eu]:i.FUNC_REVERSE_SUBTRACT};je[Tu]=i.MIN,je[Au]=i.MAX;let ne={[Ru]:i.ZERO,[Cu]:i.ONE,[Iu]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[Uu]:i.SRC_ALPHA_SATURATE,[Du]:i.DST_COLOR,[Lu]:i.DST_ALPHA,[Pu]:i.ONE_MINUS_SRC_COLOR,[fh]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[Nu]:i.ONE_MINUS_DST_ALPHA,[Fu]:i.CONSTANT_COLOR,[Ou]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[Hu]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(D,te,j,ye,he,me,ze,tt,le,Ve){if(D===ys){m===!0&&(ke(i.BLEND),m=!1);return}if(m===!1&&(ce(i.BLEND),m=!0),D!==Mu){if(D!==p||Ve!==R){if((x!==xs||E!==xs)&&(i.blendEquation(i.FUNC_ADD),x=xs,E=xs),Ve)switch(D){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ba:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",D);break}else switch(D){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ba:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",D);break}M=null,b=null,S=null,y=null,w.set(0,0,0),C=0,p=D,R=Ve}return}he=he||te,me=me||j,ze=ze||ye,(te!==x||he!==E)&&(i.blendEquationSeparate(je[te],je[he]),x=te,E=he),(j!==M||ye!==b||me!==S||ze!==y)&&(i.blendFuncSeparate(ne[j],ne[ye],ne[me],ne[ze]),M=j,b=ye,S=me,y=ze),(tt.equals(w)===!1||le!==C)&&(i.blendColor(tt.r,tt.g,tt.b,le),w.copy(tt),C=le),p=D,R=!1}function fe(D,te){D.side===Nt?ke(i.CULL_FACE):ce(i.CULL_FACE);let j=D.side===ln;te&&(j=!j),Ie(j),D.blending===qi&&D.transparent===!1?ge(ys):ge(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ye=D.stencilWrite;o.setTest(ye),ye&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Be(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(D){N!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),N=D)}function Se(D){D!==_u?(ce(i.CULL_FACE),D!==k&&(D===ch?i.cullFace(i.BACK):D===bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),k=D}function Qe(D){D!==H&&(B&&i.lineWidth(D),H=D)}function Be(D,te,j){D?(ce(i.POLYGON_OFFSET_FILL),(L!==te||F!==j)&&(L=te,F=j,a.getReversed()&&(te=-te,j=-j),i.polygonOffset(te,j))):ke(i.POLYGON_OFFSET_FILL)}function rt(D){D?ce(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function lt(D){D===void 0&&(D=i.TEXTURE0+z-1),G!==D&&(i.activeTexture(D),G=D)}function mt(D,te,j){j===void 0&&(G===null?j=i.TEXTURE0+z-1:j=G);let ye=W[j];ye===void 0&&(ye={type:void 0,texture:void 0},W[j]=ye),(ye.type!==D||ye.texture!==te)&&(G!==j&&(i.activeTexture(j),G=j),i.bindTexture(D,te||_e[D]),ye.type=D,ye.texture=te)}function O(){let D=W[G];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Bt(){try{i.compressedTexImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function wt(){try{i.texSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function be(){try{i.texSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function $e(){try{i.texStorage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function P(){try{i.texStorage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function T(){try{i.texImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function X(){try{i.texImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function oe(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function ie(D,te){f[D]!==te&&(i.pixelStorei(D,te),f[D]=te)}function pe(D){Z.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function we(D){re.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),re.copy(D))}function Q(D,te){let j=c.get(te);j===void 0&&(j=new WeakMap,c.set(te,j));let ye=j.get(D);ye===void 0&&(ye=i.getUniformBlockIndex(te,D.name),i.uniformBlockBinding(te,ye,ye),j.set(D,ye))}function ee(D,te,j){let he=c.get(te).get(D);l[he]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,j),l[he]=j)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},G=null,W={},u={},l={},d=new WeakMap,g=[],v=null,m=!1,p=null,x=null,M=null,b=null,E=null,S=null,y=null,w=new Ce(0,0,0),C=0,R=!1,N=null,k=null,H=null,L=null,F=null,Z.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:ke,bindFramebuffer:Je,drawBuffers:He,useProgram:Ye,setBlending:ge,setMaterial:fe,setFlipSided:Ie,setCullFace:Se,setLineWidth:Qe,setPolygonOffset:Be,setScissorTest:rt,activeTexture:lt,bindTexture:mt,unbindTexture:O,compressedTexImage2D:Bt,compressedTexImage3D:st,texImage2D:T,texImage3D:X,pixelStorei:ie,getParameter:oe,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:$e,texStorage3D:P,texSubImage2D:wt,texSubImage3D:be,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ge,scissor:pe,viewport:we,reset:ve}}function Wx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,v=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return m?new OffscreenCanvas(P,T):Xr("canvas")}function x(P,T,X){let oe=1,ie=$e(P);if((ie.width>X||ie.height>X)&&(oe=X/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let pe=Math.floor(oe*ie.width),we=Math.floor(oe*ie.height);u===void 0&&(u=p(pe,we));let Q=T?p(pe,we):u;return Q.width=pe,Q.height=we,Q.getContext("2d").drawImage(P,0,0,pe,we),We("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+we+")."),Q}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function M(P){return P.generateMipmaps}function b(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,T,X,oe,ie,pe=!1){if(P!==null){if(i[P]!==void 0)return i[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let we;oe&&(we=e.get("EXT_texture_norm16"),we||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8),X===i.UNSIGNED_SHORT&&we&&(Q=we.R16_EXT),X===i.SHORT&&we&&(Q=we.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),T===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8),X===i.UNSIGNED_SHORT&&we&&(Q=we.RG16_EXT),X===i.SHORT&&we&&(Q=we.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&we&&(Q=we.RGB16_EXT),X===i.SHORT&&we&&(Q=we.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let ee=pe?qr:dt.getTransfer(ie);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=ee===vt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&we&&(Q=we.RGBA16_EXT),X===i.SHORT&&we&&(Q=we.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(P,T){let X;return P?T===null||T===Gn||T===bs?X=i.DEPTH24_STENCIL8:T===Nn?X=i.DEPTH32F_STENCIL8:T===ur&&(X=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gn||T===bs?X=i.DEPTH_COMPONENT24:T===Nn?X=i.DEPTH_COMPONENT32F:T===ur&&(X=i.DEPTH_COMPONENT16),X}function w(P,T){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Yt&&P.minFilter!==an?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);n.get(P).__ref=T,g.add(T),v.register(P,T,T)}function R(P){let T=n.get(P).__ref;T!==void 0&&(g.delete(T),v.unregister(T))}function N(P){H(P.target)}function k(P){L(P.target)}function H(P){P.removeEventListener("dispose",N),R(P),z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function L(P){P.removeEventListener("dispose",k),R(P),$(P)}function F(){for(let P of g){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):H(T))}g.clear(),f.clear()}function z(P){let T=n.get(P);if(T.__webglInit===void 0)return;let X=P.source,oe=d.get(X);if(oe){let ie=oe[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&B(P),Object.keys(oe).length===0&&d.delete(X)}n.remove(P)}function B(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let X=P.source,oe=d.get(X);delete oe[T.__cacheKey],a.memory.textures--}function $(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=P.depthTexture;if(X&&X.renderTarget===P&&H(X),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let pe=0;pe<T.__webglFramebuffer[ie].length;pe++)i.deleteFramebuffer(T.__webglFramebuffer[ie][pe]);else i.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)i.deleteFramebuffer(T.__webglFramebuffer[ie]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let oe=P.textures;for(let ie=0,pe=oe.length;ie<pe;ie++){let we=n.get(oe[ie]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(oe[ie])}n.remove(P)}let V=0;function G(){V=0}function W(){return V}function ae(P){V=P}function Ee(){let P=V;return P>=s.maxTextures&&We("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function Z(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function re(P,T){let X=n.get(P);if(P.isVideoTexture&&Lt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let oe=P.image;if(oe===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(X,P,T);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function ue(P,T){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){fe(X,P,T);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function _e(P,T){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){fe(X,P,T);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function ce(P,T){let X=n.get(P);if(P.version>0&&X.__version!==P.version){Ie(X,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let ke={[cs]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},Je={[Yt]:i.NEAREST,[Gu]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[al]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},He={[$u]:i.NEVER,[Ih]:i.ALWAYS,[Yu]:i.LESS,[Rh]:i.LEQUAL,[Zu]:i.EQUAL,[Ch]:i.GEQUAL,[Ju]:i.GREATER,[Ku]:i.NOTEQUAL};function Ye(P,T){if(T.type===Nn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===an||T.magFilter===al||T.magFilter===Ma||T.magFilter===wi||T.minFilter===an||T.minFilter===al||T.minFilter===Ma||T.minFilter===wi)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ke[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ke[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ke[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Je[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Je[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,He[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Yt||T.minFilter!==Ma&&T.minFilter!==wi||T.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function je(P,T){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",N),C(T));let oe=T.source,ie=d.get(oe);ie===void 0&&(ie={},d.set(oe,ie));let pe=Z(T);if(pe!==P.__cacheKey){ie[pe]===void 0&&(ie[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ie[pe].usedTimes++;let we=ie[P.__cacheKey];we!==void 0&&(ie[P.__cacheKey].usedTimes--,we.usedTimes===0&&B(T)),P.__cacheKey=pe,P.__webglTexture=ie[pe].texture}return X}function ne(P,T,X){return Math.floor(Math.floor(P/X)/T)}function ge(P,T,X,oe){let pe=P.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,oe,T.data);else{pe.sort((D,te)=>D.start-te.start);let we=0;for(let D=1;D<pe.length;D++){let te=pe[we],j=pe[D],ye=te.start+te.count,he=ne(j.start,T.width,4),me=ne(te.start,T.width,4);j.start<=ye+1&&he===me&&ne(j.start+j.count-1,T.width,4)===he?te.count=Math.max(te.count,j.start+j.count-te.start):(++we,pe[we]=j)}pe.length=we+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let D=0,te=pe.length;D<te;D++){let j=pe[D],ye=Math.floor(j.start/4),he=Math.ceil(j.count/4),me=ye%T.width,ze=Math.floor(ye/T.width),tt=he,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,me,ze,tt,le,X,oe,T.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function fe(P,T,X){let oe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=i.TEXTURE_3D);let ie=je(P,T),pe=T.source;t.bindTexture(oe,P.__webglTexture,i.TEXTURE0+X);let we=n.get(pe);if(pe.version!==we.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let le=dt.getPrimaries(dt.workingColorSpace),Ve=T.colorSpace===Si?null:dt.getPrimaries(T.colorSpace),et=T.colorSpace===Si||le===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=x(T.image,!1,s.maxTextureSize);ee=Ge(T,ee);let ve=r.convert(T.format,T.colorSpace),D=r.convert(T.type),te=S(T.internalFormat,ve,D,T.normalized,T.colorSpace,T.isVideoTexture);Ye(oe,T);let j,ye=T.mipmaps,he=T.isVideoTexture!==!0,me=we.__version===void 0||ie===!0,ze=pe.dataReady,tt=w(T,ee);if(T.isDepthTexture)te=y(T.format===Mi,T.type),me&&(he?t.texStorage2D(i.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,ve,D,null));else if(T.isDataTexture)if(ye.length>0){he&&me&&t.texStorage2D(i.TEXTURE_2D,tt,te,ye[0].width,ye[0].height);for(let le=0,Ve=ye.length;le<Ve;le++)j=ye[le],he?ze&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,j.width,j.height,ve,D,j.data):t.texImage2D(i.TEXTURE_2D,le,te,j.width,j.height,0,ve,D,j.data);T.generateMipmaps=!1}else he?(me&&t.texStorage2D(i.TEXTURE_2D,tt,te,ee.width,ee.height),ze&&ge(T,ee,ve,D)):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,ve,D,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){he&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,te,ye[0].width,ye[0].height,ee.depth);for(let le=0,Ve=ye.length;le<Ve;le++)if(j=ye[le],T.format!==qn)if(ve!==null)if(he){if(ze)if(T.layerUpdates.size>0){let et=zh(j.width,j.height,T.format,T.type);for(let Te of T.layerUpdates){let xt=j.data.subarray(Te*et/j.data.BYTES_PER_ELEMENT,(Te+1)*et/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Te,j.width,j.height,1,ve,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,ee.depth,ve,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,te,j.width,j.height,ee.depth,0,j.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,ee.depth,ve,D,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,te,j.width,j.height,ee.depth,0,ve,D,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{he&&me&&t.texStorage2D(i.TEXTURE_2D,tt,te,ye[0].width,ye[0].height);for(let le=0,Ve=ye.length;le<Ve;le++)j=ye[le],T.format!==qn?ve!==null?he?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,j.width,j.height,ve,j.data):t.compressedTexImage2D(i.TEXTURE_2D,le,te,j.width,j.height,0,j.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?ze&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,j.width,j.height,ve,D,j.data):t.texImage2D(i.TEXTURE_2D,le,te,j.width,j.height,0,ve,D,j.data)}else if(T.isDataArrayTexture)if(he){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,te,ee.width,ee.height,ee.depth),ze)if(T.layerUpdates.size>0){let le=zh(ee.width,ee.height,T.format,T.type);for(let Ve of T.layerUpdates){let et=ee.data.subarray(Ve*le/ee.data.BYTES_PER_ELEMENT,(Ve+1)*le/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ve,ee.width,ee.height,1,ve,D,et)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ve,D,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,ve,D,ee.data);else if(T.isData3DTexture)he?(me&&t.texStorage3D(i.TEXTURE_3D,tt,te,ee.width,ee.height,ee.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ve,D,ee.data)):t.texImage3D(i.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,ve,D,ee.data);else if(T.isFramebufferTexture){if(me)if(he)t.texStorage2D(i.TEXTURE_2D,tt,te,ee.width,ee.height);else{let le=ee.width,Ve=ee.height;for(let et=0;et<tt;et++)t.texImage2D(i.TEXTURE_2D,et,te,le,Ve,0,ve,D,null),le>>=1,Ve>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ee.parentNode!==le){le.appendChild(ee),f.add(T),le.onpaint=Ve=>{let et=Ve.changedElements;for(let Te of f)et.includes(Te.image)&&(Te.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let et=i.RGBA,Te=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,et,Te,xt,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(he&&me){let le=$e(ye[0]);t.texStorage2D(i.TEXTURE_2D,tt,te,le.width,le.height)}for(let le=0,Ve=ye.length;le<Ve;le++)j=ye[le],he?ze&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ve,D,j):t.texImage2D(i.TEXTURE_2D,le,te,ve,D,j);T.generateMipmaps=!1}else if(he){if(me){let le=$e(ee);t.texStorage2D(i.TEXTURE_2D,tt,te,le.width,le.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,D,ee)}else t.texImage2D(i.TEXTURE_2D,0,te,ve,D,ee);M(T)&&T.mipmapsAutoUpdate===!0&&b(oe),we.__version=pe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ie(P,T,X){if(T.image.length!==6)return;let oe=je(P,T),ie=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);let pe=n.get(ie);if(ie.version!==pe.__version||oe===!0){t.activeTexture(i.TEXTURE0+X);let we=dt.getPrimaries(dt.workingColorSpace),Q=T.colorSpace===Si?null:dt.getPrimaries(T.colorSpace),ee=T.colorSpace===Si||we===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ve=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,te=[];for(let Te=0;Te<6;Te++)!ve&&!D?te[Te]=x(T.image[Te],!0,s.maxCubemapSize):te[Te]=D?T.image[Te].image:T.image[Te],te[Te]=Ge(T,te[Te]);let j=te[0],ye=r.convert(T.format,T.colorSpace),he=r.convert(T.type),me=S(T.internalFormat,ye,he,T.normalized,T.colorSpace),ze=T.isVideoTexture!==!0,tt=pe.__version===void 0||oe===!0,le=ie.dataReady,Ve=w(T,j);Ye(i.TEXTURE_CUBE_MAP,T);let et;if(T.isDepthTexture){if(me=y(T.format===Mi,T.type),tt)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,j.width,j.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,me,j.width,j.height,0,ye,he,null)}else if(ve){ze&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,me,j.width,j.height);for(let Te=0;Te<6;Te++){et=te[Te].mipmaps;for(let xt=0;xt<et.length;xt++){let Wt=et[xt];T.format!==qn?ye!==null?ze?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt,0,0,Wt.width,Wt.height,ye,Wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt,me,Wt.width,Wt.height,0,Wt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt,0,0,Wt.width,Wt.height,ye,he,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt,me,Wt.width,Wt.height,0,ye,he,Wt.data)}}}else{if(et=T.mipmaps,ze&&tt){et.length>0&&Ve++;let Te=$e(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,me,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(D){ze?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,te[Te].width,te[Te].height,ye,he,te[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,me,te[Te].width,te[Te].height,0,ye,he,te[Te].data);for(let xt=0;xt<et.length;xt++){let Pi=et[xt].image[Te].image;ze?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt+1,0,0,Pi.width,Pi.height,ye,he,Pi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt+1,me,Pi.width,Pi.height,0,ye,he,Pi.data)}}else{ze?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ye,he,te[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,me,ye,he,te[Te]);for(let xt=0;xt<et.length;xt++){let Wt=et[xt];ze?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt+1,0,0,ye,he,Wt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt+1,me,ye,he,Wt.image[Te])}}}M(T)&&T.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),pe.__version=ie.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Se(P,T,X,oe,ie,pe){let we=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),ee=S(X.internalFormat,we,Q,X.normalized,X.colorSpace),ve=n.get(T),D=n.get(X);if(D.__renderTarget=T,!ve.__hasExternalTextures){let te=Math.max(1,T.width>>pe),j=Math.max(1,T.height>>pe);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,pe,ee,te,j,T.depth,0,we,Q,null):t.texImage2D(ie,pe,ee,te,j,0,we,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ie,D.__webglTexture,0,wt(T)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ie,D.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(P,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let oe=T.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,pe=y(T.stencilBuffer,ie),we=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(T),pe,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,P)}else{let oe=T.textures;for(let ie=0;ie<oe.length;ie++){let pe=oe[ie],we=r.convert(pe.format,pe.colorSpace),Q=r.convert(pe.type),ee=S(pe.internalFormat,we,Q,pe.normalized,pe.colorSpace);be(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(T),ee,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(T),ee,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ee,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(P,T,X){let oe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(T.depthTexture);ie.__renderTarget=T;let pe=oe?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||pe.width!==T.width||pe.height!==T.height)&&(pe.width=T.width,pe.height=T.height,T.depthTexture.needsUpdate=!0),oe?ce(T.depthTexture,0):re(T.depthTexture,0);let we=ie.__webglTexture,Q=wt(T),ee=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ve=T.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===vi)be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ee,we,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ee,we,0);else if(T.depthTexture.format===Mi)be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ee,we,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ee,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(P){let T=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let oe=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=oe}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let oe=0;oe<6;oe++)Be(T.__webglFramebuffer[oe],P,oe);else P.texture.mipmaps.length>0?Be(T.__webglFramebuffer[0],P,0):Be(T.__webglFramebuffer,P,0);else if(X){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=i.createRenderbuffer(),Qe(T.__webglDepthbuffer[oe],P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,pe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Qe(T.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(P,T,X){let oe=n.get(P);T!==void 0&&Se(oe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&rt(P)}function mt(P){let T=P.texture,X=n.get(P),oe=n.get(T);P.addEventListener("dispose",k),C(P);let ie=P.textures,pe=P.isWebGLCubeRenderTarget===!0,we=ie.length>1;if(we||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=T.version,a.memory.textures++),pe){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let ee=0;ee<T.mipmaps.length;ee++)X.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else X.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)X.__webglFramebuffer[Q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(we)for(let Q=0,ee=ie.length;Q<ee;Q++){let ve=n.get(ie[Q]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&be(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];X.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let ve=r.convert(ee.format,ee.colorSpace),D=r.convert(ee.type),te=S(ee.internalFormat,ve,D,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),j=wt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,te,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Se(X.__webglFramebuffer[Q][ee],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else Se(X.__webglFramebuffer[Q],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(T)?b(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(we){for(let Q=0,ee=ie.length;Q<ee;Q++){let ve=ie[Q],D=n.get(ve),te=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,D.__webglTexture),Ye(te,ve),Se(X.__webglFramebuffer,P,ve,i.COLOR_ATTACHMENT0+Q,te,0),M(ve)&&b(te)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,oe.__webglTexture),Ye(Q,T),T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Se(X.__webglFramebuffer[ee],P,T,i.COLOR_ATTACHMENT0,Q,ee);else Se(X.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,Q,0);M(T)?b(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&rt(P)}function O(P){let T=P.textures;for(let X=0,oe=T.length;X<oe;X++){let ie=T[X];if(M(ie)&&ie.mipmapsAutoUpdate===!0){let pe=E(P),we=n.get(ie).__webglTexture;t.bindTexture(pe,we),b(pe),t.unbindTexture()}}}let Bt=[];function st(P){if(P.samples>0){if(be(P)===!1){let T=P.textures,X=P.width,oe=P.height,ie=i.COLOR_BUFFER_BIT,pe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(P),Q=T.length>1;if(Q)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let D=n.get(T[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,X,oe,0,0,X,oe,ie,i.NEAREST),l===!0&&(Bt.length=0,Bt.push(i.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Bt.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let D=n.get(T[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function wt(P){return Math.min(s.maxSamples,P.samples)}function be(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Lt(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Ge(P,T){let X=P.colorSpace,oe=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Wr&&X!==Si&&(dt.getTransfer(X)===vt?(oe!==qn||ie!==fn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",X)),T}function $e(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ee,this.resetTextureUnits=G,this.getTextureUnits=W,this.setTextureUnits=ae,this.setTexture2D=re,this.setTexture2DArray=ue,this.setTexture3D=_e,this.setTextureCube=ce,this.rebindTextures=lt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=be,this.dispose=F}function qx(i,e){function t(n,s=Si){let r,a=dt.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return i.BYTE;if(n===Mh)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Ah)return i.RGB;if(n===qn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===hl)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===Sa||n===Ea||n===Ta||n===Aa)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===xl||n===_l||n===bl||n===wl||n===Ra||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===xl)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_l)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Nl||n===Dl||n===kl||n===Ul||n===Fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===Bl||n===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Vl||n===Ca||n===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pn({vertexShader:Xx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends Jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,v=typeof XRWebGLBinding!="undefined",m=new td,p={},x=t.getContextAttributes(),M=null,b=null,E=[],S=[],y=new se,w=null,C=null,R=new $t;R.viewport=new _t;let N=new $t;N.viewport=new _t;let k=[R,N],H=new nl,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=E[Z];return re===void 0&&(re=new js,E[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=E[Z];return re===void 0&&(re=new js,E[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=E[Z];return re===void 0&&(re=new js,E[Z]=re),re.getHandSpace()};function z(Z){let re=S.indexOf(Z.inputSource);if(re===-1)return;let ue=E[re];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,c||a),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<E.length;Z++){let re=S[Z];re!==null&&(S[Z]=null,E[Z].disconnect(re))}L=null,F=null,m.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(M),d=null,u=null,f=null,s=null,b=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,_e=null,ce=null;x.depth&&(ce=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=x.stencil?Mi:vi,_e=x.stencil?bs:Gn);let ke={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new yn(u.textureWidth,u.textureHeight,{format:qn,type:fn,depthTexture:new xi(u.textureWidth,u.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ue={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new yn(d.framebufferWidth,d.framebufferHeight,{format:qn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Z){for(let re=0;re<Z.removed.length;re++){let ue=Z.removed[re],_e=S.indexOf(ue);_e>=0&&(S[_e]=null,E[_e].disconnect(ue))}for(let re=0;re<Z.added.length;re++){let ue=Z.added[re],_e=S.indexOf(ue);if(_e===-1){for(let ke=0;ke<E.length;ke++)if(ke>=S.length){S.push(ue),_e=ke;break}else if(S[ke]===null){S[ke]=ue,_e=ke;break}if(_e===-1)break}let ce=E[_e];ce&&ce.connect(ue)}}function V(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let re=Z.near,ue=Z.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),H.near=N.near=R.near=re,H.far=N.far=R.far=ue,(L!==H.near||F!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),L=H.near,F=H.far),H.layers.mask=Z.layers.mask|6,R.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let _e=Z.parent,ce=H.cameras;V(H,_e);for(let ke=0;ke<ce.length;ke++)V(ce[ke],_e);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),G(Z,H,_e)};function G(Z,re,ue){ue===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Js*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(Z){return p[Z]};let W=null;function ae(Z,re){if(h=re.getViewerPose(c||a),g=re,h!==null){let ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let _e=!1;ue.length!==H.cameras.length&&(H.cameras.length=0,_e=!0);for(let He=0;He<ue.length;He++){let Ye=ue[He],je=null;if(d!==null)je=d.getViewport(Ye);else{let ge=f.getViewSubImage(u,Ye);je=ge.viewport,He===0&&(e.setRenderTargetTextures(b,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(b))}let ne=k[He];ne===void 0&&(ne=new $t,ne.layers.enable(He),ne.viewport=new _t,k[He]=ne),ne.matrix.fromArray(Ye.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ye.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(je.x,je.y,je.width,je.height),He===0&&(H.matrix.copy(ne.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),_e===!0&&H.cameras.push(ne)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let He=f.getDepthInformation(ue[0]);He&&He.isValid&&He.texture&&m.init(He,s.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let He=0;He<ue.length;He++){let Ye=ue[He].camera;if(Ye){let je=p[Ye];je||(je=new ra,p[Ye]=je);let ne=f.getCameraImage(Ye);je.sourceTexture=ne}}}}for(let ue=0;ue<E.length;ue++){let _e=S[ue],ce=E[ue];_e!==null&&ce!==void 0&&ce.update(_e,re,c||a)}W&&W(Z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let Ee=new Nf;Ee.setAnimationLoop(ae),this.setAnimationLoop=function(Z){W=Z},this.dispose=function(){}}},Yx=new at,Gf=new Ze;Gf.set(-1,0,0,0,1,0,0,0,1);function Zx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Oh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,M,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),M=x.envMap,b=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jx(i,e,t,n){let s={},r={};function a(x,M){let b=M.program;n.uniformBlockBinding(x,b,s[x.id])}function o(x,M){let b=s[x.id];b===void 0&&(g(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(x,E);let S=e.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let M=i.createBuffer(),b=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(x){let M=s[x.id],b=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,y=b.length;S<y;S++){let w=b[S];if(Array.isArray(w))for(let C=0,R=w.length;C<R;C++)h(w[C],S,C,E);else h(w,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,M,b,E){if(u(x,M,b,E)===!0){let S=x.__offset,y=x.value;if(Array.isArray(y)){let w=0;for(let C=0;C<y.length;C++){let R=y[C],N=v(R,!0);f(R,x.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function f(x,M,b){typeof x=="number"||typeof x=="boolean"?M[b]=x:x.isMatrix3?(M[b]=x.elements[0],M[b+1]=x.elements[1],M[b+2]=x.elements[2],M[b+3]=0,M[b+4]=x.elements[3],M[b+5]=x.elements[4],M[b+6]=x.elements[5],M[b+7]=0,M[b+8]=x.elements[6],M[b+9]=x.elements[7],M[b+10]=x.elements[8],M[b+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-b),b):x.toArray(M,b)}function u(x,M,b,E){let S=x.value,y=M+"_"+b;if(Array.isArray(S)){E[y]===void 0&&(E[y]=[]);let w=E[y],C=!1;for(let R=0;R<S.length;R++)d(S[R],w,R)===!0&&(C=!0);return C}return d(S,E,y)}function d(x,M,b){if(M[b]===void 0)return typeof x=="number"||typeof x=="boolean"?M[b]=x:ArrayBuffer.isView(x)?M[b]=x.slice():M[b]=x.clone(),!0;{let E=M[b];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return M[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){let M=x.uniforms,b=0,E=16;for(let y=0,w=M.length;y<w;y++){let C=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,N=C.length;R<N;R++){let k=C[R],H=Array.isArray(k.value)?k.value:[k.value],L=Array.isArray(M[y])||Array.isArray(k.value),F=b;for(let B=0,$=H.length;B<$;B++){let V=H[B],G=v(V,L),W=b%E,ae=W%G.boundary,Ee=W+ae;b+=ae,Ee!==0&&E-Ee<G.storage&&(b+=E-Ee),B===0&&(F=b),b+=G.storage}let z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new z((b-F)/Float32Array.BYTES_PER_ELEMENT),k.__offset=F}}let S=b%E;return S>0&&(b+=E-S),x.__size=b,x.__cache={},this}function v(x,M){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):We("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(x){let M=x.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var Kx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function jx(){return si===null&&(si=new ea(Kx,16,16,Xi,Wn),si.name="DFG_LUT",si.minFilter=an,si.magFilter=an,si.wrapS=Yn,si.wrapT=Yn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var pr=class{constructor(e={}){let{canvas:t=ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=fn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=d,m=new Set([fl,ul,dl]),p=new Set([fn,Gn,ur,bs,ll,cl]),x=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},E=null,S=null,y=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,k=null,H=null,L=null,F=null;this._outputColorSpace=kt;let z=0,B=0,$=null,V=-1,G=null,W=new _t,ae=new _t,Ee=null,Z=new Ce(0),re=0,ue=t.width,_e=t.height,ce=1,ke=null,Je=null,He=new _t(0,0,ue,_e),Ye=new _t(0,0,ue,_e),je=!1,ne=new Bi,ge=new No,fe=!1,Ie=!1,Se=new at,Qe=new I,Be=new _t,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function mt(){return $===null?ce:1}let O=n;function Bt(A,U){return t.getContext(A,U)}let st,wt,be,Lt,Ge,$e,P,T,X,oe,ie,pe,we,Q,ee,ve,D,te,j,ye,he,me,ze;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Te,!1),O===null){let U="webgl2";if(O=Bt(U,A),O===null)throw Bt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(A){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Xe("WebGLRenderer: "+A.message),A}function tt(){st=new cy(O),st.init(),he=new qx(O,st),wt=new jv(O,st,e,he),be=new Gx(O,st),wt.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),H=O.createFramebuffer(),L=O.createFramebuffer(),F=O.createFramebuffer(),Lt=new uy(O),Ge=new Cx,$e=new Wx(O,st,be,Ge,wt,he,Lt),P=new ly(R),T=new pg(O),me=new Jv(O,T),X=new hy(O,T,Lt,me),oe=new py(O,X,T,me,Lt),te=new fy(O,wt,$e),ee=new Qv(Ge),ie=new Rx(R,P,st,wt,me,ee),pe=new Zx(R,Ge),we=new Px,Q=new Fx(st),D=new Zv(R,P,be,oe,g,l),ve=new Vx(R,oe,wt),ze=new Jx(O,Lt,wt,be),j=new Kv(O,st,Lt),ye=new dy(O,st,Lt),Lt.programs=ie.programs,R.capabilities=wt,R.extensions=st,R.properties=Ge,R.renderLists=we,R.shadowMap=ve,R.state=be,R.info=Lt}v!==fn&&(C=new gy(v,t.width,t.height,o,s,r));let le=new nd(R,O);this.xr=le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=st.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=st.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(A){A!==void 0&&(ce=A,this.setSize(ue,_e,!1))},this.getSize=function(A){return A.set(ue,_e)},this.setSize=function(A,U,J=!0){if(le.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=A,_e=U,t.width=Math.floor(A*ce),t.height=Math.floor(U*ce),J===!0&&(t.style.width=A+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(ue*ce,_e*ce).floor()},this.setDrawingBufferSize=function(A,U,J){ue=A,_e=U,ce=J,t.width=Math.floor(A*J),t.height=Math.floor(U*J),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(v===fn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(W)},this.getViewport=function(A){return A.copy(He)},this.setViewport=function(A,U,J,q){A.isVector4?He.set(A.x,A.y,A.z,A.w):He.set(A,U,J,q),be.viewport(W.copy(He).multiplyScalar(mt()).round())},this.getScissor=function(A){return A.copy(Ye)},this.setScissor=function(A,U,J,q){A.isVector4?Ye.set(A.x,A.y,A.z,A.w):Ye.set(A,U,J,q),be.scissor(ae.copy(Ye).multiplyScalar(mt()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(A){be.setScissorTest(je=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){Je=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,J=!0){let q=0;if(A){let Y=!1;if($!==null){let Me=$.texture.format;Y=m.has(Me)}if(Y){let Me=$.texture.type,Pe=p.has(Me),xe=D.getClearColor(),Re=D.getClearAlpha(),Fe=xe.r,Ke=xe.g,ct=xe.b;Pe?(x[0]=Fe,x[1]=Ke,x[2]=ct,x[3]=Re,O.clearBufferuiv(O.COLOR,0,x)):(M[0]=Fe,M[1]=Ke,M[2]=ct,M[3]=Re,O.clearBufferiv(O.COLOR,0,M))}else q|=O.COLOR_BUFFER_BIT}U&&(q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),D.dispose(),we.dispose(),Q.dispose(),$e.dispose(),Ge.dispose(),P.dispose(),oe.dispose(),X.dispose(),me.dispose(),ze.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",Md),le.removeEventListener("sessionend",Sd),ns.stop()};function Ve(A){A.preventDefault(),$r("WebGLRenderer: Context Lost."),N=!0}function et(){$r("WebGLRenderer: Context Restored."),N=!1;let A=Lt.autoReset,U=ve.enabled,J=ve.autoUpdate,q=ve.needsUpdate,Y=ve.type;tt(),Lt.autoReset=A,ve.enabled=U,ve.autoUpdate=J,ve.needsUpdate=q,ve.type=Y}function Te(A){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function xt(A){let U=A.target;U.removeEventListener("dispose",xt),Wt(U)}function Wt(A){Pi(A),Ge.remove(A)}function Pi(A){let U=Ge.get(A).programs;U!==void 0&&(U.forEach(function(J){ie.releaseProgram(J)}),A.isShaderMaterial&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,J,q,Y,Me){U===null&&(U=rt);let Pe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,xe=Op(A,U,J,q,Y);be.setMaterial(q,Pe);let Re=J.index,Fe=1;if(q.wireframe===!0){if(Re=X.getWireframeAttribute(J),Re===void 0)return;Fe=2}let Ke=J.drawRange,ct=J.attributes.position,Ne=Ke.start*Fe,ht=(Ke.start+Ke.count)*Fe;Me!==null&&(Ne=Math.max(Ne,Me.start*Fe),ht=Math.min(ht,(Me.start+Me.count)*Fe)),Re!==null?(Ne=Math.max(Ne,0),ht=Math.min(ht,Re.count)):ct!=null&&(Ne=Math.max(Ne,0),ht=Math.min(ht,ct.count));let Ht=ht-Ne;if(Ht<0||Ht===1/0)return;me.setup(Y,q,xe,J,Re);let St,Mt=j;if(Re!==null&&(St=T.get(Re),Mt=ye,Mt.setIndex(St)),Y.isMesh)q.wireframe===!0?(be.setLineWidth(q.wireframeLinewidth*mt()),Mt.setMode(O.LINES)):Mt.setMode(O.TRIANGLES);else if(Y.isLine){let jt=q.linewidth;jt===void 0&&(jt=1),be.setLineWidth(jt*mt()),Y.isLineSegments?Mt.setMode(O.LINES):Y.isLineLoop?Mt.setMode(O.LINE_LOOP):Mt.setMode(O.LINE_STRIP)}else Y.isPoints?Mt.setMode(O.POINTS):Y.isSprite&&Mt.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Mt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let jt=Y._multiDrawStarts,De=Y._multiDrawCounts,sn=Y._multiDrawCount,gt=Re?T.get(Re).bytesPerElement:1,is=Ge.get(q).currentProgram.getUniforms();for(let Qt=0;Qt<sn;Qt++)is.setValue(O,"_gl_DrawID",Qt),Mt.render(jt[Qt]/gt,De[Qt])}else if(Y.isInstancedMesh)Mt.renderInstances(Ne,Ht,Y.count);else if(J.isInstancedBufferGeometry){let jt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,De=Math.min(J.instanceCount,jt);Mt.renderInstances(Ne,Ht,De)}else Mt.render(Ne,Ht)};function wd(A,U,J,q){k!==null&&A.isNodeMaterial&&k.setObject(q,A),fe===!0&&ee.setState(A,J,!1),A.transparent===!0&&A.side===Nt&&A.forceSinglePass===!1?(A.side=ln,A.needsUpdate=!0,Tr(A,U,q),A.side=Ln,A.needsUpdate=!0,Tr(A,U,q),A.side=Nt):Tr(A,U,q)}this.compile=function(A,U,J=null){J===null&&(J=A),k!==null&&k.renderStart(A,U,J),S=Q.get(J),S.init(U),w.push(S),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),A!==J&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Ie=this.localClippingEnabled,fe=ee.init(this.clippingPlanes,Ie),fe===!0&&ee.setGlobalState(this.clippingPlanes,U),k!==null&&ve.render(S.state.shadowsArray,J,U);let q=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Me=Y.material;if(Me)if(Array.isArray(Me))for(let Pe=0;Pe<Me.length;Pe++){let xe=Me[Pe];wd(xe,J,U,Y),q.add(xe)}else wd(Me,J,U,Y),q.add(Me)}),S=w.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(A,U,J=null){let q=this.compile(A,U,J);return new Promise(Y=>{function Me(){if(q.forEach(function(Pe){let Re=Ge.get(Pe).currentProgram;(Re===void 0||Re.isReady())&&q.delete(Pe)}),q.size===0){Y(A);return}setTimeout(Me,10)}st.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Sc=null;function Up(A){Sc&&Sc(A)}function Md(){ns.stop()}function Sd(){ns.start()}let ns=new Nf;ns.setAnimationLoop(Up),typeof self!="undefined"&&ns.setContext(self),this.setAnimationLoop=function(A){Sc=A,le.setAnimationLoop(A),A===null?ns.stop():ns.start()},le.addEventListener("sessionstart",Md),le.addEventListener("sessionend",Sd),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(A,U);let J=le.enabled===!0&&le.isPresenting===!0,q=C!==null&&($===null||J)&&C.begin(R,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(U),U=le.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,$),S=Q.get(A,w.length),S.init(U),S.state.textureUnits=$e.getTextureUnits(),w.push(S),Se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ge.setFromArrayCamera(U):ne.setFromProjectionMatrix(Se,Cn,U.reversedDepth),Ie=this.localClippingEnabled,fe=ee.init(this.clippingPlanes,Ie),E=we.get(A,y.length),E.init(),y.push(E),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Pe=R.xr.getDepthSensingMesh();Pe!==null&&Ec(Pe,U,-1/0,R.sortObjects)}Ec(A,U,0,R.sortObjects),E.finish(),k!==null&&k.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(ke,Je),lt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,lt&&D.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),fe===!0&&ee.beginShadows();let Y=S.state.shadowsArray;if(ve.render(Y,A,U),fe===!0&&ee.endShadows(),(q&&C.hasRenderPass())===!1){let Pe=E.opaque,xe=E.transmissive;if(S.setupLights(),U.isArrayCamera){let Re=U.cameras;if(xe.length>0)for(let Fe=0,Ke=Re.length;Fe<Ke;Fe++){let ct=Re[Fe];Td(Pe,xe,A,ct)}lt&&D.render(A);for(let Fe=0,Ke=Re.length;Fe<Ke;Fe++){let ct=Re[Fe];Ed(E,A,ct,ct.viewport)}}else xe.length>0&&Td(Pe,xe,A,U),lt&&D.render(A),Ed(E,A,U)}$!==null&&B===0&&($e.updateMultisampleRenderTarget($),$e.updateRenderTargetMipmap($)),q&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),me.resetDefaultState(),V=-1,G=null,w.pop(),w.length>0?(S=w[w.length-1],$e.setTextureUnits(S.state.textureUnits),fe===!0&&ee.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,k!==null&&k.renderEnd()};function Ec(A,U,J,q){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Pe=U.isArrayCamera?ge:ne;if(!A.frustumCulled||A.intersectsFrustum(Pe)){q&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Se);let xe=oe.update(A),Re=A.material;Re.visible&&E.push(A,xe,Re,J,Be.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Pe=U.isArrayCamera?ge:ne;if(!A.frustumCulled||A.intersectsFrustum(Pe)){let xe=oe.update(A),Re=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Be.copy(xe.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(Se)),Array.isArray(Re)){let Fe=xe.groups;for(let Ke=0,ct=Fe.length;Ke<ct;Ke++){let Ne=Fe[Ke],ht=Re[Ne.materialIndex];ht&&ht.visible&&E.push(A,xe,ht,J,Be.z,Ne,U)}}else Re.visible&&E.push(A,xe,Re,J,Be.z,null,U)}}}let Me=A.children;for(let Pe=0,xe=Me.length;Pe<xe;Pe++)Ec(Me[Pe],U,J,q)}function Ed(A,U,J,q){let{opaque:Y,transmissive:Me,transparent:Pe}=A;S.setupLightsView(J),fe===!0&&ee.setGlobalState(R.clippingPlanes,J),q&&be.viewport(W.copy(q)),Y.length>0&&Ha(Y,U,J),Me.length>0&&Ha(Me,U,J),Pe.length>0&&Ha(Pe,U,J),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Td(A,U,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Ne=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new yn(1,1,{generateMipmaps:!0,type:Ne?Wn:fn,minFilter:wi,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Me=S.state.transmissionRenderTarget[q.id],Pe=q.viewport||W;Me.setSize(Pe.z*R.transmissionResolutionScale,Pe.w*R.transmissionResolutionScale);let xe=R.getRenderTarget(),Re=R.getActiveCubeFace(),Fe=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor(Z),re=R.getClearAlpha(),re<1&&R.setClearColor(16777215,.5),R.clear(),lt&&D.render(J);let Ke=R.toneMapping;R.toneMapping=ii;let ct=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),fe===!0&&ee.setGlobalState(R.clippingPlanes,q),Ha(A,J,q),$e.updateMultisampleRenderTarget(Me),$e.updateRenderTargetMipmap(Me),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ht=0,Ht=U.length;ht<Ht;ht++){let St=U[ht],{object:Mt,geometry:jt,material:De,group:sn}=St;if(De.side===Nt&&Mt.layers.test(q.layers)){let gt=De.side;De.side=ln,De.needsUpdate=!0,Ad(Mt,J,q,jt,De,sn),De.side=gt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&($e.updateMultisampleRenderTarget(Me),$e.updateRenderTargetMipmap(Me))}R.setRenderTarget(xe,Re,Fe),R.setClearColor(Z,re),ct!==void 0&&(q.viewport=ct),R.toneMapping=Ke}function Ha(A,U,J){let q=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,Me=A.length;Y<Me;Y++){let Pe=A[Y],{object:xe,geometry:Re,group:Fe}=Pe,Ke=Pe.material;Ke.allowOverride===!0&&q!==null&&(Ke=q),xe.layers.test(J.layers)&&Ad(xe,U,J,Re,Ke,Fe)}}function Ad(A,U,J,q,Y,Me){k!==null&&Y.isNodeMaterial&&k.setObject(A,Y),A.onBeforeRender(R,U,J,q,Y,Me),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(R,U,J,q,A,Me),Y.transparent===!0&&Y.side===Nt&&Y.forceSinglePass===!1?(Y.side=ln,Y.needsUpdate=!0,R.renderBufferDirect(J,U,q,Y,A,Me),Y.side=Ln,Y.needsUpdate=!0,R.renderBufferDirect(J,U,q,Y,A,Me),Y.side=Nt):R.renderBufferDirect(J,U,q,Y,A,Me),A.onAfterRender(R,U,J,q,Y,Me)}function Rd(A){let U=0;for(let J of A)J.texture!==null&&U++;return U}function Tr(A,U,J){U.isScene!==!0&&(U=rt);let q=Ge.get(A),Y=S.state.lights,Me=S.state.shadowsArray,Pe=Y.state.version,xe=ie.getParameters(A,Y.state,Me,U,J,S.state.lightProbeGridArray),Re=ie.getProgramCacheKey(xe),Fe=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let Ke=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=P.get(A.envMap||q.environment,Ke),q.envMapRotation=q.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",xt),Fe=new Map,q.programs=Fe,q.programVariants=new Map);let ct=Fe.get(Re);if(ct!==void 0){if(q.currentProgram===ct&&q.lightsStateVersion===Pe)return Id(A,xe),ct}else xe.uniforms=ie.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,J,xe),A.onBeforeCompile(xe,R),ct=ie.acquireProgram(xe,Re),Fe.set(Re,ct),q.uniforms=xe.uniforms;let Ne=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=ee.uniform),Id(A,xe),q.needsLights=Hp(A),q.lightsStateVersion=Pe,q.needsLights&&(Ne.ambientLightColor.value=Y.state.ambient,Ne.lightProbe.value=Y.state.probe,Ne.sunLights.value=Y.state.sun,Ne.sunLightShadows.value=Y.state.sunShadow,Ne.directionalLights.value=Y.state.directional,Ne.directionalLightShadows.value=Y.state.directionalShadow,Ne.spotLights.value=Y.state.spot,Ne.spotLightShadows.value=Y.state.spotShadow,Ne.rectAreaLights.value=Y.state.rectArea,Ne.ltc_1.value=Y.state.rectAreaLTC1,Ne.ltc_2.value=Y.state.rectAreaLTC2,Ne.pointLights.value=Y.state.point,Ne.pointLightShadows.value=Y.state.pointShadow,Ne.hemisphereLights.value=Y.state.hemi,Ne.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ne.sunShadowCascade.value=Y.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Y.state.spotLightMatrix,Ne.spotLightMap.value=Y.state.spotLightMap,Ne.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Rd(S.state.lightProbeGridArray),q.currentProgram=ct,q.uniformsList=null,ct}function Fp(A,U,J,q,Y){let Me=Ge.get(A),Pe=Me.currentProgram.id+","+q+","+Y,xe=Me.programVariants.get(Pe);return xe===void 0?(xe=Tr(A,U,J),Me.programVariants.set(Pe,xe)):(Me.currentProgram=xe,Me.uniformsList=null,Me.outputColorSpace=q,Me.toneMapping=Y),xe}function Cd(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=fr.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Id(A,U){let J=Ge.get(A);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function Op(A,U,J,q,Y){U.isScene!==!0&&(U=rt),$e.resetTextureUnits();let Me=U.fog,Pe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,xe=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:dt.workingColorSpace,Re=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Fe=P.get(q.envMap||Pe,Re),Ke=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ct=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!J.morphAttributes.position,ht=!!J.morphAttributes.normal,Ht=!!J.morphAttributes.color,St=ii;q.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(St=R.toneMapping);let Mt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,jt=Mt!==void 0?Mt.length:0,De=Ge.get(q),sn=S.state.lights;if(fe===!0&&(Ie===!0||A!==G)){let It=A===G&&q.id===V;ee.setState(q,A,It)}let gt=!1,is=!1;q.version===De.__version?De.needsLights&&De.lightsStateVersion!==sn.state.version||Y.isBatchedMesh&&De.batching===!1||!Y.isBatchedMesh&&De.batching===!0||Y.isBatchedMesh&&De.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&De.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&De.instancing===!1||!Y.isInstancedMesh&&De.instancing===!0||Y.isSkinnedMesh&&De.skinning===!1||!Y.isSkinnedMesh&&De.skinning===!0||Y.isInstancedMesh&&De.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&De.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&De.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&De.instancingMorph===!1&&Y.morphTexture!==null||De.envMap!==Fe||q.fog===!0&&De.fog!==Me||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ee.numPlanes||De.numIntersection!==ee.numIntersection)||De.vertexAlphas!==Ke||De.vertexTangents!==ct||De.morphTargets!==Ne||De.morphNormals!==ht||De.morphColors!==Ht||De.morphTargetsCount!==jt||De.numLightProbeGrids!==Rd(S.state.lightProbeGridArray)?gt=!0:(De.outputColorSpace!==xe||De.toneMapping!==St)&&(is=!0):(gt=!0,De.__version=q.version);let Qt=De.currentProgram;(gt===!0||is===!0)&&(Qt=is===!0?Fp(q,U,Y,xe,St):Tr(q,U,Y),k&&q.isNodeMaterial&&k.onUpdateProgram(q,Qt,De));let za=!1,Li=!1,ss=!1,pt=Qt.getUniforms(),Jt=De.uniforms;if(be.useProgram(Qt.program)&&(za=!0,Li=!0,ss=!0),q.id!==V&&(V=q.id,Li=!0),za||G!==A){be.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(O,"projectionMatrix",A.projectionMatrix),pt.setValue(O,"viewMatrix",A.matrixWorldInverse);let qt=pt.map.cameraPosition;qt!==void 0&&qt.setValue(O,Qe.setFromMatrixPosition(A.matrixWorld)),wt.logarithmicDepthBuffer&&pt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),G!==A&&(G=A,Li=!0,ss=!0)}if(De.needsLights&&(sn.state.sunShadowMap.length>0&&pt.setValue(O,"sunShadowMap",sn.state.sunShadowMap,$e),sn.state.directionalShadowMap.length>0&&pt.setValue(O,"directionalShadowMap",sn.state.directionalShadowMap,$e),sn.state.spotShadowMap.length>0&&pt.setValue(O,"spotShadowMap",sn.state.spotShadowMap,$e),sn.state.pointShadowMap.length>0&&pt.setValue(O,"pointShadowMap",sn.state.pointShadowMap,$e)),Y.isSkinnedMesh){pt.setOptional(O,Y,"bindMatrix"),pt.setOptional(O,Y,"bindMatrixInverse");let It=Y.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),pt.setValue(O,"boneTexture",It.boneTexture,$e))}Y.isBatchedMesh&&(pt.setOptional(O,Y,"batchingTexture"),pt.setValue(O,"batchingTexture",Y._matricesTexture,$e),pt.setOptional(O,Y,"batchingIdTexture"),pt.setValue(O,"batchingIdTexture",Y._indirectTexture,$e),pt.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pt.setValue(O,"batchingColorTexture",Y._colorsTexture,$e));let Un=J.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&te.update(Y,J,Qt),(Li||De.receiveShadow!==Y.receiveShadow)&&(De.receiveShadow=Y.receiveShadow,pt.setValue(O,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(Jt.envMapIntensity.value=U.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=jx()),Li){if(pt.setValue(O,"toneMappingExposure",R.toneMappingExposure),De.needsLights&&Bp(Jt,ss),Me&&q.fog===!0&&pe.refreshFogUniforms(Jt,Me),pe.refreshMaterialUniforms(Jt,q,ce,_e,S.state.transmissionRenderTarget[A.id]),De.needsLights&&De.numLightProbeGrids>0){let It=b,qt=0;for(let ci of S.state.lightProbeGridArray)ci.texture!==null&&(It.textures[qt]=ci.texture,It.min[qt]=ci.boundingBox.min,It.max[qt]=ci.boundingBox.max,It.resolution[qt]=ci.resolution,qt++);for(let ci in It)It[ci].length=qt;Jt.probesSH.value=It.textures,Jt.probesMin.value=It.min,Jt.probesMax.value=It.max,Jt.probesResolution.value=It.resolution}fr.upload(O,Cd(De),Jt,$e)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(fr.upload(O,Cd(De),Jt,$e),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pt.setValue(O,"center",Y.center),pt.setValue(O,"modelViewMatrix",Y.modelViewMatrix),pt.setValue(O,"normalMatrix",Y.normalMatrix),pt.setValue(O,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let It=q.uniformsGroups;for(let qt=0,ci=It.length;qt<ci;qt++){let Ld=It[qt];ze.update(Ld,Qt),ze.bind(Ld,Qt)}}return Qt}function Bp(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Hp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,U,J){let q=Ge.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ge.get(A.texture).__webglTexture=U,Ge.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let J=Ge.get(A);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,J=0){$=A,z=U,B=J;let q=null,Y=!1,Me=!1;if(A){let xe=Ge.get(A);if(xe.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),W.copy(A.viewport),ae.copy(A.scissor),Ee=A.scissorTest,be.viewport(W),be.scissor(ae),be.setScissorTest(Ee),V=-1;return}else if(xe.__webglFramebuffer===void 0)$e.setupRenderTarget(A);else if(xe.__hasExternalTextures)$e.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ke=A.depthTexture;if(xe.__boundDepthTexture!==Ke){if(Ke!==null&&Ge.has(Ke)&&(A.width!==Ke.image.width||A.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(A)}}let Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Me=!0);let Fe=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?q=Fe[U][J]:q=Fe[U],Y=!0):A.samples>0&&$e.useMultisampledRTT(A)===!1?q=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(Fe)?q=Fe[J]:q=Fe,W.copy(A.viewport),ae.copy(A.scissor),Ee=A.scissorTest}else W.copy(He).multiplyScalar(ce).floor(),ae.copy(Ye).multiplyScalar(ce).floor(),Ee=je;if(J!==0&&(q=H),be.bindFramebuffer(O.FRAMEBUFFER,q)&&be.drawBuffers(A,q),be.viewport(W),be.scissor(ae),be.setScissorTest(Ee),Y){let xe=Ge.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,J)}else if(Me){let xe=U;for(let Re=0;Re<A.textures.length;Re++){let Fe=Ge.get(A.textures[Re]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Re,Fe.__webglTexture,J,xe)}}else if(A!==null&&J!==0){let xe=Ge.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,J)}V=-1};function Pd(A){let U=Ge.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=wt.textureFormatReadable(A.format),U.__typeReadable=wt.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,J,q,Y,Me,Pe,xe=0){if(!(A&&A.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe],Array.isArray(Re)&&(Re=Re[0])),Re){be.bindFramebuffer(O.FRAMEBUFFER,Re);try{let Fe=A.textures[xe],Ke=Fe.format,ct=Fe.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let Ne=Pd(Fe);if(Ne.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-q&&J>=0&&J<=A.height-Y&&O.readPixels(U,J,q,Y,he.convert(Ke),he.convert(ct),Me)}finally{let Fe=$!==null?Ge.get($).__webglFramebuffer:null;be.bindFramebuffer(O.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,U,J,q,Y,Me,Pe,xe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe],Array.isArray(Re)&&(Re=Re[0])),Re)if(U>=0&&U<=A.width-q&&J>=0&&J<=A.height-Y){be.bindFramebuffer(O.FRAMEBUFFER,Re);let Fe=A.textures[xe],Ke=Fe.format,ct=Fe.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let Ne=Pd(Fe);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.bufferData(O.PIXEL_PACK_BUFFER,Me.byteLength,O.STREAM_READ),O.readPixels(U,J,q,Y,he.convert(Ke),he.convert(ct),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ht=$!==null?Ge.get($).__webglFramebuffer:null;be.bindFramebuffer(O.FRAMEBUFFER,Ht);let St=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ef(O,St,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Me),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ht),O.deleteSync(St),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,J=0){let q=Math.pow(2,-J),Y=Math.floor(A.image.width*q),Me=Math.floor(A.image.height*q),Pe=U!==null?U.x:0,xe=U!==null?U.y:0;$e.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Pe,xe,Y,Me),be.unbindTexture()},this.copyTextureToTexture=function(A,U,J=null,q=null,Y=0,Me=0){let Pe,xe,Re,Fe,Ke,ct,Ne,ht,Ht,St=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(J!==null)Pe=J.max.x-J.min.x,xe=J.max.y-J.min.y,Re=J.isBox3?J.max.z-J.min.z:1,Fe=J.min.x,Ke=J.min.y,ct=J.isBox3?J.min.z:0;else{let pt=Math.pow(2,-Y);Pe=Math.floor(St.width*pt),xe=Math.floor(St.height*pt),A.isDataArrayTexture?Re=St.depth:A.isData3DTexture?Re=Math.floor(St.depth*pt):Re=1,Fe=0,Ke=0,ct=0}q!==null?(Ne=q.x,ht=q.y,Ht=q.z):(Ne=0,ht=0,Ht=0);let Mt=he.convert(U.format),jt=he.convert(U.type),De;U.isData3DTexture?($e.setTexture3D(U,0),De=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?($e.setTexture2DArray(U,0),De=O.TEXTURE_2D_ARRAY):($e.setTexture2D(U,0),De=O.TEXTURE_2D),be.activeTexture(O.TEXTURE0),be.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),be.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),be.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let sn=be.getParameter(O.UNPACK_ROW_LENGTH),gt=be.getParameter(O.UNPACK_IMAGE_HEIGHT),is=be.getParameter(O.UNPACK_SKIP_PIXELS),Qt=be.getParameter(O.UNPACK_SKIP_ROWS),za=be.getParameter(O.UNPACK_SKIP_IMAGES);be.pixelStorei(O.UNPACK_ROW_LENGTH,St.width),be.pixelStorei(O.UNPACK_IMAGE_HEIGHT,St.height),be.pixelStorei(O.UNPACK_SKIP_PIXELS,Fe),be.pixelStorei(O.UNPACK_SKIP_ROWS,Ke),be.pixelStorei(O.UNPACK_SKIP_IMAGES,ct);let Li=A.isDataArrayTexture||A.isData3DTexture,ss=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let pt=Ge.get(A),Jt=Ge.get(U),Un=Ge.get(pt.__renderTarget),It=Ge.get(Jt.__renderTarget);be.bindFramebuffer(O.READ_FRAMEBUFFER,Un.__webglFramebuffer),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let qt=0;qt<Re;qt++)Li&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,Y,ct+qt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(U).__webglTexture,Me,Ht+qt)),O.blitFramebuffer(Fe,Ke,Fe+Pe,Ke+xe,Ne,ht,Ne+Pe,ht+xe,O.DEPTH_BUFFER_BIT,O.NEAREST);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Ge.has(A)){let pt=Ge.get(A),Jt=Ge.get(U);be.bindFramebuffer(O.READ_FRAMEBUFFER,L),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let Un=0;Un<Re;Un++)Li?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pt.__webglTexture,Y,ct+Un):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pt.__webglTexture,Y),ss?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.__webglTexture,Me,Ht+Un):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Jt.__webglTexture,Me),Y!==0?O.blitFramebuffer(Fe,Ke,Fe+Pe,Ke+xe,Ne,ht,Ne+Pe,ht+xe,O.COLOR_BUFFER_BIT,O.NEAREST):ss?O.copyTexSubImage3D(De,Me,Ne,ht,Ht+Un,Fe,Ke,Pe,xe):O.copyTexSubImage2D(De,Me,Ne,ht,Fe,Ke,Pe,xe);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ss?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(De,Me,Ne,ht,Ht,Pe,xe,Re,Mt,jt,St.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(De,Me,Ne,ht,Ht,Pe,xe,Re,Mt,St.data):O.texSubImage3D(De,Me,Ne,ht,Ht,Pe,xe,Re,Mt,jt,St):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Me,Ne,ht,Pe,xe,Mt,jt,St.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Me,Ne,ht,St.width,St.height,Mt,St.data):O.texSubImage2D(O.TEXTURE_2D,Me,Ne,ht,Pe,xe,Mt,jt,St);be.pixelStorei(O.UNPACK_ROW_LENGTH,sn),be.pixelStorei(O.UNPACK_IMAGE_HEIGHT,gt),be.pixelStorei(O.UNPACK_SKIP_PIXELS,is),be.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),be.pixelStorei(O.UNPACK_SKIP_IMAGES,za),Me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(De),be.unbindTexture()},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&$e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$e.setTextureCube(A,0):A.isData3DTexture?$e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$e.setTexture2DArray(A,0):$e.setTexture2D(A,0),be.unbindTexture()},this.resetState=function(){z=0,B=0,$=null,be.reset(),me.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function $i(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ot;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Wf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][u]);let g=Wf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Wf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new bt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<t;g++){let v=h.getComponent(u,g);o.setComponent(u+f,g,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function jl(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],f=["getX","getY","getZ","getW"],u=e*.5,d=Math.log10(1/e),g=Math.pow(10,d),v=u*g;for(let p=0;p<r;p++){let x=n?n.getX(p):p,M="";for(let b=0,E=o.length;b<E;b++){let S=o[b],y=i.getAttribute(S),w=y.itemSize;for(let C=0;C<w;C++)M+=`${Math.trunc(y[f[C]](x)*g+v)},`}M in t?h.push(t[M]):(l.push(x),t[M]=a,h.push(a),a++)}let m=i.clone();for(let p in i.attributes)m.setAttribute(p,qf(i.attributes[p],l,c));for(let p in i.morphAttributes)m.morphAttributes[p]=i.morphAttributes[p].map(x=>qf(x,l,c));return m.setIndex(h),m}function qf(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var Qx=new I(0,1,0),Zt=new I,pn=new I,Mn=new I,e_=i=>i*i*(3-2*i),gr=class{constructor(e,t,{closed:n=!1,samplesPerSeg:s=60,margin:r=.28}={}){this.cps=e,this.closed=n,this.sps=s,this.margin=r,this.regionNames=t;let a=e.length,o=n?a:a-1;this.nSeg=o;let l=o*s+(n?0:1);this.M=l;let c=new Kt(e.map(p=>new I(...p.p)),n,"centripetal",.5);this.curve=c,this.pos=new Float32Array(l*3),this.tan=new Float32Array(l*3),this.nor=new Float32Array(l*3),this.bin=new Float32Array(l*3),this.r=new Float32Array(l),this.allowed=new Float32Array(l),this.beat=new Float32Array(l*3),this.speed=new Float32Array(l),this.rough=new Float32Array(l),this.col=new Float32Array(l*3),this.region=new Uint8Array(l),this.s=new Float64Array(l+1),this.shape=new Float32Array(l*4);let h=e.map(p=>p.r),f=p=>n?(p%a+a)%a:Math.max(0,Math.min(a-1,p)),u=h.map((p,x)=>{let M=p-h[f(x-1)],b=h[f(x+1)]-p;if(!n&&(x===0||x===a-1)||M*b<=0)return 0;let E=(M+b)/2,S=3*Math.min(Math.abs(M),Math.abs(b));return Math.sign(E)*Math.min(Math.abs(E),S)}),d=e.map(p=>{var x;return new Ce((x=p.col)!=null?x:8926003)}),g=p=>Math.max(0,t.indexOf(p)),v=new I;for(let p=0;p<l;p++){let x=p/(o*s);c.getPoint(Math.min(x,1),v),this.pos.set([v.x,v.y,v.z],p*3);let M=Math.floor(p/s);M>=o&&(M=o-1);let b=p/s-M,E=M,S=f(M+1),y=e[E],w=e[S],C=2*b*b*b-3*b*b+1,R=b*b*b-2*b*b+b,N=-2*b*b*b+3*b*b,k=b*b*b-b*b;this.r[p]=C*h[E]+R*u[E]+N*h[S]+k*u[S];let H=e_(b),L=(B,$)=>B+($-B)*H;this.beat[p*3]=L(y.atr,w.atr),this.beat[p*3+1]=L(y.ven,w.ven),this.beat[p*3+2]=L(y.art,w.art),this.speed[p]=L(y.v,w.v),this.rough[p]=L(y.rough,w.rough),Zt.set(d[E].r,d[E].g,d[E].b).lerp(pn.set(d[S].r,d[S].g,d[S].b),H),this.col.set([Zt.x,Zt.y,Zt.z],p*3),this.region[p]=g(y.region);let F=[L(y.ell||0,w.ell||0),L(y.ribs||0,w.ribs||0),L(y.sep||0,w.sep||0),L(y.pump||0,w.pump||0)];this.shape.set(F,p*4);let z=this.r[p]*(1-.1*this.beat[p*3]-.16*this.beat[p*3+1]-this.rough[p]-.04-F[0]-.4*Math.abs(F[2])-.12*F[3]-.03*F[1]);this.allowed[p]=Math.max(.04,z-r)}let m=new I(1,0,0);for(let p=0;p<l;p++){let x=n?(p-1+l)%l:Math.max(0,p-1),M=n?(p+1)%l:Math.min(l-1,p+1);Zt.fromArray(this.pos,M*3).sub(pn.fromArray(this.pos,x*3)).normalize(),this.tan.set([Zt.x,Zt.y,Zt.z],p*3),Mn.crossVectors(Zt,Qx),Mn.lengthSq()<1e-4?Mn.copy(m):Mn.normalize(),m.copy(Mn),this.bin.set([Mn.x,Mn.y,Mn.z],p*3),pn.crossVectors(Mn,Zt).normalize(),this.nor.set([pn.x,pn.y,pn.z],p*3)}this.s[0]=0;for(let p=1;p<l;p++)this.s[p]=this.s[p-1]+Zt.fromArray(this.pos,p*3).distanceTo(pn.fromArray(this.pos,(p-1)*3));this.length=n?this.s[l-1]+Zt.fromArray(this.pos,0).distanceTo(pn.fromArray(this.pos,(l-1)*3)):this.s[l-1],this.s[l]=this.length,this.cpS=e.map((p,x)=>this.s[Math.min(x*s,l-1)]),n&&this.cpS.push(this.length),this._out=this.makeSample(),this._near={k:0,s:0,dist:0,allowed:0,center:new I,beyond:!1}}makeSample(){return{pos:new I,tan:new I,nor:new I,bin:new I,r:0,allowed:0,shape:new _t,beat:new I,speed:0,rough:0,col:new Ce,region:0,regionName:"",k:0,f:0,s:0}}wrapS(e){return this.closed?(e%this.length+this.length)%this.length:Math.max(0,Math.min(this.length,e))}wrapDelta(e){if(!this.closed)return e;let t=this.length;return e=(e%t+t)%t,e>t/2?e-t:e}findK(e){let t=0,n=this.closed?this.M:this.M-1;for(;n-t>1;){let s=t+n>>1;this.s[s]<=e?t=s:n=s}return t}sampleAt(e,t=this._out){e=this.wrapS(e);let n=this.findK(e),s=this.closed?(n+1)%this.M:Math.min(this.M-1,n+1),r=this.s[n+1]-this.s[n],a=r>0?Math.min(1,Math.max(0,(e-this.s[n])/r)):0,o=(h,f,u)=>h[f]+(h[u]-h[f])*a,l=(h,f)=>f.set(o(h,n*3,s*3),o(h,n*3+1,s*3+1),o(h,n*3+2,s*3+2));l(this.pos,t.pos),l(this.tan,t.tan).normalize(),l(this.nor,t.nor).normalize(),l(this.bin,t.bin).normalize(),l(this.beat,t.beat);let c=l(this.col,Mn);return t.col.setRGB(c.x,c.y,c.z),t.r=o(this.r,n,s),t.allowed=o(this.allowed,n,s),t.speed=o(this.speed,n,s),t.rough=o(this.rough,n,s),t.shape&&t.shape.set(o(this.shape,n*4,s*4),o(this.shape,n*4+1,s*4+1),o(this.shape,n*4+2,s*4+2),o(this.shape,n*4+3,s*4+3)),t.region=this.region[n],t.regionName=this.regionNames[t.region],t.k=n,t.f=a,t.s=e,t}sAtCp(e){let t=e*this.sps,n=Math.floor(t),s=t-n,r=this.s[Math.min(n,this.M)],a=this.s[Math.min(n+1,this.M)];return r+(a-r)*s}cpAtS(e){let t=this.findK(this.wrapS(e)),n=this.s[t+1]-this.s[t];return(t+(n>0?(this.wrapS(e)-this.s[t])/n:0))/this.sps}pointAt(e,t,n,s=new I){let r=this.sampleAt(e);return s.copy(r.pos).addScaledVector(r.nor,Math.cos(t)*n).addScaledVector(r.bin,Math.sin(t)*n)}nearest(e,t=-1,n=160){let s=this.M,r=this.pos,a=-1,o=1/0,l=m=>{let p=r[m*3]-e.x,x=r[m*3+1]-e.y,M=r[m*3+2]-e.z,b=p*p+x*x+M*M;b<o&&(o=b,a=m)};if(t<0){for(let p=0;p<s;p+=3)l(p);let m=a;for(let p=-4;p<=4;p++)l(this.closed?(m+p+s)%s:Math.max(0,Math.min(s-1,m+p)))}else{let m=Math.round(t);for(let p=-n;p<=n;p++){let x=m+p;if(this.closed)x=(x%s+s)%s;else if(x<0||x>=s)continue;l(x)}}let c=this._near,h=a,f=!1,u=1/0;for(let m of[-1,1]){let p=a+m;if(this.closed)p=(p+s)%s;else if(p<0||p>=s)continue;Zt.fromArray(r,a*3),pn.fromArray(r,p*3).sub(Zt);let x=pn.lengthSq();if(x===0)continue;let M=Math.max(0,Math.min(1,Mn.copy(e).sub(Zt).dot(pn)/x)),b=Mn.copy(Zt).addScaledVector(pn,M).distanceToSquared(e);b<u&&(u=b,h=a+m*M)}if(this.closed)h=(h+s)%s;else{if(a===0||a===s-1){Zt.fromArray(r,a*3),pn.fromArray(this.tan,a*3);let m=Mn.copy(e).sub(Zt).dot(pn);(a===0&&m<-.05||a===s-1&&m>.05)&&(f=!0)}h=Math.max(0,Math.min(s-1,h))}let d=Math.floor(h),g=h-d,v=this.closed?(d+1)%s:Math.min(s-1,d+1);return c.center.set(r[d*3]+(r[v*3]-r[d*3])*g,r[d*3+1]+(r[v*3+1]-r[d*3+1])*g,r[d*3+2]+(r[v*3+2]-r[d*3+2])*g),c.k=h,c.s=this.s[d]+(this.s[d+1]-this.s[d])*g,c.dist=c.center.distanceTo(e),c.allowed=this.allowed[d]+(this.allowed[v]-this.allowed[d])*g,c.beyond=f,c}};var Ue=(i,e,t,n={})=>{var s,r;return{p:i,r:e,region:t,atr:n.atr||0,ven:n.ven||0,art:n.art||0,v:(s=n.v)!=null?s:3,rough:(r=n.rough)!=null?r:.02,col:n.col,valve:n.valve||null,ell:n.ell||0,ribs:n.ribs||0,sep:n.sep||0,pump:n.pump||0}},Xf=["vein","vc","ra","rv","pa","lung","pv","la","lv","aorta","syscap"],$f=[Ue([-11,-1,-70],1.4,"vein",{v:2.2,col:6038064}),Ue([-14,-1,-64],2,"vein",{v:2.6,col:6038064,ell:.1,pump:1}),Ue([-15,0,-57],2.1,"vein",{v:2.8,col:6038064,valve:"venous",ell:.1,pump:1}),Ue([-15,1,-51],2,"vein",{v:3,col:6038064,valve:"venous",ell:.1,pump:.6}),Ue([-14,2,-44],3.5,"vc",{v:3.4,col:6234153,ell:.12}),Ue([-16,3,-35],3.8,"vc",{v:3.4,col:6234153,ell:.12}),Ue([-15,2,-27],3.7,"vc",{v:3.4,col:6234153,ell:.08}),Ue([-14,1,-21],4.6,"ra",{atr:.4,v:2.6,rough:.05,col:8203056}),Ue([-13,0,-14.5],7,"ra",{atr:1,v:2.2,rough:.1,col:8203056}),Ue([-13,-1,-8.5],6.4,"ra",{atr:1,v:2.4,rough:.1,col:8203056}),Ue([-13,-2,-3],3.7,"rv",{atr:.3,ven:.3,v:3,rough:.04,col:8794159,valve:"tricuspid"}),Ue([-13,-3,3],7,"rv",{ven:1,v:2.6,rough:.15,col:8794159,sep:1}),Ue([-12,-2,9],7,"rv",{ven:1,v:2.8,rough:.15,col:8794159,sep:1}),Ue([-13,0,14],4.4,"rv",{ven:.5,v:3.4,rough:.07,col:8794159}),Ue([-13,2,18.5],3,"pa",{ven:.1,art:.3,v:5,rough:.02,col:10240072,valve:"pulmonary"}),Ue([-14,4,25],3.6,"pa",{art:1,v:5,col:10240072,ribs:1}),Ue([-16,5,34],3.6,"pa",{art:.9,v:5,col:10240072,ribs:1}),Ue([-14,4,43],3.3,"pa",{art:.7,v:4.6,col:10240072,ribs:1}),Ue([-12,3,50],2.6,"pa",{art:.4,v:4,col:10240072}),Ue([-10,2,56],1.35,"lung",{art:.1,v:2.4,col:11754088}),Ue([-7,1,61],.8,"lung",{v:1.3,col:13794442}),Ue([-3,2,64.5],.75,"lung",{v:1.2,col:13794442}),Ue([1,0,66],.75,"lung",{v:1.2,col:13794442}),Ue([5,2,64],.75,"lung",{v:1.2,col:13794442}),Ue([8,1,60],.85,"lung",{v:1.4,col:13794442}),Ue([10,2,55],1.5,"pv",{v:2.6,col:11684432}),Ue([12,3,49],2.6,"pv",{v:3.6,col:10893888,ell:.08}),Ue([14,4,41],3,"pv",{v:3.8,col:10893888,ell:.08}),Ue([15,3,33],3.1,"pv",{v:3.8,col:10893888,ell:.08}),Ue([14,2,25.5],3.2,"pv",{v:3.6,col:10893888}),Ue([13,1,19.5],4.3,"la",{atr:.4,v:2.6,rough:.04,col:9383729}),Ue([13,0,14],6.2,"la",{atr:1,v:2.2,rough:.08,col:9383729}),Ue([13,-1,9],5.8,"la",{atr:1,v:2.4,rough:.08,col:9383729}),Ue([13,-2,3.5],3.6,"lv",{atr:.3,ven:.3,v:3,rough:.04,col:9054762,valve:"bicuspid"}),Ue([13,-3,-2.5],6.4,"lv",{ven:1,v:2.6,rough:.17,col:9054762,sep:-.35}),Ue([12,-2,-8.5],6.4,"lv",{ven:1,v:2.8,rough:.17,col:9054762,sep:-.35}),Ue([13,0,-13],4.2,"lv",{ven:.5,v:3.6,rough:.07,col:9054762}),Ue([13,2,-17.5],3.3,"aorta",{ven:.1,art:.3,v:6,rough:.02,col:11882586,valve:"aortic"}),Ue([13,5,-22],4,"aorta",{art:1,v:6,col:11882586,ribs:1}),Ue([12,11,-28],4,"aorta",{art:1,v:6,col:11882586,ribs:1}),Ue([10,15,-36],4,"aorta",{art:.9,v:6,col:11882586,ribs:1}),Ue([11,12,-45],3.8,"aorta",{art:.7,v:5.6,col:11882586,ribs:1}),Ue([13,6,-52],3.5,"aorta",{art:.5,v:5,col:11882586,ribs:1}),Ue([14,2,-59],2.8,"aorta",{art:.3,v:4.2,col:11882586,ribs:.8}),Ue([12,1,-65],1.35,"syscap",{art:.1,v:2.4,col:12082536}),Ue([8,0,-70],.8,"syscap",{v:1.3,col:13135996}),Ue([4,1,-73],.75,"syscap",{v:1.2,col:13135996}),Ue([0,-1,-74.5],.75,"syscap",{v:1.2,col:13135996}),Ue([-4,0,-74],.75,"syscap",{v:1.2,col:13135996}),Ue([-8,-1,-73],.85,"syscap",{v:1.4,col:11557480})],id=[[19.7,24.3],[44.7,49.3]],Yf=37.45,Zf=[Ue([22.5,3.5,-20],1.55,"coronary",{art:.3,v:3.4,col:11882586,ribs:.7}),Ue([25.5,1.5,-15.5],1.5,"coronary",{art:.2,v:3.2,col:11882586,ribs:.7}),Ue([26.5,0,-10.5],1.45,"coronary",{art:.1,v:3,col:11685206}),Ue([26.5,-2,-5.5],1.4,"coronary",{v:3,col:11685206}),Ue([25.5,-4,-.5],1.05,"myo",{v:2,col:11030620}),Ue([24.5,-5,3],.8,"myo",{v:1.3,col:12610168}),Ue([23.8,-5.8,5.6],.6,"myo",{v:1,col:12610168})],Jf=[{id:"ivc_trib_a",cpf:4.7,dir:[1,-.25,.1],r:1.35,kind:"vein",name:"vein from a kidney"},{id:"ivc_trib_b",cpf:5.5,dir:[-1,-.2,0],r:1.45,kind:"vein",name:"vein from a kidney"},{id:"pa_left",cpf:17.35,dir:[-1,.25,0],r:2.2,kind:"artery",name:"branch to the other lung"},{id:"pv_join",cpf:28.2,dir:[1,.15,0],r:1.9,kind:"vein",name:"pulmonary vein from another part of the lung"},{id:"arch_1",cpf:39.45,dir:[.15,1,.2],r:1.35,kind:"artery",name:"artery to the right arm and head"},{id:"arch_2",cpf:39.95,dir:[0,1,0],r:1.1,kind:"artery",name:"artery to the head"},{id:"arch_3",cpf:40.45,dir:[-.1,1,-.2],r:1.15,kind:"artery",name:"artery to the left arm"},{id:"desc_1",cpf:42.6,dir:[1,-.1,0],r:1.3,kind:"artery",name:"artery to an organ"},{id:"art_1",cpf:44.35,dir:[.2,-1,0],r:.75,kind:"artery",name:"arteriole to other capillaries"}],sd=[.4,.6],Kf={venous:{leaves:2,kind:"venous",name:"Valve in a leg vein"},tricuspid:{leaves:3,kind:"av",name:"Tricuspid valve"},pulmonary:{leaves:3,kind:"sl",name:"Pulmonary valve"},bicuspid:{leaves:2,kind:"av",name:"Bicuspid (mitral) valve"},aortic:{leaves:3,kind:"sl",name:"Aortic valve"}};var Dn=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),oi=new Uint8Array(512),Da=new Uint8Array(512);(function(e){let t=new Uint8Array(256);for(let n=0;n<256;n++)t[n]=n;for(let n=255;n>0;n--){e=e*16807%2147483647;let s=e%(n+1),r=t[n];t[n]=t[s],t[s]=r}for(let n=0;n<512;n++)oi[n]=t[n&255],Da[n]=oi[n]%12})(1337);var t_=1/3,ai=1/6;function Sn(i,e,t){let n,s,r,a,o=(i+e+t)*t_,l=Math.floor(i+o),c=Math.floor(e+o),h=Math.floor(t+o),f=(l+c+h)*ai,u=i-(l-f),d=e-(c-f),g=t-(h-f),v,m,p,x,M,b;u>=d?d>=g?(v=1,m=0,p=0,x=1,M=1,b=0):u>=g?(v=1,m=0,p=0,x=1,M=0,b=1):(v=0,m=0,p=1,x=1,M=0,b=1):d<g?(v=0,m=0,p=1,x=0,M=1,b=1):u<g?(v=0,m=1,p=0,x=0,M=1,b=1):(v=0,m=1,p=0,x=1,M=1,b=0);let E=u-v+ai,S=d-m+ai,y=g-p+ai,w=u-x+2*ai,C=d-M+2*ai,R=g-b+2*ai,N=u-1+3*ai,k=d-1+3*ai,H=g-1+3*ai,L=l&255,F=c&255,z=h&255,B=.6-u*u-d*d-g*g;if(B<0)n=0;else{let W=Da[L+oi[F+oi[z]]]*3;B*=B,n=B*B*(Dn[W]*u+Dn[W+1]*d+Dn[W+2]*g)}let $=.6-E*E-S*S-y*y;if($<0)s=0;else{let W=Da[L+v+oi[F+m+oi[z+p]]]*3;$*=$,s=$*$*(Dn[W]*E+Dn[W+1]*S+Dn[W+2]*y)}let V=.6-w*w-C*C-R*R;if(V<0)r=0;else{let W=Da[L+x+oi[F+M+oi[z+b]]]*3;V*=V,r=V*V*(Dn[W]*w+Dn[W+1]*C+Dn[W+2]*R)}let G=.6-N*N-k*k-H*H;if(G<0)a=0;else{let W=Da[L+1+oi[F+1+oi[z+1]]]*3;G*=G,a=G*G*(Dn[W]*N+Dn[W+1]*k+Dn[W+2]*H)}return 32*(n+s+r+a)}function kn(i=1){let e=i>>>0||1;return()=>(e^=e<<13,e^=e>>>17,e^=e<<5,(e>>>0)%1e6/1e6)}function ka(i,e,t,{ringStep:n=.35,radial:s=40,texLen:r=7,texAround:a=4}={}){let o=Math.max(2,Math.ceil((t-e)/n)+1),l=s+1,c=o*l,h=new Float32Array(c*3),f=new Float32Array(c*2),u=new Float32Array(c*3),d=new Float32Array(c*3),g=new Float32Array(c*3),v=new Float32Array(c),m=i.makeSample(),p=new I,x=new I;for(let S=0;S<o;S++){let y=e+(t-e)*S/(o-1);i.sampleAt(y,m);let w=Math.min(1,m.rough/.12),[C,R,N,k]=[m.shape.x,m.shape.y,m.shape.z,m.shape.w];x.set(Math.sign(N)||1,0,0).addScaledVector(m.tan,-m.tan.x*(Math.sign(N)||1)).normalize();let H=R*(.5+.5*Math.sin(y*Math.PI*2/1.15+Sn(y*.2,3.1,0)*1.5));for(let L=0;L<l;L++){let F=L%s/s*Math.PI*2,z=Math.cos(F),B=Math.sin(F);p.copy(m.nor).multiplyScalar(z).addScaledVector(m.bin,B);let $=Sn(y*.33,z*1.8,B*1.8),V=Sn(y*.11+17.3,z*4.2,B*4.2),G=Math.pow(1-Math.abs(V),5),W=Sn(y*.9,z*6,B*6),ae=.028*$+.012*W-m.rough*G;if(ae+=-.022*H-R*.012*W,ae+=C*Math.cos(2*F+.6),N!==0){let _e=Math.max(0,p.dot(x));ae-=Math.abs(N)*.38*_e*_e*(1-.6*G*w)}let Ee=m.r*(1+ae),Z=(S*l+L)*3;h[Z]=m.pos.x+p.x*Ee,h[Z+1]=m.pos.y+p.y*Ee,h[Z+2]=m.pos.z+p.z*Ee,d[Z]=m.pos.x,d[Z+1]=m.pos.y,d[Z+2]=m.pos.z,g[Z]=m.beat.x,g[Z+1]=m.beat.y,g[Z+2]=m.beat.z,v[S*l+L]=k;let re=.82+.16*$+.45*G*w+.06*W;if(re+=R*.1*H-C*.06,N!==0){let _e=Math.max(0,p.dot(x));re+=.12*_e*_e*Math.abs(N)}u[Z]=Math.min(1,m.col.r*re),u[Z+1]=Math.min(1,m.col.g*re),u[Z+2]=Math.min(1,m.col.b*re);let ue=(S*l+L)*2;f[ue]=y/r,f[ue+1]=L/s*a}}let M=[];for(let S=0;S<o-1;S++)for(let y=0;y<s;y++){let w=S*l+y,C=(S+1)*l+y,R=C+1,N=w+1;M.push(w,C,N,C,R,N)}let b=new ot;b.setIndex(M),b.setAttribute("position",new bt(h,3)),b.setAttribute("uv",new bt(f,2)),b.setAttribute("color",new bt(u,3)),b.setAttribute("aCenter",new bt(d,3)),b.setAttribute("aBeat",new bt(g,3)),b.setAttribute("aPump",new bt(v,1)),b.computeVertexNormals();let E=b.attributes.normal.array;for(let S=0;S<o;S++){let y=S*l*3,w=(S*l+s)*3;for(let C=0;C<3;C++){let R=(E[y+C]+E[w+C])/2;E[y+C]=E[w+C]=R}}return b.computeBoundingSphere(),b}var Yi={uA:{value:0},uV:{value:0},uP:{value:0},uAmp:{value:1},uTime:{value:0},uM:{value:0}},rd=12;function vr({map:i=null,translucent:e=!1,opacity:t=.42,rim:n=16738906,rimStrength:s=.16,holes:r=[],key:a="wall"}={}){let o=new ft({vertexColors:!0,map:i,bumpMap:i,bumpScale:e?.25:.55,roughness:e?.55:.68,metalness:0,transparent:e,opacity:e?t:1,side:e?Nt:Ln,depthWrite:!e}),l=[];for(let f=0;f<rd;f++){let u=r[f];l.push(u?new _t(u.c.x,u.c.y,u.c.z,u.r):new _t(0,0,0,0))}let c={uHoles:{value:l}};o.userData.holes=c;let h={uRimColor:{value:new Ce(n)},uRim:{value:s}};return o.onBeforeCompile=f=>{Object.assign(f.uniforms,Yi,c,h),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 aCenter; attribute vec3 aBeat; attribute float aPump;
        uniform float uA; uniform float uV; uniform float uP; uniform float uAmp; uniform float uM;
        varying vec3 vWPos;`).replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
        float beatScale = 1.0 - uAmp * (0.10 * aBeat.x * uA + 0.16 * aBeat.y * uV - 0.05 * aBeat.z * uP) - 0.12 * aPump * uM;
        transformed = aCenter + (transformed - aCenter) * beatScale;`).replace("#include <project_vertex>",`#include <project_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec4 uHoles[${rd}]; uniform vec3 uRimColor; uniform float uRim;
        varying vec3 vWPos;
        // cheap 3D value noise for organic mottling of the tissue colour
        float hsh(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        float vnoise(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(hsh(i), hsh(i + vec3(1,0,0)), f.x), mix(hsh(i + vec3(0,1,0)), hsh(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(hsh(i + vec3(0,0,1)), hsh(i + vec3(1,0,1)), f.x), mix(hsh(i + vec3(0,1,1)), hsh(i + vec3(1,1,1)), f.x), f.y), f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
        float mottle = 0.6 * vnoise(vWPos * 0.45) + 0.4 * vnoise(vWPos * 1.7);
        diffuseColor.rgb *= 0.86 + 0.24 * mottle;`).replace("void main() {",`void main() {
        for (int i = 0; i < ${rd}; i++) { if (uHoles[i].w > 0.0 && distance(vWPos, uHoles[i].xyz) < uHoles[i].w) discard; }`).replace("#include <opaque_fragment>",`
        float rimF = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
        outgoingLight += uRimColor * rimF * uRim;
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>a+(e?"-t":"-o"),o}function ad(i){let e=document.createElement("canvas");return e.width=e.height=i,e}function jf(i=512){let e=ad(i),t=e.getContext("2d"),n=t.createImageData(i,i),s=n.data,r=6,a=12,o=kn(77),l=[];for(let f=0;f<a;f++)for(let u=0;u<r;u++)l.push([(u+.15+.7*o())/r,(f+.15+.7*o())/a]);let c=.45;for(let f=0;f<i;f++){let u=f/i,d=Math.floor(u*a);for(let g=0;g<i;g++){let v=g/i,m=Math.floor(v*r),p=9,x=9;for(let w=-1;w<=1;w++)for(let C=-1;C<=1;C++){let R=(m+C+r)%r,N=(d+w+a)%a,k=l[N*r+R],H=k[0]+Math.floor((m+C)/r)*0-v,L=k[1]-u;H-=Math.round(H),L-=Math.round(L);let F=Math.sqrt(H*c*(H*c)+L*L);F<p?(x=p,p=F):F<x&&(x=F)}let M=Math.min(1,(x-p)/.018),b=Math.max(0,1-p/.022),E=.5+.5*Math.sin((u*64+Math.sin(v*Math.PI*4)*.6)*Math.PI*2),S=175+55*M+20*b-10*E;S=Math.max(0,Math.min(255,S));let y=(f*i+g)*4;s[y]=S,s[y+1]=S,s[y+2]=S,s[y+3]=255}}t.putImageData(n,0,0);let h=new us(e);return h.wrapS=h.wrapT=cs,h.colorSpace=kt,h.anisotropy=4,h}function Qf(i=256){let e=ad(i),t=e.getContext("2d");t.fillStyle="#d9a0a0",t.fillRect(0,0,i,i);for(let r=0;r<i;r+=8)t.fillStyle="rgba(110,30,40,0.45)",t.fillRect(r,0,3,i),t.fillStyle="rgba(255,220,220,0.25)",t.fillRect(r+4,0,2,i);let n=kn(5);for(let r=0;r<6;r++)t.fillStyle="rgba(80,40,110,0.55)",t.beginPath(),t.ellipse(n()*i,n()*i,14,5,0,0,Math.PI*2),t.fill();let s=new us(e);return s.wrapS=s.wrapT=cs,s.colorSpace=kt,s}function ep(i=64){let e=ad(i),t=e.getContext("2d"),n=t.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.65)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,i,i);let s=new us(e);return s.colorSpace=kt,s}var li=new I,Ql=class{constructor(e,t){this.cl=e,this.group=new Et,this.items=[];let n=new ft({color:15253688,roughness:.7,side:Nt,emissive:2098694}),s=new ft({color:15258312,roughness:.7}),r=new Hi({color:15982034,transparent:!0,opacity:.85}),a=t==="low"?8:14,o=t==="low"?5:9;e.cps.forEach((l,c)=>{if(!l.valve)return;let h=Kf[l.valve],f=e.cpS[c],u=e.sampleAt(f,e.makeSample()),d=u.r*.97,g=u.pos.clone(),v=u.tan.clone(),m=u.nor.clone(),p=u.bin.clone(),x=h.leaves,M=h.kind==="av"?1*d:h.kind==="venous"?1.1*d:.7*d,b=[],E=[],S=[],y=(L,F)=>F.copy(m).multiplyScalar(Math.cos(L)).addScaledVector(p,Math.sin(L)),w=[];for(let L=0;L<x;L++){let F=L*Math.PI*2/x+.02,z=(L+1)*Math.PI*2/x-.02,B=b.length/3;for(let $=0;$<=o;$++){let V=$/o;for(let G=0;G<=a;G++){let W=G/a,ae=F+(z-F)*W;y(ae,li);let Ee=Math.sin(Math.PI*W),Z=-d*(h.kind==="sl"?.26:h.kind==="venous"?.12:.16)*Math.sin(Math.PI*V)*(.4+.6*Ee),re=h.kind==="venous"?d*.55*V:0,ue=g.clone().addScaledVector(li,d*(1-V)).addScaledVector(v,Z+re),_e=g.clone().addScaledVector(li,d*(.96-.12*V-.06*Ee*V)).addScaledVector(v,M*V);b.push(ue.x,ue.y,ue.z),E.push(_e.x,_e.y,_e.z)}}for(let $=0;$<o;$++)for(let V=0;V<a;V++){let G=B+$*(a+1)+V,W=G+a+1;S.push(G,W,G+1,W,W+1,G+1)}if(h.kind==="av")for(let $ of[.2,.5,.8]){let V=F+(z-F)*$,G=e.pointAt(f+d*1.6,V,e.sampleAt(f+d*1.6).r*.72);w.push({f:$,th:V,u:.85,anchor:G})}}let C=new ot;C.setIndex(S),C.setAttribute("position",new qe(b,3)),C.computeVertexNormals();let R=new ot;R.setIndex(S),R.setAttribute("position",new qe(E,3)),R.computeVertexNormals(),C.morphAttributes.position=[R.attributes.position],C.morphAttributes.normal=[R.attributes.normal];let N=new Oe(C,n);N.morphTargetInfluences=[0],this.group.add(N);let k=new Oe(new ti(d*1,d*.07,8,48),s);k.position.copy(g),k.quaternion.setFromUnitVectors(new I(0,0,1),v),this.group.add(k);let H=null;if(w.length){let L=new ot;L.setAttribute("position",new qe(new Float32Array(w.length*6),3)),H=new ta(L,r),H.frustumCulled=!1,this.group.add(H);let F=new ft({color:9054762,roughness:.6});for(let z=0;z<w.length;z+=3){let B=w[z+1].anchor,$=new Oe(new fs(d*.16,d*.5,10),F);$.position.copy(B);let V=u.pos.clone().sub(B).normalize();$.quaternion.setFromUnitVectors(new I(0,1,0),V.negate()),$.position.addScaledVector(V,-d*.12),this.group.add($)}}this.items.push({id:l.valve,info:h,s:f,cpIndex:c,mesh:N,C:g,T:v,N:m,B:p,R:d,L:M,freePts:w,chords:H,open:0,phase:this.items.filter(L=>L.info.kind==="venous").length*.9})})}update(e,t){for(let n of this.items){let s;if(n.info.kind==="av")s=e.av;else if(n.info.kind==="sl")s=e.sl;else{let r=.5+.5*Math.sin(t*Math.PI*2/3.6-n.phase),a=Math.max(0,Math.min(1,(r-.3)/.4));s=a*a*(3-2*a)}if(n.open=s,n.mesh.morphTargetInfluences[0]=s,n.chords){let r=n.chords.geometry.attributes.position.array;n.freePts.forEach((a,o)=>{li.copy(n.N).multiplyScalar(Math.cos(a.th)).addScaledVector(n.B,Math.sin(a.th));let l=Math.sin(Math.PI*a.f),c=-n.R*.16*Math.sin(Math.PI*a.u)*(.4+.6*l),h=n.C.x+li.x*n.R*(1-a.u)+n.T.x*c,f=n.C.y+li.y*n.R*(1-a.u)+n.T.y*c,u=n.C.z+li.z*n.R*(1-a.u)+n.T.z*c,d=n.R*(.96-.12*a.u-.06*l*a.u),g=n.C.x+li.x*d+n.T.x*n.L*a.u,v=n.C.y+li.y*d+n.T.y*n.L*a.u,m=n.C.z+li.z*d+n.T.z*n.L*a.u;r[o*6]=h+(g-h)*s,r[o*6+1]=f+(v-f)*s,r[o*6+2]=u+(m-u)*s,r[o*6+3]=a.anchor.x,r[o*6+4]=a.anchor.y,r[o*6+5]=a.anchor.z}),n.chords.geometry.attributes.position.needsUpdate=!0}}}};function rp(i,e){let t=new ms(i,e);return t.deleteAttribute("normal"),t.deleteAttribute("uv"),jl(t)}var Ti=.42;function Ua(i=Ti,e=32,t=12){let o=[],l=[];for(let p=1;p<=t;p++){let x=p/t,M=Math.sin(x*Math.PI/2);o.push(M*i),l.push(.5*Math.cos(x*Math.PI/2)*(.81+7.83*M*M+-4.39*M**4)/3.91*i)}let c=.5*.81/3.91*i,h=[0,c,0],f=[];for(let p=0;p<t;p++)f.push([o[p],l[p]]);for(let p=t-2;p>=0;p--)f.push([o[p],-l[p]]);f.forEach(([p,x])=>{for(let M=0;M<e;M++){let b=M/e*Math.PI*2;h.push(Math.cos(b)*p,x,-Math.sin(b)*p)}}),h.push(0,-c,0);let u=[],d=p=>1+p*e,g=h.length/3-1;for(let p=0;p<e;p++)u.push(0,d(0)+p,d(0)+(p+1)%e);for(let p=0;p<f.length-1;p++)for(let x=0;x<e;x++){let M=d(p)+x,b=d(p)+(x+1)%e,E=d(p+1)+x,S=d(p+1)+(x+1)%e;u.push(M,E,b,b,E,S)}let v=d(f.length-1);for(let p=0;p<e;p++)u.push(g,v+(p+1)%e,v+p);let m=new ot;return m.setIndex(u),m.setAttribute("position",new qe(h,3)),m.computeVertexNormals(),m.computeBoundingSphere(),m}function ld({instanced:i=!0}={}){let e=new ft({color:16777215,roughness:.72,metalness:0,emissive:851968});return e.onBeforeCompile=t=>{i&&(t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          float sxz = length(instanceMatrix[0].xyz);
          float ratio = length(instanceMatrix[1].xyz) / max(1e-5, sxz);
          float deform = clamp((ratio - 1.0) / 0.6, 0.0, 1.0);
          transformed.y /= ratio;
          float rr = clamp(dot(transformed.xz, transformed.xz) / ${(Ti*Ti).toFixed(4)}, 0.0, 1.0);
          transformed.y += deform * ${(Ti*.42).toFixed(4)} * (1.0 - rr);
          transformed.xz *= 1.0 - 0.1 * deform;
        #endif`)),t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      float rbcRim = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
      outgoingLight += diffuseColor.rgb * vec3(0.32, 0.05, 0.05) * rbcRim;
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"rbc"+(i?"i":""),e}function ap(i=.8){let e=rp(i,4),t=e.attributes.position,n=new I;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);let r=Sn(n.x*4,n.y*4,n.z*4)*.08+Sn(n.x*11,n.y*11,n.z*11)*.035;n.multiplyScalar(1+r),t.setXYZ(s,n.x,n.y,n.z)}return e.computeVertexNormals(),e}function op(i=.16){let e=rp(i,2),t=e.attributes.position,n=new I;for(let s=0;s<t.count;s++)n.fromBufferAttribute(t,s),n.y*=.45,n.multiplyScalar(1+.25*Sn(n.x*20,n.y*20,n.z*20)),t.setXYZ(s,n.x,n.y,n.z);return e.computeVertexNormals(),e}var n_=new Ce(5901075),i_=new Ce(14164524);function s_(i,e){return e.copy(n_).lerp(i_,Math.max(0,Math.min(1,i)))}var tp=new at,od=new Ut,np=new Ut,ec=new I,ip=new I,r_=new Ce,a_=new I(0,1,0),o_=1.5*2*Ti,sp=1.1,Ss=class{constructor({cl:e,count:t,geometry:n,material:s,kind:r="rbc",windowAhead:a=55,windowBehind:o=18,cellRadius:l=Ti,oxyFn:c=null,wallBias:h=0,speedMul:f=1,seed:u=3,branch:d=!1}){this.cl=e,this.count=t,this.kind=r,this.ahead=a,this.behind=o,this.cellRadius=l,this.oxyFn=c,this.wallBias=h,this.speedMul=f,this.branch=d,this.mesh=new yi(n,s,t),this.mesh.instanceMatrix.setUsage(ws),this.mesh.frustumCulled=!1,c&&(this.mesh.instanceColor=new Qn(new Float32Array(t*3),3),this.mesh.instanceColor.setUsage(ws)),this.rand=kn(u),this.s=new Float32Array(t),this.ang=new Float32Array(t),this.rad=new Float32Array(t),this.rot=new Float32Array(t),this.spin=new Float32Array(t),this.scale=new Float32Array(t),this.axes=[];for(let g=0;g<t;g++)this.axes.push(new I(this.rand()-.5,this.rand()-.5,this.rand()-.5).normalize());this.smp=e.makeSample(),this.active=t,this.extraSpeed=null,this.radiusFn=null,this.seeded=!1,this.narrow=new Uint8Array(t),this.show=new Float32Array(t).fill(1),this.want=new Uint8Array(t).fill(1),this._order=[]}queueCapillaries(e){let t=this._order;t.length=0;for(let a=0;a<this.active;a++)this.narrow[a]?t.push(a):this.want[a]=1;let n=a=>this.cl.wrapS(this.s[a]);t.sort((a,o)=>n(o)-n(a));let s=1/0;for(let a of t){let o=n(a);s-o>=o_?(this.want[a]=1,s=o):this.want[a]=0}let r=Math.min(1,e*5);for(let a=0;a<this.active;a++)this.show[a]+=(this.want[a]-this.show[a])*r}setActive(e){this.active=Math.min(this.count,e),this.mesh.count=this.active}spawnS(e,t){let n=this.cl;for(let s=0;s<8;s++){let r;this.branch?r=t?this.rand()*n.length*.98:this.rand()*1.5:r=t?e-this.behind+this.rand()*(this.ahead+this.behind):e-this.behind+this.rand()*this.behind*.6;let a=n.sampleAt(r,this.smp).r;if(this.rand()<a*a/16+.04||s===7)return r}}init(e,t,n){this.s[e]=this.spawnS(t,n),this.ang[e]=this.rand()*Math.PI*2;let s=this.rand();this.rad[e]=this.wallBias>0?.75+.25*s:Math.sqrt(s)*.95,this.rot[e]=this.rand()*Math.PI*2,this.spin[e]=(this.rand()-.5)*2.2,this.scale[e]=.9+this.rand()*.2}reseed(e){for(let t=0;t<this.count;t++)this.init(t,e,!0);this.seeded=!0}update(e,t,n,s=null,r=1.15,a=null){let o=r*r;this.seeded||this.reseed(t),this.kind==="rbc"&&this.queueCapillaries(e);let l=this.cl,c=this.smp;for(let h=0;h<this.active;h++){l.sampleAt(this.s[h],c);let f=c.speed*this.speedMul;c.beat.z>.2&&(f*=1+(n.surge()-1)*c.beat.z);let u=this.rad[h];if(this.narrow[h]||(f*=1-.55*u*u),this.extraSpeed&&(f*=this.extraSpeed(this.s[h])),this.s[h]+=f*e,this.branch)this.s[h]>l.length-.4&&this.init(h,0,!1);else{let b=l.wrapDelta(this.s[h]-t);(b>this.ahead||b<-this.behind-2)&&this.init(h,t,!1)}l.sampleAt(this.s[h],c);let d=c.r*(1-n.amp*(.1*c.beat.x*n.A+.16*c.beat.y*n.V))*(1-c.rough);this.radiusFn&&(d=this.radiusFn(this.s[h],d)),c.shape&&(d*=1-c.shape.x-.38*Math.abs(c.shape.z)-.1*c.shape.w);let g=this.scale[h],v=d-this.cellRadius*g*1.05;v<0&&(g*=Math.max(.35,d/(this.cellRadius*1.05)));let m=this.kind==="rbc"?Math.max(0,Math.min(1,(1.5-c.r)/(1.5-sp))):0;this.narrow[h]=this.kind==="rbc"&&c.r<sp?1:0;let p=Math.max(0,v)*this.rad[h]*(1-m),x=this.ang[h]+this.s[h]*.05;ec.copy(c.pos).addScaledVector(c.nor,Math.cos(x)*p).addScaledVector(c.bin,Math.sin(x)*p),this.rot[h]+=this.spin[h]*e,od.setFromAxisAngle(this.axes[h],this.rot[h]);let M=0;if(this.kind==="rbc"&&c.r<1.7){np.setFromUnitVectors(a_,c.tan);let b=Math.min(1,(1.7-c.r)/.7);od.slerp(np,b),M=Math.max(0,Math.min(1,(1.05-c.r)/.3))*b}if(a){for(let b=0;b<a.length;b++){let E=a[b],S=ec.distanceTo(E.p);if(S<E.r){let y=Math.max(0,(S-E.r*.45)/(E.r*.55));g*=y*y*(3-2*y)}}g<.02&&(g=1e-4)}if(s){let b=ec.distanceToSquared(s);if(b<o)g=1e-4;else{let[E,S]=c.r<1.3?[1.6,4.5]:[r,r+1.9*this.cellRadius/Ti];if(b<S*S){let y=Math.min(1,Math.max(0,(Math.sqrt(b)-E)/(S-E)));g*=y*y*(3-2*y)||1e-4}}}this.kind==="rbc"&&(g*=this.show[h]<.02?1e-4:this.show[h]),ip.set(g,g*(1+.6*M),g),tp.compose(ec,od,ip),this.mesh.setMatrixAt(h,tp),this.oxyFn&&this.mesh.setColorAt(h,s_(this.oxyFn(this.s[h],c),r_))}this.mesh.instanceMatrix.needsUpdate=!0,this.oxyFn&&(this.mesh.instanceColor.needsUpdate=!0)}};var l_=new Ce(10479871),c_=new Ce(16757575),h_=new Ce(9429114),yr=class{constructor({cl:e,s0:t,s1:n,sources:s,mode:r,count:a,glowTex:o,seed:l=9}){this.cl=e,this.s0=t,this.s1=n,this.sources=s,this.mode=r,this.count=a,this.rand=kn(l),this.rate=1;let c=new ot;this.posA=new Float32Array(a*3),this.colA=new Float32Array(a*3),this.alphaA=new Float32Array(a),c.setAttribute("position",new bt(this.posA,3).setUsage(ws)),c.setAttribute("color",new bt(this.colA,3)),c.setAttribute("aAlpha",new bt(this.alphaA,1).setUsage(ws)),this.mat=new Pn({uniforms:{uSize:{value:.24},uScale:{value:400}},vertexShader:`attribute float aAlpha; attribute vec3 color; varying vec3 vC; varying float vA; uniform float uSize; uniform float uScale;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0);
          vA = aAlpha * smoothstep(0.6, 1.6, -mv.z);
          gl_PointSize = min(uSize * uScale / max(0.1, -mv.z), uScale * 0.03); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 vC; varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0 || vA < 0.02) discard;
          float edge = smoothstep(0.62, 0.8, d); vec3 c = mix(vC, vC * 0.25, edge);
          gl_FragColor = vec4(c, vA * (1.0 - smoothstep(0.85, 1.0, d))); }`,transparent:!0,depthWrite:!1,blending:qi}),this.points=new na(c,this.mat),this.points.frustumCulled=!1,this.parts=[];for(let h=0;h<a;h++){let f={type:r==="tissue"&&h%5===4?2:h%2,a:new I,b:new I,t:this.rand(),dur:2+this.rand()*2.5,on:!0,wob:this.rand()*10};this.respawn(f,h),f.t=this.rand(),this.parts.push(f)}this.centre=new I,s.forEach(h=>this.centre.add(h.c)),this.centre.multiplyScalar(1/Math.max(1,s.length))}respawn(e,t){let n=this.sources[Math.floor(this.rand()*this.sources.length)],s=Math.min(this.s1,Math.max(this.s0,n.sNear+(this.rand()-.5)*3)),r=this.cl.sampleAt(s).r,a=this.cl.pointAt(s,this.rand()*Math.PI*2,this.rand()*r*.55,new I),o=a.clone().sub(n.c).normalize(),l=new I(this.rand()-.5,this.rand()-.5,this.rand()-.5).multiplyScalar(n.r*.7),c=n.c.clone().addScaledVector(o,n.r*.45).add(l);(e.type===2?!1:this.mode==="lung"==(e.type===0))?(e.a.copy(c),e.b.copy(a)):(e.a.copy(a),e.b.copy(c)),e.t=0,e.dur=2.2+this.rand()*2.5,e.on=e.type===1?!0:this.rand()<this.rate;let f=e.type===0?l_:e.type===2?h_:c_;this.colA[t*3]=f.r,this.colA[t*3+1]=f.g,this.colA[t*3+2]=f.b}update(e,t,n,s){if(this.points.visible=s&&n.distanceTo(this.centre)<45,!this.points.visible)return;for(let a=0;a<this.count;a++){let o=this.parts[a];o.t+=e/o.dur,o.t>=1&&this.respawn(o,a);let l=o.t*o.t*(3-2*o.t),c=Math.sin(t*2+o.wob)*.12;this.posA[a*3]=o.a.x+(o.b.x-o.a.x)*l+c,this.posA[a*3+1]=o.a.y+(o.b.y-o.a.y)*l+Math.cos(t*1.7+o.wob)*.12,this.posA[a*3+2]=o.a.z+(o.b.z-o.a.z)*l-c,this.alphaA[a]=o.on?Math.min(1,o.t*6,(1-o.t)*6):0}let r=this.points.geometry;r.attributes.position.needsUpdate=!0,r.attributes.aAlpha.needsUpdate=!0,r.attributes.color.needsUpdate=!0}};var cd=i=>Math.max(0,Math.min(1,i)),tc=(i,e,t)=>{let n=cd((t-i)/(e-i));return n*n*(3-2*n)},Rt={bpm:60,phase:0,amp:1,paused:!1,A:0,V:0,P:0,av:1,sl:0,listeners:[],on(i){this.listeners.push(i)},update(i){if(this.paused)return;let e=this.phase;this.phase=(this.phase+i*this.bpm/60)%1;let t=this.phase;this.A=t<.14?Math.sin(Math.PI*t/.14):0,this.V=t>.16&&t<.5?Math.pow(Math.sin(Math.PI*(t-.16)/.34),.8):0;let n=(t-.06+1)%1;this.P=n>.16&&n<.55?Math.sin(Math.PI*(n-.16)/.39):0,this.av=1-cd(tc(.12,.17,t)-tc(.5,.57,t)),this.sl=cd(tc(.19,.25,t)-tc(.45,.51,t));let s=r=>e<r&&t>=r||e>t&&(r>e||r<=t);s(.15)&&this.listeners.forEach(r=>r("lub")),s(.49)&&this.listeners.forEach(r=>r("dub"))},surge(){return .55+.9*this.P}};var hd={high:{ringStep:.3,radial:44,rbc:600,platelets:40,wbc:6,corRbc:140,particles:150,tex:512,pixelRatio:1.5},low:{ringStep:.6,radial:24,rbc:280,platelets:16,wbc:3,corRbc:60,particles:60,tex:256,pixelRatio:.85}},lp={vein:2820880,vc:2951951,ra:3279888,rv:3345424,pa:3542289,lung:4860467,pv:4328720,la:4394256,lv:4328720,aorta:4656657,syscap:4530472,coronary:4525585,myo:4530472},nc=new I,cp=new I,Zi=()=>new Promise(i=>requestAnimationFrame(()=>i())),ic=class{constructor(e,t,n="high"){this.scene=e,this.camera=t,this.qualityName=n,this.q=hd[n],this.root=new Et,e.add(this.root),this.disposables=[],this.narrowing=.55,this.stent=!1,this.oxygenSupply=1,this.fogColor=new Ce(lp.vc),this.showMolecules=!0,this.clearZones=[]}setClearZones(e,t){var s;let n=(((s=this.valves)==null?void 0:s.items)||[]).filter(r=>!t||r.C.distanceTo(t)<24).map(r=>({p:r.C,r:r.R*.75}));this.clearZones=[...e,...n]}track(e){return this.disposables.push(e),e}async build(e=()=>{}){let t=this.q;e(.05,"Mapping the circulatory route\u2026"),this.main=new gr($f,Xf,{closed:!0,samplesPerSeg:60,margin:.3}),await Zi(),e(.12,"Growing tissue textures\u2026"),this.liningTex=this.track(jf(t.tex)),this.striationTex=this.track(Qf(256)),this.glowTex=this.track(ep(64)),await Zi();let n=this.main.sAtCp(Yf),s=this.main.sampleAt(n,this.main.makeSample()),r=new I(1,0,0);r.addScaledVector(s.tan,-r.dot(s.tan)).normalize(),this.junction={s:n,centre:s.pos.clone(),r:s.r,dir:r.clone(),ostium:s.pos.clone().addScaledVector(r,s.r)};let a=s.pos.clone().addScaledVector(r,s.r*.55),o=s.pos.clone().addScaledVector(r,s.r+1.8).addScaledVector(s.tan,.6),l=[Ue(a.toArray(),1.7,"coronary",{art:.3,v:3.4,col:11882586}),Ue(o.toArray(),1.6,"coronary",{art:.3,v:3.4,col:11882586}),...Zf];this.cor=new gr(l,["coronary","myo"],{closed:!1,samplesPerSeg:50,margin:.26}),this.corAllowedBase=Float32Array.from(this.cor.allowed),this.plaqueS=[sd[0]*this.cor.length,sd[1]*this.cor.length],e(.2,"Building vessel and chamber walls\u2026"),this.planBranches(),this.wallMat=this.track(vr({map:this.liningTex,key:"main",holes:[{c:this.junction.ostium.clone(),r:1.45},...this.branches.map(p=>({c:p.mouth,r:p.r*1.08}))]})),this.capMat=this.track(vr({map:this.liningTex,translucent:!0,opacity:.2,rim:16756920,rimStrength:.35,key:"cap"})),this.corMat=this.track(vr({map:this.liningTex,key:"cor",holes:[{c:this.junction.centre.clone(),r:s.r*.93}]})),this.myoMat=this.track(vr({map:this.liningTex,translucent:!0,opacity:.22,rim:16756920,rimStrength:.35,key:"myo"}));let c=new Set([0,this.main.cps.length]);for(let p=1;p<this.main.cps.length;p++)this.main.cps[p].region!==this.main.cps[p-1].region&&c.add(p);id.forEach(([p,x])=>{c.add(p),c.add(x)});let h=[...c].sort((p,x)=>p-x);for(let p=0;p<h.length-1;p++){let x=h[p],M=h[p+1],b=id.some(([y,w])=>x>=y-1e-6&&M<=w+1e-6),E=this.track(ka(this.main,this.main.sAtCp(x),this.main.sAtCp(M),{ringStep:t.ringStep*(b?.7:1),radial:b?Math.round(t.radial*.6):t.radial})),S=new Oe(E,b?this.capMat:this.wallMat);b&&(S.renderOrder=2),this.root.add(S),p%3===0&&(e(.2+.25*p/h.length,"Building vessel and chamber walls\u2026"),await Zi())}let f=this.cor.cpS[6],u=this.track(ka(this.cor,0,f,{ringStep:t.ringStep*.8,radial:Math.round(t.radial*.75)}));this.root.add(new Oe(u,this.corMat));let d=this.track(ka(this.cor,f,this.cor.length,{ringStep:t.ringStep*.7,radial:Math.round(t.radial*.6)})),g=new Oe(d,this.myoMat);g.renderOrder=2,this.root.add(g);let v=this.cor.sampleAt(this.cor.length-.01,this.cor.makeSample()),m=new Oe(new nr(v.r*1.15,24),new In({color:2755088}));m.position.copy(v.pos),m.lookAt(v.pos.clone().sub(v.tan)),this.root.add(m),this.buildBranches(),e(.5,"Fitting heart valves\u2026"),await Zi(),this.valves=new Ql(this.main,this.qualityName),this.root.add(this.valves.group),e(.58,"Inflating alveoli\u2026"),await Zi(),this.buildLungs(),e(.66,"Growing muscle tissue\u2026"),await Zi(),this.buildTissues(),this.buildMyocardium(),this.buildPlaque(),this.buildStent(),this.buildPacemaker(),e(.76,"Releasing blood cells\u2026"),await Zi(),this.buildCells(),e(.86,"Switching on the expedition lights\u2026"),this.buildLights(),this.scene.fog=new Jr(this.fogColor.getHex(),.03),this.scene.background=this.fogColor.clone(),e(.92,"Calibrating instruments\u2026"),await Zi()}planBranches(){let e=this.main;this.branches=Jf.map(t=>{let n=e.sAtCp(t.cpf),s=e.sampleAt(n,e.makeSample()),r=new I(...t.dir).normalize();r.addScaledVector(s.tan,-r.dot(s.tan)*.8).normalize();let a=s.r*(1+s.shape.x);return{...t,s:n,centre:s.pos.clone(),rMain:a,d:r,mouth:s.pos.clone().addScaledVector(r,s.r),col:s.col.getHex(),art:s.beat.z}})}buildBranches(){let e=this.q;this.branches.forEach(t=>{let n=new I().crossVectors(t.d,new I(.3,.2,1).normalize()).normalize(),s=[t.centre.clone().addScaledVector(t.d,t.rMain*.45),t.centre.clone().addScaledVector(t.d,t.rMain+1.6*t.r),t.centre.clone().addScaledVector(t.d,t.rMain+6*t.r).addScaledVector(n,1.2*t.r),t.centre.clone().addScaledVector(t.d,t.rMain+11*t.r).addScaledVector(n,2.6*t.r)],r=new Ce(t.col).multiplyScalar(.95).getHex(),a=s.map((u,d)=>Ue(u.toArray(),t.r*(d===0?1.15:1-.08*d),t.kind,{art:t.kind==="artery"?t.art*.8:0,col:r,ribs:t.kind==="artery"?.8:0})),o=new gr(a,[t.kind],{closed:!1,samplesPerSeg:20,margin:.2}),l=this.track(vr({map:this.liningTex,key:"branch",holes:[{c:t.centre,r:t.rMain*.97}]})),c=this.track(ka(o,0,o.length,{ringStep:e.ringStep*1.5,radial:Math.max(16,Math.round(e.radial*.5))}));this.root.add(new Oe(c,l));let h=o.sampleAt(o.length-.02,o.makeSample()),f=new Oe(new nr(h.r*1.2,20),new In({color:1705223}));f.position.copy(h.pos),f.lookAt(h.pos.clone().sub(h.tan)),this.root.add(f),t.cl=o})}buildLungs(){let e=this.main,t=kn(21),n=e.sAtCp(20),s=e.sAtCp(24.2),r=[];for(let E=e.sAtCp(18.5);E<e.sAtCp(25.6);E+=.5){let S=e.sampleAt(E);r.push({p:S.pos.clone(),r:S.r})}let a=(E,S)=>r.every(y=>y.p.distanceTo(E)>=S+y.r+.1),o=[],l=[],c=0;for(let E=n+.8;E<s-.5;E+=2.6){let S=e.sampleAt(E,e.makeSample()),y=c*Math.PI*.95+(t()-.5)*1.2;c++;let w=2.4+t()*.6,C=e.pointAt(E,y,S.r+w+.35,new I),R=C.clone().sub(S.pos).normalize();if(l.some(k=>k.c.distanceTo(C)<4.2))continue;let N=[];for(let k=0;k<9&&N.length<6;k++){let H=1+t()*.55,L=new I(t()-.5,t()-.5,t()-.5).normalize().multiplyScalar(1.2+t()*.6),F=C.clone().add(L);if(!a(F,H)||N.some(B=>B.c.distanceTo(F)<(B.r+H)*.72)||o.some(B=>B.c.distanceTo(F)<(B.r+H)*.9&&!N.includes(B)))continue;let z={c:F,r:H,sNear:E};N.push(z),o.push(z)}N.length&&l.push({c:C,out:R,members:N,s:E})}this.alveoli=o,this.alvClusters=l;let h=this.qualityName==="low"?2:3,f=[],u=[],d=[];o.forEach((E,S)=>{let y=new ms(E.r,h);y.deleteAttribute("normal"),y.deleteAttribute("uv"),y=jl(y);let w=y.attributes.position,C=new I;for(let R=0;R<w.count;R++){C.fromBufferAttribute(w,R);let N=Sn(C.x*1.4+S,C.y*1.4,C.z*1.4)*.06;C.multiplyScalar(1+N).add(E.c),w.setXYZ(R,C.x,C.y,C.z)}y.computeVertexNormals(),f.push(y);for(let R=0;R<3;R++){let N=new I(t()-.5,t()-.5,t()-.5).normalize(),k=new I(t()-.5,t()-.5,t()-.5).cross(N).normalize(),H=[],L=1.4+t()*1.4;for(let F=0;F<=10;F++)H.push(k.clone().applyAxisAngle(N,L*F/10).multiplyScalar(E.r+.05).add(E.c));u.push(new bi(new Kt(H),14,.065,5))}});let g=new I;l.forEach(E=>{g.copy(E.c).addScaledVector(E.out,7).add(new I(0,3,0));let S=new Kt([E.c.clone(),E.c.clone().addScaledVector(E.out,2.5),g.clone()]);d.push(new bi(S,16,.5,10))});let v=this.track(new ft({color:15781839,roughness:.85,emissive:2757656}));v.onBeforeCompile=E=>{E.fragmentShader=E.fragmentShader.replace("#include <opaque_fragment>",`
        float aRim = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.5);
        outgoingLight += vec3(0.30, 0.20, 0.22) * aRim;
        #include <opaque_fragment>`)};let m=this.track($i(f));f.forEach(E=>E.dispose()),this.root.add(new Oe(m,v));let p=this.track(new ft({color:10494508,roughness:.7}));if(u.length){let E=this.track($i(u));u.forEach(S=>S.dispose()),this.root.add(new Oe(E,p))}let x=this.track(new ft({color:15128268,roughness:.8}));if(d.length){let E=this.track($i(d));d.forEach(S=>S.dispose()),this.root.add(new Oe(E,x))}let M=l.length?l[Math.floor(l.length/2)].c:e.sampleAt((n+s)/2).pos,b=new ni(16773358,3,30,1);b.position.copy(M).add(new I(0,4,0)),this.root.add(b),this.lungExchange=new yr({cl:e,s0:n,s1:s,sources:o,mode:"lung",count:this.q.particles,glowTex:this.glowTex,seed:4}),this.root.add(this.lungExchange.points)}buildTissues(){let e=this.main,t=kn(31),n=e.sAtCp(45),s=e.sAtCp(49.2),r=[];for(let y=e.sAtCp(43);y<e.sAtCp(51);y+=.6){let w=e.sampleAt(y);r.push({p:w.pos.clone(),r:w.r})}let a=e.sampleAt(n).pos.clone(),o=e.sampleAt(s).pos.clone(),l=o.clone().sub(a).normalize(),c=a.clone().add(o).multiplyScalar(.5),h=new I(0,1,0).cross(l).normalize(),f=l.clone().cross(h).normalize(),u=[],d=1.15,g=24,v=(y,w,C,R)=>{let N=Math.max(-R,Math.min(R,nc.copy(y).sub(w).dot(C)));return cp.copy(w).addScaledVector(C,N).distanceTo(y)};for(let y=-9;y<=9;y+=2.5)for(let w=-7;w<=7;w+=2.5){let C=c.clone().addScaledVector(h,y+(t()-.5)).addScaledVector(f,w+(t()-.5)).addScaledVector(l,(t()-.5)*4),R=l.clone().add(new I(t()-.5,t()-.5,t()-.5).multiplyScalar(.12)).normalize();r.every(k=>v(k.p,C,R,g/2)>=d+k.r+.15)&&u.every(k=>k.c.distanceTo(C)>2.4)&&u.push({c:C,dir:R})}this.fibres=u;let m=u.map(y=>{let w=new xn(d,d*.95,g,18,1,!1);return w.applyQuaternion(new Ut().setFromUnitVectors(new I(0,1,0),y.dir)),w.translate(y.c.x,y.c.y,y.c.z),w});this.striationTex.repeat.set(1,6);let p=this.track(new ft({map:this.striationTex,color:13798030,roughness:.8}));if(m.length){let y=this.track($i(m));m.forEach(w=>w.dispose()),this.root.add(new Oe(y,p))}let x=[],M=new bn(.22,10,8);M.scale(1,2.6,.6);let b=new Ut;if(u.forEach(y=>{let w=new I(0,1,0).cross(y.dir).normalize();for(let C=0;C<4;C++){let R=(t()-.5)*g*.8,N=t()*Math.PI*2,k=w.clone().applyAxisAngle(y.dir,N),H=M.clone();H.applyQuaternion(b.setFromUnitVectors(new I(0,1,0),y.dir)),H.translate(...y.c.clone().addScaledVector(y.dir,R).addScaledVector(k,d*.97).toArray()),x.push(H)}}),x.length){let y=this.track($i(x));x.forEach(w=>w.dispose()),this.root.add(new Oe(y,this.track(new ft({color:5913208,roughness:.7}))))}let E=[];for(let y=n;y<s;y+=1.6){let w=e.sampleAt(y).pos,C=null,R=1e9;u.forEach(N=>{let k=Math.max(-g/2,Math.min(g/2,nc.copy(w).sub(N.c).dot(N.dir))),H=N.c.clone().addScaledVector(N.dir,k),L=H.distanceTo(w);L<R&&(R=L,C=H)}),C&&R<6&&E.push({c:C.clone().addScaledVector(w.clone().sub(C).normalize(),.4),r:.9,sNear:y})}this.tissueExchange=new yr({cl:e,s0:n,s1:s,sources:E.length?E:[{c,r:1,sNear:(n+s)/2}],mode:"tissue",count:this.q.particles,glowTex:this.glowTex,seed:6}),this.root.add(this.tissueExchange.points);let S=new ni(16769240,3.5,30,1);S.position.copy(c).addScaledVector(f,6),this.root.add(S)}buildMyocardium(){let e=this.cor,t=kn(41),n=e.cpS[6]-1,s=e.length-.3,r=[];for(let u=e.cpS[4];u<e.length;u+=.5){let d=e.sampleAt(u);r.push({p:d.pos.clone(),r:d.r})}let a=e.sampleAt((n+s)/2).pos.clone(),o=[],l=[],c=new I(1,.2,.3).normalize();for(let u=0;u<60&&l.length<16;u++){let d=a.clone().add(new I(t()-.5,t()-.5,t()-.5).multiplyScalar(14)),g=c.clone().add(new I(t()-.5,t()-.5,t()-.5).multiplyScalar(.5)).normalize();if(!(r.every(p=>{let x=Math.max(-3.5,Math.min(3.5,nc.copy(p.p).sub(d).dot(g)));return cp.copy(d).addScaledVector(g,x).distanceTo(p.p)>.85+p.r+.15})&&l.every(p=>p.distanceTo(d)>2.2)))continue;l.push(d);let m=new xn(.85,.85,7,12);m.applyQuaternion(new Ut().setFromUnitVectors(new I(0,1,0),g)),m.translate(d.x,d.y,d.z),o.push(m)}if(this.myoCellMat=this.track(new ft({map:this.striationTex,color:12079192,roughness:.6,emissive:2753800})),o.length){let u=this.track($i(o));o.forEach(d=>d.dispose()),this.myoMesh=new Oe(u,this.myoCellMat),this.root.add(this.myoMesh)}let h=l.map(u=>{let d=e.nearest(u,-1);return{c:u.clone().lerp(d.center,.3),r:.8,sNear:Math.max(n,Math.min(s,d.s))}});this.myoExchange=new yr({cl:e,s0:n,s1:s,sources:h.length?h:[{c:a,r:1,sNear:(n+s)/2}],mode:"tissue",count:Math.round(this.q.particles*.6),glowTex:this.glowTex,seed:8}),this.root.add(this.myoExchange.points);let f=new ni(16767184,3,22,1);f.position.copy(a).add(new I(0,4,0)),this.root.add(f)}plaqueProfile(e){let[t,n]=this.plaqueS;return e<=t||e>=n?0:Math.pow(Math.sin(Math.PI*(e-t)/(n-t)),.7)}effectiveNarrowing(){return this.stent?Math.min(this.narrowing,.12):this.narrowing}buildPlaque(){this.plaqueMesh&&(this.root.remove(this.plaqueMesh),this.plaqueMesh.geometry.dispose());let e=this.cor,t=this.effectiveNarrowing(),[n,s]=this.plaqueS,r=48,a=32,o=a+1,l=new Float32Array((r+1)*o*3),c=new Float32Array((r+1)*o*3),h=e.makeSample(),f=new I,u=2.2,d=new Ce(15254634),g=new Ce(13212232),v=new Ce;for(let x=0;x<=r;x++){let M=n-.4+(s-n+.8)*x/r;e.sampleAt(M,h);let b=this.plaqueProfile(M);for(let E=0;E<=a;E++){let S=E%a/a*Math.PI*2;f.copy(h.nor).multiplyScalar(Math.cos(S)).addScaledVector(h.bin,Math.sin(S));let y=1+.12*Sn(M*1.4,Math.cos(S)*2,Math.sin(S)*2),w=.6+.4*Math.cos(S-u),C=Math.min(.97,t*b*w*y*1.05),R=h.r*(.985-C),N=(x*o+E)*3;l[N]=h.pos.x+f.x*R,l[N+1]=h.pos.y+f.y*R,l[N+2]=h.pos.z+f.z*R,v.copy(d).lerp(g,.5+.5*Sn(M*3,Math.cos(S)*3,Math.sin(S)*3)),c[N]=v.r,c[N+1]=v.g,c[N+2]=v.b}}let m=[];for(let x=0;x<r;x++)for(let M=0;M<a;M++){let b=x*o+M,E=(x+1)*o+M;m.push(b,E,b+1,E,E+1,b+1)}let p=new ot;p.setIndex(m),p.setAttribute("position",new bt(l,3)),p.setAttribute("color",new bt(c,3)),p.computeVertexNormals(),this.plaqueMat||(this.plaqueMat=this.track(new ft({vertexColors:!0,roughness:.75,emissive:1313792,side:Nt,polygonOffset:!0,polygonOffsetFactor:-2}))),this.plaqueMesh=new Oe(p,this.plaqueMat),this.root.add(this.plaqueMesh);for(let x=0;x<e.M;x++){let M=this.plaqueProfile(e.s[x]),b=e.r[x]*(1-t*M)*.94-e.margin;e.allowed[x]=Math.max(0,Math.min(this.corAllowedBase[x],b))}this.updateOxygenSupply()}buildStent(){let e=this.cor,[t,n]=this.plaqueS,s=[],r=6;for(let o of[1,-1])for(let l=0;l<r;l++){let c=[];for(let h=0;h<=40;h++){let f=t-.6+(n-t+1.2)*h/40,u=e.sampleAt(f),d=u.r*(1-.12*this.plaqueProfile(f))*.9,g=l/r*Math.PI*2+o*h/40*Math.PI*2.2;c.push(u.pos.clone().addScaledVector(u.nor,Math.cos(g)*d).addScaledVector(u.bin,Math.sin(g)*d))}s.push(new bi(new Kt(c),80,.035,4))}let a=this.track($i(s));s.forEach(o=>o.dispose()),this.stentMesh=new Oe(a,this.track(new ft({color:12107976,metalness:.6,roughness:.45,emissive:1053720}))),this.stentMesh.visible=!1,this.root.add(this.stentMesh)}setNarrowing(e){this.narrowing=Math.max(0,Math.min(.9,e)),this.buildPlaque()}setStent(e){this.stent=!!e,this.stentMesh.visible=this.stent,this.buildPlaque()}flowFactor(){let e=this.effectiveNarrowing(),t=Math.max(0,(e-.35)/.6);return Math.max(.04,1-Math.pow(Math.min(1,t),1.6)*.96)}updateOxygenSupply(){this.oxygenSupply=this.flowFactor(),this.myoExchange&&(this.myoExchange.rate=this.oxygenSupply),this.myoCellMat&&this.myoCellMat.color.setHex(12079192).lerp(new Ce(4862024),1-this.oxygenSupply)}buildPacemaker(){let e=this.positionFor({tube:"main",cp:7.6,ang:25,rad:.88}),t=new Et;t.position.copy(e);let n=new ft({color:15249552,emissive:16751168,emissiveIntensity:.3,roughness:.7}),s=kn(12);for(let a=0;a<14;a++){let o=new Oe(new bn(.16+s()*.12,10,8),n);o.position.set((s()-.5)*1.3,(s()-.5)*.6,(s()-.5)*1.3),t.add(o)}let r=new ds(new Oi({map:this.glowTex,color:16756832,transparent:!0,blending:ba,depthWrite:!1}));r.scale.setScalar(2.4),t.add(r),this.pacemaker={group:t,mat:n,spr:r},this.root.add(t)}buildCells(){let e=this.q;this.rbcGeo=this.track(Ua(Ti,this.qualityName==="low"?18:32,this.qualityName==="low"?7:12));let t=this.track(ld({instanced:!0})),n=this.main,s=(d,g)=>{let v=(g.k+g.f)/n.sps;return v>=19.8&&v<44.8?v<22?Math.min(1,Math.max(.05,(v-19.8)/2.2)):1:v>=44.8&&v<49.6?Math.max(.05,1-(v-44.8)/4.8*.95):.05};this.oxyMain=s,this.rbc=new Ss({cl:n,count:e.rbc,geometry:this.rbcGeo,material:t,kind:"rbc",oxyFn:s,seed:5}),this.root.add(this.rbc.mesh);let r=this.track(new ft({color:14866640,roughness:.85,emissive:657414}));this.wbcGeo=this.track(ap(.8)),this.wbc=new Ss({cl:n,count:e.wbc,geometry:this.wbcGeo,material:r,kind:"wbc",cellRadius:.8,wallBias:1,speedMul:.45,seed:7,windowAhead:40}),this.root.add(this.wbc.mesh);let a=this.track(new ft({color:14205066,roughness:.8}));this.platGeo=this.track(op(.16)),this.plt=new Ss({cl:n,count:e.platelets,geometry:this.platGeo,material:a,kind:"platelet",cellRadius:.16,seed:9}),this.root.add(this.plt.mesh);let o=this.cor,l=(d,g)=>{let v=(g.k+g.f)/o.sps;return v<6?1:Math.max(.1,1-(v-6)/2.2*.9)};this.corRbc=new Ss({cl:o,count:e.corRbc,geometry:this.rbcGeo,material:t,kind:"rbc",oxyFn:l,branch:!0,seed:11}),this.corRbc.extraSpeed=d=>{let g=this.plaqueProfile(d),v=this.effectiveNarrowing(),m=Math.max(.12,1-v*g);return this.flowFactor()*Math.min(4,1/(m*m))},this.corRbc.radiusFn=(d,g)=>g*(1-this.effectiveNarrowing()*this.plaqueProfile(d)*.95),this.root.add(this.corRbc.mesh),this.specimens=new Et,this.root.add(this.specimens);let c=new In({color:8380628,transparent:!0,opacity:.55}),h=(d,g,v,m)=>{let p=new Et;p.position.copy(this.positionFor(v));let x=new Oe(d,g);x.scale.setScalar(m),p.add(x);let M=new Oe(new ti(m*1.05,.03,6,64),c);return p.add(M),p.userData.spin=x,p.userData.ring=M,this.specimens.add(p),p},f=ld({instanced:!1});f.color.setHex(7212823),h(this.rbcGeo,f,{tube:"main",cp:5.3,ang:230,rad:.5},2.2),h(this.wbcGeo,r,{tube:"main",cp:39,ang:250,rad:.55},1.3),h(this.platGeo,a,{tube:"main",cp:39.3,ang:120,rad:.55},4.5).userData.ring.scale.setScalar(.18)}buildLights(){this.hemi=new vs(16768210,3804434,1.35),this.scene.add(this.hemi),this.headlamp=new ni(16773352,9,60,1),this.camera.add(this.headlamp),this.headlamp.position.set(.3,.6,-2.5),this.nearFill=new ni(16770780,.9,10,1.5),this.camera.add(this.nearFill),this.camera.parent||this.scene.add(this.camera),[[8.5,12603466],[11.5,12603466],[31,13654608],[34.5,13654608]].forEach(([e,t])=>{let n=new ni(t,5,24,1.2);n.position.copy(this.main.sampleAt(this.main.sAtCp(e)).pos),this.root.add(n)})}positionFor(e,t=new I){var a;let n=e.tube==="cor"?this.cor:this.main,s=n.sAtCp(e.cp)+(e.ds||0),r=n.sampleAt(s);return n.pointAt(s,(e.ang||0)*Math.PI/180,((a=e.rad)!=null?a:0)*r.r,t)}stopPose(e){let t=e.tube==="cor"?this.cor:this.main,n=t.sAtCp(e.cp),s=t.sampleAt(n,t.makeSample()),r=s.pos.clone().addScaledVector(s.nor,(e.lift||0)*s.r),a;return e.lookCp!=null?a=t.sampleAt(t.sAtCp(e.lookCp)).pos.clone().sub(r).normalize():a=s.tan.clone(),{pos:r,look:a,s:n,tube:e.tube||"main"}}route(e,t){let n=[],s=(l,c)=>{c<l&&(c+=this.main.length);for(let h=l;h<=c;h+=1)n.push(this.main.sampleAt(h).pos.clone());n.push(this.main.sampleAt(c).pos.clone())},r=(l,c)=>{let h=c>=l?1:-1;for(let f=l;h>0?f<=c:f>=c;f+=h)n.push(this.cor.sampleAt(f).pos.clone());n.push(this.cor.sampleAt(c).pos.clone())},a=this.stopPose(e),o=this.stopPose(t);return a.tube==="main"&&o.tube==="main"?s(a.s,o.s):a.tube==="main"&&o.tube==="cor"?(s(a.s,this.junction.s),r(1.5,o.s)):a.tube==="cor"&&o.tube==="main"?(r(a.s,1.5),s(this.junction.s+.5,o.s)):r(a.s,o.s),n[0].copy(a.pos),n[n.length-1].copy(o.pos),n.filter((l,c)=>c===0||l.distanceTo(n[c-1])>.05)}locate(e,t){var r;let n=this.main.nearest(e,(r=t.mainK)!=null?r:-1,140);if(n.dist>n.allowed+4){let a=this.main.nearest(e,-1);Object.assign(n,a)}if(t.mainK=n.k,t.mainS=n.s,t.mainDist=n.dist,t.mainAllowed=n.allowed,t.mainCentre=(t.mainCentre||new I).copy(n.center),t.inMain=n.dist<=n.allowed,e.distanceTo(this.junction.centre)<14||t.tube==="cor"||t.corK==null){let a=this.cor.nearest(e,t.tube==="cor"?t.corK:-1,120);t.corK=a.k,t.corS=a.s,t.corDist=a.dist,t.corAllowed=a.allowed,t.corBeyond=a.beyond,t.corCentre=(t.corCentre||new I).copy(a.center),t.inCor=!a.beyond&&a.dist<=a.allowed}else t.inCor=!1;return t.inCor&&(!t.inMain||t.corS>2.2)?t.tube="cor":t.inMain&&(t.tube="main"),t}regionName(e){return e.tube==="cor"?this.cor.regionNames[this.cor.region[Math.round(Math.min(this.cor.M-1,e.corK))]]:this.main.regionNames[this.main.region[Math.round(e.mainK)%this.main.M]]}lumenRadiusAt(e){let t=this.main.nearest(e,-1),n=this.cor.nearest(e,-1);return!n.beyond&&n.dist<t.dist?this.cor.sampleAt(n.s).r:this.main.sampleAt(t.s).r}inLumen(e,t=-1){let n=this.main.nearest(e,t,300);if(n.dist<this.main.sampleAt(n.s).r*.92)return!0;if(e.distanceTo(this.junction.centre)<45){let s=this.cor.nearest(e,-1);if(!s.beyond&&s.dist<this.cor.sampleAt(s.s).r*.92)return!0}return!1}anchorPosition(e){var s,r;if(e.anchor==="ostium")return this.junction.ostium.clone().lerp(this.junction.centre,.18);let t=this.main.sAtCp(e.cp),n=this.main.sampleAt(t).pos.clone();if(e.anchor==="alveolus"&&((s=this.alveoli)!=null&&s.length)){let a=this.alveoli[0];return this.alveoli.forEach(o=>{o.c.distanceTo(n)<a.c.distanceTo(n)&&(a=o)}),a.c.clone().lerp(n,.25)}if(e.anchor==="fibre"&&((r=this.fibres)!=null&&r.length)){let a=null,o=1e9;return this.fibres.forEach(l=>{let c=Math.max(-11,Math.min(11,nc.copy(n).sub(l.c).dot(l.dir))),h=l.c.clone().addScaledVector(l.dir,c),f=h.distanceTo(n);f<o&&(o=f,a=h)}),a.lerp(n,.35)}return n}valveList(){return this.valves.items.map(e=>({id:e.id,s:e.s,name:e.info.name}))}update(e,t,n,s,r){var M,b;Rt.update(e),Yi.uA.value=Rt.A,Yi.uV.value=Rt.V,Yi.uP.value=Rt.P,Yi.uAmp.value=Rt.amp,Yi.uTime.value=t;let a=.5+.5*Math.sin(t*Math.PI*2/3.6),o=Math.max(0,Math.min(1,(a-.3)/.4));this.musclePump=o*o*(3-2*o),Yi.uM.value=this.musclePump*(r.reducedMotion?.4:1),this.valves.update(Rt,t);let l=(M=s.mainS)!=null?M:0,c=this.clearZones.length?this.clearZones:null;this.rbc.update(e,l,Rt,n,1.15,c),this.wbc.update(e,l,Rt,n,1.6,c),this.plt.update(e,l,Rt,n,.5,c);let h=s.tube==="cor"||n.distanceTo(this.junction.centre)<30;this.corRbc.mesh.visible=h,h&&this.corRbc.update(e,0,Rt,n,1.15,c);let f=r.showMolecules!==!1;this.lungExchange.update(e,t,n,f),this.tissueExchange.update(e,t,n,f),this.myoExchange.update(e,t,n,f);let u=window.innerHeight*(this.renderScale||1)/2/Math.tan(Xl.degToRad(this.camera.fov/2));[this.lungExchange,this.tissueExchange,this.myoExchange].forEach(E=>{E.mat.uniforms.uScale.value=u});let d=Rt.phase,g=d>.92||d<.05?1:.15;this.pacemaker.mat.emissiveIntensity+=(g*.9-this.pacemaker.mat.emissiveIntensity)*Math.min(1,e*12),this.pacemaker.spr.material.opacity=.12+.4*Math.min(1,this.pacemaker.mat.emissiveIntensity/.9),this.myoMesh&&this.myoMesh.scale.setScalar(1),this.specimens.children.forEach((E,S)=>{E.userData.spin.rotation.x=t*.4+S,E.userData.spin.rotation.y=t*.25,E.userData.ring.quaternion.copy(this.camera.quaternion)});let v=this.regionName(s),m=d_.setHex((b=lp[v])!=null?b:2492171);this.fogColor.lerp(m,Math.min(1,e*1.5)),this.scene.fog.color.copy(this.fogColor),this.scene.background.copy(this.fogColor);let x=v==="lung"||v==="syscap"||v==="myo"?.018:.03;this.scene.fog.density+=(x-this.scene.fog.density)*Math.min(1,e*2)}dispose(){this.scene.remove(this.root),this.hemi&&this.scene.remove(this.hemi),this.headlamp&&this.camera.remove(this.headlamp),this.root.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>t.dispose())}),this.disposables.forEach(e=>e.dispose&&e.dispose())}},d_=new Ce;var sc="bloodstreamExpedition.progress.v2",u_="bloodstreamExpedition.progress.v1",hp="bloodstreamExpedition.settings.v1",f_=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,p_={quality:"auto",reducedMotion:f_,mouseLock:!0,sensitivity:1,invertY:!1,moveSpeed:4,flightSpeed:8,audio:!1,volume:.6,autoNarrate:!1,largeText:!1,dyslexia:!1,showMolecules:!0,flowAssist:!1,bpm:60};function rc(){return{version:2,name:"",expedition:"core",created:new Date().toISOString(),visited:{},unlocked:{0:!0},hotspots:{},answers:{},fieldTasks:{},observations:{},predictions:{},investigations:{},badges:{},lastStop:0,introSeen:!1}}var ac=class{constructor(){this.l={}}on(e,t){return(this.l[e]=this.l[e]||[]).push(t),()=>this.off(e,t)}off(e,t){this.l[e]=(this.l[e]||[]).filter(n=>n!==t)}emit(e,...t){(this.l[e]||[]).forEach(n=>{try{n(...t)}catch(s){console.error(s)}})}};function dp(i,e){try{let t=localStorage.getItem(i);return t?{...e,...JSON.parse(t)}:e}catch{return e}}var up=(()=>{try{return localStorage.setItem("__t","1"),localStorage.removeItem("__t"),!0}catch{return!1}})(),oc=class extends ac{constructor(){super(),this.data=dp(hp,{...p_})}get(e){return this.data[e]}set(e,t){this.data[e]=t;try{localStorage.setItem(hp,JSON.stringify(this.data))}catch{}this.emit("change",e,t)}},lc=class extends ac{constructor(){super(),this.data=dp(sc,rc()),this.migrateV1();let e=rc();for(let t of Object.keys(e))this.data[t]==null&&(this.data[t]=e[t]);this._t=null}migrateV1(){try{if(localStorage.getItem(sc))return;let e=localStorage.getItem(u_);if(!e)return;let t=JSON.parse(e),n=s=>{let r={};return Object.entries(s||{}).forEach(([a,o])=>{r[Number(a)+1]=o}),r};this.data={...rc(),...t,version:2,visited:n(t.visited),unlocked:{0:!0,...n(t.unlocked)},lastStop:(t.lastStop||0)+1},this.data.visited[1]&&(this.data.visited[0]=this.data.visited[1]),localStorage.setItem(sc,JSON.stringify(this.data))}catch{}}save(){clearTimeout(this._t),this._t=setTimeout(()=>{try{localStorage.setItem(sc,JSON.stringify(this.data))}catch{}},250)}change(e){this.save(),this.emit("change",e)}reset(){this.data=rc(),this.data.introSeen=!0,this.change("reset")}visit(e){this.data.visited[e]||(this.data.visited[e]=Date.now(),this.data.unlocked[e]=!0,this.change("visit"))}unlock(e){this.data.unlocked[e]||(this.data.unlocked[e]=!0,this.change("unlock"))}discover(e){return this.data.hotspots[e]?!1:(this.data.hotspots[e]=Date.now(),this.change("hotspot"),!0)}answer(e){return this.data.answers[e]}setAnswer(e,t){this.data.answers[e]={...this.data.answers[e]||{},...t},this.change("answer")}setText(e,t,n){this.data[e][t]=n,this.save()}inv(e){return this.data.investigations[e]||(this.data.investigations[e]={})}setInv(e,t){this.data.investigations[e]={...this.inv(e),...t},this.change("investigation")}};var cc=class{constructor(e){this.settings=e,this.ctx=null,this.enabled=!1,this.speechOK=typeof window!="undefined"&&"speechSynthesis"in window}ensure(){if(this.ctx)return!0;let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;try{this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.settings.get("volume"),this.master.connect(this.ctx.destination);let t=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=n.getChannelData(0),r=0;for(let o=0;o<t;o++)r=(r+.02*(Math.random()*2-1))/1.02,s[o]=r*3.5;this.noiseBuf=n;let a=this.ctx.createBufferSource();return a.buffer=n,a.loop=!0,this.ambFilter=this.ctx.createBiquadFilter(),this.ambFilter.type="lowpass",this.ambFilter.frequency.value=400,this.ambGain=this.ctx.createGain(),this.ambGain.gain.value=0,a.connect(this.ambFilter).connect(this.ambGain).connect(this.master),a.start(),!0}catch{return this.ctx=null,!1}}setEnabled(e){if(this.enabled=e,e){if(!this.ensure())return!1;this.ctx.resume()}else this.ctx&&this.ctx.suspend();return e||this.stopSpeech(),!0}setVolume(e){this.master&&(this.master.gain.value=e)}beat(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e==="lub"?58:74,t),n.frequency.exponentialRampToValueAtTime(34,t+.16),s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(e==="lub"?.9:.6,t+.015),s.gain.exponentialRampToValueAtTime(1e-4,t+.22),n.connect(s).connect(this.master),n.start(t),n.stop(t+.25)}update(e,t){if(!this.enabled||!this.ctx)return;let n=["pa","aorta","coronary"].includes(e),s=["lung","syscap","myo"].includes(e),r=s?.05:n?.12+.28*t.P:.1;this.ambGain.gain.setTargetAtTime(r,this.ctx.currentTime,.05),this.ambFilter.frequency.setTargetAtTime(s?900:n?300+500*t.P:260,this.ctx.currentTime,.08)}speak(e,t){if(!this.speechOK)return!1;this.stopSpeech();let n=new SpeechSynthesisUtterance(e),s=speechSynthesis.getVoices(),r=s.find(a=>/en-GB/i.test(a.lang))||s.find(a=>/^en/i.test(a.lang));return r&&(n.voice=r),n.lang="en-GB",n.rate=.95,n.onend=()=>t&&t(),n.onerror=()=>t&&t(),speechSynthesis.speak(n),!0}stopSpeech(){this.speechOK&&speechSynthesis.cancel()}};function _(i,e={},...t){let n=document.createElement(i);for(let[s,r]of Object.entries(e||{}))r==null||r===!1||(s==="class"?n.className=r:s==="html"?n.innerHTML=r:s.startsWith("on")&&typeof r=="function"?n.addEventListener(s.slice(2).toLowerCase(),r):s==="style"&&typeof r=="object"?Object.assign(n.style,r):r===!0?n.setAttribute(s,""):n.setAttribute(s,r));for(let s of t.flat(1/0))s==null||s===!1||n.append(s instanceof Node?s:document.createTextNode(String(s)));return n}var Ft=i=>String(i!=null?i:"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ji=[];function dd(){return Ji.length>0}function hn({title:i,content:e,wide:t=!1,className:n="",onClose:s,labelledIcon:r=""}){let a=document.getElementById("modal-root"),o=document.activeElement,l="m"+Math.random().toString(36).slice(2,8),c=_("div",{class:"modal-body"}),h=()=>{let m=Ji.indexOf(v);m>=0&&Ji.splice(m,1),g.remove(),document.removeEventListener("keydown",f,!0),s&&s(),o&&o.focus&&o.focus()},f=m=>{if(m.key==="Escape"&&Ji[Ji.length-1]===v&&(m.stopPropagation(),h()),m.key==="Tab"&&Ji[Ji.length-1]===v){let p=[...d.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled&&x.offsetParent!==null);if(!p.length)return;m.shiftKey&&document.activeElement===p[0]?(m.preventDefault(),p[p.length-1].focus()):!m.shiftKey&&document.activeElement===p[p.length-1]&&(m.preventDefault(),p[0].focus())}},u=_("button",{class:"icon-btn close","aria-label":"Close",onclick:h},"\u2715"),d=_("div",{class:`modal ${t?"wide":""} ${n}`,role:"dialog","aria-modal":"true","aria-labelledby":l},_("div",{class:"modal-head"},_("h2",{id:l},r,i),u),c),g=_("div",{class:"modal-wrap",onmousedown:m=>{m.target===g&&h()}},d);e&&c.append(e),a.append(g),document.addEventListener("keydown",f,!0);let v={el:d,body:c,close:h};return Ji.push(v),setTimeout(()=>u.focus(),30),document.pointerLockElement&&document.exitPointerLock(),v}function Dt(i,e="info",t=4200){let n=document.getElementById("toasts"),s=_("div",{class:`toast ${e}`,role:e==="warn"?"alert":"status"},i);for(n.append(s),setTimeout(()=>s.classList.add("out"),t),setTimeout(()=>s.remove(),t+500);n.children.length>4;)n.firstChild.remove()}var Ct=(i,e,t)=>({t:i,ok:!!e,fb:t}),Es=[{id:"ft_valve",stops:["vein"],title:"Catch the valve closing",kind:"valve",ao:"AO2",how:"Watch the two-flap valve ahead of you. The leg muscles squeeze the vein every few seconds. Press \u201CRecord\u201D once while the valve is OPEN and once while it is CLOSED.",q:{id:"ft_valve_q",type:"mcq",ao:"AO2",marks:1,prompt:"From your observations, when did the valve close?",options:[Ct("When the leg muscle relaxed and blood began to fall back down the vein",!0,"Correct \u2013 blood falling back fills the pockets of the valve flaps and pushes them shut, preventing backflow."),Ct("When the leg muscle squeezed the vein",!1,"Look again: the squeeze pushes blood towards the heart, which pushes the flaps open."),Ct("Every time the heart beat",!1,"Venous valves are not timed by the heartbeat; they respond to the blood flowing back."),Ct("It stayed closed the whole time",!1,"Blood must pass through \u2013 the valve opens as blood moves towards the heart.")]}},{id:"ft_pacemaker",stops:["ra"],title:"Locate the natural pacemaker",kind:"aim",target:"h_pacemaker",hold:1,ao:"AO1",how:"Look around the wall of the right atrium. Hold the natural pacemaker in the centre of your view (inside the circle) for one second.",q:{id:"ft_pacemaker_q",type:"mcq",ao:"AO1",marks:1,prompt:"Where are the cells that control the natural resting heart rate?",options:[Ct("In the wall of the right atrium",!0,"Correct \u2013 a small group of cells in the right atrium wall acts as the natural pacemaker."),Ct("In the wall of the left ventricle",!1,"Look at where you found it: you are in the right atrium."),Ct("In the aorta",!1,"The aorta is an artery, not part of the heart wall."),Ct("In the brain",!1,"The brain can change heart rate, but the pacemaker that sets the resting rate is in the heart.")]}},{id:"ft_wall",stops:["rv","lv"],title:"Probe the ventricle walls",kind:"probe",targets:{rv:"h_rv",lv:"h_lv"},ao:"AO3",how:"Aim the probe (centre of the view) at the ventricle wall and press \u201CTake reading\u201D. Take one reading in the right ventricle and one in the left ventricle.",readings:{rv:{mm:"3\u20135 mm",label:"Right ventricle wall"},lv:{mm:"10\u201315 mm",label:"Left ventricle wall"}},note:"Readings are typical values for an adult heart, not measurements of this model.",q:{id:"ft_wall_q",type:"mcq",ao:"AO3",marks:1,prompt:"Use your two readings. Which explanation is correct?",options:[Ct("The left ventricle wall is about three times thicker, so it can produce the higher pressure needed to pump blood around the whole body against greater resistance",!0,"Correct \u2013 the systemic circuit is much longer with more resistance than the short pulmonary circuit to the lungs."),Ct("The left ventricle wall is thicker because it holds more blood",!1,"Both ventricles pump the same volume per beat. The difference is pressure, not volume."),Ct("The right ventricle wall is thicker because the blood is deoxygenated",!1,"Check your readings \u2013 which wall was thicker?"),Ct("The walls are the same thickness",!1,"Compare your two readings again.")]}},{id:"ft_flow",stops:["pa"],title:"Which way is the blood flowing?",kind:"face",hold:1.5,ao:"AO2",how:"Watch the blood cells. Turn so that you face the direction the blood is flowing, and hold it for a moment. (Drag to look around, or use free look.)",q:{id:"ft_flow_q",type:"mcq",ao:"AO2",marks:1,prompt:"You are facing downstream, away from the right ventricle. What does this tell you about the pulmonary artery?",options:[Ct("It is an artery because it carries blood away from the heart, even though the blood is deoxygenated",!0,"Correct \u2013 vessels are named by the direction of flow relative to the heart, not by oxygen content."),Ct("It should be called a vein because the blood is deoxygenated",!1,"A common misconception: arteries are defined by carrying blood away from the heart."),Ct("It carries blood towards the heart from the lungs",!1,"You were facing away from the heart, towards the lungs."),Ct("Blood flows both ways in it",!1,"The pulmonary valve stops blood flowing back into the ventricle.")]}},{id:"ft_capillary",stops:["syscap"],title:"Watch exchange through a thin wall",kind:"stay",hold:8,ao:"AO2",how:"Stay inside the capillary for 8 seconds. Watch the red blood cells squeeze through in single file and the particles crossing the thin wall to the muscle cells.",q:{id:"ft_capillary_q",type:"mcq",ao:"AO2",marks:1,prompt:"Why does the capillary wall help oxygen and glucose to reach the muscle cells quickly?",options:[Ct("It is a single layer of thin endothelial cells, so the diffusion distance is short",!0,"Correct \u2013 a short diffusion pathway means substances diffuse quickly between blood and cells."),Ct("It is thick and muscular, so it pumps substances out",!1,"That describes an artery wall. Capillary walls have no muscle layer."),Ct("It has valves that push the oxygen out",!1,"Capillaries have no valves; substances move by diffusion."),Ct("Red blood cells leave the capillary to deliver oxygen",!1,"The red blood cells stay inside the capillary; oxygen diffuses out of them.")]}},{id:"ft_coronary",stops:["coronary"],title:"Healthy vs narrowed coronary artery",kind:"narrow",ao:"AO3",how:"Use the slider to change the fatty plaque in the artery in front of you. Look at the artery when it is healthy (0\u201310%) and when it is badly narrowed (70% or more). Watch the space for the blood cells.",q:{id:"ft_coronary_q",type:"mcq",ao:"AO3",marks:1,prompt:"What did narrowing the coronary artery do, and why does it matter?",options:[Ct("The lumen became narrower, so less blood \u2013 and so less oxygen \u2013 can reach the heart muscle",!0,"Correct \u2013 heart muscle cells then cannot respire aerobically enough; this is coronary heart disease."),Ct("The wall became thinner, so blood leaked out",!1,"The fatty material builds up inside the wall and narrows the lumen."),Ct("Blood flowed faster, so the heart muscle got more oxygen",!1,"Narrowing reduces the volume of blood that can flow to the heart muscle."),Ct("There was no change in the blood supply",!1,"Compare the two states again \u2013 look at the space for the cells.")]}}],RS=Object.fromEntries(Es.map(i=>[i.id,i])),fp=i=>Es.filter(e=>e.stops.includes(i));var Tt=[{id:"vein",checkpoint:"c1",name:"Vein in the leg",tube:"main",cp:1.05,lookCp:2.4,zone:[0,3.55]},{id:"vc",checkpoint:"c1",name:"Vena cava",tube:"main",cp:4.35,lookCp:6.4,zone:[3.55,7]},{id:"ra",checkpoint:"c2",name:"Right atrium",tube:"main",cp:7.75,lookCp:10,zone:[7,10]},{id:"rv",checkpoint:"c3",name:"Right ventricle",tube:"main",cp:11.2,lookCp:14,zone:[10,14]},{id:"pa",checkpoint:"c4",name:"Pulmonary artery",tube:"main",cp:15,lookCp:16.6,zone:[14,19]},{id:"lung",checkpoint:"c5",name:"Pulmonary capillaries & alveoli",tube:"main",cp:21,lookCp:21.8,zone:[19,25]},{id:"pv",checkpoint:"c6",name:"Pulmonary vein",tube:"main",cp:27,lookCp:28.2,zone:[25,30]},{id:"la",checkpoint:"c6",name:"Left atrium",tube:"main",cp:30.6,lookCp:33,zone:[30,33]},{id:"lv",checkpoint:"c7",name:"Left ventricle",tube:"main",cp:34,lookCp:37,zone:[33,37]},{id:"aorta",checkpoint:"c8",name:"Aorta",tube:"main",cp:38.25,lookCp:39.2,zone:[37,44]},{id:"coronary",checkpoint:"c8",name:"Coronary artery",tube:"cor",cp:2.35,lookCp:3.3,zone:[0,9]},{id:"syscap",checkpoint:"c9",name:"Body capillaries & tissues",tube:"main",cp:46,lookCp:46.8,zone:[44,50]}],dn=[{id:"c1",n:1,title:"Leg vein & vena cava",stops:["vein","vc"],circuit:"Systemic (returning)",brief:"You have been injected into a vein in the leg. Blood here has given up much of its oxygen to body cells and is at low pressure. Watch the valves, then join the vena cava \u2013 the large vein that returns blood to the heart.",focus:"Veins, valves that prevent backflow, and the components of blood."},{id:"c2",n:2,title:"Right atrium",stops:["ra"],circuit:"Heart \u2013 right side",brief:"The first chamber of the heart. Watch the thin atrial walls squeeze and look for the cells that set the pace of every heartbeat.",focus:"Atria, the pacemaker and atrioventricular valves."},{id:"c3",n:3,title:"Right ventricle",stops:["rv"],circuit:"Heart \u2013 right side",brief:"A powerful pumping chamber. Notice the muscular ridges and the cords holding the valve flaps.",focus:"Ventricles, valves and the start of the pulmonary circuit."},{id:"c4",n:4,title:"Pulmonary artery",stops:["pa"],circuit:"Pulmonary",brief:"Blood surges with each beat on its way to the lungs. This artery carries deoxygenated blood \u2013 a key exam fact.",focus:"Arteries and the double circulatory system."},{id:"c5",n:5,title:"Lungs: capillaries & alveoli",stops:["lung"],circuit:"Pulmonary",brief:"You are squeezed into a capillary so narrow that red blood cells pass in single file. Air sacs press against the vessel wall.",focus:"Gas exchange, diffusion and adaptations of the alveoli."},{id:"c6",n:6,title:"Pulmonary vein & left atrium",stops:["pv","la"],circuit:"Pulmonary (returning) \u2192 heart",brief:"Bright red, oxygenated blood flows back to the heart. A vein that carries oxygenated blood? Investigate why.",focus:"Defining arteries and veins correctly."},{id:"c7",n:7,title:"Left ventricle",stops:["lv"],circuit:"Heart \u2013 left side",brief:"The most muscular chamber of the heart. Feel the force as it contracts.",focus:"Wall thickness, the septum and semilunar valves.",investigation:"A"},{id:"c8",n:8,title:"Aorta & coronary artery",stops:["aorta","coronary"],circuit:"Systemic",brief:"The largest artery. Just above the aortic valve, a side branch supplies the heart muscle itself \u2013 and here it is diseased.",focus:"Arteries, coronary circulation and coronary heart disease.",investigation:"C"},{id:"c9",n:9,title:"Body capillaries & tissues",stops:["syscap"],circuit:"Systemic",brief:"Deep in a muscle. Oxygen and glucose leave the blood; carbon dioxide enters. Then the journey begins again.",focus:"Capillaries, diffusion and comparing blood vessels.",investigation:"B"}];var hc=i=>dn.find(e=>e.stops.includes(i));function pp(i,e){let t=0;for(let s of e)t=t*31+s.charCodeAt(0)>>>0;let n=i.slice();for(let s=n.length-1;s>0;s--){t=t*1103515245+12345>>>0;let r=t%(s+1);[n[s],n[r]]=[n[r],n[s]]}return n.every((s,r)=>s===i[r])&&n.length>1&&([n[0],n[1]]=[n[1],n[0]]),n}var m_=i=>_("span",{class:"tag ao"},i.ao||"AO1"),g_=i=>i.marks?_("span",{class:"tag marks"},`${i.marks} mark${i.marks>1?"s":""}`):null;function En(i,e,{onDone:t,compact:n=!1}={}){let s=_("div",{class:`question q-${i.type}`});s.append(_("div",{class:"q-head"},m_(i),g_(i))),s.append(_("p",{class:"q-prompt"},i.prompt)),i.figure&&s.append(_("div",{class:"q-figure",html:i.figure}));let r=_("div",{class:"feedback",role:"status","aria-live":"polite"}),a=()=>e.answer(i.id)||{},o=v=>{e.setAnswer(i.id,{...v,done:!0,max:i.marks||1}),t&&t(i)},l={mcq:c,order:h,match:f,short:d,extended:g}[i.type];return l&&l(),s.append(r),s;function c(){let v=_("div",{class:"options",role:"group","aria-label":"Answer options"}),m=a();if(i.options.forEach((p,x)=>{let M=_("button",{class:"option",type:"button"},_("span",{class:"opt-letter"},"ABCD"[x]||"\u2022"),_("span",{},p.t));M.addEventListener("click",()=>{let b=a(),E=(b.attempts||0)+1;p.ok?(M.classList.add("correct"),v.querySelectorAll("button").forEach(S=>S.disabled=!0),r.className="feedback good",r.textContent="\u2714 "+p.fb,o({attempts:E,correct:!0,correctFirst:E===1&&!b.done,score:E===1?i.marks||1:0,choice:x})):(M.classList.add("wrong"),M.disabled=!0,r.className="feedback bad",r.textContent="\u2718 Not quite. "+p.fb+" Try again.",e.setAnswer(i.id,{attempts:E}))}),v.append(M)}),s.append(v),m.done){let p=i.options.findIndex(x=>x.ok);v.children[p].classList.add("correct"),v.querySelectorAll("button").forEach(x=>x.disabled=!0),r.className="feedback good",r.textContent=`\u2714 ${i.options[p].fb} ${m.correctFirst?"(Correct first time.)":`(Answered after ${m.attempts} attempts.)`}`}}function h(){let v=a(),m=v.order||pp(i.items,i.id),p=_("ol",{class:"order-list"}),x=E=>{p.innerHTML="",m.forEach((S,y)=>{let w=_("li",{class:E?E[y]?"ok":"no":""},_("span",{class:"ord-n"},y+1),_("span",{class:"ord-t"},S),_("span",{class:"ord-btns"},_("button",{class:"mini",type:"button","aria-label":`Move ${S} up`,disabled:y===0||!!a().done,onclick:()=>{var C;[m[y-1],m[y]]=[m[y],m[y-1]],x(),(C=p.querySelectorAll("button")[Math.max(0,(y-1)*2)])==null||C.focus()}},"\u25B2"),_("button",{class:"mini",type:"button","aria-label":`Move ${S} down`,disabled:y===m.length-1||!!a().done,onclick:()=>{[m[y+1],m[y]]=[m[y],m[y+1]],x()}},"\u25BC")));p.append(w)})};x(v.done?m.map((E,S)=>E===i.items[S]):null);let M=_("button",{class:"btn primary",type:"button",disabled:v.done},"Check order"),b=_("button",{class:"btn",type:"button",hidden:!0},"Show correct order");M.addEventListener("click",()=>{let E=m.map((w,C)=>w===i.items[C]),S=E.filter(Boolean).length,y=(a().attempts||0)+1;if(x(E),S===m.length)r.className="feedback good",r.textContent="\u2714 Perfect sequence. Notice how blood passes through the heart twice in each complete circuit.",M.disabled=!0,b.hidden=!0,o({attempts:y,correct:!0,correctFirst:y===1,score:y===1?i.marks:Math.max(0,i.marks-1),order:m.slice()});else{let w=E.indexOf(!1);r.className="feedback bad",r.textContent=`${S} of ${m.length} are in the right place. Hint: what comes after "${m[w-1]||"the start"}"? Think about which chamber or vessel blood must enter next, and remember valves only allow one-way flow.`,e.setAnswer(i.id,{attempts:y,order:m.slice()}),y>=3&&(b.hidden=!1)}}),b.addEventListener("click",()=>{m=i.items.slice(),x(m.map(()=>!0)),r.className="feedback",r.textContent="Correct order shown. Read it through, then try to recall it without looking.",M.disabled=!0,b.hidden=!0,o({attempts:a().attempts,correct:!1,score:0,order:m.slice()})}),s.append(p,_("div",{class:"row"},M,b))}function f(){let v=a(),m=[],p=_("div",{class:"match"}),x=pp(i.choices,i.id+"c");i.pairs.forEach((S,y)=>{let w=_("select",{"aria-label":`Answer for ${S.left}`},_("option",{value:""},"Choose\u2026"),...x.map(C=>_("option",{value:C},C)));v.picks&&v.picks[y]&&(w.value=v.picks[y]),w.disabled=!!v.done,m.push(w),p.append(_("div",{class:"match-row"},_("span",{class:"match-left"},S.left),w,_("span",{class:"match-mark","aria-hidden":"true"})))});let M=_("button",{class:"btn primary",type:"button",disabled:!!v.done},"Check answers"),b=_("button",{class:"btn",type:"button",hidden:!0},"Show answers"),E=()=>{let S=0;return m.forEach((y,w)=>{let C=y.value===i.pairs[w].answer;C&&S++;let R=p.children[w].querySelector(".match-mark");R.textContent=C?"\u2714":"\u2718",p.children[w].className="match-row "+(C?"ok":"no")}),S};v.done&&E(),M.addEventListener("click",()=>{if(m.some(R=>!R.value)){r.className="feedback",r.textContent="Choose an answer for every row first.";return}let S=E(),y=(a().attempts||0)+1,w=m.map(R=>R.value),C=Math.round(S/i.pairs.length*(i.marks||i.pairs.length));S===i.pairs.length?(r.className="feedback good",r.textContent="\u2714 All correct.",m.forEach(R=>R.disabled=!0),M.disabled=!0,b.hidden=!0,o({attempts:y,correct:!0,correctFirst:y===1,score:y===1?i.marks:C,picks:w})):(r.className="feedback bad",r.textContent=`${S} of ${i.pairs.length} correct. Change the rows marked \u2718 and check again.`,e.setAnswer(i.id,{attempts:y,picks:w}),y>=2&&(b.hidden=!1))}),b.addEventListener("click",()=>{m.forEach((S,y)=>{S.value=i.pairs[y].answer,S.disabled=!0}),E(),r.className="feedback",r.textContent="Answers shown. Cover them up and test yourself again later.",M.disabled=!0,b.hidden=!0,o({attempts:a().attempts,correct:!1,score:0,picks:m.map(S=>S.value)})}),s.append(p,_("div",{class:"row"},M,b))}function u(v){let m=a(),p=_("textarea",{rows:v?9:n?3:4,"aria-label":"Your answer",placeholder:v?"Plan first: heart \u2192 lungs \u2192 heart \u2192 arteries \u2192 capillaries \u2192 muscle cells. Then write in full sentences.":"Write your answer here\u2026"});p.value=m.text||"";let x=_("span",{class:"wordcount"}),M=()=>{x.textContent=`${p.value.trim()?p.value.trim().split(/\s+/).length:0} words`};M();let b;p.addEventListener("input",()=>{M(),clearTimeout(b),b=setTimeout(()=>e.setAnswer(i.id,{text:p.value}),400)});let E=_("button",{class:"btn primary",type:"button"},v?"Show indicative content & levels":"Show marking points"),S=_("div",{class:"scheme",hidden:!0});s.append(p,_("div",{class:"row"},E,x),S);let y=()=>{S.innerHTML="",S.hidden=!1,E.hidden=!0;let w=a();S.append(_("p",{class:"scheme-note"},v?"Indicative content \u2013 you do not need every point. Tick the points your answer includes, then choose the level that best matches the quality of your answer.":`Tick each point your answer includes. Award yourself 1 mark per point, up to ${i.marks}. Be honest \u2013 this is how examiners think.`));let C=w.ticks||[],R=i.points.map((F,z)=>{let B=_("input",{type:"checkbox",id:`${i.id}-p${z}`});return B.checked=!!C[z],_("label",{class:"point",for:`${i.id}-p${z}`},B,_("span",{},F))});S.append(_("div",{class:"points"},R));let N=null,k=null;if(v){S.append(_("h4",{},"Level descriptors"));let F=_("div",{class:"levels"});i.levels.forEach(z=>{let B=_("input",{type:"radio",name:i.id+"-lvl",value:z.level});w.level===z.level&&(B.checked=!0),F.append(_("label",{class:"level"},B,_("span",{},_("strong",{},`Level ${z.level} (${z.marks} marks): `),z.desc)))}),S.append(F),k=_("select",{"aria-label":"Your mark out of 6"},...[0,1,2,3,4,5,6].map(z=>_("option",{value:z},`${z} / 6`))),w.score!=null&&(k.value=w.score),S.append(_("div",{class:"row"},_("label",{},"My mark: ",k))),N=F,S.append(_("div",{class:"tip"},"Top-level answers link each structure to its function in a logical sequence, and use scientific words such as diffusion, concentration gradient, pressure and backflow."))}let H=_("button",{class:"btn primary",type:"button"},"Save self-assessment"),L=_("span",{class:"saved"});H.addEventListener("click",()=>{let F=R.map(B=>B.querySelector("input").checked),z;if(v){let B=N.querySelector("input:checked");if(!B){L.textContent="Choose a level first.";return}z=Number(k.value),o({text:p.value,ticks:F,level:Number(B.value),score:z})}else z=Math.min(i.marks,F.filter(Boolean).length),o({text:p.value,ticks:F,score:z});L.textContent=`Saved: ${z} / ${i.marks}`}),S.append(_("div",{class:"row"},H,L)),w.done&&(L.textContent=`Saved: ${w.score} / ${i.marks}`)};E.addEventListener("click",()=>{if(!p.value.trim()){r.className="feedback",r.textContent="Have a go at writing your answer first \u2013 then compare it with the marking points.",p.focus();return}r.textContent="",e.setAnswer(i.id,{text:p.value}),y()}),m.done&&y()}function d(){u(!1)}function g(){u(!0)}}var dc=new I,uc=new I,v_=80,mp=(i,e)=>{var t,n,s;return!!((n=(t=i.fieldTasks)==null?void 0:t[e.id])!=null&&n.scene&&((s=i.answers[e.q.id])!=null&&s.done))},fc=class{constructor(e){this.app=e,this.active=[],this.hold={}}rec(e){let t=this.app.store.data;return t.fieldTasks=t.fieldTasks||{},t.fieldTasks[e]||(t.fieldTasks[e]={})}mount(e,t){this.active=[];let n=fp(t).filter(s=>!this.include||this.include.has(s.id));n.length&&(e.append(_("h3",{class:"ft-head"},"Field task")),n.forEach(s=>{let r=this.rec(s.id),a=_("p",{class:"ft-status small",role:"status","aria-live":"polite"}),o=_("div",{class:"ft-bar","aria-hidden":"true"},_("i")),l=_("div",{class:`ft ${mp(this.app.store.data,s)?"done":""}`},_("p",{class:"ft-title"},_("strong",{},s.title)," ",_("span",{class:"tag"},s.ao)),_("p",{class:"small"},s.how)),c={t:s,box:l,status:a,bar:o,extra:_("div",{class:"ft-extra"})};l.append(c.extra,a),["aim","face","stay"].includes(s.kind)&&l.append(o),this.buildControls(c,t),r.scene&&this.showQuestion(c),e.append(l),this.active.push(c),this.refresh(c)}))}buildControls(e,t){let{t:n,extra:s}=e,r=this.app;if(n.kind==="valve"&&(e.btn=_("button",{class:"btn small",onclick:()=>this.recordValve(e)},"Record valve state"),s.append(e.btn)),n.kind==="probe"&&(e.btn=_("button",{class:"btn small",disabled:!0,onclick:()=>this.takeReading(e,t)},"Take reading"),e.table=_("div",{class:"ft-readings small"}),s.append(e.btn,e.table)),n.kind==="narrow"){let a=r.world,o=_("output",{},`${Math.round(a.narrowing*100)}%`),l=_("input",{type:"range",min:0,max:90,step:5,value:Math.round(a.narrowing*100),"aria-label":"Fatty plaque: narrowing of the artery (percent of diameter)"}),c=!1;l.addEventListener("input",()=>{o.textContent=l.value+"%",!c&&(c=!0,requestAnimationFrame(()=>{c=!1,a.setNarrowing(Number(l.value)/100),this.checkNarrow(e)}))}),s.append(_("label",{class:"ft-slider small"},"Plaque narrowing ",l," ",o))}}refresh(e){let{t}=e,n=this.rec(t.id),s="";t.kind==="valve"&&(s=`Open: ${n.open?"\u2713 recorded":"\u2014"} \xB7 Closed: ${n.closed?"\u2713 recorded":"\u2014"}`),t.kind==="probe"&&(e.table.innerHTML="",["rv","lv"].forEach(r=>e.table.append(_("div",{},`${t.readings[r].label}: `,_("strong",{},n[r]?t.readings[r].mm:"no reading yet")))),n.rv&&n.lv&&e.table.append(_("div",{class:"muted"},t.note)),s=n.rv&&n.lv?"Both readings taken.":`Readings: ${(n.rv?1:0)+(n.lv?1:0)} of 2.`),t.kind==="narrow"&&(s=`Healthy viewed: ${n.healthy?"\u2713":"\u2014"} \xB7 Narrowed viewed: ${n.narrow?"\u2713":"\u2014"}`),n.scene&&(s=(s?s+" ":"")+"Scene step complete \u2013 now answer the question."),mp(this.app.store.data,t)&&(s="Task complete \u2713"),e.status.textContent!==s&&(e.status.textContent=s)}complete(e){let t=this.rec(e.t.id);t.scene||(t.scene=!0,this.app.store.save(),this.refresh(e),this.showQuestion(e))}showQuestion(e){e.qEl||(e.qEl=En(e.t.q,this.app.store,{compact:!0,onDone:()=>{this.refresh(e),e.box.classList.add("done"),this.app.store.change("fieldtask")}}),e.box.append(e.qEl))}nearestValve(){let e=this.app.camera.position,t=null,n=16;for(let s of this.app.world.valves.items){if(s.info.kind!=="venous")continue;let r=s.C.distanceTo(e);r<n&&(n=r,t=s)}return t}recordValve(e){let t=this.nearestValve(),n=this.rec(e.t.id);if(!t){e.status.textContent="Move closer to a valve first.";return}if(t.open>.7)n.open=!0;else if(t.open<.25)n.closed=!0;else{e.status.textContent="The valve was part-way open or closed. Wait until it is fully open or fully closed, then record again.";return}this.app.store.save(),this.refresh(e),n.open&&n.closed&&this.complete(e)}aimedAt(e){let t=this.app.hotspots.items.find(a=>a.def.id===e);if(!t||!t.los)return!1;let n=this.app.camera;if(t.pos.distanceTo(n.position)>24||(n.getWorldDirection(uc),dc.copy(t.pos).sub(n.position).dot(uc)<=0))return!1;dc.copy(t.pos).project(n);let s=dc.x*.5*window.innerWidth,r=dc.y*.5*window.innerHeight;return Math.hypot(s,r)<v_}takeReading(e,t){if(!this.aimedAt(e.t.targets[t])){e.status.textContent="Aim the centre of the view at the ventricle wall marker first.";return}let n=this.rec(e.t.id);n[t]=!0,this.app.store.save(),this.refresh(e),n.rv&&n.lv&&this.complete(e)}checkNarrow(e){let t=this.app.world,n=this.rec(e.t.id);if(this.app.nav.track.tube!=="cor"){e.status.textContent="Go into the coronary artery to watch the plaque change.";return}t.narrowing<=.1&&(n.healthy=!0),t.narrowing>=.7&&(n.narrow=!0),this.app.store.save(),this.refresh(e),n.healthy&&n.narrow&&this.complete(e)}setBar(e,t){let n=Math.round(Math.min(1,t)*100);e._pct!==n&&(e._pct=n,e.bar.firstChild.style.width=n+"%")}update(e){let t=this.app;for(let n of this.active){let{t:s}=n,r=this.rec(s.id);if(s.kind==="probe"&&n.btn){let c=t.currentStop!=null?Tt[t.currentStop].id:null,h=!!(c&&s.targets[c]&&this.aimedAt(s.targets[c]));n.btn.disabled===h&&(n.btn.disabled=!h,n.btn.textContent=h?"Take reading (aimed \u2713)":"Take reading")}if(r.scene||!["aim","face","stay"].includes(s.kind))continue;let a=!1;if(s.kind==="aim")a=this.aimedAt(s.target);else if(s.kind==="face"){let c=t.nav.track;if(c.tube!=="cor"&&t.world.regionName(c)==="pa"){let h=t.world.main.sampleAt(c.mainS);t.camera.getWorldDirection(uc),a=uc.dot(h.tan)>.85}}else s.kind==="stay"&&(a=t.world.regionName(t.nav.track)==="syscap"&&!t.flying);let o=this.hold[s.id]=a?(this.hold[s.id]||0)+e:s.kind==="stay"&&this.hold[s.id]||0;this.setBar(n,o/s.hold);let l=s.kind==="aim"?a?"On target \u2013 hold steady\u2026":"Not on target yet.":s.kind==="face"?a?"Facing downstream \u2013 hold it\u2026":"Not facing the direction of flow yet.":a?`Observing\u2026 ${Math.max(0,Math.ceil(s.hold-o))} s`:"Enter the capillary to observe.";n.status.textContent!==l&&(n.status.textContent=l),o>=s.hold&&this.complete(n)}}};var xr={express:{id:"express",name:"Express",time:"15\u201320 minutes",desc:"The essential route through the heart, lungs and body, with the key ideas and three field tasks.",stops:["vc","ra","rv","pa","lung","pv","lv","aorta","syscap"],hotspots:["h_vena_cava","h_rbc","h_pacemaker","h_tricuspid","h_rv","h_pa","h_alveolus","h_gas_exchange","h_pv","h_lv_wall","h_septum","h_aorta","h_coronary_opening","h_sys_cap","h_diffusion_tissue"],fieldTasks:["ft_pacemaker","ft_flow","ft_capillary"],challenges:!1,investigations:[],exam:[]},core:{id:"core",name:"Core",time:"35\u201345 minutes",desc:"All 12 environments, every hotspot, the six field tasks and the checkpoint challenges, plus two exam practice sections.",stops:null,hotspots:null,fieldTasks:["ft_valve","ft_pacemaker","ft_wall","ft_flow","ft_coronary","ft_capillary"],challenges:!0,investigations:[],exam:["A. Multiple choice","B. Sequencing blood flow"]},full:{id:"full",name:"Full",time:"60\u201390 minutes (can be split over lessons)",desc:"Everything in Core, plus the three investigations and all six exam practice sections, including the 6-mark question.",stops:null,hotspots:null,fieldTasks:["ft_valve","ft_pacemaker","ft_wall","ft_flow","ft_coronary","ft_capillary"],challenges:!0,investigations:["A","B","C"],exam:"all"}},Ai=i=>xr[i&&i.expedition]||xr.core;var _r=class{constructor(e,{distance:t=7,fov:n=40,reducedMotion:s=!1}={}){this.container=e,this.renderer=new pr({antialias:!0,alpha:!1}),this.renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1)),this.renderer.outputColorSpace=kt,this.scene=new hs,this.scene.background=new Ce(461584),this.camera=new $t(n,1,.05,100),this.dist=t,this.rotX=-.35,this.rotY=.5,this.pivot=new Et,this.scene.add(this.pivot),this.scene.add(new vs(16777215,3153952,1.4));let r=new lr(16777215,2.2);r.position.set(3,5,4),this.scene.add(r);let a=new lr(10469631,.8);a.position.set(-4,-2,-3),this.scene.add(a),this.labelLayer=_("div",{class:"viewer-labels","aria-hidden":"true"}),this.labels=[],e.append(this.renderer.domElement,this.labelLayer,_("div",{class:"viewer-hint"},"Drag to rotate \xB7 scroll or +/\u2212 to zoom"),_("div",{class:"viewer-tools"},_("button",{class:"icon-btn","aria-label":"Zoom in",onclick:()=>{this.dist=Math.max(2,this.dist*.85)}},"+"),_("button",{class:"icon-btn","aria-label":"Zoom out",onclick:()=>{this.dist=Math.min(30,this.dist*1.15)}},"\u2212"),_("button",{class:"icon-btn","aria-label":"Reset view",onclick:()=>{this.rotX=-.35,this.rotY=.5,this.dist=t}},"\u27F2")));let o=this.renderer.domElement;o.setAttribute("tabindex","0"),o.setAttribute("aria-label","Rotatable 3D model. Use arrow keys to rotate.");let l=!1,c=0,h=0;o.addEventListener("pointerdown",u=>{var d;l=!0,c=u.clientX,h=u.clientY,(d=o.setPointerCapture)==null||d.call(o,u.pointerId)}),o.addEventListener("pointermove",u=>{l&&(this.rotY+=(u.clientX-c)*.01,this.rotX=Math.max(-1.4,Math.min(1.4,this.rotX+(u.clientY-h)*.01)),c=u.clientX,h=u.clientY)}),o.addEventListener("pointerup",()=>{l=!1}),o.addEventListener("wheel",u=>{u.preventDefault(),this.dist=Math.max(2,Math.min(30,this.dist*(u.deltaY>0?1.08:.92)))},{passive:!1}),o.addEventListener("keydown",u=>{let d={ArrowLeft:[0,-.1],ArrowRight:[0,.1],ArrowUp:[-.1,0],ArrowDown:[.1,0]}[u.key];d&&(u.preventDefault(),this.rotX=Math.max(-1.4,Math.min(1.4,this.rotX+d[0])),this.rotY+=d[1])}),this.onFrame=null,this.last=performance.now(),this.t=0,this.running=!0,this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.resize();let f=()=>{this.running&&(this.raf=requestAnimationFrame(f),this.render())};f()}resize(){let e=Math.max(10,this.container.clientWidth),t=Math.max(10,this.container.clientHeight);this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}addLabel(e,t,n=new I){let s=_("div",{class:"vlabel"},e);this.labelLayer.append(s);let r={el:s,obj:t,offset:n,visible:!0};return this.labels.push(r),r}clearLabels(){this.labels.forEach(e=>e.el.remove()),this.labels=[]}render(){let e=performance.now(),t=Math.min(.05,(e-this.last)/1e3);this.last=e,this.t+=t;let n=this.t;this.onFrame&&this.onFrame(t,n),this.camera.position.set(Math.sin(this.rotY)*Math.cos(this.rotX)*this.dist,-Math.sin(this.rotX)*this.dist,Math.cos(this.rotY)*Math.cos(this.rotX)*this.dist),this.camera.lookAt(0,0,0),this.renderer.render(this.scene,this.camera);let s=this.container.clientWidth,r=this.container.clientHeight,a=new I;this.labels.forEach(o=>{if(!o.visible||o.obj&&!o.obj.visible&&o.obj.parent){o.el.style.display="none";return}o.obj?o.obj.getWorldPosition(a):a.set(0,0,0),a.add(o.offset).project(this.camera),o.el.style.display=a.z>1?"none":"",o.el.style.left=(a.x*.5+.5)*s+"px",o.el.style.top=(-a.y*.5+.5)*r+"px"})}dispose(){this.running=!1,cancelAnimationFrame(this.raf),this.ro.disconnect(),this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&[].concat(e.material).forEach(t=>{t.map&&t.map.dispose(),t.dispose()})}),this.renderer.dispose();try{this.renderer.forceContextLoss()}catch{}this.renderer.domElement.remove()}};var de=(i,e,t)=>new I(i,e,t),Ri={vein:[de(-.6,-6.6,.3),de(-1.6,-6.2,.3),de(-1.95,-5,.3)],vc:[de(-1.95,-5,.3),de(-1.9,-2.5,.1),de(-1.55,.9,0)],ra:[de(-1.55,.9,0),de(-1.35,1.9,0),de(-1.2,1,0)],rv:[de(-1.2,1,0),de(-1.25,-.7,.05),de(-.85,.5,.15),de(-.5,1.3,.35)],pa:[de(-.5,1.3,.35),de(-.35,2.6,.45),de(-.9,3.35,0),de(-2.3,3.1,-.4)],lung:[de(-2.3,3.1,-.4),de(-3.2,3.35,-.5),de(-3.45,2.3,-.5),de(-2.6,1.95,-.6)],pv:[de(-2.6,1.95,-.6),de(-.5,2.3,-1),de(.9,2.2,-.75)],la:[de(.9,2.2,-.75),de(1.1,2,-.2),de(1,1.3,0)],lv:[de(1,1.3,0),de(.9,-.9,0),de(.5,.8,.1),de(.3,1.5,.15)],aorta:[de(.3,1.5,.15),de(.2,2.8,.2),de(.7,3.65,-.2),de(1.5,3.25,-.6),de(1.75,1.5,-.85),de(1.65,-3,-.6),de(1.2,-5.4,-.2)],syscap:[de(1.2,-5.4,-.2),de(.9,-6.4,.2),de(.2,-6.9,.4),de(-.6,-6.6,.3)]},yp=[de(.28,1.65,.4),de(.75,1.45,1.05),de(1.05,.3,1.25),de(.85,-.9,1.15)],gp=["vein","vc","ra","rv","pa","lung","pv","la","lv","aorta","syscap"],y_={vein:0,vc:0,ra:0,rv:0,pa:0,lung:[0,1],pv:1,la:1,lv:1,aorta:1,syscap:[1,0]},x_=new Ce(14698568),__=new Ce(5995488),b_=10239038,w_=13133930,vp=12077648,br=8008520;function wr(i,e=28){let t=[];for(let n=0;n<=e;n++){let[s,r]=i(n/e);t.push(new se(Math.max(1e-4,s),r))}return t}function ud({outer:i,inner:e,cut:t,colour:n=b_,name:s}){let r=new Et;r.name=s;let a=t?Math.PI/2:0,o=t?Math.PI:Math.PI*2,l=new ft({color:n,roughness:.75,side:Nt}),c=new ft({color:7217704,roughness:.85,side:Nt});if(r.add(new Oe(new rr(i,40,a,o),l)),r.add(new Oe(new rr(e,40,a,o),c)),t){let h=new _i;i.forEach((g,v)=>v?h.lineTo(g.x,g.y):h.moveTo(g.x,g.y)),[...e].reverse().forEach(g=>h.lineTo(g.x,g.y)),h.closePath();let f=new ft({color:w_,roughness:.9,side:Nt,polygonOffset:!0,polygonOffsetFactor:-1}),u=new Oe(new ar(h,12),f),d=new Oe(new ar(h,12),f);d.scale.x=-1,r.add(u,d)}return r}function Tn(i,e,t,n=48){let s=new Kt(i,!1,"centripetal");return new Oe(new bi(s,n,e,14),new ft({color:t,roughness:.7}))}function M_(i){let e=new Et,t={},n=(d,g)=>{let v=new yt;return v.position.copy(g),e.add(v),t[d]=v,v},s=ud({name:"lv",cut:i,outer:wr(d=>[1.15*Math.pow(Math.sin(d*Math.PI/2),.62),d*3]),inner:wr(d=>[.66*Math.pow(Math.sin(d*Math.PI/2),.62),.48+d*2.52])});s.position.set(.85,-1.6,0),s.rotation.z=.12,e.add(s);let r=ud({name:"rv",cut:i,outer:wr(d=>[.98*Math.pow(Math.sin(d*Math.PI/2),.55),.25+d*2.45]),inner:wr(d=>[.83*Math.pow(Math.sin(d*Math.PI/2),.55),.4+d*2.3])});r.position.set(-1.15,-1.6,0),r.rotation.z=-.1,e.add(r);let a=(d,g)=>ud({name:d,cut:i,outer:wr(v=>[g*Math.sin(v*Math.PI),-g*.85*Math.cos(v*Math.PI)]),inner:wr(v=>[(g-.09)*Math.sin(v*Math.PI),-(g-.09)*.85*Math.cos(v*Math.PI)])}),o=a("ra",.82);o.position.set(-1.35,1.9,0),e.add(o);let l=a("la",.72);l.position.set(1.1,2.05,-.25),e.add(l);let c=(d,g,v)=>{let m=new Oe(new ti(g,.05,8,32),new ft({color:15390920,roughness:.6}));return m.position.copy(d),m.lookAt(d.clone().add(v)),e.add(m),m};c(de(-1.22,1.05,0),.42,de(0,1,0)),c(de(.98,1.3,-.05),.4,de(0,1,0)),c(de(-.5,1.35,.35),.3,de(.2,1,.2)),c(de(.3,1.5,.15),.32,de(0,1,0)),e.add(Tn([de(-1.45,4.6,0),de(-1.42,3.4,0),de(-1.38,2.5,0)],.3,br)),e.add(Tn(Ri.vc,.33,br)),e.add(Tn(Ri.vein,.2,br)),e.add(Tn(Ri.pa.slice(0,3).concat([de(-1.7,3.3,-.2)]),.34,br)),e.add(Tn([de(-.4,2.9,.35),de(.6,3.15,-.1),de(2.3,3.1,-.4)],.28,br)),e.add(Tn(Ri.pv,.2,br*0+10107462)),e.add(Tn([de(2.6,1.95,-.6),de(1.6,2.15,-.8),de(1.15,2.1,-.6)],.2,10107462)),e.add(Tn(Ri.aorta,.38,vp,80)),[[.45,3.5,0],[.8,3.62,-.25],[1.15,3.5,-.45]].forEach(([d,g,v],m)=>e.add(Tn([de(d,g,v),de(d-.05,g+.6,v),de(d-.1+m*.1,g+1.2,v)],.11,vp,10))),e.add(Tn(yp,.075,13652058,30)),e.add(Tn([de(.3,1.62,.1),de(-.4,1.45,.9),de(-1.2,.6,1)],.06,13652058,20));let h=new ft({color:15316925,roughness:.9,transparent:!0,opacity:.32,depthWrite:!1});[[-3.4,2.7],[3.4,2.7]].forEach(([d,g])=>{let v=new Oe(new bn(1,28,20),h);v.scale.set(.95,1.5,.7),v.position.set(d,g,-.9),v.renderOrder=2,e.add(v)}),e.add(Tn(Ri.lung,.07,12603486,30));let f=new Oe(new ei(3.2,1.1,1.2),new ft({color:13935254,roughness:.9,transparent:!0,opacity:.45,depthWrite:!1}));f.position.set(.3,-6.55,.1),f.renderOrder=2,e.add(f),e.add(Tn(Ri.syscap,.07,12603486,30)),[.55,.85].forEach(d=>{let g=new Kt(Ri.vein),v=g.getPoint(d);c(v,.2,g.getTangent(d))});let u=new Oe(new bn(.12,14,10),new ft({color:16760944,emissive:16748592,emissiveIntensity:.6}));return u.position.set(-1.75,2.35,0),e.add(u),n("Right atrium",de(-1.6,2.4,.4)),n("Left atrium",de(1.45,2.5,-.1)),n("Right ventricle",de(-1.55,-.4,.4)),n("Left ventricle",de(1.35,-.6,.5)),n("Septum",de(-.15,-.6,.1)),n("Aorta",de(.9,3.75,-.2)),n("Pulmonary artery",de(-.45,2.7,.5)),n("Pulmonary vein",de(-.3,2.25,-1)),n("Vena cava",de(-1.95,-2.2,.15)),n("Coronary artery",de(1.05,.3,1.3)),n("Lungs",de(-3.3,4.2,-.5)),n("Body tissues (capillaries)",de(.3,-7.2,.4)),n("Leg vein with valves",de(-1.9,-6,.4)),n("Natural pacemaker",u.position.clone().add(de(-.55,.15,0))),{root:e,anchors:t,pacemaker:u}}function S_(){let i=[],e=[];gp.forEach(h=>{Ri[h].forEach((f,u)=>{u===0&&i.length||(i.push(f),e.push(h))})}),i[i.length-1].distanceTo(i[0])<.001&&(i.pop(),e.pop());let t=new Kt(i,!0,"centripetal"),n=t.getLength(),s=600,r=[],a=[];for(let h=0;h<s;h++)r.push(h/s);let o=i.map(h=>{let f=0,u=1e9;for(let d=0;d<s;d++){let g=t.getPoint(r[d]).distanceTo(h);g<u&&(u=g,f=r[d])}return f}),l=h=>{let f=e[0],u=-1;for(let d=0;d<i.length;d++)o[d]<=h&&o[d]>=u&&(u=o[d],f=e[d]);return f},c={};return gp.forEach(h=>{let f=e.map((d,g)=>d===h?g:-1).filter(d=>d>=0),u=f[f.length-1];c[h]=[o[f[0]],u+1<i.length?o[u+1]:1]}),{curve:t,L:n,regionOfT:l,regionRange:c}}function fd(i){if(i.anatomyOpen)return;i.anatomyOpen=!0,i.suspended=!0,i.nav.exitLock();let e={cut:!0,labels:!0,arrows:!0,view:"heart"},t=_("div",{class:"viewer anat-viewer"}),n=_("p",{class:"anat-where","aria-live":"polite"}),s=(G,W,ae)=>{let Ee=_("button",{class:"btn small","aria-pressed":String(!!e[W]),title:ae,onclick:()=>{e[W]=!e[W],Ee.setAttribute("aria-pressed",String(!!e[W])),S()}},G);return Ee},r=(G,W)=>_("button",{class:"btn small",onclick:()=>{e.view=W,y()}},G),a=_("div",{class:"anat-tools"},s("Cutaway","cut","Show the inside of the heart: cut through the front of the chambers"),s("Labels","labels","Show or hide labels"),s("Flow arrows","arrows","Show the direction of blood flow"),r("Heart","heart"),r("Whole circulation","all"),_("button",{class:"btn primary small",onclick:()=>c.close()},"\u25C0 Return to immersive view")),o=_("p",{class:"small muted anat-legend"},_("strong",{},"Schematic model \u2013 not to scale. "),"Arrow colours are a code: ",_("span",{class:"sw",style:{background:"#e04848"}})," oxygenated, ",_("span",{class:"sw",style:{background:"#5b7be0"}})," deoxygenated. Real blood is always red (dark red when deoxygenated). Viewed from the front, so the heart\u2019s right side is on your left."),l=_("div",{class:"anat-layout"},a,t,n,o),c=hn({title:"Anatomical view: where am I?",content:l,wide:!0,className:"anat-modal",onClose:()=>{var G,W;V(),i.anatomyOpen=!1,i.suspended=!1,(W=(G=i.renderer.domElement).focus)==null||W.call(G)}}),h;try{h=new _r(t,{distance:9.5,fov:42})}catch{t.append(_("p",{style:{padding:"12px"}},"The 3D anatomical model could not be displayed on this device."));return}h.rotX=-.12,h.rotY=.35;let f=new Et;h.pivot.add(f);let u=null,d=S_(),g=70,v=new fs(.09,.28,10);v.rotateX(Math.PI/2);let m=new yi(v,new In({color:16777215}),g);m.instanceColor=new Qn(new Float32Array(g*3),3),f.add(m);let p=new Et,x=new Oe(new bn(.17,18,12),new In({color:7336928})),M=new Oe(new ti(.32,.035,8,40),new In({color:7336928}));p.add(x,M),f.add(p);let b=h.addLabel("You are here",p,de(0,.45,0));b.el.classList.add("hl");let E=[];function S(){u&&(f.remove(u.root),u.root.traverse(G=>{var W,ae,Ee;(W=G.geometry)==null||W.dispose(),(Ee=(ae=G.material)==null?void 0:ae.dispose)==null||Ee.call(ae)})),E.forEach(G=>G.el.remove()),h.labels=h.labels.filter(G=>!E.includes(G)),E=[],u=M_(e.cut),f.add(u.root),e.labels&&Object.entries(u.anchors).forEach(([G,W])=>E.push(h.addLabel(G,W))),e.labels&&e.cut&&E.push(h.addLabel("Thick muscular wall",u.anchors["Left ventricle"],de(.15,-.9,-.3))),m.visible=e.arrows}function y(){e.view==="heart"?(f.position.set(0,-.9,0),h.dist=8.5):(f.position.set(0,1.4,0),h.dist=15)}S(),y();let w=h.render.bind(h);h.render=()=>{w();let G=[],W=[b,...h.labels.filter(ae=>ae!==b)];for(let ae of W){if(ae.el.style.display==="none")continue;let Ee=parseFloat(ae.el.style.left),Z=parseFloat(ae.el.style.top),re=ae.w||(ae.w=ae.el.offsetWidth||90),ue=22,_e={x0:Ee-re/2-3,x1:Ee+re/2+3,y0:Z-ue/2,y1:Z+ue/2};if(G.some(ce=>_e.x0<ce.x1&&_e.x1>ce.x0&&_e.y0<ce.y1&&_e.y1>ce.y0)){ae.el.style.display="none";continue}G.push(_e)}};let R=(()=>{let G=i.nav.track,W=i.world,ae=W.regionName(G),Ee,Z;if(G.tube==="cor"){let re=Math.max(0,Math.min(1,(G.corS||0)/W.cor.length));Ee=new Kt(yp).getPoint(re),Z=re>.75?"in a capillary in the heart muscle":"in a coronary artery on the surface of the heart"}else{let re={};W.main.cps.forEach((Ye,je)=>{let ne=re[Ye.region]||(re[Ye.region]=[je,je+1]);ne[1]=je+1});let ue=(G.mainK||0)/W.main.sps,[_e,ce]=re[ae]||[0,1],ke=Math.max(0,Math.min(1,(ue-_e)/(ce-_e))),[Je,He]=d.regionRange[ae]||[0,1];Ee=d.curve.getPoint(Je+(He-Je)*ke),Z=E_[ae]||ae}return{p:Ee,label:Z,reg:ae}})();p.position.copy(R.p),n.textContent=`You are ${R.label}. Drag to rotate, scroll to zoom. Use \u201CCutaway\u201D to see inside the chambers.`,["lung","syscap","vein","pa","aorta","pv"].includes(R.reg)&&(e.view="all",y());let N=new at,k=new Ut,H=new I(1,1,1),L=new I,F=new I,z=new Ce,B=de(0,0,1),$=i.settings.get("reducedMotion");h.onFrame=(G,W)=>{let ae=1+.15*Math.sin(W*4);if(M.scale.setScalar($?1:ae),M.quaternion.copy(h.camera.quaternion),u&&(u.pacemaker.material.emissiveIntensity=W%1<.15?1.4:.3),!m.visible)return;let Ee=$?0:W*.04%(1/g);for(let Z=0;Z<g;Z++){let re=(Z/g+Ee)%1;d.curve.getPoint(re,L),d.curve.getTangent(re,F),k.setFromUnitVectors(B,F),N.compose(L,k,H),m.setMatrixAt(Z,N);let ue=d.regionOfT(re),_e=y_[ue],ce=Array.isArray(_e)?null:_e;if(ce===null){let[ke,Je]=d.regionRange[ue],He=(re-ke)/Math.max(1e-6,Je-ke);ce=_e[0]+(_e[1]-_e[0])*He}z.copy(__).lerp(x_,ce),m.setColorAt(Z,z)}m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0};function V(){h.dispose()}}var E_={vein:"in a vein in the leg, returning blood towards the heart",vc:"in the vena cava, entering the right atrium",ra:"in the right atrium",rv:"in the right ventricle",pa:"in the pulmonary artery, travelling to the lungs",lung:"in a capillary in the lungs",pv:"in the pulmonary vein, returning to the heart",la:"in the left atrium",lv:"in the left ventricle",aorta:"in the aorta",syscap:"in a capillary in a body tissue (muscle)"};var ut=(i,e,t="AO1")=>({type:"mcq",prompt:i,options:e,ao:t}),Fa=(i,e,t="AO1")=>({type:"short",prompt:i,points:e,ao:t}),K=(i,e,t)=>({t:i,ok:!!e,fb:t}),Ot=[{id:"h_vein_valve",stop:"vein",tube:"main",cp:1.85,ang:15,rad:.3,title:"Valve in a vein",text:"Many veins \u2013 especially in the arms and legs \u2013 contain valves. Each valve has two pocket-shaped flaps. When blood starts to slip backwards, the pockets fill and the flaps press together, closing the vein. Watch the next valve too: veins have a series of them.",sf:"Blood in veins is at low pressure, so valves are needed to prevent backflow and keep blood moving towards the heart.",vocab:["valve","vein","backflow"],misconception:"Valves do not pump blood. Muscles (the heart, or skeletal muscles squeezing veins) move blood; valves only stop it going the wrong way.",q:ut("Why do veins need valves but most arteries do not?",[K("Blood in veins is at low pressure and could flow backwards",!0,"Correct. Pressure in veins is low, so without valves blood could pool or flow backwards."),K("Veins carry deoxygenated blood",!1,"Oxygen content is not the reason \u2013 the pulmonary vein carries oxygenated blood. Think about pressure."),K("Valves pump blood up the leg",!1,"Valves do not pump. They only prevent backflow."),K("Veins have thicker walls than arteries",!1,"Veins have thinner walls than arteries. Think about blood pressure.")])},{id:"h_vein_wall",stop:"vein",tube:"main",cp:1.45,ang:300,rad:.8,title:"Vein wall and wide lumen",text:"Compare this with an artery later: the wall here is relatively thin, with little muscle or elastic tissue, and the space inside (lumen) is wide.",sf:"Blood returns at low pressure, so a thick wall is not needed. A wide lumen lets blood flow back easily with little resistance.",vocab:["vein","lumen"],misconception:"A vein is defined as a vessel carrying blood TOWARDS the heart \u2013 not as a vessel carrying deoxygenated blood.",q:ut("Which definition of a vein is correct?",[K("A vessel that carries blood towards the heart",!0,"Yes \u2013 direction relative to the heart defines arteries and veins."),K("A vessel that carries deoxygenated blood",!1,"The pulmonary vein carries oxygenated blood, so this cannot be the definition."),K("A vessel with a pulse",!1,"Arteries have a pulse, because of the pressure surges from the heart."),K("A vessel that carries blood away from the heart",!1,"That describes an artery.")])},{id:"h_muscle_pump",stop:"vein",tube:"main",cp:2.55,ang:120,rad:.55,title:"Squeezed by muscles",ext:!0,text:"Leg veins run between skeletal muscles. Every few seconds the muscles contract and squeeze the vein: blood is pushed towards the heart and the valves ahead open. As the muscles relax, blood begins to fall back, so the valves close.",sf:"Valves make sure that squeezing can only move blood one way \u2013 towards the heart. This helps blood return from the legs, against gravity, even though its pressure is low.",vocab:["valve","vein","backflow"],misconception:"The valves themselves do not push blood. They only stop it flowing backwards.",q:ut("Watch the valve. When is it closed?",[K("When blood starts to flow backwards, away from the heart",!0,"Correct. Backflow fills the pockets and pushes the flaps together."),K("When blood is pushed towards the heart",!1,"Blood moving towards the heart pushes the flaps open, against the wall."),K("All the time \u2013 blood passes through tiny holes in it",!1,"Look again: the flaps open wide to let blood through."),K("Only when the heart contracts",!1,"These valves respond to blood movement in the vein, not directly to the heartbeat.")],"AO2")},{id:"h_rbc",stop:"vc",tube:"main",cp:5.3,ang:230,rad:.5,title:"Red blood cell (specimen)",text:"A biconcave disc \u2013 thin in the centre, thicker at the rim. It contains the red pigment haemoglobin and has no nucleus. (This specimen is enlarged; real red blood cells are about 7\u20138 \xB5m across.)",sf:"The biconcave shape gives a large surface area for oxygen to diffuse in and out. No nucleus means more room for haemoglobin to carry oxygen.",vocab:["red blood cell","haemoglobin","biconcave","oxyhaemoglobin"],misconception:"Deoxygenated blood is not blue. It is dark red. Diagrams use blue only as a colour code.",q:Fa("Give two ways a red blood cell is adapted to carry oxygen. (2 marks)",["Biconcave shape gives a large surface area (for diffusion of oxygen)","No nucleus, so more room for haemoglobin","Contains haemoglobin, which binds to oxygen","Small and flexible so it can squeeze through capillaries"])},{id:"h_plasma",stop:"vc",tube:"main",cp:5.6,ang:120,rad:.45,title:"Plasma",text:"The pale yellow liquid part of blood (about 55% of blood volume). The cells you see are suspended in it. Here it looks red because it is packed with red blood cells.",sf:"Plasma transports dissolved substances: carbon dioxide from organs to the lungs, soluble products of digestion (such as glucose) from the small intestine, urea from the liver to the kidneys, hormones and proteins.",vocab:["plasma","urea","hormone"],misconception:"Most carbon dioxide is carried in the plasma, not by haemoglobin \u2013 haemoglobin mainly carries oxygen. (Exactly how CO\u2082 is carried in plasma is beyond GCSE.)",q:ut("Blood is described as a tissue. Why?",[K("It is made of different cells and fluid working together to perform a function",!0,"Good. A tissue is a group of cells with a similar structure and function \u2013 blood is an unusual, liquid tissue."),K("It is found inside organs",!1,"Being inside organs does not make something a tissue."),K("It is only made of red blood cells",!1,"Blood also contains plasma, white blood cells and platelets."),K("It contains oxygen",!1,"Containing oxygen does not define a tissue.")])},{id:"h_vena_cava",stop:"vc",tube:"main",cp:4.9,ang:0,rad:.4,title:"Vena cava",text:"The largest vein in the body. It collects deoxygenated blood from the body and empties it into the right atrium. (There are two: one from the lower body, which you are in now, and one from the head and arms.) Unlike the leg vein you have just left, it does not have pocket valves along its length.",sf:"It is a vein because it carries blood towards the heart. Its wide lumen carries a large volume of blood back to the heart at low pressure, with little resistance.",vocab:["vena cava","deoxygenated","right atrium"],q:ut("Which chamber does the vena cava empty into?",[K("Right atrium",!0,"Correct \u2013 deoxygenated blood from the body enters the right atrium."),K("Left atrium",!1,"The left atrium receives oxygenated blood from the pulmonary vein."),K("Right ventricle",!1,"Blood reaches the right ventricle after passing through the right atrium."),K("Left ventricle",!1,"The left ventricle pumps blood out into the aorta.")])},{id:"h_ra",stop:"ra",tube:"main",cp:8.4,ang:300,rad:.75,title:"Right atrium",text:"An upper chamber with a relatively thin muscular wall. It receives deoxygenated blood from the vena cava and contracts to push it into the right ventricle.",sf:"Atria only pump blood a short distance into the ventricles below, so they need less muscle than the ventricles.",vocab:["atrium","deoxygenated"],misconception:"In diagrams the heart is drawn as if you are facing the person, so the RIGHT side of the heart appears on the LEFT of the page.",q:ut("Why are the walls of the atria thinner than the walls of the ventricles?",[K("Atria only pump blood a short distance, into the ventricles",!0,"Correct \u2013 less force is needed."),K("Atria do not contain muscle",!1,"Atria are muscular \u2013 they contract \u2013 but have less muscle."),K("Atria carry oxygenated blood",!1,"The right atrium carries deoxygenated blood. Wall thickness relates to pumping distance and pressure."),K("Atria contain valves",!1,"Valve position is not the reason for wall thickness.")],"AO2")},{id:"h_pacemaker",stop:"ra",tube:"main",cp:7.6,ang:25,rad:.72,title:"The natural pacemaker",text:"A group of cells in the wall of the right atrium controls the natural resting heart rate. (The glow is illustrative \u2013 it represents the electrical impulse, not real light.)",sf:"These cells send out regular impulses that make the heart muscle contract. If they do not work properly, an artificial pacemaker \u2013 an electrical device \u2013 can correct irregularities in heart rate.",vocab:["pacemaker","heart rate"],misconception:'"Pacemaker" does not only mean an implanted device \u2013 everyone has a natural pacemaker made of cells.',q:ut("Where are the cells that control the natural resting heart rate?",[K("In the right atrium",!0,"Correct \u2013 this is stated in the AQA specification."),K("In the brain",!1,"The brain can change heart rate, but the pacemaker cells that set the resting rate are in the heart."),K("In the left ventricle",!1,"Not quite \u2013 they are in an atrium."),K("In the aorta",!1,"They are in the heart wall.")])},{id:"h_tricuspid",stop:"ra",tube:"main",cp:9.85,ang:0,rad:.2,title:"Tricuspid valve",ext:!0,text:"The valve between the right atrium and right ventricle has three flaps. Watch it: open while the atrium fills the ventricle, then snapping shut when the ventricle contracts.",sf:'It prevents blood flowing back into the atrium when the ventricle contracts. Its closing makes the first heart sound ("lub").',vocab:["valve","atrioventricular valve","backflow"],misconception:'At GCSE you can simply call it a valve; the name "tricuspid" is extra detail.',q:ut("When does this valve close?",[K("When the right ventricle contracts",!0,"Correct \u2013 pressure in the ventricle rises and pushes the flaps shut, preventing backflow."),K("When the right atrium contracts",!1,"When the atrium contracts the valve is open, letting blood into the ventricle."),K("When blood enters the vena cava",!1,"Think about which chamber is squeezing blood towards the valve from below."),K("It never closes",!1,"Watch the flaps \u2013 they close every heartbeat.")],"AO2")},{id:"h_rv",stop:"rv",tube:"main",cp:11.6,ang:90,rad:.8,title:"Right ventricle",text:"This chamber pumps deoxygenated blood to the lungs through the pulmonary artery. Ridges of muscle line the inside wall.",sf:"Its wall is muscular but thinner than the left ventricle because the lungs are close to the heart and lower pressure avoids damaging the delicate lung capillaries.",vocab:["ventricle","pulmonary artery"],q:ut("Where does the right ventricle pump blood to?",[K("The lungs",!0,"Correct \u2013 via the pulmonary artery."),K("The rest of the body",!1,"That is the left ventricle's job."),K("The left ventricle",!1,"The two sides of the heart are separated by the septum."),K("The heart muscle",!1,"Heart muscle is supplied by the coronary arteries.")])},{id:"h_chordae",stop:"rv",tube:"main",cp:10.6,ang:200,rad:.55,title:"Tendinous cords",ext:!0,text:"The thin strings attached to the valve flaps are tendinous cords. They anchor the flaps to small muscles in the ventricle wall.",sf:"They stop the valve flaps turning inside out when the ventricle contracts at high pressure.",vocab:["valve"],misconception:"These cords do not pull the valve open \u2013 the valve opens and closes because of pressure differences either side of it.",q:ut("What makes a heart valve close?",[K("Blood pressure pushing the flaps together",!0,"Correct \u2013 a pressure difference pushes the flaps shut."),K("Nerves telling the valve to close",!1,"Valves are passive flaps; they respond to pressure."),K("The tendinous cords pulling them",!1,"The cords stop the flaps inverting; they do not close the valve."),K("The pacemaker",!1,"The pacemaker controls contraction rate, not valves directly.")],"AO2")},{id:"h_pulm_valve",stop:"rv",tube:"main",cp:13.9,ang:0,rad:.22,title:"Pulmonary valve",ext:!0,text:"Three pocket-shaped (semilunar) flaps at the exit to the pulmonary artery. They open when the ventricle contracts and close as it relaxes.",sf:'Prevents blood flowing back from the pulmonary artery into the right ventricle. Semilunar valves closing make the second heart sound ("dub").',vocab:["valve","semilunar valve"],q:Fa("Explain why the heart needs valves. (2 marks)",["Valves prevent the backflow of blood","so blood flows in one direction through the heart / is pumped efficiently"])},{id:"h_pa",stop:"pa",tube:"main",cp:16,ang:0,rad:.45,title:"Pulmonary artery",text:"Carries blood from the right ventricle to the lungs. It is an artery because it carries blood AWAY from the heart \u2013 even though the blood is deoxygenated.",sf:"Like all arteries it has thick, muscular, elastic walls to withstand the pressure surges from the ventricle.",vocab:["pulmonary artery","artery","deoxygenated"],misconception:"Not all arteries carry oxygenated blood. The pulmonary artery carries deoxygenated blood.",q:ut("Which statement explains why the pulmonary artery is classed as an artery?",[K("It carries blood away from the heart",!0,"Correct \u2013 direction relative to the heart is what matters."),K("It carries oxygenated blood",!1,"It carries deoxygenated blood \u2013 this is a classic trap."),K("It carries blood to the heart",!1,"That would make it a vein."),K("It has valves along its length",!1,"Valves along the length are a feature of veins.")],"AO2")},{id:"h_artery_wall",stop:"pa",tube:"main",cp:15.6,ang:250,rad:.8,title:"Artery wall",text:"Feel the wall bulge with every heartbeat. Arteries have thick walls containing muscle and elastic fibres, and a relatively narrow lumen.",sf:"Thick walls withstand high pressure. Elastic fibres stretch as blood surges in, then recoil, keeping blood flowing smoothly between beats. This surge is the pulse you can feel.",vocab:["artery","elastic fibres","lumen","pulse"],q:Fa("Explain how the structure of an artery is related to its function. (3 marks)",["Thick walls / thick layer of muscle","to withstand / cope with high pressure (from the ventricles)","Elastic fibres stretch and recoil to even out / maintain the flow (pressure) of blood"],"AO2")},{id:"h_double_circ",stop:"pa",tube:"main",cp:17,ang:120,rad:.5,title:"A double circulatory system",text:"Blood passes through the heart twice for every complete circuit of the body: heart \u2192 lungs \u2192 heart (pulmonary circuit), then heart \u2192 body \u2192 heart (systemic circuit). You are now in the pulmonary circuit.",sf:"Blood returning from the lungs is pumped again, at high pressure, so oxygen reaches body tissues quickly. Oxygenated and deoxygenated blood are kept separate.",vocab:["double circulatory system","pulmonary circulation","systemic circulation"],q:ut("Why is a double circulatory system an advantage to humans?",[K("Blood is re-pumped after the lungs, so it reaches the body at high pressure",!0,"Correct \u2013 after the lungs blood pressure is low, so it is pumped again by the left ventricle."),K("Blood passes through the lungs twice",!1,"Blood passes through the HEART twice per circuit, not the lungs."),K("It means the heart only needs two chambers",!1,"The human heart has four chambers."),K("It mixes oxygenated and deoxygenated blood",!1,"It keeps them separate.")],"AO2")},{id:"h_alveolus",stop:"lung",anchor:"alveolus",cp:21.4,los:!1,title:"Alveolus (air sac)",text:"Each rounded air sac is an alveolus. They grow in clusters at the end of the smallest airways \u2013 millions of them make up the lungs. Its wall is one cell thick and covered in capillaries like the one you are in. (Shown enlarged and simplified.)",sf:"Alveoli are adapted for gas exchange: a very large surface area, thin walls for a short diffusion distance, a moist lining, and a rich blood supply that keeps the concentration gradient steep.",vocab:["alveolus","surface area","diffusion","gas exchange"],q:Fa("Describe three ways the alveoli are adapted for efficient gas exchange. (3 marks)",["Large surface area (many alveoli)","Thin walls / one cell thick / short diffusion distance","Good blood supply / many capillaries (maintains concentration gradient)","Moist lining (gases dissolve)"])},{id:"h_lung_cap",stop:"lung",tube:"main",cp:21.6,ang:0,rad:.35,title:"Pulmonary capillary",text:"You are now inside a capillary. Its wall is a single layer of flattened endothelial cells \u2013 just one cell thick \u2013 and the lumen is so narrow that red blood cells pass in single file.",sf:"One-cell-thick walls give a short diffusion distance. Red cells pressed against the wall are very close to the air in the alveoli. Blood flows slowly here, allowing more time for exchange.",vocab:["capillary","diffusion"],misconception:"Gas exchange does not happen through artery or vein walls \u2013 they are too thick. It happens across capillary walls.",q:ut("Which feature of a capillary most helps diffusion?",[K("Walls one cell thick",!0,"Correct \u2013 a short diffusion distance."),K("Thick elastic walls",!1,"That describes arteries \u2013 thick walls would slow diffusion."),K("Valves",!1,"Capillaries do not have valves."),K("A wide lumen",!1,"Capillaries have a very narrow lumen.")])},{id:"h_gas_exchange",stop:"lung",tube:"main",cp:22.2,ang:180,rad:.35,title:"Diffusion of oxygen and carbon dioxide",text:"Pale cyan dots: oxygen moving from the air in the alveolus into the blood. Amber dots: carbon dioxide moving from the blood into the alveolus, to be breathed out. These dots are ILLUSTRATIVE \u2013 real molecules are far too small to see.",sf:"Each gas diffuses from a higher to a lower concentration. Breathing (ventilation) and blood flow keep the concentration gradients steep.",vocab:["diffusion","concentration gradient","gas exchange"],misconception:"Oxygen is not pumped or actively transported into the blood. Diffusion is passive \u2013 no energy from respiration is needed.",q:ut("Why does oxygen move from the alveoli into the blood?",[K("The concentration of oxygen is higher in the alveoli than in the blood",!0,"Correct \u2013 net movement down a concentration gradient."),K("The heart pumps oxygen into the blood",!1,"The heart pumps blood, not oxygen across membranes."),K("Red blood cells actively absorb it using energy",!1,"This is diffusion, a passive process."),K("Carbon dioxide pushes it in",!1,"Each gas moves down its own concentration gradient.")],"AO2")},{id:"h_haemoglobin",stop:"lung",tube:"main",cp:21.15,ang:270,rad:.35,title:"Haemoglobin picks up oxygen",text:"Watch the cells change from dark red to bright red as they move through this capillary. Haemoglobin binds oxygen to form oxyhaemoglobin.",sf:"In the tissues, where oxygen concentration is low, oxyhaemoglobin releases its oxygen.",vocab:["haemoglobin","oxyhaemoglobin","oxygenated"],misconception:"Blood never turns blue. Oxygenated blood is bright red; deoxygenated blood is dark red.",q:ut("What happens to haemoglobin in the lungs?",[K("It combines with oxygen to form oxyhaemoglobin",!0,"Correct."),K("It releases oxygen",!1,"That happens in respiring tissues."),K("It combines with glucose",!1,"Glucose is carried dissolved in plasma."),K("It is made into new red blood cells",!1,"Red blood cells are made in bone marrow.")])},{id:"h_pv",stop:"pv",tube:"main",cp:27.8,ang:0,rad:.45,title:"Pulmonary vein",text:"Carries oxygenated blood from the lungs back to the left atrium. It is a vein because it carries blood TOWARDS the heart.",sf:"Like other veins it has a relatively thin wall and wide lumen; the blood is at low pressure after passing through the lung capillaries.",vocab:["pulmonary vein","vein","oxygenated"],misconception:"The pulmonary veins carry oxygenated blood \u2013 proof that veins are defined by the direction of blood flow (towards the heart), not by how much oxygen the blood carries.",q:ut('A student says: "Veins carry deoxygenated blood." Which vessel shows this is wrong?',[K("Pulmonary vein",!0,"Correct \u2013 it carries oxygenated blood to the heart."),K("Vena cava",!1,"The vena cava does carry deoxygenated blood."),K("Pulmonary artery",!1,"This is an artery \u2013 it shows that arteries can carry deoxygenated blood."),K("Aorta",!1,"The aorta is an artery carrying oxygenated blood.")],"AO2")},{id:"h_oxy_blood",stop:"pv",tube:"main",cp:27.4,ang:220,rad:.55,title:"Oxygenated blood",text:"The red blood cells here are brighter red because their haemoglobin is carrying oxygen as oxyhaemoglobin.",sf:"Blood leaving the lungs has a high concentration of oxygen and a lower concentration of carbon dioxide.",vocab:["oxygenated","oxyhaemoglobin"],misconception:"On the minimap, blue is used to show deoxygenated blood. This is only a colour code \u2013 real blood is always red.",q:ut("Compared with blood in the pulmonary artery, blood in the pulmonary vein has\u2026",[K("more oxygen and less carbon dioxide",!0,"Correct \u2013 gas exchange has happened in the lungs."),K("less oxygen and more carbon dioxide",!1,"That is the reverse."),K("more oxygen and more carbon dioxide",!1,"Carbon dioxide diffused out into the alveoli."),K("the same amount of both gases",!1,"Gas exchange in the lungs changes both.")],"AO2")},{id:"h_la",stop:"la",tube:"main",cp:31.3,ang:60,rad:.75,title:"Left atrium",text:"Receives oxygenated blood from the pulmonary vein and contracts to push it into the left ventricle.",sf:"Like the right atrium, it has a relatively thin muscular wall because it only pumps blood a short distance.",vocab:["atrium","oxygenated"],q:ut("Which blood vessel brings blood into the left atrium?",[K("Pulmonary vein",!0,"Correct."),K("Vena cava",!1,"The vena cava enters the right atrium."),K("Aorta",!1,"The aorta leaves the left ventricle."),K("Pulmonary artery",!1,"The pulmonary artery leaves the right ventricle.")])},{id:"h_bicuspid",stop:"la",tube:"main",cp:32.85,ang:0,rad:.2,title:"Bicuspid (mitral) valve",ext:!0,text:"The valve between the left atrium and left ventricle has two flaps. Like the tricuspid valve, it is held by tendinous cords.",sf:"Prevents backflow into the left atrium when the powerful left ventricle contracts.",vocab:["valve","atrioventricular valve"],q:ut("A faulty valve does not close fully. Suggest the effect.",[K("Some blood leaks backwards, so the heart pumps less efficiently",!0,"Correct \u2013 leaky valves reduce the volume of blood pumped forward. Faulty valves can be replaced with biological or mechanical valves."),K("The heart stops beating",!1,"The heart keeps beating, but less efficiently."),K("Blood becomes deoxygenated",!1,"Oxygenation happens in the lungs."),K("There is no effect",!1,"Backflow reduces how much blood is pumped forward.")],"AO2")},{id:"h_lv",stop:"lv",tube:"main",cp:34.6,ang:90,rad:.8,title:"Left ventricle",text:"The most muscular chamber. It pumps oxygenated blood into the aorta and around the whole body.",sf:"It has the thickest muscular wall. Its contractions produce a higher pressure than the right ventricle, which is needed to overcome the resistance of the systemic circulation and push blood all around the body.",vocab:["ventricle","aorta"],q:ut("Which chamber of the heart has the thickest muscular wall?",[K("Left ventricle",!0,"Correct."),K("Right ventricle",!1,"The right ventricle only pumps to the lungs."),K("Left atrium",!1,"Atria have thin walls."),K("Right atrium",!1,"Atria have thin walls.")])},{id:"h_lv_wall",stop:"lv",tube:"main",cp:35.6,ang:180,rad:.75,title:"Measuring wall thickness",text:"You cannot see wall thickness from inside a chamber. Open Investigation A to compare the walls of the two ventricles in cross-section.",sf:"Thicker wall = more muscle = more force when it contracts = higher blood pressure.",vocab:["ventricle"],action:{label:"Open Investigation A",investigation:"A"},q:ut("Thicker heart muscle can contract with\u2026",[K("more force, producing higher pressure",!0,"Correct."),K("less force, producing lower pressure",!1,"More muscle produces more force."),K("more oxygen",!1,"Wall thickness relates to force and pressure."),K("a slower heart rate",!1,"Heart rate is set by the pacemaker.")])},{id:"h_septum",stop:"lv",tube:"main",cp:35,ang:270,rad:.8,title:"Septum",ext:!0,text:"The muscular wall between the left and right sides of the heart. On the other side of this wall is the right ventricle.",sf:"It keeps oxygenated and deoxygenated blood apart, so blood pumped to the body has as much oxygen as possible.",vocab:["septum"],q:ut("A baby is born with a hole in the septum. Suggest why the baby may be short of energy.",[K("Oxygenated and deoxygenated blood mix, so less oxygen reaches cells for respiration",!0,"Correct \u2013 less aerobic respiration releases less energy."),K("The baby's blood cannot clot",!1,"Clotting depends on platelets."),K("No blood reaches the lungs",!1,"Blood still reaches the lungs."),K("The valves cannot open",!1,"The septum and valves are different structures.")],"AO3")},{id:"h_aortic_valve",stop:"lv",tube:"main",cp:36.9,ang:0,rad:.22,title:"Aortic valve",ext:!0,text:"Three semilunar flaps at the entrance to the aorta. Watch them burst open as the left ventricle contracts.",sf:"Prevents backflow from the aorta into the left ventricle when the ventricle relaxes.",vocab:["valve","semilunar valve"],q:ut("While the left ventricle contracts, the aortic valve is ___ and the bicuspid valve is ___.",[K("open; closed",!0,"Correct \u2013 blood is forced into the aorta and prevented from going back into the atrium."),K("closed; open",!1,"Reverse it: the exit valve opens, the entry valve closes."),K("open; open",!1,"Then blood would flow back into the atrium."),K("closed; closed",!1,"Then blood could not leave the ventricle.")],"AO2")},{id:"h_aorta",stop:"aorta",tube:"main",cp:39.2,ang:20,rad:.4,title:"Aorta",text:"The largest artery. It carries oxygenated blood from the left ventricle to the rest of the body. It arches over the heart before running down through the body.",sf:"It has very thick, elastic walls to withstand the highest blood pressure in the circulation.",vocab:["aorta","artery","oxygenated"],q:ut("Put these in order of blood pressure, highest first:",[K("aorta \u2192 capillaries \u2192 vena cava",!0,"Correct \u2013 pressure falls as blood moves further from the left ventricle."),K("vena cava \u2192 capillaries \u2192 aorta",!1,"That is lowest first."),K("capillaries \u2192 aorta \u2192 vena cava",!1,"Capillary pressure is lower than in the aorta."),K("aorta \u2192 vena cava \u2192 capillaries",!1,"The vena cava has the lowest pressure.")],"AO2")},{id:"h_elastic",stop:"aorta",tube:"main",cp:38.9,ang:190,rad:.8,title:"Elastic recoil",text:"Each beat stretches the aorta wall outwards; between beats it springs back. You can see and hear the surge.",sf:"The recoil pushes blood onwards between heartbeats, smoothing the flow and maintaining pressure.",vocab:["elastic fibres","pulse"],q:ut("Why does an artery have a pulse but a vein does not?",[K("Pressure surges from each heartbeat stretch artery walls; by the time blood reaches veins the pressure is low and steady",!0,"Correct."),K("Veins have valves",!1,"Valves stop backflow; they do not stop a pulse."),K("Arteries contain oxygenated blood",!1,"The pulmonary artery has a pulse but contains deoxygenated blood."),K("Veins are further from the skin",!1,"Many veins are close to the skin.")],"AO2")},{id:"h_coronary_opening",stop:"aorta",anchor:"ostium",title:"Opening of a coronary artery",text:"Just above the aortic valve, a coronary artery branches off. Coronary arteries supply the heart muscle itself with oxygenated blood.",sf:"The heart is a muscle that respires continuously, so it needs its own constant supply of oxygen and glucose.",vocab:["coronary artery"],misconception:"Only a small fraction of blood leaving the heart enters the coronary arteries. It is a branch of the systemic circulation \u2013 not a stop on every red blood cell's journey.",action:{label:"Visit the coronary artery",stop:"coronary"},q:ut("Why can't heart muscle simply use oxygen from the blood inside its chambers?",[K("The wall is too thick for oxygen to diffuse through quickly enough",!0,"Correct \u2013 diffusion is only fast over short distances, so the muscle needs its own capillaries."),K("Blood in the chambers has no oxygen",!1,"Blood in the left chambers is oxygenated."),K("Heart muscle does not need oxygen",!1,"Heart muscle respires aerobically all the time."),K("The valves block it",!1,"Valves are not the reason.")],"AO3")},{id:"h_wbc",stop:"aorta",tube:"main",cp:39,ang:250,rad:.55,title:"White blood cell (specimen)",text:"Larger than a red blood cell, with a nucleus. White blood cells are part of the immune system. (Enlarged specimen.)",sf:"Some engulf pathogens (phagocytosis); others produce antibodies or antitoxins. Having a nucleus lets them make the proteins they need.",vocab:["white blood cell","pathogen","phagocytosis"],q:ut("How can you tell a white blood cell from a red blood cell in a micrograph?",[K("It has a nucleus",!0,"Correct \u2013 mature red blood cells have no nucleus."),K("It is red",!1,"White blood cells are not red."),K("It is smaller",!1,"Most white blood cells are larger than red blood cells."),K("It is biconcave",!1,"That is the red blood cell shape.")])},{id:"h_platelet",stop:"aorta",tube:"main",cp:39.3,ang:120,rad:.55,title:"Platelets (specimen)",text:"Small fragments of cells, with no nucleus. They help blood to clot at the site of a wound.",sf:"A clot seals the wound, preventing blood loss and stopping pathogens entering.",vocab:["platelet","clot"],misconception:"Platelets are not whole cells \u2013 they are fragments of larger cells.",q:ut("What is the function of platelets?",[K("Help blood to clot",!0,"Correct."),K("Carry oxygen",!1,"That is red blood cells."),K("Make antibodies",!1,"Some white blood cells do that."),K("Carry urea",!1,"Urea is dissolved in plasma.")])},{id:"h_coronary",stop:"coronary",tube:"cor",cp:2.7,ang:0,rad:.45,title:"Coronary artery",text:"This artery runs over the surface of the heart and branches into the heart muscle. Ahead, its lumen is narrowed.",sf:"It delivers oxygen and glucose so that the cardiac muscle cells can respire and keep contracting.",vocab:["coronary artery","cardiac muscle"],misconception:"Coronary circulation is a branch of the systemic circulation. Most red blood cells never pass through it.",q:ut("Coronary circulation is part of\u2026",[K("the systemic circulation \u2013 it branches from the aorta",!0,"Correct."),K("the pulmonary circulation",!1,"Pulmonary circulation goes to the lungs."),K("a third circuit that all blood passes through",!1,"Only some blood enters the coronary arteries."),K("the lymphatic system",!1,"Not part of the GCSE circulatory system.")])},{id:"h_plaque",stop:"coronary",tube:"cor",cp:3.45,ang:0,rad:0,title:"Fatty plaque (coronary heart disease)",text:"In coronary heart disease, layers of fatty material (including cholesterol) build up inside the coronary arteries, narrowing them. Try to fly past it!",sf:"The narrowed lumen reduces blood flow, so heart muscle receives less oxygen. This can cause chest pain or a heart attack.",vocab:["coronary heart disease","plaque","cholesterol"],action:{label:"Open Investigation C",investigation:"C"},q:Fa("Explain how a build-up of fatty material in a coronary artery could cause a heart attack. (3 marks)",["Fatty material narrows the coronary artery / lumen","reducing blood flow to the heart muscle","so less oxygen reaches the heart muscle (for respiration), so muscle cells are damaged / die"],"AO2")},{id:"h_stent",stop:"coronary",tube:"cor",cp:3,ang:270,rad:.45,title:"Stents",text:"A stent is a small mesh tube placed inside a narrowed artery and expanded to hold it open. Try one in Investigation C.",sf:"Keeps the coronary artery open so blood flow \u2013 and oxygen supply \u2013 to the heart muscle is restored quickly.",vocab:["stent"],misconception:"A stent treats the narrowed section, but does not remove the cause. Fatty material can still build up elsewhere.",q:ut("Which is a disadvantage of a stent?",[K("It requires a surgical procedure, with a risk of complications such as blood clots",!0,"Correct \u2013 fitting a stent involves surgery, and there is a risk of clots forming."),K("It must be taken as a tablet every day",!1,"That describes statins."),K("It takes years to have an effect",!1,"Stents work immediately."),K("It increases cholesterol",!1,"Stents do not affect cholesterol.")],"AO3")},{id:"h_statin",stop:"coronary",tube:"cor",cp:2.9,ang:60,rad:.45,title:"Statins",text:"Statins are drugs that reduce blood cholesterol levels. They are widely used to lower the risk of coronary heart disease.",sf:"Less cholesterol in the blood slows down the rate at which fatty material is deposited in the arteries.",vocab:["statin","cholesterol"],misconception:"Statins do not unblock arteries that are already narrowed \u2013 they slow further build-up.",q:ut("How do statins reduce the risk of coronary heart disease?",[K("They lower blood cholesterol, slowing fatty deposits",!0,"Correct."),K("They dissolve existing plaque immediately",!1,"They slow deposition rather than removing plaque."),K("They widen the artery like a stent",!1,"That is how a stent works."),K("They increase heart rate",!1,"Statins do not act on heart rate.")])},{id:"h_heart_muscle",stop:"coronary",tube:"cor",cp:6.7,ang:0,rad:.2,title:"Cardiac muscle cells",text:"Coronary capillaries pass between cardiac muscle cells (simplified here). Their colour dims if oxygen supply falls in Investigation C.",sf:"Cardiac muscle cells contain many mitochondria for aerobic respiration, so they need a continuous supply of oxygen.",vocab:["cardiac muscle","aerobic respiration"],q:ut("What happens to heart muscle cells if their oxygen supply is cut off for a long time?",[K("They can be damaged or die because they cannot respire aerobically",!0,"Correct \u2013 this is a heart attack."),K("They switch to photosynthesis",!1,"Animal cells cannot photosynthesise."),K("Nothing \u2013 they store oxygen",!1,"Cells cannot store enough oxygen."),K("They divide faster",!1,"Lack of oxygen damages cells.")],"AO2")},{id:"h_sys_cap",stop:"syscap",tube:"main",cp:46.5,ang:0,rad:.35,title:"Capillary in a muscle",text:"Arteries branch into narrower arterioles, then into capillaries that pass close to every cell. Then capillaries join up to form veins.",sf:"Capillary walls consist of a single layer of endothelial cells (one cell thick), giving a short diffusion distance between blood and body cells. A narrow lumen squeezes red blood cells close to the wall. Huge numbers give a large surface area.",vocab:["capillary","diffusion","surface area"],q:ut("Why do capillaries not need thick walls?",[K("Blood pressure is lower in capillaries, and thin walls allow diffusion",!0,"Correct."),K("They carry deoxygenated blood",!1,"Capillaries carry both, depending on where they are."),K("They have valves",!1,"Capillaries have no valves."),K("They are near the heart",!1,"Capillaries are everywhere in the body.")],"AO2")},{id:"h_tissue_cells",stop:"syscap",anchor:"fibre",cp:46.5,los:!1,title:"Respiring muscle cells",text:"These striped fibres are muscle cells (simplified and enlarged). They respire constantly, using oxygen and glucose and producing carbon dioxide.",sf:"Respiration keeps oxygen concentration low and carbon dioxide high in the cells, so both gases keep diffusing in the right direction.",vocab:["aerobic respiration","concentration gradient"],q:ut("During exercise, muscle cells respire faster. What happens to the concentration gradient for oxygen between blood and muscle?",[K("It becomes steeper, so oxygen diffuses into the muscle faster",!0,"Correct \u2013 cells use oxygen faster, lowering its concentration."),K("It becomes less steep",!1,"Faster use of oxygen lowers its concentration in the cells."),K("It reverses",!1,"Oxygen still moves into cells."),K("It stays the same",!1,"The rate of use affects the gradient.")],"AO2")},{id:"h_diffusion_tissue",stop:"syscap",tube:"main",cp:47.3,ang:180,rad:.35,title:"Exchange with body cells",text:"Here the direction is reversed compared with the lungs: oxygen (pale cyan dots) and glucose (green dots) leave the blood for the body cells, and carbon dioxide (amber dots) enters the blood. Dots are illustrative \u2013 molecules are far too small to see.",sf:"Red blood cells turn darker red as oxyhaemoglobin releases oxygen where its concentration is low.",vocab:["diffusion","oxyhaemoglobin","deoxygenated"],q:ut("Which substance diffuses from body cells INTO the blood in capillaries?",[K("Carbon dioxide",!0,"Correct \u2013 it is a waste product of respiration."),K("Oxygen",!1,"Oxygen diffuses out of the blood into cells."),K("Glucose",!1,"Glucose diffuses from blood into cells."),K("Haemoglobin",!1,"Haemoglobin stays inside red blood cells.")])},{id:"h_cap_network",stop:"syscap",tube:"main",cp:48.8,ang:90,rad:.35,title:"Back towards the heart",text:"The capillaries join to form small veins, which join into larger veins. Follow the flow and you will return to the vena cava \u2013 completing a full circuit.",sf:"Blood returns to the right side of the heart, ready to be pumped to the lungs again.",vocab:["vein","capillary"],q:ut("After leaving body capillaries, blood next passes through\u2026",[K("veins, then the vena cava, then the right atrium",!0,"Correct \u2013 the loop is complete."),K("arteries, then the aorta",!1,"Arteries carry blood away from the heart."),K("the pulmonary vein",!1,"The pulmonary vein comes from the lungs."),K("the left atrium",!1,"Deoxygenated blood from the body enters the right atrium.")])}],qS=Object.fromEntries(Ot.map(i=>[i.id,i]));var Le=(i,e,t)=>({t:i,ok:!!e,fb:t}),T_=(i,e)=>`<table class="data"><thead><tr>${i.map(t=>`<th scope="col">${t}</th>`).join("")}</tr></thead><tbody>${e.map(t=>`<tr>${t.map(n=>`<td>${n}</td>`).join("")}</tr>`).join("")}</tbody></table>`,Ci={c1:[{id:"q1_1",type:"match",ao:"AO1",marks:4,prompt:"Match each component of blood to its function.",choices:["Carries oxygen","Defends against pathogens","Helps blood to clot","Transports dissolved substances such as glucose, urea and carbon dioxide"],pairs:[{left:"Red blood cells",answer:"Carries oxygen"},{left:"White blood cells",answer:"Defends against pathogens"},{left:"Platelets",answer:"Helps blood to clot"},{left:"Plasma",answer:"Transports dissolved substances such as glucose, urea and carbon dioxide"}]},{id:"q1_2",type:"short",ao:"AO2",marks:2,prompt:"Many veins, such as those in the legs, have valves. Veins also have a wide lumen. Explain how each feature helps veins to carry out their function.",points:["Valves prevent the backflow of blood (because blood in veins is at low pressure)","A wide lumen lets blood flow back to the heart easily / with less resistance at low pressure"]}],c2:[{id:"q2_1",type:"mcq",ao:"AO2",marks:1,prompt:"A patient's heart beats irregularly because their natural pacemaker cells are not working properly. Which treatment is most suitable?",options:[Le("Fitting an artificial pacemaker",!0,"Correct \u2013 an artificial pacemaker is an electrical device that corrects irregularities in heart rate."),Le("Fitting a stent",!1,"Stents hold narrowed arteries open; they do not affect heart rhythm."),Le("Taking statins",!1,"Statins lower cholesterol; they do not control heart rhythm."),Le("Replacing a heart valve",!1,"Valves prevent backflow; they do not control rate.")]},{id:"q2_2",type:"mcq",ao:"AO2",marks:1,prompt:"A student counts 18 pulse beats in 15 seconds. What is their heart rate in beats per minute?",options:[Le("72 beats per minute",!0,"Correct: 18 \xD7 (60 \xF7 15) = 18 \xD7 4 = 72."),Le("18 beats per minute",!1,"That is the count in 15 seconds. Scale up to 60 seconds."),Le("33 beats per minute",!1,"You added 18 and 15. Multiply instead: 60 \xF7 15 = 4."),Le("270 beats per minute",!1,"You multiplied 18 by 15. Multiply by (60 \xF7 15) instead.")]}],c3:[{id:"q3_1",type:"order",ao:"AO1",marks:2,prompt:"Put these structures in the order that blood passes through them, starting with blood returning from the body.",items:["Vena cava","Right atrium","Right ventricle","Pulmonary artery","Lungs"]},{id:"q3_2",type:"mcq",ao:"AO2",marks:1,prompt:"When the right ventricle contracts, which is correct?",options:[Le("The tricuspid valve closes and the pulmonary valve opens",!0,"Correct \u2013 blood is pushed into the pulmonary artery and cannot flow back into the atrium."),Le("The tricuspid valve opens and the pulmonary valve closes",!1,"That would push blood back into the atrium."),Le("Both valves open",!1,"Blood would flow back into the atrium."),Le("Both valves close",!1,"Blood could not leave the ventricle.")]}],c4:[{id:"q4_1",type:"mcq",ao:"AO1",marks:1,prompt:"Which row correctly describes the pulmonary artery?",options:[Le("Carries blood away from the heart; blood is deoxygenated",!0,"Correct."),Le("Carries blood away from the heart; blood is oxygenated",!1,"Blood going to the lungs has not yet picked up oxygen."),Le("Carries blood towards the heart; blood is deoxygenated",!1,"Towards the heart would make it a vein."),Le("Carries blood towards the heart; blood is oxygenated",!1,"That describes the pulmonary vein.")]},{id:"q4_2",type:"short",ao:"AO1",marks:2,prompt:"Describe what is meant by a double circulatory system.",points:["Blood passes through the heart twice for each complete circuit of the body","One circuit goes to the lungs (pulmonary) and the other to the rest of the body (systemic)"]}],c5:[{id:"q5_1",type:"mcq",ao:"AO2",marks:1,prompt:"The table shows the percentage of gases in inhaled and exhaled air. How many times greater is the percentage of carbon dioxide in exhaled air than in inhaled air?",figure:T_(["Gas","Inhaled air (%)","Exhaled air (%)"],[["Oxygen","21","16"],["Carbon dioxide","0.04","4"],["Nitrogen","78","78"]]),options:[Le("100 times",!0,"Correct: 4 \xF7 0.04 = 100."),Le("10 times",!1,"Check the decimal places: 4 \xF7 0.04."),Le("3.96 times",!1,"3.96 is the difference (4 \u2212 0.04), not how many times greater."),Le("1000 times",!1,"Check the division: 4 \xF7 0.04.")]},{id:"q5_2",type:"short",ao:"AO2",marks:3,prompt:"Emphysema is a lung disease that breaks down the walls between alveoli, so there are fewer, larger air sacs. Explain why a person with emphysema becomes breathless during exercise.",points:["The surface area of the alveoli is reduced","so less oxygen diffuses into the blood / the rate of diffusion is lower","so less oxygen reaches muscle cells for (aerobic) respiration, so the person breathes faster/deeper to compensate"]}],c6:[{id:"q6_1",type:"match",ao:"AO1",marks:4,prompt:"Complete the description of each blood vessel.",choices:["Away from heart; deoxygenated","Towards heart; oxygenated","Away from heart; oxygenated","Towards heart; deoxygenated"],pairs:[{left:"Pulmonary artery",answer:"Away from heart; deoxygenated"},{left:"Pulmonary vein",answer:"Towards heart; oxygenated"},{left:"Aorta",answer:"Away from heart; oxygenated"},{left:"Vena cava",answer:"Towards heart; deoxygenated"}]},{id:"q6_2",type:"mcq",ao:"AO2",marks:1,prompt:"A textbook diagram shows the pulmonary vein coloured red and the pulmonary artery coloured blue. What does the blue colour represent?",options:[Le("A colour code for deoxygenated blood \u2013 real deoxygenated blood is dark red",!0,"Correct \u2013 blue is a diagram convention only."),Le("Blood that is actually blue because it lacks oxygen",!1,"Blood is never blue. Veins can look bluish through skin because of how light passes through tissue."),Le("Veins",!1,"The pulmonary vein is red on this diagram, so the colour is not showing vessel type."),Le("Blood containing carbon dioxide only",!1,"All blood contains both gases; the colour codes oxygen level.")]}],c7:[{id:"q7_1",type:"short",ao:"AO1",marks:3,prompt:"Explain why the wall of the left ventricle is thicker than the wall of the right ventricle.",points:["The left ventricle has more muscle, so it contracts with more force / produces higher pressure","because it pumps blood all around the body (a longer distance)","whereas the right ventricle only pumps blood to the lungs, which are close by (lower pressure avoids damaging lung capillaries)"]},{id:"q7_2",type:"mcq",ao:"AO2",marks:1,prompt:"Maximum pressure in the left ventricle is about 120 mmHg and in the right ventricle about 25 mmHg. How many times higher is the pressure in the left ventricle?",options:[Le("4.8 times",!0,"Correct: 120 \xF7 25 = 4.8."),Le("95 times",!1,"95 mmHg is the difference, not a ratio."),Le("0.21 times",!1,"You divided 25 by 120. Divide the larger value by the smaller."),Le("3 times",!1,"Check the division: 120 \xF7 25.")]}],c8:[{id:"q8_1",type:"mcq",ao:"AO1",marks:1,prompt:"What causes coronary heart disease?",options:[Le("Layers of fatty material build up inside the coronary arteries, narrowing them",!0,"Correct."),Le("The heart valves become leaky",!1,"That is a different heart problem (faulty valves)."),Le("The pacemaker cells stop working",!1,"That affects heart rhythm."),Le("A pathogen infects the heart muscle",!1,"Coronary heart disease is a non-communicable disease.")]},{id:"q8_2",type:"match",ao:"AO3",marks:4,prompt:"Evaluate the treatments. Decide whether each statement applies to stents, statins or both.",choices:["Stents","Statins","Both"],pairs:[{left:"Works immediately to restore blood flow",answer:"Stents"},{left:"Must be taken regularly over a long time; may cause side effects",answer:"Statins"},{left:"Involves a surgical procedure",answer:"Stents"},{left:"Aims to reduce the risk of a heart attack",answer:"Both"}]},{id:"q8_3",type:"mcq",ao:"AO2",marks:1,prompt:"Which statement about coronary circulation is correct?",options:[Le("It is a branch of the systemic circulation; only some blood passes through it",!0,"Correct."),Le("Every red blood cell passes through the coronary arteries on each circuit",!1,"Most blood continues along the aorta to the rest of the body."),Le("It is part of the pulmonary circulation",!1,"It branches from the aorta, not the pulmonary artery."),Le("It carries deoxygenated blood to the heart muscle",!1,"Coronary arteries carry oxygenated blood.")]}],c9:[{id:"q9_1",type:"match",ao:"AO1",marks:4,prompt:"Match each feature to the type of blood vessel.",choices:["Artery","Vein","Capillary"],pairs:[{left:"Thick layers of muscle and elastic fibres",answer:"Artery"},{left:"Valves to prevent backflow",answer:"Vein"},{left:"Wall only one cell thick",answer:"Capillary"},{left:"Wide lumen with thin walls; low blood pressure",answer:"Vein"}]},{id:"q9_2",type:"order",ao:"AO1",marks:2,prompt:"Put these in the order blood flows from the left ventricle back to the heart.",items:["Left ventricle","Aorta","Artery","Capillary","Vein","Vena cava","Right atrium"]},{id:"q9_3",type:"mcq",ao:"AO2",marks:1,prompt:"At rest, the heart pumps 4800 cm\xB3 of blood in one minute. Calculate the mean rate of blood flow in cm\xB3 per second.",options:[Le("80 cm\xB3/s",!0,"Correct: 4800 \xF7 60 = 80 cm\xB3 per second."),Le("288 000 cm\xB3/s",!1,"You multiplied by 60. There are 60 seconds in a minute, so divide."),Le("4800 cm\xB3/s",!1,"That is per minute. Convert to per second."),Le("48 cm\xB3/s",!1,"Divide by 60, not 100.")]}]},A_=`<svg viewBox="0 0 320 300" class="diagram" role="img" aria-label="Simplified front view of the heart with numbered labels 1 to 8">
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
</svg>`,R_=(()=>{let e=[["Aorta",95],["Arteries",90],["Arterioles",60],["Capillaries",25],["Venules",15],["Veins",8],["Vena cava",3]].map(([t,n],s)=>{let r=50+s*38,a=n*1.8;return`<rect x="${r}" y="${200-a}" width="26" height="${a}" fill="#4fb3c8"/><text x="${r+13}" y="${195-a}" fill="#e6edf3" font-size="10" text-anchor="middle">${n}</text><text x="${r+13}" y="214" fill="#c9d6e2" font-size="9" text-anchor="middle" transform="rotate(25 ${r+13} 214)">${t}</text>`}).join("");return`<svg viewBox="0 0 330 250" class="diagram" role="img" aria-label="Bar chart of mean blood pressure: aorta 95, arteries 90, arterioles 60, capillaries 25, venules 15, veins 8, vena cava 3 millimetres of mercury">
    <rect width="330" height="250" fill="#0f1720"/>
    <line x1="45" y1="200" x2="320" y2="200" stroke="#9fb3c8"/><line x1="45" y1="20" x2="45" y2="200" stroke="#9fb3c8"/>
    ${[0,25,50,75,100].map(t=>`<text x="40" y="${204-t*1.8}" fill="#9fb3c8" font-size="9" text-anchor="end">${t}</text><line x1="45" x2="320" y1="${200-t*1.8}" y2="${200-t*1.8}" stroke="#2a3a4a" stroke-dasharray="2 3"/>`).join("")}
    <text x="12" y="120" fill="#c9d6e2" font-size="10" transform="rotate(-90 12 120)" text-anchor="middle">Mean pressure / mmHg</text>
    ${e}
    <text x="182" y="246" fill="#9fb3c8" font-size="9" text-anchor="middle">Typical approximate resting values (illustrative)</text>
  </svg>`})(),un=[{id:"secA",title:"A. Multiple choice",questions:[{id:"e_a1",type:"mcq",ao:"AO1",marks:1,prompt:"Which blood vessel carries blood from the lungs to the heart?",options:[Le("Pulmonary vein",!0,"Correct."),Le("Pulmonary artery",!1,"This carries blood from the heart to the lungs."),Le("Aorta",!1,"The aorta leaves the left ventricle."),Le("Vena cava",!1,"The vena cava returns blood from the body.")]},{id:"e_a2",type:"mcq",ao:"AO1",marks:1,prompt:"Which feature of red blood cells increases the surface area for oxygen diffusion?",options:[Le("Biconcave shape",!0,"Correct."),Le("No nucleus",!1,"This gives more room for haemoglobin, not more surface area."),Le("Haemoglobin",!1,"Haemoglobin binds oxygen; it does not change surface area."),Le("Flexibility",!1,"Flexibility helps cells squeeze through capillaries.")]},{id:"e_a3",type:"mcq",ao:"AO2",marks:1,prompt:"Blood in the capillaries of a working muscle is compared with blood in the aorta. The capillary blood has\u2026",options:[Le("less oxygen and more carbon dioxide",!0,"Correct \u2013 respiring cells take in oxygen and release carbon dioxide."),Le("more oxygen and less carbon dioxide",!1,"Muscle cells remove oxygen from the blood."),Le("the same composition",!1,"Diffusion changes the composition."),Le("no oxygen at all",!1,"Some oxygen remains in blood leaving tissues.")]},{id:"e_a4",type:"mcq",ao:"AO1",marks:1,prompt:"Where is the group of cells that controls the natural resting heart rate?",options:[Le("Right atrium",!0,"Correct."),Le("Left atrium",!1,"It is on the right side."),Le("Left ventricle",!1,"It is in an atrium."),Le("Septum",!1,"It is in the right atrium wall.")]},{id:"e_a5",type:"mcq",ao:"AO1",marks:1,prompt:"Which explains why the walls of arteries contain elastic fibres?",options:[Le("To stretch and recoil, maintaining blood flow between heartbeats",!0,"Correct."),Le("To allow diffusion of oxygen",!1,"Artery walls are too thick for diffusion; capillaries do this."),Le("To prevent backflow",!1,"That is the function of valves."),Le("To pump blood",!1,"The heart pumps blood.")]}]},{id:"secB",title:"B. Sequencing blood flow",questions:[{id:"e_b1",type:"order",ao:"AO1",marks:3,prompt:"Put these structures in the correct order to show one complete circuit of the double circulatory system, starting at the vena cava.",items:["Vena cava","Right atrium","Right ventricle","Pulmonary artery","Capillaries in the lungs","Pulmonary vein","Left atrium","Left ventricle","Aorta","Capillaries in body tissues"]}]},{id:"secC",title:"C. Identifying structures",questions:[{id:"e_c1",type:"match",ao:"AO1",marks:4,prompt:"Identify the structures labelled 1\u20138 on the diagram.",figure:A_,choices:["Vena cava","Aorta","Pulmonary artery","Pulmonary vein","Right atrium","Left atrium","Right ventricle","Left ventricle"],pairs:[{left:"1",answer:"Vena cava"},{left:"2",answer:"Aorta"},{left:"3",answer:"Pulmonary artery"},{left:"4",answer:"Pulmonary vein"},{left:"5",answer:"Right atrium"},{left:"6",answer:"Left atrium"},{left:"7",answer:"Right ventricle"},{left:"8",answer:"Left ventricle"}]}]},{id:"secD",title:"D. Data interpretation",questions:[{id:"e_d1",type:"mcq",ao:"AO2",marks:1,prompt:"Use the chart. By how much does mean blood pressure fall between the arteries and the capillaries?",figure:R_,options:[Le("65 mmHg",!0,"Correct: 90 \u2212 25 = 65 mmHg."),Le("25 mmHg",!1,"That is the capillary value. Subtract it from the artery value."),Le("115 mmHg",!1,"You added them."),Le("3.6 mmHg",!1,"That is a ratio, and the question asks for a difference.")]},{id:"e_d2",type:"short",ao:"AO3",marks:2,prompt:"Use the chart to explain why many veins have valves but arteries do not.",points:["Blood pressure in veins is very low (e.g. 8 mmHg, or 3 mmHg in the vena cava) compared with arteries (90 mmHg)","so blood could flow backwards in veins; valves prevent backflow (high pressure in arteries keeps blood moving forwards)"]},{id:"e_d3",type:"short",ao:"AO2",marks:3,prompt:"Suggest why it is an advantage that blood pressure and flow are low in capillaries.",points:["Capillary walls are only one cell thick / thin","so high pressure could damage / burst them","slower flow gives more time for diffusion / exchange of substances with cells"]}]},{id:"secE",title:"E. Structured questions",questions:[{id:"e_e1",type:"short",ao:"AO1",marks:2,prompt:"The pulmonary vein carries oxygenated blood. Explain why it is still classed as a vein.",points:["Veins are defined by the direction of blood flow / veins carry blood towards the heart","The pulmonary vein carries blood from the lungs towards the heart (left atrium)"]},{id:"e_e2",type:"short",ao:"AO2",marks:3,prompt:"A person has a narrowed coronary artery. Explain why they may get chest pain when they exercise but not at rest.",points:["During exercise the heart beats faster / harder, so heart muscle needs more oxygen (for respiration)","The narrowed artery cannot supply enough blood / oxygen to meet this demand","Heart muscle is short of oxygen / respires anaerobically, causing pain"]},{id:"e_e3",type:"short",ao:"AO3",marks:3,prompt:"Compare the use of stents and statins to treat coronary heart disease.",points:["Stents work immediately / restore blood flow quickly; statins take time / act long term","Stents need surgery (risk of complications, e.g. infection or blood clots); statins are tablets but must be taken regularly and may have side effects","Statins reduce cholesterol to slow further fatty deposits anywhere; stents only treat one narrowed section"]}]},{id:"secF",title:"F. Extended response",questions:[{id:"e_f1",type:"extended",ao:"AO1/AO2",marks:6,prompt:"Describe how the structures of the heart and blood vessels make sure that muscle cells in the leg receive a good supply of oxygen.",points:["Deoxygenated blood returns from the body in the vena cava to the right atrium","The right ventricle pumps blood through the pulmonary artery to the lungs","In lung capillaries, oxygen diffuses from the alveoli into the blood and binds to haemoglobin","Oxygenated blood returns in the pulmonary vein to the left atrium (double circulation)","The left ventricle has a thick muscular wall, contracting with force to pump blood at high pressure around the body","Valves prevent backflow, so blood flows in one direction; the septum keeps oxygenated and deoxygenated blood separate","The aorta and arteries have thick, muscular, elastic walls to withstand high pressure and maintain flow","Capillaries have walls one cell thick, giving a short diffusion distance, and a large surface area","Oxygen diffuses from high concentration in the blood to low concentration in respiring muscle cells"],levels:[{level:3,marks:"5\u20136",desc:"A detailed and coherent explanation. Structures of the heart AND blood vessels are clearly linked to their functions, in a logical sequence, ending with diffusion into muscle cells."},{level:2,marks:"3\u20134",desc:"Several relevant structures are described with some links to function. The sequence may be incomplete or some links missing."},{level:1,marks:"1\u20132",desc:"Simple statements about the heart or vessels with few or no links to function."},{level:0,marks:"0",desc:"No relevant content."}]}]}],$S=un.flatMap(i=>i.questions);var Ts={"aerobic respiration":"Respiration using oxygen; glucose + oxygen \u2192 carbon dioxide + water, releasing energy.",alveolus:"A tiny air sac in the lungs where gas exchange takes place (plural: alveoli).",aorta:"The largest artery; carries oxygenated blood from the left ventricle to the body.",artery:"A blood vessel that carries blood away from the heart. Thick muscular and elastic walls.","atrioventricular valve":"A valve between an atrium and a ventricle (tricuspid on the right, bicuspid on the left).",atrium:"An upper chamber of the heart that receives blood from veins (plural: atria).",backflow:"Blood flowing in the wrong direction. Valves prevent it.",biconcave:"Dished inwards on both sides \u2013 the shape of a red blood cell.",capillary:"A tiny blood vessel whose wall is a single layer of thin endothelial cells (one cell thick), where substances are exchanged with cells.","cardiac muscle":"The type of muscle in the heart wall; it contracts continuously without tiring.",cholesterol:"A fatty substance carried in the blood; high levels increase the risk of coronary heart disease.",clot:"A plug formed (with help from platelets) to seal a wound.","concentration gradient":"A difference in concentration between two areas; substances diffuse down it.","coronary artery":"An artery branching from the aorta that supplies the heart muscle with oxygenated blood.","coronary heart disease":"Disease in which fatty material builds up inside the coronary arteries, narrowing them.",deoxygenated:"Blood with a lower concentration of oxygen \u2013 dark red, never blue.",diffusion:"The net movement of particles from an area of higher concentration to an area of lower concentration. Passive.","double circulatory system":"A system in which blood passes through the heart twice for each complete circuit of the body.","elastic fibres":"Fibres in artery walls that stretch and recoil, smoothing blood flow.","gas exchange":"Oxygen diffusing into the blood and carbon dioxide diffusing out (in the lungs), or the reverse (in tissues).",haemoglobin:"The red protein in red blood cells that binds to oxygen.","heart rate":"The number of times the heart beats per minute.",hormone:"A chemical messenger carried in the blood plasma.",lumen:"The space inside a blood vessel through which blood flows.",oxygenated:"Blood with a high concentration of oxygen \u2013 bright red.",oxyhaemoglobin:"Haemoglobin combined with oxygen.",pacemaker:"A group of cells in the right atrium that controls the natural resting heart rate. An artificial pacemaker is an electrical device that corrects irregular heart rhythms.",pathogen:"A microorganism that causes disease.",phagocytosis:"When a white blood cell engulfs and digests a pathogen.",plaque:"A build-up of fatty material in an artery wall.",plasma:"The liquid part of blood that carries cells and dissolved substances such as carbon dioxide, glucose, urea and hormones.",platelet:"A small fragment of a cell that helps blood to clot.","pulmonary artery":"The artery carrying deoxygenated blood from the right ventricle to the lungs.","pulmonary circulation":"The circuit from the heart to the lungs and back.","pulmonary vein":"The vein carrying oxygenated blood from the lungs to the left atrium.",pulse:"The surge of pressure in an artery with each heartbeat.","red blood cell":"A biconcave cell with no nucleus, packed with haemoglobin, that carries oxygen.","right atrium":"The chamber that receives deoxygenated blood from the vena cava.","semilunar valve":"A valve with pocket-shaped flaps at the exit of each ventricle (pulmonary and aortic valves).",septum:"The wall of muscle separating the left and right sides of the heart.",statin:"A drug that reduces blood cholesterol, slowing the deposit of fatty material in arteries.",stent:"A mesh tube inserted into an artery to keep it open.","surface area":"The total area of a surface; a large surface area increases the rate of diffusion.","systemic circulation":"The circuit from the heart to the body tissues and back.",urea:"A waste product made in the liver and carried in plasma to the kidneys.",valve:"A structure that prevents blood flowing backwards.",vein:"A blood vessel that carries blood towards the heart. Thinner walls and a wider lumen than an artery; many veins (for example in the legs) have valves.","vena cava":"The largest vein; returns deoxygenated blood from the body to the right atrium.",ventricle:"A lower, muscular chamber of the heart that pumps blood out into an artery.","white blood cell":"A cell of the immune system that defends the body against pathogens; it has a nucleus."};var C_=new I(0,1,0),I_=i=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,i))),P_=(i,e)=>{let t=e-i;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t},pc=class{constructor({camera:e,world:t,canvas:n,settings:s,stops:r,hooks:a}){this.camera=e,this.world=t,this.canvas=n,this.settings=s,this.stops=r,this.hooks=a,this.pos=new I,this.yaw=0,this.pitch=0,this.vel=new I,this.track={},this.mode="guided",this.stopIndex=0,this.flight=null,this.keys=new Set,this.locked=!1,this.dragging=!1,this.lastToast={},this.tmpTrack={},this.fadeEl=document.getElementById("fade"),this.bind()}bind(){let e=()=>{let a=document.activeElement;return a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.tagName==="SELECT"||a.isContentEditable)};this._kd=a=>{if(e()||this.hooks.inputBlocked())return;let o=a.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(o)&&this.mode==="free"&&a.preventDefault(),this.keys.add(o)},this._ku=a=>this.keys.delete(a.code),this._blur=()=>this.keys.clear(),window.addEventListener("keydown",this._kd),window.addEventListener("keyup",this._ku),window.addEventListener("blur",this._blur);let t=0,n=0,s=0;this.canvas.addEventListener("pointerdown",a=>{var o,l;this.locked||a.button!==0||(this.dragging=!0,s=0,t=a.clientX,n=a.clientY,(l=(o=this.canvas).setPointerCapture)==null||l.call(o,a.pointerId))}),this.canvas.addEventListener("pointermove",a=>{if(this.locked){this.look(a.movementX,a.movementY);return}if(!this.dragging||this.flight)return;let o=a.clientX-t,l=a.clientY-n;t=a.clientX,n=a.clientY,s+=Math.abs(o)+Math.abs(l),this.look(-o*1.1,-l*1.1)});let r=a=>{this.dragging&&(this.dragging=!1,s<4&&this.mode==="free"&&this.settings.get("mouseLock")&&!this.hooks.inputBlocked()&&this.requestLock())};this.canvas.addEventListener("pointerup",r),this.canvas.addEventListener("pointercancel",()=>{this.dragging=!1}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas,this.hooks.onLockChange(this.locked)}),document.addEventListener("pointerlockerror",()=>this.hooks.toast("Mouse lock is not available here \u2013 drag with the mouse to look around instead.","info"))}requestLock(){try{let e=this.canvas.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}}exitLock(){document.pointerLockElement&&document.exitPointerLock()}look(e,t){let n=.0022*this.settings.get("sensitivity"),s=this.settings.get("invertY")?-1:1;this.yaw-=e*n,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch-t*n*s))}setLook(e){this.yaw=Math.atan2(-e.x,-e.z),this.pitch=Math.asin(Math.max(-1,Math.min(1,e.y)))}applyCamera(){this.camera.position.copy(this.pos),this.camera.rotation.order="YXZ",this.camera.rotation.set(this.pitch,this.yaw,0)}teleportToStop(e){let t=this.world.stopPose(this.stops[e]);this.pos.copy(t.pos),this.setLook(t.look),this.vel.set(0,0,0),this.track={},this.world.locate(this.pos,this.track),this.stopIndex=e,this.flight=null,this.applyCamera(),this.hooks.onTeleport(this.track),this.hooks.onArrive(e)}fadeTo(e){let t=this.fadeEl;t.classList.add("on"),setTimeout(()=>{e(),requestAnimationFrame(()=>t.classList.remove("on"))},380)}goToStop(e,t="auto"){if(e<0||e>=this.stops.length)return;let n=this.settings.get("reducedMotion");if(t==="auto"&&(t=n?"fade":"fly"),this.exitLock(),t==="fly"){let s=this.world.route(this.stops[this.stopIndex],this.stops[e]);if(s.length<2)return this.fadeTo(()=>this.teleportToStop(e));let r=new Kt(s,!1,"centripetal"),a=r.getLength(),o=this.settings.get("flightSpeed")||8;this.flight={curve:r,len:a,t:0,dur:Math.max(2.5,Math.min(16,a/o)),to:e},this.hooks.onFlight(!0,this.stops[e])}else this.fadeTo(()=>this.teleportToStop(e))}skipFlight(){if(this.flight){let e=this.flight.to;this.flight=null,this.hooks.onFlight(!1),this.fadeTo(()=>this.teleportToStop(e))}}setMode(e){if(e!==this.mode){if(this.mode=e,this.vel.set(0,0,0),this.flight){let t=this.flight.to;this.flight=null,this.hooks.onFlight(!1),this.teleportToStop(t)}e==="guided"&&(this.exitLock(),this.fadeTo(()=>this.teleportToStop(this.nearestStop())))}}nearestStop(){let e=this.stopIndex,t=1/0;return this.stops.forEach((n,s)=>{if(!this.hooks.isUnlocked(s))return;let r=this.world.stopPose(n).pos.distanceTo(this.pos);r<t&&(t=r,e=s)}),e}resetPosition(){this.fadeTo(()=>this.teleportToStop(this.mode==="free"?this.nearestStop():this.stopIndex))}toast(e,t){let n=performance.now();this.lastToast[e]&&n-this.lastToast[e]<3500||(this.lastToast[e]=n,this.hooks.toast(t,"warn"))}update(e){let t=this.keys;if(!this.flight){let n=1.6*e*(this.settings.get("sensitivity")||1);t.has("KeyJ")&&(this.yaw+=n),t.has("KeyL")&&(this.yaw-=n),t.has("KeyI")&&(this.pitch=Math.min(1.45,this.pitch+n)),t.has("KeyK")&&(this.pitch=Math.max(-1.45,this.pitch-n))}if(this.flight)this.updateFlight(e);else if(this.mode==="free")this.updateFree(e);else if(this.mode==="guided"){let n=1.4*e;(t.has("ArrowLeft")||t.has("KeyA"))&&(this.yaw+=n),(t.has("ArrowRight")||t.has("KeyD"))&&(this.yaw-=n),(t.has("ArrowUp")||t.has("KeyW"))&&(this.pitch=Math.min(1.45,this.pitch+n)),(t.has("ArrowDown")||t.has("KeyS"))&&(this.pitch=Math.max(-1.45,this.pitch-n))}this.world.locate(this.pos,this.track),this.applyCamera(),this.checkZones()}updateFlight(e){let t=this.flight;t.t+=e/t.dur;let n=I_(t.t);t.curve.getPointAt(Math.min(1,n),this.pos);let s=t.curve.getTangentAt(Math.min(.999,n+.02)),r=Math.atan2(-s.x,-s.z),a=Math.asin(Math.max(-1,Math.min(1,s.y))),o=1-Math.exp(-e*3.5);if(this.yaw+=P_(this.yaw,r)*o,this.pitch+=(a*.8-this.pitch)*o,t.t>=1){let l=t.to;this.flight=null,this.hooks.onFlight(!1);let c=this.world.stopPose(this.stops[l]);this.pos.copy(c.pos),this.stopIndex=l,this.hooks.onArrive(l)}}updateFree(e){let t=this.keys,n=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyR")||t.has("Space")?1:0)-(t.has("KeyF")||t.has("KeyC")?1:0),a=new I(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)),o=new I(Math.cos(this.yaw),0,-Math.sin(this.yaw)),l=new I().addScaledVector(a,n).addScaledVector(o,s).addScaledVector(C_,r);l.lengthSq()>1&&l.normalize();let c=this.settings.get("moveSpeed")||4;(t.has("ShiftLeft")||t.has("ShiftRight"))&&(c*=2);let h=this.track.tube==="cor"?this.track.corAllowed:this.track.mainAllowed;if(h!=null&&h<1&&(c*=.45+.55*Math.max(0,h)),l.multiplyScalar(c),this.settings.get("flowAssist")){let d=(this.track.tube==="cor"?this.world.cor:this.world.main).sampleAt(this.track.tube==="cor"?this.track.corS:this.track.mainS);l.addScaledVector(d.tan,d.speed*.8*(this.track.tube==="cor"?this.world.flowFactor():1))}if(this.vel.lerp(l,1-Math.exp(-e*7)),this.vel.lengthSq()<1e-6)return;let f=this.pos.clone().addScaledVector(this.vel,e);this.resolve(f)}resolve(e){let t=this.world,n=this.track,s=this.tmpTrack;if(Object.assign(s,{mainK:n.mainK,corK:n.corK,tube:n.tube}),t.locate(e,s),!s.inMain&&!s.inCor){if(n.tube==="cor"){if(s.corBeyond&&s.corS>t.cor.length*.5){this.vel.set(0,0,0),this.toast("end","The capillary narrows further into the heart muscle \u2013 too small to follow from here.");return}if(s.corAllowed<.12){this.vel.multiplyScalar(-.2),this.toast("plaque","Blocked! The plaque has narrowed the coronary artery so much that you cannot squeeze past \u2013 this is exactly how blood flow is restricted.");return}e.sub(s.corCentre).setLength(s.corAllowed*.995).add(s.corCentre)}else e.sub(s.mainCentre).setLength(Math.max(.01,s.mainAllowed*.995)).add(s.mainCentre);if(Object.assign(s,{mainK:n.mainK,corK:n.corK,tube:n.tube}),t.locate(e,s),!s.inMain&&!s.inCor)return}if(n.tube==="main"&&s.tube==="main"&&n.mainS!=null)for(let r of t.valveList()){let a=t.main.wrapDelta(n.mainS-r.s),o=t.main.wrapDelta(s.mainS-r.s);if(a>=0&&o<0&&a<4){this.vel.set(0,0,0),this.toast("valve"+r.id,`The ${r.name.toLowerCase()} closes to stop blood flowing backwards \u2013 you can only pass through it in the direction of blood flow.`);return}}this.pos.copy(e)}checkZones(){var n,s;let e=this.track,t=e.tube==="cor"?((n=e.corK)!=null?n:0)/this.world.cor.sps:((s=e.mainK)!=null?s:0)/this.world.main.sps;for(let r=0;r<this.stops.length;r++){let a=this.stops[r];if((a.tube||"main")!==(e.tube||"main"))continue;let[o,l]=a.zone;if(t>=o&&t<l){this.currentZone!==r&&(this.currentZone=r,this.hooks.onZone(r));return}}}dispose(){window.removeEventListener("keydown",this._kd),window.removeEventListener("keyup",this._ku),window.removeEventListener("blur",this._blur)}};var mc={vein:[[66,226],[22,226],[22,196]],vc:[[22,196],[22,112],[52,112]],ra:[[52,112],[74,112],[74,130]],rv:[[74,130],[74,155],[92,155]],pa:[[92,155],[100,147],[100,46]],lung:[[100,46],[72,42],[62,28],[100,20],[138,28],[140,44]],pv:[[140,44],[172,52],[172,112],[148,112]],la:[[148,112],[126,112],[126,130]],lv:[[126,130],[126,165]],aorta:[[126,165],[126,200],[132,208]],syscap:[[132,208],[120,224],[100,216],[84,228],[66,226]],coronary:[[126,172],[110,182],[99,177]]},Ki="#5b7be0",ji="#e04848",L_={vein:Ki,vc:Ki,ra:Ki,rv:Ki,pa:Ki,lung:"url(#gLung)",pv:ji,la:ji,lv:ji,aorta:ji,syscap:"url(#gBody)",coronary:ji};function N_(i){let e=0;for(let t=1;t<i.length;t++)e+=Math.hypot(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1]);return e}function pd(i,e){e=Math.max(0,Math.min(1,e));let t=N_(i)*e;for(let n=1;n<i.length;n++){let s=Math.hypot(i[n][0]-i[n-1][0],i[n][1]-i[n-1][1]);if(t<=s||n===i.length-1){let r=s?Math.min(1,t/s):0;return[i[n-1][0]+(i[n][0]-i[n-1][0])*r,i[n-1][1]+(i[n][1]-i[n-1][1])*r]}t-=s}return i[i.length-1]}var gc=class{constructor(e,t,{onTravel:n,isUnlocked:s,isVisited:r}){this.world=t,this.onTravel=n,this.isUnlocked=s,this.isVisited=r;let a=t.main.cps;this.extents={},a.forEach((f,u)=>{let d=this.extents[f.region]||(this.extents[f.region]=[u,u+1]);d[1]=u+1});let o="http://www.w3.org/2000/svg",l=document.createElementNS(o,"svg");l.setAttribute("viewBox","0 0 200 250"),l.setAttribute("class","minimap-svg"),l.setAttribute("role","img"),l.setAttribute("aria-label","Schematic map of the double circulatory system showing your position");let c=Object.entries(mc).map(([f,u])=>`<polyline points="${u.map(d=>d.join(",")).join(" ")}" fill="none" stroke="${L_[f]}" stroke-width="${f==="coronary"||f==="lung"||f==="syscap"?3:5}" stroke-linecap="round" stroke-linejoin="round" ${f==="coronary"?'stroke-dasharray="3 2"':""}/>`).join("");l.innerHTML=`
      <defs>
        <linearGradient id="gLung" x1="62" x2="140" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${Ki}"/><stop offset="1" stop-color="${ji}"/></linearGradient>
        <linearGradient id="gBody" x1="66" x2="132" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${Ki}"/><stop offset="1" stop-color="${ji}"/></linearGradient>
      </defs>
      <rect x="54" y="8" width="92" height="44" rx="12" class="mm-organ"/><text x="100" y="62" class="mm-lbl">Lungs</text>
      <rect x="56" y="200" width="88" height="40" rx="12" class="mm-organ"/><text x="100" y="248" class="mm-lbl">Body tissues</text>
      <rect x="48" y="94" width="50" height="78" rx="8" class="mm-heart"/><rect x="102" y="94" width="50" height="78" rx="8" class="mm-heart"/>
      <text x="73" y="90" class="mm-lbl">Right</text><text x="127" y="90" class="mm-lbl">Left</text>
      <line x1="48" y1="128" x2="98" y2="128" class="mm-div"/><line x1="102" y1="128" x2="152" y2="128" class="mm-div"/>
      ${c}
      <g id="mm-stops"></g>
      <circle id="mm-you" r="5" class="mm-you"/>
      <circle id="mm-you-ring" r="9" class="mm-you-ring"/>`,this.svg=l,this.you=l.querySelector("#mm-you"),this.ring=l.querySelector("#mm-you-ring");let h=l.querySelector("#mm-stops");this.stopEls=Tt.map((f,u)=>{let[d,g]=this.mapStop(f),v=document.createElementNS(o,"g");return v.setAttribute("class","mm-stop"),v.setAttribute("tabindex","0"),v.setAttribute("role","button"),v.innerHTML=`<circle cx="${d}" cy="${g}" r="5.5"/><text x="${d}" y="${g+2.5}">${u+1}</text><title>${f.name}</title>`,v.addEventListener("click",()=>this.travel(u)),v.addEventListener("keydown",m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),this.travel(u))}),h.append(v),v}),e.append(l,_("p",{class:"mm-legend"},_("span",{class:"sw",style:{background:ji}})," oxygenated  ",_("span",{class:"sw",style:{background:Ki}})," deoxygenated"),_("p",{class:"mm-note"},"Schematic only. Blue is a colour code \u2013 real deoxygenated blood is dark red. Heart drawn from the front, so its right side is on the left. Numbered stops: select to travel (unlocked stops only).")),this.refresh()}travel(e){this.isUnlocked(e)&&this.onTravel(e)}mapMain(e){let t=this.world.main.cps,n=t.length;e=(e%n+n)%n;let s=t[Math.min(n-1,Math.floor(e))].region,[r,a]=this.extents[s];return pd(mc[s],(e-r)/(a-r))}mapStop(e){return e.tube==="cor"?pd(mc.coronary,.75):this.mapMain(e.cp)}refresh(){this.stopEls.forEach((e,t)=>{e.classList.toggle("unlocked",!!this.isUnlocked(t)),e.classList.toggle("visited",!!this.isVisited(t)),e.setAttribute("aria-label",`Stop ${t+1}: ${Tt[t].name}${this.isUnlocked(t)?"":" (locked)"}`),e.setAttribute("aria-disabled",this.isUnlocked(t)?"false":"true")})}update(e){let t,n;e.tube==="cor"?[t,n]=pd(mc.coronary,(e.corS||0)/this.world.cor.length):[t,n]=this.mapMain((e.mainK||0)/this.world.main.sps),this.you.setAttribute("cx",t),this.you.setAttribute("cy",n),this.ring.setAttribute("cx",t),this.ring.setAttribute("cy",n)}};var As=new I,xp=new I,D_=12,k_=22,U_=30,F_=4,O_=26,B_=16,vc=class{constructor({world:e,camera:t,scene:n,layerEl:s,store:r,glowTex:a,onOpen:o}){this.world=e,this.camera=t,this.layer=s,this.store=r,this.onOpen=o,this.items=Ot.map(l=>{let c=l.anchor?e.anchorPosition(l):e.positionFor(l),h=_("span",{class:"hs-label"},_("span",{class:"hs-state","aria-hidden":"true"}),l.title),f=_("button",{class:"hs",type:"button","aria-label":`Investigate: ${l.title}`,title:l.title},_("span",{class:"hs-dot","aria-hidden":"true"}),h);f.addEventListener("click",d=>{d.stopPropagation(),o(l)}),f.hidden=!0,s.append(f);let u=new ds(new Oi({map:a,color:7336928,transparent:!0,depthWrite:!1,opacity:.45}));return u.position.copy(c),u.scale.setScalar(.7),n.add(u),{def:l,pos:c,btn:f,label:h,spr:u,visible:!1,los:!0,phase:Math.random()*6,lw:0}}),this.frame=0,this.target=null,this.locked=!1,this.stopFilter=null,this.idFilter=null}setLocked(e){this.locked=e}blockedRects(){let e=[];for(let t of["panel-left","minimap-panel","navbar","card","legend"]){let n=document.getElementById(t);if(!n||n.hidden||n.offsetParent===null||n.classList.contains("collapsed")&&t==="panel-left")continue;let s=n.getBoundingClientRect();s.width>0&&s.height>0&&e.push({x0:s.left-6,y0:s.top-6,x1:s.right+6,y1:s.bottom+6})}return e}update(e,t){let n=this.camera,s=window.innerWidth,r=window.innerHeight;n.getWorldDirection(xp),this.frame++,(this.frame%30===1||!this._blocked)&&(this._blocked=this.blockedRects());let a=this._blocked,o={x0:14,y0:66,x1:s-14,y1:r-14},l=[];this.items.forEach((v,m)=>{var R;let p=!!this.store.data.hotspots[v.def.id],x=(!this.stopFilter||this.stopFilter.has(v.def.stop))&&(!this.idFilter||this.idFilter.has(v.def.id));v.spr.material.color.setHex(p?9418968:7336928),v.spr.scale.setScalar((p?.4:.65)+Math.sin(e*3+v.phase)*.08);let M=v.pos.distanceTo(n.position),b=v.def.los===!1?16:U_,E=x&&M<b&&As.copy(v.pos).sub(n.position).dot(xp)>.2;if(E&&v.def.los!==!1&&(m+this.frame)%8===0){v.los=!0;for(let N=1;N<=6;N++)if(As.copy(n.position).lerp(v.pos,N/7),!this.world.inLumen(As,(R=t.mainK)!=null?R:-1)){v.los=!1;break}}if(v.def.los!==!1&&(E=E&&v.los),v.spr.visible=x&&M<40,!E)return this.hide(v);if(As.copy(v.pos).project(n),As.z>1)return this.hide(v);let S=(As.x*.5+.5)*s,y=(-As.y*.5+.5)*r;if(S<o.x0||S>o.x1||y<o.y0||y>o.y1)return this.hide(v);if(a.some(N=>S>N.x0&&S<N.x1&&y>N.y0&&y<N.y1))return this.hide(v);let w=Math.hypot(S-s/2,y-r/2),C=M+(p?8:0)+w*.004;l.push({it:v,x:S,y,dist:M,found:p,sd:w,pr:C})}),l.sort((v,m)=>v.pr-m.pr);let c=null,h=1/0;l.forEach(v=>{v.sd<90&&v.dist<18&&v.sd<h&&(h=v.sd,c=v.it)});let f=[],u=v=>f.some(m=>v.x0<m.x1&&v.x1>m.x0&&v.y0<m.y1&&v.y1>m.y0)||a.some(m=>v.x0<m.x1&&v.x1>m.x0&&v.y0<m.y1&&v.y1>m.y0)||v.x0<o.x0||v.x1>o.x1||v.y0<o.y0||v.y1>o.y1,d=[];for(let v of l){let m=v.it;v.band=v.dist<D_?"near":v.dist<k_?"mid":"far",v.ds=v.band==="far"?B_:O_;let p={x0:v.x-v.ds/2-3,y0:v.y-v.ds/2-3,x1:v.x+v.ds/2+3,y1:v.y+v.ds/2+3};if(f.some(x=>p.x0<x.x1&&p.x1>x.x0&&p.y0<x.y1&&p.y1>x.y0)){this.hide(m);continue}f.push(p),d.push(v),m.btn.hidden=!1,m.visible=!0,m.btn.style.transform=`translate(${v.x.toFixed(1)}px, ${v.y.toFixed(1)}px)`,m.btn.classList.toggle("found",v.found),m.btn.classList.toggle("far",v.band==="far")}let g=0;for(let v of d){let m=v.it,p=v.ds,x=(v.band==="near"||m===c)&&g<F_,M=null;if(x){m.lw||(m.lw=m.label.offsetWidth||m.def.title.length*7.5+40);let b=m.lw,E=26,S=[["r",v.x+p/2+6,v.y-E/2],["l",v.x-p/2-6-b,v.y-E/2],["t",v.x-b/2,v.y-p/2-6-E],["b",v.x-b/2,v.y+p/2+6]];for(let[y,w,C]of S){let R={x0:w,y0:C,x1:w+b,y1:C+E};if(!u(R)){M=y,f.push(R),g++;break}}}m.btn.dataset.side=M||"",m.btn.classList.toggle("labelled",!!M)}return this.items.forEach(v=>v.btn.classList.toggle("targeted",v===c&&this.locked)),this.target=c,c}hide(e){e.btn.hidden||(e.btn.hidden=!0),e.visible=!1}clearZones(e){return this.items.filter(t=>e.includes(t.def.stop)&&t.def.los!==!1&&this.world.lumenRadiusAt(t.pos)>1.6).map(t=>({p:t.pos,r:1.5}))}openTarget(){this.target&&this.onOpen(this.target.def)}dispose(e){this.items.forEach(t=>{e.remove(t.spr),t.spr.material.dispose(),t.btn.remove()})}};var md=(i,e)=>!!(i.answers[e]&&i.answers[e].done),_p=i=>Tt.findIndex(e=>e.id===i);function mn(i,e){return(Ci[e]||[]).every(t=>md(i,t.id))}function H_(i){let e=dn.find(t=>t.id===i);return Ot.filter(t=>e.stops.includes(t.stop))}function Ii(i,e){let n=dn.find(o=>o.id===e).stops.every(o=>i.visited[_p(o)]),s=H_(e),r=s.filter(o=>i.hotspots[o.id]).length,a=mn(i,e);return{visited:n,found:r,total:s.length,challenge:a,complete:n&&r===s.length&&a}}function bp(i,e){return!!(i.fieldTasks&&i.fieldTasks[e.id]&&i.fieldTasks[e.id].scene&&md(i,e.q.id))}function An(i,e){return!!(i.investigations[e]&&i.investigations[e].done)}function Mr(i,e){return e.questions.every(t=>md(i,t.id))}function wp(i){let e=Ai(i);return{ex:e,stops:Tt.map((t,n)=>({s:t,i:n})).filter(({s:t})=>!e.stops||e.stops.includes(t.id)),hotspots:Ot.filter(t=>!e.hotspots||e.hotspots.includes(t.id)),fieldTasks:Es.filter(t=>e.fieldTasks.includes(t.id)),checkpoints:e.challenges?dn:[],investigations:e.investigations,exam:e.exam==="all"?un:un.filter(t=>e.exam.includes(t.title))}}function Sr(i){let e=wp(i),t=(d,g)=>d.length?d.filter(g).length/d.length:null,n=[[.12,t(e.stops,({i:d})=>i.visited[d])],[.25,t(e.hotspots,d=>i.hotspots[d.id])],[.1,t(e.fieldTasks,d=>bp(i,d))],[.23,t(e.checkpoints,d=>mn(i,d.id))],[.15,t(e.investigations,d=>An(i,d))],[.15,t(e.exam,d=>Mr(i,d))]],s=n.filter(d=>d[1]!==null),r=s.reduce((d,g)=>d+g[0],0),a=Math.round(100*s.reduce((d,g)=>d+g[0]*g[1],0)/r),[o,l,c,h,f,u]=n.map(d=>d[1]);return{pct:a,v:o,h:l,ft:c,c:h,inv:f,ex:u,mode:e.ex.id}}var yc=(i,e)=>e.every(t=>i.hotspots[t]),z_=Ot.filter(i=>["ra","rv","la","lv"].includes(i.stop)).map(i=>i.id),V_=Ot.filter(i=>i.stop==="lung").map(i=>i.id),Qi=[{id:"heart",name:"Heart Explorer",icon:"\u2665",desc:"Visit all four chambers and discover every structure inside the heart.",check:i=>["ra","rv","la","lv"].every(e=>i.visited[_p(e)])&&yc(i,z_)},{id:"vessels",name:"Blood Vessel Specialist",icon:"\u25CE",desc:"Examine artery, vein and capillary walls, complete Investigation B and the body-tissues challenge.",check:i=>yc(i,["h_vein_wall","h_artery_wall","h_sys_cap"])&&An(i,"B")&&mn(i,"c9")},{id:"gas",name:"Gas Exchange Expert",icon:"\u21C4",desc:"Discover every lung hotspot and exchange in the tissues, and complete the lungs challenge.",check:i=>yc(i,V_)&&yc(i,["h_diffusion_tissue"])&&mn(i,"c5")},{id:"cv",name:"Cardiovascular Investigator",icon:"\u2695",desc:"Complete Investigations A and C and the aorta & coronary artery challenge.",check:i=>An(i,"A")&&An(i,"C")&&mn(i,"c8")},{id:"observer",name:"Keen Observer",icon:"\u25C9",desc:"Discover every information hotspot on the expedition.",check:i=>Ot.every(e=>i.hotspots[e.id])},{id:"master",name:"Circulatory System Master",icon:"\u2605",desc:"Complete all nine checkpoints, sequence the full circulation correctly and attempt every exam section.",check:i=>dn.every(e=>Ii(i,e.id).visited&&mn(i,e.id))&&un.every(e=>Mr(i,e))&&i.answers.e_b1&&i.answers.e_b1.correct}];function Mp(i){let e=i.data,t=[];return Qi.forEach(n=>{!e.badges[n.id]&&n.check(e)&&(e.badges[n.id]=Date.now(),t.push(n))}),t.length&&i.save(),t}function es(i){let e=wp(i),t=[];return e.stops.forEach(({s:n,i:s})=>{i.visited[s]||t.push(`Visit: ${n.name}`)}),e.fieldTasks.forEach(n=>{bp(i,n)||t.push(`Field task: ${n.title}`)}),e.checkpoints.forEach(n=>{mn(i,n.id)||t.push(`Checkpoint ${n.n} challenge`)}),e.investigations.forEach(n=>{An(i,n)||t.push(`Complete Investigation ${n}`)}),e.exam.forEach(n=>{Mr(i,n)||t.push(`Exam practice: ${n.title}`)}),{ready:t.length===0,missing:t,mode:e.ex}}var Sp=()=>new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});function gd(i){let e=Qi.filter(t=>i.badges[t.id]);return`<div class="certificate">
    <p style="letter-spacing:.2em;text-transform:uppercase;margin:0">Certificate of completion</p>
    <h1>Bloodstream Expedition</h1>
    <p>This certifies that</p>
    <div class="name">${Ft(i.name||"Expedition scientist")}</div>
    <p>has completed the ${Ft(es(i).mode.name)} expedition \u2013 a virtual field trip through the human double circulatory system,<br>investigating the heart, blood vessels, blood, gas exchange and coronary heart disease<br>(AQA GCSE Biology 8461 \xB7 4.2 Organisation).</p>
    <div class="badges-row">${e.map(t=>`<span>${Ft(t.name)}</span>`).join("")}</div>
    <p style="margin-top:18px">Awarded ${Sp()}</p>
  </div>`}function xc(i,e,t,n){let s=i.answers[e];return!s||!(s.text||"").trim()?"":`<div class="pr-sec"><p><em>${Ft(n)}</em><br><strong>${Ft(t)}</strong></p><div class="pr-answer">${Ft(s.text)}</div>
    <p>${s.done?`Self-assessed mark: ${s.score} / ${s.max}${s.level!=null?` (Level ${s.level})`:""}`:"Not yet self-assessed"}</p></div>`}function Ep(i){let e=i.store.data,t=Sr(e),n=es(e),s="";return n.ready&&(s+=gd(e)),s+=`<h1>Bloodstream Expedition \u2013 Field Journal Report</h1>
  <p><strong>Name:</strong> ${Ft(e.name||"\u2014")} &nbsp; <strong>Date:</strong> ${Sp()} &nbsp; <strong>Progress:</strong> ${t.pct}%</p>
  <p><strong>Badges:</strong> ${Qi.filter(r=>e.badges[r.id]).map(r=>Ft(r.name)).join(", ")||"none yet"}</p>
  <h2>Checkpoints</h2><table><thead><tr><th>Checkpoint</th><th>Visited</th><th>Hotspots</th><th>Challenge</th></tr></thead><tbody>
  ${dn.map(r=>{let a=Ii(e,r.id);return`<tr><td>${r.n}. ${Ft(r.title)}</td><td>${a.visited?"Yes":"No"}</td><td>${a.found}/${a.total}</td><td>${mn(e,r.id)?"Complete":"Incomplete"}</td></tr>`}).join("")}
  </tbody></table>
  <h2>Observations</h2>
  ${dn.map(r=>`<div class="pr-sec"><h3>${r.n}. ${Ft(r.title)}</h3><p><em>${Ft(vd[r.id])}</em></p><div class="pr-answer">${Ft(e.observations[r.id]||"")}</div>
    <p>Discoveries: ${Ot.filter(a=>r.stops.includes(a.stop)&&e.hotspots[a.id]).map(a=>Ft(a.title)).join("; ")||"none"}</p></div>`).join("")}
  <h2>Predictions and reflections</h2>
  ${yd.map(r=>`<div class="pr-sec"><strong>${Ft(r.q)}</strong><div class="pr-answer">${Ft(e.predictions[r.id]||"")}</div><p><em>Reflection:</em></p><div class="pr-answer">${Ft(e.predictions[r.id+"_r"]||"")}</div></div>`).join("")}
  <h2>Investigations</h2>
  ${["A","B","C"].map(r=>`<div class="pr-sec"><h3>Investigation ${r} ${An(e,r)?"(complete)":"(incomplete)"}</h3><p><em>Prediction:</em></p><div class="pr-answer">${Ft((e.investigations[r]||{}).prediction||"")}</div>
    ${xc(e,"inv"+r+"_q","Explanation / evaluation",`Investigation ${r}`)}</div>`).join("")}
  <h2>Written responses</h2>
  ${Ot.filter(r=>r.q.type==="short").map(r=>xc(e,r.id+"_q",r.q.prompt,"Hotspot: "+r.title)).join("")}
  ${Object.entries(Ci).flatMap(([r,a])=>a.filter(o=>o.type==="short").map(o=>xc(e,o.id,o.prompt,`Checkpoint ${r.slice(1)} challenge (${o.marks} marks)`))).join("")}
  <h2>Exam practice</h2>
  <table><thead><tr><th>Section</th><th>Answered</th><th>Marks</th></tr></thead><tbody>
  ${un.map(r=>{let a=r.questions.filter(c=>{var h;return(h=e.answers[c.id])==null?void 0:h.done}).length,o=r.questions.reduce((c,h)=>{var f;return c+((f=e.answers[h.id])!=null&&f.done&&e.answers[h.id].score||0)},0),l=r.questions.reduce((c,h)=>c+(h.marks||1),0);return`<tr><td>${Ft(r.title)}</td><td>${a}/${r.questions.length}</td><td>${o}/${l}</td></tr>`}).join("")}
  </tbody></table>
  ${un.flatMap(r=>r.questions.filter(a=>a.type==="short"||a.type==="extended").map(a=>xc(e,a.id,a.prompt,`${r.title} (${a.marks} marks)`))).join("")}
  <h2>Final expedition summary</h2><p><em>${Ft(xd)}</em></p><div class="pr-answer">${Ft(e.observations.summary||"")}</div>
  <p style="margin-top:20px;font-size:9pt">Written answers were self-assessed by the pupil against indicative marking points. Multiple-choice marks count first attempts.</p>`,s}function Tp(i){let e=document.getElementById("print-root");e.innerHTML=Ep(i),setTimeout(()=>window.print(),50)}function Ap(i){let e=`<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>Bloodstream Expedition report</title>
  <style>body{font-family:Arial,sans-serif;max-width:860px;margin:20px auto;padding:0 16px;line-height:1.5;color:#111}
  .pr-answer{border:1px solid #999;padding:6px 8px;white-space:pre-wrap;min-height:2em}table{border-collapse:collapse}td,th{border:1px solid #999;padding:3px 8px}
  .certificate{background:#fffdf6;border:10px double #b48a2c;padding:30px 40px;text-align:center;font-family:Georgia,serif;margin-bottom:30px}.certificate h1{color:#7a1018}
  .certificate .name{font-size:1.8rem;border-bottom:2px solid #b48a2c;display:inline-block;padding:0 30px}.badges-row span{border:1px solid #b48a2c;border-radius:999px;padding:2px 10px;margin:3px;display:inline-block}</style>
  </head><body>${Ep(i)}</body></html>`;try{let t=URL.createObjectURL(new Blob([e],{type:"text/html"})),n=_("a",{href:t,download:"bloodstream-expedition-report.html"});document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e3)}catch{Dt("Download is not available in this browser \u2013 use Print instead.","warn")}}function _c(i){let e=i.store.data,t=es(e);if(!t.ready){Dt(`Complete the tasks for the ${t.mode.name} expedition to unlock your certificate (see Badges for the list).`,"warn");return}let n=_("div",{},_("div",{html:gd(e)}),_("div",{class:"row"},_("button",{class:"btn primary",onclick:()=>{document.getElementById("print-root").innerHTML=gd(e),setTimeout(()=>window.print(),50)}},"Print certificate"),e.name?null:_("span",{class:"small muted"},"Add your name in Settings to personalise it.")));hn({title:"Expedition complete!",content:n,wide:!0})}var bc={A:{title:"Investigation A: Ventricular wall thickness",short:"Compare the walls of the right and left ventricles in cross-section."},B:{title:"Investigation B: Blood vessel adaptations",short:"Compare arteries, veins and capillaries using interactive cross-sections."},C:{title:"Investigation C: Coronary heart disease",short:"Narrow a coronary artery, observe the effect on oxygen supply, and compare stents and statins."}};function Rp(i){let e=_("div",{class:"grid2"},["A","B","C"].map(n=>_("div",{class:"card"},_("h3",{},bc[n].title,An(i.store.data,n)?" \u2713":""),_("p",{class:"small"},bc[n].short),_("button",{class:"btn primary",onclick:()=>{t.close(),Er(i,n)}},An(i.store.data,n)?"Revisit":"Start")))),t=hn({title:"Investigations",content:e})}function Er(i,e){let t={A:G_,B:X_,C:$_}[e],n=null,s=_("div",{class:"inv-layout"}),r=_("div",{class:"viewer"}),a=_("div",{class:"steps"});s.append(r,a);let o=hn({title:bc[e].title,content:s,wide:!0,onClose:()=>{n&&n.dispose(),i.renderPanel()}});try{n=new _r(r,{distance:e==="B"?8:7,reducedMotion:i.settings.get("reducedMotion")})}catch{r.append(_("p",{style:{padding:"12px"}},"The 3D model could not be displayed on this device, but you can still complete the activity using the information and data."))}t(i,n,a,o)}function _d(i,e,t){let n=_("textarea",{rows:3,"aria-label":t,placeholder:"I predict that\u2026 because\u2026"});n.value=i.store.inv(e).prediction||"";let s;return n.addEventListener("input",()=>{clearTimeout(s),s=setTimeout(()=>i.store.setInv(e,{prediction:n.value}),400)}),_("div",{class:"step active"},_("h4",{},"1. Predict"),_("p",{class:"small"},t),n)}function bd(i,e,t,n){let s=i.store.inv(e),r=t.map(([a,o])=>[a,o(s)]);n.innerHTML="",n.append(_("ul",{class:"checklist"},r.map(([a,o])=>_("li",{class:o?"done":""},_("span",{class:"tick"},o?"\u2713":""),a)))),r.every(a=>a[1])&&!s.done&&(i.store.setInv(e,{done:!0}),Dt(`${bc[e].title} complete!`,"badge")),i.store.inv(e).done&&n.append(_("p",{class:"saved"},"Investigation complete \u2013 recorded in your journal."))}var Xn=(i,e={})=>new ft({color:i,roughness:.6,side:Nt,...e});function G_(i,e,t){let s=new se(.7,0),r=1.65,a=.75,o=new se(-.55,.1),l=2.05,c=2.35,h=new _i,f=(w,C,R)=>{let N=Math.cos(R),k=Math.sin(R),H=N*w.x+k*w.y,L=w.x*w.x+w.y*w.y-C*C,F=H*H-L;return F<0?0:H+Math.sqrt(F)};for(let w=0;w<=160;w++){let C=w/160*Math.PI*2,R=Math.max(f(o,c,C),f(s,r,C));w===0?h.moveTo(Math.cos(C)*R,Math.sin(C)*R):h.lineTo(Math.cos(C)*R,Math.sin(C)*R)}let u=new zi;u.absarc(s.x,s.y,a,0,Math.PI*2,!0),h.holes.push(u);let d=[];for(let w=0;w<360;w++){let C=w/360*Math.PI*2,R=new se(o.x+Math.cos(C)*l,o.y+Math.sin(C)*l);R.distanceTo(s)>r&&d.push(R)}for(let w=359;w>=0;w--){let C=w/360*Math.PI*2,R=new se(s.x+Math.cos(C)*r,s.y+Math.sin(C)*r);R.distanceTo(o)<l&&C>Math.PI/2&&C<Math.PI*1.5&&d.push(R)}h.holes.push(new zi(d));let g=new pa(h,{depth:1.4,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2,curveSegments:48});g.translate(0,0,-.7);let v=new Oe(g,[Xn(14121848),Xn(8004132)]),m=new Et;m.add(v),m.rotation.x=-.9,e&&e.pivot.add(m);let p=(w,C)=>{let R=new yt;return R.position.set(w,C,.75),m.add(R),R},x={},M=(w,C,R)=>{let N=new Et,k=new Hi({color:16766282}),H=new ot().setFromPoints([new I(w,-.25,.8),new I(w,.25,.8),new I(w,0,.8),new I(C,0,.8),new I(C,-.25,.8),new I(C,.25,.8)]);N.add(new tr(H,k)),N.visible=!1,m.add(N);let L=new yt;return L.position.set((w+C)/2,.45,.8),N.add(L),{grp:N,labelObj:L,label:R}};x.rv=M(o.x-c,o.x-l,"Right ventricle wall \u2248 3\u20135 mm"),x.lv=M(s.x+a,s.x+r,"Left ventricle wall \u2248 8\u201312 mm"),e&&(e.addLabel("Left ventricle",p(s.x,s.y)),e.addLabel("Right ventricle",p(-2,.1)),e.addLabel("Septum",p(-.5,-.9)),Object.values(x).forEach(w=>{w.lab=e.addLabel(w.label,w.labelObj),w.lab.el.classList.add("hl")}),e.onFrame=()=>{let w=1-.04*Rt.V*Rt.amp;v.scale.set(w,w,1)});let b=_("div"),E=[["Prediction written",w=>!!(w.prediction||"").trim()],["Both walls measured",w=>w.mRV&&w.mLV],["Pressure data interpreted",()=>{var w;return!!((w=i.store.answer("invA_data"))!=null&&w.done)}],["Explanation self-assessed",()=>{var w;return!!((w=i.store.answer("invA_q"))!=null&&w.done)}]],S=()=>bd(i,"A",E,b),y=i.store.inv("A");y.mRV&&(x.rv.grp.visible=!0),y.mLV&&(x.lv.grp.visible=!0),t.append(_("p",{class:"small muted"},"Model: a slice across both ventricles, viewed from below. Proportions are simplified; the measurements given are typical approximate values for an adult heart."),_d(i,"A","Which ventricle do you think will have the thicker wall? Why?"),_("div",{class:"step"},_("h4",{},"2. Measure"),_("p",{class:"small"},"Rotate the model and use the virtual callipers on each ventricle wall."),_("div",{class:"row"},_("button",{class:"btn",onclick:()=>{x.rv.grp.visible=!0,i.store.setInv("A",{mRV:!0}),S()}},"Measure right ventricle wall"),_("button",{class:"btn",onclick:()=>{x.lv.grp.visible=!0,i.store.setInv("A",{mLV:!0}),S()}},"Measure left ventricle wall"))),_("div",{class:"step"},_("h4",{},"3. Interpret data"),En({id:"invA_data",type:"mcq",ao:"AO2",marks:1,prompt:"The table shows typical maximum pressures. Which conclusion is best supported by the data and your measurements?",figure:'<table class="data"><thead><tr><th>Chamber</th><th>Typical max pressure / mmHg</th><th>Wall thickness</th></tr></thead><tbody><tr><td>Right ventricle</td><td>25</td><td>\u2248 3\u20135 mm</td></tr><tr><td>Left ventricle</td><td>120</td><td>\u2248 8\u201312 mm</td></tr></tbody></table>',options:[{t:"The ventricle with the thicker wall produces the higher pressure",ok:!0,fb:"Correct \u2013 more muscle contracts with more force, producing higher pressure."},{t:"The left ventricle pumps more blood per beat than the right ventricle",ok:!1,fb:"Both ventricles pump the same volume per beat \u2013 otherwise blood would build up in one circuit. The difference is pressure."},{t:"Thicker walls mean slower heart rate",ok:!1,fb:"Both ventricles beat at the same rate."},{t:"The right ventricle needs no muscle",ok:!1,fb:"It is muscular, just less so."}]},i.store,{onDone:S})),_("div",{class:"step"},_("h4",{},"4. Explain"),En({id:"invA_q",type:"short",ao:"AO2",marks:3,prompt:"Explain why the left ventricle has a thicker muscular wall than the right ventricle.",points:["More muscle means it can contract with more force / generate higher pressure","The left ventricle pumps blood around the whole body (longer distance, more resistance)","The right ventricle only pumps blood to the nearby lungs; lower pressure avoids damaging the delicate lung capillaries"]},i.store,{onDone:S})),_("div",{class:"step"},_("h4",{},"Progress"),b)),S()}function W_(i,e,t,n,s=Math.PI*1.5){let r=new Et,a=Xn(n),o=new Oe(new xn(e,e,t,48,1,!0,0,s),a),l=new Oe(new xn(i,i,t,48,1,!0,0,s),a),c=new ma(i,e,48,1,0,s),h=new Oe(c,Xn(new Ce(n).multiplyScalar(1.15).getHex()));h.rotation.x=-Math.PI/2,h.position.y=t/2,h.rotation.z=0,h.rotation.set(-Math.PI/2,0,-Math.PI/2);let f=h.clone();f.position.y=-t/2;let u=d=>{let g=new Oe(new gs(e-i,t),a);return g.position.set(Math.sin(d)*(i+e)/2,0,Math.cos(d)*(i+e)/2),g.rotation.y=d+Math.PI/2,g};return r.add(o,l,h,f,u(0),u(s)),r}function q_(i){let e=new Et,t=[],n=2.6,s=(r,a,o,l)=>{let c=W_(r,a,n,o);e.add(c);let h=new yt;h.position.set(-((r+a)/2)*.72,n/2+.05,(r+a)/2*.72),e.add(h),t.push([l,h])};if(i==="artery"){s(.45,.5,15914704,"Smooth lining (endothelium)"),s(.5,1.05,12601422,"Thick muscle & elastic fibres"),s(1.05,1.25,14268826,"Tough outer layer");let r=new yt;r.position.set(0,-n/2-.25,0),e.add(r),t.push(["Narrow lumen",r])}else if(i==="vein"){s(.95,1,15914704,"Smooth lining"),s(1,1.12,11555930,"Thin muscle & elastic layer"),s(1.12,1.28,14268826,"Outer layer");let r=Xn(15779008,{transparent:!0,opacity:.9});for(let l of[0,Math.PI]){let c=new Oe(new bn(.94,24,10,l,Math.PI,0,Math.PI/2),r);c.scale.set(1,.9,1),c.position.y=.1,e.add(c)}let a=new yt;a.position.set(0,.6,0),e.add(a),t.push(["Valve flaps",a]);let o=new yt;o.position.set(0,-n/2-.25,0),e.add(o),t.push(["Wide lumen",o])}else{s(.32,.38,15245480,"Wall one cell thick");let r=new Oe(Ua(.28,24,10),Xn(10098720));r.rotation.x=.3,e.add(r);let a=new yt;a.position.set(0,0,.5),e.add(a),t.push(["Red blood cell (single file)",a]);let o=new yt;o.position.set(0,-n/2-.25,0),e.add(o),t.push(["Capillary \u2013 drawn far larger than real scale",o])}return e.rotation.z=Math.PI/2,{g:e,labels:t}}function X_(i,e,t){let s={},r=null,a=f=>{if(e){if(e.clearLabels(),Object.values(s).forEach(u=>{u.g.visible=!1}),f==="compare")["artery","vein","capillary"].forEach((u,d)=>{let g=s[u];g.g.visible=!0,g.g.position.set(0,2.6-d*2.6,0),g.g.scale.setScalar(u==="capillary"?1:.9)}),e.addLabel("Artery",s.artery.g,new I(-2.3,0,0)),e.addLabel("Vein",s.vein.g,new I(-2.3,0,0)),e.addLabel("Capillary (enlarged)",s.capillary.g,new I(-2.3,0,0)),e.dist=11;else{let u=s[f];u.g.visible=!0,u.g.position.set(0,0,0),u.g.scale.setScalar(f==="capillary"?2.6:1.4),u.labels.forEach(([g,v])=>e.addLabel(g,v)),e.dist=8;let d={...i.store.inv("B").seen||{}};d[f]=!0,i.store.setInv("B",{seen:d}),h()}r=f,o.querySelectorAll("button").forEach(u=>u.setAttribute("aria-pressed",String(u.dataset.t===f)))}};e&&(["artery","vein","capillary"].forEach(f=>{s[f]=q_(f),e.pivot.add(s[f].g)}),e.onFrame=()=>{let f=s.artery.g,u=1+.05*Rt.P*Rt.amp,d=r==="artery"?1.4:.9;f.scale.set(d,d*u,d*u)});let o=_("div",{class:"vessel-tabs seg",role:"group","aria-label":"Choose a vessel"},...[["artery","Artery"],["vein","Vein"],["capillary","Capillary"],["compare","Compare all"]].map(([f,u])=>_("button",{"data-t":f,onclick:()=>a(f)},u))),l=_("div"),c=[["Prediction written",f=>!!(f.prediction||"").trim()],["Examined all three vessels",f=>f.seen&&f.seen.artery&&f.seen.vein&&f.seen.capillary],["Matching task complete",()=>{var f;return!!((f=i.store.answer("invB_match"))!=null&&f.done)}],["Explanation self-assessed",()=>{var f;return!!((f=i.store.answer("invB_q"))!=null&&f.done)}]],h=()=>bd(i,"B",c,l);t.append(_("p",{class:"small muted"},"Cut-away models: a quarter of each vessel wall is removed so you can see the layers. Sizes are simplified and not to scale."),_d(i,"B","Predict which vessel will have the thickest wall and which will have the thinnest. Explain why."),_("div",{class:"step"},_("h4",{},"2. Examine each vessel"),o,_("p",{class:"small"},"Watch the artery: its wall stretches with each pulse and then recoils.")),_("div",{class:"step"},_("h4",{},"3. Relate structure to function"),En({id:"invB_match",type:"match",ao:"AO2",marks:6,prompt:"Which vessel does each adaptation belong to, and why? Choose the vessel for each feature.",choices:["Artery","Vein","Capillary"],pairs:[{left:"Thick muscular, elastic wall \u2013 withstands high pressure",answer:"Artery"},{left:"Elastic fibres recoil to keep blood flowing between beats",answer:"Artery"},{left:"Valves prevent backflow at low pressure",answer:"Vein"},{left:"Wide lumen lets blood return easily",answer:"Vein"},{left:"Wall one cell thick \u2013 short diffusion distance",answer:"Capillary"},{left:"Narrow lumen \u2013 cells pass close to the wall",answer:"Capillary"}]},i.store,{onDone:h})),_("table",{class:"compare"},_("thead",{},_("tr",{},_("th",{},""),_("th",{},"Artery"),_("th",{},"Vein"),_("th",{},"Capillary"))),_("tbody",{},_("tr",{},_("th",{},"Direction"),_("td",{},"Away from heart"),_("td",{},"Towards heart"),_("td",{},"Links arterioles to venules")),_("tr",{},_("th",{},"Pressure"),_("td",{},"High, pulsing"),_("td",{},"Low"),_("td",{},"Low")),_("tr",{},_("th",{},"Wall"),_("td",{},"Thick, muscular, elastic"),_("td",{},"Thin"),_("td",{},"One cell thick")),_("tr",{},_("th",{},"Lumen"),_("td",{},"Narrow"),_("td",{},"Wide"),_("td",{},"Very narrow")),_("tr",{},_("th",{},"Valves"),_("td",{},"No (except at heart exits)"),_("td",{},"Yes"),_("td",{},"No")))),_("div",{class:"step"},_("h4",{},"4. Explain"),En({id:"invB_q",type:"short",ao:"AO2",marks:3,prompt:"Explain how the structure of a capillary is related to its function.",points:["Walls are one cell thick / thin","giving a short diffusion distance for substances such as oxygen and glucose to diffuse into cells (and carbon dioxide out)","Narrow lumen / huge numbers give a large surface area and bring blood close to every cell"]},i.store,{onDone:h})),_("div",{class:"step"},_("h4",{},"Progress"),l)),a("artery"),h()}function $_(i,e,t){let s=i.world,r=s.narrowing,a=s.stent,o=!1,l,c,h,f,u=[],d,g=1,v=7;if(e){let $=new Oe(new xn(g+.12,g+.12,v,40,1,!0,Math.PI/2,Math.PI),Xn(11882586));$.rotation.z=Math.PI/2,e.pivot.add($);let V=new Oe(new xn(g,g,v,40,1,!0,Math.PI/2,Math.PI),Xn(13135996));V.rotation.z=Math.PI/2,e.pivot.add(V),l=new Oe(new bn(1,32,16),Xn(15254634,{roughness:.4,emissive:2759168})),e.pivot.add(l),c=new Oe(new xn(g*.93,g*.93,2.8,16,6,!0),new ft({color:13687008,metalness:.8,roughness:.3,wireframe:!0})),c.rotation.z=Math.PI/2,e.pivot.add(c),d=Xn(12079192,{side:Ln}),h=new Oe(new ei(1.6,2.6,2.6),d),h.position.set(v/2+1,0,0),e.pivot.add(h);let G=70;f=new yi(Ua(.17,18,8),Xn(13114920),G),e.pivot.add(f);for(let ue=0;ue<G;ue++)u.push({x:-v/2+Math.random()*v,y:Math.random()*1.6-.8,z:-Math.random()*.8,rot:Math.random()*6,on:!0});e.addLabel("Fatty plaque",l,new I(0,.3,.3)),e.addLabel("Coronary artery (cut open)",$,new I(-2.5,1.3,0)),e.addLabel("Cardiac muscle supplied by this artery",h,new I(0,1.6,0));let W=e.addLabel("Stent",c,new I(0,-1.2,.4));e.rotY=.15,e.rotX=-.25,e.dist=9;let ae=new at,Ee=new Ut,Z=new I(1,1,1),re=new I;e.onFrame=ue=>{let _e=a?Math.min(r,.12):r,ce=2*_e;l.scale.set(1.5,Math.max(.001,ce),.95),l.position.set(0,-g,-.05),l.visible=_e>.01,c.visible=a,W.visible=a;let ke=s.flowFactor();u.forEach((Je,He)=>{let Ye=-g+(Math.abs(Je.x)<1.5?ce*Math.sqrt(Math.max(0,1-(Je.x/1.5)**2)):0),je=Math.max(.12,(g-Ye)/(2*g));Je.x+=ue*2.2*ke*Math.min(4,.5/je),Je.x>v/2&&(Je.x=-v/2,Je.on=Math.random()<.15+.85*ke,Je.y=Math.random());let ne=Ye+.18+(g-.18-Ye-.18)*Je.y;Je.rot+=ue*2,re.set(Je.x,Math.min(g-.2,ne),Je.z),Ee.setFromEuler(new zn(Je.rot,Je.rot*.7,0)),Z.setScalar(Je.on?1:1e-4),ae.compose(re,Ee,Z),f.setMatrixAt(He,ae)}),f.instanceMatrix.needsUpdate=!0}}let m=$=>{let V=_("div"),G=_("span",{class:"small"});return{row:_("div",{class:"meter-row"},_("span",{},$),_("div",{class:"meter"},V),G),bar:V,val:G}},p=m("Blood flow"),x=m("O\u2082 supply to muscle"),M=m("O\u2082 demand"),b=_("p",{role:"status","aria-live":"polite"}),E=$=>$>.85?"normal":$>.6?"slightly reduced":$>.35?"reduced":$>.12?"greatly reduced":"severely reduced",S=_("input",{type:"range",min:0,max:90,step:1,value:Math.round(r*100),"aria-label":"Degree of narrowing (percent of diameter)"}),y=_("strong",{},`${Math.round(r*100)}%`),w=()=>{let $=s.flowFactor(),V=o?.85:.45,G=$;p.bar.style.width=$*100+"%",p.bar.style.background=$>.6?"#4fd1c5":$>.3?"#f6c453":"#ff8a80",p.val.textContent=E($),x.bar.style.width=G*100+"%",x.bar.style.background=G>=V?"#7ee0a1":"#ff8a80",x.val.textContent=E(G),M.bar.style.width=V*100+"%",M.bar.style.background="#8fb8ff",M.val.textContent=o?"high (exercise)":"resting";let W=G<V;b.textContent=W?G<.2?"Heart muscle is severely short of oxygen. If blood supply stops completely, muscle cells can be damaged or die \u2013 a heart attack.":"Supply is lower than demand: the heart muscle is short of oxygen. This can cause chest pain (angina), especially during exercise.":"Oxygen supply meets demand. At rest, flow is often maintained until narrowing becomes severe.",d&&d.color.setHex(12079192).lerp(new Ce(4862024),Math.max(0,Math.min(1,(V-G)/V*1.6))),y.textContent=`${Math.round(r*100)}%`,R.textContent=a?"Remove stent":"Fit a stent",N.setAttribute("aria-pressed",String(!o)),k.setAttribute("aria-pressed",String(o))},C;S.addEventListener("input",()=>{r=Number(S.value)/100,clearTimeout(C),C=setTimeout(()=>s.setNarrowing(r),120),s.narrowing=r,w(),r>=.7&&!i.store.inv("C").severe&&(i.store.setInv("C",{severe:!0}),B())});let R=_("button",{class:"btn",onclick:()=>{a=!a,s.setStent(a),a&&(i.store.setInv("C",{stentTried:!0}),B()),w()}},"Fit a stent"),N=_("button",{onclick:()=>{o=!1,w()}},"At rest"),k=_("button",{onclick:()=>{o=!0,i.store.setInv("C",{exercised:!0}),w(),B()}},"Exercising"),H=_("div",{class:"small"}),L=()=>{let $=Math.round(r*100),V=Math.min(90,$+25),G=Math.min(90,$+8);H.innerHTML="",H.append(_("p",{},`Illustrative 10-year projection from ${$}% narrowing:`),_("div",{class:"meter-row"},_("span",{},"No statins"),_("div",{class:"meter"},_("div",{style:{width:V/.9+"%",background:"#ff8a80"}})),_("span",{},`\u2248 ${V}%`)),_("div",{class:"meter-row"},_("span",{},"With statins"),_("div",{class:"meter"},_("div",{style:{width:G/.9+"%",background:"#7ee0a1"}})),_("span",{},`\u2248 ${G}%`)),_("p",{},"Statins lower blood cholesterol, which slows the rate at which fatty material is deposited. They do not remove existing plaque or work instantly. These numbers are invented to illustrate the idea, not real patient data.")),i.store.setInv("C",{statinSim:!0}),B()},F=_("div"),z=[["Prediction written",$=>!!($.prediction||"").trim()],["Explored severe narrowing (70% or more)",$=>$.severe],["Compared rest and exercise",$=>$.exercised],["Tried a stent",$=>$.stentTried],["Ran the statin simulation",$=>$.statinSim],["Evaluation self-assessed",()=>{var $;return!!(($=i.store.answer("invC_q"))!=null&&$.done)}]],B=()=>bd(i,"C",z,F);t.append(_("div",{class:"disclaimer"},_("strong",{},"Simplified biological model. "),"This simulation shows qualitative trends only. It is not clinically validated and cannot predict what would happen to a real patient."),_d(i,"C","Predict what will happen to the oxygen supply to the heart muscle as the coronary artery becomes narrower."),_("div",{class:"step"},_("h4",{},"2. Narrow the artery"),_("label",{},"Degree of narrowing: ",y),S,_("div",{class:"row"},_("div",{class:"seg",role:"group","aria-label":"Activity level"},N,k)),p.row,x.row,M.row,b,_("p",{class:"small muted"},"The plaque in the 3D expedition changes too \u2013 visit the coronary artery to see it from inside.")),_("div",{class:"step"},_("h4",{},"3. Treatments"),_("div",{class:"row"},R,_("button",{class:"btn",onclick:L},"Statins: simulate 10 years")),H,_("table",{class:"compare",style:{marginTop:"8px"}},_("thead",{},_("tr",{},_("th",{},""),_("th",{},"Stent"),_("th",{},"Statins"))),_("tbody",{},_("tr",{},_("th",{},"How it works"),_("td",{},"Mesh tube holds the narrowed artery open"),_("td",{},"Drug lowers blood cholesterol, slowing fatty deposits")),_("tr",{},_("th",{},"Speed"),_("td",{},"Immediate"),_("td",{},"Slow, long-term")),_("tr",{},_("th",{},"Advantages"),_("td",{},"Restores blood flow quickly; recovery is usually fast"),_("td",{},"No surgery; reduces risk throughout the body")),_("tr",{},_("th",{},"Disadvantages"),_("td",{},"Surgical procedure with risks (e.g. infection, blood clots); artery can narrow again"),_("td",{},"Must be taken regularly, often for life; possible side effects; does not remove existing plaque"))))),_("div",{class:"step"},_("h4",{},"4. Evaluate"),En({id:"invC_q",type:"short",ao:"AO3",marks:4,prompt:"A doctor is deciding whether to treat a patient with a stent or statins. Evaluate the two treatments.",points:["Stent restores blood flow immediately / statins act slowly","Stent needs surgery with risks such as infection or blood clots; statins avoid surgery","Statins must be taken long term and may have side effects; they slow further build-up but do not remove plaque","A justified conclusion, e.g. stent for a severe narrowing now, statins to reduce future risk (or both)"]},i.store,{onDone:B})),_("div",{class:"step"},_("h4",{},"Progress"),F)),w(),B()}var Oa={"aerobic respiration":"aer\xB7o\xB7bic res\xB7pi\xB7ra\xB7tion",alveolus:"al\xB7ve\xB7o\xB7lus",aorta:"ay\xB7or\xB7ta",artery:"ar\xB7ter\xB7y","atrioventricular valve":"ay\xB7tree\xB7o\xB7ven\xB7tric\xB7u\xB7lar valve",atrium:"ay\xB7tree\xB7um",biconcave:"bi\xB7con\xB7cave",capillary:"ca\xB7pil\xB7lar\xB7y","cardiac muscle":"car\xB7di\xB7ac mus\xB7cle",cholesterol:"cho\xB7les\xB7ter\xB7ol","concentration gradient":"con\xB7cen\xB7tra\xB7tion gra\xB7di\xB7ent","coronary artery":"cor\xB7on\xB7ar\xB7y ar\xB7ter\xB7y","coronary heart disease":"cor\xB7on\xB7ar\xB7y heart dis\xB7ease",deoxygenated:"de\xB7ox\xB7y\xB7gen\xB7at\xB7ed",diffusion:"dif\xB7fu\xB7sion","double circulatory system":"dou\xB7ble cir\xB7cu\xB7la\xB7tor\xB7y sys\xB7tem",haemoglobin:"hae\xB7mo\xB7glo\xB7bin",lumen:"loo\xB7men",oxygenated:"ox\xB7y\xB7gen\xB7at\xB7ed",oxyhaemoglobin:"ox\xB7y\xB7hae\xB7mo\xB7glo\xB7bin",pacemaker:"pace\xB7mak\xB7er",pathogen:"path\xB7o\xB7gen",phagocytosis:"phag\xB7o\xB7cy\xB7to\xB7sis",plasma:"plas\xB7ma",platelet:"plate\xB7let","pulmonary artery":"pul\xB7mon\xB7ar\xB7y ar\xB7ter\xB7y","pulmonary circulation":"pul\xB7mon\xB7ar\xB7y cir\xB7cu\xB7la\xB7tion","pulmonary vein":"pul\xB7mon\xB7ar\xB7y vein","semilunar valve":"sem\xB7i\xB7loo\xB7nar valve",septum:"sep\xB7tum",statin:"stat\xB7in","systemic circulation":"sys\xB7tem\xB7ic cir\xB7cu\xB7la\xB7tion","vena cava":"vee\xB7na kay\xB7va",ventricle:"ven\xB7tri\xB7cle",endothelium:"en\xB7do\xB7thee\xB7li\xB7um","chordae tendineae":"cor\xB7dee ten\xB7din\xB7ee\xB7ee"},Cp={c1:{starters:["The vein wall was\u2026","The valve opened when\u2026","The valve closed when\u2026","This prevents\u2026"],ideas:["Veins carry blood towards the heart at low pressure.","Many veins, especially in the legs, have valves that prevent backflow.","Squeezing by the surrounding muscles helps push blood towards the heart.","The vena cava is the largest vein and returns blood to the right atrium."]},c2:{starters:["The atrium wall was\u2026","I found the pacemaker cells in\u2026","They control\u2026"],ideas:["The atria have thin walls because they only pump blood a short distance, into the ventricles.","A group of cells in the right atrium wall acts as the natural pacemaker and controls the resting heart rate."]},c3:{starters:["At the entrance of the ventricle, the valve\u2026","When the ventricle contracted\u2026","The pulmonary valve\u2026"],ideas:["The tricuspid valve closes when the ventricle contracts, preventing backflow into the atrium.","The pulmonary (semilunar) valve opens to let blood into the pulmonary artery, then closes to stop it flowing back."]},c4:{starters:["With each heartbeat the wall\u2026","This is an artery because\u2026","The blood here is\u2026"],ideas:["Arteries carry blood away from the heart; veins carry blood towards it \u2013 whatever the oxygen content.","Thick, muscular and elastic walls withstand and smooth out the high pressure."]},c5:{starters:["The alveoli were arranged\u2026","The capillary wall was\u2026","The red blood cells changed from\u2026 to\u2026"],ideas:["Oxygen diffuses from the air in the alveoli into the blood; carbon dioxide diffuses the other way.","Adaptations: large surface area, thin walls (short diffusion distance), good blood supply and ventilation maintain the concentration gradient."]},c6:{starters:["Compared with the pulmonary artery, the blood here\u2026","This is a vein because\u2026"],ideas:["The pulmonary vein carries oxygenated blood towards the heart, so it is a vein.","It returns blood to the left atrium."]},c7:{starters:["The left ventricle wall was\u2026 than the right because\u2026","The septum\u2026"],ideas:["The left ventricle has a thicker muscular wall so it produces higher pressure, needed to overcome the greater resistance of the systemic circulation.","The septum separates the left and right sides, so oxygenated and deoxygenated blood do not mix."]},c8:{starters:["The coronary artery branches from\u2026","The plaque made the lumen\u2026","This means the heart muscle\u2026"],ideas:["The coronary arteries branch from the aorta and are part of the systemic circulation; they supply the heart muscle with oxygenated blood.","In coronary heart disease, fatty material builds up inside the coronary arteries, narrowing them and reducing the flow of blood, so less oxygen reaches the heart muscle.","Stents keep arteries open; statins reduce blood cholesterol."]},c9:{starters:["The red blood cells passed through\u2026","Oxygen and glucose moved from\u2026 to\u2026","Carbon dioxide moved from\u2026 to\u2026"],ideas:["Capillary walls are a single layer of thin endothelial cells, giving a short diffusion distance.","Oxygen and glucose diffuse from the blood to the muscle cells; carbon dioxide diffuses from the cells into the blood.","Blood then flows into venules and veins and returns to the heart."]}};var Ip=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Y_=new RegExp("\\b("+Object.keys(Ts).sort((i,e)=>e.length-i.length).map(i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")(s|es)?\\b","gi");function Pp(i){return Ip(i).replace(Y_,(e,t)=>{let n=t.toLowerCase();return`<mark class="kw" tabindex="0" title="${Ip(Ts[n]||"")}">${e}</mark>`})}var Z_={ft_valve:i=>i.scene&&"I recorded the leg-vein valve both open and closed.",ft_pacemaker:i=>i.scene&&"I located the natural pacemaker in the wall of the right atrium.",ft_wall:i=>[i.rv&&"Right ventricle wall reading: 3\u20135 mm.",i.lv&&"Left ventricle wall reading: 10\u201315 mm."].filter(Boolean).join(" "),ft_flow:i=>i.scene&&"I turned to face the direction of flow in the pulmonary artery: away from the heart, towards the lungs.",ft_coronary:i=>[i.healthy&&"I viewed the coronary artery healthy (little or no plaque).",i.narrow&&"I viewed it narrowed by 70% or more."].filter(Boolean).join(" "),ft_capillary:i=>i.scene&&"I watched red blood cells pass in single file through a capillary in muscle."},vd={c1:"Describe the vein wall and lumen. What did the valve do, and why is it needed?",c2:"What did you notice about the wall of the atrium? Where are the pacemaker cells?",c3:"Describe the valves you saw at the entrance and exit of the right ventricle. When did each one close?",c4:"How did the pulmonary artery wall behave with each heartbeat? Why is it an artery even though the blood is deoxygenated?",c5:"Describe how the alveoli and capillaries are arranged. What happened to the colour of the red blood cells?",c6:"Compare the blood here with the blood in the pulmonary artery. Why is the pulmonary vein a vein?",c7:"How did the left ventricle compare with the right ventricle? What does the septum do?",c8:"Describe the opening of the coronary artery and the plaque you found. How might it affect the heart?",c9:"Describe the exchange of substances between capillaries and muscle cells. Where does the blood go next?"},yd=[{id:"p1",q:"Which chamber of the heart do you predict will have the thickest muscular wall? Explain your prediction."},{id:"p2",q:"Predict how blood will change as it passes through the capillaries in the lungs."},{id:"p3",q:"Predict what will happen to heart muscle if one of its coronary arteries becomes narrowed."}],xd="Summarise the journey of a red blood cell from the vena cava all the way round and back again. Name each chamber, vessel and valve, and say where oxygen is picked up and released.",J_={"Vena cava":["h_vena_cava"],"Right atrium":["h_ra"],"Right ventricle":["h_rv"],"Pulmonary artery":["h_pa"],"Pulmonary vein":["h_pv"],"Left atrium":["h_la"],"Left ventricle":["h_lv"],Aorta:["h_aorta"],Septum:["h_septum"],Valves:["h_tricuspid","h_pulm_valve","h_bicuspid","h_aortic_valve"],"Coronary artery":["h_coronary","h_coronary_opening"],"Pacemaker cells":["h_pacemaker"]};function K_(i){let e=n=>(J_[n]||[]).some(s=>i[s])?n:"?",t=(n,s,r,a,o,l="start")=>`<line x1="${n}" y1="${s}" x2="${r}" y2="${a}" stroke="#9fb3c8" stroke-width="1"/><circle cx="${n}" cy="${s}" r="2.5" fill="#fff"/><text x="${r+(l==="end"?-4:4)}" y="${a+4}" fill="${e(o)==="?"?"#7e8fa0":"#eef3f7"}" font-size="12" text-anchor="${l}">${e(o)}</text>`;return`<svg viewBox="0 0 460 330" class="diagram" role="img" aria-label="Labelled diagram of the heart. Labels appear when you discover each structure.">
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
  </svg>`}function j_(){return`<svg viewBox="0 0 420 300" class="diagram" role="img" aria-label="Double circulation diagram: heart to lungs and back (pulmonary circuit), heart to body and back (systemic circuit)">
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
  </svg>`}function wc(i,e,t,n=4,s=""){let r=_("textarea",{rows:n,placeholder:s,"aria-label":s||"Your response"});r.value=i.data[e][t]||"";let a;return r.addEventListener("input",()=>{clearTimeout(a),a=setTimeout(()=>i.setText(e,t,r.value),300)}),r.addEventListener("blur",()=>i.setText(e,t,r.value)),r}function Lp(i,e="observations"){let t=i.store,n=t.data,s=[["observations","Observations"],["diagrams","Diagrams"],["vocab","Vocabulary"],["tasks","Tasks"],["predictions","Predictions"],["responses","My responses"],["exam","Exam practice"],["summary","Summary & export"]],r=_("div",{class:"tabs",role:"tablist"}),a=_("div",{role:"tabpanel"}),o=h=>{[...r.children].forEach(f=>f.setAttribute("aria-selected",String(f.dataset.k===h))),a.innerHTML="",a.append(l[h]()),a.setAttribute("aria-label",s.find(f=>f[0]===h)[1])};s.forEach(([h,f])=>r.append(_("button",{role:"tab","data-k":h,onclick:()=>o(h)},f)));let l={observations(){let h=_("div",{});h.append(_("p",{class:"small muted"},"Each checkpoint has two parts: ",_("span",{class:"src-tag collected"},"Collected information")," (facts from the hotspots you discovered) and ",_("span",{class:"src-tag own"},"My own observations")," (what you saw and recorded yourself). Highlighted words are key vocabulary \u2013 hover or focus for the definition."));let f=_("div",{class:"grid2"});return h.append(f),dn.forEach(u=>{let d=Ii(t.data,u.id),g=Ot.filter(M=>u.stops.includes(M.stop)&&t.data.hotspots[M.id]),v=Cp[u.id],m=wc(t,"observations",u.id,3,"My observations\u2026"),p=Es.filter(M=>M.stops.some(b=>u.stops.includes(b))).map(M=>Z_[M.id]((t.data.fieldTasks||{})[M.id]||{})).filter(Boolean),x=_("div",{class:"card obs-card"},_("h3",{},`${u.n}. ${u.title} `,_("span",{class:`status-pill ${d.complete?"ok":"todo"}`},d.complete?"complete":d.visited?"in progress":"not visited")),_("details",{class:"more collected-box",open:g.length>0&&g.length<=3},_("summary",{},_("span",{class:"src-tag collected"},"Collected information"),` ${g.length}/${d.total} discoveries`),g.length?_("ul",{class:"disc-list small"},g.map(M=>_("li",{},_("strong",{},M.title+": "),_("span",{html:Pp(M.sf)})))):_("p",{class:"small muted"},"No discoveries recorded yet.")),_("div",{class:"own-box"},_("p",{class:"small",style:{margin:"6px 0 4px"}},_("span",{class:"src-tag own"},"My own observations")),p.length?_("ul",{class:"small ft-lines"},p.map(M=>_("li",{},"\u{1F52C} ",M))):null,_("label",{class:"small"},vd[u.id]),v?_("div",{class:"starters",role:"group","aria-label":"Sentence starters"},_("span",{class:"small muted"},"Sentence starters: "),v.starters.map(M=>_("button",{class:"chip-btn",type:"button",onclick:()=>{m.value=(m.value?m.value.replace(/\s*$/," "):"")+M+" ",m.focus(),t.setText("observations",u.id,m.value)}},M))):null,m,v?_("details",{class:"more"},_("summary",{},"Help me explain (key ideas)"),_("ul",{class:"small"},v.ideas.map(M=>_("li",{html:Pp(M)})))):null));f.append(x)}),h},diagrams(){return _("div",{class:"grid2"},_("div",{class:"card"},_("h3",{},"The heart"),_("div",{html:K_(t.data.hotspots)})),_("div",{class:"card"},_("h3",{},"The double circulatory system"),_("div",{html:j_()}),_("p",{class:"small"},"Arteries carry blood AWAY from the heart; veins carry blood TOWARDS the heart \u2013 whatever its oxygen content.")))},vocab(){let h=new Set(Ot.filter(g=>t.data.hotspots[g.id]).flatMap(g=>g.vocab)),f=Object.keys(Ts).sort(),u=!!i.settings.get("syllables"),d=_("label",{class:"small row",style:{gap:"6px"}},_("input",{type:"checkbox",class:"switch",checked:u,onchange:g=>{i.settings.set("syllables",g.target.checked),o("vocab")}}),"Show syllable breakdowns (helps with saying and spelling)");return _("div",{},_("p",{class:"muted"},`${f.filter(g=>h.has(g)).length} of ${f.length} terms collected. Discover hotspots to unlock more.`),d,_("div",{class:"vocab-grid"},f.map(g=>h.has(g)?_("div",{class:"vocab-item"},_("strong",{},g),u&&Oa[g]?_("span",{class:"syl"},` (${Oa[g]})`):null,_("br"),_("span",{class:"small"},Ts[g])):_("div",{class:"vocab-item locked"},_("strong",{},g),u&&Oa[g]?_("span",{class:"syl"},` (${Oa[g]})`):null,_("br"),_("span",{class:"small"},"Not yet discovered")))))},tasks(){let h=(u,d)=>_("li",{class:u?"done":""},_("span",{class:"tick"},u?"\u2713":""),d),f=_("ul",{class:"checklist"});return Tt.forEach((u,d)=>f.append(h(!!t.data.visited[d],`Visit stop ${d+1}: ${u.name}`))),dn.forEach(u=>{let d=Ii(t.data,u.id);f.append(h(d.found===d.total,`Discover all hotspots at checkpoint ${u.n} (${d.found}/${d.total})`)),f.append(h(mn(t.data,u.id),`Complete the checkpoint ${u.n} challenge`))}),Es.forEach(u=>{var d,g;return f.append(h(!!((d=(t.data.fieldTasks||{})[u.id])!=null&&d.scene&&((g=t.data.answers[u.q.id])!=null&&g.done)),`Field task: ${u.title}`))}),["A","B","C"].forEach(u=>f.append(h(An(t.data,u),`Complete Investigation ${u}`))),un.forEach(u=>f.append(h(Mr(t.data,u),`Exam practice ${u.title}`))),f.append(h(!!(t.data.observations.summary||"").trim(),"Write your final expedition summary")),_("div",{},_("p",{class:"muted"},"Completed tasks are ticked automatically."),f)},predictions(){let h=_("div",{});return h.append(_("p",{class:"muted"},"Scientists make predictions before investigating. Write yours, then come back after the expedition and reflect: were you right?")),yd.forEach(f=>h.append(_("div",{class:"card",style:{marginBottom:"10px"}},_("h3",{},f.q),wc(t,"predictions",f.id,3,"My prediction\u2026"),_("label",{class:"small muted"},"After the expedition \u2013 was your prediction supported? Explain."),wc(t,"predictions",f.id+"_r",2,"My reflection\u2026")))),["A","B","C"].forEach(f=>{let u=t.inv(f);h.append(_("div",{class:"card",style:{marginBottom:"10px"}},_("h3",{},`Investigation ${f} prediction`),_("p",{},u.prediction?u.prediction:_("span",{class:"muted"},"Not written yet.")),_("button",{class:"btn small",onclick:()=>Er(i,f)},`Open Investigation ${f}`)))}),h},responses(){let h=_("div",{}),f=[...Ot.filter(d=>d.q.type==="short").map(d=>({id:d.id+"_q",prompt:d.q.prompt,src:`Hotspot: ${d.title}`})),...Object.entries(Ci).flatMap(([d,g])=>g.filter(v=>v.type==="short").map(v=>({id:v.id,prompt:v.prompt,src:`Checkpoint ${d.slice(1)} challenge`,marks:v.marks}))),...un.flatMap(d=>d.questions.filter(g=>g.type==="short"||g.type==="extended").map(g=>({id:g.id,prompt:g.prompt,src:`Exam practice ${d.title}`,marks:g.marks})))],u=!1;return f.forEach(d=>{let g=t.data.answers[d.id];!g||!(g.text||"").trim()||(u=!0,h.append(_("div",{class:"card",style:{marginBottom:"8px"}},_("p",{class:"small muted",style:{margin:0}},d.src),_("p",{style:{margin:"4px 0"}},_("strong",{},d.prompt)),_("p",{style:{whiteSpace:"pre-wrap"}},g.text),g.done?_("span",{class:"status-pill ok"},`Self-assessed: ${g.score}${g.max?" / "+g.max:""}`):_("span",{class:"status-pill todo"},"Not yet self-assessed"))))}),["A","B","C"].forEach(d=>{let g=t.inv(d);g.explanation&&(u=!0,h.append(_("div",{class:"card",style:{marginBottom:"8px"}},_("p",{class:"small muted",style:{margin:0}},`Investigation ${d}`),_("p",{style:{whiteSpace:"pre-wrap"}},g.explanation))))}),u||h.append(_("p",{class:"muted"},"Your written answers will appear here as you complete hotspot questions, challenges, investigations and exam practice.")),h},exam(){let h=_("div",{}),f=_("p",{class:"muted"}),u=()=>{let d=un.flatMap(p=>p.questions),g=d.reduce((p,x)=>p+(t.data.answers[x.id]&&t.data.answers[x.id].done&&t.data.answers[x.id].score||0),0),v=d.reduce((p,x)=>p+(x.marks||1),0),m=d.filter(p=>{var x;return(x=t.data.answers[p.id])==null?void 0:x.done}).length;f.textContent=`Answered ${m} of ${d.length} questions \xB7 Score so far ${g} / ${v}. Multiple-choice marks count first attempts only; written answers are self-assessed.`};return u(),h.append(_("p",{},"Original AQA-style questions covering the whole expedition. AO1 = knowledge, AO2 = application, AO3 = analysis and evaluation."),f),un.forEach(d=>{h.append(_("h3",{},d.title)),d.questions.forEach(g=>h.append(En(g,t,{onDone:u})))}),h},summary(){let h=Sr(t.data),f=Qi.filter(d=>t.data.badges[d.id]),u=es(t.data);return _("div",{},_("div",{class:"grid2"},_("div",{class:"card"},_("h3",{},`Expedition progress: ${h.pct}%`),_("p",{class:"small muted"},`${u.mode.name} expedition (${u.mode.time}). Change the length in Settings.`),_("ul",{class:"small"},_("li",{},`Stops visited: ${Tt.filter((d,g)=>t.data.visited[g]).length} / ${Tt.length}`),_("li",{},`Hotspots discovered: ${Ot.filter(d=>t.data.hotspots[d.id]).length} / ${Ot.length}`),_("li",{},`Checkpoint challenges: ${dn.filter(d=>mn(t.data,d.id)).length} / 9`),_("li",{},`Investigations: ${["A","B","C"].filter(d=>An(t.data,d)).length} / 3`),_("li",{},`Exam sections: ${un.filter(d=>Mr(t.data,d)).length} / ${un.length}`),_("li",{},`Badges: ${f.length?f.map(d=>d.name).join(", "):"none yet"}`))),_("div",{class:"card"},_("h3",{},"Export your journal"),_("p",{class:"small"},"Create a printable report of your observations, predictions, answers and badges \u2013 print it or save it as a PDF to hand in."),_("div",{class:"row"},_("button",{class:"btn primary",onclick:()=>Tp(i)},"Print / save as PDF"),_("button",{class:"btn",onclick:()=>Ap(i)},"Download report (HTML)")),_("div",{class:"row"},_("button",{class:"btn",disabled:!u.ready,onclick:()=>_c(i)},u.ready?"View certificate":`Certificate: ${u.missing.length} task${u.missing.length===1?"":"s"} left`)))),_("div",{class:"card",style:{marginTop:"12px"}},_("h3",{},"Final expedition summary"),_("p",{},xd),wc(t,"observations","summary",7,"Start at the vena cava\u2026"),_("details",{class:"more"},_("summary",{},"Check your summary against a model sequence"),_("p",{class:"small"},"Vena cava \u2192 right atrium \u2192 (tricuspid valve) \u2192 right ventricle \u2192 (pulmonary valve) \u2192 pulmonary artery \u2192 capillaries in the lungs: oxygen diffuses in, carbon dioxide diffuses out \u2192 pulmonary vein \u2192 left atrium \u2192 (bicuspid valve) \u2192 left ventricle \u2192 (aortic valve) \u2192 aorta \u2192 arteries \u2192 arterioles \u2192 capillaries in body tissues: oxygen and glucose diffuse to cells, carbon dioxide diffuses into blood \u2192 venules \u2192 veins (many veins, such as those in the legs, have valves) \u2192 vena cava. A small proportion of blood leaving the aorta enters the coronary arteries to supply the heart muscle."))))}},c=_("div",{},r,a);hn({title:"Field journal",content:c,wide:!0}),o(e in l?e:"observations")}var Np={vein:{name:"Vein in the leg",circuit:"Systemic circulation (returning)",blood:"deoxy"},vc:{name:"Vena cava",circuit:"Systemic circulation (returning)",blood:"deoxy"},ra:{name:"Right atrium",circuit:"Heart \u2013 right side",blood:"deoxy"},rv:{name:"Right ventricle",circuit:"Heart \u2013 right side",blood:"deoxy"},pa:{name:"Pulmonary artery",circuit:"Pulmonary circulation",blood:"deoxy"},lung:{name:"Lung capillaries & alveoli",circuit:"Pulmonary circulation",blood:"loading"},pv:{name:"Pulmonary vein",circuit:"Pulmonary circulation",blood:"oxy"},la:{name:"Left atrium",circuit:"Heart \u2013 left side",blood:"oxy"},lv:{name:"Left ventricle",circuit:"Heart \u2013 left side",blood:"oxy"},aorta:{name:"Aorta",circuit:"Systemic circulation",blood:"oxy"},syscap:{name:"Body capillaries & tissues",circuit:"Systemic circulation",blood:"unloading"},coronary:{name:"Coronary artery",circuit:"Coronary (branch of systemic)",blood:"oxy"},myo:{name:"Capillaries in heart muscle",circuit:"Coronary (branch of systemic)",blood:"unloading"}},Q_={oxy:"Oxygenated blood",deoxy:"Deoxygenated blood",loading:"Blood picking up oxygen",unloading:"Blood giving up oxygen"},Mc=class{constructor({renderer:e,scene:t,camera:n,world:s,settings:r,store:a,audio:o}){Object.assign(this,{renderer:e,scene:t,camera:n,world:s,settings:r,store:a,audio:o}),this.cardDef=null,this.fpsSamples=[],this.lowFpsWarned=!1}init(){let e=this.settings,t=this.store;this.applyDisplaySettings(),Rt.bpm=e.get("bpm"),Rt.amp=e.get("reducedMotion")?.35:1,this.world.showMolecules=e.get("showMolecules"),this.nav=new pc({camera:this.camera,world:this.world,canvas:this.renderer.domElement,settings:e,stops:Tt,hooks:{inputBlocked:()=>dd(),onLockChange:s=>this.onLockChange(s),toast:(s,r)=>Dt(s,r),onTeleport:s=>{this.world.rbc.reseed(s.mainS||0),this.world.wbc.reseed(s.mainS||0),this.world.plt.reseed(s.mainS||0)},onArrive:s=>this.onArrive(s),onFlight:(s,r)=>this.onFlight(s,r),onZone:s=>this.onZone(s),isUnlocked:s=>!!t.data.unlocked[s]}}),this.minimap=new gc(document.getElementById("minimap-body"),this.world,{onTravel:s=>this.travelTo(s),isUnlocked:s=>!!t.data.unlocked[s],isVisited:s=>!!t.data.visited[s]}),this.hotspots=new vc({world:this.world,camera:this.camera,scene:this.scene,layerEl:document.getElementById("hotspot-layer"),store:t,glowTex:this.world.glowTex,onOpen:s=>this.openCard(s)}),this.bindTopbar(),this.bindKeys(),Rt.on(s=>this.audio.beat(s)),t.on("change",()=>this.onStoreChange()),e.on("change",(s,r)=>this.onSetting(s,r));let n=Math.min(Tt.length-1,t.data.lastStop||0);this.nav.teleportToStop(n),this.renderNavbar(),this.fieldTasks=new fc(this),this.applyExpedition(!1),this.renderPanel(),this.updateProgress(),up||Dt("Your browser is blocking local storage, so progress will not be saved after you close this page. Use \u201CExport report\u201D in the journal to keep your work.","warn",9e3),t.data.introSeen||this.openIntro()}onArrive(e){let t=this.store;t.visit(e),t.data.lastStop=e,t.save(),e+1<Tt.length&&t.unlock(e+1),this.currentStop=e,this.updateClearZones(),this.renderNavbar(),this.renderPanel(),this.minimap.refresh();let n=Tt[e],s=document.getElementById("loc-name");s&&(s.textContent=n.name)}onZone(e){if(this.nav.mode!=="free")return;let t=!this.store.data.visited[e];this.store.visit(e),this.currentStop=e,this.nav.stopIndex=e,this.updateClearZones(),this.store.data.lastStop=e,this.store.save(),t&&Dt(`Checkpoint reached: ${Tt[e].name}. Look for the glowing hotspots.`,"info"),this.renderPanel(),this.renderNavbar(),this.minimap.refresh()}updateClearZones(){var t;let e=Tt[(t=this.currentStop)!=null?t:this.nav.stopIndex];this.world.setClearZones(this.hotspots.clearZones([e.id]),this.camera.position)}onFlight(e,t){this.flying=e,this.flightTarget=t,this.renderNavbar()}onLockChange(e){document.getElementById("crosshair").hidden=!e,this.hotspots.setLocked(e),e||(document.getElementById("interact-prompt").hidden=!0),this.renderNavbar()}onStoreChange(){this.updateProgress(),Mp(this.store).forEach(t=>Dt(_("span",{},_("strong",{},`Badge earned: ${t.name}`),_("br"),t.desc),"badge",6500)),clearTimeout(this._rp),this._rp=setTimeout(()=>{this.renderPanel(),this.minimap.refresh()},60)}onSetting(e,t){e==="reducedMotion"&&(Rt.amp=t?.35:1,this.applyDisplaySettings()),e==="bpm"&&(Rt.bpm=t),e==="showMolecules"&&(this.world.showMolecules=t),(e==="largeText"||e==="dyslexia")&&this.applyDisplaySettings(),e==="volume"&&this.audio.setVolume(t),(e==="mouseLock"||e==="flowAssist"||e==="moveSpeed")&&this.renderNavbar()}applyDisplaySettings(){let e=document.documentElement,t=this.settings;e.classList.toggle("large-text",!!t.get("largeText")),e.classList.toggle("dyslexia",!!t.get("dyslexia")),e.classList.toggle("reduce-motion",!!t.get("reducedMotion"))}travelTo(e){if(!this.store.data.unlocked[e]){Dt("That stop is still locked \u2013 follow the blood flow to reach it first.","warn");return}this.nav.mode==="guided"&&e===this.nav.stopIndex+1&&!this.nav.flight?this.nav.goToStop(e,"auto"):this.nav.goToStop(e,"fade")}bindTopbar(){let e=t=>document.getElementById(t);e("btn-panel").addEventListener("click",()=>{let n=e("panel-left").classList.toggle("collapsed");e("btn-panel").setAttribute("aria-expanded",String(!n))}),e("btn-mm").addEventListener("click",()=>{let n=e("minimap-panel").classList.toggle("collapsed");e("btn-mm").setAttribute("aria-expanded",String(!n)),e("btn-mm").textContent=n?"+":"\u2013"}),e("btn-journal").addEventListener("click",()=>this.openJournal()),e("btn-invest").addEventListener("click",()=>Rp(this)),e("btn-badges").addEventListener("click",()=>this.openBadges()),e("btn-anat").addEventListener("click",()=>fd(this)),e("btn-settings").addEventListener("click",()=>this.openSettings()),e("btn-help").addEventListener("click",()=>this.openHelp()),e("btn-full").addEventListener("click",()=>this.toggleFullscreen()),e("btn-audio").addEventListener("click",()=>this.toggleAudio()),this.setAudioIcon(!1)}toggleAudio(){let e=!this.audio.enabled;if(!this.audio.setEnabled(e)&&e){Dt("Sound is not supported in this browser.","warn");return}this.settings.set("audio",e),this.setAudioIcon(e),Dt(e?"Sound on: heartbeat and blood-flow sounds. Use \u201CListen\u201D on information cards for narration.":"Sound off.","info",3e3)}setAudioIcon(e){document.getElementById("btn-audio").setAttribute("aria-pressed",String(e)),document.getElementById("audio-icon").innerHTML=e?'<svg class="ico" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2"/></svg>':'<svg class="ico" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2"/></svg>'}toggleFullscreen(){let e=document.documentElement;try{document.fullscreenElement?(document.exitFullscreen||document.webkitExitFullscreen).call(document):(e.requestFullscreen||e.webkitRequestFullscreen).call(e)}catch{Dt("Full screen is not available in this browser or frame.","warn")}}bindKeys(){window.addEventListener("keydown",e=>{let t=document.activeElement;t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT")||dd()||(e.code==="KeyE"||e.code==="Enter"&&this.nav.locked?this.hotspots.target&&(e.preventDefault(),this.nav.exitLock(),this.hotspots.openTarget()):e.code==="KeyH"?this.openHelp():e.code==="KeyV"&&!e.repeat?(this.nav.exitLock(),fd(this)):e.code==="KeyM"?document.getElementById("btn-mm").click():e.code==="KeyG"&&!e.repeat?this.setMode(this.nav.mode==="guided"?"free":"guided"):this.nav.mode==="guided"&&e.code==="KeyN"?this.next():this.nav.mode==="guided"&&e.code==="KeyP"?this.prev():e.code==="Escape"&&!this.nav.locked&&this.cardDef&&this.closeCard())})}setMode(e){e==="free"&&this.nav.mode!=="free"&&Dt(this.settings.get("mouseLock")?"Free exploration: click the view to lock the mouse, then use W A S D or the arrow keys to move. Press Esc to release the mouse.":"Free exploration: drag with the mouse to look, and use W A S D or the arrow keys to move.","info",6e3),this.nav.setMode(e),this.renderNavbar()}next(){if(this.nav.flight){this.nav.skipFlight();return}let e=this.nav.stopIndex,t=this.nextInMode(e);if(t!==null){for(let n=e+1;n<=t;n++)this.store.unlock(n);this.nav.goToStop(t,"auto")}else Dt("You have completed a full circuit! Blood from the body capillaries drains into veins and back towards the heart.","info"),this.store.unlock(0),this.nav.goToStop(this.modeStops()[0],"fade")}prev(){if(this.nav.flight)return;let e=this.prevInMode(this.nav.stopIndex);e!==null&&this.nav.goToStop(e,"fade")}modeStops(){let e=Ai(this.store.data);return Tt.map((t,n)=>n).filter(t=>!e.stops||e.stops.includes(Tt[t].id))}nextInMode(e){let n=this.modeStops().find(s=>s>e);return n===void 0?null:n}prevInMode(e){let t=this.modeStops().filter(n=>n<e);return t.length?t[t.length-1]:null}inMode(e){return this.modeStops().includes(e)}setExpedition(e){!xr[e]||this.store.data.expedition===e||(this.store.data.expedition=e,this.store.save(),this.applyExpedition(!0))}applyExpedition(e){let t=Ai(this.store.data);this.hotspots.stopFilter=null,this.hotspots.idFilter=t.hotspots?new Set(Ot.filter(s=>t.hotspots.includes(s.id)||t.stops&&!t.stops.includes(s.stop)).map(s=>s.id)):null;let n=this.modeStops()[0];this.store.unlock(n),this.fieldTasks.include=new Set(t.fieldTasks),e&&(Dt(`${t.name} expedition (${t.time}): ${t.desc}`,"info",6500),this.store.change("expedition"),this.renderNavbar())}renderNavbar(){var s;let e=document.getElementById("navbar");e.innerHTML="";let t=this.nav.mode,n=_("div",{class:"seg",role:"group","aria-label":"Exploration mode"},_("button",{"aria-pressed":String(t==="guided"),onclick:()=>this.setMode("guided"),title:"Guided field trip (G)"},"Guided trip"),_("button",{"aria-pressed":String(t==="free"),onclick:()=>this.setMode("free"),title:"Free exploration (G)"},"Free explore"));if(e.append(n),t==="guided"){let r=this.nav.stopIndex,a=Tt[r],o=this.modeStops(),l=this.nextInMode(r),c=l!==null?Tt[l]:null,h=o.indexOf(r);e.append(_("button",{class:"btn",onclick:()=>this.prev(),disabled:this.prevInMode(r)===null||this.flying,title:"Previous stop (P)"},"\u25C0 Previous"),_("div",{class:"nav-stop"},this.flying?[_("strong",{},`Travelling to ${((s=this.flightTarget)==null?void 0:s.name)||""}\u2026`),_("span",{},"Following the flow of blood")]:[_("strong",{},h>=0?`Stop ${h+1} of ${o.length}: ${a.name}`:`${a.name} (optional extra stop)`),_("span",{},`${Ai(this.store.data).name} expedition \xB7 drag or use arrow keys to look around`)]),_("button",{class:"btn primary",onclick:()=>this.next(),title:this.flying?"Skip the journey":"Next stop (N)"},this.flying?"Skip \u25B6\u25B6":c?`Next: ${c.name} \u25B6`:"Start new circuit \u25B6"))}else{let r=_("div",{class:"free-ctrls"});this.settings.get("mouseLock")&&r.append(_("button",{class:"btn primary",onclick:()=>this.nav.requestLock()},this.nav.locked?"Mouse locked (Esc to release)":"Lock mouse to look"));let a=_("input",{type:"range",min:1,max:10,step:.5,value:this.settings.get("moveSpeed"),"aria-label":"Movement speed"});a.addEventListener("input",()=>this.settings.set("moveSpeed",Number(a.value)));let o=_("input",{type:"checkbox",class:"switch"});o.checked=!!this.settings.get("flowAssist"),o.addEventListener("change",()=>this.settings.set("flowAssist",o.checked)),r.append(_("label",{},"Speed",a),_("label",{title:"Drift along with the blood flow"},o,"Ride the flow"),_("button",{class:"btn",onclick:()=>this.nav.resetPosition(),title:"Return to the nearest checkpoint"},"Reset position"),_("span",{class:"keyhint"},_("kbd",{},"W"),_("kbd",{},"A"),_("kbd",{},"S"),_("kbd",{},"D")," / arrows move \xB7 ",_("kbd",{},"R"),_("kbd",{},"F")," up/down \xB7 ",_("kbd",{},"E")," examine")),e.append(r)}}renderPanel(){var p,x;let e=document.getElementById("panel-left");if(!e)return;let t=(p=this.currentStop)!=null?p:this.nav.stopIndex,n=Tt[t],s=hc(n.id),r=this.store.data,a=Ii(r,s.id);e.innerHTML="",e.append(_("div",{class:"panel-head"},_("span",{class:"cp-kicker"},`Checkpoint ${s.n} of 9 \xB7 ${s.circuit}`)),_("h2",{class:"cp-title"},s.title),_("p",{class:"cp-brief"},s.brief),_("p",{class:"cp-focus"},_("strong",{},"Focus: "),s.focus));let o=Ci[s.id]||[],l=Ai(r),c=Ot.filter(M=>s.stops.includes(M.stop)&&(!l.hotspots||l.hotspots.includes(M.id))),h=c.filter(M=>r.hotspots[M.id]).length,f=c.length,u=mn(r,s.id);e.append(_("ul",{class:"checklist"},_("li",{class:a.visited?"done":""},_("span",{class:"tick"},a.visited?"\u2713":""),`Reach ${s.stops.length>1?"both locations":"this location"}`),_("li",{class:h===f?"done":""},_("span",{class:"tick"},h===f?"\u2713":""),`Discover hotspots (${h}/${f})`),_("li",{class:u?"done":""},_("span",{class:"tick"},u?"\u2713":""),`Checkpoint challenge (${o.filter(M=>{var b;return(b=r.answers[M.id])==null?void 0:b.done}).length}/${o.length})${l.challenges?"":" \u2013 optional in Express"}`)));let d=_("div",{class:"btn-col"},_("button",{class:"btn primary",onclick:()=>this.openChallenge(s.id)},u?"Review checkpoint challenge":"Start checkpoint challenge"),_("button",{class:"btn",onclick:()=>this.openJournal("observations")},"Record an observation"));s.investigation&&d.append(_("button",{class:"btn",onclick:()=>Er(this,s.investigation)},`Investigation ${s.investigation}`)),e.append(d);let g=_("div",{class:"ft-wrap"});(x=this.fieldTasks)==null||x.mount(g,n.id),g.childNodes.length&&e.append(g);let v=_("details",{class:"more",open:!0},_("summary",{},"All stops")),m=_("ul",{class:"cp-list"});Tt.forEach((M,b)=>{let E=hc(M.id),S=Ii(r,E.id),y=!!r.unlocked[b],w=!!r.visited[b];m.append(_("li",{},_("button",{class:`${b===t?"current":""} ${S.complete?"complete":w?"visited":""} ${this.inMode(b)?"":"extra"}`,disabled:!y,onclick:()=>this.travelTo(b),"aria-label":`Stop ${b+1}: ${M.name}${y?"":" (locked)"}${S.complete?" \u2013 checkpoint complete":""}`},_("span",{class:"cp-n"},S.complete?"\u2713":b+1),M.name,_("span",{class:"cp-meta"},this.inMode(b)?y?w?`CP${E.n}`:"unlocked":"\u{1F512}":"extra"))))}),v.append(m),e.append(v)}updateProgress(){let e=Sr(this.store.data);document.getElementById("progress-fill").style.width=e.pct+"%",document.getElementById("progress-pct").textContent=e.pct+"%",document.querySelector(".progress").setAttribute("aria-valuenow",e.pct)}openCard(e){this.nav.exitLock();let t=document.getElementById("card");this.store.discover(e.id)&&Dt(`New discovery: ${e.title}`,"info",2500),this.cardDef=e,t.innerHTML="";let s=hc(e.stop),r=`${e.title}. ${e.text} ${e.sf} ${e.misconception?"Common misconception: "+e.misconception:""}`,a=_("button",{class:"btn small",onclick:()=>{if(!this.audio.speechOK){Dt("Narration is not supported in this browser.","warn");return}if(a.dataset.on==="1"){this.audio.stopSpeech(),a.dataset.on="0",a.textContent="\u25B6 Listen";return}a.dataset.on="1",a.textContent="\u25A0 Stop",this.audio.speak(r,()=>{a.dataset.on="0",a.textContent="\u25B6 Listen"})}},"\u25B6 Listen"),o=_("div",{class:"card-top"},_("div",{},_("span",{class:"tag"},`Checkpoint ${s.n}`),e.ext?_("span",{class:"tag ext",title:"This name or detail goes beyond the GCSE specification"},"Beyond GCSE"):null),_("button",{class:"icon-btn","aria-label":"Close information card",onclick:()=>this.closeCard()},"\u2715"));t.append(...[o,_("h2",{tabindex:"-1",id:"card-title"},e.title),_("div",{class:"row"},a),_("div",{class:"card-sec"},_("h4",{},"What you are looking at"),_("p",{},e.text)),_("div",{class:"card-sec sf"},_("h4",{},"Structure \u2192 function"),_("p",{},e.sf)),_("div",{class:"card-sec"},_("h4",{},"Key vocabulary"),_("div",{class:"vocab"},e.vocab.map(l=>_("span",{title:Ts[l]||""},l)))),e.misconception?_("div",{class:"card-sec misc"},_("h4",{},"Common misconception"),_("p",{},e.misconception)):null,e.action?_("div",{class:"row"},_("button",{class:"btn primary",onclick:()=>{if(e.action.investigation&&Er(this,e.action.investigation),e.action.stop){let l=Tt.findIndex(c=>c.id===e.action.stop);this.store.unlock(l),this.closeCard(),this.nav.goToStop(l,"auto")}}},e.action.label)):null,_("div",{class:"card-sec"},_("h4",{},"Quick check"),En({id:e.id+"_q",...e.q,marks:e.q.type==="short"?Number((e.q.prompt.match(/\((\d) marks?\)/)||[])[1])||Math.min(3,e.q.points.length):1},this.store,{compact:!0}))].filter(Boolean)),t.hidden=!1,t.querySelector("#card-title").focus(),this.settings.get("autoNarrate")&&this.audio.speechOK&&a.click()}closeCard(){let e=document.getElementById("card");e.hidden=!0,this.cardDef=null,this.audio.stopSpeech(),this.renderer.domElement.focus()}openChallenge(e){let t=dn.find(r=>r.id===e),n=Ci[e]||[],s=_("div",{},_("p",{class:"muted"},"Answer each question. You get feedback straight away and can try again \u2013 understanding matters more than speed."));n.forEach(r=>s.append(En(r,this.store,{}))),hn({title:`Checkpoint ${t.n} challenge: ${t.title}`,content:s})}openJournal(e){Lp(this,e)}openBadges(){let e=this.store.data,t=_("div",{class:"badge-grid"},Qi.map(r=>_("div",{class:`badge ${e.badges[r.id]?"earned":""}`},_("div",{class:"b-icon","aria-hidden":"true"},r.icon),_("div",{},_("h4",{},r.name,e.badges[r.id]?" \u2713":""),_("p",{class:"small muted",style:{margin:0}},r.desc))))),n=es(e),s=_("div",{},_("p",{class:"muted"},"Badges reward exploring carefully and understanding the science \u2013 not speed."),t,_("h3",{},"Expedition completion certificate"),n.ready?_("p",{},"You have completed the expedition!"):_("div",{},_("p",{},"Still to do before your certificate:"),_("ul",{class:"small"},n.missing.slice(0,12).map(r=>_("li",{},r)),n.missing.length>12?_("li",{},`\u2026and ${n.missing.length-12} more`):null)),_("button",{class:"btn primary",disabled:!n.ready,onclick:()=>_c(this)},"View certificate"));hn({title:"Badges & certificate",content:s})}openHelp(){let e=(n,s)=>_("tr",{},_("td",{},n),_("td",{},s)),t=_("div",{},_("h3",{},"Your mission"),_("p",{},"You have been miniaturised and injected into a vein. Follow the blood around the double circulatory system, discover how each structure is adapted to its function, and investigate coronary heart disease."),_("h3",{},"Controls"),_("table",{class:"compare"},_("tbody",{},e("Guided trip","Next / Previous buttons, or N and P keys. Drag the view or use the arrow keys to look around at each stop."),e("Free exploration","W A S D or arrow keys to move; R / Space up; F / C down; hold Shift to go faster."),e("Looking around","Click the view to lock the mouse (Esc releases it), or drag with the mouse. Keyboard: I J K L."),e("Hotspots","Select a glowing + marker. With the mouse locked, aim at it and press E."),e("Other keys","G switch mode \xB7 M map \xB7 H help \xB7 Esc close a panel or release the mouse."))),_("h3",{},"Reading what you see"),_("ul",{},_("li",{},"Bright red cells = oxygenated blood; dark red cells = deoxygenated blood. Blood is never blue \u2013 blue appears only on the schematic map as a colour code."),_("li",{},"Glowing blue-white and amber dots show the direction oxygen and carbon dioxide diffuse. They are illustrative \u2013 real molecules are invisible."),_("li",{},"Nothing is to scale. Blood cells are drawn hugely enlarged so you can see them; vessels and chambers are simplified."),_("li",{},"Items tagged \u201CBeyond GCSE\u201D give extra names or detail that you do not need to learn for the exam.")),_("h3",{},"Saving"),_("p",{},"Progress saves automatically in this browser on this device. Use the journal\u2019s \u201CExport / print report\u201D to keep a copy or hand in your work."),_("div",{class:"row"},_("button",{class:"btn",onclick:()=>this.openIntro()},"Show the mission briefing again")));hn({title:"Help & controls",content:t})}openSettings(){let e=this.settings,t=(c,h,f)=>{let u=_("input",{type:"checkbox",class:"switch",id:"set-"+c});return u.checked=!!e.get(c),u.addEventListener("change",()=>e.set(c,u.checked)),_("div",{class:"set-row"},_("label",{for:"set-"+c},h,f?_("small",{},f):null),u)},n=(c,h,f,u,d,g=v=>v)=>{let v=_("span",{class:"muted"},g(e.get(c))),m=_("input",{type:"range",min:f,max:u,step:d,value:e.get(c),id:"set-"+c});return m.addEventListener("input",()=>{e.set(c,Number(m.value)),v.textContent=g(Number(m.value))}),_("div",{class:"set-row"},_("label",{for:"set-"+c},h,_("small",{},v)),m)},s=_("select",{id:"set-exp"},...Object.values(xr).map(c=>_("option",{value:c.id},`${c.name} (${c.time})`)));s.value=Ai(this.store.data).id,s.addEventListener("change",()=>{this.setExpedition(s.value)});let r=_("select",{id:"set-quality"},...[["auto","Automatic"],["high","High"],["low","Low (older laptops)"]].map(([c,h])=>_("option",{value:c},h)));r.value=e.get("quality"),r.addEventListener("change",()=>{e.set("quality",r.value),Dt("Graphics quality changes after the page reloads \u2013 your progress is saved.","info"),a.hidden=!1});let a=_("button",{class:"btn primary",hidden:!0,onclick:()=>location.reload()},"Reload now"),o=_("input",{type:"text",id:"set-name",value:this.store.data.name||"",maxlength:60,placeholder:"Your name (for the certificate)",style:{width:"100%",background:"#0b141d",border:"1px solid #33485c",borderRadius:"8px",padding:"6px 8px"}});o.addEventListener("input",()=>{this.store.data.name=o.value,this.store.save()});let l=_("div",{class:"settings-grid"},_("div",{class:"set-row"},_("label",{for:"set-exp"},"Expedition length",_("small",{},"Express 15\u201320 min \xB7 Core 35\u201345 min \xB7 Full extended. Your progress is kept when you switch.")),s),_("div",{class:"set-row"},_("label",{for:"set-quality"},"Graphics quality",_("small",{},`Currently running: ${this.world.qualityName}. Low reduces cells, detail and resolution.`)),_("div",{},r,a)),t("reducedMotion","Reduced motion","Fades instead of flights, gentler heartbeat movement."),t("mouseLock","Use mouse lock in free exploration","Turn off to look around by dragging instead."),n("sensitivity","Look sensitivity",.3,2.5,.1,c=>c.toFixed(1)+"\xD7"),t("invertY","Invert vertical look"),n("moveSpeed","Movement speed (free exploration)",1,10,.5),n("flightSpeed","Guided travel speed",4,16,1),n("bpm","Heart rate (beats per minute)",40,140,5,c=>`${c} bpm${c>=100?" \u2013 like during exercise":""}`),t("showMolecules","Show illustrative O\u2082 / CO\u2082 particles"),n("volume","Sound volume",0,1,.05,c=>Math.round(c*100)+"%"),t("autoNarrate","Read information cards aloud automatically","Uses your browser\u2019s built-in voice."),t("largeText","Larger text"),t("dyslexia","Dyslexia-friendly display","Wider letter and line spacing, cream-tinted panels."),_("div",{class:"set-row"},_("label",{for:"set-name"},"Name for certificate & report"),o),_("div",{class:"set-row"},_("span",{},"Reset all progress",_("small",{},"Deletes discoveries, answers and journal entries in this browser.")),_("button",{class:"btn",onclick:()=>{confirm("Delete all expedition progress on this device? This cannot be undone.")&&(this.store.reset(),location.reload())}},"Reset\u2026")));hn({title:"Settings",content:l})}openIntro(){let e=_("input",{type:"text",value:this.store.data.name||"",maxlength:60,"aria-label":"Your name (optional)",placeholder:"Your name (optional, for your certificate)",style:{width:"100%",background:"#0b141d",border:"1px solid #33485c",borderRadius:"8px",padding:"8px 10px"}}),t,n=_("div",{class:"exp-choice",role:"radiogroup","aria-label":"Expedition length"},Object.values(xr).map(a=>_("label",{class:"exp-opt"},_("input",{type:"radio",name:"exp",value:a.id,checked:Ai(this.store.data).id===a.id}),_("span",{},_("strong",{},`${a.name} `),_("span",{class:"muted small"},a.time),_("br"),_("span",{class:"small"},a.desc))))),s=a=>{var l;this.store.data.name=e.value,this.store.data.introSeen=!0;let o=((l=n.querySelector("input:checked"))==null?void 0:l.value)||"core";if(this.store.data.expedition=o,this.store.save(),this.applyExpedition(!1),t.close(),this.setMode(a),!this.inMode(this.nav.stopIndex)){let c=this.modeStops()[0];this.nav.goToStop(c,"fade")}this.renderPanel(),this.renderNavbar(),this.updateProgress(),a==="guided"&&Dt("Press \u201CNext\u201D to follow the blood. Select glowing + markers to investigate.","info",6e3)},r=_("div",{},_("div",{class:"intro-hero"},_("p",{style:{margin:0,fontSize:"1.1rem"}},_("strong",{},"Mission briefing. "),"You have been miniaturised to smaller than a red blood cell and injected into a vein in the leg."),_("p",{},"Your task: travel all the way round the double circulatory system, investigate how each structure is adapted to its function, and find out how coronary heart disease affects the heart.")),_("ul",{},_("li",{},"12 environments grouped into 9 checkpoints, from a vein in the leg, through the heart and lungs, to the capillaries of a working muscle."),_("li",{},"Discover glowing hotspots, complete field tasks in the 3D scene and record observations in your field journal. The Full expedition adds three investigations."),_("li",{},"Press V (or the Anatomy button) at any time to see where you are on an external model of the heart and circulation."),_("li",{},"Earn badges for understanding \u2013 take your time.")),e,_("h3",{style:{margin:"14px 0 6px"}},"Choose your expedition"),n,_("div",{class:"intro-modes"},_("button",{class:"mode-card",onclick:()=>s("guided")},_("strong",{},"Guided field trip \u2192"),"Travel automatically between stops. Pause, look around and investigate at each one. Recommended first."),_("button",{class:"mode-card",onclick:()=>s("free")},_("strong",{},"Free exploration \u2192"),"Fly yourself with the keyboard and mouse. Valves only let you travel in the direction of blood flow!")),_("p",{class:"small muted"},"Comfort: if motion makes you feel unwell, turn on \u201CReduced motion\u201D in Settings. Nothing in this model is to scale; colours of blood are explained in Help."));t=hn({title:"Bloodstream Expedition",content:r,onClose:()=>{this.store.data.introSeen=!0,this.store.save()}})}frame(e,t){var a;this.nav.update(e),this.world.update(e,t,this.camera.position,this.nav.track,this.settings.data);let n=this.hotspots.update(t,this.nav.track);(a=this.fieldTasks)==null||a.update(e);let s=document.getElementById("interact-prompt");this.nav.locked&&n?(s.hidden=!1,s.textContent=`Press E to examine: ${n.def.title}`):s.hidden||(s.hidden=!0),this.minimap.update(this.nav.track);let r=this.world.regionName(this.nav.track);if(r!==this.lastRegion){this.lastRegion=r;let o=Np[r]||Np.vc;document.getElementById("loc-name").textContent=o.name,document.getElementById("loc-circuit").textContent=o.circuit;let l=document.getElementById("loc-blood");l.textContent=Q_[o.blood],l.className="chip blood "+(o.blood==="oxy"||o.blood==="unloading"?"oxy":"deoxy"),document.getElementById("legend").hidden=!(["lung","syscap","myo"].includes(r)&&this.settings.get("showMolecules")),document.getElementById("legend-glucose").hidden=!["syscap","myo"].includes(r)}this.audio.update(r,Rt),e>0&&(this.fpsSamples.push(1/e),this.fpsSamples.length>240&&this.fpsSamples.shift(),!this.lowFpsWarned&&this.world.qualityName==="high"&&this.fpsSamples.length===240&&this.fpsSamples.reduce((l,c)=>l+c,0)/240<24&&(this.lowFpsWarned=!0,Dt(_("span",{},"Running slowly? ",_("button",{class:"btn small",onclick:()=>{this.settings.set("quality","low"),location.reload()}},"Switch to low graphics")),"warn",12e3)))}};var ts=i=>document.getElementById(i);function Ba(i,e,t=[]){let n=ts("fatal");n.hidden=!1,n.innerHTML="";let s=document.createElement("div");s.className="fatal-box",s.innerHTML=`<h2>${i}</h2><p>${e}</p>${t.length?`<ul>${t.map(r=>`<li>${r}</li>`).join("")}</ul>`:""}
    <p><button class="btn primary" onclick="location.reload()">Try again</button></p>`,n.append(s),ts("loading").classList.add("done")}function eb(){try{let i=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(i.getContext("webgl2")||i.getContext("webgl")))}catch{return!1}}function tb(i,e){if(i==="high"||i==="low")return i;let t=e.getContext(),n=navigator.hardwareConcurrency||4,r=/Mobi|Android|iPad|iPhone/i.test(navigator.userAgent)||n<=2||e.capabilities.maxTextureSize<8192;try{let a=t.getExtension("WEBGL_debug_renderer_info"),o=a?String(t.getParameter(a.UNMASKED_RENDERER_WEBGL)):"";/SwiftShader|llvmpipe|Software|Basic Render/i.test(o)&&(r=!0)}catch{}return r?"low":"high"}async function Dp(){let i=ts("load-fill"),e=ts("load-msg"),t=(p,x)=>{i.style.width=Math.round(p*100)+"%",x&&(e.textContent=x)};if(window.addEventListener("error",p=>{kp?console.error(p.error||p.message):Ba("Something went wrong while starting the expedition",`Error: ${String(p.message||p.error||"unknown")}`,["Reload the page.","Try a different up-to-date browser (Chrome, Edge, Firefox or Safari)."])}),location.protocol==="file:"&&console.info("Running from a local file."),!eb()){Ba("3D graphics (WebGL) are not available","This expedition needs WebGL, which lets the browser draw 3D graphics. Your browser or device has it switched off or does not support it.",["Use an up-to-date version of Chrome, Edge, Firefox or Safari.","In Chrome/Edge, check Settings \u2192 System \u2192 \u201CUse graphics acceleration when available\u201D is switched on.","Ask your IT technician whether hardware acceleration is disabled on school computers."]);return}let n=new oc,s=new lc;t(.02,"Preparing miniaturisation chamber\u2026");let r;try{r=new pr({canvas:ts("scene"),antialias:!1,powerPreference:"high-performance"})}catch{Ba("Could not start 3D graphics","The browser refused to create a WebGL context. This can happen if the graphics driver is blocked or too many 3D pages are open.",["Close other tabs that use 3D graphics and reload.","Restart the browser.","Try another browser."]);return}let a=tb(n.get("quality"),r),o=hd[a];r.setPixelRatio(Math.min(window.devicePixelRatio||1,o.pixelRatio)),r.setSize(window.innerWidth,window.innerHeight,!1),r.outputColorSpace=kt,r.toneMapping=wa,r.toneMappingExposure=1;let l=new hs,c=new $t(70,window.innerWidth/window.innerHeight,.03,220);l.add(c);let h=new ic(l,c,a);h.renderScale=r.getPixelRatio();try{await h.build(t)}catch(p){console.error(p),Ba("The 3D environment could not be built",`Details: ${String(p&&p.message||p)}`,["Try the Low graphics setting: add <code>?quality=low</code> to the address and reload.","Reload the page."]);return}t(.96,"Opening the field journal\u2026");let f=new cc(n),u=new Mc({renderer:r,scene:l,camera:c,world:h,settings:n,store:s,audio:f});u.init(),window.__expedition=u;let d=()=>{r.setSize(window.innerWidth,window.innerHeight,!1),c.aspect=window.innerWidth/window.innerHeight,c.updateProjectionMatrix()};window.addEventListener("resize",d),r.domElement.addEventListener("webglcontextlost",p=>{p.preventDefault(),Ba("The graphics card stopped responding","The browser lost the 3D graphics context (this sometimes happens on busy or older computers). Your progress has been saved.",["Select \u201CTry again\u201D to reload.","If it keeps happening, choose Low graphics quality in Settings."])});let g=performance.now(),v=0,m=()=>{requestAnimationFrame(m);let p=performance.now(),x=Math.min(.05,(p-g)/1e3);g=p,v+=x;try{u.suspended||(u.frame(x,v),r.render(l,c))}catch(M){m.errShown||(m.errShown=!0,console.error(M))}};t(1,"Ready."),kp=!0,ts("app").removeAttribute("aria-hidden"),setTimeout(()=>ts("loading").classList.add("done"),150),setTimeout(()=>ts("loading").remove(),900),m()}var kp=!1;try{let i=new URLSearchParams(location.search).get("quality");(i==="low"||i==="high")&&localStorage.setItem("bloodstreamExpedition.settings.v1",JSON.stringify({...JSON.parse(localStorage.getItem("bloodstreamExpedition.settings.v1")||"{}"),quality:i}))}catch{}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Dp):Dp();})();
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
