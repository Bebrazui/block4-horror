(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yl="184",Td=0,Fc=1,Ed=2,ha=1,wd=2,ra=3,Ri=0,hn=1,Yn=2,Kn=0,$i=1,Wi=2,Nc=3,Bc=4,Ad=5,ki=100,Cd=101,Rd=102,Pd=103,Ld=104,Id=200,Dd=201,Ud=202,Fd=203,Wo=204,Xo=205,Nd=206,Bd=207,Od=208,zd=209,Vd=210,Gd=211,kd=212,Hd=213,Wd=214,qo=0,Yo=1,$o=2,Ps=3,Zo=4,Ko=5,Jo=6,jo=7,$l=0,Xd=1,qd=2,Jn=0,Zl=1,Kl=2,Jl=3,kr=4,jl=5,Ql=6,tc=7,ou=300,Ki=301,Ls=302,Jr=303,jr=304,Hr=306,wa=1e3,Bn=1001,Qo=1002,tn=1003,Yd=1004,Na=1005,an=1006,Qr=1007,Xi=1008,bn=1009,lu=1010,cu=1011,Aa=1012,ec=1013,jn=1014,On=1015,Tn=1016,nc=1017,ic=1018,Ca=1020,hu=35902,uu=35899,du=1021,fu=1022,zn=1023,di=1026,qi=1027,sc=1028,ac=1029,Ji=1030,rc=1031,oc=1033,pr=33776,mr=33777,gr=33778,xr=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,al=37492,rl=37496,ol=37488,ll=37489,Sr=37490,cl=37491,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,xl=37815,vl=37816,_l=37817,Ml=37818,yl=37819,Sl=37820,bl=37821,Tl=36492,El=36494,wl=36495,Al=36283,Cl=36284,br=36285,Rl=36286,$d=3200,Tr=0,Zd=1,oi="",Xe="srgb",Er="srgb-linear",wr="linear",Se="srgb",rs=7680,Oc=519,Kd=512,Jd=513,jd=514,lc=515,Qd=516,tf=517,cc=518,ef=519,Pl=35044,zc="300 es",Zn=2e3,Ra=2001;function nf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){const i=Ar("canvas");return i.style.display="block",i}const Vc={};function Cr(...i){const t="THREE."+i.shift();console.log(t,...i)}function pu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=pu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function pe(...i){i=pu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ll(...i){const t=i.join(" ");t in Vc||(Vc[t]=!0,Zt(...i))}function af(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const rf={[qo]:Yo,[$o]:Jo,[Zo]:jo,[Ps]:Ko,[Yo]:qo,[Jo]:$o,[jo]:Zo,[Ko]:Ps};class ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],to=Math.PI/180,Rr=180/Math.PI;function Ai(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function of(i,t){return(i%t+t)%t}function eo(i,t,e){return(1-e)*i+e*t}function $n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Te(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Rc=class Rc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rc.prototype.isVector2=!0;let wt=Rc;class li{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=a[r+0],f=a[r+1],g=a[r+2],M=a[r+3];if(u!==M||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*M;p<0&&(d=-d,f=-f,g=-g,M=-M,p=-p);let m=1-o;if(p<.9995){const v=Math.acos(p),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+M*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+M*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=a[r],d=a[r+1],f=a[r+2],g=a[r+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(a/2),d=l(n/2),f=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Pc=class Pc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),h=2*(o*e-a*s),u=2*(a*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return no.copy(this).projectOnVector(t),this.sub(no)}reflect(t){return this.sub(no.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pc.prototype.isVector3=!0;let U=Pc;const no=new U,Gc=new li,Lc=class Lc{constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],M=s[0],p=s[3],m=s[6],v=s[1],T=s[4],y=s[7],A=s[2],S=s[5],E=s[8];return a[0]=r*M+o*v+l*A,a[3]=r*p+o*T+l*S,a[6]=r*m+o*y+l*E,a[1]=c*M+h*v+u*A,a[4]=c*p+h*T+u*S,a[7]=c*m+h*y+u*E,a[2]=d*M+f*v+g*A,a[5]=d*p+f*T+g*S,a[8]=d*m+f*y+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return t[0]=u*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*r)*M,t[3]=d*M,t[4]=(h*e-s*l)*M,t[5]=(s*a-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(r*e-n*a)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(io.makeScale(t,e)),this}rotate(t){return this.premultiply(io.makeRotation(-t)),this}translate(t,e){return this.premultiply(io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Lc.prototype.isMatrix3=!0;let ie=Lc;const io=new ie,kc=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hc=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lf(){const i={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Se&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Se&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Ll("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Ll("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Er]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:kc,fromXYZ:Hc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:kc,fromXYZ:Hc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}const ce=lf();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let os;class cf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=Ar("canvas")),os.width=t.width,os.height=t.height;const s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ci(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hf=0;class hc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(so(s[r].image)):a.push(so(s[r]))}else a=so(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function so(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}let uf=0;const ao=new U;class rn extends ji{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=Bn,s=Bn,a=an,r=Xi,o=zn,l=bn,c=rn.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Ai(),this.name="",this.source=new hc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ao).x}get height(){return this.source.getSize(ao).y}get depth(){return this.source.getSize(ao).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wa:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case Qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wa:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case Qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=ou;rn.DEFAULT_ANISOTROPY=1;const Ic=class Ic{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,y=(f+1)/2,A=(m+1)/2,S=(h+d)/4,E=(u+M)/4,x=(g+p)/4;return T>y&&T>A?T<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(T),s=S/n,a=E/n):y>A?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=S/s,a=x/s):A<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),n=E/a,s=x/a),this.set(n,s,a,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-M)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ic.prototype.isVector4=!0;let Be=Ic;class df extends ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},a=new rn(s),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new hc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends df{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mu extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ff extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gr=class Gr{constructor(t,e,n,s,a,r,o,l,c,h,u,d,f,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,h,u,d,f,g,M,p)}set(t,e,n,s,a,r,o,l,c,h,u,d,f,g,M,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),a=1/ls.setFromMatrixColumn(t,1).length(),r=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=r*h,f=r*u,g=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,M=c*u;e[0]=d+M*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=f*o-g,e[6]=M+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,M=c*u;e[0]=d-M*o,e[4]=-r*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*h,e[9]=M-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=o*h,M=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+M,e[1]=l*u,e[5]=M*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=o*l,M=o*c;e[0]=l*h,e[4]=M-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-M*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+M,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pf,t,mf)}lookAt(t,e,n){const s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),vi.crossVectors(n,yn),vi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),vi.crossVectors(n,yn)),vi.normalize(),Ba.crossVectors(yn,vi),s[0]=vi.x,s[4]=Ba.x,s[8]=yn.x,s[1]=vi.y,s[5]=Ba.y,s[9]=yn.y,s[2]=vi.z,s[6]=Ba.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],M=n[6],p=n[10],m=n[14],v=n[3],T=n[7],y=n[11],A=n[15],S=s[0],E=s[4],x=s[8],w=s[12],R=s[1],L=s[5],I=s[9],G=s[13],W=s[2],F=s[6],B=s[10],k=s[14],q=s[3],J=s[7],tt=s[11],$=s[15];return a[0]=r*S+o*R+l*W+c*q,a[4]=r*E+o*L+l*F+c*J,a[8]=r*x+o*I+l*B+c*tt,a[12]=r*w+o*G+l*k+c*$,a[1]=h*S+u*R+d*W+f*q,a[5]=h*E+u*L+d*F+f*J,a[9]=h*x+u*I+d*B+f*tt,a[13]=h*w+u*G+d*k+f*$,a[2]=g*S+M*R+p*W+m*q,a[6]=g*E+M*L+p*F+m*J,a[10]=g*x+M*I+p*B+m*tt,a[14]=g*w+M*G+p*k+m*$,a[3]=v*S+T*R+y*W+A*q,a[7]=v*E+T*L+y*F+A*J,a[11]=v*x+T*I+y*B+A*tt,a[15]=v*w+T*G+y*k+A*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],M=t[7],p=t[11],m=t[15],v=l*f-c*d,T=o*f-c*u,y=o*d-l*u,A=r*f-c*h,S=r*d-l*h,E=r*u-o*h;return e*(M*v-p*T+m*y)-n*(g*v-p*A+m*S)+s*(g*T-M*A+m*E)-a*(g*y-M*S+p*E)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],M=t[13],p=t[14],m=t[15],v=e*o-n*r,T=e*l-s*r,y=e*c-a*r,A=n*l-s*o,S=n*c-a*o,E=s*c-a*l,x=h*M-u*g,w=h*p-d*g,R=h*m-f*g,L=u*p-d*M,I=u*m-f*M,G=d*m-f*p,W=v*G-T*I+y*L+A*R-S*w+E*x;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/W;return t[0]=(o*G-l*I+c*L)*F,t[1]=(s*I-n*G-a*L)*F,t[2]=(M*E-p*S+m*A)*F,t[3]=(d*S-u*E-f*A)*F,t[4]=(l*R-r*G-c*w)*F,t[5]=(e*G-s*R+a*w)*F,t[6]=(p*y-g*E-m*T)*F,t[7]=(h*E-d*y+f*T)*F,t[8]=(r*I-o*R+c*x)*F,t[9]=(n*R-e*I-a*x)*F,t[10]=(g*S-M*y+m*v)*F,t[11]=(u*y-h*S-f*v)*F,t[12]=(o*w-r*L-l*x)*F,t[13]=(e*L-n*w+s*x)*F,t[14]=(M*T-g*A-p*v)*F,t[15]=(h*A-u*T+d*v)*F,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,g=a*u,M=r*h,p=r*u,m=o*u,v=l*c,T=l*h,y=l*u,A=n.x,S=n.y,E=n.z;return s[0]=(1-(M+m))*A,s[1]=(f+y)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+m))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(g+T)*E,s[9]=(p-v)*E,s[10]=(1-(d+M))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinant();if(a===0)return n.set(1,1,1),e.identity(),this;let r=ls.set(s[0],s[1],s[2]).length();const o=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Un.copy(this);const c=1/r,h=1/o,u=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=Zn,l=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let g,M;if(l)g=a/(r-a),M=r*a/(r-a);else if(o===Zn)g=-(r+a)/(r-a),M=-2*r*a/(r-a);else if(o===Ra)g=-r/(r-a),M=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Zn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,M;if(l)g=1/(r-a),M=r/(r-a);else if(o===Zn)g=-2/(r-a),M=-(r+a)/(r-a);else if(o===Ra)g=-1/(r-a),M=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Gr.prototype.isMatrix4=!0;let xe=Gr;const ls=new U,Un=new xe,pf=new U(0,0,0),mf=new U(1,1,1),vi=new U,Ba=new U,yn=new U,Wc=new xe,Xc=new li;class xn{constructor(t=0,e=0,n=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class gu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gf=0;const qc=new U,cs=new li,ei=new xe,Oa=new U,Zs=new U,xf=new U,vf=new li,Yc=new U(1,0,0),$c=new U(0,1,0),Zc=new U(0,0,1),Kc={type:"added"},_f={type:"removed"},hs={type:"childadded",child:null},ro={type:"childremoved",child:null};class Ve extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new U,e=new xn,n=new li,s=new U(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ie}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(Yc,t)}rotateY(t){return this.rotateOnAxis($c,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,e){return qc.copy(t).applyQuaternion(this.quaternion),this.position.add(qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yc,t)}translateY(t){return this.translateOnAxis($c,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oa.copy(t):Oa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Zs,Oa,this.up):ei.lookAt(Oa,Zs,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ei),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kc),hs.child=t,this.dispatchEvent(hs),hs.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_f),ro.child=t,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kc),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ve.DEFAULT_UP=new U(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qe extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mf={type:"move"};class oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const M of t.hand.values()){const p=e.getJointPose(M,n),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},za={h:0,s:0,l:0};function lo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=of(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=lo(r,a,t+1/3),this.g=lo(r,a,t),this.b=lo(r,a,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(a){a!==void 0&&parseFloat(a)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const n=xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ce.workingToColorSpace(sn.copy(this),t),Math.round(oe(sn.r*255,0,255))*65536+Math.round(oe(sn.g*255,0,255))*256+Math.round(oe(sn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(sn.copy(this),e);const n=sn.r,s=sn.g,a=sn.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Xe){ce.workingToColorSpace(sn.copy(this),t);const e=sn.r,n=sn.g,s=sn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(za);const n=eo(_i.h,za.h,e),s=eo(_i.s,za.s,e),a=eo(_i.l,za.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new Wt;Wt.NAMES=xu;class uc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new uc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vu extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Fn=new U,ni=new U,co=new U,ii=new U,us=new U,ds=new U,Jc=new U,ho=new U,uo=new U,fo=new U,po=new Be,mo=new Be,go=new Be;class Pn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Fn.subVectors(s,e),ni.subVectors(n,e),co.subVectors(t,e);const r=Fn.dot(Fn),o=Fn.dot(ni),l=Fn.dot(co),c=ni.dot(ni),h=ni.dot(co),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(r*h-o*l)*d;return a.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ii.x),l.addScaledVector(r,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(t,e),mo.fromBufferAttribute(t,n),go.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(po,a.x),r.addScaledVector(mo,a.y),r.addScaledVector(go,a.z),r}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ni.subVectors(t,e),Fn.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Fn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Pn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;us.subVectors(s,n),ds.subVectors(a,n),ho.subVectors(t,n);const l=us.dot(ho),c=ds.dot(ho);if(l<=0&&c<=0)return e.copy(n);uo.subVectors(t,s);const h=us.dot(uo),u=ds.dot(uo);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(us,r);fo.subVectors(t,a);const f=us.dot(fo),g=ds.dot(fo);if(g>=0&&f<=g)return e.copy(a);const M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ds,o);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Jc.subVectors(a,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Jc,o);const m=1/(p+M+d);return r=M*m,o=d*m,e.copy(n).addScaledVector(us,r).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Qi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Nn):Nn.fromBufferAttribute(a,r),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Ga.subVectors(this.max,Ks),fs.subVectors(t.a,Ks),ps.subVectors(t.b,Ks),ms.subVectors(t.c,Ks),Mi.subVectors(ps,fs),yi.subVectors(ms,ps),Ni.subVectors(fs,ms);let e=[0,-Mi.z,Mi.y,0,-yi.z,yi.y,0,-Ni.z,Ni.y,Mi.z,0,-Mi.x,yi.z,0,-yi.x,Ni.z,0,-Ni.x,-Mi.y,Mi.x,0,-yi.y,yi.x,0,-Ni.y,Ni.x,0];return!xo(e,fs,ps,ms,Ga)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,fs,ps,ms,Ga))?!1:(ka.crossVectors(Mi,yi),e=[ka.x,ka.y,ka.z],xo(e,fs,ps,ms,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const si=[new U,new U,new U,new U,new U,new U,new U,new U],Nn=new U,Va=new Qi,fs=new U,ps=new U,ms=new U,Mi=new U,yi=new U,Ni=new U,Ks=new U,Ga=new U,ka=new U,Bi=new U;function xo(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Bi.fromArray(i,a);const o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ke=new U,Ha=new wt;let yf=0;class un extends ji{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pl,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array),a=Te(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pl&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class _u extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Mu extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ne extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Sf=new Qi,Js=new U,vo=new U;class Bs{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Sf.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);const e=Js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(vo)),this.expandByPoint(Js.copy(t.center).sub(vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let bf=0;const wn=new xe,_o=new Ve,gs=new U,Sn=new Qi,js=new Qi,Ke=new U;class en extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nf(t)?Mu:_u)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new ie().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return _o.lookAt(t),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ne(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];Sn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];js.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(Sn.min,js.min),Sn.expandByPoint(Ke),Ke.addVectors(Sn.max,js.max),Sn.expandByPoint(Ke)):(Sn.expandByPoint(js.min),Sn.expandByPoint(js.max))}Sn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Ke.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ke.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(t,c),Ke.add(gs)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new U,l[x]=new U;const c=new U,h=new U,u=new U,d=new wt,f=new wt,g=new wt,M=new U,p=new U;function m(x,w,R){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,R),d.fromBufferAttribute(a,x),f.fromBufferAttribute(a,w),g.fromBufferAttribute(a,R),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[x].add(M),o[w].add(M),o[R].add(M),l[x].add(p),l[w].add(p),l[R].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let x=0,w=v.length;x<w;++x){const R=v[x],L=R.start,I=R.count;for(let G=L,W=L+I;G<W;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const T=new U,y=new U,A=new U,S=new U;function E(x){A.fromBufferAttribute(s,x),S.copy(A);const w=o[x];T.copy(w),T.sub(A.multiplyScalar(A.dot(w))).normalize(),y.crossVectors(S,w);const L=y.dot(l[x])<0?-1:1;r.setXYZW(x,T.x,T.y,T.z,L)}for(let x=0,w=v.length;x<w;++x){const R=v[x],L=R.start,I=R.count;for(let G=L,W=L+I;G<W;G+=3)E(t.getX(G+0)),E(t.getX(G+1)),E(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new U,a=new U,r=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),M=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,M),r.fromBufferAttribute(e,p),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new un(d,h,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new en,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pl,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new U;class Pr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array),a=Te(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){Cr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Pr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Cr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Ef=0;class Pi extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=$i,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Xo&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ua extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let xs;const Qs=new U,vs=new U,_s=new U,Ms=new wt,ta=new wt,yu=new xe,Wa=new U,ea=new U,Xa=new U,jc=new wt,Mo=new wt,Qc=new wt;class vr extends Ve{constructor(t=new ua){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new en;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tf(e,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new Pr(n,3,0,!1)),xs.setAttribute("uv",new Pr(n,2,3,!1))}this.geometry=xs,this.material=t,this.center=new wt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&pe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vs.setFromMatrixScale(this.matrixWorld),yu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-_s.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;qa(Wa.set(-.5,-.5,0),_s,r,vs,s,a),qa(ea.set(.5,-.5,0),_s,r,vs,s,a),qa(Xa.set(.5,.5,0),_s,r,vs,s,a),jc.set(0,0),Mo.set(1,0),Qc.set(1,1);let o=t.ray.intersectTriangle(Wa,ea,Xa,!1,Qs);if(o===null&&(qa(ea.set(-.5,.5,0),_s,r,vs,s,a),Mo.set(0,1),o=t.ray.intersectTriangle(Wa,Xa,ea,!1,Qs),o===null))return;const l=t.ray.origin.distanceTo(Qs);l<t.near||l>t.far||e.push({distance:l,point:Qs.clone(),uv:Pn.getInterpolation(Qs,Wa,ea,Xa,jc,Mo,Qc,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function qa(i,t,e,n,s,a){Ms.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ta.x=a*Ms.x-s*Ms.y,ta.y=s*Ms.x+a*Ms.y):ta.copy(Ms),i.copy(t),i.x+=ta.x,i.y+=ta.y,i.applyMatrix4(yu)}const ai=new U,yo=new U,Ya=new U,Si=new U,So=new U,$a=new U,bo=new U;class Su{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yo.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(yo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Ya),o=Si.dot(this.direction),l=-Si.dot(Ya),c=Si.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-o,d=r*o-l,g=a*h,u>=0)if(d>=-g)if(d<=g){const M=1/h;u*=M,d*=M,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yo).addScaledVector(Ya,d),f}intersectSphere(t,e){ai.subVectors(t.center,this.origin);const n=ai.dot(this.direction),s=ai.dot(ai)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,a){So.subVectors(e,t),$a.subVectors(n,t),bo.crossVectors(So,$a);let r=this.direction.dot(bo),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Si.subVectors(this.origin,t);const l=o*this.direction.dot($a.crossVectors(Si,$a));if(l<0)return null;const c=o*this.direction.dot(So.cross(Si));if(c<0||l+c>r)return null;const h=-o*Si.dot(bo);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rn extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const th=new xe,Oi=new Su,Za=new Bs,eh=new U,Ka=new U,Ja=new U,ja=new U,To=new U,Qa=new U,nh=new U,tr=new U;class dt extends Ve{constructor(t=new en,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){Qa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(To.fromBufferAttribute(u,t),r?Qa.addScaledVector(To,h):Qa.addScaledVector(To.sub(e),h))}e.add(Qa)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(a),Oi.copy(t.ray).recast(t.near),!(Za.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Za,eh)===null||Oi.origin.distanceToSquared(eh)>(t.far-t.near)**2))&&(th.copy(a).invert(),Oi.copy(t.ray).applyMatrix4(th),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,M=d.length;g<M;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,A=T;y<A;y+=3){const S=o.getX(y),E=o.getX(y+1),x=o.getX(y+2);s=er(this,m,t,n,c,h,u,S,E,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){const v=o.getX(p),T=o.getX(p+1),y=o.getX(p+2);s=er(this,r,t,n,c,h,u,v,T,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,M=d.length;g<M;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,A=T;y<A;y+=3){const S=y,E=y+1,x=y+2;s=er(this,m,t,n,c,h,u,S,E,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){const v=p,T=p+1,y=p+2;s=er(this,r,t,n,c,h,u,v,T,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function wf(i,t,e,n,s,a,r,o){let l;if(t.side===hn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Ri,o),l===null)return null;tr.copy(o),tr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(tr);return c<e.near||c>e.far?null:{distance:c,point:tr.clone(),object:i}}function er(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,Ka),i.getVertexPosition(l,Ja),i.getVertexPosition(c,ja);const h=wf(i,t,e,n,Ka,Ja,ja,nh);if(h){const u=new U;Pn.getBarycoord(nh,Ka,Ja,ja,u),s&&(h.uv=Pn.getInterpolatedAttribute(s,o,l,c,u,new wt)),a&&(h.uv1=Pn.getInterpolatedAttribute(a,o,l,c,u,new wt)),r&&(h.normal=Pn.getInterpolatedAttribute(r,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new U,materialIndex:0};Pn.getNormal(Ka,Ja,ja,d.normal),h.face=d,h.barycoord=u}return h}class bu extends rn{constructor(t=null,e=1,n=1,s,a,r,o,l,c=tn,h=tn,u,d){super(null,r,o,l,c,h,s,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ih extends un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ys=new xe,sh=new xe,nr=[],ah=new Qi,Af=new xe,na=new dt,ia=new Bs;class Tu extends dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ih(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Af)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),ah.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(ah)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),ia.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),t.ray.intersectsSphere(ia)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,ys),sh.multiplyMatrices(n,ys),na.matrixWorld=sh,na.raycast(t,nr);for(let r=0,o=nr.length;r<o;r++){const l=nr[r];l.instanceId=a,l.object=this,e.push(l)}nr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ih(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bu(new Float32Array(s*this.count),s,this.count,sc,On));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Eo=new U,Cf=new U,Rf=new ie;class Gi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Eo.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Eo),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rf.getNormalMatrix(t),s=this.coplanarPoint(Eo).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new Bs,Pf=new wt(.5,.5),ir=new U;class dc{constructor(t=new Gi,e=new Gi,n=new Gi,s=new Gi,a=new Gi,r=new Gi){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],f=a[7],g=a[8],M=a[9],p=a[10],m=a[11],v=a[12],T=a[13],y=a[14],A=a[15];if(s[0].setComponents(c-r,f-h,m-g,A-v).normalize(),s[1].setComponents(c+r,f+h,m+g,A+v).normalize(),s[2].setComponents(c+o,f+u,m+M,A+T).normalize(),s[3].setComponents(c-o,f-u,m-M,A-T).normalize(),n)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,f-d,m-p,A-y).normalize();else if(s[4].setComponents(c-l,f-d,m-p,A-y).normalize(),e===Zn)s[5].setComponents(c+l,f+d,m+p,A+y).normalize();else if(e===Ra)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);const e=Pf.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ir.x=s.normal.x>0?t.max.x:t.min.x,ir.y=s.normal.y>0?t.max.y:t.min.y,ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ir)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lf extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const rh=new xe,Il=new Su,sr=new Bs,ar=new U;class If extends Ve{constructor(t=new en,e=new Lf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(s),sr.radius+=a,t.ray.intersectsSphere(sr)===!1)return;rh.copy(s).invert(),Il.copy(t.ray).applyMatrix4(rh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,M=f;g<M;g++){const p=c.getX(g);ar.fromBufferAttribute(u,p),oh(ar,p,l,s,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,M=f;g<M;g++)ar.fromBufferAttribute(u,g),oh(ar,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function oh(i,t,e,n,s,a,r){const o=Il.distanceSqToPoint(i);if(o<e){const l=new U;Il.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Eu extends rn{constructor(t=[],e=Ki,n,s,a,r,o,l,c,h){super(t,e,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Li extends rn{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Is extends rn{constructor(t,e,n=jn,s,a,r,o=tn,l=tn,c,h=di,u=1){if(h!==di&&h!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Df extends Is{constructor(t,e=jn,n=Ki,s,a,r=tn,o=tn,l,c=di){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class wu extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class te extends en{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,a,4),g("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2));function g(M,p,m,v,T,y,A,S,E,x,w){const R=y/E,L=A/x,I=y/2,G=A/2,W=S/2,F=E+1,B=x+1;let k=0,q=0;const J=new U;for(let tt=0;tt<B;tt++){const $=tt*L-G;for(let ht=0;ht<F;ht++){const ot=ht*R-I;J[M]=ot*v,J[p]=$*T,J[m]=W,c.push(J.x,J.y,J.z),J[M]=0,J[p]=0,J[m]=S>0?1:-1,h.push(J.x,J.y,J.z),u.push(ht/E),u.push(1-tt/x),k+=1}}for(let tt=0;tt<x;tt++)for(let $=0;$<E;$++){const ht=d+$+F*tt,ot=d+$+F*(tt+1),It=d+($+1)+F*(tt+1),Ut=d+($+1)+F*tt;l.push(ht,ot,Ut),l.push(ot,It,Ut),q+=6}o.addGroup(f,q,w),f+=q,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class fe extends en{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],d=[],f=[];let g=0;const M=[],p=n/2;let m=0;v(),r===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(f,2));function v(){const y=new U,A=new U;let S=0;const E=(e-t)/n;for(let x=0;x<=a;x++){const w=[],R=x/a,L=R*(e-t)+t;for(let I=0;I<=s;I++){const G=I/s,W=G*l+o,F=Math.sin(W),B=Math.cos(W);A.x=L*F,A.y=-R*n+p,A.z=L*B,u.push(A.x,A.y,A.z),y.set(F,E,B).normalize(),d.push(y.x,y.y,y.z),f.push(G,1-R),w.push(g++)}M.push(w)}for(let x=0;x<s;x++)for(let w=0;w<a;w++){const R=M[w][x],L=M[w+1][x],I=M[w+1][x+1],G=M[w][x+1];(t>0||w!==0)&&(h.push(R,L,G),S+=3),(e>0||w!==a-1)&&(h.push(L,I,G),S+=3)}c.addGroup(m,S,0),m+=S}function T(y){const A=g,S=new wt,E=new U;let x=0;const w=y===!0?t:e,R=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;const L=g;for(let I=0;I<=s;I++){const W=I/s*l+o,F=Math.cos(W),B=Math.sin(W);E.x=w*B,E.y=p*R,E.z=w*F,u.push(E.x,E.y,E.z),d.push(0,R,0),S.x=F*.5+.5,S.y=B*.5*R+.5,f.push(S.x,S.y),g++}for(let I=0;I<s;I++){const G=A+I,W=L+I;y===!0?h.push(W,W+1,G):h.push(W+1,W,G),x+=3}c.addGroup(m,x,y===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fc extends en{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),c(n),h(),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(a.slice(),3)),this.setAttribute("uv",new Ne(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const T=new U,y=new U,A=new U;for(let S=0;S<e.length;S+=3)f(e[S+0],T),f(e[S+1],y),f(e[S+2],A),l(T,y,A,v)}function l(v,T,y,A){const S=A+1,E=[];for(let x=0;x<=S;x++){E[x]=[];const w=v.clone().lerp(y,x/S),R=T.clone().lerp(y,x/S),L=S-x;for(let I=0;I<=L;I++)I===0&&x===S?E[x][I]=w:E[x][I]=w.clone().lerp(R,I/L)}for(let x=0;x<S;x++)for(let w=0;w<2*(S-x)-1;w++){const R=Math.floor(w/2);w%2===0?(d(E[x][R+1]),d(E[x+1][R]),d(E[x][R])):(d(E[x][R+1]),d(E[x+1][R+1]),d(E[x+1][R]))}}function c(v){const T=new U;for(let y=0;y<a.length;y+=3)T.x=a[y+0],T.y=a[y+1],T.z=a[y+2],T.normalize().multiplyScalar(v),a[y+0]=T.x,a[y+1]=T.y,a[y+2]=T.z}function h(){const v=new U;for(let T=0;T<a.length;T+=3){v.x=a[T+0],v.y=a[T+1],v.z=a[T+2];const y=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;r.push(y,1-A)}g(),u()}function u(){for(let v=0;v<r.length;v+=6){const T=r[v+0],y=r[v+2],A=r[v+4],S=Math.max(T,y,A),E=Math.min(T,y,A);S>.9&&E<.1&&(T<.2&&(r[v+0]+=1),y<.2&&(r[v+2]+=1),A<.2&&(r[v+4]+=1))}}function d(v){a.push(v.x,v.y,v.z)}function f(v,T){const y=v*3;T.x=t[y+0],T.y=t[y+1],T.z=t[y+2]}function g(){const v=new U,T=new U,y=new U,A=new U,S=new wt,E=new wt,x=new wt;for(let w=0,R=0;w<a.length;w+=9,R+=6){v.set(a[w+0],a[w+1],a[w+2]),T.set(a[w+3],a[w+4],a[w+5]),y.set(a[w+6],a[w+7],a[w+8]),S.set(r[R+0],r[R+1]),E.set(r[R+2],r[R+3]),x.set(r[R+4],r[R+5]),A.copy(v).add(T).add(y).divideScalar(3);const L=p(A);M(S,R+0,v,L),M(E,R+2,T,L),M(x,R+4,y,L)}}function M(v,T,y,A){A<0&&v.x===1&&(r[T]=v.x-1),y.x===0&&y.z===0&&(r[T]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fc(t.vertices,t.indices,t.radius,t.detail)}}class Wr extends fc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wr(t.radius,t.detail)}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=e||(r.isVector2?new wt:new U);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,s=[],a=[],r=[],o=new U,l=new xe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new U)}a[0]=new U,r[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(oe(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(s[f],a[f])}if(e===!0){let f=Math.acos(oe(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let g=1;g<=t;g++)a[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Au extends fi{constructor(t=0,e=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new wt){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Uf extends Au{constructor(t,e,n,s,a,r){super(t,e,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function pc(){let i=0,t=0,e=0,n=0;function s(a,r,o,l){i=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let d=(r-a)/c-(o-a)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,s(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return i+t*a+e*r+n*o}}}const lh=new U,ch=new U,wo=new pc,Ao=new pc,Co=new pc;class Cu extends fi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(ch.subVectors(s[0],s[1]).add(s[0]),c=ch);const u=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(lh.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=lh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),wo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,M,p),Ao.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,M,p),Co.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,M,p)}else this.curveType==="catmullrom"&&(wo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ao.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Co.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(wo.calc(l),Ao.calc(l),Co.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function hh(i,t,e,n,s){const a=(n-t)*.5,r=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+a+r)*l+(-3*e+3*n-2*a-r)*o+a*i+e}function Ff(i,t){const e=1-i;return e*e*t}function Nf(i,t){return 2*(1-i)*i*t}function Bf(i,t){return i*i*t}function da(i,t,e,n){return Ff(i,t)+Nf(i,e)+Bf(i,n)}function Of(i,t){const e=1-i;return e*e*e*t}function zf(i,t){const e=1-i;return 3*e*e*i*t}function Vf(i,t){return 3*(1-i)*i*i*t}function Gf(i,t){return i*i*i*t}function fa(i,t,e,n,s){return Of(i,t)+zf(i,e)+Vf(i,n)+Gf(i,s)}class kf extends fi{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(fa(t,s.x,a.x,r.x,o.x),fa(t,s.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hf extends fi{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(fa(t,s.x,a.x,r.x,o.x),fa(t,s.y,a.y,r.y,o.y),fa(t,s.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wf extends fi{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xf extends fi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qf extends fi{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(da(t,s.x,a.x,r.x),da(t,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ru extends fi{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(da(t,s.x,a.x,r.x),da(t,s.y,a.y,r.y),da(t,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yf extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){const n=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(hh(o,l.x,c.x,h.x,u.x),hh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new wt().fromArray(s))}return this}}var $f=Object.freeze({__proto__:null,ArcCurve:Uf,CatmullRomCurve3:Cu,CubicBezierCurve:kf,CubicBezierCurve3:Hf,EllipseCurve:Au,LineCurve:Wf,LineCurve3:Xf,QuadraticBezierCurve:qf,QuadraticBezierCurve3:Ru,SplineCurve:Yf});class Cn extends en{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],M=[],p=[];for(let m=0;m<h;m++){const v=m*d-r;for(let T=0;T<c;T++){const y=T*u-a;g.push(y,-v,0),M.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const T=v+c*m,y=v+c*(m+1),A=v+1+c*(m+1),S=v+1+c*m;f.push(T,y,S),f.push(y,A,S)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(M,3)),this.setAttribute("uv",new Ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ds extends en{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],d=new U,f=new U,g=new U;for(let M=0;M<=n;M++){const p=r+M/n*o;for(let m=0;m<=s;m++){const v=m/s*a;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){const m=(s+1)*M+p-1,v=(s+1)*(M-1)+p-1,T=(s+1)*(M-1)+p,y=(s+1)*M+p;l.push(m,v,y),l.push(v,T,y)}this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class mc extends en{constructor(t=new Ru(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new U,l=new U,c=new wt;let h=new U;const u=[],d=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(f,2));function M(){for(let T=0;T<e;T++)p(T);p(a===!1?e:0),v(),m()}function p(T){h=t.getPointAt(T/e,h);const y=r.normals[T],A=r.binormals[T];for(let S=0;S<=s;S++){const E=S/s*Math.PI*2,x=Math.sin(E),w=-Math.cos(E);l.x=w*y.x+x*A.x,l.y=w*y.y+x*A.y,l.z=w*y.z+x*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=e;T++)for(let y=1;y<=s;y++){const A=(s+1)*(T-1)+(y-1),S=(s+1)*T+(y-1),E=(s+1)*T+y,x=(s+1)*(T-1)+y;g.push(A,S,x),g.push(S,E,x)}}function v(){for(let T=0;T<=e;T++)for(let y=0;y<=s;y++)c.x=T/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new mc(new $f[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Us(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(uh(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(uh(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){const t={};for(let e=0;e<i.length;e++){const n=Us(i[e]);for(const s in n)t[s]=n[s]}return t}function uh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Pa={clone:Us,merge:ln};var Kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Je extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kf,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=Zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Lu extends Je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class we extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tr,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jf extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tr,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=$l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qf extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class tp extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class gc extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class ep extends gc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ro=new xe,dh=new U,fh=new U;class Iu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dc,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fh),e.updateMatrixWorld(),Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Ra||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const rr=new U,or=new li,Hn=new U;class Du extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rr,or,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,or,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(rr,or,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,or,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const bi=new U,ph=new wt,mh=new wt;class mn extends Du{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,ph,mh),e.subVectors(mh,ph)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(to*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class np extends Iu{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Rr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(n!==e.fov||s!==e.aspect||a!==e.far)&&(e.fov=n,e.aspect=s,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ip extends gc{constructor(t,e,n=0,s=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new np}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class sp extends Iu{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}}class xc extends gc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class vc extends Du{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ss=-90,bs=1;class ap extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(Ss,bs,t,e);s.layers=this.layers,this.add(s);const a=new mn(Ss,bs,t,e);a.layers=this.layers,this.add(a);const r=new mn(Ss,bs,t,e);r.layers=this.layers,this.add(r);const o=new mn(Ss,bs,t,e);o.layers=this.layers,this.add(o);const l=new mn(Ss,bs,t,e);l.layers=this.layers,this.add(l);const c=new mn(Ss,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class rp extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class op{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=lp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function lp(){this._document.hidden===!1&&this.reset()}const Dc=class Dc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){const a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=s,this}};Dc.prototype.isMatrix2=!0;let gh=Dc;function xh(i,t,e,n){const s=cp(n);switch(e){case du:return i*t;case sc:return i*t/s.components*s.byteLength;case ac:return i*t/s.components*s.byteLength;case Ji:return i*t*2/s.components*s.byteLength;case rc:return i*t*2/s.components*s.byteLength;case fu:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case oc:return i*t*4/s.components*s.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gr:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(i,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(i,8)*Math.max(t,8)/2;case sl:case al:case ol:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rl:case Sr:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tl:case El:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Al:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case br:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cp(i){switch(i){case bn:case lu:return{byteLength:1,components:1};case Aa:case cu:case Tn:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case jn:case ec:case On:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uu(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function hp(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],M=u[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const M=u[f];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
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
#endif`,fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xp=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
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
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ep=`#ifdef USE_BUMPMAP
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Up=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Fp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Np=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jp=`#ifdef USE_GRADIENTMAP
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
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#include <lightprobes_pars_fragment>`,im=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,cm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,hm=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,um=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fm=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ym=`#if defined( USE_POINTS_UV )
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
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Um=`#ifdef USE_NORMALMAP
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
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Km=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,Qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,_0=`#define DISTANCE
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
}`,M0=`#define DISTANCE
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
void main () {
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,w0=`uniform vec3 diffuse;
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
}`,A0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,R0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,I0=`#define NORMAL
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
}`,D0=`#define PHONG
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
}`,U0=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,F0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,B0=`#define TOON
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
}`,O0=`#define TOON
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
}`,z0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,k0=`uniform vec3 color;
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
}`,H0=`uniform float rotation;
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
}`,W0=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:up,alphahash_pars_fragment:dp,alphamap_fragment:fp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:xp,aomap_pars_fragment:vp,batching_pars_vertex:_p,batching_vertex:Mp,begin_vertex:yp,beginnormal_vertex:Sp,bsdfs:bp,iridescence_fragment:Tp,bumpmap_pars_fragment:Ep,clipping_planes_fragment:wp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Rp,color_fragment:Pp,color_pars_fragment:Lp,color_pars_vertex:Ip,color_vertex:Dp,common:Up,cube_uv_reflection_fragment:Fp,defaultnormal_vertex:Np,displacementmap_pars_vertex:Bp,displacementmap_vertex:Op,emissivemap_fragment:zp,emissivemap_pars_fragment:Vp,colorspace_fragment:Gp,colorspace_pars_fragment:kp,envmap_fragment:Hp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:Xp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:im,envmap_vertex:Yp,fog_vertex:$p,fog_pars_vertex:Zp,fog_fragment:Kp,fog_pars_fragment:Jp,gradientmap_pars_fragment:jp,lightmap_pars_fragment:Qp,lights_lambert_fragment:tm,lights_lambert_pars_fragment:em,lights_pars_begin:nm,lights_toon_fragment:sm,lights_toon_pars_fragment:am,lights_phong_fragment:rm,lights_phong_pars_fragment:om,lights_physical_fragment:lm,lights_physical_pars_fragment:cm,lights_fragment_begin:hm,lights_fragment_maps:um,lights_fragment_end:dm,lightprobes_pars_fragment:fm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:xm,map_fragment:vm,map_pars_fragment:_m,map_particle_fragment:Mm,map_particle_pars_fragment:ym,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:bm,morphinstance_vertex:Tm,morphcolor_vertex:Em,morphnormal_vertex:wm,morphtarget_pars_vertex:Am,morphtarget_vertex:Cm,normal_fragment_begin:Rm,normal_fragment_maps:Pm,normal_pars_fragment:Lm,normal_pars_vertex:Im,normal_vertex:Dm,normalmap_pars_fragment:Um,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:Om,opaque_fragment:zm,packing:Vm,premultiplied_alpha_fragment:Gm,project_vertex:km,dithering_fragment:Hm,dithering_pars_fragment:Wm,roughnessmap_fragment:Xm,roughnessmap_pars_fragment:qm,shadowmap_pars_fragment:Ym,shadowmap_pars_vertex:$m,shadowmap_vertex:Zm,shadowmask_pars_fragment:Km,skinbase_vertex:Jm,skinning_pars_vertex:jm,skinning_vertex:Qm,skinnormal_vertex:t0,specularmap_fragment:e0,specularmap_pars_fragment:n0,tonemapping_fragment:i0,tonemapping_pars_fragment:s0,transmission_fragment:a0,transmission_pars_fragment:r0,uv_pars_fragment:o0,uv_pars_vertex:l0,uv_vertex:c0,worldpos_vertex:h0,background_vert:u0,background_frag:d0,backgroundCube_vert:f0,backgroundCube_frag:p0,cube_vert:m0,cube_frag:g0,depth_vert:x0,depth_frag:v0,distance_vert:_0,distance_frag:M0,equirect_vert:y0,equirect_frag:S0,linedashed_vert:b0,linedashed_frag:T0,meshbasic_vert:E0,meshbasic_frag:w0,meshlambert_vert:A0,meshlambert_frag:C0,meshmatcap_vert:R0,meshmatcap_frag:P0,meshnormal_vert:L0,meshnormal_frag:I0,meshphong_vert:D0,meshphong_frag:U0,meshphysical_vert:F0,meshphysical_frag:N0,meshtoon_vert:B0,meshtoon_frag:O0,points_vert:z0,points_frag:V0,shadow_vert:G0,shadow_frag:k0,sprite_vert:H0,sprite_frag:W0},Pt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},qn={basic:{uniforms:ln([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:ln([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:ln([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:ln([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:ln([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:ln([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:ln([Pt.points,Pt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:ln([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:ln([Pt.common,Pt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:ln([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:ln([Pt.sprite,Pt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:ln([Pt.common,Pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:ln([Pt.lights,Pt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};qn.physical={uniforms:ln([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const lr={r:0,b:0,g:0},X0=new xe,Fu=new ie;Fu.set(-1,0,0,0,1,0,0,0,1);function q0(i,t,e,n,s,a){const r=new Wt(0);let o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){const y=v.backgroundBlurriness>0;T=t.get(T,y)}return T}function g(v){let T=!1;const y=f(v);y===null?p(r,o):y&&y.isColor&&(p(y,1),T=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(v,T){const y=f(T);y&&(y.isCubeTexture||y.mapping===Hr)?(c===void 0&&(c=new dt(new te(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Us(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fu),c.material.toneMapped=ce.getTransfer(y.colorSpace)!==Se,(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new dt(new Cn(2,2),new Je({name:"BackgroundMaterial",uniforms:Us(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ce.getTransfer(y.colorSpace)!==Se,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,T){v.getRGB(lr,Pu(i)),e.buffers.color.setClear(lr.r,lr.g,lr.b,T,a)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,T=1){r.set(v),o=T,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(r,o)},render:g,addToRenderList:M,dispose:m}}function Y0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(L,I,G,W,F){let B=!1;const k=u(L,W,G,I);a!==k&&(a=k,c(a.object)),B=f(L,W,G,F),B&&g(L,W,G,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,y(L,I,G,W),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,I,G,W){const F=W.wireframe===!0;let B=n[I.id];B===void 0&&(B={},n[I.id]=B);const k=L.isInstancedMesh===!0?L.id:0;let q=B[k];q===void 0&&(q={},B[k]=q);let J=q[G.id];J===void 0&&(J={},q[G.id]=J);let tt=J[F];return tt===void 0&&(tt=d(l()),J[F]=tt),tt}function d(L){const I=[],G=[],W=[];for(let F=0;F<e;F++)I[F]=0,G[F]=0,W[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:W,object:L,attributes:{},index:null}}function f(L,I,G,W){const F=a.attributes,B=I.attributes;let k=0;const q=G.getAttributes();for(const J in q)if(q[J].location>=0){const $=F[J];let ht=B[J];if(ht===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(ht=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(ht=L.instanceColor)),$===void 0||$.attribute!==ht||ht&&$.data!==ht.data)return!0;k++}return a.attributesNum!==k||a.index!==W}function g(L,I,G,W){const F={},B=I.attributes;let k=0;const q=G.getAttributes();for(const J in q)if(q[J].location>=0){let $=B[J];$===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&($=L.instanceColor));const ht={};ht.attribute=$,$&&$.data&&(ht.data=$.data),F[J]=ht,k++}a.attributes=F,a.attributesNum=k,a.index=W}function M(){const L=a.newAttributes;for(let I=0,G=L.length;I<G;I++)L[I]=0}function p(L){m(L,0)}function m(L,I){const G=a.newAttributes,W=a.enabledAttributes,F=a.attributeDivisors;G[L]=1,W[L]===0&&(i.enableVertexAttribArray(L),W[L]=1),F[L]!==I&&(i.vertexAttribDivisor(L,I),F[L]=I)}function v(){const L=a.newAttributes,I=a.enabledAttributes;for(let G=0,W=I.length;G<W;G++)I[G]!==L[G]&&(i.disableVertexAttribArray(G),I[G]=0)}function T(L,I,G,W,F,B,k){k===!0?i.vertexAttribIPointer(L,I,G,F,B):i.vertexAttribPointer(L,I,G,W,F,B)}function y(L,I,G,W){M();const F=W.attributes,B=G.getAttributes(),k=I.defaultAttributeValues;for(const q in B){const J=B[q];if(J.location>=0){let tt=F[q];if(tt===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),tt!==void 0){const $=tt.normalized,ht=tt.itemSize,ot=t.get(tt);if(ot===void 0)continue;const It=ot.buffer,Ut=ot.type,Y=ot.bytesPerElement,lt=Ut===i.INT||Ut===i.UNSIGNED_INT||tt.gpuType===ec;if(tt.isInterleavedBufferAttribute){const nt=tt.data,zt=nt.stride,kt=tt.offset;if(nt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<J.locationSize;Ot++)m(J.location+Ot,nt.meshPerAttribute);L.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Ot=0;Ot<J.locationSize;Ot++)p(J.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,It);for(let Ot=0;Ot<J.locationSize;Ot++)T(J.location+Ot,ht/J.locationSize,Ut,$,zt*Y,(kt+ht/J.locationSize*Ot)*Y,lt)}else{if(tt.isInstancedBufferAttribute){for(let nt=0;nt<J.locationSize;nt++)m(J.location+nt,tt.meshPerAttribute);L.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let nt=0;nt<J.locationSize;nt++)p(J.location+nt);i.bindBuffer(i.ARRAY_BUFFER,It);for(let nt=0;nt<J.locationSize;nt++)T(J.location+nt,ht/J.locationSize,Ut,$,ht*Y,ht/J.locationSize*nt*Y,lt)}}else if(k!==void 0){const $=k[q];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(J.location,$);break;case 3:i.vertexAttrib3fv(J.location,$);break;case 4:i.vertexAttrib4fv(J.location,$);break;default:i.vertexAttrib1fv(J.location,$)}}}}v()}function A(){w();for(const L in n){const I=n[L];for(const G in I){const W=I[G];for(const F in W){const B=W[F];for(const k in B)h(B[k].object),delete B[k];delete W[F]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;const I=n[L.id];for(const G in I){const W=I[G];for(const F in W){const B=W[F];for(const k in B)h(B[k].object),delete B[k];delete W[F]}}delete n[L.id]}function E(L){for(const I in n){const G=n[I];for(const W in G){const F=G[W];if(F[L.id]===void 0)continue;const B=F[L.id];for(const k in B)h(B[k].object),delete B[k];delete F[L.id]}}}function x(L){for(const I in n){const G=n[I],W=L.isInstancedMesh===!0?L.id:0,F=G[W];if(F!==void 0){for(const B in F){const k=F[B];for(const q in k)h(k[q].object),delete k[q];delete F[B]}delete G[W],Object.keys(G).length===0&&delete n[I]}}}function w(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:E,initAttributes:M,enableAttribute:p,disableUnusedAttributes:v}}function $0(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Z0(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const x=E===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==On&&!x)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:A,samples:S}}function K0(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new Gi,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||a&&!p)a?h(null):c();else{const v=a?0:n,T=v*4;let y=m.clippingState||null;l.value=y,y=h(g,d,T,f);for(let A=0;A!==T;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const M=u!==null?u.length:0;let p=null;if(M!==0){if(p=l.value,g!==!0||p===null){const m=f+M*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,y=f;T!==M;++T,y+=4)r.copy(u[T]).applyMatrix4(v,o),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}const Ei=4,vh=[.125,.215,.35,.446,.526,.582],Hi=20,J0=256,sa=new vc,_h=new Wt;let Po=null,Lo=0,Io=0,Do=!1;const j0=new U;class Dl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=j0}=a;Po=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Po,Lo,Io),this._renderer.xr.enabled=Do,t.scissorTest=!1,Ts(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Po=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:Tn,format:zn,colorSpace:Er,depthBuffer:!1},s=Mh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mh(t,e,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Q0(a)),this._blurMaterial=eg(a,t,e),this._ggxMaterial=tg(a,t,e)}return s}_compileMaterial(t){const e=new dt(new en,t);this._renderer.compile(e,sa)}_sceneToCubeUV(t,e,n,s,a){const l=new mn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(_h),u.toneMapping=Jn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new dt(new te,new Rn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,p=M.material;let m=!1;const v=t.background;v?v.isColor&&(p.color.copy(v),t.background=null,m=!0):(p.color.copy(_h),m=!0);for(let T=0;T<6;T++){const y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[T],a.y,a.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[T],a.z)):(l.up.set(0,c[T],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[T]));const A=this._cubeSize;Ts(s,y*A,T>2?A:0,A,A),u.setRenderTarget(s),m&&u.render(M,l),u.render(t,l)}u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ki||t.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yh());const a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Ts(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,sa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=0+c*1.25,f=u*d,{_lodMax:g}=this,M=this._sizeLods[n],p=3*M*(n>g-Ei?n-g+Ei:0),m=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Ts(a,p,m,3*M,2*M),s.setRenderTarget(a),s.render(o,sa),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-n,Ts(t,p,m,3*M,2*M),s.setRenderTarget(t),s.render(o,sa)}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&pe("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[s];u.material=c;const d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Hi-1),M=a/g,p=isFinite(a)?1+Math.floor(h*M):Hi;p>Hi&&Zt(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Hi}`);const m=[];let v=0;for(let E=0;E<Hi;++E){const x=E/M,w=Math.exp(-x*x/2);m.push(w),E===0?v+=w:E<p&&(v+=2*w)}for(let E=0;E<m.length;E++)m[E]=m[E]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;const y=this._sizeLods[s],A=3*y*(s>T-Ei?s-T+Ei:0),S=4*(this._cubeSize-y);Ts(e,A,S,3*y,2*y),l.setRenderTarget(e),l.render(u,sa)}}function Q0(i){const t=[],e=[],n=[];let s=i;const a=i-Ei+1+vh.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let l=1/o;r>i-Ei?l=vh[r-i+Ei-1]:r===0&&(l=0),e.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,M=3,p=2,m=1,v=new Float32Array(M*g*f),T=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let S=0;S<f;S++){const E=S%3*2/3-1,x=S>2?0:-1,w=[E,x,0,E+2/3,x,0,E+2/3,x+1,0,E,x,0,E+2/3,x+1,0,E,x+1,0];v.set(w,M*g*S),T.set(d,p*g*S);const R=[S,S,S,S,S,S];y.set(R,m*g*S)}const A=new en;A.setAttribute("position",new un(v,M)),A.setAttribute("uv",new un(T,p)),A.setAttribute("faceIndex",new un(y,m)),n.push(new dt(A,null)),s>Ei&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Mh(i,t,e){const n=new vn(i,t,e);return n.texture.mapping=Hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ts(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tg(i,t,e){return new Je({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:J0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function eg(i,t,e){const n=new Float32Array(Hi),s=new U(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function yh(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Sh(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Xr(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class Nu extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Eu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new te(5,5,5),a=new Je({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Kn});a.uniforms.tEquirect.value=e;const r=new dt(s,a),o=e.minFilter;return e.minFilter===Xi&&(e.minFilter=an),new ap(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}function ng(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===Jr||f===jr)if(t.has(d)){const g=t.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const M=new Nu(g.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const f=d.mapping,g=f===Jr||f===jr,M=f===Ki||f===Ls;if(g||M){let p=e.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Dl(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const v=d.image;return g&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new Dl(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Jr?d.mapping=Ki:f===jr&&(d.mapping=Ls),d}function l(d){let f=0;const g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ig(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ll("WebGLRenderer: "+n+" extension not supported."),s}}}function sg(i,t,e,n){const s={},a=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete s[d.id];const f=a.get(d);f&&(t.remove(f),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let M=0;if(g===void 0)return;if(f!==null){const v=f.array;M=f.version;for(let T=0,y=v.length;T<y;T+=3){const A=v[T+0],S=v[T+1],E=v[T+2];d.push(A,S,S,E,E,A)}}else{const v=g.array;M=g.version;for(let T=0,y=v.length/3-1;T<y;T+=3){const A=T+0,S=T+1,E=T+2;d.push(A,S,S,E,E,A)}}const p=new(g.count>=65535?Mu:_u)(d,1);p.version=M;const m=a.get(u);m&&t.remove(m),a.set(u,p)}function h(u){const d=a.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function ag(i,t,e){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){i.drawElements(n,d,a,u*r),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,a,u*r,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,f);let M=0;for(let p=0;p<f;p++)M+=d[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:pe("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function og(i,t,e){const n=new WeakMap,s=new Be;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let w=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let T=0;f===!0&&(T=1),g===!0&&(T=2),M===!0&&(T=3);let y=o.attributes.position.count*T,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const S=new Float32Array(y*A*4*u),E=new mu(S,y,A,u);E.type=On,E.needsUpdate=!0;const x=T*4;for(let R=0;R<u;R++){const L=p[R],I=m[R],G=v[R],W=y*A*4*R;for(let F=0;F<L.count;F++){const B=F*x;f===!0&&(s.fromBufferAttribute(L,F),S[W+B+0]=s.x,S[W+B+1]=s.y,S[W+B+2]=s.z,S[W+B+3]=0),g===!0&&(s.fromBufferAttribute(I,F),S[W+B+4]=s.x,S[W+B+5]=s.y,S[W+B+6]=s.z,S[W+B+7]=0),M===!0&&(s.fromBufferAttribute(G,F),S[W+B+8]=s.x,S[W+B+9]=s.y,S[W+B+10]=s.z,S[W+B+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new wt(y,A)},n.set(o,d),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function lg(i,t,e,n,s){let a=new WeakMap;function r(c){const h=s.render.frame,u=c.geometry,d=t.get(c,u);if(a.get(d)!==h&&(t.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const cg={[Zl]:"LINEAR_TONE_MAPPING",[Kl]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[kr]:"ACES_FILMIC_TONE_MAPPING",[Ql]:"AGX_TONE_MAPPING",[tc]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};function hg(i,t,e,n,s){const a=new vn(t,e,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new Is(t,e):void 0}),r=new vn(t,e,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),o=new en;o.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ne([0,2,0,0,2,0],2));const l=new Lu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new dt(o,l),h=new vc(-1,1,1,-1,0,1);let u=null,d=null,f=!1,g,M=null,p=[],m=!1;this.setSize=function(v,T){a.setSize(v,T),r.setSize(v,T);for(let y=0;y<p.length;y++){const A=p[y];A.setSize&&A.setSize(v,T)}},this.setEffects=function(v){p=v,m=p.length>0&&p[0].isRenderPass===!0;const T=a.width,y=a.height;for(let A=0;A<p.length;A++){const S=p[A];S.setSize&&S.setSize(T,y)}},this.begin=function(v,T){if(f||v.toneMapping===Jn&&p.length===0)return!1;if(M=T,T!==null){const y=T.width,A=T.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return m===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=Jn,!0},this.hasRenderPass=function(){return m},this.end=function(v,T){v.toneMapping=g,f=!0;let y=a,A=r;for(let S=0;S<p.length;S++){const E=p[S];if(E.enabled!==!1&&(E.render(v,A,y,T),E.needsSwap!==!1)){const x=y;y=A,A=x}}if(u!==v.outputColorSpace||d!==v.toneMapping){u=v.outputColorSpace,d=v.toneMapping,l.defines={},ce.getTransfer(u)===Se&&(l.defines.SRGB_TRANSFER="");const S=cg[d];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(M),v.render(c,h),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),r.dispose(),o.dispose(),l.dispose()}}const Bu=new rn,Ul=new Is(1,1),Ou=new mu,zu=new ff,Vu=new Eu,bh=[],Th=[],Eh=new Float32Array(16),wh=new Float32Array(9),Ah=new Float32Array(4);function Os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=bh[s];if(a===void 0&&(a=new Float32Array(s),bh[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qr(i,t){let e=Th[t];e===void 0&&(e=new Int32Array(t),Th[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ug(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Ah.set(n),i.uniformMatrix2fv(this.addr,!1,Ah),Ye(e,n)}}function gg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;wh.set(n),i.uniformMatrix3fv(this.addr,!1,wh),Ye(e,n)}}function xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Eh.set(n),i.uniformMatrix4fv(this.addr,!1,Eh),Ye(e,n)}}function vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function Sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function wg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Ul.compareFunction=e.isReversedDepthBuffer()?cc:lc,a=Ul):a=Bu,e.setTexture2D(t||a,s)}function Ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zu,s)}function Cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vu,s)}function Rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ou,s)}function Pg(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return _g;case 35668:case 35672:return Mg;case 35669:case 35673:return yg;case 5125:return Sg;case 36294:return bg;case 36295:return Tg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Lg(i,t){i.uniform1fv(this.addr,t)}function Ig(i,t){const e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function Dg(i,t){const e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function Ug(i,t){const e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function Fg(i,t){const e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ng(i,t){const e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bg(i,t){const e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Og(i,t){i.uniform1iv(this.addr,t)}function zg(i,t){i.uniform2iv(this.addr,t)}function Vg(i,t){i.uniform3iv(this.addr,t)}function Gg(i,t){i.uniform4iv(this.addr,t)}function kg(i,t){i.uniform1uiv(this.addr,t)}function Hg(i,t){i.uniform2uiv(this.addr,t)}function Wg(i,t){i.uniform3uiv(this.addr,t)}function Xg(i,t){i.uniform4uiv(this.addr,t)}function qg(i,t,e){const n=this.cache,s=t.length,a=qr(e,s);qe(n,a)||(i.uniform1iv(this.addr,a),Ye(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Ul:r=Bu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function Yg(i,t,e){const n=this.cache,s=t.length,a=qr(e,s);qe(n,a)||(i.uniform1iv(this.addr,a),Ye(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||zu,a[r])}function $g(i,t,e){const n=this.cache,s=t.length,a=qr(e,s);qe(n,a)||(i.uniform1iv(this.addr,a),Ye(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Vu,a[r])}function Zg(i,t,e){const n=this.cache,s=t.length,a=qr(e,s);qe(n,a)||(i.uniform1iv(this.addr,a),Ye(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Ou,a[r])}function Kg(i){switch(i){case 5126:return Lg;case 35664:return Ig;case 35665:return Dg;case 35666:return Ug;case 35674:return Fg;case 35675:return Ng;case 35676:return Bg;case 5124:case 35670:return Og;case 35667:case 35671:return zg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return kg;case 36294:return Hg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Zg}}class Jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}}class jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}}class Qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const Uo=/(\w+)(\])?(\[|\.)?/g;function Ch(i,t){i.seq.push(t),i.map[t.id]=t}function tx(i,t,e){const n=i.name,s=n.length;for(Uo.lastIndex=0;;){const a=Uo.exec(n),r=Uo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Ch(e,c===void 0?new Jg(o,i,t):new jg(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Qg(o),Ch(e,u)),e=u}}}class _r{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);tx(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Rh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ex=37297;let nx=0;function ix(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Ph=new ie;function sx(i){ce._getMatrix(Ph,ce.workingColorSpace,i);const t=`mat3( ${Ph.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case wr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+ix(i.getShaderSource(t),o)}else return a}function ax(i,t){const e=sx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const rx={[Zl]:"Linear",[Kl]:"Reinhard",[Jl]:"Cineon",[kr]:"ACESFilmic",[Ql]:"AgX",[tc]:"Neutral",[jl]:"Custom"};function ox(i,t){const e=rx[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const cr=new U;function lx(){ce.getLuminanceCoefficients(cr);const i=cr.x.toFixed(4),t=cr.y.toFixed(4),e=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function hx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ux(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function oa(i){return i!==""}function Ih(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(i){return i.replace(dx,px)}const fx=new Map;function px(i,t){let e=ae[t];if(e===void 0){const n=fx.get(t);if(n!==void 0)e=ae[n],Zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fl(e)}const mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(i){return i.replace(mx,gx)}function gx(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Fh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const xx={[ha]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function vx(i){return xx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _x={[Ki]:"ENVMAP_TYPE_CUBE",[Ls]:"ENVMAP_TYPE_CUBE",[Hr]:"ENVMAP_TYPE_CUBE_UV"};function Mx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":_x[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const yx={[Ls]:"ENVMAP_MODE_REFRACTION"};function Sx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bx={[$l]:"ENVMAP_BLENDING_MULTIPLY",[Xd]:"ENVMAP_BLENDING_MIX",[qd]:"ENVMAP_BLENDING_ADD"};function Tx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ex(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wx(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=vx(e),c=Mx(e),h=Sx(e),u=Tx(e),d=Ex(e),f=cx(e),g=hx(a),M=s.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(oa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(oa).join(`
`),m.length>0&&(m+=`
`)):(p=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),m=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?ae.tonemapping_pars_fragment:"",e.toneMapping!==Jn?ox("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,ax("linearToOutputTexel",e.outputColorSpace),lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),r=Fl(r),r=Ih(r,e),r=Dh(r,e),o=Fl(o),o=Ih(o,e),o=Dh(o,e),r=Uh(r),o=Uh(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const T=v+p+r,y=v+m+o,A=Rh(s,s.VERTEX_SHADER,T),S=Rh(s,s.FRAGMENT_SHADER,y);s.attachShader(M,A),s.attachShader(M,S),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function E(L){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(M)||"",G=s.getShaderInfoLog(A)||"",W=s.getShaderInfoLog(S)||"",F=I.trim(),B=G.trim(),k=W.trim();let q=!0,J=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,A,S);else{const tt=Lh(s,A,"vertex"),$=Lh(s,S,"fragment");pe("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+tt+`
`+$)}else F!==""?Zt("WebGLProgram: Program Info Log:",F):(B===""||k==="")&&(J=!1);J&&(L.diagnostics={runnable:q,programLog:F,vertexShader:{log:B,prefix:p},fragmentShader:{log:k,prefix:m}})}s.deleteShader(A),s.deleteShader(S),x=new _r(s,M),w=ux(s,M)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(M,ex)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nx++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=S,this}let Ax=0;class Cx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Rx(t),e.set(t,n)),n}}class Rx{constructor(t){this.id=Ax++,this.code=t,this.usedTimes=0}}function Px(i){return i===Ji||i===Sr||i===br}function Lx(i,t,e,n,s,a){const r=new gu,o=new Cx,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer;let d=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function M(x,w,R,L,I,G){const W=L.fog,F=I.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||B,k),J=q&&q.mapping===Hr?q.image.height:null,tt=f[x.type];x.precision!==null&&(d=n.getMaxPrecision(x.precision),d!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ht=$!==void 0?$.length:0;let ot=0;F.morphAttributes.position!==void 0&&(ot=1),F.morphAttributes.normal!==void 0&&(ot=2),F.morphAttributes.color!==void 0&&(ot=3);let It,Ut,Y,lt;if(tt){const Xt=qn[tt];It=Xt.vertexShader,Ut=Xt.fragmentShader}else It=x.vertexShader,Ut=x.fragmentShader,o.update(x),Y=o.getVertexShaderID(x),lt=o.getFragmentShaderID(x);const nt=i.getRenderTarget(),zt=i.state.buffers.depth.getReversed(),kt=I.isInstancedMesh===!0,Ot=I.isBatchedMesh===!0,ue=!!x.map,Qt=!!x.matcap,Kt=!!q,_e=!!x.aoMap,se=!!x.lightMap,Re=!!x.bumpMap,be=!!x.normalMap,$e=!!x.displacementMap,H=!!x.emissiveMap,De=!!x.metalnessMap,Jt=!!x.roughnessMap,de=x.anisotropy>0,At=x.clearcoat>0,Ie=x.dispersion>0,P=x.iridescence>0,b=x.sheen>0,X=x.transmission>0,j=de&&!!x.anisotropyMap,st=At&&!!x.clearcoatMap,vt=At&&!!x.clearcoatNormalMap,St=At&&!!x.clearcoatRoughnessMap,Z=P&&!!x.iridescenceMap,Q=P&&!!x.iridescenceThicknessMap,Ct=b&&!!x.sheenColorMap,ft=b&&!!x.sheenRoughnessMap,bt=!!x.specularMap,_t=!!x.specularColorMap,jt=!!x.specularIntensityMap,Vt=X&&!!x.transmissionMap,he=X&&!!x.thicknessMap,V=!!x.gradientMap,Mt=!!x.alphaMap,K=x.alphaTest>0,Rt=!!x.alphaHash,xt=!!x.extensions;let at=Jn;x.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(at=i.toneMapping);const Nt={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:It,fragmentShader:Ut,defines:x.defines,customVertexShaderID:Y,customFragmentShaderID:lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Ot,batchingColor:Ot&&I._colorsTexture!==null,instancing:kt,instancingColor:kt&&I.instanceColor!==null,instancingMorph:kt&&I.morphTexture!==null,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ue,matcap:Qt,envMap:Kt,envMapMode:Kt&&q.mapping,envMapCubeUVHeight:J,aoMap:_e,lightMap:se,bumpMap:Re,normalMap:be,displacementMap:$e,emissiveMap:H,normalMapObjectSpace:be&&x.normalMapType===Zd,normalMapTangentSpace:be&&x.normalMapType===Tr,packedNormalMap:be&&x.normalMapType===Tr&&Px(x.normalMap.format),metalnessMap:De,roughnessMap:Jt,anisotropy:de,anisotropyMap:j,clearcoat:At,clearcoatMap:st,clearcoatNormalMap:vt,clearcoatRoughnessMap:St,dispersion:Ie,iridescence:P,iridescenceMap:Z,iridescenceThicknessMap:Q,sheen:b,sheenColorMap:Ct,sheenRoughnessMap:ft,specularMap:bt,specularColorMap:_t,specularIntensityMap:jt,transmission:X,transmissionMap:Vt,thicknessMap:he,gradientMap:V,opaque:x.transparent===!1&&x.blending===$i&&x.alphaToCoverage===!1,alphaMap:Mt,alphaTest:K,alphaHash:Rt,combine:x.combine,mapUv:ue&&g(x.map.channel),aoMapUv:_e&&g(x.aoMap.channel),lightMapUv:se&&g(x.lightMap.channel),bumpMapUv:Re&&g(x.bumpMap.channel),normalMapUv:be&&g(x.normalMap.channel),displacementMapUv:$e&&g(x.displacementMap.channel),emissiveMapUv:H&&g(x.emissiveMap.channel),metalnessMapUv:De&&g(x.metalnessMap.channel),roughnessMapUv:Jt&&g(x.roughnessMap.channel),anisotropyMapUv:j&&g(x.anisotropyMap.channel),clearcoatMapUv:st&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:vt&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(x.sheenRoughnessMap.channel),specularMapUv:bt&&g(x.specularMap.channel),specularColorMapUv:_t&&g(x.specularColorMap.channel),specularIntensityMapUv:jt&&g(x.specularIntensityMap.channel),transmissionMapUv:Vt&&g(x.transmissionMap.channel),thicknessMapUv:he&&g(x.thicknessMap.channel),alphaMapUv:Mt&&g(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(be||de),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(ue||Mt),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:zt,skinning:I.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:ot,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:ue&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:H&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yn,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&x.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function p(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(w,x),v(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function v(x,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),x.push(r.mask)}function T(x){const w=f[x.type];let R;if(w){const L=qn[w];R=Pa.clone(L.uniforms)}else R=x.uniforms;return R}function y(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new wx(i,w,x,s),c.push(R),h.set(w,R)),R}function A(x){if(--x.usedTimes===0){const w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function E(){o.dispose()}return{getParameters:M,getProgramCacheKey:p,getUniforms:T,acquireProgram:y,releaseProgram:A,releaseShaderCache:S,programs:c,dispose:E}}function Ix(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bh(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,M,p,m){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:r(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:m},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=r(d),v.groupOrder=M,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function l(d,f,g,M,p,m){const v=o(d,f,g,M,p,m);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):e.push(v)}function c(d,f,g,M,p,m){const v=o(d,f,g,M,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||Dx),n.length>1&&n.sort(f||Nh),s.length>1&&s.sort(f||Nh)}function u(){for(let d=t,f=i.length;d<f;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:u,sort:h}}function Ux(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new Bh,i.set(n,[r])):s>=a.length?(r=new Bh,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Wt};break;case"SpotLight":e={position:new U,direction:new U,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Nx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Bx=0;function Ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zx(i){const t=new Fx,e=Nx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const s=new U,a=new xe,r=new xe;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,M=0,p=0,m=0,v=0,T=0,y=0,A=0,S=0,E=0;c.sort(Ox);for(let w=0,R=c.length;w<R;w++){const L=c[w],I=L.color,G=L.intensity,W=L.distance;let F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ji?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=I.r*G,u+=I.g*G,d+=I.b*G;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],G);E++}else if(L.isDirectionalLight){const B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const k=L.shadow,q=e.get(L);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=L.shadow.matrix,v++}n.directional[f]=B,f++}else if(L.isSpotLight){const B=t.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(I).multiplyScalar(G),B.distance=W,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[M]=B;const k=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,k.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[M]=k.matrix,L.castShadow){const q=e.get(L);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=F,y++}M++}else if(L.isRectAreaLight){const B=t.get(L);B.color.copy(I).multiplyScalar(G),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=B,p++}else if(L.isPointLight){const B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const k=L.shadow,q=e.get(L);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,q.shadowCameraNear=k.camera.near,q.shadowCameraFar=k.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=L.shadow.matrix,T++}n.point[g]=B,g++}else if(L.isHemisphereLight){const B=t.get(L);B.skyColor.copy(L.color).multiplyScalar(G),B.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[m]=B,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const x=n.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==M||x.rectAreaLength!==p||x.hemiLength!==m||x.numDirectionalShadows!==v||x.numPointShadows!==T||x.numSpotShadows!==y||x.numSpotMaps!==A||x.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=M,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,x.directionalLength=f,x.pointLength=g,x.spotLength=M,x.rectAreaLength=p,x.hemiLength=m,x.numDirectionalShadows=v,x.numPointShadows=T,x.numSpotShadows=y,x.numSpotMaps=A,x.numLightProbes=E,n.version=Bx++)}function l(c,h){let u=0,d=0,f=0,g=0,M=0;const p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const T=c[m];if(T.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(T.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(T.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(p),r.identity(),a.copy(T.matrixWorld),a.premultiply(p),r.extractRotation(a),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(T.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(p),d++}else if(T.isHemisphereLight){const y=n.hemi[M];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(p),M++}}}return{setup:o,setupView:l,state:n}}function Oh(i){const t=new zx(i),e=[],n=[],s=[];function a(d){u.camera=d,e.length=0,n.length=0,s.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function l(d){s.push(d)}function c(){t.setup(e)}function h(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function Vx(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Oh(i),t.set(s,[o])):a>=r.length?(o=new Oh(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
}`,Hx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Wx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],zh=new xe,aa=new U,Fo=new U;function Xx(i,t,e){let n=new dc;const s=new wt,a=new wt,r=new Be,o=new Qf,l=new tp,c={},h=e.maxTextureSize,u={[Ri]:hn,[hn]:Ri,[Yn]:Yn},d=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Gx,fragmentShader:kx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new en;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new dt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let m=this.type;this.render=function(S,E,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===wd&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ha);const w=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Kn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const G=m!==this.type;G&&E.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(F=>F.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,F=S.length;W<F;W++){const B=S[W],k=B.shadow;if(k===void 0){Zt("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const q=k.getFrameExtents();s.multiply(q),a.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/q.x),s.x=a.x*q.x,k.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/q.y),s.y=a.y*q.y,k.mapSize.y=a.y));const J=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=J,k.map===null||G===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ra){if(B.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new vn(s.x,s.y,{format:Ji,type:Tn,minFilter:an,magFilter:an,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new Is(s.x,s.y,On),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=di,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=tn,k.map.depthTexture.magFilter=tn}else B.isPointLight?(k.map=new Nu(s.x),k.map.depthTexture=new Df(s.x,jn)):(k.map=new vn(s.x,s.y),k.map.depthTexture=new Is(s.x,s.y,jn)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=di,this.type===ha?(k.map.depthTexture.compareFunction=J?cc:lc,k.map.depthTexture.minFilter=an,k.map.depthTexture.magFilter=an):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=tn,k.map.depthTexture.magFilter=tn);k.camera.updateProjectionMatrix()}const tt=k.map.isWebGLCubeRenderTarget?6:1;for(let $=0;$<tt;$++){if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,$),i.clear();else{$===0&&(i.setRenderTarget(k.map),i.clear());const ht=k.getViewport($);r.set(a.x*ht.x,a.y*ht.y,a.x*ht.z,a.y*ht.w),I.viewport(r)}if(B.isPointLight){const ht=k.camera,ot=k.matrix,It=B.distance||ht.far;It!==ht.far&&(ht.far=It,ht.updateProjectionMatrix()),aa.setFromMatrixPosition(B.matrixWorld),ht.position.copy(aa),Fo.copy(ht.position),Fo.add(Hx[$]),ht.up.copy(Wx[$]),ht.lookAt(Fo),ht.updateMatrixWorld(),ot.makeTranslation(-aa.x,-aa.y,-aa.z),zh.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),k._frustum.setFromProjectionMatrix(zh,ht.coordinateSystem,ht.reversedDepth)}else k.updateMatrices(B);n=k.getFrustum(),y(E,x,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===ra&&v(k,x),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,R,L)};function v(S,E){const x=t.update(M);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new vn(s.x,s.y,{format:Ji,type:Tn})),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,x,d,M,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,x,f,M,null)}function T(S,E,x,w){let R=null;const L=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=x.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const I=R.uuid,G=E.uuid;let W=c[I];W===void 0&&(W={},c[I]=W);let F=W[G];F===void 0&&(F=R.clone(),W[G]=F,E.addEventListener("dispose",A)),R=F}if(R.visible=E.visible,R.wireframe=E.wireframe,w===ra?R.side=E.shadowSide!==null?E.shadowSide:E.side:R.side=E.shadowSide!==null?E.shadowSide:u[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const I=i.properties.get(R);I.light=x}return R}function y(S,E,x,w,R){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===ra)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);const G=t.update(S),W=S.material;if(Array.isArray(W)){const F=G.groups;for(let B=0,k=F.length;B<k;B++){const q=F[B],J=W[q.materialIndex];if(J&&J.visible){const tt=T(S,J,w,R);S.onBeforeShadow(i,S,E,x,G,tt,q),i.renderBufferDirect(x,null,G,tt,S,q),S.onAfterShadow(i,S,E,x,G,tt,q)}}}else if(W.visible){const F=T(S,W,w,R);S.onBeforeShadow(i,S,E,x,G,F,null),i.renderBufferDirect(x,null,G,F,S,null),S.onAfterShadow(i,S,E,x,G,F,null)}}const I=S.children;for(let G=0,W=I.length;G<W;G++)y(I[G],E,x,w,R)}function A(S){S.target.removeEventListener("dispose",A);for(const x in c){const w=c[x],R=S.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function qx(i,t){function e(){let V=!1;const Mt=new Be;let K=null;const Rt=new Be(0,0,0,0);return{setMask:function(xt){K!==xt&&!V&&(i.colorMask(xt,xt,xt,xt),K=xt)},setLocked:function(xt){V=xt},setClear:function(xt,at,Nt,Xt,ee){ee===!0&&(xt*=Xt,at*=Xt,Nt*=Xt),Mt.set(xt,at,Nt,Xt),Rt.equals(Mt)===!1&&(i.clearColor(xt,at,Nt,Xt),Rt.copy(Mt))},reset:function(){V=!1,K=null,Rt.set(-1,0,0,0)}}}function n(){let V=!1,Mt=!1,K=null,Rt=null,xt=null;return{setReversed:function(at){if(Mt!==at){const Nt=t.get("EXT_clip_control");at?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),Mt=at;const Xt=xt;xt=null,this.setClear(Xt)}},getReversed:function(){return Mt},setTest:function(at){at?nt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(at){K!==at&&!V&&(i.depthMask(at),K=at)},setFunc:function(at){if(Mt&&(at=rf[at]),Rt!==at){switch(at){case qo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case $o:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=at}},setLocked:function(at){V=at},setClear:function(at){xt!==at&&(xt=at,Mt&&(at=1-at),i.clearDepth(at))},reset:function(){V=!1,K=null,Rt=null,xt=null,Mt=!1}}}function s(){let V=!1,Mt=null,K=null,Rt=null,xt=null,at=null,Nt=null,Xt=null,ee=null;return{setTest:function(ye){V||(ye?nt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(ye){Mt!==ye&&!V&&(i.stencilMask(ye),Mt=ye)},setFunc:function(ye,Dn,Ge){(K!==ye||Rt!==Dn||xt!==Ge)&&(i.stencilFunc(ye,Dn,Ge),K=ye,Rt=Dn,xt=Ge)},setOp:function(ye,Dn,Ge){(at!==ye||Nt!==Dn||Xt!==Ge)&&(i.stencilOp(ye,Dn,Ge),at=ye,Nt=Dn,Xt=Ge)},setLocked:function(ye){V=ye},setClear:function(ye){ee!==ye&&(i.clearStencil(ye),ee=ye)},reset:function(){V=!1,Mt=null,K=null,Rt=null,xt=null,at=null,Nt=null,Xt=null,ee=null}}}const a=new e,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,T=null,y=null,A=null,S=null,E=null,x=new Wt(0,0,0),w=0,R=!1,L=null,I=null,G=null,W=null,F=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,q=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(J)[1]),k=q>=1):J.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),k=q>=2);let tt=null,$={};const ht=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),It=new Be().fromArray(ht),Ut=new Be().fromArray(ot);function Y(V,Mt,K,Rt){const xt=new Uint8Array(4),at=i.createTexture();i.bindTexture(V,at),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<K;Nt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(Mt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return at}const lt={};lt[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),r.setFunc(Ps),Re(!1),be(Fc),nt(i.CULL_FACE),_e(Kn);function nt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function zt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function kt(V,Mt){return d[V]!==Mt?(i.bindFramebuffer(V,Mt),d[V]=Mt,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Mt),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Ot(V,Mt){let K=g,Rt=!1;if(V){K=f.get(Mt),K===void 0&&(K=[],f.set(Mt,K));const xt=V.textures;if(K.length!==xt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Nt=xt.length;at<Nt;at++)K[at]=i.COLOR_ATTACHMENT0+at;K.length=xt.length,Rt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(K)}function ue(V){return M!==V?(i.useProgram(V),M=V,!0):!1}const Qt={[ki]:i.FUNC_ADD,[Cd]:i.FUNC_SUBTRACT,[Rd]:i.FUNC_REVERSE_SUBTRACT};Qt[Pd]=i.MIN,Qt[Ld]=i.MAX;const Kt={[Id]:i.ZERO,[Dd]:i.ONE,[Ud]:i.SRC_COLOR,[Wo]:i.SRC_ALPHA,[Vd]:i.SRC_ALPHA_SATURATE,[Od]:i.DST_COLOR,[Nd]:i.DST_ALPHA,[Fd]:i.ONE_MINUS_SRC_COLOR,[Xo]:i.ONE_MINUS_SRC_ALPHA,[zd]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[kd]:i.ONE_MINUS_CONSTANT_COLOR,[Hd]:i.CONSTANT_ALPHA,[Wd]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(V,Mt,K,Rt,xt,at,Nt,Xt,ee,ye){if(V===Kn){p===!0&&(zt(i.BLEND),p=!1);return}if(p===!1&&(nt(i.BLEND),p=!0),V!==Ad){if(V!==m||ye!==R){if((v!==ki||A!==ki)&&(i.blendEquation(i.FUNC_ADD),v=ki,A=ki),ye)switch(V){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFunc(i.ONE,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pe("WebGLState: Invalid blending: ",V);break}else switch(V){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nc:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",V);break}T=null,y=null,S=null,E=null,x.set(0,0,0),w=0,m=V,R=ye}return}xt=xt||Mt,at=at||K,Nt=Nt||Rt,(Mt!==v||xt!==A)&&(i.blendEquationSeparate(Qt[Mt],Qt[xt]),v=Mt,A=xt),(K!==T||Rt!==y||at!==S||Nt!==E)&&(i.blendFuncSeparate(Kt[K],Kt[Rt],Kt[at],Kt[Nt]),T=K,y=Rt,S=at,E=Nt),(Xt.equals(x)===!1||ee!==w)&&(i.blendColor(Xt.r,Xt.g,Xt.b,ee),x.copy(Xt),w=ee),m=V,R=!1}function se(V,Mt){V.side===Yn?zt(i.CULL_FACE):nt(i.CULL_FACE);let K=V.side===hn;Mt&&(K=!K),Re(K),V.blending===$i&&V.transparent===!1?_e(Kn):_e(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),a.setMask(V.colorWrite);const Rt=V.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),H(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(V){L!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),L=V)}function be(V){V!==Td?(nt(i.CULL_FACE),V!==I&&(V===Fc?i.cullFace(i.BACK):V===Ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),I=V}function $e(V){V!==G&&(k&&i.lineWidth(V),G=V)}function H(V,Mt,K){V?(nt(i.POLYGON_OFFSET_FILL),(W!==Mt||F!==K)&&(W=Mt,F=K,r.getReversed()&&(Mt=-Mt),i.polygonOffset(Mt,K))):zt(i.POLYGON_OFFSET_FILL)}function De(V){V?nt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function Jt(V){V===void 0&&(V=i.TEXTURE0+B-1),tt!==V&&(i.activeTexture(V),tt=V)}function de(V,Mt,K){K===void 0&&(tt===null?K=i.TEXTURE0+B-1:K=tt);let Rt=$[K];Rt===void 0&&(Rt={type:void 0,texture:void 0},$[K]=Rt),(Rt.type!==V||Rt.texture!==Mt)&&(tt!==K&&(i.activeTexture(K),tt=K),i.bindTexture(V,Mt||lt[V]),Rt.type=V,Rt.texture=Mt)}function At(){const V=$[tt];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Ie(){try{i.compressedTexImage2D(...arguments)}catch(V){pe("WebGLState:",V)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(V){pe("WebGLState:",V)}}function b(){try{i.texSubImage2D(...arguments)}catch(V){pe("WebGLState:",V)}}function X(){try{i.texSubImage3D(...arguments)}catch(V){pe("WebGLState:",V)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(V){pe("WebGLState:",V)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(V){pe("WebGLState:",V)}}function vt(){try{i.texStorage2D(...arguments)}catch(V){pe("WebGLState:",V)}}function St(){try{i.texStorage3D(...arguments)}catch(V){pe("WebGLState:",V)}}function Z(){try{i.texImage2D(...arguments)}catch(V){pe("WebGLState:",V)}}function Q(){try{i.texImage3D(...arguments)}catch(V){pe("WebGLState:",V)}}function Ct(V){return u[V]!==void 0?u[V]:i.getParameter(V)}function ft(V,Mt){u[V]!==Mt&&(i.pixelStorei(V,Mt),u[V]=Mt)}function bt(V){It.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),It.copy(V))}function _t(V){Ut.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Ut.copy(V))}function jt(V,Mt){let K=c.get(Mt);K===void 0&&(K=new WeakMap,c.set(Mt,K));let Rt=K.get(V);Rt===void 0&&(Rt=i.getUniformBlockIndex(Mt,V.name),K.set(V,Rt))}function Vt(V,Mt){const Rt=c.get(Mt).get(V);l.get(Mt)!==Rt&&(i.uniformBlockBinding(Mt,Rt,V.__bindingPointIndex),l.set(Mt,Rt))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,$={},d={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,T=null,y=null,A=null,S=null,E=null,x=new Wt(0,0,0),w=0,R=!1,L=null,I=null,G=null,W=null,F=null,It.set(0,0,i.canvas.width,i.canvas.height),Ut.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:nt,disable:zt,bindFramebuffer:kt,drawBuffers:Ot,useProgram:ue,setBlending:_e,setMaterial:se,setFlipSided:Re,setCullFace:be,setLineWidth:$e,setPolygonOffset:H,setScissorTest:De,activeTexture:Jt,bindTexture:de,unbindTexture:At,compressedTexImage2D:Ie,compressedTexImage3D:P,texImage2D:Z,texImage3D:Q,pixelStorei:ft,getParameter:Ct,updateUBOMapping:jt,uniformBlockBinding:Vt,texStorage2D:vt,texStorage3D:St,texSubImage2D:b,texSubImage3D:X,compressedTexSubImage2D:j,compressedTexSubImage3D:st,scissor:bt,viewport:_t,reset:he}}function Yx(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,u=new Set;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(P,b){return g?new OffscreenCanvas(P,b):Ar("canvas")}function p(P,b,X){let j=1;const st=Ie(P);if((st.width>X||st.height>X)&&(j=X/Math.max(st.width,st.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const vt=Math.floor(j*st.width),St=Math.floor(j*st.height);d===void 0&&(d=M(vt,St));const Z=b?M(vt,St):d;return Z.width=vt,Z.height=St,Z.getContext("2d").drawImage(P,0,0,vt,St),Zt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+vt+"x"+St+")."),Z}else return"data"in P&&Zt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function m(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,b,X,j,st,vt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let St;j&&(St=t.get("EXT_texture_norm16"),St||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===i.RED&&(X===i.FLOAT&&(Z=i.R32F),X===i.HALF_FLOAT&&(Z=i.R16F),X===i.UNSIGNED_BYTE&&(Z=i.R8),X===i.UNSIGNED_SHORT&&St&&(Z=St.R16_EXT),X===i.SHORT&&St&&(Z=St.R16_SNORM_EXT)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Z=i.R8UI),X===i.UNSIGNED_SHORT&&(Z=i.R16UI),X===i.UNSIGNED_INT&&(Z=i.R32UI),X===i.BYTE&&(Z=i.R8I),X===i.SHORT&&(Z=i.R16I),X===i.INT&&(Z=i.R32I)),b===i.RG&&(X===i.FLOAT&&(Z=i.RG32F),X===i.HALF_FLOAT&&(Z=i.RG16F),X===i.UNSIGNED_BYTE&&(Z=i.RG8),X===i.UNSIGNED_SHORT&&St&&(Z=St.RG16_EXT),X===i.SHORT&&St&&(Z=St.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Z=i.RG8UI),X===i.UNSIGNED_SHORT&&(Z=i.RG16UI),X===i.UNSIGNED_INT&&(Z=i.RG32UI),X===i.BYTE&&(Z=i.RG8I),X===i.SHORT&&(Z=i.RG16I),X===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),X===i.UNSIGNED_INT&&(Z=i.RGB32UI),X===i.BYTE&&(Z=i.RGB8I),X===i.SHORT&&(Z=i.RGB16I),X===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),X===i.UNSIGNED_INT&&(Z=i.RGBA32UI),X===i.BYTE&&(Z=i.RGBA8I),X===i.SHORT&&(Z=i.RGBA16I),X===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(X===i.UNSIGNED_SHORT&&St&&(Z=St.RGB16_EXT),X===i.SHORT&&St&&(Z=St.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){const Q=vt?wr:ce.getTransfer(st);X===i.FLOAT&&(Z=i.RGBA32F),X===i.HALF_FLOAT&&(Z=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Z=Q===Se?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&St&&(Z=St.RGBA16_EXT),X===i.SHORT&&St&&(Z=St.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function A(P,b){let X;return P?b===null||b===jn||b===Ca?X=i.DEPTH24_STENCIL8:b===On?X=i.DEPTH32F_STENCIL8:b===Aa&&(X=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===jn||b===Ca?X=i.DEPTH_COMPONENT24:b===On?X=i.DEPTH_COMPONENT32F:b===Aa&&(X=i.DEPTH_COMPONENT16),X}function S(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==tn&&P.minFilter!==an?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function E(P){const b=P.target;b.removeEventListener("dispose",E),w(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&u.delete(b)}function x(P){const b=P.target;b.removeEventListener("dispose",x),L(b)}function w(P){const b=n.get(P);if(b.__webglInit===void 0)return;const X=P.source,j=f.get(X);if(j){const st=j[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&R(P),Object.keys(j).length===0&&f.delete(X)}n.remove(P)}function R(P){const b=n.get(P);i.deleteTexture(b.__webglTexture);const X=P.source,j=f.get(X);delete j[b.__cacheKey],r.memory.textures--}function L(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let st=0;st<b.__webglFramebuffer[j].length;st++)i.deleteFramebuffer(b.__webglFramebuffer[j][st]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const X=P.textures;for(let j=0,st=X.length;j<st;j++){const vt=n.get(X[j]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),r.memory.textures--),n.remove(X[j])}n.remove(P)}let I=0;function G(){I=0}function W(){return I}function F(P){I=P}function B(){const P=I;return P>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function k(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function q(P,b){const X=n.get(P);if(P.isVideoTexture&&de(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){const j=P.image;if(j===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(X,P,b);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function J(P,b){const X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){zt(X,P,b);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function tt(P,b){const X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){zt(X,P,b);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function $(P,b){const X=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&X.__version!==P.version){kt(X,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}const ht={[wa]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},ot={[tn]:i.NEAREST,[Yd]:i.NEAREST_MIPMAP_NEAREST,[Na]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Qr]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},It={[Kd]:i.NEVER,[ef]:i.ALWAYS,[Jd]:i.LESS,[lc]:i.LEQUAL,[jd]:i.EQUAL,[cc]:i.GEQUAL,[Qd]:i.GREATER,[tf]:i.NOTEQUAL};function Ut(P,b){if(b.type===On&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===an||b.magFilter===Qr||b.magFilter===Na||b.magFilter===Xi||b.minFilter===an||b.minFilter===Qr||b.minFilter===Na||b.minFilter===Xi)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ht[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ht[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ht[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ot[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ot[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,It[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===tn||b.minFilter!==Na&&b.minFilter!==Xi||b.type===On&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Y(P,b){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",E));const j=b.source;let st=f.get(j);st===void 0&&(st={},f.set(j,st));const vt=k(b);if(vt!==P.__cacheKey){st[vt]===void 0&&(st[vt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,X=!0),st[vt].usedTimes++;const St=st[P.__cacheKey];St!==void 0&&(st[P.__cacheKey].usedTimes--,St.usedTimes===0&&R(b)),P.__cacheKey=vt,P.__webglTexture=st[vt].texture}return X}function lt(P,b,X){return Math.floor(Math.floor(P/X)/b)}function nt(P,b,X,j){const vt=P.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,X,j,b.data);else{vt.sort((ft,bt)=>ft.start-bt.start);let St=0;for(let ft=1;ft<vt.length;ft++){const bt=vt[St],_t=vt[ft],jt=bt.start+bt.count,Vt=lt(_t.start,b.width,4),he=lt(bt.start,b.width,4);_t.start<=jt+1&&Vt===he&&lt(_t.start+_t.count-1,b.width,4)===Vt?bt.count=Math.max(bt.count,_t.start+_t.count-bt.start):(++St,vt[St]=_t)}vt.length=St+1;const Z=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ft=0,bt=vt.length;ft<bt;ft++){const _t=vt[ft],jt=Math.floor(_t.start/4),Vt=Math.ceil(_t.count/4),he=jt%b.width,V=Math.floor(jt/b.width),Mt=Vt,K=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,he),e.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,he,V,Mt,K,X,j,b.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function zt(P,b,X){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);const st=Y(P,b),vt=b.source;e.bindTexture(j,P.__webglTexture,i.TEXTURE0+X);const St=n.get(vt);if(vt.version!==St.__version||st===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const K=ce.getPrimaries(ce.workingColorSpace),Rt=b.colorSpace===oi?null:ce.getPrimaries(b.colorSpace),xt=b.colorSpace===oi||K===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=p(b.image,!1,s.maxTextureSize);Q=At(b,Q);const Ct=a.convert(b.format,b.colorSpace),ft=a.convert(b.type);let bt=y(b.internalFormat,Ct,ft,b.normalized,b.colorSpace,b.isVideoTexture);Ut(j,b);let _t;const jt=b.mipmaps,Vt=b.isVideoTexture!==!0,he=St.__version===void 0||st===!0,V=vt.dataReady,Mt=S(b,Q);if(b.isDepthTexture)bt=A(b.format===qi,b.type),he&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,bt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,bt,Q.width,Q.height,0,Ct,ft,null));else if(b.isDataTexture)if(jt.length>0){Vt&&he&&e.texStorage2D(i.TEXTURE_2D,Mt,bt,jt[0].width,jt[0].height);for(let K=0,Rt=jt.length;K<Rt;K++)_t=jt[K],Vt?V&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,_t.width,_t.height,Ct,ft,_t.data):e.texImage2D(i.TEXTURE_2D,K,bt,_t.width,_t.height,0,Ct,ft,_t.data);b.generateMipmaps=!1}else Vt?(he&&e.texStorage2D(i.TEXTURE_2D,Mt,bt,Q.width,Q.height),V&&nt(b,Q,Ct,ft)):e.texImage2D(i.TEXTURE_2D,0,bt,Q.width,Q.height,0,Ct,ft,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Vt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,bt,jt[0].width,jt[0].height,Q.depth);for(let K=0,Rt=jt.length;K<Rt;K++)if(_t=jt[K],b.format!==zn)if(Ct!==null)if(Vt){if(V)if(b.layerUpdates.size>0){const xt=xh(_t.width,_t.height,b.format,b.type);for(const at of b.layerUpdates){const Nt=_t.data.subarray(at*xt/_t.data.BYTES_PER_ELEMENT,(at+1)*xt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,at,_t.width,_t.height,1,Ct,Nt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,Q.depth,Ct,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,bt,_t.width,_t.height,Q.depth,0,_t.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,Q.depth,Ct,ft,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,bt,_t.width,_t.height,Q.depth,0,Ct,ft,_t.data)}else{Vt&&he&&e.texStorage2D(i.TEXTURE_2D,Mt,bt,jt[0].width,jt[0].height);for(let K=0,Rt=jt.length;K<Rt;K++)_t=jt[K],b.format!==zn?Ct!==null?Vt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,_t.width,_t.height,Ct,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,K,bt,_t.width,_t.height,0,_t.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?V&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,_t.width,_t.height,Ct,ft,_t.data):e.texImage2D(i.TEXTURE_2D,K,bt,_t.width,_t.height,0,Ct,ft,_t.data)}else if(b.isDataArrayTexture)if(Vt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,bt,Q.width,Q.height,Q.depth),V)if(b.layerUpdates.size>0){const K=xh(Q.width,Q.height,b.format,b.type);for(const Rt of b.layerUpdates){const xt=Q.data.subarray(Rt*K/Q.data.BYTES_PER_ELEMENT,(Rt+1)*K/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,Q.width,Q.height,1,Ct,ft,xt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Ct,ft,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,Q.width,Q.height,Q.depth,0,Ct,ft,Q.data);else if(b.isData3DTexture)Vt?(he&&e.texStorage3D(i.TEXTURE_3D,Mt,bt,Q.width,Q.height,Q.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Ct,ft,Q.data)):e.texImage3D(i.TEXTURE_3D,0,bt,Q.width,Q.height,Q.depth,0,Ct,ft,Q.data);else if(b.isFramebufferTexture){if(he)if(Vt)e.texStorage2D(i.TEXTURE_2D,Mt,bt,Q.width,Q.height);else{let K=Q.width,Rt=Q.height;for(let xt=0;xt<Mt;xt++)e.texImage2D(i.TEXTURE_2D,xt,bt,K,Rt,0,Ct,ft,null),K>>=1,Rt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const K=i.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),Q.parentNode!==K){K.appendChild(Q),u.add(b),K.onpaint=Xt=>{const ee=Xt.changedElements;for(const ye of u)ee.includes(ye.image)&&(ye.needsUpdate=!0)},K.requestPaint();return}const Rt=0,xt=i.RGBA,at=i.RGBA,Nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,Rt,xt,at,Nt,Q),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(jt.length>0){if(Vt&&he){const K=Ie(jt[0]);e.texStorage2D(i.TEXTURE_2D,Mt,bt,K.width,K.height)}for(let K=0,Rt=jt.length;K<Rt;K++)_t=jt[K],Vt?V&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ct,ft,_t):e.texImage2D(i.TEXTURE_2D,K,bt,Ct,ft,_t);b.generateMipmaps=!1}else if(Vt){if(he){const K=Ie(Q);e.texStorage2D(i.TEXTURE_2D,Mt,bt,K.width,K.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,ft,Q)}else e.texImage2D(i.TEXTURE_2D,0,bt,Ct,ft,Q);m(b)&&v(j),St.__version=vt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function kt(P,b,X){if(b.image.length!==6)return;const j=Y(P,b),st=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);const vt=n.get(st);if(st.version!==vt.__version||j===!0){e.activeTexture(i.TEXTURE0+X);const St=ce.getPrimaries(ce.workingColorSpace),Z=b.colorSpace===oi?null:ce.getPrimaries(b.colorSpace),Q=b.colorSpace===oi||St===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const Ct=b.isCompressedTexture||b.image[0].isCompressedTexture,ft=b.image[0]&&b.image[0].isDataTexture,bt=[];for(let at=0;at<6;at++)!Ct&&!ft?bt[at]=p(b.image[at],!0,s.maxCubemapSize):bt[at]=ft?b.image[at].image:b.image[at],bt[at]=At(b,bt[at]);const _t=bt[0],jt=a.convert(b.format,b.colorSpace),Vt=a.convert(b.type),he=y(b.internalFormat,jt,Vt,b.normalized,b.colorSpace),V=b.isVideoTexture!==!0,Mt=vt.__version===void 0||j===!0,K=st.dataReady;let Rt=S(b,_t);Ut(i.TEXTURE_CUBE_MAP,b);let xt;if(Ct){V&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,he,_t.width,_t.height);for(let at=0;at<6;at++){xt=bt[at].mipmaps;for(let Nt=0;Nt<xt.length;Nt++){const Xt=xt[Nt];b.format!==zn?jt!==null?V?K&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt,0,0,Xt.width,Xt.height,jt,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt,he,Xt.width,Xt.height,0,Xt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt,0,0,Xt.width,Xt.height,jt,Vt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt,he,Xt.width,Xt.height,0,jt,Vt,Xt.data)}}}else{if(xt=b.mipmaps,V&&Mt){xt.length>0&&Rt++;const at=Ie(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,he,at.width,at.height)}for(let at=0;at<6;at++)if(ft){V?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,bt[at].width,bt[at].height,jt,Vt,bt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,he,bt[at].width,bt[at].height,0,jt,Vt,bt[at].data);for(let Nt=0;Nt<xt.length;Nt++){const ee=xt[Nt].image[at].image;V?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt+1,0,0,ee.width,ee.height,jt,Vt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt+1,he,ee.width,ee.height,0,jt,Vt,ee.data)}}else{V?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,jt,Vt,bt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,he,jt,Vt,bt[at]);for(let Nt=0;Nt<xt.length;Nt++){const Xt=xt[Nt];V?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt+1,0,0,jt,Vt,Xt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt+1,he,jt,Vt,Xt.image[at])}}}m(b)&&v(i.TEXTURE_CUBE_MAP),vt.__version=st.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ot(P,b,X,j,st,vt){const St=a.convert(X.format,X.colorSpace),Z=a.convert(X.type),Q=y(X.internalFormat,St,Z,X.normalized,X.colorSpace),Ct=n.get(b),ft=n.get(X);if(ft.__renderTarget=b,!Ct.__hasExternalTextures){const bt=Math.max(1,b.width>>vt),_t=Math.max(1,b.height>>vt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,vt,Q,bt,_t,b.depth,0,St,Z,null):e.texImage2D(st,vt,Q,bt,_t,0,St,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Jt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,st,ft.__webglTexture,0,De(b)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,st,ft.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(P,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const j=b.depthTexture,st=j&&j.isDepthTexture?j.type:null,vt=A(b.stencilBuffer,st),St=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Jt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(b),vt,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(b),vt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,vt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,P)}else{const j=b.textures;for(let st=0;st<j.length;st++){const vt=j[st],St=a.convert(vt.format,vt.colorSpace),Z=a.convert(vt.type),Q=y(vt.internalFormat,St,Z,vt.normalized,vt.colorSpace);Jt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(b),Q,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(P,b,X){const j=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(b.depthTexture);if(st.__renderTarget=b,(!st.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j){if(st.__webglInit===void 0&&(st.__webglInit=!0,b.depthTexture.addEventListener("dispose",E)),st.__webglTexture===void 0){st.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,b.depthTexture);const Ct=a.convert(b.depthTexture.format),ft=a.convert(b.depthTexture.type);let bt;b.depthTexture.format===di?bt=i.DEPTH_COMPONENT24:b.depthTexture.format===qi&&(bt=i.DEPTH24_STENCIL8);for(let _t=0;_t<6;_t++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,bt,b.width,b.height,0,Ct,ft,null)}}else q(b.depthTexture,0);const vt=st.__webglTexture,St=De(b),Z=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Q=b.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===di)Jt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Z,vt,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,Q,Z,vt,0);else if(b.depthTexture.format===qi)Jt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Z,vt,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,Q,Z,vt,0);else throw new Error("Unknown depthTexture format")}function Kt(P){const b=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",st)};j.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=j}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let j=0;j<6;j++)Qt(b.__webglFramebuffer[j],P,j);else{const j=P.texture.mipmaps;j&&j.length>0?Qt(b.__webglFramebuffer[0],P,0):Qt(b.__webglFramebuffer,P,0)}else if(X){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),ue(b.__webglDepthbuffer[j],P,!1);else{const st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,vt)}}else{const j=P.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ue(b.__webglDepthbuffer,P,!1);else{const st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,vt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(P,b,X){const j=n.get(P);b!==void 0&&Ot(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Kt(P)}function se(P){const b=P.texture,X=n.get(P),j=n.get(b);P.addEventListener("dispose",x);const st=P.textures,vt=P.isWebGLCubeRenderTarget===!0,St=st.length>1;if(St||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,r.memory.textures++),vt){X.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[Z]=[];for(let Q=0;Q<b.mipmaps.length;Q++)X.__webglFramebuffer[Z][Q]=i.createFramebuffer()}else X.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)X.__webglFramebuffer[Z]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(St)for(let Z=0,Q=st.length;Z<Q;Z++){const Ct=n.get(st[Z]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),r.memory.textures++)}if(P.samples>0&&Jt(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Z=0;Z<st.length;Z++){const Q=st[Z];X.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Z]);const Ct=a.convert(Q.format,Q.colorSpace),ft=a.convert(Q.type),bt=y(Q.internalFormat,Ct,ft,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),_t=De(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,bt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,X.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps&&b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Ot(X.__webglFramebuffer[Z][Q],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else Ot(X.__webglFramebuffer[Z],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);m(b)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let Z=0,Q=st.length;Z<Q;Z++){const Ct=st[Z],ft=n.get(Ct);let bt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(bt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,ft.__webglTexture),Ut(bt,Ct),Ot(X.__webglFramebuffer,P,Ct,i.COLOR_ATTACHMENT0+Z,bt,0),m(Ct)&&v(bt)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,j.__webglTexture),Ut(Z,b),b.mipmaps&&b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Ot(X.__webglFramebuffer[Q],P,b,i.COLOR_ATTACHMENT0,Z,Q);else Ot(X.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,Z,0);m(b)&&v(Z),e.unbindTexture()}P.depthBuffer&&Kt(P)}function Re(P){const b=P.textures;for(let X=0,j=b.length;X<j;X++){const st=b[X];if(m(st)){const vt=T(P),St=n.get(st).__webglTexture;e.bindTexture(vt,St),v(vt),e.unbindTexture()}}}const be=[],$e=[];function H(P){if(P.samples>0){if(Jt(P)===!1){const b=P.textures,X=P.width,j=P.height;let st=i.COLOR_BUFFER_BIT;const vt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(P),Z=b.length>1;if(Z)for(let Ct=0;Ct<b.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer);const Q=P.texture.mipmaps;Q&&Q.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ct=0;Ct<b.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ct]);const ft=n.get(b[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,X,j,0,0,X,j,st,i.NEAREST),l===!0&&(be.length=0,$e.length=0,be.push(i.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.resolveDepthBuffer===!1&&(be.push(vt),$e.push(vt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$e)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let Ct=0;Ct<b.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ct]);const ft=n.get(b[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function De(P){return Math.min(s.maxSamples,P.samples)}function Jt(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function de(P){const b=r.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function At(P,b){const X=P.colorSpace,j=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Er&&X!==oi&&(ce.getTransfer(X)===Se?(j!==zn||st!==bn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",X)),b}function Ie(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.getTextureUnits=W,this.setTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=J,this.setTexture3D=tt,this.setTextureCube=$,this.rebindTextures=_e,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=Jt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function $x(i,t){function e(n,s=oi){let a;const r=ce.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lu)return i.BYTE;if(n===cu)return i.SHORT;if(n===Aa)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===fu)return i.RGB;if(n===zn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===rc)return i.RG_INTEGER;if(n===oc)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===xr)if(r===Se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===pr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===pr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===tl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===al||n===rl||n===ol||n===ll||n===Sr||n===cl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===sl||n===al)return r===Se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===rl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===ol)return a.COMPRESSED_R11_EAC;if(n===ll)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Sr)return a.COMPRESSED_RG11_EAC;if(n===cl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===Ml||n===yl||n===Sl||n===bl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===hl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===El||n===wl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Tl)return r===Se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===El)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===Cl||n===br||n===Rl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Al)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===br)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ca?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`;class Jx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new wu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Je({vertexShader:Zx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dt(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jx extends ji{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",p=new Jx,m={},v=e.getContextAttributes();let T=null,y=null;const A=[],S=[],E=new wt;let x=null;const w=new mn;w.viewport=new Be;const R=new mn;R.viewport=new Be;const L=[w,R],I=new rp;let G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let lt=A[Y];return lt===void 0&&(lt=new oo,A[Y]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Y){let lt=A[Y];return lt===void 0&&(lt=new oo,A[Y]=lt),lt.getGripSpace()},this.getHand=function(Y){let lt=A[Y];return lt===void 0&&(lt=new oo,A[Y]=lt),lt.getHandSpace()};function F(Y){const lt=S.indexOf(Y.inputSource);if(lt===-1)return;const nt=A[lt];nt!==void 0&&(nt.update(Y.inputSource,Y.frame,c||r),nt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<A.length;Y++){const lt=S[Y];lt!==null&&(S[Y]=null,A[Y].disconnect(lt))}G=null,W=null,p.reset();for(const Y in m)delete m[Y];t.setRenderTarget(T),f=null,d=null,u=null,s=null,y=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(E),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,zt=null,kt=null;v.depth&&(kt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?qi:di,zt=v.stencil?Ca:jn);const Ot={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new vn(d.textureWidth,d.textureHeight,{format:zn,type:bn,depthTexture:new Is(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new vn(f.framebufferWidth,f.framebufferHeight,{format:zn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(Y){for(let lt=0;lt<Y.removed.length;lt++){const nt=Y.removed[lt],zt=S.indexOf(nt);zt>=0&&(S[zt]=null,A[zt].disconnect(nt))}for(let lt=0;lt<Y.added.length;lt++){const nt=Y.added[lt];let zt=S.indexOf(nt);if(zt===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=S.length){S.push(nt),zt=Ot;break}else if(S[Ot]===null){S[Ot]=nt,zt=Ot;break}if(zt===-1)break}const kt=A[zt];kt&&kt.connect(nt)}}const q=new U,J=new U;function tt(Y,lt,nt){q.setFromMatrixPosition(lt.matrixWorld),J.setFromMatrixPosition(nt.matrixWorld);const zt=q.distanceTo(J),kt=lt.projectionMatrix.elements,Ot=nt.projectionMatrix.elements,ue=kt[14]/(kt[10]-1),Qt=kt[14]/(kt[10]+1),Kt=(kt[9]+1)/kt[5],_e=(kt[9]-1)/kt[5],se=(kt[8]-1)/kt[0],Re=(Ot[8]+1)/Ot[0],be=ue*se,$e=ue*Re,H=zt/(-se+Re),De=H*-se;if(lt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(De),Y.translateZ(H),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),kt[10]===-1)Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const Jt=ue+H,de=Qt+H,At=be-De,Ie=$e+(zt-De),P=Kt*Qt/de*Jt,b=_e*Qt/de*Jt;Y.projectionMatrix.makePerspective(At,Ie,P,b,Jt,de),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function $(Y,lt){lt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(lt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let lt=Y.near,nt=Y.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(nt=p.depthFar)),I.near=R.near=w.near=lt,I.far=R.far=w.far=nt,(G!==I.near||W!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),G=I.near,W=I.far),I.layers.mask=Y.layers.mask|6,w.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;const zt=Y.parent,kt=I.cameras;$(I,zt);for(let Ot=0;Ot<kt.length;Ot++)$(kt[Ot],zt);kt.length===2?tt(I,w,R):I.projectionMatrix.copy(w.projectionMatrix),ht(Y,I,zt)};function ht(Y,lt,nt){nt===null?Y.matrix.copy(lt.matrixWorld):(Y.matrix.copy(nt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(lt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Rr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Y){return m[Y]};let ot=null;function It(Y,lt){if(h=lt.getViewerPose(c||r),g=lt,h!==null){const nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let zt=!1;nt.length!==I.cameras.length&&(I.cameras.length=0,zt=!0);for(let Qt=0;Qt<nt.length;Qt++){const Kt=nt[Qt];let _e=null;if(f!==null)_e=f.getViewport(Kt);else{const Re=u.getViewSubImage(d,Kt);_e=Re.viewport,Qt===0&&(t.setRenderTargetTextures(y,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(y))}let se=L[Qt];se===void 0&&(se=new mn,se.layers.enable(Qt),se.viewport=new Be,L[Qt]=se),se.matrix.fromArray(Kt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Kt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(_e.x,_e.y,_e.width,_e.height),Qt===0&&(I.matrix.copy(se.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),zt===!0&&I.cameras.push(se)}const kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();const Qt=u.getDepthInformation(nt[0]);Qt&&Qt.isValid&&Qt.texture&&p.init(Qt,s.renderState)}if(kt&&kt.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let Qt=0;Qt<nt.length;Qt++){const Kt=nt[Qt].camera;if(Kt){let _e=m[Kt];_e||(_e=new wu,m[Kt]=_e);const se=u.getCameraImage(Kt);_e.sourceTexture=se}}}}for(let nt=0;nt<A.length;nt++){const zt=S[nt],kt=A[nt];zt!==null&&kt!==void 0&&kt.update(zt,lt,c||r)}ot&&ot(Y,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const Ut=new Uu;Ut.setAnimationLoop(It),this.setAnimationLoop=function(Y){ot=Y},this.dispose=function(){}}}const Qx=new xe,Gu=new ie;Gu.set(-1,0,0,0,1,0,0,0,1);function tv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Pu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,T,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(p,m):m.isMeshLambertMaterial?(a(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(p,m),u(p,m)):m.isMeshPhongMaterial?(a(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(a(p,m),g(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),M(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===hn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===hn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),T=v.envMap,y=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Gu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,T){const y=T.program;n.uniformBlockBinding(v,y)}function c(v,T){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",p));const A=T.program;n.updateUBOMapping(v,A);const S=t.render.frame;a[v.id]!==S&&(d(v),a[v.id]=S)}function h(v){const T=u();v.__bindingPointIndex=T;const y=i.createBuffer(),A=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,y),y}function u(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return pe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const T=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,E=y.length;S<E;S++){const x=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,R=x.length;w<R;w++){const L=x[w];if(f(L,S,w,A)===!0){const I=L.__offset,G=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let F=0;F<G.length;F++){const B=G[F],k=M(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,I+W,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):ArrayBuffer.isView(B)?L.__data.set(new B.constructor(B.buffer,B.byteOffset,L.__data.length)):(B.toArray(L.__data,W),W+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,T,y,A){const S=v.value,E=T+"_"+y;if(A[E]===void 0)return typeof S=="number"||typeof S=="boolean"?A[E]=S:ArrayBuffer.isView(S)?A[E]=S.slice():A[E]=S.clone(),!0;{const x=A[E];if(typeof S=="number"||typeof S=="boolean"){if(x!==S)return A[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(x.equals(S)===!1)return x.copy(S),!0}}return!1}function g(v){const T=v.uniforms;let y=0;const A=16;for(let E=0,x=T.length;E<x;E++){const w=Array.isArray(T[E])?T[E]:[T[E]];for(let R=0,L=w.length;R<L;R++){const I=w[R],G=Array.isArray(I.value)?I.value:[I.value];for(let W=0,F=G.length;W<F;W++){const B=G[W],k=M(B),q=y%A,J=q%k.boundary,tt=q+J;y+=J,tt!==0&&A-tt<k.storage&&(y+=A-tt),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=k.storage}}}const S=y%A;return S>0&&(y+=A-S),v.__size=y,v.__cache={},this}function M(v){const T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=48,T.storage=48):v.isMatrix4?(T.boundary=64,T.storage=64):v.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",v),T}function p(v){const T=v.target;T.removeEventListener("dispose",p);const y=r.indexOf(T.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete a[T.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);r=[],s={},a={}}return{bind:l,update:c,dispose:m}}const nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wn=null;function iv(){return Wn===null&&(Wn=new bu(nv,16,16,Ji,Tn),Wn.name="DFG_LUT",Wn.minFilter=an,Wn.magFilter=an,Wn.wrapS=Bn,Wn.wrapT=Bn,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}class sv{constructor(t={}){const{canvas:e=sf(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=bn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const M=f,p=new Set([oc,rc,ac]),m=new Set([bn,jn,Aa,Ca,nc,ic]),v=new Uint32Array(4),T=new Int32Array(4),y=new U;let A=null,S=null;const E=[],x=[];let w=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,I=null;this._outputColorSpace=Xe;let G=0,W=0,F=null,B=-1,k=null;const q=new Be,J=new Be;let tt=null;const $=new Wt(0);let ht=0,ot=e.width,It=e.height,Ut=1,Y=null,lt=null;const nt=new Be(0,0,ot,It),zt=new Be(0,0,ot,It);let kt=!1;const Ot=new dc;let ue=!1,Qt=!1;const Kt=new xe,_e=new U,se=new Be,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let be=!1;function $e(){return F===null?Ut:1}let H=n;function De(_,D){return e.getContext(_,D)}try{const _={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yl}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),H===null){const D="webgl2";if(H=De(D,_),H===null)throw De(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw pe("WebGLRenderer: "+_.message),_}let Jt,de,At,Ie,P,b,X,j,st,vt,St,Z,Q,Ct,ft,bt,_t,jt,Vt,he,V,Mt,K;function Rt(){Jt=new ig(H),Jt.init(),V=new $x(H,Jt),de=new Z0(H,Jt,t,V),At=new qx(H,Jt),de.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),Ie=new rg(H),P=new Ix,b=new Yx(H,Jt,At,P,de,V,Ie),X=new ng(R),j=new hp(H),Mt=new Y0(H,j),st=new sg(H,j,Ie,Mt),vt=new lg(H,st,j,Mt,Ie),jt=new og(H,de,b),ft=new K0(P),St=new Lx(R,X,Jt,de,Mt,ft),Z=new tv(R,P),Q=new Ux,Ct=new Vx(Jt),_t=new q0(R,X,At,vt,g,l),bt=new Xx(R,vt,de),K=new ev(H,Ie,de,At),Vt=new $0(H,Jt,Ie),he=new ag(H,Jt,Ie),Ie.programs=St.programs,R.capabilities=de,R.extensions=Jt,R.properties=P,R.renderLists=Q,R.shadowMap=bt,R.state=At,R.info=Ie}Rt(),M!==bn&&(w=new hg(M,e.width,e.height,s,a));const xt=new jx(R,H);this.xr=xt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const _=Jt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Jt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Ut},this.setPixelRatio=function(_){_!==void 0&&(Ut=_,this.setSize(ot,It,!1))},this.getSize=function(_){return _.set(ot,It)},this.setSize=function(_,D,z=!0){if(xt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=_,It=D,e.width=Math.floor(_*Ut),e.height=Math.floor(D*Ut),z===!0&&(e.style.width=_+"px",e.style.height=D+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(ot*Ut,It*Ut).floor()},this.setDrawingBufferSize=function(_,D,z){ot=_,It=D,Ut=z,e.width=Math.floor(_*z),e.height=Math.floor(D*z),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(M===bn){pe("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){Zt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(q)},this.getViewport=function(_){return _.copy(nt)},this.setViewport=function(_,D,z,N){_.isVector4?nt.set(_.x,_.y,_.z,_.w):nt.set(_,D,z,N),At.viewport(q.copy(nt).multiplyScalar(Ut).round())},this.getScissor=function(_){return _.copy(zt)},this.setScissor=function(_,D,z,N){_.isVector4?zt.set(_.x,_.y,_.z,_.w):zt.set(_,D,z,N),At.scissor(J.copy(zt).multiplyScalar(Ut).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(_){At.setScissorTest(kt=_)},this.setOpaqueSort=function(_){Y=_},this.setTransparentSort=function(_){lt=_},this.getClearColor=function(_){return _.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,z=!0){let N=0;if(_){let O=!1;if(F!==null){const rt=F.texture.format;O=p.has(rt)}if(O){const rt=F.texture.type,ct=m.has(rt),pt=_t.getClearColor(),gt=_t.getClearAlpha(),mt=pt.r,Ht=pt.g,$t=pt.b;ct?(v[0]=mt,v[1]=Ht,v[2]=$t,v[3]=gt,H.clearBufferuiv(H.COLOR,0,v)):(T[0]=mt,T[1]=Ht,T[2]=$t,T[3]=gt,H.clearBufferiv(H.COLOR,0,T))}else N|=H.COLOR_BUFFER_BIT}D&&(N|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(N|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&H.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),I=_},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),_t.dispose(),Q.dispose(),Ct.dispose(),P.dispose(),X.dispose(),vt.dispose(),Mt.dispose(),K.dispose(),St.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",pi),xt.removeEventListener("sessionend",Qn),_n.stop()};function at(_){_.preventDefault(),Cr("WebGLRenderer: Context Lost."),L=!0}function Nt(){Cr("WebGLRenderer: Context Restored."),L=!1;const _=Ie.autoReset,D=bt.enabled,z=bt.autoUpdate,N=bt.needsUpdate,O=bt.type;Rt(),Ie.autoReset=_,bt.enabled=D,bt.autoUpdate=z,bt.needsUpdate=N,bt.type=O}function Xt(_){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ee(_){const D=_.target;D.removeEventListener("dispose",ee),ye(D)}function ye(_){Dn(_),P.remove(_)}function Dn(_){const D=P.get(_).programs;D!==void 0&&(D.forEach(function(z){St.releaseProgram(z)}),_.isShaderMaterial&&St.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,z,N,O,rt){D===null&&(D=Re);const ct=O.isMesh&&O.matrixWorld.determinant()<0,pt=is(_,D,z,N,O);At.setMaterial(N,ct);let gt=z.index,mt=1;if(N.wireframe===!0){if(gt=st.getWireframeAttribute(z),gt===void 0)return;mt=2}const Ht=z.drawRange,$t=z.attributes.position;let Ft=Ht.start*mt,qt=(Ht.start+Ht.count)*mt;rt!==null&&(Ft=Math.max(Ft,rt.start*mt),qt=Math.min(qt,(rt.start+rt.count)*mt)),gt!==null?(Ft=Math.max(Ft,0),qt=Math.min(qt,gt.count)):$t!=null&&(Ft=Math.max(Ft,0),qt=Math.min(qt,$t.count));const Yt=qt-Ft;if(Yt<0||Yt===1/0)return;Mt.setup(O,N,pt,z,gt);let me,le=Vt;if(gt!==null&&(me=j.get(gt),le=he,le.setIndex(me)),O.isMesh)N.wireframe===!0?(At.setLineWidth(N.wireframeLinewidth*$e()),le.setMode(H.LINES)):le.setMode(H.TRIANGLES);else if(O.isLine){let Ze=N.linewidth;Ze===void 0&&(Ze=1),At.setLineWidth(Ze*$e()),O.isLineSegments?le.setMode(H.LINES):O.isLineLoop?le.setMode(H.LINE_LOOP):le.setMode(H.LINE_STRIP)}else O.isPoints?le.setMode(H.POINTS):O.isSprite&&le.setMode(H.TRIANGLES);if(O.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))le.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ze=O._multiDrawStarts,Dt=O._multiDrawCounts,Mn=O._multiDrawCount,ge=gt?j.get(gt).bytesPerElement:1,En=P.get(N).currentProgram.getUniforms();for(let kn=0;kn<Mn;kn++)En.setValue(H,"_gl_DrawID",kn),le.render(Ze[kn]/ge,Dt[kn])}else if(O.isInstancedMesh)le.renderInstances(Ft,Yt,O.count);else if(z.isInstancedBufferGeometry){const Ze=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Dt=Math.min(z.instanceCount,Ze);le.renderInstances(Ft,Yt,Dt)}else le.render(Ft,Yt)};function Ge(_,D,z){_.transparent===!0&&_.side===Yn&&_.forceSinglePass===!1?(_.side=hn,_.needsUpdate=!0,Fi(_,D,z),_.side=Ri,_.needsUpdate=!0,Fi(_,D,z),_.side=Yn):Fi(_,D,z)}this.compile=function(_,D,z=null){z===null&&(z=_),S=Ct.get(z),S.init(D),x.push(S),z.traverseVisible(function(O){O.isLight&&O.layers.test(D.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),_!==z&&_.traverseVisible(function(O){O.isLight&&O.layers.test(D.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),S.setupLights();const N=new Set;return _.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const rt=O.material;if(rt)if(Array.isArray(rt))for(let ct=0;ct<rt.length;ct++){const pt=rt[ct];Ge(pt,z,O),N.add(pt)}else Ge(rt,z,O),N.add(rt)}),S=x.pop(),N},this.compileAsync=function(_,D,z=null){const N=this.compile(_,D,z);return new Promise(O=>{function rt(){if(N.forEach(function(ct){P.get(ct).currentProgram.isReady()&&N.delete(ct)}),N.size===0){O(_);return}setTimeout(rt,10)}Jt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Ws=null;function Di(_){Ws&&Ws(_)}function pi(){_n.stop()}function Qn(){_n.start()}const _n=new Uu;_n.setAnimationLoop(Di),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(_){Ws=_,xt.setAnimationLoop(_),_===null?_n.stop():_n.start()},xt.addEventListener("sessionstart",pi),xt.addEventListener("sessionend",Qn),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(_,D);const z=xt.enabled===!0&&xt.isPresenting===!0,N=w!==null&&(F===null||z)&&w.begin(R,F);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(D),D=xt.getCamera()),_.isScene===!0&&_.onBeforeRender(R,_,D,F),S=Ct.get(_,x.length),S.init(D),S.state.textureUnits=b.getTextureUnits(),x.push(S),Kt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Ot.setFromProjectionMatrix(Kt,Zn,D.reversedDepth),Qt=this.localClippingEnabled,ue=ft.init(this.clippingPlanes,Qt),A=Q.get(_,E.length),A.init(),E.push(A),xt.enabled===!0&&xt.isPresenting===!0){const ct=R.xr.getDepthSensingMesh();ct!==null&&ti(ct,D,-1/0,R.sortObjects)}ti(_,D,0,R.sortObjects),A.finish(),R.sortObjects===!0&&A.sort(Y,lt),be=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,be&&_t.addToRenderList(A,_),this.info.render.frame++,ue===!0&&ft.beginShadows();const O=S.state.shadowsArray;if(bt.render(O,_,D),ue===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset(),(N&&w.hasRenderPass())===!1){const ct=A.opaque,pt=A.transmissive;if(S.setupLights(),D.isArrayCamera){const gt=D.cameras;if(pt.length>0)for(let mt=0,Ht=gt.length;mt<Ht;mt++){const $t=gt[mt];Xs(ct,pt,_,$t)}be&&_t.render(_);for(let mt=0,Ht=gt.length;mt<Ht;mt++){const $t=gt[mt];es(A,_,$t,$t.viewport)}}else pt.length>0&&Xs(ct,pt,_,D),be&&_t.render(_),es(A,_,D)}F!==null&&W===0&&(b.updateMultisampleRenderTarget(F),b.updateRenderTargetMipmap(F)),N&&w.end(R),_.isScene===!0&&_.onAfterRender(R,_,D),Mt.resetDefaultState(),B=-1,k=null,x.pop(),x.length>0?(S=x[x.length-1],b.setTextureUnits(S.state.textureUnits),ue===!0&&ft.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,E.pop(),E.length>0?A=E[E.length-1]:A=null,I!==null&&I.renderEnd()};function ti(_,D,z,N){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)z=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLightProbeGrid)S.pushLightProbeGrid(_);else if(_.isLight)S.pushLight(_),_.castShadow&&S.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Ot.intersectsSprite(_)){N&&se.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Kt);const ct=vt.update(_),pt=_.material;pt.visible&&A.push(_,ct,pt,z,se.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Ot.intersectsObject(_))){const ct=vt.update(_),pt=_.material;if(N&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),se.copy(_.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),se.copy(ct.boundingSphere.center)),se.applyMatrix4(_.matrixWorld).applyMatrix4(Kt)),Array.isArray(pt)){const gt=ct.groups;for(let mt=0,Ht=gt.length;mt<Ht;mt++){const $t=gt[mt],Ft=pt[$t.materialIndex];Ft&&Ft.visible&&A.push(_,ct,Ft,z,se.z,$t)}}else pt.visible&&A.push(_,ct,pt,z,se.z,null)}}const rt=_.children;for(let ct=0,pt=rt.length;ct<pt;ct++)ti(rt[ct],D,z,N)}function es(_,D,z,N){const{opaque:O,transmissive:rt,transparent:ct}=_;S.setupLightsView(z),ue===!0&&ft.setGlobalState(R.clippingPlanes,z),N&&At.viewport(q.copy(N)),O.length>0&&Ui(O,D,z),rt.length>0&&Ui(rt,D,z),ct.length>0&&Ui(ct,D,z),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Xs(_,D,z,N){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[N.id]===void 0){const Ft=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[N.id]=new vn(1,1,{generateMipmaps:!0,type:Ft?Tn:bn,minFilter:Xi,samples:Math.max(4,de.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace})}const rt=S.state.transmissionRenderTarget[N.id],ct=N.viewport||q;rt.setSize(ct.z*R.transmissionResolutionScale,ct.w*R.transmissionResolutionScale);const pt=R.getRenderTarget(),gt=R.getActiveCubeFace(),mt=R.getActiveMipmapLevel();R.setRenderTarget(rt),R.getClearColor($),ht=R.getClearAlpha(),ht<1&&R.setClearColor(16777215,.5),R.clear(),be&&_t.render(z);const Ht=R.toneMapping;R.toneMapping=Jn;const $t=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),S.setupLightsView(N),ue===!0&&ft.setGlobalState(R.clippingPlanes,N),Ui(_,z,N),b.updateMultisampleRenderTarget(rt),b.updateRenderTargetMipmap(rt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let qt=0,Yt=D.length;qt<Yt;qt++){const me=D[qt],{object:le,geometry:Ze,material:Dt,group:Mn}=me;if(Dt.side===Yn&&le.layers.test(N.layers)){const ge=Dt.side;Dt.side=hn,Dt.needsUpdate=!0,qs(le,z,N,Ze,Dt,Mn),Dt.side=ge,Dt.needsUpdate=!0,Ft=!0}}Ft===!0&&(b.updateMultisampleRenderTarget(rt),b.updateRenderTargetMipmap(rt))}R.setRenderTarget(pt,gt,mt),R.setClearColor($,ht),$t!==void 0&&(N.viewport=$t),R.toneMapping=Ht}function Ui(_,D,z){const N=D.isScene===!0?D.overrideMaterial:null;for(let O=0,rt=_.length;O<rt;O++){const ct=_[O],{object:pt,geometry:gt,group:mt}=ct;let Ht=ct.material;Ht.allowOverride===!0&&N!==null&&(Ht=N),pt.layers.test(z.layers)&&qs(pt,D,z,gt,Ht,mt)}}function qs(_,D,z,N,O,rt){_.onBeforeRender(R,D,z,N,O,rt),_.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),O.onBeforeRender(R,D,z,N,_,rt),O.transparent===!0&&O.side===Yn&&O.forceSinglePass===!1?(O.side=hn,O.needsUpdate=!0,R.renderBufferDirect(z,D,N,O,_,rt),O.side=Ri,O.needsUpdate=!0,R.renderBufferDirect(z,D,N,O,_,rt),O.side=Yn):R.renderBufferDirect(z,D,N,O,_,rt),_.onAfterRender(R,D,z,N,O,rt)}function Fi(_,D,z){D.isScene!==!0&&(D=Re);const N=P.get(_),O=S.state.lights,rt=S.state.shadowsArray,ct=O.state.version,pt=St.getParameters(_,O.state,rt,D,z,S.state.lightProbeGridArray),gt=St.getProgramCacheKey(pt);let mt=N.programs;N.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,N.fog=D.fog;const Ht=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;N.envMap=X.get(_.envMap||N.environment,Ht),N.envMapRotation=N.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,mt===void 0&&(_.addEventListener("dispose",ee),mt=new Map,N.programs=mt);let $t=mt.get(gt);if($t!==void 0){if(N.currentProgram===$t&&N.lightsStateVersion===ct)return Ys(_,pt),$t}else pt.uniforms=St.getUniforms(_),I!==null&&_.isNodeMaterial&&I.build(_,z,pt),_.onBeforeCompile(pt,R),$t=St.acquireProgram(pt,gt),mt.set(gt,$t),N.uniforms=pt.uniforms;const Ft=N.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ft.clippingPlanes=ft.uniform),Ys(_,pt),N.needsLights=Tt(_),N.lightsStateVersion=ct,N.needsLights&&(Ft.ambientLightColor.value=O.state.ambient,Ft.lightProbe.value=O.state.probe,Ft.directionalLights.value=O.state.directional,Ft.directionalLightShadows.value=O.state.directionalShadow,Ft.spotLights.value=O.state.spot,Ft.spotLightShadows.value=O.state.spotShadow,Ft.rectAreaLights.value=O.state.rectArea,Ft.ltc_1.value=O.state.rectAreaLTC1,Ft.ltc_2.value=O.state.rectAreaLTC2,Ft.pointLights.value=O.state.point,Ft.pointLightShadows.value=O.state.pointShadow,Ft.hemisphereLights.value=O.state.hemi,Ft.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ft.spotLightMatrix.value=O.state.spotLightMatrix,Ft.spotLightMap.value=O.state.spotLightMap,Ft.pointShadowMatrix.value=O.state.pointShadowMatrix),N.lightProbeGrid=S.state.lightProbeGridArray.length>0,N.currentProgram=$t,N.uniformsList=null,$t}function ns(_){if(_.uniformsList===null){const D=_.currentProgram.getUniforms();_.uniformsList=_r.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function Ys(_,D){const z=P.get(_);z.outputColorSpace=D.outputColorSpace,z.batching=D.batching,z.batchingColor=D.batchingColor,z.instancing=D.instancing,z.instancingColor=D.instancingColor,z.instancingMorph=D.instancingMorph,z.skinning=D.skinning,z.morphTargets=D.morphTargets,z.morphNormals=D.morphNormals,z.morphColors=D.morphColors,z.morphTargetsCount=D.morphTargetsCount,z.numClippingPlanes=D.numClippingPlanes,z.numIntersection=D.numClipIntersection,z.vertexAlphas=D.vertexAlphas,z.vertexTangents=D.vertexTangents,z.toneMapping=D.toneMapping}function $s(_,D){if(_.length===0)return null;if(_.length===1)return _[0].texture!==null?_[0]:null;y.setFromMatrixPosition(D.matrixWorld);for(let z=0,N=_.length;z<N;z++){const O=_[z];if(O.texture!==null&&O.boundingBox.containsPoint(y))return O}return null}function is(_,D,z,N,O){D.isScene!==!0&&(D=Re),b.resetTextureUnits();const rt=D.fog,ct=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?D.environment:null,pt=F===null?R.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ce.workingColorSpace,gt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,mt=X.get(N.envMap||ct,gt),Ht=N.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,$t=!!z.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Ft=!!z.morphAttributes.position,qt=!!z.morphAttributes.normal,Yt=!!z.morphAttributes.color;let me=Jn;N.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(me=R.toneMapping);const le=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ze=le!==void 0?le.length:0,Dt=P.get(N),Mn=S.state.lights;if(ue===!0&&(Qt===!0||_!==k)){const Ce=_===k&&N.id===B;ft.setState(N,_,Ce)}let ge=!1;N.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Mn.state.version||Dt.outputColorSpace!==pt||O.isBatchedMesh&&Dt.batching===!1||!O.isBatchedMesh&&Dt.batching===!0||O.isBatchedMesh&&Dt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Dt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Dt.instancing===!1||!O.isInstancedMesh&&Dt.instancing===!0||O.isSkinnedMesh&&Dt.skinning===!1||!O.isSkinnedMesh&&Dt.skinning===!0||O.isInstancedMesh&&Dt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Dt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Dt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Dt.instancingMorph===!1&&O.morphTexture!==null||Dt.envMap!==mt||N.fog===!0&&Dt.fog!==rt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ft.numPlanes||Dt.numIntersection!==ft.numIntersection)||Dt.vertexAlphas!==Ht||Dt.vertexTangents!==$t||Dt.morphTargets!==Ft||Dt.morphNormals!==qt||Dt.morphColors!==Yt||Dt.toneMapping!==me||Dt.morphTargetsCount!==Ze||!!Dt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ge=!0):(ge=!0,Dt.__version=N.version);let En=Dt.currentProgram;ge===!0&&(En=Fi(N,D,O),I&&N.isNodeMaterial&&I.onUpdateProgram(N,En,Dt));let kn=!1,mi=!1,ss=!1;const Ee=En.getUniforms(),Oe=Dt.uniforms;if(At.useProgram(En.program)&&(kn=!0,mi=!0,ss=!0),N.id!==B&&(B=N.id,mi=!0),Dt.needsLights){const Ce=$s(S.state.lightProbeGridArray,O);Dt.lightProbeGrid!==Ce&&(Dt.lightProbeGrid=Ce,mi=!0)}if(kn||k!==_){At.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Ee.setValue(H,"projectionMatrix",_.projectionMatrix),Ee.setValue(H,"viewMatrix",_.matrixWorldInverse);const xi=Ee.map.cameraPosition;xi!==void 0&&xi.setValue(H,_e.setFromMatrixPosition(_.matrixWorld)),de.logarithmicDepthBuffer&&Ee.setValue(H,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Ee.setValue(H,"isOrthographic",_.isOrthographicCamera===!0),k!==_&&(k=_,mi=!0,ss=!0)}if(Dt.needsLights&&(Mn.state.directionalShadowMap.length>0&&Ee.setValue(H,"directionalShadowMap",Mn.state.directionalShadowMap,b),Mn.state.spotShadowMap.length>0&&Ee.setValue(H,"spotShadowMap",Mn.state.spotShadowMap,b),Mn.state.pointShadowMap.length>0&&Ee.setValue(H,"pointShadowMap",Mn.state.pointShadowMap,b)),O.isSkinnedMesh){Ee.setOptional(H,O,"bindMatrix"),Ee.setOptional(H,O,"bindMatrixInverse");const Ce=O.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),Ee.setValue(H,"boneTexture",Ce.boneTexture,b))}O.isBatchedMesh&&(Ee.setOptional(H,O,"batchingTexture"),Ee.setValue(H,"batchingTexture",O._matricesTexture,b),Ee.setOptional(H,O,"batchingIdTexture"),Ee.setValue(H,"batchingIdTexture",O._indirectTexture,b),Ee.setOptional(H,O,"batchingColorTexture"),O._colorsTexture!==null&&Ee.setValue(H,"batchingColorTexture",O._colorsTexture,b));const gi=z.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&jt.update(O,z,En),(mi||Dt.receiveShadow!==O.receiveShadow)&&(Dt.receiveShadow=O.receiveShadow,Ee.setValue(H,"receiveShadow",O.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&D.environment!==null&&(Oe.envMapIntensity.value=D.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=iv()),mi){if(Ee.setValue(H,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&yt(Oe,ss),rt&&N.fog===!0&&Z.refreshFogUniforms(Oe,rt),Z.refreshMaterialUniforms(Oe,N,Ut,It,S.state.transmissionRenderTarget[_.id]),Dt.needsLights&&Dt.lightProbeGrid){const Ce=Dt.lightProbeGrid;Oe.probesSH.value=Ce.texture,Oe.probesMin.value.copy(Ce.boundingBox.min),Oe.probesMax.value.copy(Ce.boundingBox.max),Oe.probesResolution.value.copy(Ce.resolution)}_r.upload(H,ns(Dt),Oe,b)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(_r.upload(H,ns(Dt),Oe,b),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Ee.setValue(H,"center",O.center),Ee.setValue(H,"modelViewMatrix",O.modelViewMatrix),Ee.setValue(H,"normalMatrix",O.normalMatrix),Ee.setValue(H,"modelMatrix",O.matrixWorld),N.uniformsGroups!==void 0){const Ce=N.uniformsGroups;for(let xi=0,as=Ce.length;xi<as;xi++){const Uc=Ce[xi];K.update(Uc,En),K.bind(Uc,En)}}return En}function yt(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function Tt(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(_,D,z){const N=P.get(_);N.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),P.get(_.texture).__webglTexture=D,P.get(_.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:z,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){const z=P.get(_);z.__webglFramebuffer=D,z.__useDefaultFramebuffer=D===void 0};const ut=H.createFramebuffer();this.setRenderTarget=function(_,D=0,z=0){F=_,G=D,W=z;let N=null,O=!1,rt=!1;if(_){const pt=P.get(_);if(pt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(H.FRAMEBUFFER,pt.__webglFramebuffer),q.copy(_.viewport),J.copy(_.scissor),tt=_.scissorTest,At.viewport(q),At.scissor(J),At.setScissorTest(tt),B=-1;return}else if(pt.__webglFramebuffer===void 0)b.setupRenderTarget(_);else if(pt.__hasExternalTextures)b.rebindTextures(_,P.get(_.texture).__webglTexture,P.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const Ht=_.depthTexture;if(pt.__boundDepthTexture!==Ht){if(Ht!==null&&P.has(Ht)&&(_.width!==Ht.image.width||_.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(_)}}const gt=_.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(rt=!0);const mt=P.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(mt[D])?N=mt[D][z]:N=mt[D],O=!0):_.samples>0&&b.useMultisampledRTT(_)===!1?N=P.get(_).__webglMultisampledFramebuffer:Array.isArray(mt)?N=mt[z]:N=mt,q.copy(_.viewport),J.copy(_.scissor),tt=_.scissorTest}else q.copy(nt).multiplyScalar(Ut).floor(),J.copy(zt).multiplyScalar(Ut).floor(),tt=kt;if(z!==0&&(N=ut),At.bindFramebuffer(H.FRAMEBUFFER,N)&&At.drawBuffers(_,N),At.viewport(q),At.scissor(J),At.setScissorTest(tt),O){const pt=P.get(_.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+D,pt.__webglTexture,z)}else if(rt){const pt=D;for(let gt=0;gt<_.textures.length;gt++){const mt=P.get(_.textures[gt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+gt,mt.__webglTexture,z,pt)}}else if(_!==null&&z!==0){const pt=P.get(_.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pt.__webglTexture,z)}B=-1},this.readRenderTargetPixels=function(_,D,z,N,O,rt,ct,pt=0){if(!(_&&_.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=P.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){At.bindFramebuffer(H.FRAMEBUFFER,gt);try{const mt=_.textures[pt],Ht=mt.format,$t=mt.type;if(_.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pt),!de.textureFormatReadable(Ht)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable($t)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-N&&z>=0&&z<=_.height-O&&H.readPixels(D,z,N,O,V.convert(Ht),V.convert($t),rt)}finally{const mt=F!==null?P.get(F).__webglFramebuffer:null;At.bindFramebuffer(H.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(_,D,z,N,O,rt,ct,pt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=P.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt)if(D>=0&&D<=_.width-N&&z>=0&&z<=_.height-O){At.bindFramebuffer(H.FRAMEBUFFER,gt);const mt=_.textures[pt],Ht=mt.format,$t=mt.type;if(_.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pt),!de.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ft=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ft),H.bufferData(H.PIXEL_PACK_BUFFER,rt.byteLength,H.STREAM_READ),H.readPixels(D,z,N,O,V.convert(Ht),V.convert($t),0);const qt=F!==null?P.get(F).__webglFramebuffer:null;At.bindFramebuffer(H.FRAMEBUFFER,qt);const Yt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await af(H,Yt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ft),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,rt),H.deleteBuffer(Ft),H.deleteSync(Yt),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,z=0){const N=Math.pow(2,-z),O=Math.floor(_.image.width*N),rt=Math.floor(_.image.height*N),ct=D!==null?D.x:0,pt=D!==null?D.y:0;b.setTexture2D(_,0),H.copyTexSubImage2D(H.TEXTURE_2D,z,0,0,ct,pt,O,rt),At.unbindTexture()};const et=H.createFramebuffer(),Bt=H.createFramebuffer();this.copyTextureToTexture=function(_,D,z=null,N=null,O=0,rt=0){let ct,pt,gt,mt,Ht,$t,Ft,qt,Yt;const me=_.isCompressedTexture?_.mipmaps[rt]:_.image;if(z!==null)ct=z.max.x-z.min.x,pt=z.max.y-z.min.y,gt=z.isBox3?z.max.z-z.min.z:1,mt=z.min.x,Ht=z.min.y,$t=z.isBox3?z.min.z:0;else{const Oe=Math.pow(2,-O);ct=Math.floor(me.width*Oe),pt=Math.floor(me.height*Oe),_.isDataArrayTexture?gt=me.depth:_.isData3DTexture?gt=Math.floor(me.depth*Oe):gt=1,mt=0,Ht=0,$t=0}N!==null?(Ft=N.x,qt=N.y,Yt=N.z):(Ft=0,qt=0,Yt=0);const le=V.convert(D.format),Ze=V.convert(D.type);let Dt;D.isData3DTexture?(b.setTexture3D(D,0),Dt=H.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(b.setTexture2DArray(D,0),Dt=H.TEXTURE_2D_ARRAY):(b.setTexture2D(D,0),Dt=H.TEXTURE_2D),At.activeTexture(H.TEXTURE0),At.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,D.flipY),At.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),At.pixelStorei(H.UNPACK_ALIGNMENT,D.unpackAlignment);const Mn=At.getParameter(H.UNPACK_ROW_LENGTH),ge=At.getParameter(H.UNPACK_IMAGE_HEIGHT),En=At.getParameter(H.UNPACK_SKIP_PIXELS),kn=At.getParameter(H.UNPACK_SKIP_ROWS),mi=At.getParameter(H.UNPACK_SKIP_IMAGES);At.pixelStorei(H.UNPACK_ROW_LENGTH,me.width),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,me.height),At.pixelStorei(H.UNPACK_SKIP_PIXELS,mt),At.pixelStorei(H.UNPACK_SKIP_ROWS,Ht),At.pixelStorei(H.UNPACK_SKIP_IMAGES,$t);const ss=_.isDataArrayTexture||_.isData3DTexture,Ee=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){const Oe=P.get(_),gi=P.get(D),Ce=P.get(Oe.__renderTarget),xi=P.get(gi.__renderTarget);At.bindFramebuffer(H.READ_FRAMEBUFFER,Ce.__webglFramebuffer),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let as=0;as<gt;as++)ss&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,P.get(_).__webglTexture,O,$t+as),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,P.get(D).__webglTexture,rt,Yt+as)),H.blitFramebuffer(mt,Ht,ct,pt,Ft,qt,ct,pt,H.DEPTH_BUFFER_BIT,H.NEAREST);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(O!==0||_.isRenderTargetTexture||P.has(_)){const Oe=P.get(_),gi=P.get(D);At.bindFramebuffer(H.READ_FRAMEBUFFER,et),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,Bt);for(let Ce=0;Ce<gt;Ce++)ss?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Oe.__webglTexture,O,$t+Ce):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Oe.__webglTexture,O),Ee?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,gi.__webglTexture,rt,Yt+Ce):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gi.__webglTexture,rt),O!==0?H.blitFramebuffer(mt,Ht,ct,pt,Ft,qt,ct,pt,H.COLOR_BUFFER_BIT,H.NEAREST):Ee?H.copyTexSubImage3D(Dt,rt,Ft,qt,Yt+Ce,mt,Ht,ct,pt):H.copyTexSubImage2D(Dt,rt,Ft,qt,mt,Ht,ct,pt);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ee?_.isDataTexture||_.isData3DTexture?H.texSubImage3D(Dt,rt,Ft,qt,Yt,ct,pt,gt,le,Ze,me.data):D.isCompressedArrayTexture?H.compressedTexSubImage3D(Dt,rt,Ft,qt,Yt,ct,pt,gt,le,me.data):H.texSubImage3D(Dt,rt,Ft,qt,Yt,ct,pt,gt,le,Ze,me):_.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,rt,Ft,qt,ct,pt,le,Ze,me.data):_.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,rt,Ft,qt,me.width,me.height,le,me.data):H.texSubImage2D(H.TEXTURE_2D,rt,Ft,qt,ct,pt,le,Ze,me);At.pixelStorei(H.UNPACK_ROW_LENGTH,Mn),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ge),At.pixelStorei(H.UNPACK_SKIP_PIXELS,En),At.pixelStorei(H.UNPACK_SKIP_ROWS,kn),At.pixelStorei(H.UNPACK_SKIP_IMAGES,mi),rt===0&&D.generateMipmaps&&H.generateMipmap(Dt),At.unbindTexture()},this.initRenderTarget=function(_){P.get(_).__webglFramebuffer===void 0&&b.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?b.setTextureCube(_,0):_.isData3DTexture?b.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?b.setTexture2DArray(_,0):b.setTexture2D(_,0),At.unbindTexture()},this.resetState=function(){G=0,W=0,F=null,At.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const Mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class zs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const av=new vc(-1,1,1,-1,0,1);class rv extends en{constructor(){super(),this.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ne([0,2,0,0,2,0],2))}}const ov=new rv;class _c{constructor(t){this._mesh=new dt(ov,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,av)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ku extends zs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Pa.clone(t.uniforms),this.material=new Je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new _c(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Vh extends zs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class lv extends zs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class cv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new wt);this._width=n.width,this._height=n.height,e=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ku(Mr),this.copyPass.material.blending=Kn,this.timer=new op}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,a=this.passes.length;s<a;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Vh!==void 0&&(r instanceof Vh?n=!0:r instanceof lv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class hv extends zs{constructor(t,e,n=null,s=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Wt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const uv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Fs extends zs{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new Wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(a,r,{type:Tn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new vn(a,r,{type:Tn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new vn(a,r,{type:Tn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}const o=uv;this.highPassUniforms=Pa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Je({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new wt(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Pa.clone(Mr.uniforms),this.blendMaterial=new Je({uniforms:this.copyUniforms,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader,premultipliedAlpha:!0,blending:Wi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Wt,this._oldClearAlpha=1,this._basic=new Rn,this._fsQuad=new _c(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,s),this.renderTargetsVertical[a].setSize(n,s),this.separableBlurMaterials[a].uniforms.invSize.value=new wt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Fs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Fs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Je({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Je({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Fs.BlurDirectionX=new wt(1,0);Fs.BlurDirectionY=new wt(0,1);const dv={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new wt(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},hr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class fv extends zs{constructor(){super(),this.isOutputPass=!0,this.uniforms=Pa.clone(hr.uniforms),this.material=new Lu({name:hr.name,uniforms:this.uniforms,vertexShader:hr.vertexShader,fragmentShader:hr.fragmentShader}),this._fsQuad=new _c(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===Se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===kr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ql?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===jl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class pv extends vu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new te;t.deleteAttribute("uv");const e=new we({side:hn}),n=new we,s=new xc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const a=new dt(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new Tu(t,n,6),o=new Ve;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);const l=new dt(t,Es(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new dt(t,Es(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new dt(t,Es(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new dt(t,Es(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const d=new dt(t,Es(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new dt(t,Es(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Es(i){return new jf({color:0,emissive:16777215,emissiveIntensity:i})}function In(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function je(i,t){const e=In(t),n=i-1,s=new Float32Array(i*i);for(let a=0;a<s.length;a++)s[a]=e();return(a,r,o=5,l=4)=>{let c=0,h=.5,u=0,d=l;for(let f=0;f<o;f++){let g=a*d,M=r*d;g-=Math.floor(g/i)*i,M-=Math.floor(M/i)*i;const p=g|0,m=M|0,v=g-p,T=M-m,y=v*v*(3-2*v),A=T*T*(3-2*T),S=p&n,E=(m&n)*i,x=p+1&n,w=(m+1&n)*i,R=s[E+S],L=s[E+x],I=s[w+S],G=s[w+x];c+=((R+(L-R)*y)*(1-A)+(I+(G-I)*y)*A)*h,u+=h,h*=.5,d*=2}return c/u}}function dn(i,t,e=5,n=4,s=1,a=1,r=0,o=0){const l=new Float32Array(i*i),c=1/i;for(let h=0;h<i;h++){const u=h*c*a+o,d=h*i;for(let f=0;f<i;f++)l[d+f]=t(f*c*s+r,u,e,n)}return l}function ve(i,t=!0,e=1,n=1){const s=new Li(i);return s.wrapS=wa,s.wrapT=wa,s.repeat.set(e,n),s.anisotropy=8,s.colorSpace=t?Xe:oi,s.needsUpdate=!0,s}function Ii(i,t=2.6){const e=i.width,n=i.height,a=i.getContext("2d").getImageData(0,0,e,n).data,r=document.createElement("canvas");r.width=e,r.height=n;const o=r.getContext("2d"),l=o.createImageData(e,n),c=l.data,h=t/255;for(let u=0;u<n;u++){const d=(u===0?n-1:u-1)*e,f=u*e,g=(u===n-1?0:u+1)*e;for(let M=0;M<e;M++){const p=M===0?e-1:M-1,m=M===e-1?0:M+1,v=a[d+p<<2],T=a[d+M<<2],y=a[d+m<<2],A=a[f+p<<2],S=a[f+m<<2],E=a[g+p<<2],x=a[g+M<<2],w=a[g+m<<2];let R=-(y+2*S+w-(v+2*A+E))*h,L=(E+2*x+w-(v+2*T+y))*h;const I=1/Math.sqrt(R*R+L*L+1);R*=I,L*=I;const G=f+M<<2;c[G]=R*127.5+127.5|0,c[G+1]=L*127.5+127.5|0,c[G+2]=I*127.5+127.5|0,c[G+3]=255}}return o.putImageData(l,0,0),r}function Mc(i,t,e,n,s,a,r=.55){const o=(l,c,h,u,d,f,g)=>{const p=Math.max(8,Math.floor(u/2.6)),m=[];let v=l,T=c,y=h,A=(s()-.5)*.08;for(let S=0;S<=p;S++){const E=S/p;m.push({x:v,y:T,w:Math.max(.25,d*Math.pow(1-E,1.35)),t:E}),A+=(s()-.5)*.05,A*=.92;const x=s()<.045?(s()-.5)*.72:(s()-.5)*.22;y+=A+x,v+=Math.cos(y)*(2.6*(.75+s()*.55)),T+=Math.sin(y)*(2.6*(.75+s()*.55)),g===0&&E>.16&&E<.72&&s()<.018&&o(v,T,y+(s()<.5?1:-1)*(.35+s()*.55),u*(.25+s()*.3),Math.max(.45,d*(1-E)*.72),f*.78,1)}i.save(),i.lineCap="round",i.lineJoin="round";for(let S=0;S<m.length-1;S++){const E=m[S],x=m[S+1],w=Math.sin((1-E.t)*Math.PI*.5);i.strokeStyle=`rgba(18, 17, 15, ${(.22*w).toFixed(3)})`,i.lineWidth=E.w*2.2+.6,i.beginPath(),i.moveTo(E.x,E.y),i.lineTo(x.x,x.y),i.stroke()}i.restore(),i.save(),i.lineCap="round",i.lineJoin="round";for(let S=0;S<m.length-1;S++){const E=m[S],x=m[S+1],w=Math.pow(1-E.t,.7),R=.65+.35*Math.sin(S*.7+g*3);i.strokeStyle=`rgba(26, 24, 20, ${(f*w*R).toFixed(3)})`,i.lineWidth=E.w,i.beginPath(),i.moveTo(E.x,E.y),i.lineTo(x.x,x.y),i.stroke()}i.restore(),t.save(),t.lineCap="round",t.lineJoin="round";for(let S=0;S<m.length-1;S++){const E=m[S],x=m[S+1],w=1-E.t;t.strokeStyle=`rgba(18, 18, 18, ${(.72*w).toFixed(3)})`,t.lineWidth=Math.max(.5,E.w*1.05),t.beginPath(),t.moveTo(E.x,E.y),t.lineTo(x.x,x.y),t.stroke()}t.restore()};for(let l=0;l<a;l++){const c=l%3,h=c===0?s()<.5?512:8:s()*e,u=c===1?s()<.5?512:8:s()*n*.85,d=c===0?(h<e*.5?0:Math.PI)+(s()-.5)*1.1:Math.PI*.5+(s()-.5)*1.2;o(h,u,d,120+s()*210,1.35+s()*1.25,.36+s()*r,0)}}function Fe(i,t,e,n,s,a,r,o,l,c=1){i.save();for(let h=0;h<s;h++){const u=n()*t,d=n()*e,f=18+n()*(t*.12),g=(24+n()*(e*.2))*c,M=Math.max(f,g),p=i.createRadialGradient(u,d,2,u,d,M);p.addColorStop(0,`rgba(${a},${r},${o},${(.14+n()*l).toFixed(3)})`),p.addColorStop(.58,`rgba(${a},${r},${o},${(n()*l*.42).toFixed(3)})`),p.addColorStop(1,`rgba(${a},${r},${o},0)`),i.fillStyle=p,i.save(),i.translate(u,d),i.scale(f/M,g/M),i.beginPath(),i.arc(0,0,M,0,Math.PI*2),i.fill(),i.restore()}i.restore()}function fn(i,t,e,n){const s=e|0,a=n|0,r=e-s,o=n-a,l=t-1,c=s+1&l,h=(a+1&l)*t,u=(a&l)*t,d=i[u+(s&l)],f=i[u+c],g=i[h+(s&l)],M=i[h+c];return d+(f-d)*r+(g+(M-g)*r-(d+(f-d)*r))*o}const No=new Map;function pn(i,t){return No.has(i)||No.set(i,t()),No.get(i)}function yc(){return pn("walls",mv)}function mv(){const t=In(4041),e=je(128,1337),n=je(128,9913),s=je(64,3307),a=dn(256,e,5,4),r=dn(256,n,4,16),o=dn(256,s,4,5,1,1,.17,.09),l=document.createElement("canvas"),c=document.createElement("canvas"),h=document.createElement("canvas");l.width=c.width=h.width=1024,l.height=c.height=h.height=1024;const u=l.getContext("2d"),d=c.getContext("2d"),f=h.getContext("2d"),g=u.createImageData(1024,1024),M=d.createImageData(1024,1024),p=f.createImageData(1024,1024);for(let F=0;F<1024;F++){const B=F/1024,k=B>.565,q=B>.548&&B<=.565,J=B>.92,tt=F*.25;for(let $=0;$<1024;$++){const ht=$*.25,ot=fn(a,256,ht,tt),It=fn(r,256,ht,tt),Ut=fn(o,256,ht,tt),Y=Math.sin($*12.9898+F*78.233)*43758.5453%1,lt=(Y-Math.floor(Y))*2-1,nt=(F*1024+$)*4,zt=.72+.36*ot;let kt=(44+ot*24+It*14+lt*4)*zt,Ot=(44+ot*23+It*13+lt*4)*zt,ue=(41+ot*20+It*11+lt*3)*zt,Qt=132+ot*72+It*36+lt*10,Kt=218+ot*24-It*14;if(q)Ut>.32&&(kt=30+It*12+lt*3,Ot=29+It*11+lt*3,ue=26+It*10+lt*2,Qt=158+It*22,Kt=165+It*34);else if(k&&!J){const Jt=Ut,de=Jt>=.34&&Jt<.375;Jt<.34||B>.85&&ot<.56?(kt*=.68,Ot*=.68,ue*=.7,Qt=90+It*42+lt*12,Kt=238):(kt=(36+ot*18+It*10+lt*3)*zt,Ot=(42+ot*19+It*11+lt*3)*zt,ue=(36+ot*15+It*9+lt*2)*zt,Qt=178+It*22+lt*4,Kt=128+ot*48+(Jt<.42?32:0),de&&(kt+=13,Ot+=12,ue+=10,Qt+=26))}else J&&(kt*=.55,Ot*=.54,ue*=.52,Kt=232);const _e=Math.min(1,B/.2),se=Math.min(1,(1-B)/.24),Re=.42+.58*Math.min(_e,se);kt*=Re,Ot*=Re,ue*=Re;const be=Math.min($%512,512-$%512),$e=Math.min(F%512,512-F%512);if(be<6||B<.55&&$e<4){const Jt=Math.min(be/6,$e/4),de=.42+.58*Jt;kt*=de,Ot*=de,ue*=de,Qt*=.35+.65*Jt,Kt=244}g.data[nt]=Math.max(0,Math.min(255,kt)),g.data[nt+1]=Math.max(0,Math.min(255,Ot)),g.data[nt+2]=Math.max(0,Math.min(255,ue)),g.data[nt+3]=255;const H=Math.max(0,Math.min(255,Qt));M.data[nt]=M.data[nt+1]=M.data[nt+2]=H,M.data[nt+3]=255;const De=Math.max(0,Math.min(255,Kt));p.data[nt]=p.data[nt+1]=p.data[nt+2]=De,p.data[nt+3]=255}}u.putImageData(g,0,0),d.putImageData(M,0,0),f.putImageData(p,0,0);const m=[[128,190],[384,190],[640,190],[896,190],[128,440],[384,440],[640,440],[896,440],[128,720],[384,720],[640,720],[896,720],[256,315],[768,315],[256,865],[768,865]];for(let F=0;F<m.length;F++){const[B,k]=m[F],q=t()*Math.PI,J=F%3===0,tt=u.createRadialGradient(B,k,3,B,k,19);tt.addColorStop(0,"rgba(58, 30, 16, 0.58)"),tt.addColorStop(.55,"rgba(66, 36, 18, 0.24)"),tt.addColorStop(1,"rgba(66, 36, 18, 0)"),u.fillStyle=tt,u.beginPath(),u.arc(B,k,19,0,Math.PI*2),u.fill();const $=u.createLinearGradient(0,k+4,0,k+58+t()*34);$.addColorStop(0,"rgba(62, 32, 16, 0.42)"),$.addColorStop(1,"rgba(62, 32, 16, 0)"),u.fillStyle=$,u.fillRect(B-2.5,k+4,5,58+t()*34),u.fillStyle="rgba(10, 9, 8, 0.72)",u.beginPath(),u.arc(B+1.5,k+2.2,9.5,0,Math.PI*2),u.fill();const ht=u.createLinearGradient(B-8,k-8,B+8,k+8);if(ht.addColorStop(0,"#3e3b36"),ht.addColorStop(.5,"#2b2925"),ht.addColorStop(1,"#1a1917"),u.fillStyle=ht,u.beginPath(),u.arc(B,k,8.8,0,Math.PI*2),u.fill(),f.fillStyle="rgb(188, 188, 188)",f.beginPath(),f.arc(B,k,8.8,0,Math.PI*2),f.fill(),d.fillStyle="rgb(200, 200, 200)",d.beginPath(),d.arc(B,k,9,0,Math.PI*2),d.fill(),u.save(),u.translate(B,k),u.rotate(q),d.save(),d.translate(B,k),d.rotate(q),J){u.fillStyle="#383530",u.beginPath();for(let ot=0;ot<6;ot++){const It=ot/6*Math.PI*2;ot===0?u.moveTo(Math.cos(It)*5.8,Math.sin(It)*5.8):u.lineTo(Math.cos(It)*5.8,Math.sin(It)*5.8)}u.closePath(),u.fill(),u.strokeStyle="rgba(18, 16, 14, 0.75)",u.lineWidth=1,u.stroke(),d.fillStyle="rgb(225, 225, 225)",d.beginPath();for(let ot=0;ot<6;ot++){const It=ot/6*Math.PI*2;ot===0?d.moveTo(Math.cos(It)*5.8,Math.sin(It)*5.8):d.lineTo(Math.cos(It)*5.8,Math.sin(It)*5.8)}d.closePath(),d.fill()}else{const ot=u.createRadialGradient(-1.5,-1.5,.5,0,0,6);ot.addColorStop(0,"#4a4741"),ot.addColorStop(1,"#201e1c"),u.fillStyle=ot,u.beginPath(),u.arc(0,0,5.8,0,Math.PI*2),u.fill(),d.fillStyle="rgb(222, 222, 222)",d.beginPath(),d.arc(0,0,5.8,0,Math.PI*2),d.fill(),u.fillStyle="rgba(14, 13, 12, 0.9)",d.fillStyle="rgb(28, 28, 28)",u.fillRect(-4.6,-1,9.2,2),d.fillRect(-4.6,-1,9.2,2),F%2===0&&(u.fillRect(-1,-4.6,2,9.2),d.fillRect(-1,-4.6,2,9.2))}u.restore(),d.restore()}Fe(u,1024,1024,t,24,22,20,17,.32,1.5),Fe(u,1024,1024,t,14,68,38,18,.22,1.7),Fe(u,1024,1024,t,12,28,38,25,.24,1.2),Fe(u,1024,1024,t,10,132,128,118,.13,1.3),Fe(f,1024,1024,t,16,48,48,48,.42,1.4),Mc(u,d,1024,1024,t,3,.46);const v=Ii(c,3.1),T=new we({map:ve(l,!0,1,1),normalMap:ve(v,!1,1,1),normalScale:new wt(1.05,1.05),roughnessMap:ve(h,!1,1,1),roughness:.94,metalness:.04}),y=document.createElement("canvas");y.width=y.height=1024;const A=y.getContext("2d");A.drawImage(l,0,0);const S=document.createElement("canvas");S.width=S.height=1024;const E=S.getContext("2d");E.save(),E.translate(1024*.5,1024*.36),E.rotate(-.022),E.fillStyle="rgba(148, 132, 92, 0.72)",E.font='bold 112px "Courier New", Consolas, monospace',E.textAlign="center",E.textBaseline="middle",E.fillText("Б-4",0,-18),E.fillStyle="rgba(132, 122, 102, 0.65)",E.font='bold 38px "Courier New", Consolas, monospace',E.fillText("сек. II",0,56),E.fillStyle="rgba(118, 52, 42, 0.58)",E.fillRect(-130,22,260,7),E.globalCompositeOperation="destination-out",E.fillStyle="rgba(0,0,0,1)",E.fillRect(-122,-78,8,140),E.fillRect(-52,-78,7,140),E.fillRect(36,-78,8,140),E.fillRect(102,-78,6,140),E.fillRect(-170,-24,340,5);for(let F=0;F<650;F++){const B=(t()-.5)*340,k=(t()-.5)*180,q=1+t()*5.5;E.globalAlpha=.25+t()*.65,E.beginPath(),E.arc(B,k,q,0,Math.PI*2),E.fill()}E.restore(),E.save();for(const F of[-88,-14,62]){const B=E.createLinearGradient(0,378.88,0,491.52);B.addColorStop(0,"rgba(130, 114, 78, 0.32)"),B.addColorStop(1,"rgba(130, 114, 78, 0)"),E.fillStyle=B,E.fillRect(1024*.5+F,1024*.37,3+t()*4,1024*.11)}E.restore(),A.save(),A.globalAlpha=.54,A.drawImage(S,0,0),A.restore(),Fe(A,1024,1024,t,8,22,20,17,.28,1.4);const x=new we({map:ve(y,!0,1,1),normalMap:T.normalMap,normalScale:T.normalScale,roughnessMap:T.roughnessMap,roughness:.94,metalness:.04}),w=document.createElement("canvas");w.width=w.height=1024;const R=w.getContext("2d");R.save(),R.translate(1024,0),R.scale(-1,1),R.drawImage(l,0,0),R.restore(),Fe(R,1024,1024,t,18,28,30,26,.34,1.3),Fe(R,1024,1024,t,10,20,18,16,.32,1.6);const L=new we({map:ve(w,!0,1,1),normalMap:T.normalMap,normalScale:T.normalScale,roughnessMap:T.roughnessMap,roughness:.94,metalness:.04}),I=document.createElement("canvas");I.width=I.height=1024;const G=I.getContext("2d");G.drawImage(l,0,0),G.fillStyle="rgba(30, 34, 29, 0.82)",G.fillRect(0,1024*.568,1024,1024*.35),Fe(G,1024,1024,t,24,34,38,32,.28,1.4),Fe(G,1024,1024,t,14,16,15,13,.36,1.2);const W=new we({map:ve(I,!0,1,1),normalMap:T.normalMap,normalScale:T.normalScale,roughnessMap:T.roughnessMap,roughness:.94,metalness:.04});return{wallMat:T,wallAltMat:L,wallCleanMat:W,wallStencilMat:x}}function Hu(){return pn("floor",gv)}function gv(){const t=In(7719),e=je(128,2203),n=je(128,5501),s=dn(256,e,5,4),a=dn(256,n,4,18),r=dn(256,e,4,4,.85,.85,.4,.2),o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");o.width=l.width=c.width=1024,o.height=l.height=c.height=1024;const h=o.getContext("2d"),u=l.getContext("2d"),d=c.getContext("2d"),f=h.createImageData(1024,1024),g=u.createImageData(1024,1024),M=d.createImageData(1024,1024),p=256;for(let v=0;v<1024;v++){const T=v/p|0,y=v%p,A=Math.min(y,p-y),S=v*.25;for(let E=0;E<1024;E++){const x=E*.25,w=fn(s,256,x,S),R=fn(a,256,x,S),L=fn(r,256,x,S),I=Math.sin(E*19.19+v*47.73)*28411.13%1,G=(I-Math.floor(I))*2-1,F=((E/p|0)*17+T*31)%21-10,B=E%p,k=Math.min(B,p-B,A),q=k<7,J=k>=7&&k<13,tt=(v*1024+E)*4;let $=56+w*30+R*18+F*1.15+G*4,ht=55+w*28+R*16+F*.95+G*4,ot=50+w*24+R*14+F*.75+G*3,It=162+w*48+R*32+G*9,Ut=152+w*64-R*22;if(L<.36){const Y=(.36-L)/.36;$*=1-Y*.36,ht*=1-Y*.34,ot*=1-Y*.32,Ut=24+(1-Y)*95}if(J){const Y=(k-7)/6;It*=.65+.35*Y,$*=.82+.18*Y,ht*=.82+.18*Y,ot*=.82+.18*Y}q&&($=18+R*18,ht=17+R*16,ot=15+R*14,It=26+R*24,Ut=242),f.data[tt]=Math.max(0,Math.min(255,$)),f.data[tt+1]=Math.max(0,Math.min(255,ht)),f.data[tt+2]=Math.max(0,Math.min(255,ot)),f.data[tt+3]=255,g.data[tt]=g.data[tt+1]=g.data[tt+2]=Math.max(0,Math.min(255,It)),g.data[tt+3]=255,M.data[tt]=M.data[tt+1]=M.data[tt+2]=Math.max(0,Math.min(255,Ut)),M.data[tt+3]=255}}h.putImageData(f,0,0),u.putImageData(g,0,0),d.putImageData(M,0,0);for(let v=0;v<420;v++){const T=t()*1024,y=t()*1024,A=1+t()*3.2,S=35+Math.floor(t()*55);h.fillStyle=`rgb(${S},${S-2},${S-5})`,h.beginPath(),h.arc(T,y,A,0,Math.PI*2),h.fill(),u.fillStyle="rgb(245,245,245)",u.beginPath(),u.arc(T,y,A,0,Math.PI*2),u.fill()}Fe(h,1024,1024,t,22,18,16,14,.36,.9),Fe(h,1024,1024,t,10,64,34,18,.24,1),Mc(h,u,1024,1024,t,4,.44);const m=Ii(l,3.3);return new we({map:ve(o,!0,1,1),normalMap:ve(m,!1,1,1),normalScale:new wt(1,1),roughnessMap:ve(c,!1,1,1),roughness:.88,metalness:.16})}function Wu(){return pn("ceiling",xv)}function xv(){const t=In(9081),e=je(128,6103),n=je(128,1117),s=dn(128,e,4,4),a=dn(128,n,4,18),r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas");r.width=o.width=l.width=512,r.height=o.height=l.height=512;const c=r.getContext("2d"),h=o.getContext("2d"),u=l.getContext("2d"),d=c.createImageData(512,512),f=h.createImageData(512,512),g=u.createImageData(512,512),M=128;for(let p=0;p<512;p++){const m=p%M,v=p*.25,T=p/M|0;for(let y=0;y<512;y++){const A=y%M,S=y*.25,E=y/M|0,x=fn(s,128,S,v),w=fn(a,128,S,v),R=Math.sin(y*17.3+p*53.7)*24113.19%1,L=(R-Math.floor(R))*2-1,I=(E*13+T*29)%15-7,G=Math.min(A,M-A,m,M-m),W=G<5,F=G>=5&&G<8,B=(p*512+y)*4,k=L>.62?-14:0;let q=46+x*24+w*14+I+k,J=45+x*22+w*13+I+k,tt=41+x*19+w*11+I*.8+k,$=152+w*42+k*3,ht=228+x*20;F?(q*=.72,J*=.72,tt*=.72,$=92):W&&(q=26+w*10,J=26+w*9,tt=24+w*9,$=180,ht=212+w*18),d.data[B]=Math.max(0,Math.min(255,q)),d.data[B+1]=Math.max(0,Math.min(255,J)),d.data[B+2]=Math.max(0,Math.min(255,tt)),d.data[B+3]=255,f.data[B]=f.data[B+1]=f.data[B+2]=Math.max(0,Math.min(255,$)),f.data[B+3]=255,g.data[B]=g.data[B+1]=g.data[B+2]=Math.max(0,Math.min(255,ht)),g.data[B+3]=255}}c.putImageData(d,0,0),h.putImageData(f,0,0),u.putImageData(g,0,0);for(let p=0;p<8;p++){const m=t()*512,v=t()*512,T=28+t()*68,y=c.createRadialGradient(m,v,6,m,v,T);y.addColorStop(0,"rgba(34, 24, 14, 0.36)"),y.addColorStop(.75,"rgba(54, 38, 22, 0.24)"),y.addColorStop(.92,"rgba(66, 48, 28, 0.38)"),y.addColorStop(1,"rgba(66, 48, 28, 0)"),c.fillStyle=y,c.beginPath(),c.arc(m,v,T,0,Math.PI*2),c.fill()}return Fe(c,512,512,t,18,14,13,12,.38,1),Mc(c,h,512,512,t,2,.36),new we({map:ve(r,!0,1,1),normalMap:ve(Ii(o,2.5),!1,1,1),normalScale:new wt(.95,.95),roughnessMap:ve(l,!1,1,1),roughness:.94,metalness:.04,envMapIntensity:.14})}function Xu(){return pn("lampHousing",()=>{const e=In(4813),n=je(64,4801),s=dn(128,n,4,5),a=document.createElement("canvas"),r=document.createElement("canvas"),o=document.createElement("canvas");a.width=r.width=o.width=512,a.height=r.height=o.height=256;const l=a.getContext("2d"),c=r.getContext("2d"),h=o.getContext("2d"),u=l.createImageData(512,256),d=c.createImageData(512,256),f=h.createImageData(512,256);for(let g=0;g<256;g++){const M=g/256*128,p=g/256,m=Math.max(0,1-Math.min(p,1-p)/.18);for(let v=0;v<512;v++){const T=v/512*128,y=fn(s,128,T,M),A=v/512,S=Math.max(0,1-Math.min(A,1-A)/.22),E=y+m*.4>.78;let x=64+y*24-S*26,w=65+y*23-S*28,R=60+y*20-S*28,L=160+y*35,I=110+y*48+S*65;E&&(x=66+y*28,w=34+y*16,R=20+y*10,L=120+y*30,I=215);const G=(g*512+v)*4;u.data[G]=Math.max(0,Math.min(255,x)),u.data[G+1]=Math.max(0,Math.min(255,w)),u.data[G+2]=Math.max(0,Math.min(255,R)),u.data[G+3]=255,d.data[G]=d.data[G+1]=d.data[G+2]=Math.min(255,L),d.data[G+3]=255,f.data[G]=f.data[G+1]=f.data[G+2]=Math.min(255,I),f.data[G+3]=255}}l.putImageData(u,0,0),c.putImageData(d,0,0),h.putImageData(f,0,0),l.fillStyle="rgba(12, 11, 10, 0.8)",c.fillStyle="rgb(20, 20, 20)";for(let g=0;g<6;g++)l.fillRect(60+g*22,256*.2,8,256*.22),c.fillRect(60+g*22,256*.2,8,256*.22),l.fillRect(332+g*22,256*.2,8,256*.22),c.fillRect(332+g*22,256*.2,8,256*.22);return Fe(l,512,256,e,10,18,16,13,.34,1),new we({map:ve(a,!0,1,1),normalMap:ve(Ii(r,2.2),!1,1,1),normalScale:new wt(.85,.85),roughnessMap:ve(o,!1,1,1),roughness:.65,metalness:.72})})}function vv(i){return new Je({uniforms:{uColor:{value:new Wt(i)},uPower:{value:1},uTime:{value:0},uPhase:{value:Math.random()*50}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uPower;
      uniform float uTime;
      uniform float uPhase;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        // Потемневшие от старости концы трубки (выгоревшие электроды)
        float endDist = min(vUv.y, 1.0 - vUv.y);
        float burn = smoothstep(0.0, 0.14, endDist);
        float sootRing = 1.0 - 0.68 * exp(-pow((endDist - 0.045) / 0.04, 2.0));

        // Пыльные разводы на колбе лампы
        float dust = 0.86 + 0.14 * sin(vUv.y * 29.0 + vUv.x * 11.0 + uPhase) * cos(vUv.y * 13.0);

        // Бегущая волна газового разряда и лёгкий гул 100 Гц
        float plasma = 0.92 + 0.08 * sin(vUv.y * 22.0 - uTime * 26.0 + uPhase);
        float hum = 0.95 + 0.05 * sin(uTime * 62.0 + uPhase);

        // Горячая сердцевина и мягкое падение к краю трубки
        float ndv = clamp(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.0, 1.0);
        float core = mix(0.62, 1.35, pow(ndv, 0.75));

        vec3 offCol = vec3(0.075, 0.072, 0.065) * sootRing * dust;
        vec3 onCol = uColor * core * burn * sootRing * dust * plasma * hum * 1.18;
        vec3 col = mix(offCol, onCol, clamp(uPower, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function yr(i=[68,66,62]){const t=`metal_${i.join("_")}`;return pn(t,()=>{const e=pn("metal_base_textures",()=>_v());return new we({map:e.map,normalMap:e.normalMap,normalScale:new wt(.45,.45),roughnessMap:e.roughnessMap,metalnessMap:e.metalnessMap,roughness:.9,metalness:.62,envMapIntensity:.25,color:new Wt(i[0]/72,i[1]/70,i[2]/65)})})}function _v(){const t=In(3191),e=je(64,4447),n=je(64,7211),s=je(64,9127),a=[62,60,56],r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");r.width=o.width=l.width=c.width=512,r.height=o.height=l.height=c.height=512;const h=r.getContext("2d"),u=o.getContext("2d"),d=l.getContext("2d"),f=c.getContext("2d"),g=h.createImageData(512,512),M=u.createImageData(512,512),p=d.createImageData(512,512),m=f.createImageData(512,512),v=dn(128,e,5,3),T=dn(128,n,4,9),y=dn(128,s,3,6);for(let A=0;A<512;A++){const S=A*.25;for(let E=0;E<512;E++){const x=E*.25,w=fn(v,128,x,S),R=fn(T,128,x,S),L=fn(y,128,x,S),I=(A*512+E)*4,G=w+(R-.5)*.14-.6,W=G>0?Math.min(1,G/.24):0,F=W>.2?Math.max(0,(L-.44)*1.1)*W:0,B=1-F*.26,k=(a[0]*(.8+w*.28+R*.08)+W*24)*B,q=(a[1]*(.8+w*.28+R*.08)+W*6)*B,J=(a[2]*(.8+w*.28+R*.07)-W*8)*B,tt=148+(R-.5)*14-W*34-F*22,$=112+R*28+W*96,ht=186-W*124;g.data[I]=Math.max(0,Math.min(255,k)),g.data[I+1]=Math.max(0,Math.min(255,q)),g.data[I+2]=Math.max(0,Math.min(255,J)),g.data[I+3]=255;const ot=Math.max(0,Math.min(255,tt));M.data[I]=M.data[I+1]=M.data[I+2]=ot,M.data[I+3]=255;const It=Math.max(0,Math.min(255,$));p.data[I]=p.data[I+1]=p.data[I+2]=It,p.data[I+3]=255;const Ut=Math.max(0,Math.min(255,ht));m.data[I]=m.data[I+1]=m.data[I+2]=Ut,m.data[I+3]=255}}h.putImageData(g,0,0),u.putImageData(M,0,0),d.putImageData(p,0,0),f.putImageData(m,0,0);for(let A=0;A<20;A++){const S=t()*512,E=t()*512,x=14+t()*64,w=(t()-.5)*2.2,R=S+Math.cos(w)*x,L=E+Math.sin(w)*x,I=.7+t()*.8;h.strokeStyle="rgba(118,114,106,0.18)",h.lineWidth=I,h.beginPath(),h.moveTo(S,E),h.lineTo(R,L),h.stroke(),u.strokeStyle="rgba(105,105,105,0.45)",u.lineWidth=I,u.beginPath(),u.moveTo(S,E),u.lineTo(R,L),u.stroke(),d.strokeStyle="rgba(72,72,72,0.45)",d.lineWidth=I,d.beginPath(),d.moveTo(S,E),d.lineTo(R,L),d.stroke()}return{map:ve(r,!0,1,1),normalMap:ve(Ii(o,1.6),!1,1,1),roughnessMap:ve(l,!1,1,1),metalnessMap:ve(c,!1,1,1)}}function Cs(i=0){const t=i%3;return pn(`wood_${t}`,()=>Mv(t))}function Mv(i=0){const e=In(8821+i*1337),n=je(96,8821+i*409),s=je(96,3319+i*701),a=[{base:[60,50,39],paint:null,stencil:"Б-4 / ГРУЗ",sub:"28 кг",stencilCol:"rgba(18, 16, 14, 0.52)"},{base:[50,43,35],paint:null,stencil:"ВЕРХ ↑",sub:"Сек. II",stencilCol:"rgba(116, 34, 28, 0.58)"},{base:[56,48,38],paint:[45,50,40],stencil:"С-14 / 07",sub:"ИНВ.",stencilCol:"rgba(176, 166, 138, 0.44)"}],r=a[i]||a[0],o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");o.width=l.width=c.width=512,o.height=l.height=c.height=512;const h=o.getContext("2d"),u=l.getContext("2d"),d=c.getContext("2d"),f=h.createImageData(512,512),g=u.createImageData(512,512),M=d.createImageData(512,512),p=i===1?5:4,m=512/p,v=Array.from({length:p},()=>({tint:(e()-.5)*16,offsetX:e()*3.1,offsetY:e()*3.1,freq:.22+e()*.16}));for(let T=0;T<512;T++){const y=T/512,A=.56+.44*Math.min(1,(1-y)/.34),S=.78+.22*Math.min(1,y/.14),E=Math.min(A,S);for(let x=0;x<512;x++){const w=Math.min(p-1,Math.floor(x/m)),R=v[w],L=x-w*m,I=x/512,G=n(I*1.4+R.offsetX,y*.45+R.offsetY,4,4)*10.5,W=Math.sin((L+G)*R.freq)*.5+.5,F=s(I*10+R.offsetX,y*.65+R.offsetY,3,6),B=n(I*1.8+.4,y*1.8+.9,4,3),k=s(I*26+R.offsetY,y*1.1,2,8),q=Math.min(L,m-L),J=q<2.8,tt=q>=2.8&&q<8.5,$=(T*512+x)*4,ht=(.76+.3*B)*E;let ot=(r.base[0]+R.tint+W*13+F*12+k*5)*ht,It=(r.base[1]+R.tint*.8+W*10+F*9+k*4)*ht,Ut=(r.base[2]+R.tint*.6+W*7+F*7+k*3)*ht,Y=132+W*24+F*36+k*14,lt=204+(1-W)*28+(1-F)*16-(y>.78?24:0);if(r.paint){const nt=Math.min(I,1-I,y,1-y);B>.3&&nt>.04&&q>6&&(ot=(r.paint[0]+R.tint*.5+F*10+B*14)*E,It=(r.paint[1]+R.tint*.5+F*11+B*14)*E,Ut=(r.paint[2]+R.tint*.4+F*8+B*10)*E,Y+=18,lt=166+(1-B)*42)}if(tt){const nt=(q-2.8)/5.7;ot*=.68+.32*nt,It*=.68+.32*nt,Ut*=.68+.32*nt,Y*=.64+.36*nt}J&&(ot=18,It=15,Ut=12,Y=34,lt=242),f.data[$]=Math.max(0,Math.min(255,ot)),f.data[$+1]=Math.max(0,Math.min(255,It)),f.data[$+2]=Math.max(0,Math.min(255,Ut)),f.data[$+3]=255,g.data[$]=g.data[$+1]=g.data[$+2]=Math.max(0,Math.min(255,Y)),g.data[$+3]=255,M.data[$]=M.data[$+1]=M.data[$+2]=Math.max(0,Math.min(255,lt)),M.data[$+3]=255}}h.putImageData(f,0,0),u.putImageData(g,0,0),d.putImageData(M,0,0);for(let T=0;T<8;T++){const y=22+e()*468,A=46+e()*420,S=4+e()*5,E=9+e()*12,x=h.createRadialGradient(y,A,1,y,A,E);x.addColorStop(0,"rgba(20, 14, 10, 0.85)"),x.addColorStop(.55,"rgba(42, 30, 20, 0.45)"),x.addColorStop(1,"rgba(42, 30, 20, 0)"),h.save(),h.translate(y,A),h.scale(S/E,1),h.fillStyle=x,h.beginPath(),h.arc(0,0,E,0,Math.PI*2),h.fill(),h.restore()}Fe(h,512,512,e,18,16,14,10,.42,1.45),Fe(d,512,512,e,10,44,44,44,.36,1.2),h.save(),h.translate(512*.5+(e()-.5)*38,512*(i===1?.34:.46)+(e()-.5)*24),h.rotate((e()-.5)*.08),h.font="bold 42px monospace",h.textAlign="center",h.textBaseline="middle",h.fillStyle=r.stencilCol,h.fillText(r.stencil,0,0),h.font="bold 24px monospace",h.fillText(r.sub,0,42),h.fillStyle="rgba(42, 36, 30, 0.25)";for(let T=0;T<12;T++)h.fillRect(-110+e()*220,-28+e()*88,6+e()*20,2+e()*5);h.restore();for(let T=0;T<p;T++){const y=T*m;for(const A of[22,490])for(const S of[y+22,y+m-22]){const E=h.createRadialGradient(S,A,2,S,A,14);E.addColorStop(0,"rgba(44, 24, 14, 0.62)"),E.addColorStop(1,"rgba(44, 24, 14, 0)"),h.fillStyle=E,h.beginPath(),h.arc(S,A,14,0,Math.PI*2),h.fill(),h.fillStyle="rgba(20, 17, 15, 0.9)",h.beginPath(),h.arc(S,A,3.6,0,Math.PI*2),h.fill(),u.fillStyle="rgb(225, 225, 225)",u.beginPath(),u.arc(S,A,3.4,0,Math.PI*2),u.fill()}}return new we({map:ve(o,!0,1,1),normalMap:ve(Ii(l,1.9),!1,1,1),normalScale:new wt(.7,.7),roughnessMap:ve(c,!1,1,1),roughness:.93,metalness:.03,envMapIntensity:.14})}function qu(){return pn("tableTop",yv)}function yv(){const t=In(5519),e=je(96,2293),n=document.createElement("canvas"),s=document.createElement("canvas"),a=document.createElement("canvas");n.width=s.width=a.width=512,n.height=s.height=a.height=512;const r=n.getContext("2d"),o=s.getContext("2d"),l=a.getContext("2d"),c=r.createImageData(512,512),h=o.createImageData(512,512),u=l.createImageData(512,512),d=dn(128,e,4,4);for(let f=0;f<512;f++){const g=f/512,M=f*.25;for(let p=0;p<512;p++){const m=p/512,v=fn(d,128,p*.25,M),T=Math.min(m,g,1-m,1-g),y=Math.max(0,Math.min(1,(.095-T)/.095)),A=Math.max(0,Math.min(1,(v-.3)/.28)),S=y*y*A,E=Math.max(0,Math.min(1,(v-.56)/.34)),x=(f*512+p)*4,w=46+v*22+E*28+S*42,R=52+v*22+E*22+S*12,L=45+v*18+E*18-S*8;c.data[x]=Math.min(255,w),c.data[x+1]=Math.min(255,R),c.data[x+2]=Math.min(255,L),c.data[x+3]=255;const I=152+v*26-S*32;h.data[x]=h.data[x+1]=h.data[x+2]=Math.max(0,Math.min(255,I)),h.data[x+3]=255;const G=128+v*52+S*82;u.data[x]=u.data[x+1]=u.data[x+2]=Math.max(0,Math.min(255,G)),u.data[x+3]=255}}r.putImageData(c,0,0),o.putImageData(h,0,0),l.putImageData(u,0,0),Fe(r,512,512,t,14,18,16,12,.34,1),Fe(l,512,512,t,8,36,36,36,.42,1),r.lineCap="round",o.lineCap="round",l.lineCap="round";for(let f=0;f<22;f++){const g=t()*512,M=t()*512,p=16+t()*78,m=t()*Math.PI*2,v=g+Math.cos(m)*p,T=M+Math.sin(m)*p,y=1.1+t()*.9;r.strokeStyle="rgba(128, 124, 114, 0.18)",r.lineWidth=y,r.beginPath(),r.moveTo(g,M),r.lineTo(v,T),r.stroke(),o.strokeStyle="rgba(98, 98, 98, 0.32)",o.lineWidth=y+.8,o.beginPath(),o.moveTo(g,M),o.lineTo(v,T),o.stroke(),l.strokeStyle="rgba(68, 68, 68, 0.38)",l.lineWidth=y+.6,l.beginPath(),l.moveTo(g,M),l.lineTo(v,T),l.stroke()}return new we({map:ve(n,!0,1,1),normalMap:ve(Ii(s,1.4),!1,1,1),normalScale:new wt(.45,.45),roughnessMap:ve(a,!1,1,1),roughness:.72,metalness:.42,envMapIntensity:.28})}function Sv(){return pn("batteryLabel",bv)}function bv(){const e=In(9904),n=document.createElement("canvas");n.width=512,n.height=256;const s=n.getContext("2d");s.fillStyle="#1f221e",s.fillRect(0,0,512,256),s.fillStyle="#73855d",s.fillRect(0,0,512,66),s.fillStyle="#9c7d42",s.fillRect(0,66,512,10),s.fillStyle="#2b2d28",s.fillRect(0,218,512,38);for(const a of[128,384])s.fillStyle="#151714",s.font="bold 28px monospace",s.textAlign="center",s.fillText("R20  1.5V",a,42),s.fillStyle="#d4cfc2",s.font="bold 34px sans-serif",s.fillText("ПИТАНИЕ",a,134),s.fillStyle="#8d967c",s.font="18px monospace",s.fillText("ТЕХ. СЕРИЯ 04",a,168),s.fillStyle="#a8874b",s.font="bold 24px monospace",s.fillText("+",a,102),s.fillStyle="#9a968c",s.fillText("−",a,244);Fe(s,512,256,e,12,16,15,13,.25,1);for(let a=0;a<36;a++){s.strokeStyle=`rgba(180,175,160,${(.08+e()*.16).toFixed(2)})`,s.lineWidth=1;const r=e()*512,o=e()*256;s.beginPath(),s.moveTo(r,o),s.lineTo(r+(e()-.5)*34,o+(e()-.5)*14),s.stroke()}return new we({map:ve(n,!0,1,1),roughness:.42,metalness:.28,emissive:new Wt(2042652),emissiveIntensity:.45})}function Tv(){return pn("fuseBody",Ev)}function Ev(){const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d");return n.fillStyle="#c8be9f",n.fillRect(0,0,256,128),n.fillStyle="#8b6830",n.fillRect(0,18,256,12),n.fillRect(0,98,256,12),n.fillStyle="#2c261c",n.font="bold 28px monospace",n.textAlign="center",n.fillText("250V 16A",256*.5,74),Fe(n,256,128,In(411),8,42,34,24,.22,1),new we({map:ve(e,!0,1,1),roughness:.36,metalness:.14,emissive:new Wt(7032350),emissiveIntensity:.55})}function Yu(){return pn("hazardDoor",wv)}function wv(){const t=In(6012),e=document.createElement("canvas");e.width=e.height=512;const n=e.getContext("2d");n.fillStyle="#33322f",n.fillRect(0,0,512,512),n.save(),n.beginPath(),n.rect(0,512*.72,512,512*.14),n.clip(),n.fillStyle="#1b1a18",n.fillRect(0,512*.72,512,512*.14),n.fillStyle="#8b6f39";for(let s=-512;s<512*2;s+=44)n.beginPath(),n.moveTo(s,512*.72),n.lineTo(s+22,512*.72),n.lineTo(s-16,512*.86),n.lineTo(s-38,512*.86),n.closePath(),n.fill();return n.restore(),n.fillStyle="#121210",n.fillRect(512*.495,0,512*.01,512),n.fillStyle="#141716",n.fillRect(512*.18,512*.24,512*.22,512*.26),n.fillRect(512*.6,512*.24,512*.22,512*.26),n.strokeStyle="#4e4b45",n.lineWidth=4,n.strokeRect(512*.18,512*.24,512*.22,512*.26),n.strokeRect(512*.6,512*.24,512*.22,512*.26),n.fillStyle="rgba(205, 198, 180, 0.58)",n.font="bold 42px monospace",n.textAlign="center",n.fillText("ЛИФТ",512*.5,512*.14),Fe(n,512,512,t,24,18,16,14,.42,1.8),Fe(n,512,512,t,12,74,38,18,.25,1.5),new we({map:ve(e,!0,1,1),roughness:.6,metalness:.8})}function $u(){return pn("puddle",Av)}function Av(){const t=je(64,5151),e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createImageData(256,256);for(let a=0;a<256;a++)for(let r=0;r<256;r++){const o=(r/256-.5)*2,l=(a/256-.5)*2,c=Math.sqrt(o*o+l*l),h=t(r/256,a/256,5,4)*.48,u=1-Math.max(0,Math.min(1,(c+h-.58)/.14)),d=(a*256+r)*4;s.data[d]=16,s.data[d+1]=18,s.data[d+2]=16,s.data[d+3]=Math.round(u*222)}return n.putImageData(s,0,0),new we({map:ve(e,!0,1,1),transparent:!0,opacity:.68,roughness:.08,metalness:.24,envMapIntensity:.85,depthWrite:!1})}function Lr(i="olive"){return pn(`barrel_${i}`,()=>Cv(i))}function Cv(i){const e=In(i==="olive"?5111:7333),n=je(128,i==="olive"?2213:4409),s=je(128,i==="olive"?6607:8803),a=dn(128,n,4,4),r=dn(128,s,4,18),o=i==="olive"?[52,60,48]:[68,42,36],l=document.createElement("canvas"),c=document.createElement("canvas"),h=document.createElement("canvas");l.width=c.width=h.width=512,l.height=c.height=h.height=512;const u=l.getContext("2d"),d=c.getContext("2d"),f=h.getContext("2d"),g=u.createImageData(512,512),M=d.createImageData(512,512),p=f.createImageData(512,512);for(let v=0;v<512;v++){const T=v/512,y=Math.max(0,1-Math.min(T,1-T)/.14),A=Math.max(0,1-Math.min(Math.abs(T-.33),Math.abs(T-.67))/.06),S=v*.25;for(let E=0;E<512;E++){const x=E*.25,w=fn(a,128,x,S),R=fn(r,128,x,S),L=Math.sin(E*13.7+v*41.3)*19531.17%1,I=(L-Math.floor(L))*2-1,G=w*.55+R*.45+y*.42+A*.34,W=G>.72,F=W?Math.min(1,(G-.72)/.14):0,B=G>.68&&G<=.72;let k=o[0]*(.76+R*.46)+I*4,q=o[1]*(.76+R*.46)+I*4,J=o[2]*(.76+R*.46)+I*3,tt=165+R*32+I*8,$=112+w*48+R*22;if(B)k+=16,q+=14,J+=12,tt+=18;else if(W){const It=66+R*36,Ut=32+R*18,Y=18+R*10;k=k*(1-F)+It*F,q=q*(1-F)+Ut*F,J=J*(1-F)+Y*F,tt=128+R*48-F*28,$=195+R*45}const ht=.62+.38*Math.min(1,(1-T)/.25);k*=ht,q*=ht,J*=ht;const ot=(v*512+E)*4;g.data[ot]=Math.max(0,Math.min(255,k)),g.data[ot+1]=Math.max(0,Math.min(255,q)),g.data[ot+2]=Math.max(0,Math.min(255,J)),g.data[ot+3]=255,M.data[ot]=M.data[ot+1]=M.data[ot+2]=Math.max(0,Math.min(255,tt)),M.data[ot+3]=255,p.data[ot]=p.data[ot+1]=p.data[ot+2]=Math.max(0,Math.min(255,$)),p.data[ot+3]=255}}u.putImageData(g,0,0),d.putImageData(M,0,0),f.putImageData(p,0,0),u.save(),f.save();for(let v=0;v<65;v++){const T=e()*512,y=e()*512,A=10+e()*52,S=(e()-.5)*1.4;u.strokeStyle=`rgba(148, 144, 136, ${(.18+e()*.22).toFixed(2)})`,u.lineWidth=.7+e()*.9,u.beginPath(),u.moveTo(T,y),u.lineTo(T+Math.cos(S)*A,y+Math.sin(S)*A),u.stroke(),f.strokeStyle="rgba(42, 42, 42, 0.65)",f.lineWidth=1.1,f.beginPath(),f.moveTo(T,y),f.lineTo(T+Math.cos(S)*A,y+Math.sin(S)*A),f.stroke()}u.restore(),f.restore(),u.save(),u.fillStyle="rgba(176, 168, 148, 0.42)",u.fillRect(0,512*.46,512,3),u.font='bold 26px "Courier New", monospace',u.fillStyle="rgba(182, 174, 152, 0.48)",u.textAlign="center";const m=i==="olive"?"МАСЛО  200 л":"ОГНЕОПАСНО";return u.fillText(m,512*.28,512*.54),u.fillText(m,512*.78,512*.54),u.restore(),Fe(u,512,512,e,14,18,15,12,.34,1.4),new we({map:ve(l,!0,1,1),normalMap:ve(Ii(c,2.5),!1,1,1),normalScale:new wt(.9,.9),roughnessMap:ve(h,!1,1,1),roughness:.72,metalness:.76})}function Rv(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),s=256*.5,a=1/s;for(let o=0;o<256;o++)for(let l=0;l<256;l++){const c=(l-s)*a,h=(o-s)*a,u=Math.hypot(c,h);if(u>=1)continue;const d=Math.exp(-u*u*14.5)*.85,f=Math.exp(-u*u*4.2)*.42,g=Math.max(0,1-u),M=Math.pow(g,1.85)*.36,p=Math.exp(-Math.pow((u-.56)/.11,2))*.045,m=Math.min(1,u*1.15),v=(Math.sin(l*12.9898+o*78.233)*43758.5453%1-.5)*1.6,T=Math.min(1,d+f+M+p),y=(o*256+l)*4;n.data[y]=Math.max(0,Math.min(255,Math.round(T*255+v))),n.data[y+1]=Math.max(0,Math.min(255,Math.round(T*(252-m*14)+v))),n.data[y+2]=Math.max(0,Math.min(255,Math.round(T*(242-m*34)+v))),n.data[y+3]=255}e.putImageData(n,0,0);const r=new Li(t);return r.colorSpace=Xe,r}function Pv(){const e=document.createElement("canvas");e.width=128,e.height=256;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,"rgba(255, 250, 232, 0.24)"),s.addColorStop(.35,"rgba(235, 226, 200, 0.10)"),s.addColorStop(1,"rgba(220, 210, 185, 0)"),n.fillStyle=s,n.fillRect(0,0,128,256);const a=new Li(e);return a.colorSpace=Xe,a}function Lv(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,2,64,64,62);n.addColorStop(0,"rgba(255, 250, 232, 0.52)"),n.addColorStop(.32,"rgba(235, 222, 192, 0.18)"),n.addColorStop(1,"rgba(220, 206, 175, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new Li(t);return s.colorSpace=Xe,s}function Iv(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,6,64,64,62);return n.addColorStop(0,"rgba(0, 0, 0, 0.72)"),n.addColorStop(.55,"rgba(0, 0, 0, 0.36)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new Li(t)}function Zu(){return pn("edgeAO",()=>{const e=document.createElement("canvas");e.width=8,e.height=128;const n=e.getContext("2d"),s=n.createImageData(8,128);for(let r=0;r<128;r++){const o=1-r/127,l=Math.round(Math.pow(o,2.15)*195);for(let c=0;c<8;c++){const h=(r*8+c)*4;s.data[h]=0,s.data[h+1]=0,s.data[h+2]=0,s.data[h+3]=l}}n.putImageData(s,0,0);const a=new Li(e);return a.wrapS=Bn,a.wrapT=Bn,a})}function Ku(){return pn("floorGrime",()=>{const t=je(64,8821),e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){const l=(o/256-.5)*2,c=(r/256-.5)*2,h=Math.hypot(l,c),u=t(o/256,r/256,4,4),d=Math.max(0,1-(h+(u-.5)*.65)/.88),f=Math.round(Math.pow(d,1.8)*165),g=(r*256+o)*4;s.data[g]=14+Math.round(u*12),s.data[g+1]=13+Math.round(u*10),s.data[g+2]=10+Math.round(u*8),s.data[g+3]=f}n.putImageData(s,0,0);const a=new Li(e);return a.colorSpace=Xe,a})}const it=3.6,Pe=3.35,La={1:["#############","#...#...#...#","#...#.#...#.#","#.#...#.#...#","#.#.###.#.###","#...#...#...#","###.#.#.#.###","#...#.#.#...#","#.#...#...#.#","#...#...#...#","#############"],2:["#############","#...#...#...#","#.#.#.#.#.#.#","#.....#.....#","#.###...###.#","#...#...#...#","#.###.#.###.#","#...#...#...#","#.#...#...#.#","#...#...#...#","#############"]};let Nl=La[1];const Sc=La[1].length,Yr=La[1][0].length;function Dv(i,t){return new U(i*it,0,t*it)}function pa(i,t){return{col:Math.max(0,Math.min(Yr-1,Math.round(i/it))),row:Math.max(0,Math.min(Sc-1,Math.round(t/it)))}}function Ue(i,t){return t<0||t>=Sc||i<0||i>=Yr?!1:Nl[t][i]!=="#"}function Bo(i,t,e,n){const s=e-i,a=n-t,r=Math.hypot(s,a);if(r<.6)return 0;const o=Math.min(48,Math.ceil(r/.45));let l=0,c=-1;for(let h=1;h<o;h++){const u=h/o,d=pa(i+s*u,t+a*u);if(Ue(d.col,d.row))c=-1;else{const f=d.row*Yr+d.col;if(f!==c&&(l++,c=f,l>=3))return 3}}return l}function Uv(i,t,e,n){if(!Ue(e,n))return[];const s=(u,d)=>`${u},${d}`,a=[{c:i,r:t}],r=new Map;r.set(s(i,t),null);const o=[[1,0],[-1,0],[0,1],[0,-1]];let l=!1;for(;a.length>0;){const u=a.shift();if(u.c===e&&u.r===n){l=!0;break}for(const[d,f]of o){const g=u.c+d,M=u.r+f,p=s(g,M);Ue(g,M)&&!r.has(p)&&(r.set(p,u),a.push({c:g,r:M}))}}if(!l)return[];const c=[];let h={c:e,r:n};for(;h;)c.push(h),h=r.get(s(h.c,h.r));return c.reverse(),c.length>1&&c.shift(),c}function Oo(i,t,e,n=0,s=.78,a=.86,r=.58){const o=new Qe;o.position.set(i,0,t),o.rotation.y=n;const l=a*.5-.055,c=r*.5-.055,h=new te(.042,s-.03,.042),u=new te(.068,.024,.068);for(const A of[-1,1])for(const S of[-1,1]){const E=new dt(h,e.darkMetalMat);E.position.set(A*l,(s-.03)*.5+.012,S*c),E.castShadow=!0,E.receiveShadow=!0,o.add(E);const x=new dt(u,e.rubberMat);x.position.set(A*l,.012,S*c),o.add(x)}const d=new te(a-.09,.048,.022),f=new te(.022,.048,r-.09);for(const A of[-1,1]){const S=new dt(d,e.metalMat);S.position.set(0,s-.062,A*c),o.add(S)}for(const A of[-1,1]){const S=new dt(f,e.metalMat);S.position.set(A*l,s-.062,0),o.add(S)}const g=s*.28,M=new dt(new te(a-.08,.018,r-.08),e.darkMetalMat);M.position.set(0,g,0),M.receiveShadow=!0,o.add(M);const p=new dt(new te(a,.034,r),e.metalMat);p.position.set(0,s-.017,0),p.castShadow=!0,p.receiveShadow=!0,o.add(p);const m=new dt(new te(a-.026,.012,r-.026),e.tableTopMat);m.position.set(0,s+.002,0),m.receiveShadow=!0,o.add(m);const v=new dt(new te(a,.042,.018),e.metalMat);v.position.set(0,s+.021,-r*.5+.009),o.add(v);const T=new fe(.009,.009,.01,6);for(const A of[-1,1])for(const S of[-1,1]){const E=new dt(T,e.brassMat);E.position.set(A*(a*.5-.035),s+.009,S*(r*.5-.035)),o.add(E)}const y=new dt(new te(.22,.12,.16),e.woodMat);y.position.set(-a*.22,g+.068,.04),y.rotation.y=.28,o.add(y);for(let A=0;A<3;A++){const S=new dt(new fe(.014,.014,.01,6),e.chromeMat);S.position.set(a*.3+(A-1)*.035,s+.013,-.1+A%2*.04),o.add(S)}return{group:o,topY:s+.008}}function Fv(i){const t=new Qe,e=new dt(new fe(.044,.044,.168,20,1,!0),i.batteryLabelMat);t.add(e);const n=new dt(new fe(.0445,.0445,.014,20),i.chromeMat);n.position.y=.086,t.add(n);const s=new dt(new fe(.0445,.043,.014,20),i.chromeMat);s.position.y=-.086,t.add(s);const a=new dt(new Ds(.03,.0045,8,20),i.rubberMat);a.rotation.x=Math.PI*.5,a.position.y=.094,t.add(a);const r=new dt(new fe(.02,.024,.008,16),i.brassMat);r.position.y=.097,t.add(r);const o=new dt(new fe(.014,.015,.014,16),i.brassMat);o.position.y=.106,t.add(o);const l=new dt(new fe(.026,.026,.004,16),i.darkMetalMat);return l.position.y=-.094,t.add(l),{group:t,haloColor:8955004}}function Nv(i){const t=new Qe,e=new dt(new fe(.048,.048,.24,20),i.fuseBodyMat);e.rotation.z=Math.PI*.5,t.add(e);for(const a of[-1,1]){const r=new dt(new fe(.054,.054,.068,20),i.brassMat);r.rotation.z=Math.PI*.5,r.position.x=a*.142,t.add(r);const o=new dt(new fe(.062,.062,.012,20),i.brassMat);o.rotation.z=Math.PI*.5,o.position.x=a*.11,t.add(o);const l=new dt(new te(.036,.012,.038),i.chromeMat);l.position.x=a*.19,t.add(l)}const n=new dt(new te(.08,.022,.022),i.rubberMat);n.position.set(0,.041,0),t.add(n);const s=new dt(new fe(.003,.003,.074,6),new Rn({color:15122282}));return s.rotation.z=Math.PI*.5,s.position.set(0,.046,0),t.add(s),{group:t,haloColor:12095302}}function Bv(i,t,e,n=0){const s=new Qe;s.position.set(i,e,t),s.rotation.y=n;const a=new we({color:12761503,roughness:.92,metalness:.02,emissive:3880232,emissiveIntensity:.32}),r=new dt(new te(.22,.006,.3),a);s.add(r);const o=new Rn({color:2894116});for(let l=0;l<5;l++){const c=new dt(new te(.15-l%2*.03,.002,.01),o);c.position.set(-.01,.004,-.09+l*.042),s.add(c)}return s}function Ov(i,t,e){const n=new Qe;n.position.set(i,0,t);const s=new fe(.14,.14,Pe,14);{const f=s.attributes.uv;for(let g=0;g<f.count;g++)f.setXY(g,f.getX(g)*.6,f.getY(g)*(Pe/1.6));f.needsUpdate=!0}const a=new dt(s,e.pipeMat);a.position.y=Pe*.5,n.add(a);const r=new dt(new fe(.21,.21,.36,14),e.darkMetalMat);r.position.y=1.32,n.add(r);const o=new dt(new fe(.035,.035,.24,10),e.chromeMat);o.rotation.x=Math.PI*.5,o.position.set(0,1.32,.22),n.add(o);const l=new Qe;l.position.set(0,1.32,.32);const c=new we({color:8137252,roughness:.56,metalness:.45,emissive:3871246,emissiveIntensity:.45}),h=new dt(new Ds(.22,.028,10,22),c);l.add(h);for(let f=0;f<4;f++){const g=new dt(new fe(.016,.016,.42,8),c);g.rotation.z=f*Math.PI/4,l.add(g)}const u=new dt(new fe(.048,.048,.05,10),e.brassMat);u.rotation.x=Math.PI*.5,l.add(u),n.add(l);const d={color:new Wt(10369838),intensity:1.4,distance:4.4,pos:new U(i,1.35,t)};return{group:n,wheel:l,light:d,valveRed:c}}function Ju(i,t=1){Nl=La[t]||La[1];const e=new Qe;i.add(e);const{wallMat:n,wallAltMat:s,wallCleanMat:a,wallStencilMat:r}=yc(),o=Hu(),l=Wu(),c=yr([70,68,63]),h=yr([40,39,36]),u=yr([80,60,48]),d=[Cs(0),Cs(1),Cs(2)],f=d[0],g=qu(),M=Sv(),p=Tv(),m=Lr("olive"),v=Lr("red"),T=Xu(),y=Yu(),A=$u(),S=Pv(),E=Lv(),x=Iv(),w=Zu(),R=Ku(),L=new Rn({map:w,transparent:!0,depthWrite:!1,opacity:.92}),I=new Rn({map:R,transparent:!0,depthWrite:!1,opacity:.72}),G=new Rn({map:x,transparent:!0,depthWrite:!1,opacity:.78}),W=(yt,Tt,ut,et)=>{const Bt=new dt(new Cn(ut,et),G);return Bt.rotation.x=-Math.PI*.5,Bt.position.set(yt,.008,Tt),e.add(Bt),Bt},F=new we({color:1315858,roughness:.9,metalness:.05}),B=new we({color:2105116,roughness:.78,metalness:.42}),k=new we({color:723722,roughness:.42,metalness:.14}),q=new we({color:7218464,roughness:.6}),J=new we({color:9400630,roughness:.6}),tt=new we({color:6710108,roughness:.54,metalness:.56,envMapIntensity:.22}),$=new we({color:7297588,roughness:.54,metalness:.56,envMapIntensity:.22}),ht={metalMat:c,darkMetalMat:h,pipeMat:u,woodMat:f,tableTopMat:g,batteryLabelMat:M,fuseBodyMat:p,rubberMat:F,chromeMat:tt,brassMat:$},ot=[],It=[],Ut=[],Y=[],lt=[],nt=[],zt=[],kt=[],Ot=new te(it,Pe,it),ue=new Cn(it,it),Qt=new Cn(it,it),Kt=(yt,Tt,ut,et=1.8)=>{const Bt=new te(yt,Tt,ut),_=Bt.attributes.uv,D=[[ut/et,Tt/et],[ut/et,Tt/et],[yt/et,ut/et],[yt/et,ut/et],[yt/et,Tt/et],[yt/et,Tt/et]];for(let z=0;z<6;z++){const[N,O]=D[z];for(let rt=0;rt<4;rt++){const ct=z*4+rt;_.setXY(ct,_.getX(ct)*N,_.getY(ct)*O)}}return _.needsUpdate=!0,Bt},_e=(yt,Tt,ut=10,et=1.8)=>{const Bt=new fe(yt,yt,Tt,ut),_=Bt.attributes.uv,D=Math.max(.5,2*Math.PI*yt/et),z=Tt/et;for(let N=0;N<_.count;N++)_.setXY(N,_.getX(N)*D,_.getY(N)*z);return _.needsUpdate=!0,Bt},se=Kt(it,.26,.42,2.2),Re=Kt(.06,.31,.48,1.2),be=Kt(.28,.22,it,2.4),$e=Kt(it,.22,.08,1.8),H=Kt(.08,.22,it,1.8),De=Kt(it,.14,.11,2.4),Jt=Kt(.11,.14,it,2.4),de=Kt(.24,Pe,.24,3.2),At=_e(.065,it,10,1.6),Ie=_e(.055,Pe,10,1.6),P=_e(.018,1.45,6,1.2),b=new fe(.095,.095,.08,10),X=Kt(.24,.22,2.42,1.8),j=new Set(["2,0","6,4","10,4","4,8","10,8"]),st={mat:[],alt:[],clean:[],stencil:[]},vt=[],St=[],Z=[],Q=[],Ct=[],ft={beam:[],duct:[],flangeDuct:[],pipe:[],hanger:[],flange:[],bbNS:[],bbEW:[],crownNS:[],crownEW:[],pilaster:[],cap:[],foot:[]},bt=new te(.04,.42,.04),_t=new te(.3,.14,.3),jt=new te(.3,.24,.3),Vt=(yt,Tt,ut,et,Bt=0)=>{const _=new xe;Bt!==0?(xt.setFromEuler(new xn(0,0,Bt)),at.set(Tt,ut,et),_.compose(at,xt,Nt)):_.makeTranslation(Tt,ut,et),yt.push(_)},he=.72,V=new Cn(it,he),Mt=new Cn(it,.56),K=new Cn(1.5,1.5),Rt=new xe,xt=new li,at=new U,Nt=new U(1,1,1),Xt=(yt,Tt,ut,et)=>{const Bt=et?.28:he*.5,_=et?Pe-.007:.007;let D=0,z=0,N=0;ut==="n"?(z=-it*.5+Bt,N=0):ut==="s"?(z=it*.5-Bt,N=Math.PI):ut==="w"?(D=-it*.5+Bt,N=Math.PI*.5):(D=it*.5-Bt,N=-Math.PI*.5);const O=new li().setFromEuler(new xn(et?Math.PI*.5:-Math.PI*.5,et?N+Math.PI:N,0,"YXZ")),rt=new xe().compose(new U(yt+D,_,Tt+z),O,Nt);et?Q.push(rt):Z.push(rt)};for(let yt=0;yt<Sc;yt++)for(let Tt=0;Tt<Yr;Tt++){const ut=Tt*it,et=yt*it;if(Nl[yt][Tt]==="#"){const Bt=j.has(`${Tt},${yt}`),_=(Tt*7+yt*13)%4;Rt.makeTranslation(ut,Pe*.5,et),Bt?st.stencil.push(Rt.clone()):_===0?st.mat.push(Rt.clone()):_===1?st.alt.push(Rt.clone()):st.clean.push(Rt.clone());const D={minX:ut-it*.5,maxX:ut+it*.5,minZ:et-it*.5,maxZ:et+it*.5};ot.push(D),It.push(D)}else{if(kt.push({c:Tt,r:yt}),xt.setFromEuler(new xn(-Math.PI*.5,0,0)),at.set(ut,0,et),vt.push(new xe().compose(at,xt,Nt)),xt.setFromEuler(new xn(Math.PI*.5,0,0)),at.set(ut,Pe,et),St.push(new xe().compose(at,xt,Nt)),Tt%2===1&&Vt(ft.beam,ut-it*.42,Pe-.11,et),!Ue(Tt,yt-1)&&(Vt(ft.duct,ut,Pe-.16,et-it*.36),Vt(ft.flangeDuct,ut-it*.47,Pe-.16,et-it*.36),Tt%2===0)){const _=new dt(new te(.62,.03,.26),B);_.position.set(ut,Pe-.3,et-it*.36),e.add(_)}if(!Ue(Tt,yt+1)){for(const _ of[-.22,-.36])Vt(ft.pipe,ut,Pe+_,et+it*.38,Math.PI*.5);for(const _ of[-it*.35,it*.35])Vt(ft.hanger,ut+_,Pe-.21,et+it*.38);Vt(ft.flange,ut-it*.44,Pe-.22,et+it*.38,Math.PI*.5)}if(!Ue(Tt-1,yt)&&!Ue(Tt,yt-1)){const _=new dt(Ie,u);_.position.set(ut-it*.43,Pe*.5,et-it*.43),e.add(_);for(const D of[.85,2.25]){const z=new dt(new fe(.08,.08,.06,10),B);z.position.set(ut-it*.43,D,et-it*.43),e.add(z)}}if((Tt+yt)%3===0&&!Ue(Tt,yt+1)){const _=new dt(new te(.22,.24,.08),B);_.position.set(ut-.8,1.85,et+it*.475),e.add(_);const D=new dt(P,B);D.position.set(ut-.8,2.6,et+it*.475),e.add(D)}if(Ue(Tt,yt-1)||(Vt(ft.bbNS,ut,.11,et-it*.48),Vt(ft.crownNS,ut,Pe-.07,et-it*.47),Xt(ut,et,"n",!1),Xt(ut,et,"n",!0)),Ue(Tt,yt+1)||(Vt(ft.bbNS,ut,.11,et+it*.48),Vt(ft.crownNS,ut,Pe-.07,et+it*.47),Xt(ut,et,"s",!1),Xt(ut,et,"s",!0)),Ue(Tt-1,yt)||(Vt(ft.bbEW,ut-it*.48,.11,et),Vt(ft.crownEW,ut-it*.47,Pe-.07,et),Xt(ut,et,"w",!1),Xt(ut,et,"w",!0)),Ue(Tt+1,yt)||(Vt(ft.bbEW,ut+it*.48,.11,et),Vt(ft.crownEW,ut+it*.47,Pe-.07,et),Xt(ut,et,"e",!1),Xt(ut,et,"e",!0)),(Tt*11+yt*7)%2===0){const _=(Tt*37+yt*53)%100/100,D=ut+(_-.5)*1.4,z=et+((Tt*19+yt*41)%100/100-.5)*1.4,N=.65+_*.85,O=new li().setFromEuler(new xn(-Math.PI*.5,_*Math.PI*2,0,"YXZ"));Ct.push(new xe().compose(new U(D,.005,z),O,new U(N,N*(.75+_*.4),1)))}const Bt=[[-1,-1,!Ue(Tt-1,yt)&&!Ue(Tt,yt-1)],[1,-1,!Ue(Tt+1,yt)&&!Ue(Tt,yt-1)],[-1,1,!Ue(Tt-1,yt)&&!Ue(Tt,yt+1)],[1,1,!Ue(Tt+1,yt)&&!Ue(Tt,yt+1)]];for(const[_,D,z]of Bt){if(!z)continue;const N=ut+_*(it*.465),O=et+D*(it*.465);Vt(ft.pilaster,N,Pe*.5,O),Vt(ft.cap,N,Pe-.07,O),Vt(ft.foot,N,.12,O)}if((Tt+yt)%2===1&&!Ue(Tt,yt-1)){const _=et-it*.5,D=ut-1.15,z=ut+1.15,N=2.52;for(const ct of[D,z]){const pt=new dt(new te(.18,.2,.09),h);pt.position.set(ct,N,_+.045),e.add(pt);const gt=new dt(new fe(.022,.022,.06,8),$);gt.rotation.z=Math.PI*.5,gt.position.set(ct+(ct<ut?.1:-.1),N-.02,_+.065),e.add(gt)}const O=new Cu([new U(D+.1,N-.02,_+.065),new U(ut-.42,N-.22,_+.085),new U(ut+.42,N-.24,_+.085),new U(z-.1,N-.02,_+.065)]),rt=new dt(new mc(O,18,.015,7,!1),k);e.add(rt);for(const[ct,pt]of[[.28,q],[.72,J]]){const gt=O.getPoint(ct),mt=new dt(new fe(.02,.02,.036,8),pt);mt.rotation.z=Math.PI*.5,mt.position.copy(gt),e.add(mt)}}if((Tt*7+yt*13)%3===0){const _=2+(Tt+yt)%2;for(let D=0;D<_;D++){const z=(Tt*17+yt*29+D*11)%100/100*Math.PI*2,N=.85+(D*37+Tt)%10*.05,O=ut+Math.cos(z)*N,rt=et+Math.sin(z)*N,ct=.09+D*13%6*.025,pt=.045+D*19%4*.015,gt=.08+D*11%5*.022,mt=new dt(new Wr(Math.max(ct,gt)*.58,0),D%3===0?h:n);mt.scale.set(1,pt/Math.max(ct,gt),gt/ct),mt.position.set(O,pt*.55,rt),mt.rotation.set(D*.6,D*1.3,D*.4),e.add(mt),Ut.push({kind:"debris",mesh:mt,material:D%3===0?"metal":"concrete",mass:D%3===0?1.8:1.3}),nt.push({type:"debris",label:D%3===0?"Подобрать обломок":"Подобрать камень",group:mt,hitPos:mt.position.clone(),radius:.7,collected:!1})}}}}const ee=(yt,Tt,ut,et=!0)=>{if(!ut.length)return;const Bt=new Tu(yt,Tt,ut.length);for(let _=0;_<ut.length;_++)Bt.setMatrixAt(_,ut[_]);Bt.instanceMatrix.needsUpdate=!0,Bt.receiveShadow=et,e.add(Bt)};ee(Ot,n,st.mat,!0),ee(Ot,s,st.alt,!0),ee(Ot,a,st.clean,!0),ee(Ot,r,st.stencil,!0),ee(ue,o,vt,!0),ee(Qt,l,St,!1),ee(V,L,Z,!1),ee(Mt,L,Q,!1),ee(K,I,Ct,!1),ee(be,l,ft.beam,!1),ee(se,c,ft.duct,!1),ee(Re,B,ft.flangeDuct,!1),ee(At,u,ft.pipe,!1),ee(bt,B,ft.hanger,!1),ee(b,B,ft.flange,!1),ee($e,B,ft.bbNS,!1),ee(H,B,ft.bbEW,!1),ee(De,l,ft.crownNS,!1),ee(Jt,l,ft.crownEW,!1),ee(de,n,ft.pilaster,!1),ee(_t,B,ft.cap,!1),ee(jt,B,ft.foot,!1);const ye=[[2,1,1.05],[5,2,1.15],[9,2,.95],[3,5,1.1],[6,5,1.35],[9,5,1],[2,7,1.2],[7,8,1.05],[10,9,1.15]],Dn=new Cn(2.2,2.2);for(const[yt,Tt,ut]of ye){const et=new dt(Dn,A);et.rotation.x=-Math.PI*.5,et.position.set(yt*it+(yt%2===0?.25:-.2),.012,Tt*it+(Tt%2===0?-.2:.25)),et.scale.set(ut,ut*.85,1),et.rotation.z=(yt*1.7+Tt*.9)%Math.PI,e.add(et),Y.push({x:et.position.x,z:et.position.z,radius:.88*ut})}const Ge=(yt,Tt,ut,et,Bt,_=!1)=>{const D=yt*it,z=Tt*it,N=new Qe;N.position.set(D,Pe,z);const O=new dt(new te(.2,.06,.2),h);O.position.y=-.03,N.add(O);for(const qt of[-.46,.46]){const Yt=new dt(new fe(.012,.012,.24,6),h);Yt.position.set(qt,-.12,0),N.add(Yt)}const rt=new dt(new te(1.36,.045,.3),T);rt.position.y=-.22,N.add(rt);for(const qt of[-.155,.155]){const Yt=new dt(new te(1.36,.09,.018),T);Yt.position.set(0,-.26,qt),Yt.rotation.x=qt<0?.32:-.32,N.add(Yt)}for(const qt of[-.62,.62]){const Yt=new dt(new te(.06,.1,.28),h);Yt.position.set(qt,-.265,0),N.add(Yt)}const ct=vv(ut);for(const qt of[-.068,.068]){const Yt=new dt(new fe(.022,.022,1.18,12),ct);Yt.rotation.z=Math.PI*.5,Yt.position.set(0,-.275,qt),N.add(Yt)}for(let qt=-2;qt<=2;qt++){const Yt=new dt(new te(.012,.012,.31),h);Yt.position.set(qt*.26,-.322,0),N.add(Yt)}for(const qt of[-.11,.11]){const Yt=new dt(new te(1.22,.01,.01),h);Yt.position.set(0,-.322,qt),N.add(Yt)}const pt=new dt(new fe(.01,.01,.22,6),F);pt.position.set(-.18,-.11,.05),N.add(pt);const gt=new ua({map:E,color:ut,transparent:!0,opacity:.28,depthWrite:!1,blending:Wi}),mt=new vr(gt);mt.position.set(0,-.32,0),mt.scale.set(2,.88,1),N.add(mt);const Ht=new Rn({map:S,color:ut,transparent:!0,opacity:.11,depthWrite:!1,side:Yn,blending:Wi}),$t=new dt(new fe(.32,1.55,2.75,16,1,!0),Ht);$t.position.set(0,-1.68,0),N.add($t),e.add(N);const Ft={color:new Wt(ut),intensity:et,distance:Bt};lt.push({pos:new U(D,Pe-.52,z),light:Ft,bulbMat:ct,haloMat:gt,coneMat:Ht,baseColor:new Wt(ut),offColor:new Wt(1447444),flicker:_,phase:Math.random()*100,baseIntensity:et,isOn:!0})};Ge(1,1,9383462,2.5,11,!1),Ge(6,1,9736582,2.6,12,!0),Ge(11,1,8685950,2.2,10,!0),Ge(2,5,9275772,2.3,11,!0),Ge(6,5,9999234,2.8,12,!0),Ge(10,5,8620157,2.1,10,!1),Ge(1,9,8815222,2.1,10,!0),Ge(6,9,9275772,2.4,11,!1),Ge(11,9,9383462,2.7,11,!1);const Ws=(yt,Tt,ut,et,Bt,_,D=!0)=>{const z=new dt(Kt(ut,et,Bt,1.4),_);return z.position.set(yt,et*.5,Tt),z.castShadow=!0,z.receiveShadow=!0,e.add(z),D&&ot.push({minX:yt-ut*.5,maxX:yt+ut*.5,minZ:Tt-Bt*.5,maxZ:Tt+Bt*.5}),z},Di=(yt,Tt,ut="olive")=>{const et=new Qe;et.position.set(yt,.47,Tt);const Bt=ut==="red"?v:m,_=new dt(new fe(.305,.305,.92,36),Bt);_.castShadow=!0,_.receiveShadow=!0,et.add(_);for(const N of[-1,1]){const O=new dt(new Ds(.302,.016,12,36),h);O.rotation.x=Math.PI*.5,O.position.y=N*.456,et.add(O)}for(const N of[-.16,.16]){const O=new dt(new Ds(.307,.015,10,36),Bt);O.rotation.x=Math.PI*.5,O.position.y=N,et.add(O)}const D=new dt(new fe(.288,.288,.012,36),h);D.position.y=.448,et.add(D);for(const[N,O,rt]of[[.14,.08,.036],[-.15,-.07,.02]]){const ct=new dt(new fe(rt*1.25,rt*1.35,.02,16),c);ct.position.set(N,.458,O),et.add(ct);const pt=new dt(new fe(rt,rt,.022,6),$);pt.position.set(N,.468,O),et.add(pt)}e.add(et);const z=W(yt,Tt,.96,.96);Ut.push({kind:"barrel",mesh:et,shadow:z,radius:.318,height:.94,material:"metal",mass:16})},pi=(yt,Tt,ut,et,Bt,_,D=0,z=!0,N=0)=>{const O=new Qe;O.position.set(yt,ut+Bt*.5,Tt),O.rotation.y=D;const rt=d[N%d.length],ct=d[(N+1)%d.length],pt=new dt(new te(et-.05,Bt-.05,_-.05),rt);pt.castShadow=!0,pt.receiveShadow=!0,O.add(pt);const gt=.048,mt=.068;for(const Yt of[-1,1])for(const me of[-1,1]){const le=new dt(new te(mt,Bt,mt),ct);le.position.set(Yt*(et*.5-mt*.45),0,me*(_*.5-mt*.45)),O.add(le);for(const Ze of[-1,1]){const Dt=new dt(new te(.082,.082,.082),B);Dt.position.set(Yt*(et*.5-.036),Ze*(Bt*.5-.036),me*(_*.5-.036)),O.add(Dt)}}for(const Yt of[-1,1]){for(const me of[-1,1]){const le=new dt(new te(et,mt,gt),ct);le.position.set(0,Yt*(Bt*.5-mt*.45),me*(_*.5-gt*.45)),O.add(le)}for(const me of[-1,1]){const le=new dt(new te(gt,mt,_),ct);le.position.set(me*(et*.5-gt*.45),Yt*(Bt*.5-mt*.45),0),O.add(le)}}const Ht=Math.hypot(et-mt*1.4,Bt-mt*1.4),$t=Math.atan2(Bt-mt*1.4,et-mt*1.4),Ft=N%2===0?1:-1;for(const Yt of[-1,1]){const me=new dt(new te(Ht,.056,.026),ct);me.position.set(0,0,Yt*(_*.5-.022)),me.rotation.z=(Yt>0?$t:-$t)*Ft,O.add(me)}e.add(O);const qt=ut===0?W(yt,Tt,et*1.48,_*1.48):null;return Ut.push({kind:"crate",mesh:O,shadow:qt,w:et,h:Bt,d:_,material:"wood",mass:ut>0?7:28}),O};pi(3*it+1.1,1*it-1.1,0,.9,.9,.9,.04,!0,0),pi(3*it+1.08,1*it-1.12,.9,.72,.72,.72,-.14,!1,2),Di(1*it-1.25,2*it+.9,"olive"),Di(1*it-.62,2*it+1.22,"red"),pi(7*it+1.2,1*it-1.1,0,1,.85,.8,-.06,!0,1),Ws(9*it-1.25,1*it-.9,.65,2.2,1.4,c),Di(11*it+1.25,2*it+.7,"red"),pi(1*it-1.2,7*it+1.1,0,.85,.85,.85,.08,!0,2),Di(3*it+1.2,7*it-1.1,"olive"),pi(5*it+1.25,9*it+1.1,0,.85,.78,1.18,.03,!0,1),Di(7*it+1.15,9*it+1.2,"red");const Qn=(yt,Tt,ut="north")=>{const et=yt*it,Bt=Tt*it,_=new Qe;ut==="north"?_.position.set(et,2.05,Bt-it*.5+.04):ut==="south"?(_.position.set(et,2.05,Bt+it*.5-.04),_.rotation.y=Math.PI):ut==="west"?(_.position.set(et-it*.5+.04,2.05,Bt),_.rotation.y=Math.PI*.5):(_.position.set(et+it*.5-.04,2.05,Bt),_.rotation.y=-Math.PI*.5);const D=new dt(new te(.24,.16,.08),h);_.add(D);const z=new dt(new fe(.036,.042,.04,12),F);z.rotation.x=Math.PI*.5,z.position.set(-.045,0,.045),_.add(z);const N=new Rn({color:5208136}),O=new dt(new te(.045,.025,.02),N);O.position.set(.06,.02,.042),_.add(O),e.add(_),zt.push({pos:_.position.clone(),ledMat:N,cooldown:0,alertTimer:0})};t===1?(Qn(5,1,"north"),Qn(6,5,"north"),Qn(7,9,"south")):(Qn(5,1,"north"),Qn(6,7,"north"),Qn(7,9,"south"));const _n=11*it+it*.49,ti=9*it,es=new dt(new te(.14,2.65,2.15),y);if(es.position.set(_n,1.325,ti),e.add(es),t===2){const yt=new dt(new Cn(2.15,2.65),new Rn({color:9345180}));yt.rotation.y=-Math.PI*.5,yt.position.set(_n+.06,1.325,ti),e.add(yt)}const Xs=new dt(X,B);Xs.position.set(_n-.03,2.76,ti),e.add(Xs);const Ui=new Rn({color:9383210}),qs=new dt(new te(.08,.14,.45),Ui);qs.position.set(_n-.08,2.98,ti),e.add(qs);const Fi={type:"elevator",label:t===1?"Лифт закрыт":"Шлюз заблокирован",mesh:es,open:!1,openProgress:0,baseY:1.325,hitPos:new U(_n-.2,1.4,ti),radius:1.45};nt.push(Fi);let ns=null;const Ys=[],$s=(yt,Tt,ut,et=!1,Bt=0,_=0,D=0)=>{const z=yt*it+_,N=Tt*it+D;let O=.82,rt=z,ct=N;if(et)O=.834,rt=z+.22,ct=N-.12;else{const gt=Oo(z,N,ht,Bt,.74,.66,.48);e.add(gt.group),ot.push({minX:z-.33,maxX:z+.33,minZ:N-.24,maxZ:N+.24}),O=gt.topY+.006}const pt=Bv(rt,ct,O,Bt+.15);e.add(pt),nt.push({type:"note",noteId:ut,label:"Прочитать журнал",group:pt,hitPos:new U(rt,O+.04,ct),radius:.9,collected:!1})},is=(yt,Tt,ut,et=0,Bt=0,_=0)=>{const D=yt*it+Bt,z=Tt*it+_,N=Oo(D,z,ht,et,.72,.68,.48);e.add(N.group),W(D,z,1.02,.78),Ut.push({kind:"table",mesh:N.group,w:.68,h:.72,d:.48,material:"metal"}),ot.push({minX:D-.34,maxX:D+.34,minZ:z-.24,maxZ:z+.24});const O=Fv(ht);O.group.rotation.order="YXZ",O.group.rotation.z=Math.PI*.5,O.group.rotation.y=.42,O.group.position.set(D-.04,N.topY+.045,z+.02),e.add(O.group);const rt=new vr(new ua({map:E,color:O.haloColor,transparent:!0,opacity:.42,depthWrite:!1,blending:Wi}));rt.position.set(D-.04,N.topY+.14,z+.02),rt.scale.set(.62,.42,1),e.add(rt);const ct=new dt(new fe(.032,.032,.022,12),h);ct.position.set(D+.16,N.topY+.011,z-.08),e.add(ct),nt.push({type:"battery",id:ut,label:"Батарейка для фонаря",group:O.group,halo:rt,hitPos:new U(D,N.topY+.08,z),radius:.85,collected:!1})};if(t===1){const yt=11*it,Tt=9*it+it*.47,ut=new Qe;ut.position.set(yt,1.42,Tt);const et=new dt(Kt(.95,1.05,.18,1.1),c);ut.add(et);const Bt=[];for(let z=0;z<3;z++){const N=new we({color:1710359,emissive:9383210,emissiveIntensity:.9,roughness:.4}),O=new dt(new te(.14,.34,.08),N);O.position.set((z-1)*.26,.04,-.09),ut.add(O),Bt.push(N)}const _={color:new Wt(9383210),intensity:1.4,distance:4.5,pos:new U(yt,1.57,Tt-.55)};e.add(ut),ns={type:"panel",label:"Щиток",mesh:et,installed:0,slotMeshes:Bt,panelLight:_,hitPos:new U(yt,1.42,Tt-.18),radius:1.1},nt.push(ns);const D=(z,N,O,rt=0,ct=0,pt=0)=>{const gt=z*it+ct,mt=N*it+pt,Ht=Oo(gt,mt,ht,rt,.82,.84,.56);e.add(Ht.group),W(gt,mt,1.24,.92),Ut.push({kind:"table",mesh:Ht.group,w:.84,h:.82,d:.56,material:"metal"}),ot.push({minX:gt-.42,maxX:gt+.42,minZ:mt-.28,maxZ:mt+.28});const $t=new dt(new te(.46,.012,.28),F);$t.position.set(gt,Ht.topY+.006,mt),$t.rotation.y=rt,e.add($t);const Ft=Nv(ht);Ft.group.position.set(gt,Ht.topY+.068,mt),Ft.group.rotation.y=rt+.08,e.add(Ft.group);const qt=new vr(new ua({map:E,color:Ft.haloColor,transparent:!0,opacity:.48,depthWrite:!1,blending:Wi}));qt.position.set(gt,Ht.topY+.18,mt),qt.scale.set(.75,.48,1),e.add(qt),nt.push({type:"fuse",id:O,label:"Предохранитель для щитка",group:Ft.group,halo:qt,hitPos:new U(gt,Ht.topY+.09,mt),radius:.9,collected:!1})};D(11,1,"f1",0,0,-1.18),D(1,9,"f2",Math.PI,0,1.18),D(6,5,"f3",0,0,-1.18),is(6,1,"b1",0,0,-1.18),is(1,5,"b2",Math.PI*.5,-1.18,0),$s(11,1,"n1",!0,0,0,-1.18),$s(1,9,"n2",!0,Math.PI,0,1.18)}else{const yt=[[11,1,"v1",Math.PI],[1,9,"v2",0]];for(const[Tt,ut,et,Bt]of yt){const _=Tt*it,D=ut*it,z=Ov(_,D,ht);z.group.rotation.y=Bt,e.add(z.group),ot.push({minX:_-.28,maxX:_+.28,minZ:D-.28,maxZ:D+.28});const N={type:"valve",id:et,label:"Сбросить давление",wheel:z.wheel,light:z.light,valveRed:z.valveRed,turned:!1,turnProgress:0,hitPos:new U(_,1.32,D),radius:1.15};Ys.push(N),nt.push(N)}is(6,4,"b3",0,0,-1.05),is(6,9,"b4",Math.PI,0,1.18),$s(9,9,"n3",!1,Math.PI,0,1.18)}return{stage:t,levelGroup:e,colliders:ot,wallBoxes:It,physicsSpecs:Ut,puddles:Y,lamps:lt,sensors:zt,interactables:nt,patrolTiles:kt,elevatorTarget:Fi,elevIndicatorMat:Ui,elevatorLamp:lt[lt.length-1],panelTarget:ns,valves:Ys,spawnPlayer:{x:1*it,z:1*it,yaw:-Math.PI*.5},spawnEntity:t===1?{x:10*it,z:5*it}:{x:10*it,z:3*it}}}function Gh(i,t=4,e=!1){const n=Math.floor(i.sampleRate*t),s=i.createBuffer(1,n,i.sampleRate),a=s.getChannelData(0);let r=0,o=0,l=0,c=0,h=0,u=0,d=0;for(let f=0;f<n;f++){const g=Math.random()*2-1;e?(r=.99886*r+g*.0555179,o=.99332*o+g*.0750759,l=.969*l+g*.153852,c=.8665*c+g*.3104856,h=.55*h+g*.5329522,u=-.7616*u-g*.016898,a[f]=(r+o+l+c+h+u+d+g*.5362)*.11,d=g*.115926):a[f]=g}return s}function zv(i,t=3.2,e=2.6){const n=i.sampleRate,s=Math.floor(n*t),a=i.createBuffer(2,s,n),r=[[.011,.55],[.019,.42],[.027,.36],[.038,.3],[.049,.24],[.067,.19]];for(let o=0;o<2;o++){const l=a.getChannelData(o);let c=0;for(let u=0;u<s;u++){const d=u/s,f=(Math.random()*2-1)*Math.pow(1-d,e),g=.28+.6*d;c=c*g+f*(1-g),l[u]=c*.66}const h=o===0?0:.0024;for(const[u,d]of r){const f=Math.floor((u+h)*n);if(f+3<s){const g=(f+o)%2===0?1:-1;l[f]+=g*d*.75,l[f+1]+=g*d*.38,l[f+2]-=g*d*.18}}}return a}class Vv{constructor(){this.ctx=null,this.master=null,this.dryBus=null,this.reverbSend=null,this.noiseBuf=null,this.pinkBuf=null,this.volume=.85,this.muted=!1,this.initialized=!1,this.lampNodes=[],this.entityPanner=null,this.entityOccFilter=null,this.entityOccGain=null,this.entityOccRevSend=null,this.entityBreathGain=null,this.entityBreathFilter=null,this.entityStepTimer=0,this.occTimer=0,this.precomputed=null,this.prewarmPromise=null,this.lastListenerPos={x:0,y:1.6,z:0},this.droneGain=null,this.tensionFilter=null,this.heartTimer=0,this.breathTimer=0,this.ambientEventTimer=2.5,this.powerHumOsc=null,this.powerHumGain=null,this.stepIndex=0,this.lastStepPitch=1,this.lastEntityStepPitch=1,this.brownBuf=null,this.forwardTmp={x:0,y:0,z:-1},this.upTmp={x:0,y:1,z:0}}prewarm(){return this.prewarmPromise?this.prewarmPromise:(this.prewarmPromise=new Promise(t=>{try{const e=new Worker(new URL(""+new URL("audioWorker-BuvdOZqo.js",import.meta.url).href,import.meta.url),{type:"module"});e.onmessage=n=>{this.precomputed=n.data,e.terminate(),t()},e.onerror=()=>{e.terminate(),t()},e.postMessage({sampleRate:48e3})}catch{t()}}),this.prewarmPromise)}_wrapBuffer(t,e){const n=this.ctx.createBuffer(1,t.length,e);return n.copyToChannel(t,0),n}init(){if(this.initialized){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.precomputed;e&&e.sampleRate===this.ctx.sampleRate?(this.noiseBuf=this._wrapBuffer(e.white,e.sampleRate),this.pinkBuf=this._wrapBuffer(e.pink,e.sampleRate),this.brownBuf=this._wrapBuffer(e.brown,e.sampleRate)):e?(this.noiseBuf=this._wrapBuffer(e.white,e.sampleRate),this.pinkBuf=this._wrapBuffer(e.pink,e.sampleRate),this.brownBuf=this._wrapBuffer(e.brown,e.sampleRate)):(this.noiseBuf=Gh(this.ctx,4,!1),this.pinkBuf=Gh(this.ctx,5,!0),this.brownBuf=(()=>{const r=Math.floor(this.ctx.sampleRate*4),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),l=o.getChannelData(0);let c=0;for(let h=0;h<r;h++){const u=Math.random()*2-1;c=(c+.045*u)/1.045,l[h]=c*3.4}return o})());const n=this.ctx.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=18,n.ratio.value=6,n.attack.value=.008,n.release.value=.16,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(n),n.connect(this.ctx.destination),this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=1,this.dryBus.connect(this.master);const s=this.ctx.createConvolver();if(e&&e.irL&&e.irR){const r=this.ctx.createBuffer(2,e.irL.length,e.sampleRate);r.copyToChannel(e.irL,0),r.copyToChannel(e.irR,1),s.buffer=r}else s.buffer=zv(this.ctx,3.1,2.5);this.precomputed=null;const a=this.ctx.createGain();a.gain.value=.42,this.reverbSend=this.ctx.createGain(),this.reverbSend.gain.value=1,this.reverbSend.connect(s),s.connect(a),a.connect(this.master),this._startAmbientBeds(),this._setupEntityLoop(),this.initialized=!0}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.04)}setPaused(t){if(!this.ctx||!this.master)return;const e=t?this.volume*.22:this.volume;this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.08)}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}_startAmbientBeds(){const t=this.ctx.currentTime;this.droneGain=this.ctx.createGain(),this.droneGain.gain.value=.13,this.tensionFilter=this.ctx.createBiquadFilter(),this.tensionFilter.type="lowpass",this.tensionFilter.frequency.value=110,this.tensionFilter.Q.value=2.2;const e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=38;const n=this.ctx.createOscillator();n.type="triangle",n.frequency.value=57.1;const s=this.ctx.createOscillator();s.type="sine",s.frequency.value=29;const a=this.ctx.createGain();a.gain.value=.35;const r=this.ctx.createGain();r.gain.value=.22;const o=this.ctx.createGain();o.gain.value=.55,e.connect(a),a.connect(this.tensionFilter),n.connect(r),r.connect(this.tensionFilter),s.connect(o),o.connect(this.tensionFilter),this.tensionFilter.connect(this.droneGain),this.droneGain.connect(this.dryBus);const l=this.ctx.createBufferSource();l.buffer=this.pinkBuf,l.loop=!0;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=195,c.Q.value=2.4;const h=this.ctx.createOscillator();h.frequency.value=.085;const u=this.ctx.createGain();u.gain.value=78,h.connect(u),u.connect(c.frequency);const d=this.ctx.createGain();d.gain.value=.095,l.connect(c),c.connect(d),d.connect(this.dryBus),d.connect(this.reverbSend),this.powerHumOsc=this.ctx.createOscillator(),this.powerHumOsc.type="sawtooth",this.powerHumOsc.frequency.value=50;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=180,this.powerHumGain=this.ctx.createGain(),this.powerHumGain.gain.value=0,this.powerHumOsc.connect(f),f.connect(this.powerHumGain),this.powerHumGain.connect(this.dryBus),e.start(t),n.start(t),s.start(t),l.start(t),h.start(t),this.powerHumOsc.start(t)}_makePanner(t,e,n,s=1.6,a=24,r=1.6){const o=this.ctx.createPanner();return o.panningModel="HRTF",o.distanceModel="inverse",o.refDistance=s,o.maxDistance=a,o.rolloffFactor=r,o.positionX.value=t,o.positionY.value=e,o.positionZ.value=n,o}_connectOccludedPanner(t,e=3.2,n=26,s=.9,a=.42){const r=this._makePanner(t.x,t.y,t.z,e,n,s);r.panningModel="equalpower";const o=this.lastListenerPos,l=Bo(o.x,o.z,t.x,t.z),c=Math.hypot(t.x-o.x,t.z-o.z),h=[16e3,920,460,260][l],u=18e3/(1+Math.max(0,c-5)*.09),d=this.ctx.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.min(h,u),d.Q.value=.72;const f=this.ctx.createGain();f.gain.value=[1,.76,.54,.34][l];const g=this.ctx.createGain();return g.gain.value=a+l*.12,r.connect(d),d.connect(f),f.connect(this.dryBus),d.connect(g),g.connect(this.reverbSend),r}registerFlickerLamps(t){if(this.initialized){for(const e of this.lampNodes)try{e.osc.stop(),e.panner.disconnect()}catch{}this.lampNodes=[];for(const e of t){if(!e.flicker)continue;const n=this._makePanner(e.pos.x,e.pos.y,e.pos.z,1,14,1.9),s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.value=98+Math.random()*6;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=260,a.Q.value=3.2;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=1800;const o=this.ctx.createGain();o.gain.value=0,s.connect(a),a.connect(o),o.connect(n),n.connect(r),r.connect(this.dryBus),r.connect(this.reverbSend),s.start(),this.lampNodes.push({lamp:e,osc:s,gain:o,panner:n,occFilter:r})}}}_setupEntityLoop(){this.entityPanner=this._makePanner(0,1.5,-20,3,32,1.05),this.entityPanner.panningModel="equalpower",this.entityOccFilter=this.ctx.createBiquadFilter(),this.entityOccFilter.type="lowpass",this.entityOccFilter.frequency.value=12e3,this.entityOccFilter.Q.value=.72,this.entityOccGain=this.ctx.createGain(),this.entityOccGain.gain.value=1,this.entityOccRevSend=this.ctx.createGain(),this.entityOccRevSend.gain.value=.65,this.entityPanner.connect(this.entityOccFilter),this.entityOccFilter.connect(this.entityOccGain),this.entityOccGain.connect(this.dryBus),this.entityOccFilter.connect(this.entityOccRevSend),this.entityOccRevSend.connect(this.reverbSend);const t=this.ctx.createBufferSource();t.buffer=this.pinkBuf,t.loop=!0,this.entityBreathFilter=this.ctx.createBiquadFilter(),this.entityBreathFilter.type="bandpass",this.entityBreathFilter.frequency.value=320,this.entityBreathFilter.Q.value=5.5;const e=this.ctx.createOscillator();e.frequency.value=.55;const n=this.ctx.createGain();n.gain.value=140,e.connect(n),n.connect(this.entityBreathFilter.frequency),this.entityBreathGain=this.ctx.createGain(),this.entityBreathGain.gain.value=.08,t.connect(this.entityBreathFilter),this.entityBreathFilter.connect(this.entityBreathGain),this.entityBreathGain.connect(this.entityPanner),t.start(),e.start()}updateListener(t){if(!this.initialized||!this.ctx)return;const e=this.ctx.listener,n=t.position;this.lastListenerPos.x=n.x,this.lastListenerPos.y=n.y,this.lastListenerPos.z=n.z,t.updateMatrixWorld();const s=t.matrixWorld.elements,a=-s[8],r=-s[9],o=-s[10],l=s[4],c=s[5],h=s[6];if(e.positionX){const u=this.ctx.currentTime;e.positionX.setTargetAtTime(n.x,u,.01),e.positionY.setTargetAtTime(n.y,u,.01),e.positionZ.setTargetAtTime(n.z,u,.01),e.forwardX.setTargetAtTime(a,u,.01),e.forwardY.setTargetAtTime(r,u,.01),e.forwardZ.setTargetAtTime(o,u,.01),e.upX.setTargetAtTime(l,u,.01),e.upY.setTargetAtTime(c,u,.01),e.upZ.setTargetAtTime(h,u,.01)}else e.setPosition&&(e.setPosition(n.x,n.y,n.z),e.setOrientation(a,r,o,l,c,h))}update(t,e){if(!this.initialized||!this.ctx||e.paused||e.ended)return;const n=this.ctx.currentTime;this.occTimer-=t;const s=this.occTimer<=0;if(s&&(this.occTimer=.1),this.entityPanner&&e.entityPos){this.entityPanner.positionX.setTargetAtTime(e.entityPos.x,n,.03),this.entityPanner.positionY.setTargetAtTime(1.55,n,.03),this.entityPanner.positionZ.setTargetAtTime(e.entityPos.z,n,.03);const o=e.entityMode==="chase";if(this.entityBreathGain.gain.setTargetAtTime(o?.52:.24,n,.12),this.entityBreathFilter.frequency.setTargetAtTime(o?680:380,n,.15),s&&this.entityOccFilter&&e.playerPos){const l=Bo(e.playerPos.x,e.playerPos.z,e.entityPos.x,e.entityPos.z),c=[16e3,1050,560,340][l],h=18e3/(1+Math.max(0,e.entityDist-4)*.09);this.entityOccFilter.frequency.setTargetAtTime(Math.min(c,h),n,.075),this.entityOccGain.gain.setTargetAtTime([1,.78,.56,.36][l],n,.08),this.entityOccRevSend.gain.setTargetAtTime(.55+l*.12,n,.09)}e.entityStepped&&this.playEntityStep(o?.92:.62)}const a=Math.max(0,Math.min(1,1-(e.entityDist-2.2)/16));this.droneGain&&this.tensionFilter&&(this.droneGain.gain.setTargetAtTime(.11+a*.24,n,.15),this.tensionFilter.frequency.setTargetAtTime(95+a*240,n,.18));for(const o of this.lampNodes){const l=o.lamp.isOn?.018:0;if(o.gain.gain.setTargetAtTime(l,n,.015),s&&o.occFilter&&e.playerPos){const c=Bo(e.playerPos.x,e.playerPos.z,o.lamp.pos.x,o.lamp.pos.z);o.occFilter.frequency.setTargetAtTime([2800,620,280,160][c],n,.12)}}let r=0;if(a>.16||e.stamina<.35){const o=Math.max(a,(.35-e.stamina)*1.6),l=64+o*96;this.heartTimer-=t,this.heartTimer<=0&&(this.heartTimer=60/l,this.playHeartbeat(Math.min(1,o)),r=Math.min(1,o))}if(e.stamina<.72||a>.45){const o=Math.max((.72-e.stamina)/.72,(a-.35)*1.1);this.breathTimer-=t,this.breathTimer<=0&&(this.breathTimer=1.65-o*.78,this.playPlayerBreath(Math.max(.1,Math.min(.85,o))))}return this.ambientEventTimer-=t,this.ambientEventTimer<=0&&(this.ambientEventTimer=2.6+Math.random()*5.2,this._triggerAmbientEvent(e.playerPos)),r}playFootstep(t,e,n){if(!this.initialized||!this.brownBuf)return;const s=this.ctx.currentTime,a=this.stepIndex++%2===0;let r=.84+Math.random()*.34;Math.abs(r-this.lastStepPitch)<.08&&(r=r>1?r-.14:r+.14),this.lastStepPitch=r;const o=a?.96:1.05,c=(n?.15:e?.42:.27)*(.86+Math.random()*.28),h=this.ctx.createStereoPanner();h.pan.value=(a?-.13:.13)+(Math.random()-.5)*.05,h.connect(this.dryBus);const u=this.ctx.createGain();u.gain.value=t?.42:e?.36:.26,h.connect(u),u.connect(this.reverbSend);const d=e?.095:n?.065:.082,f=this.ctx.createBufferSource();f.buffer=this.brownBuf;const g=Math.random()*3.1,M=this.ctx.createBiquadFilter();M.type="bandpass",M.frequency.value=(e?118:96)*r*o,M.Q.value=1.6+Math.random()*.9;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.value=(t?290:255)*r*(.9+Math.random()*.25),p.Q.value=1.4+Math.random()*.8;const m=this.ctx.createGain();m.gain.setValueAtTime(.001,s),m.gain.linearRampToValueAtTime(c*1.15,s+.004+Math.random()*.004),m.gain.exponentialRampToValueAtTime(.001,s+d),f.connect(M),f.connect(p),M.connect(m),p.connect(m),m.connect(h),f.start(s,g,d+.02);const v=(e?.036:n?.092:.062)*(.85+Math.random()*.35),T=(e?.075:.115)*(.85+Math.random()*.3),y=this.ctx.createBufferSource();y.buffer=this.pinkBuf;const A=this.ctx.createBiquadFilter();A.type="bandpass";const S=(t?520:380)*r;A.frequency.setValueAtTime(S,s+v),A.frequency.exponentialRampToValueAtTime(S*(1.85+Math.random()*.55),s+v+T),A.Q.value=t?.9:1.5+Math.random()*.7;const E=this.ctx.createGain();E.gain.setValueAtTime(.001,s+v),E.gain.linearRampToValueAtTime(c*(t?.52:.34),s+v+.014),E.gain.exponentialRampToValueAtTime(.001,s+v+T),y.connect(A),A.connect(E),E.connect(h),y.start(s+v,Math.random()*3.8,T+.03);const x=t?1:e?3+Math.floor(Math.random()*2):2+Math.floor(Math.random()*2);for(let w=0;w<x;w++){const R=s+.008+Math.random()*(v+.075),L=.007+Math.random()*.013,I=this.ctx.createBufferSource();I.buffer=this.pinkBuf;const G=this.ctx.createBiquadFilter();G.type="bandpass",G.frequency.value=950+Math.random()*1950,G.Q.value=3.6+Math.random()*2.4;const W=this.ctx.createGain(),F=c*(.045+Math.random()*.11);W.gain.setValueAtTime(.001,R),W.gain.linearRampToValueAtTime(F,R+.002),W.gain.exponentialRampToValueAtTime(.001,R+L),I.connect(G),G.connect(W),W.connect(h),I.start(R,Math.random()*3.5,L+.01)}if(t){const w=this.ctx.createBufferSource();w.buffer=this.pinkBuf;const R=this.ctx.createBiquadFilter();R.type="bandpass",R.frequency.setValueAtTime(680+Math.random()*180,s+.008),R.frequency.exponentialRampToValueAtTime(1950+Math.random()*480,s+.045),R.frequency.exponentialRampToValueAtTime(880+Math.random()*240,s+.19),R.Q.value=1.15;const L=this.ctx.createGain();L.gain.setValueAtTime(.001,s+.008),L.gain.linearRampToValueAtTime(c*.72,s+.028),L.gain.exponentialRampToValueAtTime(.001,s+.21+Math.random()*.04),w.connect(R),R.connect(L),L.connect(h),w.start(s+.008,Math.random()*3,.26);const I=.042+Math.random()*.025,G=this.ctx.createBufferSource();G.buffer=this.pinkBuf;const W=this.ctx.createBiquadFilter();W.type="bandpass",W.frequency.setValueAtTime(1650+Math.random()*520,s+I),W.frequency.exponentialRampToValueAtTime(760+Math.random()*220,s+I+.16),W.Q.value=1.5;const F=this.ctx.createGain();F.gain.setValueAtTime(.001,s+I),F.gain.linearRampToValueAtTime(c*.36,s+I+.022),F.gain.exponentialRampToValueAtTime(.001,s+I+.18+Math.random()*.05),G.connect(W),W.connect(F),F.connect(h),G.start(s+I,Math.random()*3.2,.24);const B=this.ctx.createBufferSource();B.buffer=this.noiseBuf;const k=this.ctx.createBiquadFilter();k.type="highpass",k.frequency.value=2400+Math.random()*900;const q=this.ctx.createGain();q.gain.setValueAtTime(.001,s+.015),q.gain.linearRampToValueAtTime(c*.16,s+.022),q.gain.exponentialRampToValueAtTime(.001,s+.095),B.connect(k),k.connect(q),q.connect(h),B.start(s+.015,Math.random()*3,.11)}if(!n||Math.random()<.6){const w=s+.02+Math.random()*.055,R=.08+Math.random()*.07,L=this.ctx.createBufferSource();L.buffer=this.pinkBuf;const I=this.ctx.createBiquadFilter();I.type="bandpass",I.frequency.value=1400+Math.random()*1100,I.Q.value=1.6;const G=this.ctx.createGain();G.gain.setValueAtTime(.001,w),G.gain.linearRampToValueAtTime(c*(.07+Math.random()*.07),w+.024),G.gain.exponentialRampToValueAtTime(.001,w+R),L.connect(I),I.connect(G),G.connect(h),L.start(w,Math.random()*3.8,R+.02)}}playEntityStep(t=.6){if(!this.initialized||!this.entityPanner||!this.brownBuf)return;const e=this.ctx.currentTime;let n=.8+Math.random()*.4;Math.abs(n-this.lastEntityStepPitch)<.1&&(n=n>1?n-.15:n+.15),this.lastEntityStepPitch=n;const s=this.ctx.createBufferSource();s.buffer=this.brownBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=110*n,a.Q.value=1.1;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=310*n,r.Q.value=1.3;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,e),o.gain.linearRampToValueAtTime(1.15*t,e+.008),o.gain.exponentialRampToValueAtTime(.001,e+.24),s.connect(a),s.connect(r),a.connect(o),r.connect(o),o.connect(this.entityPanner),s.start(e,Math.random()*2.8,.26);const l=.045+Math.random()*.06,c=.16+Math.random()*.18,h=this.ctx.createBufferSource();h.buffer=this.pinkBuf;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(640+Math.random()*340,e+l),u.frequency.exponentialRampToValueAtTime(310+Math.random()*140,e+l+c),u.Q.value=2.6+Math.random()*1.4;const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e+l),d.gain.linearRampToValueAtTime(.42*t,e+l+.045),d.gain.exponentialRampToValueAtTime(.001,e+l+c),h.connect(u),u.connect(d),d.connect(this.entityPanner),h.start(e+l,Math.random()*2.8,c+.03);for(let f=0;f<2;f++){const g=e+.015+Math.random()*.12,M=this.ctx.createBufferSource();M.buffer=this.pinkBuf;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.value=920+Math.random()*1200,p.Q.value=2.8;const m=this.ctx.createGain();m.gain.setValueAtTime(.001,g),m.gain.linearRampToValueAtTime(.18*t,g+.004),m.gain.exponentialRampToValueAtTime(.001,g+.025+Math.random()*.02),M.connect(p),p.connect(m),m.connect(this.entityPanner),M.start(g,Math.random()*3,.05)}}playFlashlightClick(t){if(!this.initialized)return;const e=this.ctx.currentTime;(t?[2400,1450]:[1850,980]).forEach((s,a)=>{const r=e+a*.022,o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=s,l.Q.value=4;const c=this.ctx.createGain();c.gain.setValueAtTime(.26,r),c.gain.exponentialRampToValueAtTime(.001,r+.022),o.connect(l),l.connect(c),c.connect(this.dryBus),o.start(r,Math.random(),.03)})}playPickup(t="fuse"){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type=t==="fuse"?"triangle":"sine",n.frequency.setValueAtTime(t==="fuse"?680:420,e),n.frequency.exponentialRampToValueAtTime(t==="fuse"?320:190,e+.13);const s=this.ctx.createGain();s.gain.setValueAtTime(.28,e),s.gain.exponentialRampToValueAtTime(.001,e+.16),n.connect(s),s.connect(this.dryBus),s.connect(this.reverbSend),n.start(e),n.stop(e+.18);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=t==="fuse"?2100:1300,r.Q.value=6;const o=this.ctx.createGain();o.gain.setValueAtTime(.24,e+.03),o.gain.exponentialRampToValueAtTime(.001,e+.08),a.connect(r),r.connect(o),o.connect(this.dryBus),a.start(e+.03,Math.random(),.06)}playInstallFuse(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(42,e+.18);const s=this.ctx.createGain();s.gain.setValueAtTime(.45,e),s.gain.exponentialRampToValueAtTime(.001,e+.24),n.connect(s),s.connect(this.dryBus),s.connect(this.reverbSend),n.start(e),n.stop(e+.26);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2800,r.Q.value=3;const o=this.ctx.createGain();o.gain.setValueAtTime(.26,e+.05),o.gain.exponentialRampToValueAtTime(.001,e+.38),a.connect(r),r.connect(o),o.connect(this.reverbSend),a.start(e+.05,Math.random(),.36),this.powerHumGain&&this.powerHumOsc&&(this.powerHumOsc.frequency.setTargetAtTime(50+t*12,e,.25),this.powerHumGain.gain.setTargetAtTime(t*.045,e,.3))}playElevatorOpen(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(340,t),n.frequency.linearRampToValueAtTime(620,t+1.1),n.frequency.linearRampToValueAtTime(220,t+2.2),n.Q.value=4;const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.42,t+.2),s.gain.linearRampToValueAtTime(.32,t+1.7),s.gain.exponentialRampToValueAtTime(.001,t+2.4),e.connect(n),n.connect(s),s.connect(this.dryBus),s.connect(this.reverbSend),e.start(t,0,2.5);const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(493.8,t+.05);const r=this.ctx.createGain();r.gain.setValueAtTime(.18,t+.05),r.gain.exponentialRampToValueAtTime(.001,t+1.6),a.connect(r),r.connect(this.reverbSend),a.start(t+.05),a.stop(t+1.7)}playHeartbeat(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=[{offset:0,freq:56,amp:.36*t},{offset:.19,freq:48,amp:.24*t}];for(const s of n){const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(s.freq,e+s.offset),a.frequency.exponentialRampToValueAtTime(24,e+s.offset+.12);const r=this.ctx.createGain();r.gain.setValueAtTime(.001,e+s.offset),r.gain.linearRampToValueAtTime(s.amp,e+s.offset+.015),r.gain.exponentialRampToValueAtTime(.001,e+s.offset+.16),a.connect(r),r.connect(this.dryBus),a.start(e+s.offset),a.stop(e+s.offset+.18)}}playPlayerBreath(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(420,e),s.frequency.linearRampToValueAtTime(640,e+.28),s.frequency.linearRampToValueAtTime(320,e+.72),s.Q.value=1.9;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.11*t,e+.22),a.gain.exponentialRampToValueAtTime(.001,e+.74),n.connect(s),s.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2,.78)}playSpotStinger(){if(!this.initialized)return;const t=this.ctx.currentTime;[103.8,110,293.6,311.1].forEach((n,s)=>{const a=this.ctx.createOscillator();a.type=s%2===0?"sawtooth":"triangle",a.frequency.setValueAtTime(n,t),a.frequency.exponentialRampToValueAtTime(n*.94,t+1.4);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(n*3.2,t),r.frequency.exponentialRampToValueAtTime(n*1.4,t+1.4),r.Q.value=2.6;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.16,t+.03),o.gain.exponentialRampToValueAtTime(.001,t+1.8),a.connect(r),r.connect(o),o.connect(this.dryBus),o.connect(this.reverbSend),a.start(t),a.stop(t+1.85)})}playCaughtScare(){if(!this.initialized||!this.brownBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.setValueAtTime(18e3,t),e.frequency.setValueAtTime(15e3,t+1.25),e.frequency.exponentialRampToValueAtTime(280,t+2.45),e.Q.value=.7;const n=this.ctx.createGain();n.gain.setValueAtTime(1.25,t),n.gain.setValueAtTime(1.05,t+1.35),n.gain.exponentialRampToValueAtTime(.001,t+2.65),e.connect(n),n.connect(this.dryBus);const s=this.ctx.createBufferSource();s.buffer=this.brownBuf;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=320;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(1.35,t+.008),r.gain.exponentialRampToValueAtTime(.001,t+.42),s.connect(a),a.connect(r),r.connect(e),r.connect(this.reverbSend),s.start(t,.2,.45);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=2100,l.Q.value=1.4;const c=this.ctx.createGain();c.gain.setValueAtTime(.82,t),c.gain.exponentialRampToValueAtTime(.001,t+.14),o.connect(l),l.connect(c),c.connect(e),o.start(t,.1,.16);for(let S=0;S<5;S++){const E=t+.04+S*.052+Math.random()*.02,x=this.ctx.createBufferSource();x.buffer=this.noiseBuf;const w=this.ctx.createBiquadFilter();w.type="bandpass",w.frequency.value=1950+Math.random()*2400,w.Q.value=4;const R=this.ctx.createGain();R.gain.setValueAtTime(.001,E),R.gain.linearRampToValueAtTime(.45-S*.05,E+.003),R.gain.exponentialRampToValueAtTime(.001,E+.04+Math.random()*.025),x.connect(w),w.connect(R),R.connect(e),x.start(E,Math.random()*2.5,.08)}const h=this.ctx.createWaveShaper(),u=new Float32Array(512);for(let S=0;S<512;S++){const E=S*2/512-1;u[S]=Math.tanh(E*2.4)}h.curve=u;const d=this.ctx.createBufferSource();d.buffer=this.pinkBuf;const f=this.ctx.createGain();f.gain.value=1.15,f.connect(h),h.connect(e),h.connect(this.reverbSend);const g=[{f0:540,f1:185,q:3.1,amp:.78},{f0:1240,f1:390,q:3.8,amp:.68},{f0:2550,f1:920,q:4.5,amp:.45}];for(const S of g){const E=this.ctx.createBiquadFilter();E.type="bandpass",E.frequency.setValueAtTime(S.f0,t+.015),E.frequency.exponentialRampToValueAtTime(S.f1,t+1.45),E.Q.value=S.q;const x=this.ctx.createGain();x.gain.setValueAtTime(.001,t+.015),x.gain.linearRampToValueAtTime(S.amp,t+.06),x.gain.exponentialRampToValueAtTime(.001,t+1.6),d.connect(E),E.connect(x),x.connect(f)}d.start(t+.015,Math.random()*1.5,1.65);const M=[{f0:73.4,f1:65.4,type:"sawtooth",amp:.22,lp:460},{f0:103.8,f1:98,type:"triangle",amp:.34,lp:900},{f0:466.2,f1:440,type:"sawtooth",amp:.14,lp:1800},{f0:493.9,f1:466.2,type:"sawtooth",amp:.14,lp:1950}];for(const S of M){const E=this.ctx.createOscillator();E.type=S.type,E.frequency.setValueAtTime(S.f0,t),E.frequency.exponentialRampToValueAtTime(S.f1,t+1.8);const x=this.ctx.createBiquadFilter();x.type="lowpass",x.frequency.value=S.lp;const w=this.ctx.createGain();w.gain.setValueAtTime(.001,t),w.gain.linearRampToValueAtTime(S.amp,t+.025),w.gain.exponentialRampToValueAtTime(.001,t+2.05),E.connect(x),x.connect(w),w.connect(e),w.connect(this.reverbSend),E.start(t),E.stop(t+2.1)}const p=t+.72,m=this.ctx.createBufferSource();m.buffer=this.brownBuf;const v=this.ctx.createBiquadFilter();v.type="lowpass",v.frequency.value=210;const T=this.ctx.createGain();T.gain.setValueAtTime(.001,p),T.gain.linearRampToValueAtTime(1.15,p+.012),T.gain.exponentialRampToValueAtTime(.001,p+.45),m.connect(v),v.connect(T),T.connect(this.dryBus),T.connect(this.reverbSend),m.start(p,.7,.5),setTimeout(()=>this.playHeartbeat(.9),1180);const y=this.ctx.createOscillator();y.type="sine",y.frequency.value=2850;const A=this.ctx.createGain();A.gain.setValueAtTime(.001,t+1.05),A.gain.linearRampToValueAtTime(.04,t+1.5),A.gain.exponentialRampToValueAtTime(.001,t+4.1),y.connect(A),A.connect(this.dryBus),y.start(t+1.05),y.stop(t+4.15)}playPaper(){if(!this.initialized)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=t+e*.055,s=this.ctx.createBufferSource();s.buffer=this.pinkBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1800+e*700+Math.random()*450,a.Q.value=1.8;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(.18-e*.03,n+.02),r.gain.exponentialRampToValueAtTime(.001,n+.11),s.connect(a),a.connect(r),r.connect(this.dryBus),s.start(n,Math.random()*3,.13)}}playValveTurn(){if(!this.initialized)return;const t=this.ctx.currentTime;for(let a=0;a<2;a++){const r=t+a*.34,o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(165+a*28,r),o.frequency.linearRampToValueAtTime(220+a*32,r+.18),o.frequency.linearRampToValueAtTime(135,r+.28);const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=540,l.Q.value=9;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,r),c.gain.linearRampToValueAtTime(.24,r+.05),c.gain.exponentialRampToValueAtTime(.001,r+.3),o.connect(l),l.connect(c),c.connect(this.dryBus),c.connect(this.reverbSend),o.start(r),o.stop(r+.32)}const e=this.ctx.createBufferSource();e.buffer=this.noiseBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(2600,t+.45),n.frequency.exponentialRampToValueAtTime(980,t+2.6),n.Q.value=1.1;const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t+.45),s.gain.linearRampToValueAtTime(.42,t+.62),s.gain.exponentialRampToValueAtTime(.001,t+2.75),e.connect(n),n.connect(s),s.connect(this.dryBus),s.connect(this.reverbSend),e.start(t+.45,0,2.8)}playElevatorRide(){if(!this.initialized||!this.brownBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.brownBuf;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(120,t),n.frequency.linearRampToValueAtTime(210,t+1.8),n.frequency.linearRampToValueAtTime(95,t+3.2);const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.65,t+.35),s.gain.setValueAtTime(.55,t+2.6),s.gain.exponentialRampToValueAtTime(.001,t+3.35),e.connect(n),n.connect(s),s.connect(this.dryBus),e.start(t,.2,3.4);const a=t+1.55,r=this.ctx.createBufferSource();r.buffer=this.brownBuf;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=115,o.Q.value=1.4;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(1.1,a+.01),l.gain.exponentialRampToValueAtTime(.001,a+.55),r.connect(o),o.connect(l),l.connect(this.dryBus),l.connect(this.reverbSend),r.start(a,1.1,.6);const c=this.ctx.createOscillator();c.type="triangle",c.frequency.setValueAtTime(210,a),c.frequency.exponentialRampToValueAtTime(84,a+.48);const h=this.ctx.createGain();h.gain.setValueAtTime(.28,a),h.gain.exponentialRampToValueAtTime(.001,a+.55),c.connect(h),h.connect(this.reverbSend),c.start(a),c.stop(a+.58)}playWindExit(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(360,t),n.frequency.linearRampToValueAtTime(720,t+1.4),n.frequency.linearRampToValueAtTime(280,t+3.4),n.Q.value=1.6;const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.32,t+.9),s.gain.exponentialRampToValueAtTime(.001,t+3.6),e.connect(n),n.connect(s),s.connect(this.dryBus),e.start(t,0,3.7)}playSensorBeep(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this._connectOccludedPanner(t,2.8,26,1,.48);for(let s=0;s<2;s++){const a=e+s*.145,r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(s===0?1040:880,a);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=2200;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.24,a+.012),l.gain.exponentialRampToValueAtTime(.001,a+.098),r.connect(o),o.connect(l),l.connect(n),r.start(a),r.stop(a+.11)}}playCrouch(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(t?980:1240,e),s.frequency.linearRampToValueAtTime(t?620:1580,e+.24),s.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(t?.14:.16,e+.055),a.gain.exponentialRampToValueAtTime(.001,e+.28),n.connect(s),s.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2.5,.3);const r=this.ctx.createBufferSource();r.buffer=this.pinkBuf;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=t?380+Math.random()*110:510+Math.random()*130,o.Q.value=2.1;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e+.08),l.gain.linearRampToValueAtTime(.075,e+.11),l.gain.exponentialRampToValueAtTime(.001,e+.2),r.connect(o),o.connect(l),l.connect(this.dryBus),r.start(e+.08,Math.random()*3,.14);const c=this.ctx.createBufferSource();c.buffer=this.pinkBuf;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=t?390:510,h.Q.value=2.1;const u=this.ctx.createGain();u.gain.setValueAtTime(.001,e+.03),u.gain.linearRampToValueAtTime(t?.045:.058,e+.11),u.gain.exponentialRampToValueAtTime(.001,e+.29),c.connect(h),h.connect(u),u.connect(this.dryBus),c.start(e+.03,Math.random()*2.5,.28)}playThrow(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.brownBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(220,t),n.frequency.exponentialRampToValueAtTime(640,t+.08),n.frequency.exponentialRampToValueAtTime(190,t+.18),n.Q.value=1.05;const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.55,t+.045),s.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n),n.connect(s),s.connect(this.dryBus),e.start(t,Math.random()*2,.22)}playPhysicsImpact(t,e,n){if(!this.initialized||!this.brownBuf)return;const s=Math.max(0,Math.min(1,(e-.25)/5));if(s<.02)return;const a=this.ctx.currentTime,r=this._connectOccludedPanner(n,3.8,28,.85,.44),o=(.42+s*.92)*(.9+Math.random()*.2);if(t==="metal")[175+Math.random()*45,298+Math.random()*65,512+Math.random()*90].forEach((c,h)=>{const u=this.ctx.createOscillator();u.type=h===0?"triangle":"sine",u.frequency.setValueAtTime(c*(1+s*.08),a),u.frequency.exponentialRampToValueAtTime(c*.92,a+.28+s*.25);const d=this.ctx.createGain();d.gain.setValueAtTime(o*(.38/(h+1)),a),d.gain.exponentialRampToValueAtTime(.001,a+.26+s*.28),u.connect(d),d.connect(r),u.start(a),u.stop(a+.6)});else if(t==="wood"){const l=this.ctx.createBufferSource();l.buffer=this.brownBuf;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=145+s*95+Math.random()*40,c.Q.value=2.4;const h=this.ctx.createGain();h.gain.setValueAtTime(.001,a),h.gain.linearRampToValueAtTime(o*1.1,a+.005),h.gain.exponentialRampToValueAtTime(.001,a+.14+s*.12),l.connect(c),c.connect(h),h.connect(r),l.start(a,Math.random()*2.5,.3);const u=this.ctx.createBufferSource();u.buffer=this.noiseBuf;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.value=780+Math.random()*420,d.Q.value=3.2;const f=this.ctx.createGain();f.gain.setValueAtTime(o*.42,a),f.gain.exponentialRampToValueAtTime(.001,a+.055),u.connect(d),d.connect(f),f.connect(r),u.start(a,Math.random()*3,.08)}else{const l=(c,h,u)=>{const d=this.ctx.createBufferSource();d.buffer=this.brownBuf;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=(380+s*240)*u;const g=this.ctx.createGain();g.gain.setValueAtTime(.001,c),g.gain.linearRampToValueAtTime(o*1.45*h,c+.003),g.gain.exponentialRampToValueAtTime(.001,c+.055+s*.03),d.connect(f),f.connect(g),g.connect(r),d.start(c,Math.random()*2.4,.1);const M=[{f:(310+Math.random()*90)*u,dur:.032,a:.42},{f:(720+Math.random()*220)*u,dur:.024,a:.36},{f:(1280+Math.random()*380)*u,dur:.017,a:.22}];for(const p of M){const m=this.ctx.createOscillator();m.type="triangle",m.frequency.setValueAtTime(p.f,c),m.frequency.exponentialRampToValueAtTime(p.f*.93,c+p.dur);const v=this.ctx.createGain();v.gain.setValueAtTime(.001,c),v.gain.linearRampToValueAtTime(o*p.a*h,c+.0015),v.gain.exponentialRampToValueAtTime(.001,c+p.dur),m.connect(v),v.connect(r),m.start(c),m.stop(c+p.dur+.008)}};l(a,1,.94+Math.random()*.14),e>1.8&&l(a+.065+Math.random()*.045,.42,1.08+Math.random()*.12)}}playPhysicsScrape(t,e,n){if(!this.initialized)return;const s=Math.max(0,Math.min(1,(e-.18)/3.2));if(s<.05)return;const a=this.ctx.currentTime,r=this._connectOccludedPanner(n,3.4,24,.9,.25),o=this.ctx.createBufferSource();o.buffer=t==="metal"?this.pinkBuf:this.brownBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=t==="metal"?320+s*280+Math.random()*90:190+s*180+Math.random()*60,l.Q.value=t==="metal"?3.2:1.6;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,a),c.gain.linearRampToValueAtTime(s*(t==="metal"?.36:.44),a+.025),c.gain.exponentialRampToValueAtTime(.001,a+.15),o.connect(l),l.connect(c),c.connect(r),o.start(a,Math.random()*2.8,.17)}_triggerAmbientEvent(t){if(!this.initialized||!t)return;const e=this.ctx.currentTime,n=Math.random()*Math.PI*2,s=5+Math.random()*11,a=t.x+Math.cos(n)*s,r=t.z+Math.sin(n)*s,o=this._makePanner(a,.4+Math.random()*2.4,r,1.5,24,1.4);o.connect(this.dryBus),o.connect(this.reverbSend);const l=Math.random();if(l<.48){const c=this.ctx.createOscillator();c.type="sine";const h=780+Math.random()*900;c.frequency.setValueAtTime(h,e),c.frequency.exponentialRampToValueAtTime(h*2.1,e+.065);const u=this.ctx.createGain();u.gain.setValueAtTime(.001,e),u.gain.linearRampToValueAtTime(.11,e+.006),u.gain.exponentialRampToValueAtTime(.001,e+.14),c.connect(u),u.connect(o),c.start(e),c.stop(e+.15)}else if(l<.78){const c=this.ctx.createOscillator();c.type="triangle";const h=185+Math.random()*110;c.frequency.setValueAtTime(h,e),c.frequency.exponentialRampToValueAtTime(h*.76,e+.65);const u=this.ctx.createGain();u.gain.setValueAtTime(.22,e),u.gain.exponentialRampToValueAtTime(.001,e+.85),c.connect(u),u.connect(o),c.start(e),c.stop(e+.9)}else{const c=this.ctx.createOscillator();c.type="sawtooth";const h=140+Math.random()*120;c.frequency.setValueAtTime(h,e),c.frequency.linearRampToValueAtTime(h*1.38,e+.45),c.frequency.linearRampToValueAtTime(h*.92,e+1.05);const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=h*3.1,u.Q.value=10;const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e),d.gain.linearRampToValueAtTime(.14,e+.18),d.gain.exponentialRampToValueAtTime(.001,e+1.1),c.connect(u),u.connect(d),d.connect(o),c.start(e),c.stop(e+1.15)}}}function Gv(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,"rgba(18, 16, 15, 0.88)"),n.addColorStop(.38,"rgba(42, 40, 38, 0.56)"),n.addColorStop(.68,"rgba(128, 124, 114, 0.22)"),n.addColorStop(1,"rgba(100, 98, 92, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),e.strokeStyle="rgba(165, 160, 148, 0.16)",e.lineWidth=1.5;for(let a=0;a<14;a++){const r=a/14*Math.PI*2,o=16+a%3*7,l=40+a%4*5;e.beginPath(),e.moveTo(64+Math.cos(r)*o,64+Math.sin(r)*o),e.lineTo(64+Math.cos(r+.18)*l,64+Math.sin(r+.18)*l),e.stroke()}const s=new Li(t);return s.colorSpace=Xe,s}class kv{constructor(t,e,n){this.scene=t,this.patrolTiles=n,this.pos=new U(e.x,0,e.z),this.mode="patrol",this.path=[],this.pathTimer=0,this.investigateTarget=null,this.memoryTimer=0,this.moving=!1,this.yaw=0,this.spottedPlayed=!1,this.stepTimer=0,this.lungeTimer=0,this.lungeCooldown=4,this.lungeActive=!1,this.lastCause="echo",this.sensorTimer=0,this.time=0,this.root=new Qe,this.root.position.set(e.x,0,e.z);const s=Gv();this.cloudSprites=[];for(let a=0;a<3;a++){const r=new ua({map:s,transparent:!0,opacity:.72-a*.14,depthWrite:!1}),o=new vr(r);o.position.set(0,.75+a*.48,0),o.scale.set(1.05+a*.28,1.35+a*.18,1),this.root.add(o),this.cloudSprites.push(o)}this.scene.add(this.root)}reset(t){this.pos.set(t.x,0,t.z),this.root.position.set(t.x,0,t.z),this.mode="patrol",this.path=[],this.pathTimer=0,this.investigateTarget=null,this.memoryTimer=0,this.spottedPlayed=!1,this.stepTimer=0,this.lungeTimer=0,this.lungeCooldown=4,this.lungeActive=!1,this.lastCause="echo",this.sensorTimer=0}hearNoise(t,e=1,n="echo"){const s=Math.hypot(t.x-this.pos.x,t.z-this.pos.z);s>17*e||(this.investigateTarget=new U(t.x,0,t.z),n==="sensor"&&(this.lastCause="sensor",this.sensorTimer=8),e>=1.45?this.mode=s<7.5?"chase":"investigate":this.mode!=="chase"&&(this.mode="investigate"),this.pathTimer=0,this.memoryTimer=Math.max(this.memoryTimer,e>=1.45?5.5:4))}_hasLineOfSight(t,e){const n=t.x-this.pos.x,s=t.z-this.pos.z,a=Math.hypot(n,s),r=Math.ceil(a/.45);for(let o=1;o<r;o++){const l=o/r;if(e(this.pos.x+n*l,this.pos.z+s*l))return!1}return!0}update(t,e,n,s){this.time+=t,this.sensorTimer>0&&(this.sensorTimer-=t,this.sensorTimer<=0&&(this.lastCause="echo"));const a=e.x-this.pos.x,r=e.z-this.pos.z,o=Math.hypot(a,r),l=(g,M)=>{const p=pa(g,M);return!Ue(p.col,p.row)},c=n.crouching?n.flashlightOn?3.5:1.9:n.flashlightOn?8.5:4.8,h=o<c&&this._hasLineOfSight(e,l);if(h?(this.mode!=="chase"&&!this.spottedPlayed&&(s.playSpotStinger(),this.spottedPlayed=!0),this.mode="chase",this.memoryTimer=n.crouching?3.2:5.5,this.investigateTarget=new U(e.x,0,e.z)):this.mode==="chase"?(this.memoryTimer-=t,this.memoryTimer<=0&&(this.mode="patrol",this.spottedPlayed=!1,this.path=[])):this.mode==="investigate"&&(this.memoryTimer-=t,this.memoryTimer<=0&&(this.mode="patrol",this.investigateTarget=null,this.path=[])),this.pathTimer-=t,this.pathTimer<=0||this.path.length===0){const g=pa(this.pos.x,this.pos.z);let M=null;if(this.mode==="chase"||this.mode==="investigate"&&this.investigateTarget)M=pa(this.investigateTarget.x,this.investigateTarget.z),this.pathTimer=this.mode==="chase"?.32:.7;else{const p=this.patrolTiles[Math.floor(Math.random()*this.patrolTiles.length)];M={col:p.c,row:p.r},this.pathTimer=1.6}M&&(this.path=Uv(g.col,g.row,M.col,M.row))}let u=1.4;if(this.mode==="investigate")u=2.15,this.lungeActive=!1;else if(this.mode==="chase"){this.lungeCooldown-=t,this.lungeActive?(this.lungeTimer-=t,(this.lungeTimer<=0||!h)&&(this.lungeActive=!1,this.lungeCooldown=3.5+Math.random()*2)):h&&o>2.6&&o<8&&this.lungeCooldown<=0&&(this.lungeActive=!0,this.lungeTimer=.75+Math.random()*.3,s.playSpotStinger());const g=2.85+n.fusesInstalled*.14;u=this.lungeActive?Math.min(3.85,g+.8):g}else this.lungeActive=!1;if(this.moving=!1,h&&o<5&&o>.2){const g=a/o,M=r/o,p=this.pos.x+g*u*t,m=this.pos.z+M*u*t;l(p,m)||(this.pos.x=p,this.pos.z=m),this.moving=!0,this.yaw=Math.atan2(g,M)}else if(this.path.length>0){const g=this.path[0],M=Dv(g.c,g.r),p=M.x-this.pos.x,m=M.z-this.pos.z,v=Math.hypot(p,m);if(v<.25)this.path.shift();else{const T=p/v,y=m/v;this.pos.x+=T*u*t,this.pos.z+=y*u*t,this.moving=!0,this.yaw=Math.atan2(T,y)}}this.root.position.set(this.pos.x,0,this.pos.z);const d=this.mode==="chase"?1.28:1;for(let g=0;g<this.cloudSprites.length;g++){const M=this.cloudSprites[g],p=this.time*(2.6+g*.9)+g*2.1;M.position.x=Math.sin(p)*(.14+g*.06)*d,M.position.z=Math.cos(p*.8)*(.14+g*.06)*d,M.position.y=.72+g*.48+Math.sin(p*1.3)*.1;const m=(1.02+g*.26+Math.sin(p*1.7)*.12)*(o<4?1.15:1);M.scale.set(m,m*1.22,1),M.material.opacity=(this.mode==="chase"?.76:.48)-g*.12}let f=!1;if(this.moving){const g=this.lungeActive?.32:this.mode==="chase"?.45:this.mode==="investigate"?.72:1.05;this.stepTimer-=t,this.stepTimer<=0&&(this.stepTimer=g*(.9+Math.random()*.2),f=!0)}return{dist:o,canSee:h,mode:this.mode,stepped:f,lunging:this.lungeActive}}dispose(){}}const Ti=10;class Hv{constructor(t,e=220){this.count=e,this.boxSize=11,this.half=this.boxSize*.5,this.maxY=3.18,this.positions=new Float32Array(e*3),this.velocities=new Float32Array(e*3),this.radii=new Float32Array(e),this.seeds=new Float32Array(e);for(let r=0;r<e;r++){this.positions[r*3]=(Math.random()-.5)*this.boxSize,this.positions[r*3+1]=.2+Math.random()*(this.maxY-.2),this.positions[r*3+2]=(Math.random()-.5)*this.boxSize;const o=.65+Math.pow(Math.random(),1.8)*1;this.radii[r]=o,this.seeds[r]=Math.random()*100}this.geo=new en,this.geo.setAttribute("position",new un(this.positions,3)),this.geo.setAttribute("aRadius",new un(this.radii,1)),this.geo.setAttribute("aSeed",new un(this.seeds,1));const n=Array.from({length:Ti},()=>new U(0,-100,0)),s=new Float32Array(Ti),a=Array.from({length:Ti},()=>new Wt(10131080));this.uniforms={uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uTime:{value:0},uCamPos:{value:new U},uFlashPos:{value:new U},uFlashDir:{value:new U(1,0,0)},uFlashIntensity:{value:0},uFlashCosOuter:{value:Math.cos(.68)},uFlashCosInner:{value:Math.cos(.28)},uLampPos:{value:n},uLampStr:{value:s},uLampCol:{value:a}},this.mat=new Je({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:$i,vertexShader:`
        attribute float aRadius;
        attribute float aSeed;
        uniform float uPixelRatio;
        uniform float uTime;
        uniform vec3 uCamPos;
        uniform vec3 uFlashPos;
        uniform vec3 uFlashDir;
        uniform float uFlashIntensity;
        uniform float uFlashCosOuter;
        uniform float uFlashCosInner;
        uniform vec3 uLampPos[${Ti}];
        uniform float uLampStr[${Ti}];
        uniform vec3 uLampCol[${Ti}];

        varying float vAlpha;
        varying vec3 vColor;

        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          float camDist = -mvPos.z;

          // Скрываем частицы слишком близко к глазу и далеко в тумане
          float nearFade = smoothstep(0.65, 1.55, camDist);
          float farFade = 1.0 - smoothstep(4.2, 8.8, camDist);

          // 1. Рассеяние в конусе фонарика
          vec3 toP = position - uFlashPos;
          float fDist = length(toP);
          vec3 fDir = toP / max(fDist, 0.001);
          float spotCos = dot(fDir, uFlashDir);
          float spotCone = smoothstep(uFlashCosOuter, uFlashCosInner, spotCos);
          float spotAtten = 1.0 / (1.0 + 0.14 * fDist * fDist);
          float flashLight = spotCone * spotAtten * clamp(uFlashIntensity / 14.5, 0.0, 1.2);

          vec3 accumColor = vec3(0.84, 0.81, 0.75) * flashLight;
          float accumLum = flashLight;

          // 2. Рассеяние под реальными потолочными лампами
          for (int i = 0; i < ${Ti}; i++) {
            if (uLampStr[i] > 0.01) {
              float ld = distance(position, uLampPos[i]);
              float att = smoothstep(3.2, 0.4, ld) * uLampStr[i];
              accumColor += uLampCol[i] * att;
              accumLum += att;
            }
          }

          // Едва заметное мерцание от вращения неровной пылинки в воздухе
          float glint = 0.65 + 0.35 * sin(uTime * 1.9 + aSeed * 6.283);

          // Деликатная прозрачность: пыль видна только в свете, не рябит в темноте
          vAlpha = clamp(accumLum * 0.34, 0.0, 0.34) * nearFade * farFade * glint;
          vColor = accumColor / max(accumLum, 0.001);

          float px = (aRadius * 11.5 * uPixelRatio) / max(camDist, 0.8);
          gl_PointSize = clamp(px, 1.0, 3.6);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying vec3 vColor;

        void main() {
          if (vAlpha < 0.01) discard;
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv) * 2.0;
          if (d > 1.0) discard;
          // Мягкий гауссов спад края (никаких резких круглых точек)
          float falloff = exp(-d * d * 3.8);
          gl_FragColor = vec4(vColor, vAlpha * falloff);
        }
      `}),this.points=new If(this.geo,this.mat),this.points.frustumCulled=!1,t.add(this.points),this.prevPlayerPos=new U,this.hasPrev=!1}setPixelRatio(t){this.uniforms.uPixelRatio.value=Math.min(t,2)}update(t,e,n,s,a,r,o,l,c){const h=this.positions,u=this.velocities,d=this.radii,f=this.seeds;let g=0,M=0;this.hasPrev&&t>1e-4&&(g=Math.max(-6,Math.min(6,(s.x-this.prevPlayerPos.x)/t)),M=Math.max(-6,Math.min(6,(s.z-this.prevPlayerPos.z)/t))),this.prevPlayerPos.copy(s),this.hasPrev=!0;const p=Math.hypot(g,M),m=Math.exp(-3.4*t);for(let v=0;v<this.count;v++){const T=v*3;let y=h[T],A=h[T+1],S=h[T+2],E=u[T],x=u[T+1],w=u[T+2];const R=d[v],L=f[v],I=y-s.x,G=S-s.z;I>this.half?y-=this.boxSize:I<-this.half&&(y+=this.boxSize),G>this.half?S-=this.boxSize:G<-this.half&&(S+=this.boxSize);const W=Math.sin(A*1.1+e*.22+S*.35)*.07,F=Math.cos(y*.48+e*.18+S*.42)*.045,B=Math.sin(y*.4+e*.25+A*.9)*.07,k=-.022*R*R,q=.045/Math.sqrt(R),J=Math.sin(e*4.3+L*13.7)*Math.cos(e*2.9+L*7.1)*q,tt=Math.cos(e*3.7+L*19.3)*Math.sin(e*2.1+L*5.3)*q*.7,$=Math.sin(e*3.1+L*11.1)*Math.cos(e*4.7+L*3.7)*q;if(E=E*m+(W+J)*(1-m),x=x*m+(F+k+tt)*(1-m),w=w*m+(B+$)*(1-m),p>.25){const ht=y-s.x,ot=S-s.z,It=A-1.15,Ut=ht*ht+ot*ot+It*It*.45;if(Ut<2.8&&Ut>.04){const Y=Math.sqrt(Ut),lt=(1-Y/1.67)*Math.min(1.4,p*.28)*t;E+=ht/Y*lt*1.6+g*lt*.12,x+=.25*lt,w+=ot/Y*lt*1.6+M*lt*.12}}y+=E*t,A+=x*t,S+=w*t,A<.12?(A=this.maxY-Math.random()*.2,x=0):A>this.maxY&&(A=this.maxY,x=-Math.abs(x)*.3),h[T]=y,h[T+1]=A,h[T+2]=S,u[T]=E,u[T+1]=x,u[T+2]=w}this.geo.attributes.position.needsUpdate=!0,this.uniforms.uTime.value=e,this.uniforms.uCamPos.value.copy(n.position),this.uniforms.uFlashPos.value.copy(o),this.uniforms.uFlashDir.value.copy(l),this.uniforms.uFlashIntensity.value=a?r:0;for(let v=0;v<Ti;v++)if(v<c.length){const T=c[v];this.uniforms.uLampPos.value[v].copy(T.pos),this.uniforms.uLampStr.value[v]=T.isOn?.42:0,this.uniforms.uLampCol.value[v].copy(T.baseColor)}else this.uniforms.uLampStr.value[v]=0}}function Bl(i,t,e,n,s,a,r,o){const l=2*(s*e-a*t),c=2*(a*i-n*e),h=2*(n*t-s*i);o.x=i+r*l+(s*h-a*c),o.y=t+r*c+(a*l-n*h),o.z=e+r*h+(n*c-s*l)}function Wv(i,t,e,n,s,a,r,o,l,c,h){const u=i-n,d=t-s,f=e-a;Bl(u,d,f,-r,-o,-l,c,h)}class Xv{constructor(t,e){this.audio=t,this.onLoudNoise=e,this.worker=new Worker(new URL(""+new URL("physicsWorker-CNFifZCM.js",import.meta.url).href,import.meta.url),{type:"module"}),this.items=[],this.pendingPushes=[],this.pendingAnomaly=null,this.inFlight=!1,this.tmpA={x:0,y:0,z:0},this.tmpB={x:0,y:0,z:0},this.stageGen=0,this.worker.onmessage=n=>{const s=n.data;if(s.type==="loaded"){this.inFlight=!1;return}if(s.type!=="state")return;this.inFlight=!1;const a=s.poses,r=this.items.length;if(a&&a.length===r*7){for(let o=0;o<r;o++){const l=this.items[o];if(l.removed)continue;const c=o*7;l.x=a[c],l.y=a[c+1],l.z=a[c+2],l.qx=a[c+3],l.qy=a[c+4],l.qz=a[c+5],l.qw=a[c+6],l.mesh.position.set(l.x,l.y,l.z),l.mesh.quaternion.set(l.qx,l.qy,l.qz,l.qw),l.shadow&&(l.shadow.position.x=l.x,l.shadow.position.z=l.z)}this.worker.postMessage({type:"returnBuf",buf:a},[a.buffer])}if(s.impacts)for(const o of s.impacts)this.audio.playPhysicsImpact(o.material,o.vel,o);if(s.scrapes)for(const o of s.scrapes)this.audio.playPhysicsScrape(o.material,o.speed,o);if(s.loud&&this.onLoudNoise)for(const o of s.loud)this.onLoudNoise(o,o.loudness)}}clearStage(){this.stageGen++,this.items=[],this.pendingPushes=[],this.pendingAnomaly=null,this.inFlight=!1}loadLevelPhysics(t,e){this.clearStage();const n=[];for(const s of e){const a=s.mesh,r={kind:s.kind,material:s.material,mass:s.mass,px:a.position.x,py:a.position.y,pz:a.position.z,qx:a.quaternion.x,qy:a.quaternion.y,qz:a.quaternion.z,qw:a.quaternion.w};if(s.kind==="table"){n.push({...r,w:s.w,h:s.h,d:s.d});continue}if(s.kind==="crate")n.push({...r,w:s.w,h:s.h,d:s.d});else if(s.kind==="barrel")n.push({...r,radius:s.radius,height:s.height});else if(s.kind==="debris"){const o=a.geometry,l=o.attributes.position,c=new Float32Array(l.array),h=o.index?new Uint32Array(o.index.array):null;n.push({...r,positions:c,indices:h,sx:a.scale.x,sy:a.scale.y,sz:a.scale.z})}else continue;this.items.push({mesh:a,shadow:s.shadow||null,kind:s.kind,halfW:s.kind==="crate"?s.w*.5:s.radius||.32,halfD:s.kind==="crate"?s.d*.5:s.radius||.32,halfH:s.kind==="crate"?s.h*.5:s.height?s.height*.5:.47,x:r.px,y:r.py,z:r.pz,qx:r.qx,qy:r.qy,qz:r.qz,qw:r.qw})}this.worker.postMessage({type:"load",wallBoxes:t,bodies:n})}updatePlayer(){}applyAnomalyPush(t,e=1){this.pendingAnomaly={x:t.x,z:t.z,strength:e}}pickupDebris(t){const e=this.items.findIndex(n=>n.mesh===t&&!n.removed);return e===-1?!1:(this.items[e].removed=!0,this.worker.postMessage({type:"remove",idx:e}),!0)}throwStone(t,e,n,s=10.5){t.position.set(e.x,e.y,e.z),this.items.push({mesh:t,shadow:null,kind:"debris",halfW:.065,halfD:.065,halfH:.065,x:e.x,y:e.y,z:e.z,qx:0,qy:0,qz:0,qw:1,removed:!1}),this.worker.postMessage({type:"spawnThrow",px:e.x,py:e.y,pz:e.z,vx:n.x*s,vy:n.y*s+1.8,vz:n.z*s})}resolvePlayerAgainstBodies(t,e=.26){const n=this.tmpA,s=this.tmpB;for(let a=0;a<this.items.length;a++){const r=this.items[a];if(r.removed||r.kind==="debris"||r.y>1.25)continue;let o=0,l=0,c=0;if(r.kind==="barrel")if(Bl(0,1,0,r.qx,r.qy,r.qz,r.qw,n),Math.abs(n.y)>.72){const h=t.x-r.x,u=t.z-r.z,d=Math.hypot(h,u),f=r.halfW+e;if(d>=f||d<1e-4)continue;c=f-d,o=h/d,l=u/d}else{const h=Math.hypot(n.x,n.z)||1,u=n.x/h,d=n.z/h,f=t.x-r.x,g=t.z-r.z,M=Math.max(-r.halfH,Math.min(r.halfH,f*u+g*d)),p=t.x-(r.x+u*M),m=t.z-(r.z+d*M),v=Math.hypot(p,m),T=r.halfW+e;if(v>=T||v<1e-4)continue;c=T-v,o=p/v,l=m/v}else if(r.kind==="crate"){Wv(t.x,r.y,t.z,r.x,r.y,r.z,r.qx,r.qy,r.qz,r.qw,n);const h=Math.max(-r.halfW,Math.min(n.x,r.halfW)),u=Math.max(-r.halfD,Math.min(n.z,r.halfD)),d=n.x-h,f=n.z-u,g=d*d+f*f;if(g>=e*e)continue;const M=Math.sqrt(g);let p=0,m=0;if(M>1e-4)p=d/M,m=f/M,c=e-M;else{const T=r.halfW-Math.abs(n.x),y=r.halfD-Math.abs(n.z);T<y?(p=n.x>=0?1:-1,c=T+e):(m=n.z>=0?1:-1,c=y+e)}Bl(p,0,m,r.qx,r.qy,r.qz,r.qw,s);const v=Math.hypot(s.x,s.z);if(v<1e-4)continue;o=s.x/v,l=s.z/v}if(!(c<=1e-4)&&(t.x+=o*c*.9,t.z+=l*c*.9,c>.01)){const h=r.kind==="barrel"?.32:.16;this.pendingPushes.push({idx:a,dvx:-o*c*h*11,dvz:-l*c*h*11})}}}step(t){if(this.inFlight)return;this.inFlight=!0;const e=this.pendingPushes.length?this.pendingPushes:null,n=this.pendingAnomaly;this.pendingPushes=[],this.pendingAnomaly=null,this.worker.postMessage({type:"step",dt:t,pushes:e,anomaly:n})}}const ju={n1:{code:"Журнал 14-Б",date:"19.10, смена II",title:"Акустическая изоляция",body:["После прорыва в четвёртом контуре автоматику перевели в аварийный режим: настенные датчики реагируют на бег, шаги по воде и грохот металла. На присяде — не срабатывают.","Снял три предохранителя с основной ветки. Когда будешь идти к щитку — не спеши, в секции ходит что-то невидимое. Его не видно в свете, но под ним гаснут лампы и катятся бочки."]},n2:{code:"Служебная записка",date:"20.10, 03:40",title:"Как обойти «Эхо»",body:["Оно не видит тебя напрямую — только слышит. Толкни бочку или обломок в дальний угол и тихо отойди в тень: сработает датчик, и аномалия уйдёт на звук.","Лифт остановится на верхнем шлюзе в насосной. Чтобы сорвать задвижку выхода, придётся провернуть оба запорных вентиля — пар оглушит весь зал."]},n3:{code:"Протокол закрытия",date:"21.10, без подписи",title:"Причина герметизации",body:["Датчики и переборки заварили не из-за утечки газа. После запуска контура в камере осталась акустическая масса: она гасит питание в пяти метрах вокруг себя.","Если оба вентиля уже сброшены — не стой под лампами у гермозатвора. Как только створка поднимется, уходи в просвет."]}},Ir={1:{title:"Блок 4",subtitle:"Секция II"},2:{title:"Верхний шлюз",subtitle:"Насосная станция"}},Ln=document.getElementById("game-canvas"),zo=document.getElementById("loading-screen"),kh=document.getElementById("loading-fill"),Hh=document.getElementById("loading-step"),Vn=document.getElementById("hud"),Wh=document.getElementById("crosshair"),Vo=document.getElementById("interact-label"),Dr=document.getElementById("battery-fill"),Xh=Array.from(document.querySelectorAll("#fuse-slots .fuse-slot")),qh=document.getElementById("hud-counter"),hi=document.getElementById("damage-vignette"),$r=document.getElementById("note-overlay"),qv=document.getElementById("note-code"),Yv=document.getElementById("note-date"),$v=document.getElementById("note-title"),Yh=document.getElementById("note-body"),Zv=document.getElementById("btn-note-close"),Ia=document.getElementById("inventory-overlay"),Go=document.getElementById("inv-list"),Kv=document.getElementById("inv-count"),Jv=document.getElementById("btn-inv-close"),Zr=document.getElementById("chapter-card"),jv=document.getElementById("chapter-title"),Qv=document.getElementById("chapter-subtitle"),Ns=document.getElementById("menu-screen"),t_=document.getElementById("menu-title"),e_=document.getElementById("menu-subtitle"),n_=document.getElementById("menu-main"),i_=document.getElementById("panel-controls"),s_=document.getElementById("panel-settings"),a_=document.getElementById("btn-start"),r_=document.getElementById("btn-start-text"),o_=document.getElementById("btn-controls"),l_=document.getElementById("btn-controls-back"),c_=document.getElementById("btn-settings"),h_=document.getElementById("btn-settings-back"),Qu=document.getElementById("btn-restart"),Ol=document.getElementById("opt-sensitivity"),td=document.getElementById("val-sensitivity"),ma=document.getElementById("opt-gamma"),u_=document.getElementById("val-gamma"),zl=document.getElementById("opt-volume"),ed=document.getElementById("val-volume"),Vl=document.getElementById("opt-invert-y"),$h=document.getElementById("opt-gfx-preset"),Vs=$h?Array.from($h.querySelectorAll(".seg-btn")):[],ga=document.getElementById("opt-res-scale"),nd=document.getElementById("val-res-scale"),xa=document.getElementById("opt-shadows"),va=document.getElementById("opt-dust"),_a=document.getElementById("opt-bloom"),Zh=document.getElementById("row-opt-bloom"),Ma=document.getElementById("opt-fps60"),ko=document.getElementById("fade-curtain"),la=document.getElementById("calibration-screen"),ya=document.getElementById("opt-calib-gamma"),d_=document.getElementById("val-calib-gamma"),Kh=document.getElementById("btn-calib-done"),f_=[document.getElementById("calib-box-1"),document.getElementById("calib-box-2"),document.getElementById("calib-box-3")],id=document.getElementById("end-screen"),ur=document.getElementById("end-title"),Jh=document.getElementById("end-subtitle"),p_=document.getElementById("btn-retry"),Rs=document.getElementById("touch-joystick"),Ur=document.getElementById("touch-stick"),m_=document.getElementById("btn-touch-pause"),g_=document.getElementById("btn-touch-inv"),Gl=document.getElementById("btn-touch-throw"),sd=document.getElementById("btn-touch-interact"),kl=document.getElementById("btn-touch-flashlight"),ad=document.getElementById("btn-touch-crouch"),rd=document.getElementById("btn-touch-sprint"),Fr=window.matchMedia("(pointer: coarse)");let Le=Fr.matches,ca=null;const od=()=>{Le=Fr.matches,document.documentElement.classList.toggle("is-touch",Le),ca&&(ca.bloomPass&&(ca.bloomPass.enabled=!Le),ca.flashlight.castShadow=!Le,We.setPixelRatio(ks()),We.setSize(window.innerWidth,window.innerHeight))};od();Fr.addEventListener&&Fr.addEventListener("change",od);const ne={joyId:null,joyOriginX:0,joyOriginY:0,joyX:0,joyY:0,lookId:null,lookLastX:0,lookLastY:0,crouch:!1,sprint:!1};function Gs(){ne.joyId=null,ne.joyX=0,ne.joyY=0,ne.lookId=null,ne.crouch=!1,ne.sprint=!1,Ur&&(Ur.style.transform=""),Da()}const Xn={flash:null,crouch:null,sprint:null,interact:null,thrw:null};function Da(){if(!kl)return;const i=!!C.flashlightOn,t=!!ne.crouch,e=!!ne.sprint,n=!!C.activeTarget,s=C.inventory.stones>0;Xn.flash!==i&&(Xn.flash=i,kl.classList.toggle("active",i)),Xn.crouch!==t&&(Xn.crouch=t,ad.classList.toggle("active",t)),Xn.sprint!==e&&(Xn.sprint=e,rd.classList.toggle("active",e)),Xn.interact!==n&&(Xn.interact=n,sd.classList.toggle("ready",n)),Xn.thrw!==s&&Gl&&(Xn.thrw=s,Gl.classList.toggle("ready",s))}const ld="block4_settings_v1",Lt={sensitivity:1.2,volume:.85,invertY:!1,gamma:1,calibrated:!1,gfxPreset:Le?"medium":"high",resScale:1,shadows:!Le,dust:!0,bloom:!Le,fps60:Le},Hl={low:i=>({resScale:.75,shadows:!1,dust:!1,bloom:!1,fps60:!0}),medium:i=>({resScale:1,shadows:!i,dust:!0,bloom:!i,fps60:i}),high:i=>({resScale:i?1.2:1.05,shadows:!0,dust:!0,bloom:!i,fps60:!1})};try{const i=JSON.parse(localStorage.getItem(ld)||"null");i&&typeof i=="object"&&(typeof i.sensitivity=="number"&&(Lt.sensitivity=Math.max(.4,Math.min(3,i.sensitivity))),typeof i.volume=="number"&&(Lt.volume=Math.max(0,Math.min(1,i.volume))),typeof i.invertY=="boolean"&&(Lt.invertY=i.invertY),typeof i.gamma=="number"&&(Lt.gamma=Math.max(.65,Math.min(1.65,i.gamma))),typeof i.calibrated=="boolean"&&(Lt.calibrated=i.calibrated),typeof i.gfxPreset=="string"&&Hl[i.gfxPreset]&&(Lt.gfxPreset=i.gfxPreset),typeof i.resScale=="number"&&(Lt.resScale=Math.max(.6,Math.min(1.4,i.resScale))),typeof i.shadows=="boolean"&&(Lt.shadows=i.shadows),typeof i.dust=="boolean"&&(Lt.dust=i.dust),typeof i.bloom=="boolean"&&(Lt.bloom=i.bloom),typeof i.fps60=="boolean"&&(Lt.fps60=i.fps60))}catch{}let Ho=!1;function Kr(i,t=240,e=280){if(Ho||!ko){i();return}Ho=!0,ko.classList.add("active"),setTimeout(()=>{i(),setTimeout(()=>{ko.classList.remove("active"),setTimeout(()=>{Ho=!1},e)},30)},t)}function x_(){const i=Lt.gamma,t=[13,30,58],e=5;f_.forEach((n,s)=>{if(!n)return;const a=Math.max(e,Math.min(220,Math.round(e+(t[s]-e)*Math.pow(i,1.9))));n.style.color=`rgb(${a}, ${a}, ${Math.max(e,a-1)})`})}function bc(){Ol.value=String(Lt.sensitivity),td.textContent=Lt.sensitivity.toFixed(1),ma&&(ma.value=String(Lt.gamma),u_.textContent=Lt.gamma.toFixed(2)),ya&&(ya.value=String(Lt.gamma),d_.textContent=Lt.gamma.toFixed(2)),zl.value=String(Lt.volume),ed.textContent=`${Math.round(Lt.volume*100)}%`,Vl.checked=Lt.invertY,ga&&(ga.value=String(Lt.resScale),nd.textContent=`${Math.round(Lt.resScale*100)}%`),xa&&(xa.checked=Lt.shadows),va&&(va.checked=Lt.dust),_a&&(_a.checked=Lt.bloom),Zh&&Zh.classList.toggle("hidden",Le),Ma&&(Ma.checked=Lt.fps60),Vs.forEach(i=>i.classList.toggle("active",i.dataset.preset===Lt.gfxPreset)),x_()}bc();function Gn(){try{localStorage.setItem(ld,JSON.stringify(Lt))}catch{}}const ks=()=>Math.max(.5,Math.min(2,Math.min(window.devicePixelRatio||1,Le?1.35:1.25)*Lt.resScale)),Wl=Le,We=new sv({canvas:Ln,antialias:Wl,powerPreference:Wl?"high-performance":"default"});We.setPixelRatio(ks());We.setSize(window.innerWidth,window.innerHeight);We.shadowMap.enabled=Lt.shadows;We.shadowMap.type=ha;We.toneMapping=kr;We.toneMappingExposure=.9*Lt.gamma;We.outputColorSpace=Xe;const Ae=new vu;Ae.background=new Wt(790030);Ae.fog=new uc(790030,.105);const Gt=new mn(72,window.innerWidth/window.innerHeight,.08,45);Gt.rotation.order="YXZ";Ae.add(Gt);const cd=new ep(3883075,1908510,.36);Ae.add(cd);const Zi=new Ve;Ae.add(Zi);const Me=new ip(15722196,15.5,24,.76,.92,1.48);Me.castShadow=Lt.shadows;const jh=Lt.gfxPreset==="high"&&!Le?1024:512;Me.shadow.mapSize.set(jh,jh);Me.shadow.camera.near=.15;Me.shadow.camera.far=18;Me.shadow.bias=-4e-4;Me.shadow.normalBias=.025;Me.shadow.radius=2.2;Me.target=Zi;Ae.add(Me);let gn=null,ui=null,Nr=null;const Tc=()=>{if(!Nr)return;const i=ks();Nr.material.uniforms.resolution.value.set(1/(window.innerWidth*i),1/(window.innerHeight*i))};Wl||(gn=new cv(We),gn.setPixelRatio(ks()),gn.addPass(new hv(Ae,Gt)),ui=new Fs(new wt(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),.1,.28,.95),ui.enabled=Lt.bloom,gn.addPass(ui),gn.addPass(new fv),Nr=new ku(dv),Tc(),gn.addPass(Nr));const Yi=()=>{Le||!gn?We.render(Ae,Gt):gn.render()};ca={bloomPass:ui,flashlight:Me};const Sa=new xc(14668730,.62,5.2,1.7);Ae.add(Sa);const Qh=[0,1,2].map(()=>{const i=new xc(9736582,0,12,1.85);return Ae.add(i),i}),tu=Array.from({length:16},()=>({pos:null,color:null,intensity:0,distance:10,dSq:0})),dr=[];let eu=Lt.shadows;function Ua(){const i=ks();We.setPixelRatio(i),We.setSize(window.innerWidth,window.innerHeight),gn&&(gn.setPixelRatio(i),gn.setSize(window.innerWidth,window.innerHeight)),ui&&(ui.enabled=Lt.bloom,ui.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5)))),Tc();const t=Lt.gfxPreset==="high"&&!Le?1024:512;Me.shadow.mapSize.x!==t&&(Me.shadow.mapSize.set(t,t),Me.shadow.map&&(Me.shadow.map.dispose(),Me.shadow.map=null)),eu!==Lt.shadows&&(eu=Lt.shadows,We.shadowMap.enabled=Lt.shadows,Me.castShadow=Lt.shadows,Ae.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material.forEach(n=>{n.needsUpdate=!0}):e.material.needsUpdate=!0)})),Ci&&Ci.points&&(Ci.points.visible=Lt.dust)}let hd=!1,Et=null;const re=new Vv;re.setVolume(Lt.volume);let He=null,Ci=null,Br=999;function Or(i,t=6.5,e=1.9){if(!(!Et||!Et.sensors||!He))for(const n of Et.sensors){if(n.cooldown>0)continue;Math.hypot(n.pos.x-i.x,n.pos.z-i.z)<=t&&(n.alertTimer=3.2,n.cooldown=5.5,n.ledMat.color.setHex(12857899),re.playSensorBeep(n.pos),He.hearNoise(n.pos,e,"sensor"))}}const wi=new Xv(re,(i,t)=>{if(!He)return;const e=new U(i.x,0,i.z);He.hearNoise(e,t),Or(e,7,Math.max(1.8,t))}),C={phase:"menu",stage:1,nextStage:2,hasStarted:!1,notesRead:new Set,inventory:{batteries:0,stones:0,notes:[]},transitionTimer:0,pos:new U(3.6,1.66,3.6),yaw:-Math.PI*.5,pitch:0,targetYaw:-Math.PI*.5,targetPitch:0,eyeHeight:1.66,stamina:1,battery:1,flashlightOn:!0,fusesCarried:0,fusesInstalled:0,crouching:!1,wasCrouching:!1,crouchVel:0,crouchDipPitch:0,lastCrouchSound:0,sprinting:!1,bobTime:0,bobBlend:0,lastBobSign:1,stompShake:0,stompSign:1,heartPulse:0,prevEntityMode:"patrol",threatCharge:0,spawnGrace:2.5,scareTimer:0,scareBasePos:new U,scareFwd:new U,elapsed:0,activeTarget:null,endType:null,menuOrbit:0},ze=new Set,ws=new U,nu=new U,ba=new U(1,0,0),cn=new U,An=new U,ud=new U(0,1,0);function dd(i,t=!1){Ae.remove(Et.levelGroup),C.stage=i,Et=Ju(Ae,i),i===2?(Ae.background.setHex(658962),Ae.fog.color.setHex(658962),Ae.fog.density=.112):(Ae.background.setHex(790030),Ae.fog.color.setHex(790030),Ae.fog.density=.105),C.pos.set(Et.spawnPlayer.x,1.66,Et.spawnPlayer.z),C.yaw=Et.spawnPlayer.yaw,C.pitch=0,C.targetYaw=Et.spawnPlayer.yaw,C.targetPitch=0,C.eyeHeight=1.66,C.stamina=1,C.fusesCarried=0,C.fusesInstalled=0,C.crouching=!1,C.wasCrouching=!1,C.crouchVel=0,C.crouchDipPitch=0,C.sprinting=!1,C.bobTime=0,C.bobBlend=0,C.lastBobSign=1,C.stompShake=0,C.heartPulse=0,C.prevEntityMode="patrol",C.threatCharge=0,C.spawnGrace=2.5,Br=999,C.activeTarget=null,hi.style.background="",Gs(),t||(C.elapsed=0,C.battery=1,C.flashlightOn=!0,C.notesRead.clear(),C.inventory.batteries=0,C.inventory.stones=0,C.inventory.notes=[]),He.patrolTiles=Et.patrolTiles,He.reset(Et.spawnEntity),wi.loadLevelPhysics(Et.wallBoxes,Et.physicsSpecs),re.initialized&&(re.registerFlickerLamps(Et.lamps),re.powerHumGain&&(re.powerHumGain.gain.value=0)),Ta()}function fd(){C.scareTimer=0,C.transitionTimer=0,C.endType=null,$r.classList.add("hidden"),Ia.classList.add("hidden"),Zr.classList.add("hidden"),dd(1,!1)}let zr=-1,Xl="",iu="";function v_(i){const t=i.toFixed(2);t!==Xl&&(Xl=t,hi.style.opacity=t)}function su(i){i!==iu&&(iu=i,hi.style.background=i)}function Ta(i=!1){const t=Math.max(0,Math.min(100,Math.round(C.battery*100)));if((i||t!==zr)&&(zr=t,Dr.style.width=`${t}%`,Dr.classList.toggle("low",C.battery<.22)),C.stage===1){qh.title="Предохранители";const e=C.fusesCarried+C.fusesInstalled;Xh.forEach((n,s)=>{n.classList.remove("hidden"),n.classList.toggle("filled",s<e)})}else{qh.title="Вентили";const e=Et.valves.filter(n=>n.turned).length;Xh.forEach((n,s)=>{n.classList.toggle("hidden",s>=2),n.classList.toggle("filled",s<e)})}}function pd(){const i=Math.max(0,Math.min(100,Math.round(C.battery*100)));i!==zr&&(zr=i,Dr.style.width=`${i}%`,Dr.classList.toggle("low",C.battery<.22))}function __(i,t){for(const e of Et.puddles){const n=i-e.x,s=t-e.z;if(n*n+s*s<e.radius*e.radius)return!0}return!1}function au(i,t=.42){for(const e of Et.colliders){const n=Math.max(e.minX,Math.min(i.x,e.maxX)),s=Math.max(e.minZ,Math.min(i.z,e.maxZ)),a=i.x-n,r=i.z-s,o=a*a+r*r;if(o<t*t){const l=Math.sqrt(o);if(l>1e-4){const c=t-l;i.x+=a/l*c,i.z+=r/l*c}else{const c=Math.abs(i.x-e.minX),h=Math.abs(e.maxX-i.x),u=Math.abs(i.z-e.minZ),d=Math.abs(e.maxZ-i.z),f=Math.min(c,h,u,d);f===c?i.x=e.minX-t:f===h?i.x=e.maxX+t:f===u?i.z=e.minZ-t:i.z=e.maxZ+t}}}}function Fa(){if(!Le)try{const i=Ln.requestPointerLock({unadjustedMovement:!0});i&&typeof i.catch=="function"&&i.catch(()=>{try{const t=Ln.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}})}catch{try{const i=Ln.requestPointerLock();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}}function Hs(i){n_.classList.toggle("hidden",i!=="main"),i_.classList.toggle("hidden",i!=="controls"),s_.classList.toggle("hidden",i!=="settings")}function md(i){Lt.gamma=Math.max(.65,Math.min(1.65,i)),We.toneMappingExposure=.9*Lt.gamma,bc(),Gn()}function Ec(){re.init(),re.resume(),re.registerFlickerLamps(Et.lamps);const i=!C.hasStarted,t=()=>{i&&(C.hasStarted=!0,Ta(!0)),C.phase="playing",window.__block4Playing=!0,Ea=performance.now(),re.setPaused(!1),Ns.classList.add("hidden"),id.classList.add("hidden"),Vn.classList.remove("hidden"),Hs("main"),Fa()};i?Kr(t,220,300):t()}function wc(){C.phase==="playing"&&(C.phase="paused",window.__block4Playing=!1,ze.clear(),Gs(),re.setPaused(!0),Vn.classList.add("hidden"),t_.textContent="Пауза",e_.textContent=`${Ir[C.stage].title} · ${Ir[C.stage].subtitle}`,r_.textContent="Продолжить",Qu.classList.remove("hidden"),Hs("main"),Ns.classList.remove("hidden"))}function gd(i){const t=ju[i];if(t){if(C.notesRead.add(i),C.phase="note",ze.clear(),Gs(),re.playPaper(),document.pointerLockElement===Ln)try{document.exitPointerLock()}catch{}Vn.classList.add("hidden"),qv.textContent=t.code,Yv.textContent=t.date,$v.textContent=t.title,Yh.innerHTML="";for(const e of t.body){const n=document.createElement("p");n.textContent=e,Yh.appendChild(n)}$r.classList.remove("hidden")}}function ql(){C.phase==="note"&&($r.classList.add("hidden"),C.phase="playing",Vn.classList.remove("hidden"),re.playPaper(),Fa())}function Ac(){if(C.inventory.stones<=0||!Et)return;C.inventory.stones-=1,Gt.getWorldDirection(cn);const i=Gt.position.x+cn.x*.42,t=Gt.position.z+cn.z*.42,e=pa(i,t),n=Ue(e.col,e.row),s={x:n?i:Gt.position.x,y:Math.max(.28,Gt.position.y-.12+cn.y*.35),z:n?t:Gt.position.z},{wallMat:a}=yc(),r=new dt(new Wr(.068,0),a);Et.levelGroup.add(r),wi.throwStone(r,s,cn,7.6),re.playThrow(),Le&&Da()}const fr={fuse:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="4" width="12" height="16"/><path d="M9 9h6M9 15h6M12 9v6"/></svg>',battery:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="12" height="14"/><path d="M10 3h4"/></svg>',stone:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 16l6-8 6 5-3 6-7-1-2-2Z"/></svg>',note:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 4h9l3 3v13H6V4Z"/><path d="M9 11h6M9 15h4"/></svg>'};function xd(){Go.innerHTML="";const i=C.fusesCarried+C.inventory.batteries+C.inventory.stones+C.inventory.notes.length;if(Kv.textContent=String(i),i===0){const e=document.createElement("div");e.className="inv-empty",e.textContent="Пусто",Go.appendChild(e);return}const t=(e,n,s,a,r)=>{const o=document.createElement("div");o.className="inv-row";const l=document.createElement("span");l.innerHTML=e,o.appendChild(l);const c=document.createElement("div");c.className="inv-row-info";const h=document.createElement("div");h.className="inv-row-name",h.textContent=n;const u=document.createElement("div");if(u.className="inv-row-sub",u.textContent=s,c.appendChild(h),c.appendChild(u),o.appendChild(c),a&&r){const d=document.createElement("button");d.type="button",d.className="inv-action",d.textContent=a,d.addEventListener("click",r),o.appendChild(d)}Go.appendChild(o)};C.fusesCarried>0&&t(fr.fuse,"Предохранитель",`${C.fusesCarried} шт. · для щитка`,null,null),C.inventory.batteries>0&&t(fr.battery,"Батарейка",`${C.inventory.batteries} шт. · +55% заряда`,"Использовать",()=>{C.inventory.batteries<=0||C.battery>=.99||(C.inventory.batteries-=1,C.battery=Math.min(1,C.battery+.55),re.playPickup("battery"),pd(),xd())}),C.inventory.stones>0&&t(fr.stone,"Камень",`${C.inventory.stones} шт. · отвлекает по звуку`,"Бросить",()=>{Vr(),Ac()});for(const e of C.inventory.notes){const n=ju[e];n&&t(fr.note,n.title,n.code,"Открыть",()=>{Ia.classList.add("hidden"),gd(e)})}}function vd(){if(C.phase==="playing"){if(C.phase="inventory",ze.clear(),Gs(),document.pointerLockElement===Ln)try{document.exitPointerLock()}catch{}Vn.classList.add("hidden"),xd(),Ia.classList.remove("hidden")}}function Vr(){C.phase==="inventory"&&(Ia.classList.add("hidden"),C.phase="playing",Vn.classList.remove("hidden"),Fa())}function M_(i){C.phase="transition",C.transitionTimer=0,C.nextStage=i,ze.clear(),Vn.classList.add("hidden"),jv.textContent=Ir[i].title,Qv.textContent=Ir[i].subtitle,Zr.classList.remove("hidden"),re.playElevatorRide()}function y_(){C.phase="jumpscare",C.scareTimer=0,ze.clear(),Gs(),Vn.classList.add("hidden"),C.scareBasePos.copy(Gt.position),Gt.getWorldDirection(C.scareFwd),C.scareFwd.y=0,C.scareFwd.lengthSq()<.001&&C.scareFwd.set(0,0,-1),C.scareFwd.normalize(),re.playCaughtScare()}function _d(i){if(C.phase="ended",window.__block4Playing=!1,C.endType=i,ze.clear(),Gs(),document.pointerLockElement===Ln)try{document.exitPointerLock()}catch{}if(Vn.classList.add("hidden"),Ns.classList.add("hidden"),$r.classList.add("hidden"),Ia.classList.add("hidden"),Zr.classList.add("hidden"),id.classList.remove("hidden"),i==="win"){re.playWindExit(),ur.textContent="Снаружи",ur.className="title ok";const t=Math.floor(C.elapsed),e=Math.floor(t/60),n=String(t%60).padStart(2,"0");Jh.textContent=`Шлюз запечатан за спиной. Снаружи холодно и тихо — только из-под люка всё ещё слышен скрежет. Время: ${e}:${n} · Записок: ${C.notesRead.size}/3`}else{ur.textContent="Связь потеряна",ur.className="title danger";const t=C.stage===1?`Секция II · предохранителей: ${C.fusesInstalled}/3`:`Верхний шлюз · вентилей: ${Et.valves.filter(n=>n.turned).length}/2`,e=He&&He.lastCause==="sensor"?"Датчик тревоги привлёк аномалию «Эхо»":"Перехват аномалией «Эхо» — реагирует на свет и шум";Jh.textContent=`${e} · ${t} · Записок: ${C.notesRead.size}/3`}}function S_(){Gt.getWorldDirection(cn);let i=null,t=-1;for(const e of Et.interactables){if(e.collected)continue;const n=e.type==="debris"?e.group.position:e.hitPos,s=n.x-Gt.position.x,a=n.y-Gt.position.y,r=n.z-Gt.position.z,o=Math.hypot(s,a,r);if(o>2.65)continue;const l=(s*cn.x+a*cn.y+r*cn.z)/Math.max(o,.001);if(l<.87)continue;const c=l-o*.08;c>t&&(t=c,i=e)}return i}function b_(i){if(!i)return"";if(i.type==="fuse")return"Предохранитель для щитка";if(i.type==="battery")return"Взять батарейку";if(i.type==="debris")return i.label||"Подобрать камень";if(i.type==="note")return"Взять и прочитать журнал";if(i.type==="valve")return i.turned?"Давление сброшено":"Сбросить давление";if(i.type==="panel"){if(i.installed>=3)return"Питание подано";if(C.fusesCarried>0){const t=Math.min(3-i.installed,C.fusesCarried);return t>1?`Вставить все предохранители (${t} шт.)`:`Вставить предохранитель (${i.installed}/3)`}return`Нужны предохранители (${i.installed}/3)`}if(i.type==="elevator"){if(C.stage===1)return!Et.panelTarget||Et.panelTarget.installed<3?"Нет питания":i.open?"Подняться на верхний шлюз":"Вызвать лифт";const t=Et.valves.filter(e=>e.turned).length;return t<2?`Шлюз под давлением (${t}/2)`:"Выйти наружу"}return i.label||""}function Cc(){const i=C.activeTarget;if(i){if(i.type==="note"){i.collected=!0,i.group.visible=!1,C.inventory.notes.includes(i.noteId)||C.inventory.notes.push(i.noteId),gd(i.noteId);return}if(i.type==="debris"){i.collected=!0,i.group.visible=!1,wi.pickupDebris(i.group),C.inventory.stones+=1,re.playPickup("fuse"),Le&&Da();return}if(i.type==="fuse")i.collected=!0,i.group.visible=!1,i.halo&&(i.halo.visible=!1),C.fusesCarried+=1,re.playPickup("fuse"),He.hearNoise(C.pos,.65),Ta();else if(i.type==="battery")i.collected=!0,i.group.visible=!1,i.halo&&(i.halo.visible=!1),C.inventory.batteries+=1,re.playPickup("battery");else if(i.type==="valve")i.turned||(i.turned=!0,i.valveRed.color.setHex(5400651),i.valveRed.emissive.setHex(2175005),i.light.color.setHex(7309928),re.playValveTurn(),He.hearNoise(i.hitPos,3.6),Or(i.hitPos,9,2.4),Ta(),Et.valves.filter(e=>e.turned).length>=2&&(Et.elevIndicatorMat.color.setHex(9345180),Et.elevatorLamp.baseColor.setHex(10266797),Et.elevatorLamp.light.color.setHex(10266797),Et.elevatorLamp.bulbMat.uniforms&&Et.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(10266797),Et.elevatorLamp.haloMat&&Et.elevatorLamp.haloMat.color.setHex(10266797),Et.elevatorLamp.coneMat&&Et.elevatorLamp.coneMat.color.setHex(10266797),Et.elevatorTarget.open=!0,setTimeout(()=>re.playElevatorOpen(),450),He.hearNoise(Et.elevatorTarget.hitPos,4)));else if(i.type==="panel"){if(i.installed<3&&C.fusesCarried>0){const t=Math.min(3-i.installed,C.fusesCarried);for(let e=0;e<t;e++){const n=i.installed;C.fusesCarried-=1,i.installed+=1,C.fusesInstalled=i.installed,i.slotMeshes[n].emissive.setHex(7309928),i.slotMeshes[n].emissiveIntensity=1.25;const s=i.installed;setTimeout(()=>re.playInstallFuse(s),e*190)}He.hearNoise(i.hitPos,1.85),Or(i.hitPos,8,2.2),Ta(),i.installed>=3&&(i.panelLight.color.setHex(7309928),Et.elevIndicatorMat.color.setHex(7309928),Et.elevatorLamp.baseColor.setHex(7309928),Et.elevatorLamp.light.color.setHex(7309928),Et.elevatorLamp.bulbMat.uniforms&&Et.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(7309928),Et.elevatorLamp.haloMat&&Et.elevatorLamp.haloMat.color.setHex(7309928),Et.elevatorLamp.coneMat&&Et.elevatorLamp.coneMat.color.setHex(7309928),Et.elevatorTarget.open=!0,setTimeout(()=>re.playElevatorOpen(),t*190+120),He.hearNoise(Et.elevatorTarget.hitPos,4))}}else i.type==="elevator"&&(C.stage===1&&Et.panelTarget&&Et.panelTarget.installed>=3&&i.open?M_(2):C.stage===2&&i.open&&_d("win"))}}a_.addEventListener("click",Ec);Zv.addEventListener("click",ql);Jv.addEventListener("click",Vr);o_.addEventListener("click",()=>Hs("controls"));l_.addEventListener("click",()=>Hs("main"));c_.addEventListener("click",()=>Hs("settings"));h_.addEventListener("click",()=>Hs("main"));Qu.addEventListener("click",()=>{Kr(()=>{fd(),Ec()},220,280)});p_.addEventListener("click",()=>{Kr(()=>{fd(),Ec()},220,280)});ma&&ma.addEventListener("input",()=>md(parseFloat(ma.value)));ya&&ya.addEventListener("input",()=>md(parseFloat(ya.value)));Kh&&Kh.addEventListener("click",()=>{Lt.calibrated=!0,Gn(),Kr(()=>{la.classList.add("hidden"),Ns.classList.remove("hidden")},220,300)});Ol.addEventListener("input",()=>{Lt.sensitivity=parseFloat(Ol.value),td.textContent=Lt.sensitivity.toFixed(1),Gn()});zl.addEventListener("input",()=>{Lt.volume=parseFloat(zl.value),ed.textContent=`${Math.round(Lt.volume*100)}%`,re.setVolume(Lt.volume),Gn()});Vl.addEventListener("change",()=>{Lt.invertY=Vl.checked,Gn()});Vs.forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.preset;Hl[t]&&(Lt.gfxPreset=t,Object.assign(Lt,Hl[t](Le)),bc(),Ua(),Gn())})});ga&&ga.addEventListener("input",()=>{Lt.resScale=parseFloat(ga.value),Lt.gfxPreset="custom",nd.textContent=`${Math.round(Lt.resScale*100)}%`,Vs.forEach(i=>i.classList.remove("active")),Ua(),Gn()});xa&&xa.addEventListener("change",()=>{Lt.shadows=xa.checked,Lt.gfxPreset="custom",Vs.forEach(i=>i.classList.remove("active")),Ua(),Gn()});va&&va.addEventListener("change",()=>{Lt.dust=va.checked,Lt.gfxPreset="custom",Vs.forEach(i=>i.classList.remove("active")),Ua(),Gn()});_a&&_a.addEventListener("change",()=>{Lt.bloom=_a.checked,Lt.gfxPreset="custom",Vs.forEach(i=>i.classList.remove("active")),Ua(),Gn()});Ma&&Ma.addEventListener("change",()=>{Lt.fps60=Ma.checked,Gn()});document.addEventListener("pointerlockchange",()=>{if(Le)return;!(document.pointerLockElement===Ln)&&C.phase==="playing"&&wc()});document.addEventListener("mousemove",i=>{if(Le||C.phase!=="playing"||document.pointerLockElement!==Ln||Math.abs(i.movementX)>280||Math.abs(i.movementY)>280)return;const t=.00215*Lt.sensitivity,e=Lt.invertY?-1:1;C.targetYaw-=i.movementX*t,C.targetPitch-=i.movementY*t*e,C.targetPitch=Math.max(-1.42,Math.min(1.42,C.targetPitch))});Ln.addEventListener("mousedown",i=>{if(!(Le||C.phase!=="playing")){if(document.pointerLockElement!==Ln){Fa();return}i.button===0&&Cc()}});const Md=(i,t)=>{const n=i-ne.joyOriginX,s=t-ne.joyOriginY,a=Math.hypot(n,s),r=Math.min(36,a),o=a>.001?n/a:0,l=a>.001?s/a:0,c=r/36,h=c<.12?0:(c-.12)/.88;ne.joyX=o*h,ne.joyY=l*h,Ur.style.transform=`translate3d(${(o*r).toFixed(1)}px, ${(l*r).toFixed(1)}px, 0)`};Rs.addEventListener("pointerdown",i=>{if(C.phase!=="playing"||ne.joyId!==null)return;i.preventDefault(),i.stopPropagation();const t=Rs.getBoundingClientRect();ne.joyId=i.pointerId,ne.joyOriginX=t.left+t.width*.5,ne.joyOriginY=t.top+t.height*.5;try{Rs.setPointerCapture(i.pointerId)}catch{}Md(i.clientX,i.clientY)});Rs.addEventListener("pointermove",i=>{i.pointerId===ne.joyId&&(i.preventDefault(),Md(i.clientX,i.clientY))});const yd=i=>{i.pointerId===ne.joyId&&(ne.joyId=null,ne.joyX=0,ne.joyY=0,Ur.style.transform="")};Rs.addEventListener("pointerup",yd);Rs.addEventListener("pointercancel",yd);Ln.addEventListener("pointerdown",i=>{!Le||C.phase!=="playing"||ne.lookId!==null||(i.preventDefault(),ne.lookId=i.pointerId,ne.lookLastX=i.clientX,ne.lookLastY=i.clientY)});window.addEventListener("pointermove",i=>{if(!Le||i.pointerId!==ne.lookId||C.phase!=="playing")return;const t=i.clientX-ne.lookLastX,e=i.clientY-ne.lookLastY;if(ne.lookLastX=i.clientX,ne.lookLastY=i.clientY,Math.abs(t)>160||Math.abs(e)>160)return;const n=.0044*Lt.sensitivity,s=Lt.invertY?-1:1;C.targetYaw-=t*n,C.targetPitch-=e*n*s,C.targetPitch=Math.max(-1.42,Math.min(1.42,C.targetPitch))});const Sd=i=>{i.pointerId===ne.lookId&&(ne.lookId=null)};window.addEventListener("pointerup",Sd);window.addEventListener("pointercancel",Sd);const ts=(i,t)=>{i.addEventListener("pointerdown",e=>{C.phase==="playing"&&(e.preventDefault(),e.stopPropagation(),t(),Da())})};ts(m_,wc);ts(g_,vd);ts(Gl,Ac);ts(sd,Cc);ts(kl,()=>{C.battery>.01?(C.flashlightOn=!C.flashlightOn,re.playFlashlightClick(C.flashlightOn)):re.playFlashlightClick(!1)});ts(ad,()=>{ne.crouch=!ne.crouch,ne.crouch&&(ne.sprint=!1)});ts(rd,()=>{ne.sprint=!ne.sprint,ne.sprint&&(ne.crouch=!1)});window.addEventListener("keydown",i=>{if(i.code==="Escape"){C.phase==="note"?ql():C.phase==="inventory"?Vr():C.phase==="playing"&&wc();return}if((i.code==="KeyI"||i.code==="Tab")&&!i.repeat){if(C.phase==="playing"){i.preventDefault(),vd();return}if(C.phase==="inventory"){i.preventDefault(),Vr();return}}if(ze.add(i.code),C.phase==="note"&&i.code==="KeyE"&&!i.repeat){ql();return}C.phase==="playing"&&(i.code==="KeyQ"&&!i.repeat&&Ac(),i.code==="KeyF"&&!i.repeat&&(C.battery>.01?(C.flashlightOn=!C.flashlightOn,re.playFlashlightClick(C.flashlightOn)):re.playFlashlightClick(!1)),i.code==="KeyE"&&!i.repeat&&Cc())});window.addEventListener("keyup",i=>{ze.delete(i.code)});window.addEventListener("resize",()=>{const i=ks();Gt.aspect=window.innerWidth/window.innerHeight,Gt.updateProjectionMatrix(),We.setPixelRatio(i),We.setSize(window.innerWidth,window.innerHeight),gn&&(gn.setPixelRatio(i),gn.setSize(window.innerWidth,window.innerHeight)),ui&&ui.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),Tc()});let Ea=performance.now();function T_(i,t=null,e=!1){for(const o of Et.lamps){const l=o.bulbMat.uniforms;if(l&&(l.uTime.value=i),e){o.isOn=!1,o.light.intensity=.02,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=0),o.haloMat&&(o.haloMat.opacity=0),o.coneMat&&(o.coneMat.opacity=0);continue}let c=1,h=!1;if(t){const g=Math.hypot(o.pos.x-t.x,o.pos.z-t.z);if(g<4.8)if(g<2.9)h=!0;else{const M=Math.sin(i*47+o.phase)*Math.sin(i*19.3+o.phase*1.7),p=(g-2.9)/1.9;h=M<.35*(1-p),c=.25+.75*p}}if(h){o.isOn=!1,o.light.intensity=.04,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=0),o.haloMat&&(o.haloMat.opacity=0),o.coneMat&&(o.coneMat.opacity=0);continue}if(!o.flicker){o.light.intensity=o.baseIntensity*c,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=c),o.haloMat&&(o.haloMat.opacity=.24*c),o.coneMat&&(o.coneMat.opacity=.09*c),o.isOn=!0;continue}const d=Math.sin(i*9.5+o.phase)*Math.sin(i*23.1+o.phase*.7)*Math.sin(i*3.2+o.phase*1.9)>-.32;o.isOn=d;const f=(.75+.25*Math.sin(i*40+o.phase))*c;o.light.intensity=d?o.baseIntensity*f:.05,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=d?f:0),o.haloMat&&(o.haloMat.opacity=d?.24*f:0),o.coneMat&&(o.coneMat.opacity=d?.09*f:0)}let n=0;dr.length=0;const s=Gt.position.x,a=Gt.position.z,r=(o,l,c,h)=>{if(n>=tu.length)return;const u=o.x-s,d=o.z-a,f=tu[n++];f.pos=o,f.color=l,f.intensity=c,f.distance=h,f.dSq=u*u+d*d,dr.push(f)};for(let o=0;o<Et.lamps.length;o++){const l=Et.lamps[o];l.light.intensity<=.03||r(l.pos,l.light.color,l.light.intensity,l.light.distance)}if(!e&&Et.panelTarget&&Et.panelTarget.panelLight){const o=Et.panelTarget.panelLight;r(o.pos,o.color,o.intensity,o.distance)}if(!e&&Et.valves)for(let o=0;o<Et.valves.length;o++){const l=Et.valves[o].light;r(l.pos,l.color,l.intensity,l.distance)}dr.sort((o,l)=>o.dSq-l.dSq);for(let o=0;o<Qh.length;o++){const l=Qh[o],c=dr[o];if(c&&c.dSq<256){const h=Math.sqrt(c.dSq),u=h>11?Math.max(0,1-(h-11)/5):1;l.position.copy(c.pos),l.color.copy(c.color),l.distance=c.distance,l.intensity=c.intensity*u}else l.intensity=0}}function ru(i,t){C.flashlightOn&&C.battery>0&&(C.battery=Math.max(0,C.battery-i*.0085),C.battery===0&&(C.flashlightOn=!1,re.playFlashlightClick(!1)),pd());let e=C.flashlightOn?15.5:0;C.flashlightOn&&C.battery<.22&&(e=Math.sin(t*38)*Math.sin(t*13.7)>-.25?9.6*(.4+C.battery*2.5):.45);let n=0;if(C.flashlightOn&&Br<5.5){const a=Math.pow(1-Br/5.5,1.35);Math.sin(t*53)*Math.sin(t*17.9+.8)<-.55+a*.72?e*=.08:e*=1-a*.48*Math.abs(Math.sin(t*31)),n=a*.04}Me.intensity=e,Sa.intensity=C.flashlightOn?Math.min(.95,e*.055+.16):.26,Gt.getWorldDirection(cn);const s=1-Math.exp(-15*i);ba.lerp(cn,s).normalize(),An.crossVectors(cn,ud).normalize(),ws.copy(Gt.position).addScaledVector(An,.16),ws.y-=.12,n>0&&(ws.x+=Math.sin(t*61)*n,ws.y+=Math.cos(t*47)*n*.6),Me.position.copy(ws),C.flashlightOn?Sa.position.copy(Gt.position).addScaledVector(ba,.65):Sa.position.copy(Gt.position),nu.copy(ws).addScaledVector(ba,6),Zi.position.copy(nu)}function bd(i){if(requestAnimationFrame(bd),!hd||Lt.fps60&&i-Ea<15.8)return;const t=Math.min(.05,(i-Ea)*.001);Ea=i;const e=i*.001;if(T_(e,C.phase==="playing"?He.pos:null,C.phase==="jumpscare"&&C.scareTimer>.18),C.phase==="menu"&&!C.hasStarted){C.menuOrbit+=t*.12;const n=Et.spawnPlayer;Gt.position.set(n.x+Math.sin(C.menuOrbit)*.16,1.66+Math.sin(C.menuOrbit*1.9)*.025,n.z+.15+Math.cos(C.menuOrbit*.8)*.14),Gt.rotation.set(-.02+Math.sin(C.menuOrbit*1.1)*.025,n.yaw+.18+Math.sin(C.menuOrbit*.55)*.16,0),hi.style.opacity="0.50",Xl="0.50",ru(t,e),Lt.dust&&Ci.update(t,e,Gt,Gt.position,C.flashlightOn,Me.intensity,Me.position,ba,Et.lamps),Yi();return}if(C.phase==="transition"){C.transitionTimer+=t,C.transitionTimer>=3.4&&(dd(C.nextStage,!0),Zr.classList.add("hidden"),C.phase="playing",Vn.classList.remove("hidden"),Fa());return}if(C.phase==="jumpscare"){C.scareTimer+=t;const n=1.65,s=C.scareTimer,a=Math.min(1,s/n);let r=C.scareBasePos.y,o=0,l=0,c=0,h=0;if(s<.24){const p=s/.24;l=p*.26,r=C.scareBasePos.y-p*.2,o=p*.38,c=Math.sin(e*52)*.12*(1-p*.4)+p*.35,h=p*.28,Gt.fov=72-p*8}else if(s<.85){const p=Math.min(1,(s-.24)/.38),m=Math.pow(p,2.2),v=s>.62?Math.sin((s-.62)*20)*Math.exp(-(s-.62)*8)*.075:0;l=.26+m*.46,r=C.scareBasePos.y-.2-m*(C.scareBasePos.y-.26)+v,o=.38+m*.96,c=.35-m*.12,h=.28-m*.4,Gt.fov=64+m*16}else{const p=(s-.85)/(n-.85);l=.72+p*.04,r=.26,o=1.34+Math.sin(e*2.5)*.025,c=.23,h=-.12,Gt.fov=80+p*6}An.crossVectors(C.scareFwd,ud).normalize(),Gt.position.set(C.scareBasePos.x-C.scareFwd.x*l,r,C.scareBasePos.z-C.scareFwd.z*l);const u=C.scareBasePos.x+C.scareFwd.x*2.2+An.x*Math.sin(c)*1.1,d=C.scareBasePos.z+C.scareFwd.z*2.2+An.z*Math.sin(c)*1.1;Gt.lookAt(u,Math.max(.28,r+h),d),Gt.rotation.z+=o,Gt.updateProjectionMatrix();const f=a<.42?1:Math.max(0,1-(a-.42)/.42),g=Math.sin(e*48)*Math.sin(e*19)>-.15?1:.06;Me.position.set(Gt.position.x+An.x*.42,.14,Gt.position.z+An.z*.42),Zi.position.set(u,.25,d),Me.intensity=3.8*f*g,Sa.intensity=.16*f;const M=s>.78?Math.min(1,(s-.78)/.8):0;hi.style.background=`radial-gradient(circle at center, rgba(0, 0, 0, ${(M*.99).toFixed(2)}) ${Math.max(0,28-M*28)}%, rgba(28, 3, 3, 0.97) ${Math.max(12,78-M*66)}%)`,hi.style.opacity="1",s>=n&&(Gt.fov=72,Gt.updateProjectionMatrix(),_d("caught")),Yi();return}if(C.phase==="playing"){C.elapsed+=t;const n=1-Math.exp(-19*t);C.yaw+=(C.targetYaw-C.yaw)*n,C.pitch+=(C.targetPitch-C.pitch)*n;const s=(ze.has("KeyW")||ze.has("ArrowUp")?1:0)-(ze.has("KeyS")||ze.has("ArrowDown")?1:0),a=(ze.has("KeyD")||ze.has("ArrowRight")?1:0)-(ze.has("KeyA")||ze.has("ArrowLeft")?1:0),r=Math.max(-1,Math.min(1,s-ne.joyY)),o=Math.max(-1,Math.min(1,a+ne.joyX)),l=Math.min(1,Math.hypot(r,o)),c=l>.04;C.crouching=ze.has("KeyC")||ze.has("ControlLeft")||ze.has("ControlRight")||ne.crouch,C.crouching!==C.wasCrouching&&(C.wasCrouching=C.crouching,e-C.lastCrouchSound>.28&&(C.lastCrouchSound=e,re.playCrouch(C.crouching)));const h=C.crouching?-.018:0;C.crouchDipPitch+=(h-C.crouchDipPitch)*(1-Math.exp(-8*t));const u=(ze.has("ShiftLeft")||ze.has("ShiftRight")||ne.sprint)&&!C.crouching&&c;C.sprinting=u&&C.stamina>.05,C.sprinting?C.stamina=Math.max(0,C.stamina-t*.3):C.stamina=Math.min(1,C.stamina+t*(c?.11:.24));const d=(C.crouching?1.8:C.sprinting?4.55:2.98)*l;if(cn.set(-Math.sin(C.yaw),0,-Math.cos(C.yaw)),An.set(Math.cos(C.yaw),0,-Math.sin(C.yaw)),c){const $=Math.hypot(r,o),ht=(cn.x*r+An.x*o)/$,ot=(cn.z*r+An.z*o)/$;C.pos.x+=ht*d*t,C.pos.z+=ot*d*t,au(C.pos,.26)}const p=((C.crouching?1.04:1.66)-C.eyeHeight)*49-C.crouchVel*14;C.crouchVel+=p*t,C.eyeHeight+=C.crouchVel*t,wi.updatePlayer(C.pos,C.crouching),wi.step(t),wi.resolvePlayerAgainstBodies(C.pos,.26),au(C.pos,.26);const m=c?1:0;if(C.bobBlend+=(m-C.bobBlend)*Math.min(1,t*7),c){const $=C.crouching?4.6:C.sprinting?8.8:6.4;C.bobTime+=t*$;const ht=Math.sin(C.bobTime)>=0?1:-1;if(ht!==C.lastBobSign){C.lastBobSign=ht;const ot=__(C.pos.x,C.pos.z);re.playFootstep(ot,C.sprinting,C.crouching),(C.sprinting||ot)&&(He.hearNoise(C.pos,C.sprinting?1.25:.68),Or(C.pos,C.sprinting?6.5:4.6,C.sprinting?1.95:1.45))}}const v=C.crouching?.012:C.sprinting?.026:.017,T=Math.sin(C.bobTime*2)*v*C.bobBlend+Math.sin(e*1.4)*.008,y=Math.cos(C.bobTime)*v*.55*C.bobBlend;if(Et.elevatorTarget.open&&Et.elevatorTarget.openProgress<1&&(Et.elevatorTarget.openProgress=Math.min(1,Et.elevatorTarget.openProgress+t*.48),Et.elevatorTarget.mesh.position.y=Et.elevatorTarget.baseY+Et.elevatorTarget.openProgress*2.55),Et.valves)for(const $ of Et.valves)$.turned&&$.turnProgress<1&&($.turnProgress=Math.min(1,$.turnProgress+t*.72),$.wheel.rotation.z=$.turnProgress*Math.PI*2.5);if(Et.sensors)for(const $ of Et.sensors)$.cooldown>0&&($.cooldown=Math.max(0,$.cooldown-t)),$.alertTimer>0&&($.alertTimer=Math.max(0,$.alertTimer-t),$.alertTimer===0&&$.ledMat.color.setHex(5208136));const A=He.update(t,C.pos,{flashlightOn:C.flashlightOn,crouching:C.crouching,fusesInstalled:C.stage===1?C.fusesInstalled:Et.valves.filter($=>$.turned).length+1},re);if(Br=A.dist,wi.applyAnomalyPush(He.pos,A.mode==="chase"?1.4:.75),C.spawnGrace>0&&(C.spawnGrace=Math.max(0,C.spawnGrace-t)),C.spawnGrace<=0&&A.dist<2.2){if(C.threatCharge=Math.min(1,C.threatCharge+t*(A.dist<1.15?1.85:.95)),C.threatCharge>=1){y_(),Yi();return}}else C.threatCharge>0&&(C.threatCharge=Math.max(0,C.threatCharge-t*.75));const S=Math.max(0,Math.min(1,1-(A.dist-1.8)/11)),E=Math.max(0,Math.min(1,1-(A.dist-1.5)/7.5));if(A.stepped&&A.dist<8.5){const $=Math.pow(1-A.dist/8.5,1.9);C.stompShake=Math.min(.7,C.stompShake+$*(A.lunging?.62:.36)),C.stompSign*=-1}C.stompShake*=Math.exp(-6.5*t),A.mode==="chase"&&C.prevEntityMode!=="chase"&&A.dist<10&&(C.stompShake=Math.min(.65,C.stompShake+.45),C.heartPulse=.85),C.prevEntityMode=A.mode;const x=E>0?Math.pow(E,1.5)*(A.lunging?1.45:1):0,w=x*(Math.sin(e*3.8)*.014+Math.sin(e*9.3)*.005),R=x*(Math.sin(e*5.9+1.1)*.011+Math.cos(e*10.7)*.004),L=x*Math.sin(e*2.6)*.028,I=-C.stompShake*.042,G=C.stompShake*C.stompSign*.022,W=-C.stompShake*.016;C.heartPulse*=Math.exp(-5.5*t);const F=A.mode==="chase"?-3*E:0,B=C.heartPulse*1.4*E,k=(C.sprinting?76:C.crouching?70:72)+F+B;Math.abs(Gt.fov-k)>.04&&(Gt.fov+=(k-Gt.fov)*Math.min(1,t*6.5),Gt.updateProjectionMatrix()),Gt.position.set(C.pos.x+An.x*(y+w),C.eyeHeight+T+R+I,C.pos.z+An.z*(y+w)),Gt.rotation.set(C.pitch+C.crouchDipPitch+R*1.2+W,C.yaw+w*.9,-y*.08+L+G);const q=.54+S*.36+(1-C.stamina)*.12+C.heartPulse*.12+C.threatCharge*.25;if(C.threatCharge>.02||S>.45){const $=Math.min(.88,C.threatCharge*.78+Math.max(0,S-.45)*.35);su(`radial-gradient(circle at center, transparent 36%, rgba(110, 18, 16, ${$.toFixed(2)}) 100%)`)}else su("");v_(Math.min(.96,q));const J=S_();C.activeTarget=J,J?(Wh.classList.add("active"),Vo.textContent=b_(J),Vo.classList.remove("hidden")):(Wh.classList.remove("active"),Vo.classList.add("hidden")),Le&&Da(),ru(t,e),Lt.dust&&Ci.update(t,e,Gt,C.pos,C.flashlightOn,Me.intensity,Me.position,ba,Et.lamps),re.updateListener(Gt);const tt=re.update(t,{paused:!1,ended:!1,playerPos:C.pos,entityPos:He.pos,entityDist:A.dist,entityMode:A.mode,entityMoving:He.moving,entityStepped:A.stepped,stamina:C.stamina});tt>0&&(C.heartPulse=Math.max(C.heartPulse,tt*.85))}Yi()}const Vi=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0))),ri=(i,t)=>{kh&&(kh.style.width=`${i}%`),Hh&&(Hh.textContent=t)};async function E_(){ri(6,"Звуковые буферы");const i=re.prewarm();ri(12,"Освещение и среда"),await Vi();const t=new Dl(We);Ae.environment=t.fromScene(new pv,.06).texture,Ae.environmentIntensity=.06,t.dispose(),Me.map=Rv(),ri(28,"Текстуры стен"),await Vi(),yc(),ri(48,"Текстуры пола и потолка"),await Vi(),Hu(),Wu(),ri(66,"Текстуры материалов"),await Vi(),yr([70,68,63]),Cs(0),Cs(1),Cs(2),qu(),Lr("olive"),Lr("red"),Xu(),Yu(),$u(),Zu(),Ku(),ri(80,"Геометрия уровня"),await Vi(),Et=Ju(Ae,1),ri(90,"Физика и частицы"),await Vi(),He=new kv(Ae,Et.spawnEntity,Et.patrolTiles),Ci=new Hv(Ae,Le?90:220),Ci.points&&(Ci.points.visible=Lt.dust),wi.loadLevelPhysics(Et.wallBoxes,Et.physicsSpecs),C.pos.set(Et.spawnPlayer.x,1.66,Et.spawnPlayer.z),C.yaw=Et.spawnPlayer.yaw,C.targetYaw=Et.spawnPlayer.yaw,ri(96,"Компиляция шейдеров"),await Vi(),We.compile(Ae,Gt),await i,Ea=performance.now(),ri(100,"Готово"),hd=!0,zo&&(zo.classList.add("is-fading-out"),setTimeout(()=>zo.classList.add("hidden"),280));const e=new URLSearchParams(window.location.search).get("shot");e?(Ns.classList.add("hidden"),la&&la.classList.add("hidden"),Vn.classList.toggle("hidden",e==="scare"),hi.style.opacity=e==="scare"?"0.52":"0.14",cd.intensity=1.4,Ae.environmentIntensity=.8,We.toneMappingExposure=1.45,Ae.fog.density=.055,C.hasStarted=!0,C.phase="paused",window.__block4Playing=!1,e==="corridor"?(Gt.position.set(1.2*3.6,1.62,1*3.6),Gt.lookAt(3.6*3.6,1.4,1*3.6),Me.position.copy(Gt.position),Zi.position.set(3.6*3.6,1.3,1*3.6),Me.intensity=18,Yi()):e==="props"?(Gt.position.set(1*3.6+.9,1.48,2*3.6-.5),Gt.lookAt(1*3.6-.9,.58,2*3.6+1),Me.position.copy(Gt.position),Zi.position.set(1*3.6-.9,.58,2*3.6+1),Me.intensity=18,Yi()):e==="scare"&&(Gt.position.set(6*3.6,.28,5*3.6+2.1),Gt.lookAt(6*3.6+.6,.4,5*3.6),Gt.rotation.z+=1.28,Me.position.set(Gt.position.x+.45,.14,Gt.position.z),Zi.position.set(6*3.6+.6,.35,5*3.6),Me.intensity=5.5,hi.style.background="radial-gradient(circle at center, rgba(0,0,0,0.35) 18%, rgba(28,3,3,0.92) 85%)",hi.style.opacity="0.9",Yi())):!Lt.calibrated&&la?la.classList.remove("hidden"):Ns.classList.remove("hidden"),requestAnimationFrame(bd)}E_();
