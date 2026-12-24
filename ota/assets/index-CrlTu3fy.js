(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ql="184",Td=0,Uc=1,Ed=2,ca=1,wd=2,aa=3,Li=0,un=1,$n=2,Jn=0,Ki=1,qi=2,Fc=3,Nc=4,Ad=5,Wi=100,Cd=101,Rd=102,Pd=103,Ld=104,Id=200,Dd=201,Ud=202,Fd=203,Ho=204,Wo=205,Nd=206,Bd=207,Od=208,zd=209,Vd=210,Gd=211,kd=212,Hd=213,Wd=214,Xo=0,qo=1,Yo=2,Ps=3,$o=4,Zo=5,Ko=6,Jo=7,Yl=0,Xd=1,qd=2,jn=0,$l=1,Zl=2,Kl=3,Gr=4,Jl=5,jl=6,Ql=7,ru=300,ji=301,Ls=302,Kr=303,Jr=304,kr=306,ba=1e3,On=1001,jo=1002,tn=1003,Yd=1004,Da=1005,rn=1006,jr=1007,Yi=1008,Tn=1009,ou=1010,lu=1011,Ta=1012,tc=1013,Qn=1014,zn=1015,En=1016,ec=1017,nc=1018,Ea=1020,cu=35902,hu=35899,uu=1021,du=1022,Vn=1023,fi=1026,$i=1027,ic=1028,sc=1029,Qi=1030,ac=1031,rc=1033,ur=33776,dr=33777,fr=33778,pr=33779,Qo=35840,tl=35841,el=35842,nl=35843,il=36196,sl=37492,al=37496,rl=37488,ol=37489,_r=37490,ll=37491,cl=37808,hl=37809,ul=37810,dl=37811,fl=37812,pl=37813,ml=37814,gl=37815,xl=37816,vl=37817,_l=37818,Ml=37819,yl=37820,Sl=37821,bl=36492,Tl=36494,El=36495,wl=36283,Al=36284,Mr=36285,Cl=36286,$d=3200,yr=0,Zd=1,li="",qe="srgb",Sr="srgb-linear",br="linear",ve="srgb",os=7680,Bc=519,Kd=512,Jd=513,jd=514,oc=515,Qd=516,tf=517,lc=518,ef=519,Rl=35044,Oc="300 es",Kn=2e3,wa=2001;function nf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){const i=Tr("canvas");return i.style.display="block",i}const zc={};function Er(...i){const t="THREE."+i.shift();console.log(t,...i)}function fu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=fu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function de(...i){i=fu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pl(...i){const t=i.join(" ");t in zc||(zc[t]=!0,Kt(...i))}function af(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const rf={[Xo]:qo,[Yo]:Ko,[$o]:Jo,[Ps]:Zo,[qo]:Xo,[Ko]:Yo,[Jo]:$o,[Zo]:Ps};class ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qr=Math.PI/180,wr=180/Math.PI;function Ri(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function of(i,t){return(i%t+t)%t}function to(i,t,e){return(1-e)*i+e*t}function Zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Cc=class Cc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cc.prototype.isVector2=!0;let wt=Cc;class ci{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3],h=a[r+0],f=a[r+1],g=a[r+2],M=a[r+3];if(u!==M||l!==h||c!==f||d!==g){let p=l*h+c*f+d*g+u*M;p<0&&(h=-h,f=-f,g=-g,M=-M,p=-p);let m=1-o;if(p<.9995){const v=Math.acos(p),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+h*o,c=c*m+f*o,d=d*m+g*o,u=u*m+M*o}else{l=l*m+h*o,c=c*m+f*o,d=d*m+g*o,u=u*m+M*o;const v=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=v,c*=v,d*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=a[r],h=a[r+1],f=a[r+2],g=a[r+3];return t[e]=o*g+d*u+l*f-c*h,t[e+1]=l*g+d*h+c*u-o*f,t[e+2]=c*g+d*f+o*h-l*u,t[e+3]=d*g-o*u-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),u=o(a/2),h=l(n/2),f=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"YZX":this._x=h*d*u+c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u-h*f*g;break;case"XZY":this._x=h*d*u-c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u+h*f*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],d=e[6],u=e[10],h=n+o+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(d-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-s*o,this._w=r*d-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Rc=class Rc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),d=2*(o*e-a*s),u=2*(a*n-r*e);return this.x=e+l*c+r*u-o*d,this.y=n+l*d+o*c-a*u,this.z=s+l*u+a*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rc.prototype.isVector3=!0;let U=Rc;const eo=new U,Vc=new ci,Pc=class Pc{constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],f=n[5],g=n[8],M=s[0],p=s[3],m=s[6],v=s[1],T=s[4],y=s[7],A=s[2],b=s[5],w=s[8];return a[0]=r*M+o*v+l*A,a[3]=r*p+o*T+l*b,a[6]=r*m+o*y+l*w,a[1]=c*M+d*v+u*A,a[4]=c*p+d*T+u*b,a[7]=c*m+d*y+u*w,a[2]=h*M+f*v+g*A,a[5]=h*p+f*T+g*b,a[8]=h*m+f*y+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*o*c-n*a*d+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=d*r-o*c,h=o*l-d*a,f=c*a-r*l,g=e*u+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return t[0]=u*M,t[1]=(s*c-d*n)*M,t[2]=(o*n-s*r)*M,t[3]=h*M,t[4]=(d*e-s*l)*M,t[5]=(s*a-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(r*e-n*a)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(no.makeScale(t,e)),this}rotate(t){return this.premultiply(no.makeRotation(-t)),this}translate(t,e){return this.premultiply(no.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Pc.prototype.isMatrix3=!0;let ee=Pc;const no=new ee,Gc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lf(){const i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ve&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ve&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Pl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Pl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:t,whitePoint:n,transfer:br,toXYZ:Gc,fromXYZ:kc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Gc,fromXYZ:kc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}const oe=lf();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ls;class cf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=Tr("canvas")),ls.width=t.width,ls.height=t.height;const s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Tr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=hi(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hf=0;class cc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(io(s[r].image)):a.push(io(s[r]))}else a=io(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}let uf=0;const so=new U;class on extends ts{constructor(t=on.DEFAULT_IMAGE,e=on.DEFAULT_MAPPING,n=On,s=On,a=rn,r=Yi,o=Vn,l=Tn,c=on.DEFAULT_ANISOTROPY,d=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Ri(),this.name="",this.source=new cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ba:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ba:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ru;on.DEFAULT_ANISOTROPY=1;const Lc=class Lc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],g=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+M)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,y=(f+1)/2,A=(m+1)/2,b=(d+h)/4,w=(u+M)/4,x=(g+p)/4;return T>y&&T>A?T<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(T),s=b/n,a=w/n):y>A?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=b/s,a=x/s):A<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),n=w/a,s=x/a),this.set(n,s,a,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-M)*(u-M)+(h-d)*(h-d));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-M)/v,this.z=(h-d)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lc.prototype.isVector4=!0;let Be=Lc;class df extends ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},a=new on(s),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new cc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends df{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class pu extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ff extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vr=class Vr{constructor(t,e,n,s,a,r,o,l,c,d,u,h,f,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,d,u,h,f,g,M,p)}set(t,e,n,s,a,r,o,l,c,d,u,h,f,g,M,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=g,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),a=1/cs.setFromMatrixColumn(t,1).length(),r=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const h=r*d,f=r*u,g=o*d,M=o*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=h-M*c,e[9]=-o*l,e[2]=M-h*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const h=l*d,f=l*u,g=c*d,M=c*u;e[0]=h+M*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*u,e[5]=r*d,e[9]=-o,e[2]=f*o-g,e[6]=M+h*o,e[10]=r*l}else if(t.order==="ZXY"){const h=l*d,f=l*u,g=c*d,M=c*u;e[0]=h-M*o,e[4]=-r*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*d,e[9]=M-h*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const h=r*d,f=r*u,g=o*d,M=o*u;e[0]=l*d,e[4]=g*c-f,e[8]=h*c+M,e[1]=l*u,e[5]=M*c+h,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const h=r*l,f=r*c,g=o*l,M=o*c;e[0]=l*d,e[4]=M-h*u,e[8]=g*u+f,e[1]=u,e[5]=r*d,e[9]=-o*d,e[2]=-c*d,e[6]=f*u+g,e[10]=h-M*u}else if(t.order==="XZY"){const h=r*l,f=r*c,g=o*l,M=o*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=h*u+M,e[5]=r*d,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*d,e[10]=M*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pf,t,mf)}lookAt(t,e,n){const s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Mi.crossVectors(n,Sn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Mi.crossVectors(n,Sn)),Mi.normalize(),Ua.crossVectors(Sn,Mi),s[0]=Mi.x,s[4]=Ua.x,s[8]=Sn.x,s[1]=Mi.y,s[5]=Ua.y,s[9]=Sn.y,s[2]=Mi.z,s[6]=Ua.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],f=n[13],g=n[2],M=n[6],p=n[10],m=n[14],v=n[3],T=n[7],y=n[11],A=n[15],b=s[0],w=s[4],x=s[8],E=s[12],P=s[1],L=s[5],I=s[9],z=s[13],W=s[2],F=s[6],B=s[10],G=s[14],q=s[3],j=s[7],Q=s[11],$=s[15];return a[0]=r*b+o*P+l*W+c*q,a[4]=r*w+o*L+l*F+c*j,a[8]=r*x+o*I+l*B+c*Q,a[12]=r*E+o*z+l*G+c*$,a[1]=d*b+u*P+h*W+f*q,a[5]=d*w+u*L+h*F+f*j,a[9]=d*x+u*I+h*B+f*Q,a[13]=d*E+u*z+h*G+f*$,a[2]=g*b+M*P+p*W+m*q,a[6]=g*w+M*L+p*F+m*j,a[10]=g*x+M*I+p*B+m*Q,a[14]=g*E+M*z+p*G+m*$,a[3]=v*b+T*P+y*W+A*q,a[7]=v*w+T*L+y*F+A*j,a[11]=v*x+T*I+y*B+A*Q,a[15]=v*E+T*z+y*G+A*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],u=t[6],h=t[10],f=t[14],g=t[3],M=t[7],p=t[11],m=t[15],v=l*f-c*h,T=o*f-c*u,y=o*h-l*u,A=r*f-c*d,b=r*h-l*d,w=r*u-o*d;return e*(M*v-p*T+m*y)-n*(g*v-p*A+m*b)+s*(g*T-M*A+m*w)-a*(g*y-M*b+p*w)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=t[9],h=t[10],f=t[11],g=t[12],M=t[13],p=t[14],m=t[15],v=e*o-n*r,T=e*l-s*r,y=e*c-a*r,A=n*l-s*o,b=n*c-a*o,w=s*c-a*l,x=d*M-u*g,E=d*p-h*g,P=d*m-f*g,L=u*p-h*M,I=u*m-f*M,z=h*m-f*p,W=v*z-T*I+y*L+A*P-b*E+w*x;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/W;return t[0]=(o*z-l*I+c*L)*F,t[1]=(s*I-n*z-a*L)*F,t[2]=(M*w-p*b+m*A)*F,t[3]=(h*b-u*w-f*A)*F,t[4]=(l*P-r*z-c*E)*F,t[5]=(e*z-s*P+a*E)*F,t[6]=(p*y-g*w-m*T)*F,t[7]=(d*w-h*y+f*T)*F,t[8]=(r*I-o*P+c*x)*F,t[9]=(n*P-e*I-a*x)*F,t[10]=(g*b-M*y+m*v)*F,t[11]=(u*y-d*b-f*v)*F,t[12]=(o*E-r*L-l*x)*F,t[13]=(e*L-n*E+s*x)*F,t[14]=(M*T-g*A-p*v)*F,t[15]=(d*A-u*T+h*v)*F,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,d=r+r,u=o+o,h=a*c,f=a*d,g=a*u,M=r*d,p=r*u,m=o*u,v=l*c,T=l*d,y=l*u,A=n.x,b=n.y,w=n.z;return s[0]=(1-(M+m))*A,s[1]=(f+y)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(h+m))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(g+T)*w,s[9]=(p-v)*w,s[10]=(1-(h+M))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinant();if(a===0)return n.set(1,1,1),e.identity(),this;let r=cs.set(s[0],s[1],s[2]).length();const o=cs.set(s[4],s[5],s[6]).length(),l=cs.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Fn.copy(this);const c=1/r,d=1/o,u=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=d,Fn.elements[5]*=d,Fn.elements[6]*=d,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,e.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=Kn,l=!1){const c=this.elements,d=2*a/(e-t),u=2*a/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s);let g,M;if(l)g=a/(r-a),M=r*a/(r-a);else if(o===Kn)g=-(r+a)/(r-a),M=-2*r*a/(r-a);else if(o===wa)g=-r/(r-a),M=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Kn,l=!1){const c=this.elements,d=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,M;if(l)g=1/(r-a),M=r/(r-a);else if(o===Kn)g=-2/(r-a),M=-(r+a)/(r-a);else if(o===wa)g=-1/(r-a),M=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Vr.prototype.isMatrix4=!0;let pe=Vr;const cs=new U,Fn=new pe,pf=new U(0,0,0),mf=new U(1,1,1),Mi=new U,Ua=new U,Sn=new U,Hc=new pe,Wc=new ci;class vn{constructor(t=0,e=0,n=0,s=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class mu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gf=0;const Xc=new U,hs=new ci,ni=new pe,Fa=new U,$s=new U,xf=new U,vf=new ci,qc=new U(1,0,0),Yc=new U(0,1,0),$c=new U(0,0,1),Zc={type:"added"},_f={type:"removed"},us={type:"childadded",child:null},ao={type:"childremoved",child:null};class Ge extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new U,e=new vn,n=new ci,s=new U(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ee}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(Yc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Xc.copy(t).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(Yc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt($s,Fa,this.up):ni.lookAt(Fa,$s,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ni),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zc),us.child=t,this.dispatchEvent(us),us.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_f),ao.child=t,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zc),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),u=r(t.shapes),h=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ge.DEFAULT_UP=new U(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qe extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mf={type:"move"};class ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const M of t.hand.values()){const p=e.getJointPose(M,n),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Na={h:0,s:0,l:0};function oo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=of(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=oo(r,a,t+1/3),this.g=oo(r,a,t),this.b=oo(r,a,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(a){a!==void 0&&parseFloat(a)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const n=gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return oe.workingToColorSpace(an.copy(this),t),Math.round(re(an.r*255,0,255))*65536+Math.round(re(an.g*255,0,255))*256+Math.round(re(an.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(an.copy(this),e);const n=an.r,s=an.g,a=an.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=d<=.5?u/(r+o):u/(2-r-o),r){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=qe){oe.workingToColorSpace(an.copy(this),t);const e=an.r,n=an.g,s=an.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Na);const n=to(yi.h,Na.h,e),s=to(yi.s,Na.s,e),a=to(yi.l,Na.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new $t;$t.NAMES=gu;class hc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new hc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class xu extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Nn=new U,ii=new U,lo=new U,si=new U,ds=new U,fs=new U,Kc=new U,co=new U,ho=new U,uo=new U,fo=new Be,po=new Be,mo=new Be;class In{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Nn.subVectors(s,e),ii.subVectors(n,e),lo.subVectors(t,e);const r=Nn.dot(Nn),o=Nn.dot(ii),l=Nn.dot(lo),c=ii.dot(ii),d=ii.dot(lo),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const h=1/u,f=(c*l-o*d)*h,g=(r*d-o*l)*h;return a.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,si.x),l.addScaledVector(r,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(t,e),po.fromBufferAttribute(t,n),mo.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(fo,a.x),r.addScaledVector(po,a.y),r.addScaledVector(mo,a.z),r}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),ii.subVectors(t,e),Nn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Nn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return In.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return In.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return In.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return In.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return In.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;ds.subVectors(s,n),fs.subVectors(a,n),co.subVectors(t,n);const l=ds.dot(co),c=fs.dot(co);if(l<=0&&c<=0)return e.copy(n);ho.subVectors(t,s);const d=ds.dot(ho),u=fs.dot(ho);if(d>=0&&u<=d)return e.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(ds,r);uo.subVectors(t,a);const f=ds.dot(uo),g=fs.dot(uo);if(g>=0&&f<=g)return e.copy(a);const M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(fs,o);const p=d*g-f*u;if(p<=0&&u-d>=0&&f-g>=0)return Kc.subVectors(a,s),o=(u-d)/(u-d+(f-g)),e.copy(s).addScaledVector(Kc,o);const m=1/(p+M+h);return r=M*m,o=h*m,e.copy(n).addScaledVector(ds,r).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class es{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Bn):Bn.fromBufferAttribute(a,r),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),Oa.subVectors(this.max,Zs),ps.subVectors(t.a,Zs),ms.subVectors(t.b,Zs),gs.subVectors(t.c,Zs),Si.subVectors(ms,ps),bi.subVectors(gs,ms),Oi.subVectors(ps,gs);let e=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Oi.z,Oi.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Oi.z,0,-Oi.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Oi.y,Oi.x,0];return!go(e,ps,ms,gs,Oa)||(e=[1,0,0,0,1,0,0,0,1],!go(e,ps,ms,gs,Oa))?!1:(za.crossVectors(Si,bi),e=[za.x,za.y,za.z],go(e,ps,ms,gs,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ai=[new U,new U,new U,new U,new U,new U,new U,new U],Bn=new U,Ba=new es,ps=new U,ms=new U,gs=new U,Si=new U,bi=new U,Oi=new U,Zs=new U,Oa=new U,za=new U,zi=new U;function go(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){zi.fromArray(i,a);const o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),d=n.dot(zi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const ke=new U,Va=new wt;let yf=0;class dn extends ts{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),a=ye(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rl&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class vu extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _u extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ue extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Sf=new es,Ks=new U,xo=new U;class Bs{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Sf.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);const e=Ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(xo)),this.expandByPoint(Ks.copy(t.center).sub(xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let bf=0;const Cn=new pe,vo=new Ge,xs=new U,bn=new es,Js=new es,Ke=new U;class en extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nf(t)?_u:vu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new ee().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ue(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];bn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(bn.min,Js.min),bn.expandByPoint(Ke),Ke.addVectors(bn.max,Js.max),bn.expandByPoint(Ke)):(bn.expandByPoint(Js.min),bn.expandByPoint(Js.max))}bn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Ke.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ke.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(t,c),Ke.add(xs)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new U,l[x]=new U;const c=new U,d=new U,u=new U,h=new wt,f=new wt,g=new wt,M=new U,p=new U;function m(x,E,P){c.fromBufferAttribute(n,x),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,P),h.fromBufferAttribute(a,x),f.fromBufferAttribute(a,E),g.fromBufferAttribute(a,P),d.sub(c),u.sub(c),f.sub(h),g.sub(h);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(M.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(L),o[x].add(M),o[E].add(M),o[P].add(M),l[x].add(p),l[E].add(p),l[P].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let x=0,E=v.length;x<E;++x){const P=v[x],L=P.start,I=P.count;for(let z=L,W=L+I;z<W;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const T=new U,y=new U,A=new U,b=new U;function w(x){A.fromBufferAttribute(s,x),b.copy(A);const E=o[x];T.copy(E),T.sub(A.multiplyScalar(A.dot(E))).normalize(),y.crossVectors(b,E);const L=y.dot(l[x])<0?-1:1;r.setXYZW(x,T.x,T.y,T.z,L)}for(let x=0,E=v.length;x<E;++x){const P=v[x],L=P.start,I=P.count;for(let z=L,W=L+I;z<W;z+=3)w(t.getX(z+0)),w(t.getX(z+1)),w(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new U,a=new U,r=new U,o=new U,l=new U,c=new U,d=new U,u=new U;if(t)for(let h=0,f=t.count;h<f;h+=3){const g=t.getX(h+0),M=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,M),r.fromBufferAttribute(e,p),d.subVectors(r,a),u.subVectors(s,a),d.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),a.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),d.subVectors(r,a),u.subVectors(s,a),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let f=0,g=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*d;for(let m=0;m<d;m++)h[g++]=c[f++]}return new dn(h,d,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new en,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const f=c[u];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],u=a[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rl,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new U;class Ar{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),a=ye(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){Er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ar(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Ef=0;class Ii extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Ki,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Wo,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ha extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let vs;const js=new U,_s=new U,Ms=new U,ys=new wt,Qs=new wt,Mu=new pe,Ga=new U,ta=new U,ka=new U,Jc=new wt,_o=new wt,jc=new wt;class mr extends Ge{constructor(t=new ha){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new en;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tf(e,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Ar(n,3,0,!1)),vs.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=vs,this.material=t,this.center=new wt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),Mu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-Ms.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;Ha(Ga.set(-.5,-.5,0),Ms,r,_s,s,a),Ha(ta.set(.5,-.5,0),Ms,r,_s,s,a),Ha(ka.set(.5,.5,0),Ms,r,_s,s,a),Jc.set(0,0),_o.set(1,0),jc.set(1,1);let o=t.ray.intersectTriangle(Ga,ta,ka,!1,js);if(o===null&&(Ha(ta.set(-.5,.5,0),Ms,r,_s,s,a),_o.set(0,1),o=t.ray.intersectTriangle(Ga,ka,ta,!1,js),o===null))return;const l=t.ray.origin.distanceTo(js);l<t.near||l>t.far||e.push({distance:l,point:js.clone(),uv:In.getInterpolation(js,Ga,ta,ka,Jc,_o,jc,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ha(i,t,e,n,s,a){ys.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Qs.x=a*ys.x-s*ys.y,Qs.y=s*ys.x+a*ys.y):Qs.copy(ys),i.copy(t),i.x+=Qs.x,i.y+=Qs.y,i.applyMatrix4(Mu)}const ri=new U,Mo=new U,Wa=new U,Ti=new U,yo=new U,Xa=new U,So=new U;class yu{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mo.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(Mo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Wa),o=Ti.dot(this.direction),l=-Ti.dot(Wa),c=Ti.lengthSq(),d=Math.abs(1-r*r);let u,h,f,g;if(d>0)if(u=r*l-o,h=r*o-l,g=a*d,u>=0)if(h>=-g)if(h<=g){const M=1/d;u*=M,h*=M,f=u*(u+r*h+2*o)+h*(r*u+h+2*l)+c}else h=a,u=Math.max(0,-(r*h+o)),f=-u*u+h*(h+2*l)+c;else h=-a,u=Math.max(0,-(r*h+o)),f=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-r*a+o)),h=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-a,-l),a),f=h*(h+2*l)+c):(u=Math.max(0,-(r*a+o)),h=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+h*(h+2*l)+c);else h=r>0?-a:a,u=Math.max(0,-(r*h+o)),f=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mo).addScaledVector(Wa,h),f}intersectSphere(t,e){ri.subVectors(t.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(a=(t.min.y-h.y)*d,r=(t.max.y-h.y)*d):(a=(t.max.y-h.y)*d,r=(t.min.y-h.y)*d),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,a){yo.subVectors(e,t),Xa.subVectors(n,t),So.crossVectors(yo,Xa);let r=this.direction.dot(So),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ti.subVectors(this.origin,t);const l=o*this.direction.dot(Xa.crossVectors(Ti,Xa));if(l<0)return null;const c=o*this.direction.dot(yo.cross(Ti));if(c<0||l+c>r)return null;const d=-o*Ti.dot(So);return d<0?null:this.at(d/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ln extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qc=new pe,Vi=new yu,qa=new Bs,th=new U,Ya=new U,$a=new U,Za=new U,bo=new U,Ka=new U,eh=new U,Ja=new U;class ut extends Ge{constructor(t=new en,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){Ka.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],u=a[l];d!==0&&(bo.fromBufferAttribute(u,t),r?Ka.addScaledVector(bo,d):Ka.addScaledVector(bo.sub(e),d))}e.add(Ka)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(a),Vi.copy(t.ray).recast(t.near),!(qa.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(qa,th)===null||Vi.origin.distanceToSquared(th)>(t.far-t.near)**2))&&(Qc.copy(a).invert(),Vi.copy(t.ray).applyMatrix4(Qc),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,u=a.attributes.normal,h=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,M=h.length;g<M;g++){const p=h[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,A=T;y<A;y+=3){const b=o.getX(y),w=o.getX(y+1),x=o.getX(y+2);s=ja(this,m,t,n,c,d,u,b,w,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){const v=o.getX(p),T=o.getX(p+1),y=o.getX(p+2);s=ja(this,r,t,n,c,d,u,v,T,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,M=h.length;g<M;g++){const p=h[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,A=T;y<A;y+=3){const b=y,w=y+1,x=y+2;s=ja(this,m,t,n,c,d,u,b,w,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){const v=p,T=p+1,y=p+2;s=ja(this,r,t,n,c,d,u,v,T,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function wf(i,t,e,n,s,a,r,o){let l;if(t.side===un?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Li,o),l===null)return null;Ja.copy(o),Ja.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ja);return c<e.near||c>e.far?null:{distance:c,point:Ja.clone(),object:i}}function ja(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,Ya),i.getVertexPosition(l,$a),i.getVertexPosition(c,Za);const d=wf(i,t,e,n,Ya,$a,Za,eh);if(d){const u=new U;In.getBarycoord(eh,Ya,$a,Za,u),s&&(d.uv=In.getInterpolatedAttribute(s,o,l,c,u,new wt)),a&&(d.uv1=In.getInterpolatedAttribute(a,o,l,c,u,new wt)),r&&(d.normal=In.getInterpolatedAttribute(r,o,l,c,u,new U),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new U,materialIndex:0};In.getNormal(Ya,$a,Za,h.normal),d.face=h,d.barycoord=u}return d}class Su extends on{constructor(t=null,e=1,n=1,s,a,r,o,l,c=tn,d=tn,u,h){super(null,r,o,l,c,d,s,a,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nh extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ss=new pe,ih=new pe,Qa=[],sh=new es,Af=new pe,ea=new ut,na=new Bs;class bu extends ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nh(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Af)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),sh.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(sh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),na.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),t.ray.intersectsSphere(na)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Ss),ih.multiplyMatrices(n,Ss),ea.matrixWorld=ih,ea.raycast(t,Qa);for(let r=0,o=Qa.length;r<o;r++){const l=Qa[r];l.instanceId=a,l.object=this,e.push(l)}Qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Su(new Float32Array(s*this.count),s,this.count,ic,zn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const To=new U,Cf=new U,Rf=new ee;class Hi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=To.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(To),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rf.getNormalMatrix(t),s=this.coplanarPoint(To).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gi=new Bs,Pf=new wt(.5,.5),tr=new U;class uc{constructor(t=new Hi,e=new Hi,n=new Hi,s=new Hi,a=new Hi,r=new Hi){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],u=a[5],h=a[6],f=a[7],g=a[8],M=a[9],p=a[10],m=a[11],v=a[12],T=a[13],y=a[14],A=a[15];if(s[0].setComponents(c-r,f-d,m-g,A-v).normalize(),s[1].setComponents(c+r,f+d,m+g,A+v).normalize(),s[2].setComponents(c+o,f+u,m+M,A+T).normalize(),s[3].setComponents(c-o,f-u,m-M,A-T).normalize(),n)s[4].setComponents(l,h,p,y).normalize(),s[5].setComponents(c-l,f-h,m-p,A-y).normalize();else if(s[4].setComponents(c-l,f-h,m-p,A-y).normalize(),e===Kn)s[5].setComponents(c+l,f+h,m+p,A+y).normalize();else if(e===wa)s[5].setComponents(l,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);const e=Pf.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(tr.x=s.normal.x>0?t.max.x:t.min.x,tr.y=s.normal.y>0?t.max.y:t.min.y,tr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lf extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ah=new pe,Ll=new yu,er=new Bs,nr=new U;class If extends Ge{constructor(t=new en,e=new Lf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(s),er.radius+=a,t.ray.intersectsSphere(er)===!1)return;ah.copy(s).invert(),Ll.copy(t.ray).applyMatrix4(ah);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const h=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=h,M=f;g<M;g++){const p=c.getX(g);nr.fromBufferAttribute(u,p),rh(nr,p,l,s,t,e,this)}}else{const h=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=h,M=f;g<M;g++)nr.fromBufferAttribute(u,g),rh(nr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function rh(i,t,e,n,s,a,r){const o=Ll.distanceSqToPoint(i);if(o<e){const l=new U;Ll.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Tu extends on{constructor(t=[],e=ji,n,s,a,r,o,l,c,d){super(t,e,n,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Di extends on{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Is extends on{constructor(t,e,n=Qn,s,a,r,o=tn,l=tn,c,d=fi,u=1){if(d!==fi&&d!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:u};super(h,s,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Df extends Is{constructor(t,e=Qn,n=ji,s,a,r=tn,o=tn,l,c=fi){const d={width:t,height:t,depth:1},u=[d,d,d,d,d,d];super(t,t,e,n,s,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Eu extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class jt extends en{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],u=[];let h=0,f=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,a,4),g("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(u,2));function g(M,p,m,v,T,y,A,b,w,x,E){const P=y/w,L=A/x,I=y/2,z=A/2,W=b/2,F=w+1,B=x+1;let G=0,q=0;const j=new U;for(let Q=0;Q<B;Q++){const $=Q*L-z;for(let dt=0;dt<F;dt++){const pt=dt*P-I;j[M]=pt*v,j[p]=$*T,j[m]=W,c.push(j.x,j.y,j.z),j[M]=0,j[p]=0,j[m]=b>0?1:-1,d.push(j.x,j.y,j.z),u.push(dt/w),u.push(1-Q/x),G+=1}}for(let Q=0;Q<x;Q++)for(let $=0;$<w;$++){const dt=h+$+F*Q,pt=h+$+F*(Q+1),Dt=h+($+1)+F*(Q+1),Gt=h+($+1)+F*Q;l.push(dt,pt,Gt),l.push(pt,Dt,Gt),q+=6}o.addGroup(f,q,E),f+=q,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ue extends en{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const d=[],u=[],h=[],f=[];let g=0;const M=[],p=n/2;let m=0;v(),r===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(f,2));function v(){const y=new U,A=new U;let b=0;const w=(e-t)/n;for(let x=0;x<=a;x++){const E=[],P=x/a,L=P*(e-t)+t;for(let I=0;I<=s;I++){const z=I/s,W=z*l+o,F=Math.sin(W),B=Math.cos(W);A.x=L*F,A.y=-P*n+p,A.z=L*B,u.push(A.x,A.y,A.z),y.set(F,w,B).normalize(),h.push(y.x,y.y,y.z),f.push(z,1-P),E.push(g++)}M.push(E)}for(let x=0;x<s;x++)for(let E=0;E<a;E++){const P=M[E][x],L=M[E+1][x],I=M[E+1][x+1],z=M[E][x+1];(t>0||E!==0)&&(d.push(P,L,z),b+=3),(e>0||E!==a-1)&&(d.push(L,I,z),b+=3)}c.addGroup(m,b,0),m+=b}function T(y){const A=g,b=new wt,w=new U;let x=0;const E=y===!0?t:e,P=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*P,0),h.push(0,P,0),f.push(.5,.5),g++;const L=g;for(let I=0;I<=s;I++){const W=I/s*l+o,F=Math.cos(W),B=Math.sin(W);w.x=E*B,w.y=p*P,w.z=E*F,u.push(w.x,w.y,w.z),h.push(0,P,0),b.x=F*.5+.5,b.y=B*.5*P+.5,f.push(b.x,b.y),g++}for(let I=0;I<s;I++){const z=A+I,W=L+I;y===!0?d.push(W,W+1,z):d.push(W+1,W,z),x+=3}c.addGroup(m,x,y===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dc extends en{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),c(n),d(),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(a.slice(),3)),this.setAttribute("uv",new Ue(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const T=new U,y=new U,A=new U;for(let b=0;b<e.length;b+=3)f(e[b+0],T),f(e[b+1],y),f(e[b+2],A),l(T,y,A,v)}function l(v,T,y,A){const b=A+1,w=[];for(let x=0;x<=b;x++){w[x]=[];const E=v.clone().lerp(y,x/b),P=T.clone().lerp(y,x/b),L=b-x;for(let I=0;I<=L;I++)I===0&&x===b?w[x][I]=E:w[x][I]=E.clone().lerp(P,I/L)}for(let x=0;x<b;x++)for(let E=0;E<2*(b-x)-1;E++){const P=Math.floor(E/2);E%2===0?(h(w[x][P+1]),h(w[x+1][P]),h(w[x][P])):(h(w[x][P+1]),h(w[x+1][P+1]),h(w[x+1][P]))}}function c(v){const T=new U;for(let y=0;y<a.length;y+=3)T.x=a[y+0],T.y=a[y+1],T.z=a[y+2],T.normalize().multiplyScalar(v),a[y+0]=T.x,a[y+1]=T.y,a[y+2]=T.z}function d(){const v=new U;for(let T=0;T<a.length;T+=3){v.x=a[T+0],v.y=a[T+1],v.z=a[T+2];const y=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;r.push(y,1-A)}g(),u()}function u(){for(let v=0;v<r.length;v+=6){const T=r[v+0],y=r[v+2],A=r[v+4],b=Math.max(T,y,A),w=Math.min(T,y,A);b>.9&&w<.1&&(T<.2&&(r[v+0]+=1),y<.2&&(r[v+2]+=1),A<.2&&(r[v+4]+=1))}}function h(v){a.push(v.x,v.y,v.z)}function f(v,T){const y=v*3;T.x=t[y+0],T.y=t[y+1],T.z=t[y+2]}function g(){const v=new U,T=new U,y=new U,A=new U,b=new wt,w=new wt,x=new wt;for(let E=0,P=0;E<a.length;E+=9,P+=6){v.set(a[E+0],a[E+1],a[E+2]),T.set(a[E+3],a[E+4],a[E+5]),y.set(a[E+6],a[E+7],a[E+8]),b.set(r[P+0],r[P+1]),w.set(r[P+2],r[P+3]),x.set(r[P+4],r[P+5]),A.copy(v).add(T).add(y).divideScalar(3);const L=p(A);M(b,P+0,v,L),M(w,P+2,T,L),M(x,P+4,y,L)}}function M(v,T,y,A){A<0&&v.x===1&&(r[T]=v.x-1),y.x===0&&y.z===0&&(r[T]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.vertices,t.indices,t.radius,t.detail)}}class Hr extends dc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hr(t.radius,t.detail)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const d=n[s],h=n[s+1]-d,f=(r-d)/h;return(s+f)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=e||(r.isVector2?new wt:new U);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,s=[],a=[],r=[],o=new U,l=new pe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new U)}a[0]=new U,r[0]=new U;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(re(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(s[f],a[f])}if(e===!0){let f=Math.acos(re(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let g=1;g<=t;g++)a[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wu extends pi{constructor(t=0,e=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new wt){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*u+this.aX,c=h*u+f*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Uf extends wu{constructor(t,e,n,s,a,r){super(t,e,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function fc(){let i=0,t=0,e=0,n=0;function s(a,r,o,l){i=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,d,u){let h=(r-a)/c-(o-a)/(c+d)+(o-r)/d,f=(o-r)/d-(l-r)/(d+u)+(l-o)/u;h*=d,f*=d,s(r,o,h,f)},calc:function(a){const r=a*a,o=r*a;return i+t*a+e*r+n*o}}}const oh=new U,lh=new U,Eo=new fc,wo=new fc,Ao=new fc;class Au extends pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%a]:(lh.subVectors(s[0],s[1]).add(s[0]),c=lh);const u=s[o%a],h=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:(oh.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=oh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(d),f);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),Eo.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,M,p),wo.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,M,p),Ao.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,M,p)}else this.curveType==="catmullrom"&&(Eo.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),wo.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),Ao.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return n.set(Eo.calc(l),wo.calc(l),Ao.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ch(i,t,e,n,s){const a=(n-t)*.5,r=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+a+r)*l+(-3*e+3*n-2*a-r)*o+a*i+e}function Ff(i,t){const e=1-i;return e*e*t}function Nf(i,t){return 2*(1-i)*i*t}function Bf(i,t){return i*i*t}function ua(i,t,e,n){return Ff(i,t)+Nf(i,e)+Bf(i,n)}function Of(i,t){const e=1-i;return e*e*e*t}function zf(i,t){const e=1-i;return 3*e*e*i*t}function Vf(i,t){return 3*(1-i)*i*i*t}function Gf(i,t){return i*i*i*t}function da(i,t,e,n,s){return Of(i,t)+zf(i,e)+Vf(i,n)+Gf(i,s)}class kf extends pi{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(da(t,s.x,a.x,r.x,o.x),da(t,s.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hf extends pi{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(da(t,s.x,a.x,r.x,o.x),da(t,s.y,a.y,r.y,o.y),da(t,s.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wf extends pi{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xf extends pi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qf extends pi{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(ua(t,s.x,a.x,r.x),ua(t,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cu extends pi{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(ua(t,s.x,a.x,r.x),ua(t,s.y,a.y,r.y),ua(t,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yf extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){const n=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(ch(o,l.x,c.x,d.x,u.x),ch(o,l.y,c.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new wt().fromArray(s))}return this}}var $f=Object.freeze({__proto__:null,ArcCurve:Uf,CatmullRomCurve3:Au,CubicBezierCurve:kf,CubicBezierCurve3:Hf,EllipseCurve:wu,LineCurve:Wf,LineCurve3:Xf,QuadraticBezierCurve:qf,QuadraticBezierCurve3:Cu,SplineCurve:Yf});class Pn extends en{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,u=t/o,h=e/l,f=[],g=[],M=[],p=[];for(let m=0;m<d;m++){const v=m*h-r;for(let T=0;T<c;T++){const y=T*u-a;g.push(y,-v,0),M.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const T=v+c*m,y=v+c*(m+1),A=v+1+c*(m+1),b=v+1+c*m;f.push(T,y,b),f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(M,3)),this.setAttribute("uv",new Ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ds extends en{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],u=[],h=new U,f=new U,g=new U;for(let M=0;M<=n;M++){const p=r+M/n*o;for(let m=0;m<=s;m++){const v=m/s*a;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),g.subVectors(f,h).normalize(),d.push(g.x,g.y,g.z),u.push(m/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){const m=(s+1)*M+p-1,v=(s+1)*(M-1)+p-1,T=(s+1)*(M-1)+p,y=(s+1)*M+p;l.push(m,v,y),l.push(v,T,y)}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class pc extends en{constructor(t=new Cu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new U,l=new U,c=new wt;let d=new U;const u=[],h=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(f,2));function M(){for(let T=0;T<e;T++)p(T);p(a===!1?e:0),v(),m()}function p(T){d=t.getPointAt(T/e,d);const y=r.normals[T],A=r.binormals[T];for(let b=0;b<=s;b++){const w=b/s*Math.PI*2,x=Math.sin(w),E=-Math.cos(w);l.x=E*y.x+x*A.x,l.y=E*y.y+x*A.y,l.z=E*y.z+x*A.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=e;T++)for(let y=1;y<=s;y++){const A=(s+1)*(T-1)+(y-1),b=(s+1)*T+(y-1),w=(s+1)*T+y,x=(s+1)*(T-1)+y;g.push(A,b,x),g.push(b,w,x)}}function v(){for(let T=0;T<=e;T++)for(let y=0;y<=s;y++)c.x=T/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new pc(new $f[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Us(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(hh(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hh(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){const t={};for(let e=0;e<i.length;e++){const n=Us(i[e]);for(const s in n)t[s]=n[s]}return t}function hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ru(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Aa={clone:Us,merge:cn};var Kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Je extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kf,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=Zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Pu extends Je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Te extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jf extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qf extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class tp extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class mc extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class ep extends mc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Co=new pe,uh=new U,dh=new U;class Lu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uc,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(uh),dh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dh),e.updateMatrixWorld(),Co.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Co,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===wa||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ir=new U,sr=new ci,Wn=new U;class Iu extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ir,sr,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ir,sr,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(ir,sr,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ir,sr,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new U,fh=new wt,ph=new wt;class gn extends Iu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,fh,ph),e.subVectors(ph,fh)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class np extends Lu{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=wr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(n!==e.fov||s!==e.aspect||a!==e.far)&&(e.fov=n,e.aspect=s,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ip extends mc{constructor(t,e,n=0,s=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new np}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class sp extends Lu{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}}class gc extends mc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class xc extends Iu{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const bs=-90,Ts=1;class ap extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gn(bs,Ts,t,e);s.layers=this.layers,this.add(s);const a=new gn(bs,Ts,t,e);a.layers=this.layers,this.add(a);const r=new gn(bs,Ts,t,e);r.layers=this.layers,this.add(r);const o=new gn(bs,Ts,t,e);o.layers=this.layers,this.add(o);const l=new gn(bs,Ts,t,e);l.layers=this.layers,this.add(l);const c=new gn(bs,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class rp extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class op{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=lp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function lp(){this._document.hidden===!1&&this.reset()}const Ic=class Ic{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){const a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=s,this}};Ic.prototype.isMatrix2=!0;let mh=Ic;function gh(i,t,e,n){const s=cp(n);switch(e){case uu:return i*t;case ic:return i*t/s.components*s.byteLength;case sc:return i*t/s.components*s.byteLength;case Qi:return i*t*2/s.components*s.byteLength;case ac:return i*t*2/s.components*s.byteLength;case du:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case ur:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:case nl:return Math.max(i,16)*Math.max(t,8)/4;case Qo:case el:return Math.max(i,8)*Math.max(t,8)/2;case il:case sl:case rl:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:case _r:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bl:case Tl:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mr:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cp(i){switch(i){case Tn:case ou:return{byteLength:1,components:1};case Ta:case lu:case En:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case Qn:case tc:case zn:return{byteLength:4,components:1};case cu:case hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ql}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ql);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Du(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function hp(i){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const d=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){const g=u[h],M=u[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++h,u[h]=M)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){const M=u[f];i.bufferSubData(c,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var up=`#ifdef USE_ALPHAHASH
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
}`,ie={alphahash_fragment:up,alphahash_pars_fragment:dp,alphamap_fragment:fp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:xp,aomap_pars_fragment:vp,batching_pars_vertex:_p,batching_vertex:Mp,begin_vertex:yp,beginnormal_vertex:Sp,bsdfs:bp,iridescence_fragment:Tp,bumpmap_pars_fragment:Ep,clipping_planes_fragment:wp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Rp,color_fragment:Pp,color_pars_fragment:Lp,color_pars_vertex:Ip,color_vertex:Dp,common:Up,cube_uv_reflection_fragment:Fp,defaultnormal_vertex:Np,displacementmap_pars_vertex:Bp,displacementmap_vertex:Op,emissivemap_fragment:zp,emissivemap_pars_fragment:Vp,colorspace_fragment:Gp,colorspace_pars_fragment:kp,envmap_fragment:Hp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:Xp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:im,envmap_vertex:Yp,fog_vertex:$p,fog_pars_vertex:Zp,fog_fragment:Kp,fog_pars_fragment:Jp,gradientmap_pars_fragment:jp,lightmap_pars_fragment:Qp,lights_lambert_fragment:tm,lights_lambert_pars_fragment:em,lights_pars_begin:nm,lights_toon_fragment:sm,lights_toon_pars_fragment:am,lights_phong_fragment:rm,lights_phong_pars_fragment:om,lights_physical_fragment:lm,lights_physical_pars_fragment:cm,lights_fragment_begin:hm,lights_fragment_maps:um,lights_fragment_end:dm,lightprobes_pars_fragment:fm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:xm,map_fragment:vm,map_pars_fragment:_m,map_particle_fragment:Mm,map_particle_pars_fragment:ym,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:bm,morphinstance_vertex:Tm,morphcolor_vertex:Em,morphnormal_vertex:wm,morphtarget_pars_vertex:Am,morphtarget_vertex:Cm,normal_fragment_begin:Rm,normal_fragment_maps:Pm,normal_pars_fragment:Lm,normal_pars_vertex:Im,normal_vertex:Dm,normalmap_pars_fragment:Um,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:Om,opaque_fragment:zm,packing:Vm,premultiplied_alpha_fragment:Gm,project_vertex:km,dithering_fragment:Hm,dithering_pars_fragment:Wm,roughnessmap_fragment:Xm,roughnessmap_pars_fragment:qm,shadowmap_pars_fragment:Ym,shadowmap_pars_vertex:$m,shadowmap_vertex:Zm,shadowmask_pars_fragment:Km,skinbase_vertex:Jm,skinning_pars_vertex:jm,skinning_vertex:Qm,skinnormal_vertex:t0,specularmap_fragment:e0,specularmap_pars_fragment:n0,tonemapping_fragment:i0,tonemapping_pars_fragment:s0,transmission_fragment:a0,transmission_pars_fragment:r0,uv_pars_fragment:o0,uv_pars_vertex:l0,uv_vertex:c0,worldpos_vertex:h0,background_vert:u0,background_frag:d0,backgroundCube_vert:f0,backgroundCube_frag:p0,cube_vert:m0,cube_frag:g0,depth_vert:x0,depth_frag:v0,distance_vert:_0,distance_frag:M0,equirect_vert:y0,equirect_frag:S0,linedashed_vert:b0,linedashed_frag:T0,meshbasic_vert:E0,meshbasic_frag:w0,meshlambert_vert:A0,meshlambert_frag:C0,meshmatcap_vert:R0,meshmatcap_frag:P0,meshnormal_vert:L0,meshnormal_frag:I0,meshphong_vert:D0,meshphong_frag:U0,meshphysical_vert:F0,meshphysical_frag:N0,meshtoon_vert:B0,meshtoon_frag:O0,points_vert:z0,points_frag:V0,shadow_vert:G0,shadow_frag:k0,sprite_vert:H0,sprite_frag:W0},Lt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Yn={basic:{uniforms:cn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:cn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:cn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:cn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:cn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:cn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:cn([Lt.points,Lt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:cn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:cn([Lt.common,Lt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:cn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:cn([Lt.sprite,Lt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:cn([Lt.common,Lt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:cn([Lt.lights,Lt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Yn.physical={uniforms:cn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const ar={r:0,b:0,g:0},X0=new pe,Uu=new ee;Uu.set(-1,0,0,0,1,0,0,0,1);function q0(i,t,e,n,s,a){const r=new $t(0);let o=s===!0?0:1,l,c,d=null,u=0,h=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){const y=v.backgroundBlurriness>0;T=t.get(T,y)}return T}function g(v){let T=!1;const y=f(v);y===null?p(r,o):y&&y.isColor&&(p(y,1),T=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(v,T){const y=f(T);y&&(y.isCubeTexture||y.mapping===kr)?(c===void 0&&(c=new ut(new jt(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Us(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uu),c.material.toneMapped=oe.getTransfer(y.colorSpace)!==ve,(d!==y||u!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ut(new Pn(2,2),new Je({name:"BackgroundMaterial",uniforms:Us(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=oe.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,u=y.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,T){v.getRGB(ar,Ru(i)),e.buffers.color.setClear(ar.r,ar.g,ar.b,T,a)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,T=1){r.set(v),o=T,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(r,o)},render:g,addToRenderList:M,dispose:m}}function Y0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let a=s,r=!1;function o(L,I,z,W,F){let B=!1;const G=u(L,W,z,I);a!==G&&(a=G,c(a.object)),B=f(L,W,z,F),B&&g(L,W,z,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,y(L,I,z,W),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function d(L){return i.deleteVertexArray(L)}function u(L,I,z,W){const F=W.wireframe===!0;let B=n[I.id];B===void 0&&(B={},n[I.id]=B);const G=L.isInstancedMesh===!0?L.id:0;let q=B[G];q===void 0&&(q={},B[G]=q);let j=q[z.id];j===void 0&&(j={},q[z.id]=j);let Q=j[F];return Q===void 0&&(Q=h(l()),j[F]=Q),Q}function h(L){const I=[],z=[],W=[];for(let F=0;F<e;F++)I[F]=0,z[F]=0,W[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:W,object:L,attributes:{},index:null}}function f(L,I,z,W){const F=a.attributes,B=I.attributes;let G=0;const q=z.getAttributes();for(const j in q)if(q[j].location>=0){const $=F[j];let dt=B[j];if(dt===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor)),$===void 0||$.attribute!==dt||dt&&$.data!==dt.data)return!0;G++}return a.attributesNum!==G||a.index!==W}function g(L,I,z,W){const F={},B=I.attributes;let G=0;const q=z.getAttributes();for(const j in q)if(q[j].location>=0){let $=B[j];$===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&($=L.instanceColor));const dt={};dt.attribute=$,$&&$.data&&(dt.data=$.data),F[j]=dt,G++}a.attributes=F,a.attributesNum=G,a.index=W}function M(){const L=a.newAttributes;for(let I=0,z=L.length;I<z;I++)L[I]=0}function p(L){m(L,0)}function m(L,I){const z=a.newAttributes,W=a.enabledAttributes,F=a.attributeDivisors;z[L]=1,W[L]===0&&(i.enableVertexAttribArray(L),W[L]=1),F[L]!==I&&(i.vertexAttribDivisor(L,I),F[L]=I)}function v(){const L=a.newAttributes,I=a.enabledAttributes;for(let z=0,W=I.length;z<W;z++)I[z]!==L[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function T(L,I,z,W,F,B,G){G===!0?i.vertexAttribIPointer(L,I,z,F,B):i.vertexAttribPointer(L,I,z,W,F,B)}function y(L,I,z,W){M();const F=W.attributes,B=z.getAttributes(),G=I.defaultAttributeValues;for(const q in B){const j=B[q];if(j.location>=0){let Q=F[q];if(Q===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){const $=Q.normalized,dt=Q.itemSize,pt=t.get(Q);if(pt===void 0)continue;const Dt=pt.buffer,Gt=pt.type,Y=pt.bytesPerElement,lt=Gt===i.INT||Gt===i.UNSIGNED_INT||Q.gpuType===tc;if(Q.isInterleavedBufferAttribute){const ht=Q.data,kt=ht.stride,Xt=Q.offset;if(ht.isInstancedInterleavedBuffer){for(let Ht=0;Ht<j.locationSize;Ht++)m(j.location+Ht,ht.meshPerAttribute);L.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ht=0;Ht<j.locationSize;Ht++)p(j.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let Ht=0;Ht<j.locationSize;Ht++)T(j.location+Ht,dt/j.locationSize,Gt,$,kt*Y,(Xt+dt/j.locationSize*Ht)*Y,lt)}else{if(Q.isInstancedBufferAttribute){for(let ht=0;ht<j.locationSize;ht++)m(j.location+ht,Q.meshPerAttribute);L.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ht=0;ht<j.locationSize;ht++)p(j.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let ht=0;ht<j.locationSize;ht++)T(j.location+ht,dt/j.locationSize,Gt,$,dt*Y,dt/j.locationSize*ht*Y,lt)}}else if(G!==void 0){const $=G[q];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(j.location,$);break;case 3:i.vertexAttrib3fv(j.location,$);break;case 4:i.vertexAttrib4fv(j.location,$);break;default:i.vertexAttrib1fv(j.location,$)}}}}v()}function A(){E();for(const L in n){const I=n[L];for(const z in I){const W=I[z];for(const F in W){const B=W[F];for(const G in B)d(B[G].object),delete B[G];delete W[F]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;const I=n[L.id];for(const z in I){const W=I[z];for(const F in W){const B=W[F];for(const G in B)d(B[G].object),delete B[G];delete W[F]}}delete n[L.id]}function w(L){for(const I in n){const z=n[I];for(const W in z){const F=z[W];if(F[L.id]===void 0)continue;const B=F[L.id];for(const G in B)d(B[G].object),delete B[G];delete F[L.id]}}}function x(L){for(const I in n){const z=n[I],W=L.isInstancedMesh===!0?L.id:0,F=z[W];if(F!==void 0){for(const B in F){const G=F[B];for(const q in G)d(G[q].object),delete G[q];delete F[B]}delete z[W],Object.keys(z).length===0&&delete n[I]}}}function E(){P(),r=!0,a!==s&&(a=s,c(a.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:p,disableUnusedAttributes:v}}function $0(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let f=0;f<d;f++)h+=c[f];e.update(h,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Z0(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==Vn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const x=w===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Tn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==zn&&!x)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(Kt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:A,samples:b}}function K0(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new Hi,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){const g=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||a&&!p)a?d(null):c();else{const v=a?0:n,T=v*4;let y=m.clippingState||null;l.value=y,y=d(g,h,T,f);for(let A=0;A!==T;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,g){const M=u!==null?u.length:0;let p=null;if(M!==0){if(p=l.value,g!==!0||p===null){const m=f+M*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,y=f;T!==M;++T,y+=4)r.copy(u[T]).applyMatrix4(v,o),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}const Ai=4,xh=[.125,.215,.35,.446,.526,.582],Xi=20,J0=256,ia=new xc,vh=new $t;let Ro=null,Po=0,Lo=0,Io=!1;const j0=new U;class Il{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=j0}=a;Ro=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Ro,Po,Lo),this._renderer.xr.enabled=Io,t.scissorTest=!1,Es(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ro=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:En,format:Vn,colorSpace:Sr,depthBuffer:!1},s=_h(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_h(t,e,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Q0(a)),this._blurMaterial=eg(a,t,e),this._ggxMaterial=tg(a,t,e)}return s}_compileMaterial(t){const e=new ut(new en,t);this._renderer.compile(e,ia)}_sceneToCubeUV(t,e,n,s,a){const l=new gn(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(vh),u.toneMapping=jn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ut(new jt,new Ln({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,p=M.material;let m=!1;const v=t.background;v?v.isColor&&(p.color.copy(v),t.background=null,m=!0):(p.color.copy(vh),m=!0);for(let T=0;T<6;T++){const y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[T],a.y,a.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[T],a.z)):(l.up.set(0,c[T],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[T]));const A=this._cubeSize;Es(s,y*A,T>2?A:0,A,A),u.setRenderTarget(s),m&&u.render(M,l),u.render(t,l)}u.toneMapping=f,u.autoClear=h,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ji||t.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());const a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Es(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,ia)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-d*d),h=0+c*1.25,f=u*h,{_lodMax:g}=this,M=this._sizeLods[n],p=3*M*(n>g-Ai?n-g+Ai:0),m=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Es(a,p,m,3*M,2*M),s.setRenderTarget(a),s.render(o,ia),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-n,Es(t,p,m,3*M,2*M),s.setRenderTarget(t),s.render(o,ia)}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&de("blur direction must be either latitudinal or longitudinal!");const d=3,u=this._lodMeshes[s];u.material=c;const h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Xi-1),M=a/g,p=isFinite(a)?1+Math.floor(d*M):Xi;p>Xi&&Kt(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xi}`);const m=[];let v=0;for(let w=0;w<Xi;++w){const x=w/M,E=Math.exp(-x*x/2);m.push(E),w===0?v+=E:w<p&&(v+=2*E)}for(let w=0;w<m.length;w++)m[w]=m[w]/v;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:T}=this;h.dTheta.value=g,h.mipInt.value=T-n;const y=this._sizeLods[s],A=3*y*(s>T-Ai?s-T+Ai:0),b=4*(this._cubeSize-y);Es(e,A,b,3*y,2*y),l.setRenderTarget(e),l.render(u,ia)}}function Q0(i){const t=[],e=[],n=[];let s=i;const a=i-Ai+1+xh.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let l=1/o;r>i-Ai?l=xh[r-i+Ai-1]:r===0&&(l=0),e.push(l);const c=1/(o-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,M=3,p=2,m=1,v=new Float32Array(M*g*f),T=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let b=0;b<f;b++){const w=b%3*2/3-1,x=b>2?0:-1,E=[w,x,0,w+2/3,x,0,w+2/3,x+1,0,w,x,0,w+2/3,x+1,0,w,x+1,0];v.set(E,M*g*b),T.set(h,p*g*b);const P=[b,b,b,b,b,b];y.set(P,m*g*b)}const A=new en;A.setAttribute("position",new dn(v,M)),A.setAttribute("uv",new dn(T,p)),A.setAttribute("faceIndex",new dn(y,m)),n.push(new ut(A,null)),s>Ai&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function _h(i,t,e){const n=new _n(i,t,e);return n.texture.mapping=kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Es(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tg(i,t,e){return new Je({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:J0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Wr(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function eg(i,t,e){const n=new Float32Array(Xi),s=new U(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wr(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Mh(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wr(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function yh(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Wr(){return`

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
	`}class Fu extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Tu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jt(5,5,5),a=new Je({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Jn});a.uniforms.tEquirect.value=e;const r=new ut(s,a),o=e.minFilter;return e.minFilter===Yi&&(e.minFilter=rn),new ap(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}function ng(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?r(h):a(h)}function a(h){if(h&&h.isTexture){const f=h.mapping;if(f===Kr||f===Jr)if(t.has(h)){const g=t.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const M=new Fu(g.height);return M.fromEquirectangularTexture(i,h),t.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture){const f=h.mapping,g=f===Kr||f===Jr,M=f===ji||f===Ls;if(g||M){let p=e.get(h);const m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Il(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const v=h.image;return g&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new Il(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",d),p.texture):null}}}return h}function o(h,f){return f===Kr?h.mapping=ji:f===Jr&&(h.mapping=Ls),h}function l(h){let f=0;const g=6;for(let M=0;M<g;M++)h[M]!==void 0&&f++;return f===g}function c(h){const f=h.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(h){const f=h.target;f.removeEventListener("dispose",d);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ig(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Pl("WebGLRenderer: "+n+" extension not supported."),s}}}function sg(i,t,e,n){const s={},a=new WeakMap;function r(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",r),delete s[h.id];const f=a.get(h);f&&(t.remove(f),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function l(u){const h=u.attributes;for(const f in h)t.update(h[f],i.ARRAY_BUFFER)}function c(u){const h=[],f=u.index,g=u.attributes.position;let M=0;if(g===void 0)return;if(f!==null){const v=f.array;M=f.version;for(let T=0,y=v.length;T<y;T+=3){const A=v[T+0],b=v[T+1],w=v[T+2];h.push(A,b,b,w,w,A)}}else{const v=g.array;M=g.version;for(let T=0,y=v.length/3-1;T<y;T+=3){const A=T+0,b=T+1,w=T+2;h.push(A,b,b,w,w,A)}}const p=new(g.count>=65535?_u:vu)(h,1);p.version=M;const m=a.get(u);m&&t.remove(m),a.set(u,p)}function d(u){const h=a.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function ag(i,t,e){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,h){i.drawElements(n,h,a,u*r),e.update(h,n,1)}function c(u,h,f){f!==0&&(i.drawElementsInstanced(n,h,a,u*r,f),e.update(h,n,f))}function d(u,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,u,0,f);let M=0;for(let p=0;p<f;p++)M+=h[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function rg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:de("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function og(i,t,e){const n=new WeakMap,s=new Be;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let E=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let T=0;f===!0&&(T=1),g===!0&&(T=2),M===!0&&(T=3);let y=o.attributes.position.count*T,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const b=new Float32Array(y*A*4*u),w=new pu(b,y,A,u);w.type=zn,w.needsUpdate=!0;const x=T*4;for(let P=0;P<u;P++){const L=p[P],I=m[P],z=v[P],W=y*A*4*P;for(let F=0;F<L.count;F++){const B=F*x;f===!0&&(s.fromBufferAttribute(L,F),b[W+B+0]=s.x,b[W+B+1]=s.y,b[W+B+2]=s.z,b[W+B+3]=0),g===!0&&(s.fromBufferAttribute(I,F),b[W+B+4]=s.x,b[W+B+5]=s.y,b[W+B+6]=s.z,b[W+B+7]=0),M===!0&&(s.fromBufferAttribute(z,F),b[W+B+8]=s.x,b[W+B+9]=s.y,b[W+B+10]=s.z,b[W+B+11]=z.itemSize===4?s.w:1)}}h={count:u,texture:w,size:new wt(y,A)},n.set(o,h),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function lg(i,t,e,n,s){let a=new WeakMap;function r(c){const d=s.render.frame,u=c.geometry,h=t.get(c,u);if(a.get(h)!==d&&(t.update(h),a.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==d&&(f.update(),a.set(f,d))}return h}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:o}}const cg={[$l]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[Kl]:"CINEON_TONE_MAPPING",[Gr]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};function hg(i,t,e,n,s){const a=new _n(t,e,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new Is(t,e):void 0}),r=new _n(t,e,{type:En,depthBuffer:!1,stencilBuffer:!1}),o=new en;o.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ue([0,2,0,0,2,0],2));const l=new Pu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ut(o,l),d=new xc(-1,1,1,-1,0,1);let u=null,h=null,f=!1,g,M=null,p=[],m=!1;this.setSize=function(v,T){a.setSize(v,T),r.setSize(v,T);for(let y=0;y<p.length;y++){const A=p[y];A.setSize&&A.setSize(v,T)}},this.setEffects=function(v){p=v,m=p.length>0&&p[0].isRenderPass===!0;const T=a.width,y=a.height;for(let A=0;A<p.length;A++){const b=p[A];b.setSize&&b.setSize(T,y)}},this.begin=function(v,T){if(f||v.toneMapping===jn&&p.length===0)return!1;if(M=T,T!==null){const y=T.width,A=T.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return m===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=jn,!0},this.hasRenderPass=function(){return m},this.end=function(v,T){v.toneMapping=g,f=!0;let y=a,A=r;for(let b=0;b<p.length;b++){const w=p[b];if(w.enabled!==!1&&(w.render(v,A,y,T),w.needsSwap!==!1)){const x=y;y=A,A=x}}if(u!==v.outputColorSpace||h!==v.toneMapping){u=v.outputColorSpace,h=v.toneMapping,l.defines={},oe.getTransfer(u)===ve&&(l.defines.SRGB_TRANSFER="");const b=cg[h];b&&(l.defines[b]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(M),v.render(c,d),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),r.dispose(),o.dispose(),l.dispose()}}const Nu=new on,Dl=new Is(1,1),Bu=new pu,Ou=new ff,zu=new Tu,Sh=[],bh=[],Th=new Float32Array(16),Eh=new Float32Array(9),wh=new Float32Array(4);function Os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Sh[s];if(a===void 0&&(a=new Float32Array(s),Sh[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xr(i,t){let e=bh[t];e===void 0&&(e=new Int32Array(t),bh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ug(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;wh.set(n),i.uniformMatrix2fv(this.addr,!1,wh),$e(e,n)}}function gg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Eh.set(n),i.uniformMatrix3fv(this.addr,!1,Eh),$e(e,n)}}function xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Th.set(n),i.uniformMatrix4fv(this.addr,!1,Th),$e(e,n)}}function vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function Sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function wg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Dl.compareFunction=e.isReversedDepthBuffer()?lc:oc,a=Dl):a=Nu,e.setTexture2D(t||a,s)}function Ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ou,s)}function Cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zu,s)}function Rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bu,s)}function Pg(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return _g;case 35668:case 35672:return Mg;case 35669:case 35673:return yg;case 5125:return Sg;case 36294:return bg;case 36295:return Tg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Lg(i,t){i.uniform1fv(this.addr,t)}function Ig(i,t){const e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function Dg(i,t){const e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function Ug(i,t){const e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function Fg(i,t){const e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ng(i,t){const e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bg(i,t){const e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Og(i,t){i.uniform1iv(this.addr,t)}function zg(i,t){i.uniform2iv(this.addr,t)}function Vg(i,t){i.uniform3iv(this.addr,t)}function Gg(i,t){i.uniform4iv(this.addr,t)}function kg(i,t){i.uniform1uiv(this.addr,t)}function Hg(i,t){i.uniform2uiv(this.addr,t)}function Wg(i,t){i.uniform3uiv(this.addr,t)}function Xg(i,t){i.uniform4uiv(this.addr,t)}function qg(i,t,e){const n=this.cache,s=t.length,a=Xr(e,s);Ye(n,a)||(i.uniform1iv(this.addr,a),$e(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Dl:r=Nu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function Yg(i,t,e){const n=this.cache,s=t.length,a=Xr(e,s);Ye(n,a)||(i.uniform1iv(this.addr,a),$e(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Ou,a[r])}function $g(i,t,e){const n=this.cache,s=t.length,a=Xr(e,s);Ye(n,a)||(i.uniform1iv(this.addr,a),$e(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||zu,a[r])}function Zg(i,t,e){const n=this.cache,s=t.length,a=Xr(e,s);Ye(n,a)||(i.uniform1iv(this.addr,a),$e(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Bu,a[r])}function Kg(i){switch(i){case 5126:return Lg;case 35664:return Ig;case 35665:return Dg;case 35666:return Ug;case 35674:return Fg;case 35675:return Ng;case 35676:return Bg;case 5124:case 35670:return Og;case 35667:case 35671:return zg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return kg;case 36294:return Hg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Zg}}class Jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}}class jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}}class Qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function Ah(i,t){i.seq.push(t),i.map[t.id]=t}function tx(i,t,e){const n=i.name,s=n.length;for(Do.lastIndex=0;;){const a=Do.exec(n),r=Do.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Ah(e,c===void 0?new Jg(o,i,t):new jg(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Qg(o),Ah(e,u)),e=u}}}class gr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);tx(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Ch(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ex=37297;let nx=0;function ix(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Rh=new ee;function sx(i){oe._getMatrix(Rh,oe.workingColorSpace,i);const t=`mat3( ${Rh.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case br:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ph(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+ix(i.getShaderSource(t),o)}else return a}function ax(i,t){const e=sx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const rx={[$l]:"Linear",[Zl]:"Reinhard",[Kl]:"Cineon",[Gr]:"ACESFilmic",[jl]:"AgX",[Ql]:"Neutral",[Jl]:"Custom"};function ox(i,t){const e=rx[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const rr=new U;function lx(){oe.getLuminanceCoefficients(rr);const i=rr.x.toFixed(4),t=rr.y.toFixed(4),e=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function hx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ux(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function ra(i){return i!==""}function Lh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ih(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(dx,px)}const fx=new Map;function px(i,t){let e=ie[t];if(e===void 0){const n=fx.get(t);if(n!==void 0)e=ie[n],Kt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ul(e)}const mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dh(i){return i.replace(mx,gx)}function gx(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Uh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const xx={[ca]:"SHADOWMAP_TYPE_PCF",[aa]:"SHADOWMAP_TYPE_VSM"};function vx(i){return xx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _x={[ji]:"ENVMAP_TYPE_CUBE",[Ls]:"ENVMAP_TYPE_CUBE",[kr]:"ENVMAP_TYPE_CUBE_UV"};function Mx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":_x[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const yx={[Ls]:"ENVMAP_MODE_REFRACTION"};function Sx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bx={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[Xd]:"ENVMAP_BLENDING_MIX",[qd]:"ENVMAP_BLENDING_ADD"};function Tx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ex(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wx(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=vx(e),c=Mx(e),d=Sx(e),u=Tx(e),h=Ex(e),f=cx(e),g=hx(a),M=s.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ra).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ra).join(`
`),m.length>0&&(m+=`
`)):(p=[Uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),m=[Uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?ie.tonemapping_pars_fragment:"",e.toneMapping!==jn?ox("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,ax("linearToOutputTexel",e.outputColorSpace),lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),r=Ul(r),r=Lh(r,e),r=Ih(r,e),o=Ul(o),o=Lh(o,e),o=Ih(o,e),r=Dh(r),o=Dh(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const T=v+p+r,y=v+m+o,A=Ch(s,s.VERTEX_SHADER,T),b=Ch(s,s.FRAGMENT_SHADER,y);s.attachShader(M,A),s.attachShader(M,b),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function w(L){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(M)||"",z=s.getShaderInfoLog(A)||"",W=s.getShaderInfoLog(b)||"",F=I.trim(),B=z.trim(),G=W.trim();let q=!0,j=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,A,b);else{const Q=Ph(s,A,"vertex"),$=Ph(s,b,"fragment");de("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+Q+`
`+$)}else F!==""?Kt("WebGLProgram: Program Info Log:",F):(B===""||G==="")&&(j=!1);j&&(L.diagnostics={runnable:q,programLog:F,vertexShader:{log:B,prefix:p},fragmentShader:{log:G,prefix:m}})}s.deleteShader(A),s.deleteShader(b),x=new gr(s,M),E=ux(s,M)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(M,ex)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nx++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=b,this}let Ax=0;class Cx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Rx(t),e.set(t,n)),n}}class Rx{constructor(t){this.id=Ax++,this.code=t,this.usedTimes=0}}function Px(i){return i===Qi||i===_r||i===Mr}function Lx(i,t,e,n,s,a){const r=new mu,o=new Cx,l=new Set,c=[],d=new Map,u=n.logarithmicDepthBuffer;let h=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function M(x,E,P,L,I,z){const W=L.fog,F=I.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||B,G),j=q&&q.mapping===kr?q.image.height:null,Q=f[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&Kt("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));const $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,dt=$!==void 0?$.length:0;let pt=0;F.morphAttributes.position!==void 0&&(pt=1),F.morphAttributes.normal!==void 0&&(pt=2),F.morphAttributes.color!==void 0&&(pt=3);let Dt,Gt,Y,lt;if(Q){const Bt=Yn[Q];Dt=Bt.vertexShader,Gt=Bt.fragmentShader}else Dt=x.vertexShader,Gt=x.fragmentShader,o.update(x),Y=o.getVertexShaderID(x),lt=o.getFragmentShaderID(x);const ht=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),Xt=I.isInstancedMesh===!0,Ht=I.isBatchedMesh===!0,le=!!x.map,Yt=!!x.matcap,se=!!q,_e=!!x.aoMap,ne=!!x.lightMap,Ae=!!x.bumpMap,Me=!!x.normalMap,Ze=!!x.displacementMap,k=!!x.emissiveMap,Le=!!x.metalnessMap,Jt=!!x.roughnessMap,ce=x.anisotropy>0,At=x.clearcoat>0,Pe=x.dispersion>0,R=x.iridescence>0,S=x.sheen>0,X=x.transmission>0,J=ce&&!!x.anisotropyMap,rt=At&&!!x.clearcoatMap,gt=At&&!!x.clearcoatNormalMap,St=At&&!!x.clearcoatRoughnessMap,Z=R&&!!x.iridescenceMap,tt=R&&!!x.iridescenceThicknessMap,at=S&&!!x.sheenColorMap,Ut=S&&!!x.sheenRoughnessMap,bt=!!x.specularMap,xt=!!x.specularColorMap,zt=!!x.specularIntensityMap,Qt=X&&!!x.transmissionMap,he=X&&!!x.thicknessMap,V=!!x.gradientMap,vt=!!x.alphaMap,K=x.alphaTest>0,Rt=!!x.alphaHash,mt=!!x.extensions;let st=jn;x.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(st=i.toneMapping);const Ft={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Dt,fragmentShader:Gt,defines:x.defines,customVertexShaderID:Y,customFragmentShaderID:lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:Ht,batchingColor:Ht&&I._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&I.instanceColor!==null,instancingMorph:Xt&&I.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:le,matcap:Yt,envMap:se,envMapMode:se&&q.mapping,envMapCubeUVHeight:j,aoMap:_e,lightMap:ne,bumpMap:Ae,normalMap:Me,displacementMap:Ze,emissiveMap:k,normalMapObjectSpace:Me&&x.normalMapType===Zd,normalMapTangentSpace:Me&&x.normalMapType===yr,packedNormalMap:Me&&x.normalMapType===yr&&Px(x.normalMap.format),metalnessMap:Le,roughnessMap:Jt,anisotropy:ce,anisotropyMap:J,clearcoat:At,clearcoatMap:rt,clearcoatNormalMap:gt,clearcoatRoughnessMap:St,dispersion:Pe,iridescence:R,iridescenceMap:Z,iridescenceThicknessMap:tt,sheen:S,sheenColorMap:at,sheenRoughnessMap:Ut,specularMap:bt,specularColorMap:xt,specularIntensityMap:zt,transmission:X,transmissionMap:Qt,thicknessMap:he,gradientMap:V,opaque:x.transparent===!1&&x.blending===Ki&&x.alphaToCoverage===!1,alphaMap:vt,alphaTest:K,alphaHash:Rt,combine:x.combine,mapUv:le&&g(x.map.channel),aoMapUv:_e&&g(x.aoMap.channel),lightMapUv:ne&&g(x.lightMap.channel),bumpMapUv:Ae&&g(x.bumpMap.channel),normalMapUv:Me&&g(x.normalMap.channel),displacementMapUv:Ze&&g(x.displacementMap.channel),emissiveMapUv:k&&g(x.emissiveMap.channel),metalnessMapUv:Le&&g(x.metalnessMap.channel),roughnessMapUv:Jt&&g(x.roughnessMap.channel),anisotropyMapUv:J&&g(x.anisotropyMap.channel),clearcoatMapUv:rt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:at&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&g(x.sheenRoughnessMap.channel),specularMapUv:bt&&g(x.specularMap.channel),specularColorMapUv:xt&&g(x.specularColorMap.channel),specularIntensityMapUv:zt&&g(x.specularIntensityMap.channel),transmissionMapUv:Qt&&g(x.transmissionMap.channel),thicknessMapUv:he&&g(x.thicknessMap.channel),alphaMapUv:vt&&g(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Me||ce),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(le||vt),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:kt,skinning:I.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:pt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:le&&x.map.isVideoTexture===!0&&oe.getTransfer(x.map.colorSpace)===ve,decodeVideoTextureEmissive:k&&x.emissiveMap.isVideoTexture===!0&&oe.getTransfer(x.emissiveMap.colorSpace)===ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$n,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:mt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&x.extensions.multiDraw===!0||Ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function p(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)E.push(P),E.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(E,x),v(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function v(x,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),x.push(r.mask)}function T(x){const E=f[x.type];let P;if(E){const L=Yn[E];P=Aa.clone(L.uniforms)}else P=x.uniforms;return P}function y(x,E){let P=d.get(E);return P!==void 0?++P.usedTimes:(P=new wx(i,E,x,s),c.push(P),d.set(E,P)),P}function A(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),d.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function w(){o.dispose()}return{getParameters:M,getProgramCacheKey:p,getUniforms:T,acquireProgram:y,releaseProgram:A,releaseShaderCache:b,programs:c,dispose:w}}function Ix(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Fh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nh(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,M,p,m){let v=i[t];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:r(h),groupOrder:M,renderOrder:h.renderOrder,z:p,group:m},i[t]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=r(h),v.groupOrder=M,v.renderOrder=h.renderOrder,v.z=p,v.group=m),t++,v}function l(h,f,g,M,p,m){const v=o(h,f,g,M,p,m);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):e.push(v)}function c(h,f,g,M,p,m){const v=o(h,f,g,M,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function d(h,f){e.length>1&&e.sort(h||Dx),n.length>1&&n.sort(f||Fh),s.length>1&&s.sort(f||Fh)}function u(){for(let h=t,f=i.length;h<f;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:u,sort:d}}function Ux(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new Nh,i.set(n,[r])):s>=a.length?(r=new Nh,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new $t};break;case"SpotLight":e={position:new U,direction:new U,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Nx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Bx=0;function Ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zx(i){const t=new Fx,e=Nx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const s=new U,a=new pe,r=new pe;function o(c){let d=0,u=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,M=0,p=0,m=0,v=0,T=0,y=0,A=0,b=0,w=0;c.sort(Ox);for(let E=0,P=c.length;E<P;E++){const L=c[E],I=L.color,z=L.intensity,W=L.distance;let F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Qi?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=I.r*z,u+=I.g*z,h+=I.b*z;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],z);w++}else if(L.isDirectionalLight){const B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const G=L.shadow,q=e.get(L);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=L.shadow.matrix,v++}n.directional[f]=B,f++}else if(L.isSpotLight){const B=t.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(I).multiplyScalar(z),B.distance=W,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[M]=B;const G=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,G.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[M]=G.matrix,L.castShadow){const q=e.get(L);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=F,y++}M++}else if(L.isRectAreaLight){const B=t.get(L);B.color.copy(I).multiplyScalar(z),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=B,p++}else if(L.isPointLight){const B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const G=L.shadow,q=e.get(L);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=L.shadow.matrix,T++}n.point[g]=B,g++}else if(L.isHemisphereLight){const B=t.get(L);B.skyColor.copy(L.color).multiplyScalar(z),B.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[m]=B,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const x=n.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==M||x.rectAreaLength!==p||x.hemiLength!==m||x.numDirectionalShadows!==v||x.numPointShadows!==T||x.numSpotShadows!==y||x.numSpotMaps!==A||x.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=M,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,x.directionalLength=f,x.pointLength=g,x.spotLength=M,x.rectAreaLength=p,x.hemiLength=m,x.numDirectionalShadows=v,x.numPointShadows=T,x.numSpotShadows=y,x.numSpotMaps=A,x.numLightProbes=w,n.version=Bx++)}function l(c,d){let u=0,h=0,f=0,g=0,M=0;const p=d.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const T=c[m];if(T.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(T.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(T.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(p),r.identity(),a.copy(T.matrixWorld),a.premultiply(p),r.extractRotation(a),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(T.isPointLight){const y=n.point[h];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(p),h++}else if(T.isHemisphereLight){const y=n.hemi[M];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(p),M++}}}return{setup:o,setupView:l,state:n}}function Bh(i){const t=new zx(i),e=[],n=[],s=[];function a(h){u.camera=h,e.length=0,n.length=0,s.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function d(h){t.setupView(e,h)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:d,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function Vx(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Bh(i),t.set(s,[o])):a>=r.length?(o=new Bh(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Gx=`void main() {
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
}`,Hx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Wx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Oh=new pe,sa=new U,Uo=new U;function Xx(i,t,e){let n=new uc;const s=new wt,a=new wt,r=new Be,o=new Qf,l=new tp,c={},d=e.maxTextureSize,u={[Li]:un,[un]:Li,[$n]:$n},h=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Gx,fragmentShader:kx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new en;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ut(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let m=this.type;this.render=function(b,w,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===wd&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ca);const E=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Jn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const z=m!==this.type;z&&w.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(F=>F.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,F=b.length;W<F;W++){const B=b[W],G=B.shadow;if(G===void 0){Kt("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const q=G.getFrameExtents();s.multiply(q),a.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/q.x),s.x=a.x*q.x,G.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/q.y),s.y=a.y*q.y,G.mapSize.y=a.y));const j=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=j,G.map===null||z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===aa){if(B.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new _n(s.x,s.y,{format:Qi,type:En,minFilter:rn,magFilter:rn,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new Is(s.x,s.y,zn),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=fi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=tn,G.map.depthTexture.magFilter=tn}else B.isPointLight?(G.map=new Fu(s.x),G.map.depthTexture=new Df(s.x,Qn)):(G.map=new _n(s.x,s.y),G.map.depthTexture=new Is(s.x,s.y,Qn)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=fi,this.type===ca?(G.map.depthTexture.compareFunction=j?lc:oc,G.map.depthTexture.minFilter=rn,G.map.depthTexture.magFilter=rn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=tn,G.map.depthTexture.magFilter=tn);G.camera.updateProjectionMatrix()}const Q=G.map.isWebGLCubeRenderTarget?6:1;for(let $=0;$<Q;$++){if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,$),i.clear();else{$===0&&(i.setRenderTarget(G.map),i.clear());const dt=G.getViewport($);r.set(a.x*dt.x,a.y*dt.y,a.x*dt.z,a.y*dt.w),I.viewport(r)}if(B.isPointLight){const dt=G.camera,pt=G.matrix,Dt=B.distance||dt.far;Dt!==dt.far&&(dt.far=Dt,dt.updateProjectionMatrix()),sa.setFromMatrixPosition(B.matrixWorld),dt.position.copy(sa),Uo.copy(dt.position),Uo.add(Hx[$]),dt.up.copy(Wx[$]),dt.lookAt(Uo),dt.updateMatrixWorld(),pt.makeTranslation(-sa.x,-sa.y,-sa.z),Oh.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Oh,dt.coordinateSystem,dt.reversedDepth)}else G.updateMatrices(B);n=G.getFrustum(),y(w,x,G.camera,B,this.type)}G.isPointLightShadow!==!0&&this.type===aa&&v(G,x),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(E,P,L)};function v(b,w){const x=t.update(M);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new _n(s.x,s.y,{format:Qi,type:En})),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,x,h,M,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,x,f,M,null)}function T(b,w,x,E){let P=null;const L=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)P=L;else if(P=x.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const I=P.uuid,z=w.uuid;let W=c[I];W===void 0&&(W={},c[I]=W);let F=W[z];F===void 0&&(F=P.clone(),W[z]=F,w.addEventListener("dispose",A)),P=F}if(P.visible=w.visible,P.wireframe=w.wireframe,E===aa?P.side=w.shadowSide!==null?w.shadowSide:w.side:P.side=w.shadowSide!==null?w.shadowSide:u[w.side],P.alphaMap=w.alphaMap,P.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,P.map=w.map,P.clipShadows=w.clipShadows,P.clippingPlanes=w.clippingPlanes,P.clipIntersection=w.clipIntersection,P.displacementMap=w.displacementMap,P.displacementScale=w.displacementScale,P.displacementBias=w.displacementBias,P.wireframeLinewidth=w.wireframeLinewidth,P.linewidth=w.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const I=i.properties.get(P);I.light=x}return P}function y(b,w,x,E,P){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===aa)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);const z=t.update(b),W=b.material;if(Array.isArray(W)){const F=z.groups;for(let B=0,G=F.length;B<G;B++){const q=F[B],j=W[q.materialIndex];if(j&&j.visible){const Q=T(b,j,E,P);b.onBeforeShadow(i,b,w,x,z,Q,q),i.renderBufferDirect(x,null,z,Q,b,q),b.onAfterShadow(i,b,w,x,z,Q,q)}}}else if(W.visible){const F=T(b,W,E,P);b.onBeforeShadow(i,b,w,x,z,F,null),i.renderBufferDirect(x,null,z,F,b,null),b.onAfterShadow(i,b,w,x,z,F,null)}}const I=b.children;for(let z=0,W=I.length;z<W;z++)y(I[z],w,x,E,P)}function A(b){b.target.removeEventListener("dispose",A);for(const x in c){const E=c[x],P=b.target.uuid;P in E&&(E[P].dispose(),delete E[P])}}}function qx(i,t){function e(){let V=!1;const vt=new Be;let K=null;const Rt=new Be(0,0,0,0);return{setMask:function(mt){K!==mt&&!V&&(i.colorMask(mt,mt,mt,mt),K=mt)},setLocked:function(mt){V=mt},setClear:function(mt,st,Ft,Bt,Ie){Ie===!0&&(mt*=Bt,st*=Bt,Ft*=Bt),vt.set(mt,st,Ft,Bt),Rt.equals(vt)===!1&&(i.clearColor(mt,st,Ft,Bt),Rt.copy(vt))},reset:function(){V=!1,K=null,Rt.set(-1,0,0,0)}}}function n(){let V=!1,vt=!1,K=null,Rt=null,mt=null;return{setReversed:function(st){if(vt!==st){const Ft=t.get("EXT_clip_control");st?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),vt=st;const Bt=mt;mt=null,this.setClear(Bt)}},getReversed:function(){return vt},setTest:function(st){st?ht(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(st){K!==st&&!V&&(i.depthMask(st),K=st)},setFunc:function(st){if(vt&&(st=rf[st]),Rt!==st){switch(st){case Xo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=st}},setLocked:function(st){V=st},setClear:function(st){mt!==st&&(mt=st,vt&&(st=1-st),i.clearDepth(st))},reset:function(){V=!1,K=null,Rt=null,mt=null,vt=!1}}}function s(){let V=!1,vt=null,K=null,Rt=null,mt=null,st=null,Ft=null,Bt=null,Ie=null;return{setTest:function(xe){V||(xe?ht(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(xe){vt!==xe&&!V&&(i.stencilMask(xe),vt=xe)},setFunc:function(xe,Xe,wn){(K!==xe||Rt!==Xe||mt!==wn)&&(i.stencilFunc(xe,Xe,wn),K=xe,Rt=Xe,mt=wn)},setOp:function(xe,Xe,wn){(st!==xe||Ft!==Xe||Bt!==wn)&&(i.stencilOp(xe,Xe,wn),st=xe,Ft=Xe,Bt=wn)},setLocked:function(xe){V=xe},setClear:function(xe){Ie!==xe&&(i.clearStencil(xe),Ie=xe)},reset:function(){V=!1,vt=null,K=null,Rt=null,mt=null,st=null,Ft=null,Bt=null,Ie=null}}}const a=new e,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let d={},u={},h={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,T=null,y=null,A=null,b=null,w=null,x=new $t(0,0,0),E=0,P=!1,L=null,I=null,z=null,W=null,F=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,q=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=q>=1):j.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=q>=2);let Q=null,$={};const dt=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),Dt=new Be().fromArray(dt),Gt=new Be().fromArray(pt);function Y(V,vt,K,Rt){const mt=new Uint8Array(4),st=i.createTexture();i.bindTexture(V,st),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<K;Ft++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(vt+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return st}const lt={};lt[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),r.setFunc(Ps),Ae(!1),Me(Uc),ht(i.CULL_FACE),_e(Jn);function ht(V){d[V]!==!0&&(i.enable(V),d[V]=!0)}function kt(V){d[V]!==!1&&(i.disable(V),d[V]=!1)}function Xt(V,vt){return h[V]!==vt?(i.bindFramebuffer(V,vt),h[V]=vt,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=vt),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Ht(V,vt){let K=g,Rt=!1;if(V){K=f.get(vt),K===void 0&&(K=[],f.set(vt,K));const mt=V.textures;if(K.length!==mt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Ft=mt.length;st<Ft;st++)K[st]=i.COLOR_ATTACHMENT0+st;K.length=mt.length,Rt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(K)}function le(V){return M!==V?(i.useProgram(V),M=V,!0):!1}const Yt={[Wi]:i.FUNC_ADD,[Cd]:i.FUNC_SUBTRACT,[Rd]:i.FUNC_REVERSE_SUBTRACT};Yt[Pd]=i.MIN,Yt[Ld]=i.MAX;const se={[Id]:i.ZERO,[Dd]:i.ONE,[Ud]:i.SRC_COLOR,[Ho]:i.SRC_ALPHA,[Vd]:i.SRC_ALPHA_SATURATE,[Od]:i.DST_COLOR,[Nd]:i.DST_ALPHA,[Fd]:i.ONE_MINUS_SRC_COLOR,[Wo]:i.ONE_MINUS_SRC_ALPHA,[zd]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[kd]:i.ONE_MINUS_CONSTANT_COLOR,[Hd]:i.CONSTANT_ALPHA,[Wd]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(V,vt,K,Rt,mt,st,Ft,Bt,Ie,xe){if(V===Jn){p===!0&&(kt(i.BLEND),p=!1);return}if(p===!1&&(ht(i.BLEND),p=!0),V!==Ad){if(V!==m||xe!==P){if((v!==Wi||A!==Wi)&&(i.blendEquation(i.FUNC_ADD),v=Wi,A=Wi),xe)switch(V){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qi:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:de("WebGLState: Invalid blending: ",V);break}else switch(V){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fc:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",V);break}T=null,y=null,b=null,w=null,x.set(0,0,0),E=0,m=V,P=xe}return}mt=mt||vt,st=st||K,Ft=Ft||Rt,(vt!==v||mt!==A)&&(i.blendEquationSeparate(Yt[vt],Yt[mt]),v=vt,A=mt),(K!==T||Rt!==y||st!==b||Ft!==w)&&(i.blendFuncSeparate(se[K],se[Rt],se[st],se[Ft]),T=K,y=Rt,b=st,w=Ft),(Bt.equals(x)===!1||Ie!==E)&&(i.blendColor(Bt.r,Bt.g,Bt.b,Ie),x.copy(Bt),E=Ie),m=V,P=!1}function ne(V,vt){V.side===$n?kt(i.CULL_FACE):ht(i.CULL_FACE);let K=V.side===un;vt&&(K=!K),Ae(K),V.blending===Ki&&V.transparent===!1?_e(Jn):_e(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),a.setMask(V.colorWrite);const Rt=V.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),k(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(V){L!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),L=V)}function Me(V){V!==Td?(ht(i.CULL_FACE),V!==I&&(V===Uc?i.cullFace(i.BACK):V===Ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),I=V}function Ze(V){V!==z&&(G&&i.lineWidth(V),z=V)}function k(V,vt,K){V?(ht(i.POLYGON_OFFSET_FILL),(W!==vt||F!==K)&&(W=vt,F=K,r.getReversed()&&(vt=-vt),i.polygonOffset(vt,K))):kt(i.POLYGON_OFFSET_FILL)}function Le(V){V?ht(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function Jt(V){V===void 0&&(V=i.TEXTURE0+B-1),Q!==V&&(i.activeTexture(V),Q=V)}function ce(V,vt,K){K===void 0&&(Q===null?K=i.TEXTURE0+B-1:K=Q);let Rt=$[K];Rt===void 0&&(Rt={type:void 0,texture:void 0},$[K]=Rt),(Rt.type!==V||Rt.texture!==vt)&&(Q!==K&&(i.activeTexture(K),Q=K),i.bindTexture(V,vt||lt[V]),Rt.type=V,Rt.texture=vt)}function At(){const V=$[Q];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Pe(){try{i.compressedTexImage2D(...arguments)}catch(V){de("WebGLState:",V)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(V){de("WebGLState:",V)}}function S(){try{i.texSubImage2D(...arguments)}catch(V){de("WebGLState:",V)}}function X(){try{i.texSubImage3D(...arguments)}catch(V){de("WebGLState:",V)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(V){de("WebGLState:",V)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){de("WebGLState:",V)}}function gt(){try{i.texStorage2D(...arguments)}catch(V){de("WebGLState:",V)}}function St(){try{i.texStorage3D(...arguments)}catch(V){de("WebGLState:",V)}}function Z(){try{i.texImage2D(...arguments)}catch(V){de("WebGLState:",V)}}function tt(){try{i.texImage3D(...arguments)}catch(V){de("WebGLState:",V)}}function at(V){return u[V]!==void 0?u[V]:i.getParameter(V)}function Ut(V,vt){u[V]!==vt&&(i.pixelStorei(V,vt),u[V]=vt)}function bt(V){Dt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Dt.copy(V))}function xt(V){Gt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Gt.copy(V))}function zt(V,vt){let K=c.get(vt);K===void 0&&(K=new WeakMap,c.set(vt,K));let Rt=K.get(V);Rt===void 0&&(Rt=i.getUniformBlockIndex(vt,V.name),K.set(V,Rt))}function Qt(V,vt){const Rt=c.get(vt).get(V);l.get(vt)!==Rt&&(i.uniformBlockBinding(vt,Rt,V.__bindingPointIndex),l.set(vt,Rt))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},Q=null,$={},h={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,T=null,y=null,A=null,b=null,w=null,x=new $t(0,0,0),E=0,P=!1,L=null,I=null,z=null,W=null,F=null,Dt.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ht,disable:kt,bindFramebuffer:Xt,drawBuffers:Ht,useProgram:le,setBlending:_e,setMaterial:ne,setFlipSided:Ae,setCullFace:Me,setLineWidth:Ze,setPolygonOffset:k,setScissorTest:Le,activeTexture:Jt,bindTexture:ce,unbindTexture:At,compressedTexImage2D:Pe,compressedTexImage3D:R,texImage2D:Z,texImage3D:tt,pixelStorei:Ut,getParameter:at,updateUBOMapping:zt,uniformBlockBinding:Qt,texStorage2D:gt,texStorage3D:St,texSubImage2D:S,texSubImage3D:X,compressedTexSubImage2D:J,compressedTexSubImage3D:rt,scissor:bt,viewport:xt,reset:he}}function Yx(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,d=new WeakMap,u=new Set;let h;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(R,S){return g?new OffscreenCanvas(R,S):Tr("canvas")}function p(R,S,X){let J=1;const rt=Pe(R);if((rt.width>X||rt.height>X)&&(J=X/Math.max(rt.width,rt.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const gt=Math.floor(J*rt.width),St=Math.floor(J*rt.height);h===void 0&&(h=M(gt,St));const Z=S?M(gt,St):h;return Z.width=gt,Z.height=St,Z.getContext("2d").drawImage(R,0,0,gt,St),Kt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+gt+"x"+St+")."),Z}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function m(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,S,X,J,rt,gt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let St;J&&(St=t.get("EXT_texture_norm16"),St||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===i.RED&&(X===i.FLOAT&&(Z=i.R32F),X===i.HALF_FLOAT&&(Z=i.R16F),X===i.UNSIGNED_BYTE&&(Z=i.R8),X===i.UNSIGNED_SHORT&&St&&(Z=St.R16_EXT),X===i.SHORT&&St&&(Z=St.R16_SNORM_EXT)),S===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Z=i.R8UI),X===i.UNSIGNED_SHORT&&(Z=i.R16UI),X===i.UNSIGNED_INT&&(Z=i.R32UI),X===i.BYTE&&(Z=i.R8I),X===i.SHORT&&(Z=i.R16I),X===i.INT&&(Z=i.R32I)),S===i.RG&&(X===i.FLOAT&&(Z=i.RG32F),X===i.HALF_FLOAT&&(Z=i.RG16F),X===i.UNSIGNED_BYTE&&(Z=i.RG8),X===i.UNSIGNED_SHORT&&St&&(Z=St.RG16_EXT),X===i.SHORT&&St&&(Z=St.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Z=i.RG8UI),X===i.UNSIGNED_SHORT&&(Z=i.RG16UI),X===i.UNSIGNED_INT&&(Z=i.RG32UI),X===i.BYTE&&(Z=i.RG8I),X===i.SHORT&&(Z=i.RG16I),X===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),X===i.UNSIGNED_INT&&(Z=i.RGB32UI),X===i.BYTE&&(Z=i.RGB8I),X===i.SHORT&&(Z=i.RGB16I),X===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),X===i.UNSIGNED_INT&&(Z=i.RGBA32UI),X===i.BYTE&&(Z=i.RGBA8I),X===i.SHORT&&(Z=i.RGBA16I),X===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(X===i.UNSIGNED_SHORT&&St&&(Z=St.RGB16_EXT),X===i.SHORT&&St&&(Z=St.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){const tt=gt?br:oe.getTransfer(rt);X===i.FLOAT&&(Z=i.RGBA32F),X===i.HALF_FLOAT&&(Z=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Z=tt===ve?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&St&&(Z=St.RGBA16_EXT),X===i.SHORT&&St&&(Z=St.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function A(R,S){let X;return R?S===null||S===Qn||S===Ea?X=i.DEPTH24_STENCIL8:S===zn?X=i.DEPTH32F_STENCIL8:S===Ta&&(X=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qn||S===Ea?X=i.DEPTH_COMPONENT24:S===zn?X=i.DEPTH_COMPONENT32F:S===Ta&&(X=i.DEPTH_COMPONENT16),X}function b(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==tn&&R.minFilter!==rn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function w(R){const S=R.target;S.removeEventListener("dispose",w),E(S),S.isVideoTexture&&d.delete(S),S.isHTMLTexture&&u.delete(S)}function x(R){const S=R.target;S.removeEventListener("dispose",x),L(S)}function E(R){const S=n.get(R);if(S.__webglInit===void 0)return;const X=R.source,J=f.get(X);if(J){const rt=J[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&P(R),Object.keys(J).length===0&&f.delete(X)}n.remove(R)}function P(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const X=R.source,J=f.get(X);delete J[S.__cacheKey],r.memory.textures--}function L(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let rt=0;rt<S.__webglFramebuffer[J].length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[J][rt]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const X=R.textures;for(let J=0,rt=X.length;J<rt;J++){const gt=n.get(X[J]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),r.memory.textures--),n.remove(X[J])}n.remove(R)}let I=0;function z(){I=0}function W(){return I}function F(R){I=R}function B(){const R=I;return R>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function G(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function q(R,S){const X=n.get(R);if(R.isVideoTexture&&ce(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){const J=R.image;if(J===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(X,R,S);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+S)}function j(R,S){const X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){kt(X,R,S);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+S)}function Q(R,S){const X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){kt(X,R,S);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+S)}function $(R,S){const X=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&X.__version!==R.version){Xt(X,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+S)}const dt={[ba]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},pt={[tn]:i.NEAREST,[Yd]:i.NEAREST_MIPMAP_NEAREST,[Da]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[jr]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},Dt={[Kd]:i.NEVER,[ef]:i.ALWAYS,[Jd]:i.LESS,[oc]:i.LEQUAL,[jd]:i.EQUAL,[lc]:i.GEQUAL,[Qd]:i.GREATER,[tf]:i.NOTEQUAL};function Gt(R,S){if(S.type===zn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===rn||S.magFilter===jr||S.magFilter===Da||S.magFilter===Yi||S.minFilter===rn||S.minFilter===jr||S.minFilter===Da||S.minFilter===Yi)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,dt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,dt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,dt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,pt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,pt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Dt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===tn||S.minFilter!==Da&&S.minFilter!==Yi||S.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Y(R,S){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",w));const J=S.source;let rt=f.get(J);rt===void 0&&(rt={},f.set(J,rt));const gt=G(S);if(gt!==R.__cacheKey){rt[gt]===void 0&&(rt[gt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,X=!0),rt[gt].usedTimes++;const St=rt[R.__cacheKey];St!==void 0&&(rt[R.__cacheKey].usedTimes--,St.usedTimes===0&&P(S)),R.__cacheKey=gt,R.__webglTexture=rt[gt].texture}return X}function lt(R,S,X){return Math.floor(Math.floor(R/X)/S)}function ht(R,S,X,J){const gt=R.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,X,J,S.data);else{gt.sort((Ut,bt)=>Ut.start-bt.start);let St=0;for(let Ut=1;Ut<gt.length;Ut++){const bt=gt[St],xt=gt[Ut],zt=bt.start+bt.count,Qt=lt(xt.start,S.width,4),he=lt(bt.start,S.width,4);xt.start<=zt+1&&Qt===he&&lt(xt.start+xt.count-1,S.width,4)===Qt?bt.count=Math.max(bt.count,xt.start+xt.count-bt.start):(++St,gt[St]=xt)}gt.length=St+1;const Z=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ut=0,bt=gt.length;Ut<bt;Ut++){const xt=gt[Ut],zt=Math.floor(xt.start/4),Qt=Math.ceil(xt.count/4),he=zt%S.width,V=Math.floor(zt/S.width),vt=Qt,K=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,he),e.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,he,V,vt,K,X,J,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function kt(R,S,X){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);const rt=Y(R,S),gt=S.source;e.bindTexture(J,R.__webglTexture,i.TEXTURE0+X);const St=n.get(gt);if(gt.version!==St.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const K=oe.getPrimaries(oe.workingColorSpace),Rt=S.colorSpace===li?null:oe.getPrimaries(S.colorSpace),mt=S.colorSpace===li||K===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let tt=p(S.image,!1,s.maxTextureSize);tt=At(S,tt);const at=a.convert(S.format,S.colorSpace),Ut=a.convert(S.type);let bt=y(S.internalFormat,at,Ut,S.normalized,S.colorSpace,S.isVideoTexture);Gt(J,S);let xt;const zt=S.mipmaps,Qt=S.isVideoTexture!==!0,he=St.__version===void 0||rt===!0,V=gt.dataReady,vt=b(S,tt);if(S.isDepthTexture)bt=A(S.format===$i,S.type),he&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,bt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,bt,tt.width,tt.height,0,at,Ut,null));else if(S.isDataTexture)if(zt.length>0){Qt&&he&&e.texStorage2D(i.TEXTURE_2D,vt,bt,zt[0].width,zt[0].height);for(let K=0,Rt=zt.length;K<Rt;K++)xt=zt[K],Qt?V&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,xt.width,xt.height,at,Ut,xt.data):e.texImage2D(i.TEXTURE_2D,K,bt,xt.width,xt.height,0,at,Ut,xt.data);S.generateMipmaps=!1}else Qt?(he&&e.texStorage2D(i.TEXTURE_2D,vt,bt,tt.width,tt.height),V&&ht(S,tt,at,Ut)):e.texImage2D(i.TEXTURE_2D,0,bt,tt.width,tt.height,0,at,Ut,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Qt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,bt,zt[0].width,zt[0].height,tt.depth);for(let K=0,Rt=zt.length;K<Rt;K++)if(xt=zt[K],S.format!==Vn)if(at!==null)if(Qt){if(V)if(S.layerUpdates.size>0){const mt=gh(xt.width,xt.height,S.format,S.type);for(const st of S.layerUpdates){const Ft=xt.data.subarray(st*mt/xt.data.BYTES_PER_ELEMENT,(st+1)*mt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,st,xt.width,xt.height,1,at,Ft)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,xt.width,xt.height,tt.depth,at,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,bt,xt.width,xt.height,tt.depth,0,xt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,xt.width,xt.height,tt.depth,at,Ut,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,bt,xt.width,xt.height,tt.depth,0,at,Ut,xt.data)}else{Qt&&he&&e.texStorage2D(i.TEXTURE_2D,vt,bt,zt[0].width,zt[0].height);for(let K=0,Rt=zt.length;K<Rt;K++)xt=zt[K],S.format!==Vn?at!==null?Qt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,xt.width,xt.height,at,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,bt,xt.width,xt.height,0,xt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?V&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,xt.width,xt.height,at,Ut,xt.data):e.texImage2D(i.TEXTURE_2D,K,bt,xt.width,xt.height,0,at,Ut,xt.data)}else if(S.isDataArrayTexture)if(Qt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,bt,tt.width,tt.height,tt.depth),V)if(S.layerUpdates.size>0){const K=gh(tt.width,tt.height,S.format,S.type);for(const Rt of S.layerUpdates){const mt=tt.data.subarray(Rt*K/tt.data.BYTES_PER_ELEMENT,(Rt+1)*K/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,tt.width,tt.height,1,at,Ut,mt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,at,Ut,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,tt.width,tt.height,tt.depth,0,at,Ut,tt.data);else if(S.isData3DTexture)Qt?(he&&e.texStorage3D(i.TEXTURE_3D,vt,bt,tt.width,tt.height,tt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,at,Ut,tt.data)):e.texImage3D(i.TEXTURE_3D,0,bt,tt.width,tt.height,tt.depth,0,at,Ut,tt.data);else if(S.isFramebufferTexture){if(he)if(Qt)e.texStorage2D(i.TEXTURE_2D,vt,bt,tt.width,tt.height);else{let K=tt.width,Rt=tt.height;for(let mt=0;mt<vt;mt++)e.texImage2D(i.TEXTURE_2D,mt,bt,K,Rt,0,at,Ut,null),K>>=1,Rt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const K=i.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),tt.parentNode!==K){K.appendChild(tt),u.add(S),K.onpaint=Bt=>{const Ie=Bt.changedElements;for(const xe of u)Ie.includes(xe.image)&&(xe.needsUpdate=!0)},K.requestPaint();return}const Rt=0,mt=i.RGBA,st=i.RGBA,Ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,Rt,mt,st,Ft,tt),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Qt&&he){const K=Pe(zt[0]);e.texStorage2D(i.TEXTURE_2D,vt,bt,K.width,K.height)}for(let K=0,Rt=zt.length;K<Rt;K++)xt=zt[K],Qt?V&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,at,Ut,xt):e.texImage2D(i.TEXTURE_2D,K,bt,at,Ut,xt);S.generateMipmaps=!1}else if(Qt){if(he){const K=Pe(tt);e.texStorage2D(i.TEXTURE_2D,vt,bt,K.width,K.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,Ut,tt)}else e.texImage2D(i.TEXTURE_2D,0,bt,at,Ut,tt);m(S)&&v(J),St.__version=gt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Xt(R,S,X){if(S.image.length!==6)return;const J=Y(R,S),rt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);const gt=n.get(rt);if(rt.version!==gt.__version||J===!0){e.activeTexture(i.TEXTURE0+X);const St=oe.getPrimaries(oe.workingColorSpace),Z=S.colorSpace===li?null:oe.getPrimaries(S.colorSpace),tt=S.colorSpace===li||St===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);const at=S.isCompressedTexture||S.image[0].isCompressedTexture,Ut=S.image[0]&&S.image[0].isDataTexture,bt=[];for(let st=0;st<6;st++)!at&&!Ut?bt[st]=p(S.image[st],!0,s.maxCubemapSize):bt[st]=Ut?S.image[st].image:S.image[st],bt[st]=At(S,bt[st]);const xt=bt[0],zt=a.convert(S.format,S.colorSpace),Qt=a.convert(S.type),he=y(S.internalFormat,zt,Qt,S.normalized,S.colorSpace),V=S.isVideoTexture!==!0,vt=gt.__version===void 0||J===!0,K=rt.dataReady;let Rt=b(S,xt);Gt(i.TEXTURE_CUBE_MAP,S);let mt;if(at){V&&vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,he,xt.width,xt.height);for(let st=0;st<6;st++){mt=bt[st].mipmaps;for(let Ft=0;Ft<mt.length;Ft++){const Bt=mt[Ft];S.format!==Vn?zt!==null?V?K&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ft,0,0,Bt.width,Bt.height,zt,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ft,he,Bt.width,Bt.height,0,Bt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ft,0,0,Bt.width,Bt.height,zt,Qt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ft,he,Bt.width,Bt.height,0,zt,Qt,Bt.data)}}}else{if(mt=S.mipmaps,V&&vt){mt.length>0&&Rt++;const st=Pe(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,he,st.width,st.height)}for(let st=0;st<6;st++)if(Ut){V?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,bt[st].width,bt[st].height,zt,Qt,bt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,he,bt[st].width,bt[st].height,0,zt,Qt,bt[st].data);for(let Ft=0;Ft<mt.length;Ft++){const Ie=mt[Ft].image[st].image;V?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ft+1,0,0,Ie.width,Ie.height,zt,Qt,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ft+1,he,Ie.width,Ie.height,0,zt,Qt,Ie.data)}}else{V?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,zt,Qt,bt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,he,zt,Qt,bt[st]);for(let Ft=0;Ft<mt.length;Ft++){const Bt=mt[Ft];V?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ft+1,0,0,zt,Qt,Bt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ft+1,he,zt,Qt,Bt.image[st])}}}m(S)&&v(i.TEXTURE_CUBE_MAP),gt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ht(R,S,X,J,rt,gt){const St=a.convert(X.format,X.colorSpace),Z=a.convert(X.type),tt=y(X.internalFormat,St,Z,X.normalized,X.colorSpace),at=n.get(S),Ut=n.get(X);if(Ut.__renderTarget=S,!at.__hasExternalTextures){const bt=Math.max(1,S.width>>gt),xt=Math.max(1,S.height>>gt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,gt,tt,bt,xt,S.depth,0,St,Z,null):e.texImage2D(rt,gt,tt,bt,xt,0,St,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Jt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,rt,Ut.__webglTexture,0,Le(S)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,rt,Ut.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(R,S,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const J=S.depthTexture,rt=J&&J.isDepthTexture?J.type:null,gt=A(S.stencilBuffer,rt),St=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Jt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(S),gt,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(S),gt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,gt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,R)}else{const J=S.textures;for(let rt=0;rt<J.length;rt++){const gt=J[rt],St=a.convert(gt.format,gt.colorSpace),Z=a.convert(gt.type),tt=y(gt.internalFormat,St,Z,gt.normalized,gt.colorSpace);Jt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(S),tt,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(S),tt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,tt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(R,S,X){const J=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=n.get(S.depthTexture);if(rt.__renderTarget=S,(!rt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J){if(rt.__webglInit===void 0&&(rt.__webglInit=!0,S.depthTexture.addEventListener("dispose",w)),rt.__webglTexture===void 0){rt.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,S.depthTexture);const at=a.convert(S.depthTexture.format),Ut=a.convert(S.depthTexture.type);let bt;S.depthTexture.format===fi?bt=i.DEPTH_COMPONENT24:S.depthTexture.format===$i&&(bt=i.DEPTH24_STENCIL8);for(let xt=0;xt<6;xt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,bt,S.width,S.height,0,at,Ut,null)}}else q(S.depthTexture,0);const gt=rt.__webglTexture,St=Le(S),Z=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,tt=S.depthTexture.format===$i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===fi)Jt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,Z,gt,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,tt,Z,gt,0);else if(S.depthTexture.format===$i)Jt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,Z,gt,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,tt,Z,gt,0);else throw new Error("Unknown depthTexture format")}function se(R){const S=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const J=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){const rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",rt)};J.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=J}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let J=0;J<6;J++)Yt(S.__webglFramebuffer[J],R,J);else{const J=R.texture.mipmaps;J&&J.length>0?Yt(S.__webglFramebuffer[0],R,0):Yt(S.__webglFramebuffer,R,0)}else if(X){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),le(S.__webglDepthbuffer[J],R,!1);else{const rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,gt)}}else{const J=R.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),le(S.__webglDepthbuffer,R,!1);else{const rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,gt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(R,S,X){const J=n.get(R);S!==void 0&&Ht(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&se(R)}function ne(R){const S=R.texture,X=n.get(R),J=n.get(S);R.addEventListener("dispose",x);const rt=R.textures,gt=R.isWebGLCubeRenderTarget===!0,St=rt.length>1;if(St||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,r.memory.textures++),gt){X.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[Z]=[];for(let tt=0;tt<S.mipmaps.length;tt++)X.__webglFramebuffer[Z][tt]=i.createFramebuffer()}else X.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)X.__webglFramebuffer[Z]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(St)for(let Z=0,tt=rt.length;Z<tt;Z++){const at=n.get(rt[Z]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&Jt(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Z=0;Z<rt.length;Z++){const tt=rt[Z];X.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Z]);const at=a.convert(tt.format,tt.colorSpace),Ut=a.convert(tt.type),bt=y(tt.internalFormat,at,Ut,tt.normalized,tt.colorSpace,R.isXRRenderTarget===!0),xt=Le(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,bt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,X.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),le(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps&&S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)Ht(X.__webglFramebuffer[Z][tt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,tt);else Ht(X.__webglFramebuffer[Z],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);m(S)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let Z=0,tt=rt.length;Z<tt;Z++){const at=rt[Z],Ut=n.get(at);let bt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(bt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,Ut.__webglTexture),Gt(bt,at),Ht(X.__webglFramebuffer,R,at,i.COLOR_ATTACHMENT0+Z,bt,0),m(at)&&v(bt)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,J.__webglTexture),Gt(Z,S),S.mipmaps&&S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)Ht(X.__webglFramebuffer[tt],R,S,i.COLOR_ATTACHMENT0,Z,tt);else Ht(X.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,Z,0);m(S)&&v(Z),e.unbindTexture()}R.depthBuffer&&se(R)}function Ae(R){const S=R.textures;for(let X=0,J=S.length;X<J;X++){const rt=S[X];if(m(rt)){const gt=T(R),St=n.get(rt).__webglTexture;e.bindTexture(gt,St),v(gt),e.unbindTexture()}}}const Me=[],Ze=[];function k(R){if(R.samples>0){if(Jt(R)===!1){const S=R.textures,X=R.width,J=R.height;let rt=i.COLOR_BUFFER_BIT;const gt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(R),Z=S.length>1;if(Z)for(let at=0;at<S.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer);const tt=R.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let at=0;at<S.length;at++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[at]);const Ut=n.get(S[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,X,J,0,0,X,J,rt,i.NEAREST),l===!0&&(Me.length=0,Ze.length=0,Me.push(i.COLOR_ATTACHMENT0+at),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Me.push(gt),Ze.push(gt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ze)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<S.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,St.__webglColorRenderbuffer[at]);const Ut=n.get(S[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Le(R){return Math.min(s.maxSamples,R.samples)}function Jt(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ce(R){const S=r.render.frame;d.get(R)!==S&&(d.set(R,S),R.update())}function At(R,S){const X=R.colorSpace,J=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Sr&&X!==li&&(oe.getTransfer(X)===ve?(J!==Vn||rt!==Tn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",X)),S}function Pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.getTextureUnits=W,this.setTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=$,this.rebindTextures=_e,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=k,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=Jt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function $x(i,t){function e(n,s=li){let a;const r=oe.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===lu)return i.SHORT;if(n===Ta)return i.UNSIGNED_SHORT;if(n===tc)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===uu)return i.ALPHA;if(n===du)return i.RGB;if(n===Vn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===ic)return i.RED;if(n===sc)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===ac)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===ur||n===dr||n===fr||n===pr)if(r===ve)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ur)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ur)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===tl||n===el||n===nl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Qo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===sl||n===al||n===rl||n===ol||n===_r||n===ll)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===il||n===sl)return r===ve?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===al)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return a.COMPRESSED_R11_EAC;if(n===ol)return a.COMPRESSED_SIGNED_R11_EAC;if(n===_r)return a.COMPRESSED_RG11_EAC;if(n===ll)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===Ml||n===yl||n===Sl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===cl)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ul)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pl)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gl)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bl||n===Tl||n===El)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===bl)return r===ve?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===Al||n===Mr||n===Cl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===wl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ea?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Zx=`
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

}`;class Jx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Eu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Je({vertexShader:Zx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ut(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jx extends ts{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",p=new Jx,m={},v=e.getContextAttributes();let T=null,y=null;const A=[],b=[],w=new wt;let x=null;const E=new gn;E.viewport=new Be;const P=new gn;P.viewport=new Be;const L=[E,P],I=new rp;let z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let lt=A[Y];return lt===void 0&&(lt=new ro,A[Y]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Y){let lt=A[Y];return lt===void 0&&(lt=new ro,A[Y]=lt),lt.getGripSpace()},this.getHand=function(Y){let lt=A[Y];return lt===void 0&&(lt=new ro,A[Y]=lt),lt.getHandSpace()};function F(Y){const lt=b.indexOf(Y.inputSource);if(lt===-1)return;const ht=A[lt];ht!==void 0&&(ht.update(Y.inputSource,Y.frame,c||r),ht.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<A.length;Y++){const lt=b[Y];lt!==null&&(b[Y]=null,A[Y].disconnect(lt))}z=null,W=null,p.reset();for(const Y in m)delete m[Y];t.setRenderTarget(T),f=null,h=null,u=null,s=null,y=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(w),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,kt=null,Xt=null;v.depth&&(Xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=v.stencil?$i:fi,kt=v.stencil?Ea:Qn);const Ht={colorFormat:e.RGBA8,depthFormat:Xt,scaleFactor:a};u=this.getBinding(),h=u.createProjectionLayer(Ht),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new _n(h.textureWidth,h.textureHeight,{format:Vn,type:Tn,depthTexture:new Is(h.textureWidth,h.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ht={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new _n(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(Y){for(let lt=0;lt<Y.removed.length;lt++){const ht=Y.removed[lt],kt=b.indexOf(ht);kt>=0&&(b[kt]=null,A[kt].disconnect(ht))}for(let lt=0;lt<Y.added.length;lt++){const ht=Y.added[lt];let kt=b.indexOf(ht);if(kt===-1){for(let Ht=0;Ht<A.length;Ht++)if(Ht>=b.length){b.push(ht),kt=Ht;break}else if(b[Ht]===null){b[Ht]=ht,kt=Ht;break}if(kt===-1)break}const Xt=A[kt];Xt&&Xt.connect(ht)}}const q=new U,j=new U;function Q(Y,lt,ht){q.setFromMatrixPosition(lt.matrixWorld),j.setFromMatrixPosition(ht.matrixWorld);const kt=q.distanceTo(j),Xt=lt.projectionMatrix.elements,Ht=ht.projectionMatrix.elements,le=Xt[14]/(Xt[10]-1),Yt=Xt[14]/(Xt[10]+1),se=(Xt[9]+1)/Xt[5],_e=(Xt[9]-1)/Xt[5],ne=(Xt[8]-1)/Xt[0],Ae=(Ht[8]+1)/Ht[0],Me=le*ne,Ze=le*Ae,k=kt/(-ne+Ae),Le=k*-ne;if(lt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Le),Y.translateZ(k),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Xt[10]===-1)Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const Jt=le+k,ce=Yt+k,At=Me-Le,Pe=Ze+(kt-Le),R=se*Yt/ce*Jt,S=_e*Yt/ce*Jt;Y.projectionMatrix.makePerspective(At,Pe,R,S,Jt,ce),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function $(Y,lt){lt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(lt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let lt=Y.near,ht=Y.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),I.near=P.near=E.near=lt,I.far=P.far=E.far=ht,(z!==I.near||W!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,W=I.far),I.layers.mask=Y.layers.mask|6,E.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;const kt=Y.parent,Xt=I.cameras;$(I,kt);for(let Ht=0;Ht<Xt.length;Ht++)$(Xt[Ht],kt);Xt.length===2?Q(I,E,P):I.projectionMatrix.copy(E.projectionMatrix),dt(Y,I,kt)};function dt(Y,lt,ht){ht===null?Y.matrix.copy(lt.matrixWorld):(Y.matrix.copy(ht.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(lt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=wr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Y){return m[Y]};let pt=null;function Dt(Y,lt){if(d=lt.getViewerPose(c||r),g=lt,d!==null){const ht=d.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let kt=!1;ht.length!==I.cameras.length&&(I.cameras.length=0,kt=!0);for(let Yt=0;Yt<ht.length;Yt++){const se=ht[Yt];let _e=null;if(f!==null)_e=f.getViewport(se);else{const Ae=u.getViewSubImage(h,se);_e=Ae.viewport,Yt===0&&(t.setRenderTargetTextures(y,Ae.colorTexture,Ae.depthStencilTexture),t.setRenderTarget(y))}let ne=L[Yt];ne===void 0&&(ne=new gn,ne.layers.enable(Yt),ne.viewport=new Be,L[Yt]=ne),ne.matrix.fromArray(se.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(se.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(_e.x,_e.y,_e.width,_e.height),Yt===0&&(I.matrix.copy(ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),kt===!0&&I.cameras.push(ne)}const Xt=s.enabledFeatures;if(Xt&&Xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();const Yt=u.getDepthInformation(ht[0]);Yt&&Yt.isValid&&Yt.texture&&p.init(Yt,s.renderState)}if(Xt&&Xt.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let Yt=0;Yt<ht.length;Yt++){const se=ht[Yt].camera;if(se){let _e=m[se];_e||(_e=new Eu,m[se]=_e);const ne=u.getCameraImage(se);_e.sourceTexture=ne}}}}for(let ht=0;ht<A.length;ht++){const kt=b[ht],Xt=A[ht];kt!==null&&Xt!==void 0&&Xt.update(kt,lt,c||r)}pt&&pt(Y,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const Gt=new Du;Gt.setAnimationLoop(Dt),this.setAnimationLoop=function(Y){pt=Y},this.dispose=function(){}}}const Qx=new pe,Vu=new ee;Vu.set(-1,0,0,0,1,0,0,0,1);function tv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ru(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,T,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(p,m):m.isMeshLambertMaterial?(a(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(p,m),u(p,m)):m.isMeshPhongMaterial?(a(p,m),d(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(a(p,m),g(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),M(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),T=v.envMap,y=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Vu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,T){const y=T.program;n.uniformBlockBinding(v,y)}function c(v,T){let y=s[v.id];y===void 0&&(g(v),y=d(v),s[v.id]=y,v.addEventListener("dispose",p));const A=T.program;n.updateUBOMapping(v,A);const b=t.render.frame;a[v.id]!==b&&(h(v),a[v.id]=b)}function d(v){const T=u();v.__bindingPointIndex=T;const y=i.createBuffer(),A=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,y),y}function u(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return de("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){const T=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,w=y.length;b<w;b++){const x=Array.isArray(y[b])?y[b]:[y[b]];for(let E=0,P=x.length;E<P;E++){const L=x[E];if(f(L,b,E,A)===!0){const I=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let F=0;F<z.length;F++){const B=z[F],G=M(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,I+W,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):ArrayBuffer.isView(B)?L.__data.set(new B.constructor(B.buffer,B.byteOffset,L.__data.length)):(B.toArray(L.__data,W),W+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,T,y,A){const b=v.value,w=T+"_"+y;if(A[w]===void 0)return typeof b=="number"||typeof b=="boolean"?A[w]=b:ArrayBuffer.isView(b)?A[w]=b.slice():A[w]=b.clone(),!0;{const x=A[w];if(typeof b=="number"||typeof b=="boolean"){if(x!==b)return A[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(x.equals(b)===!1)return x.copy(b),!0}}return!1}function g(v){const T=v.uniforms;let y=0;const A=16;for(let w=0,x=T.length;w<x;w++){const E=Array.isArray(T[w])?T[w]:[T[w]];for(let P=0,L=E.length;P<L;P++){const I=E[P],z=Array.isArray(I.value)?I.value:[I.value];for(let W=0,F=z.length;W<F;W++){const B=z[W],G=M(B),q=y%A,j=q%G.boundary,Q=q+j;y+=j,Q!==0&&A-Q<G.storage&&(y+=A-Q),I.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=G.storage}}}const b=y%A;return b>0&&(y+=A-b),v.__size=y,v.__cache={},this}function M(v){const T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=48,T.storage=48):v.isMatrix4?(T.boundary=64,T.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),T}function p(v){const T=v.target;T.removeEventListener("dispose",p);const y=r.indexOf(T.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete a[T.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);r=[],s={},a={}}return{bind:l,update:c,dispose:m}}const nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Xn=null;function iv(){return Xn===null&&(Xn=new Su(nv,16,16,Qi,En),Xn.name="DFG_LUT",Xn.minFilter=rn,Xn.magFilter=rn,Xn.wrapS=On,Xn.wrapT=On,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}class sv{constructor(t={}){const{canvas:e=sf(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Tn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const M=f,p=new Set([rc,ac,sc]),m=new Set([Tn,Qn,Ta,Ea,ec,nc]),v=new Uint32Array(4),T=new Int32Array(4),y=new U;let A=null,b=null;const w=[],x=[];let E=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let L=!1,I=null;this._outputColorSpace=qe;let z=0,W=0,F=null,B=-1,G=null;const q=new Be,j=new Be;let Q=null;const $=new $t(0);let dt=0,pt=e.width,Dt=e.height,Gt=1,Y=null,lt=null;const ht=new Be(0,0,pt,Dt),kt=new Be(0,0,pt,Dt);let Xt=!1;const Ht=new uc;let le=!1,Yt=!1;const se=new pe,_e=new U,ne=new Be,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Me=!1;function Ze(){return F===null?Gt:1}let k=n;function Le(_,D){return e.getContext(_,D)}try{const _={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ql}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),k===null){const D="webgl2";if(k=Le(D,_),k===null)throw Le(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw de("WebGLRenderer: "+_.message),_}let Jt,ce,At,Pe,R,S,X,J,rt,gt,St,Z,tt,at,Ut,bt,xt,zt,Qt,he,V,vt,K;function Rt(){Jt=new ig(k),Jt.init(),V=new $x(k,Jt),ce=new Z0(k,Jt,t,V),At=new qx(k,Jt),ce.reversedDepthBuffer&&h&&At.buffers.depth.setReversed(!0),Pe=new rg(k),R=new Ix,S=new Yx(k,Jt,At,R,ce,V,Pe),X=new ng(P),J=new hp(k),vt=new Y0(k,J),rt=new sg(k,J,Pe,vt),gt=new lg(k,rt,J,vt,Pe),zt=new og(k,ce,S),Ut=new K0(R),St=new Lx(P,X,Jt,ce,vt,Ut),Z=new tv(P,R),tt=new Ux,at=new Vx(Jt),xt=new q0(P,X,At,gt,g,l),bt=new Xx(P,gt,ce),K=new ev(k,Pe,ce,At),Qt=new $0(k,Jt,Pe),he=new ag(k,Jt,Pe),Pe.programs=St.programs,P.capabilities=ce,P.extensions=Jt,P.properties=R,P.renderLists=tt,P.shadowMap=bt,P.state=At,P.info=Pe}Rt(),M!==Tn&&(E=new hg(M,e.width,e.height,s,a));const mt=new jx(P,k);this.xr=mt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const _=Jt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Jt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Gt},this.setPixelRatio=function(_){_!==void 0&&(Gt=_,this.setSize(pt,Dt,!1))},this.getSize=function(_){return _.set(pt,Dt)},this.setSize=function(_,D,N=!0){if(mt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=_,Dt=D,e.width=Math.floor(_*Gt),e.height=Math.floor(D*Gt),N===!0&&(e.style.width=_+"px",e.style.height=D+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(pt*Gt,Dt*Gt).floor()},this.setDrawingBufferSize=function(_,D,N){pt=_,Dt=D,Gt=N,e.width=Math.floor(_*N),e.height=Math.floor(D*N),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(M===Tn){de("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){Kt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(q)},this.getViewport=function(_){return _.copy(ht)},this.setViewport=function(_,D,N,O){_.isVector4?ht.set(_.x,_.y,_.z,_.w):ht.set(_,D,N,O),At.viewport(q.copy(ht).multiplyScalar(Gt).round())},this.getScissor=function(_){return _.copy(kt)},this.setScissor=function(_,D,N,O){_.isVector4?kt.set(_.x,_.y,_.z,_.w):kt.set(_,D,N,O),At.scissor(j.copy(kt).multiplyScalar(Gt).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(_){At.setScissorTest(Xt=_)},this.setOpaqueSort=function(_){Y=_},this.setTransparentSort=function(_){lt=_},this.getClearColor=function(_){return _.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,N=!0){let O=0;if(_){let H=!1;if(F!==null){const nt=F.texture.format;H=p.has(nt)}if(H){const nt=F.texture.type,_t=m.has(nt),ot=xt.getClearColor(),Mt=xt.getClearAlpha(),Pt=ot.r,Vt=ot.g,qt=ot.b;_t?(v[0]=Pt,v[1]=Vt,v[2]=qt,v[3]=Mt,k.clearBufferuiv(k.COLOR,0,v)):(T[0]=Pt,T[1]=Vt,T[2]=qt,T[3]=Mt,k.clearBufferiv(k.COLOR,0,T))}else O|=k.COLOR_BUFFER_BIT}D&&(O|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),N&&(O|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&k.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),I=_},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),xt.dispose(),tt.dispose(),at.dispose(),R.dispose(),X.dispose(),gt.dispose(),vt.dispose(),K.dispose(),St.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",ei),mt.removeEventListener("sessionend",mi),Mn.stop()};function st(_){_.preventDefault(),Er("WebGLRenderer: Context Lost."),L=!0}function Ft(){Er("WebGLRenderer: Context Restored."),L=!1;const _=Pe.autoReset,D=bt.enabled,N=bt.autoUpdate,O=bt.needsUpdate,H=bt.type;Rt(),Pe.autoReset=_,bt.enabled=D,bt.autoUpdate=N,bt.needsUpdate=O,bt.type=H}function Bt(_){de("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ie(_){const D=_.target;D.removeEventListener("dispose",Ie),xe(D)}function xe(_){Xe(_),R.remove(_)}function Xe(_){const D=R.get(_).programs;D!==void 0&&(D.forEach(function(N){St.releaseProgram(N)}),_.isShaderMaterial&&St.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,N,O,H,nt){D===null&&(D=Ae);const _t=H.isMesh&&H.matrixWorld.determinant()<0,ot=yt(_,D,N,O,H);At.setMaterial(O,_t);let Mt=N.index,Pt=1;if(O.wireframe===!0){if(Mt=rt.getWireframeAttribute(N),Mt===void 0)return;Pt=2}const Vt=N.drawRange,qt=N.attributes.position;let Ct=Vt.start*Pt,Zt=(Vt.start+Vt.count)*Pt;nt!==null&&(Ct=Math.max(Ct,nt.start*Pt),Zt=Math.min(Zt,(nt.start+nt.count)*Pt)),Mt!==null?(Ct=Math.max(Ct,0),Zt=Math.min(Zt,Mt.count)):qt!=null&&(Ct=Math.max(Ct,0),Zt=Math.min(Zt,qt.count));const Oe=Zt-Ct;if(Oe<0||Oe===1/0)return;vt.setup(H,O,ot,N,Mt);let Fe,Se=Qt;if(Mt!==null&&(Fe=J.get(Mt),Se=he,Se.setIndex(Fe)),H.isMesh)O.wireframe===!0?(At.setLineWidth(O.wireframeLinewidth*Ze()),Se.setMode(k.LINES)):Se.setMode(k.TRIANGLES);else if(H.isLine){let nn=O.linewidth;nn===void 0&&(nn=1),At.setLineWidth(nn*Ze()),H.isLineSegments?Se.setMode(k.LINES):H.isLineLoop?Se.setMode(k.LINE_LOOP):Se.setMode(k.LINE_STRIP)}else H.isPoints?Se.setMode(k.POINTS):H.isSprite&&Se.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Se.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const nn=H._multiDrawStarts,Nt=H._multiDrawCounts,yn=H._multiDrawCount,fe=Mt?J.get(Mt).bytesPerElement:1,An=R.get(O).currentProgram.getUniforms();for(let Hn=0;Hn<yn;Hn++)An.setValue(k,"_gl_DrawID",Hn),Se.render(nn[Hn]/fe,Nt[Hn])}else if(H.isInstancedMesh)Se.renderInstances(Ct,Oe,H.count);else if(N.isInstancedBufferGeometry){const nn=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Nt=Math.min(N.instanceCount,nn);Se.renderInstances(Ct,Oe,Nt)}else Se.render(Ct,Oe)};function wn(_,D,N){_.transparent===!0&&_.side===$n&&_.forceSinglePass===!1?(_.side=un,_.needsUpdate=!0,gi(_,D,N),_.side=Li,_.needsUpdate=!0,gi(_,D,N),_.side=$n):gi(_,D,N)}this.compile=function(_,D,N=null){N===null&&(N=_),b=at.get(N),b.init(D),x.push(b),N.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),_!==N&&_.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights();const O=new Set;return _.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const nt=H.material;if(nt)if(Array.isArray(nt))for(let _t=0;_t<nt.length;_t++){const ot=nt[_t];wn(ot,N,H),O.add(ot)}else wn(nt,N,H),O.add(nt)}),b=x.pop(),O},this.compileAsync=function(_,D,N=null){const O=this.compile(_,D,N);return new Promise(H=>{function nt(){if(O.forEach(function(_t){R.get(_t).currentProgram.isReady()&&O.delete(_t)}),O.size===0){H(_);return}setTimeout(nt,10)}Jt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let ti=null;function Fi(_){ti&&ti(_)}function ei(){Mn.stop()}function mi(){Mn.start()}const Mn=new Du;Mn.setAnimationLoop(Fi),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(_){ti=_,mt.setAnimationLoop(_),_===null?Mn.stop():Mn.start()},mt.addEventListener("sessionstart",ei),mt.addEventListener("sessionend",mi),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(_,D);const N=mt.enabled===!0&&mt.isPresenting===!0,O=E!==null&&(F===null||N)&&E.begin(P,F);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(D),D=mt.getCamera()),_.isScene===!0&&_.onBeforeRender(P,_,D,F),b=at.get(_,x.length),b.init(D),b.state.textureUnits=S.getTextureUnits(),x.push(b),se.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Ht.setFromProjectionMatrix(se,Kn,D.reversedDepth),Yt=this.localClippingEnabled,le=Ut.init(this.clippingPlanes,Yt),A=tt.get(_,w.length),A.init(),w.push(A),mt.enabled===!0&&mt.isPresenting===!0){const _t=P.xr.getDepthSensingMesh();_t!==null&&Ni(_t,D,-1/0,P.sortObjects)}Ni(_,D,0,P.sortObjects),A.finish(),P.sortObjects===!0&&A.sort(Y,lt),Me=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Me&&xt.addToRenderList(A,_),this.info.render.frame++,le===!0&&Ut.beginShadows();const H=b.state.shadowsArray;if(bt.render(H,_,D),le===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset(),(O&&E.hasRenderPass())===!1){const _t=A.opaque,ot=A.transmissive;if(b.setupLights(),D.isArrayCamera){const Mt=D.cameras;if(ot.length>0)for(let Pt=0,Vt=Mt.length;Pt<Vt;Pt++){const qt=Mt[Pt];Xs(_t,ot,_,qt)}Me&&xt.render(_);for(let Pt=0,Vt=Mt.length;Pt<Vt;Pt++){const qt=Mt[Pt];Ws(A,_,qt,qt.viewport)}}else ot.length>0&&Xs(_t,ot,_,D),Me&&xt.render(_),Ws(A,_,D)}F!==null&&W===0&&(S.updateMultisampleRenderTarget(F),S.updateRenderTargetMipmap(F)),O&&E.end(P),_.isScene===!0&&_.onAfterRender(P,_,D),vt.resetDefaultState(),B=-1,G=null,x.pop(),x.length>0?(b=x[x.length-1],S.setTextureUnits(b.state.textureUnits),le===!0&&Ut.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,w.pop(),w.length>0?A=w[w.length-1]:A=null,I!==null&&I.renderEnd()};function Ni(_,D,N,O){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)N=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLightProbeGrid)b.pushLightProbeGrid(_);else if(_.isLight)b.pushLight(_),_.castShadow&&b.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Ht.intersectsSprite(_)){O&&ne.setFromMatrixPosition(_.matrixWorld).applyMatrix4(se);const _t=gt.update(_),ot=_.material;ot.visible&&A.push(_,_t,ot,N,ne.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Ht.intersectsObject(_))){const _t=gt.update(_),ot=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ne.copy(_.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),ne.copy(_t.boundingSphere.center)),ne.applyMatrix4(_.matrixWorld).applyMatrix4(se)),Array.isArray(ot)){const Mt=_t.groups;for(let Pt=0,Vt=Mt.length;Pt<Vt;Pt++){const qt=Mt[Pt],Ct=ot[qt.materialIndex];Ct&&Ct.visible&&A.push(_,_t,Ct,N,ne.z,qt)}}else ot.visible&&A.push(_,_t,ot,N,ne.z,null)}}const nt=_.children;for(let _t=0,ot=nt.length;_t<ot;_t++)Ni(nt[_t],D,N,O)}function Ws(_,D,N,O){const{opaque:H,transmissive:nt,transparent:_t}=_;b.setupLightsView(N),le===!0&&Ut.setGlobalState(P.clippingPlanes,N),O&&At.viewport(q.copy(O)),H.length>0&&Bi(H,D,N),nt.length>0&&Bi(nt,D,N),_t.length>0&&Bi(_t,D,N),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Xs(_,D,N,O){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[O.id]===void 0){const Ct=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[O.id]=new _n(1,1,{generateMipmaps:!0,type:Ct?En:Tn,minFilter:Yi,samples:Math.max(4,ce.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace})}const nt=b.state.transmissionRenderTarget[O.id],_t=O.viewport||q;nt.setSize(_t.z*P.transmissionResolutionScale,_t.w*P.transmissionResolutionScale);const ot=P.getRenderTarget(),Mt=P.getActiveCubeFace(),Pt=P.getActiveMipmapLevel();P.setRenderTarget(nt),P.getClearColor($),dt=P.getClearAlpha(),dt<1&&P.setClearColor(16777215,.5),P.clear(),Me&&xt.render(N);const Vt=P.toneMapping;P.toneMapping=jn;const qt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),b.setupLightsView(O),le===!0&&Ut.setGlobalState(P.clippingPlanes,O),Bi(_,N,O),S.updateMultisampleRenderTarget(nt),S.updateRenderTargetMipmap(nt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Zt=0,Oe=D.length;Zt<Oe;Zt++){const Fe=D[Zt],{object:Se,geometry:nn,material:Nt,group:yn}=Fe;if(Nt.side===$n&&Se.layers.test(O.layers)){const fe=Nt.side;Nt.side=un,Nt.needsUpdate=!0,qs(Se,N,O,nn,Nt,yn),Nt.side=fe,Nt.needsUpdate=!0,Ct=!0}}Ct===!0&&(S.updateMultisampleRenderTarget(nt),S.updateRenderTargetMipmap(nt))}P.setRenderTarget(ot,Mt,Pt),P.setClearColor($,dt),qt!==void 0&&(O.viewport=qt),P.toneMapping=Vt}function Bi(_,D,N){const O=D.isScene===!0?D.overrideMaterial:null;for(let H=0,nt=_.length;H<nt;H++){const _t=_[H],{object:ot,geometry:Mt,group:Pt}=_t;let Vt=_t.material;Vt.allowOverride===!0&&O!==null&&(Vt=O),ot.layers.test(N.layers)&&qs(ot,D,N,Mt,Vt,Pt)}}function qs(_,D,N,O,H,nt){_.onBeforeRender(P,D,N,O,H,nt),_.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),H.onBeforeRender(P,D,N,O,_,nt),H.transparent===!0&&H.side===$n&&H.forceSinglePass===!1?(H.side=un,H.needsUpdate=!0,P.renderBufferDirect(N,D,O,H,_,nt),H.side=Li,H.needsUpdate=!0,P.renderBufferDirect(N,D,O,H,_,nt),H.side=$n):P.renderBufferDirect(N,D,O,H,_,nt),_.onAfterRender(P,D,N,O,H,nt)}function gi(_,D,N){D.isScene!==!0&&(D=Ae);const O=R.get(_),H=b.state.lights,nt=b.state.shadowsArray,_t=H.state.version,ot=St.getParameters(_,H.state,nt,D,N,b.state.lightProbeGridArray),Mt=St.getProgramCacheKey(ot);let Pt=O.programs;O.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,O.fog=D.fog;const Vt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;O.envMap=X.get(_.envMap||O.environment,Vt),O.envMapRotation=O.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,Pt===void 0&&(_.addEventListener("dispose",Ie),Pt=new Map,O.programs=Pt);let qt=Pt.get(Mt);if(qt!==void 0){if(O.currentProgram===qt&&O.lightsStateVersion===_t)return is(_,ot),qt}else ot.uniforms=St.getUniforms(_),I!==null&&_.isNodeMaterial&&I.build(_,N,ot),_.onBeforeCompile(ot,P),qt=St.acquireProgram(ot,Mt),Pt.set(Mt,qt),O.uniforms=ot.uniforms;const Ct=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ct.clippingPlanes=Ut.uniform),is(_,ot),O.needsLights=ct(_),O.lightsStateVersion=_t,O.needsLights&&(Ct.ambientLightColor.value=H.state.ambient,Ct.lightProbe.value=H.state.probe,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix),O.lightProbeGrid=b.state.lightProbeGridArray.length>0,O.currentProgram=qt,O.uniformsList=null,qt}function Ys(_){if(_.uniformsList===null){const D=_.currentProgram.getUniforms();_.uniformsList=gr.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function is(_,D){const N=R.get(_);N.outputColorSpace=D.outputColorSpace,N.batching=D.batching,N.batchingColor=D.batchingColor,N.instancing=D.instancing,N.instancingColor=D.instancingColor,N.instancingMorph=D.instancingMorph,N.skinning=D.skinning,N.morphTargets=D.morphTargets,N.morphNormals=D.morphNormals,N.morphColors=D.morphColors,N.morphTargetsCount=D.morphTargetsCount,N.numClippingPlanes=D.numClippingPlanes,N.numIntersection=D.numClipIntersection,N.vertexAlphas=D.vertexAlphas,N.vertexTangents=D.vertexTangents,N.toneMapping=D.toneMapping}function ss(_,D){if(_.length===0)return null;if(_.length===1)return _[0].texture!==null?_[0]:null;y.setFromMatrixPosition(D.matrixWorld);for(let N=0,O=_.length;N<O;N++){const H=_[N];if(H.texture!==null&&H.boundingBox.containsPoint(y))return H}return null}function yt(_,D,N,O,H){D.isScene!==!0&&(D=Ae),S.resetTextureUnits();const nt=D.fog,_t=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?D.environment:null,ot=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:oe.workingColorSpace,Mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Pt=X.get(O.envMap||_t,Mt),Vt=O.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,qt=!!N.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ct=!!N.morphAttributes.position,Zt=!!N.morphAttributes.normal,Oe=!!N.morphAttributes.color;let Fe=jn;O.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Fe=P.toneMapping);const Se=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,nn=Se!==void 0?Se.length:0,Nt=R.get(O),yn=b.state.lights;if(le===!0&&(Yt===!0||_!==G)){const we=_===G&&O.id===B;Ut.setState(O,_,we)}let fe=!1;O.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==yn.state.version||Nt.outputColorSpace!==ot||H.isBatchedMesh&&Nt.batching===!1||!H.isBatchedMesh&&Nt.batching===!0||H.isBatchedMesh&&Nt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Nt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Nt.instancing===!1||!H.isInstancedMesh&&Nt.instancing===!0||H.isSkinnedMesh&&Nt.skinning===!1||!H.isSkinnedMesh&&Nt.skinning===!0||H.isInstancedMesh&&Nt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Nt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Nt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Nt.instancingMorph===!1&&H.morphTexture!==null||Nt.envMap!==Pt||O.fog===!0&&Nt.fog!==nt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Ut.numPlanes||Nt.numIntersection!==Ut.numIntersection)||Nt.vertexAlphas!==Vt||Nt.vertexTangents!==qt||Nt.morphTargets!==Ct||Nt.morphNormals!==Zt||Nt.morphColors!==Oe||Nt.toneMapping!==Fe||Nt.morphTargetsCount!==nn||!!Nt.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(fe=!0):(fe=!0,Nt.__version=O.version);let An=Nt.currentProgram;fe===!0&&(An=gi(O,D,H),I&&O.isNodeMaterial&&I.onUpdateProgram(O,An,Nt));let Hn=!1,xi=!1,as=!1;const be=An.getUniforms(),ze=Nt.uniforms;if(At.useProgram(An.program)&&(Hn=!0,xi=!0,as=!0),O.id!==B&&(B=O.id,xi=!0),Nt.needsLights){const we=ss(b.state.lightProbeGridArray,H);Nt.lightProbeGrid!==we&&(Nt.lightProbeGrid=we,xi=!0)}if(Hn||G!==_){At.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),be.setValue(k,"projectionMatrix",_.projectionMatrix),be.setValue(k,"viewMatrix",_.matrixWorldInverse);const _i=be.map.cameraPosition;_i!==void 0&&_i.setValue(k,_e.setFromMatrixPosition(_.matrixWorld)),ce.logarithmicDepthBuffer&&be.setValue(k,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&be.setValue(k,"isOrthographic",_.isOrthographicCamera===!0),G!==_&&(G=_,xi=!0,as=!0)}if(Nt.needsLights&&(yn.state.directionalShadowMap.length>0&&be.setValue(k,"directionalShadowMap",yn.state.directionalShadowMap,S),yn.state.spotShadowMap.length>0&&be.setValue(k,"spotShadowMap",yn.state.spotShadowMap,S),yn.state.pointShadowMap.length>0&&be.setValue(k,"pointShadowMap",yn.state.pointShadowMap,S)),H.isSkinnedMesh){be.setOptional(k,H,"bindMatrix"),be.setOptional(k,H,"bindMatrixInverse");const we=H.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),be.setValue(k,"boneTexture",we.boneTexture,S))}H.isBatchedMesh&&(be.setOptional(k,H,"batchingTexture"),be.setValue(k,"batchingTexture",H._matricesTexture,S),be.setOptional(k,H,"batchingIdTexture"),be.setValue(k,"batchingIdTexture",H._indirectTexture,S),be.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&be.setValue(k,"batchingColorTexture",H._colorsTexture,S));const vi=N.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&zt.update(H,N,An),(xi||Nt.receiveShadow!==H.receiveShadow)&&(Nt.receiveShadow=H.receiveShadow,be.setValue(k,"receiveShadow",H.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&D.environment!==null&&(ze.envMapIntensity.value=D.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=iv()),xi){if(be.setValue(k,"toneMappingExposure",P.toneMappingExposure),Nt.needsLights&&Tt(ze,as),nt&&O.fog===!0&&Z.refreshFogUniforms(ze,nt),Z.refreshMaterialUniforms(ze,O,Gt,Dt,b.state.transmissionRenderTarget[_.id]),Nt.needsLights&&Nt.lightProbeGrid){const we=Nt.lightProbeGrid;ze.probesSH.value=we.texture,ze.probesMin.value.copy(we.boundingBox.min),ze.probesMax.value.copy(we.boundingBox.max),ze.probesResolution.value.copy(we.resolution)}gr.upload(k,Ys(Nt),ze,S)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(gr.upload(k,Ys(Nt),ze,S),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&be.setValue(k,"center",H.center),be.setValue(k,"modelViewMatrix",H.modelViewMatrix),be.setValue(k,"normalMatrix",H.normalMatrix),be.setValue(k,"modelMatrix",H.matrixWorld),O.uniformsGroups!==void 0){const we=O.uniformsGroups;for(let _i=0,rs=we.length;_i<rs;_i++){const Dc=we[_i];K.update(Dc,An),K.bind(Dc,An)}}return An}function Tt(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function ct(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(_,D,N){const O=R.get(_);O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),R.get(_.texture).__webglTexture=D,R.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:N,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){const N=R.get(_);N.__webglFramebuffer=D,N.__useDefaultFramebuffer=D===void 0};const et=k.createFramebuffer();this.setRenderTarget=function(_,D=0,N=0){F=_,z=D,W=N;let O=null,H=!1,nt=!1;if(_){const ot=R.get(_);if(ot.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(k.FRAMEBUFFER,ot.__webglFramebuffer),q.copy(_.viewport),j.copy(_.scissor),Q=_.scissorTest,At.viewport(q),At.scissor(j),At.setScissorTest(Q),B=-1;return}else if(ot.__webglFramebuffer===void 0)S.setupRenderTarget(_);else if(ot.__hasExternalTextures)S.rebindTextures(_,R.get(_.texture).__webglTexture,R.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const Vt=_.depthTexture;if(ot.__boundDepthTexture!==Vt){if(Vt!==null&&R.has(Vt)&&(_.width!==Vt.image.width||_.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(_)}}const Mt=_.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(nt=!0);const Pt=R.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Pt[D])?O=Pt[D][N]:O=Pt[D],H=!0):_.samples>0&&S.useMultisampledRTT(_)===!1?O=R.get(_).__webglMultisampledFramebuffer:Array.isArray(Pt)?O=Pt[N]:O=Pt,q.copy(_.viewport),j.copy(_.scissor),Q=_.scissorTest}else q.copy(ht).multiplyScalar(Gt).floor(),j.copy(kt).multiplyScalar(Gt).floor(),Q=Xt;if(N!==0&&(O=et),At.bindFramebuffer(k.FRAMEBUFFER,O)&&At.drawBuffers(_,O),At.viewport(q),At.scissor(j),At.setScissorTest(Q),H){const ot=R.get(_.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+D,ot.__webglTexture,N)}else if(nt){const ot=D;for(let Mt=0;Mt<_.textures.length;Mt++){const Pt=R.get(_.textures[Mt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Mt,Pt.__webglTexture,N,ot)}}else if(_!==null&&N!==0){const ot=R.get(_.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ot.__webglTexture,N)}B=-1},this.readRenderTargetPixels=function(_,D,N,O,H,nt,_t,ot=0){if(!(_&&_.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=R.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&_t!==void 0&&(Mt=Mt[_t]),Mt){At.bindFramebuffer(k.FRAMEBUFFER,Mt);try{const Pt=_.textures[ot],Vt=Pt.format,qt=Pt.type;if(_.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ot),!ce.textureFormatReadable(Vt)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(qt)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-O&&N>=0&&N<=_.height-H&&k.readPixels(D,N,O,H,V.convert(Vt),V.convert(qt),nt)}finally{const Pt=F!==null?R.get(F).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(_,D,N,O,H,nt,_t,ot=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=R.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&_t!==void 0&&(Mt=Mt[_t]),Mt)if(D>=0&&D<=_.width-O&&N>=0&&N<=_.height-H){At.bindFramebuffer(k.FRAMEBUFFER,Mt);const Pt=_.textures[ot],Vt=Pt.format,qt=Pt.type;if(_.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ot),!ce.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ct=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ct),k.bufferData(k.PIXEL_PACK_BUFFER,nt.byteLength,k.STREAM_READ),k.readPixels(D,N,O,H,V.convert(Vt),V.convert(qt),0);const Zt=F!==null?R.get(F).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,Zt);const Oe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await af(k,Oe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ct),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,nt),k.deleteBuffer(Ct),k.deleteSync(Oe),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,N=0){const O=Math.pow(2,-N),H=Math.floor(_.image.width*O),nt=Math.floor(_.image.height*O),_t=D!==null?D.x:0,ot=D!==null?D.y:0;S.setTexture2D(_,0),k.copyTexSubImage2D(k.TEXTURE_2D,N,0,0,_t,ot,H,nt),At.unbindTexture()};const Ot=k.createFramebuffer(),ft=k.createFramebuffer();this.copyTextureToTexture=function(_,D,N=null,O=null,H=0,nt=0){let _t,ot,Mt,Pt,Vt,qt,Ct,Zt,Oe;const Fe=_.isCompressedTexture?_.mipmaps[nt]:_.image;if(N!==null)_t=N.max.x-N.min.x,ot=N.max.y-N.min.y,Mt=N.isBox3?N.max.z-N.min.z:1,Pt=N.min.x,Vt=N.min.y,qt=N.isBox3?N.min.z:0;else{const ze=Math.pow(2,-H);_t=Math.floor(Fe.width*ze),ot=Math.floor(Fe.height*ze),_.isDataArrayTexture?Mt=Fe.depth:_.isData3DTexture?Mt=Math.floor(Fe.depth*ze):Mt=1,Pt=0,Vt=0,qt=0}O!==null?(Ct=O.x,Zt=O.y,Oe=O.z):(Ct=0,Zt=0,Oe=0);const Se=V.convert(D.format),nn=V.convert(D.type);let Nt;D.isData3DTexture?(S.setTexture3D(D,0),Nt=k.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(S.setTexture2DArray(D,0),Nt=k.TEXTURE_2D_ARRAY):(S.setTexture2D(D,0),Nt=k.TEXTURE_2D),At.activeTexture(k.TEXTURE0),At.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,D.flipY),At.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),At.pixelStorei(k.UNPACK_ALIGNMENT,D.unpackAlignment);const yn=At.getParameter(k.UNPACK_ROW_LENGTH),fe=At.getParameter(k.UNPACK_IMAGE_HEIGHT),An=At.getParameter(k.UNPACK_SKIP_PIXELS),Hn=At.getParameter(k.UNPACK_SKIP_ROWS),xi=At.getParameter(k.UNPACK_SKIP_IMAGES);At.pixelStorei(k.UNPACK_ROW_LENGTH,Fe.width),At.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Fe.height),At.pixelStorei(k.UNPACK_SKIP_PIXELS,Pt),At.pixelStorei(k.UNPACK_SKIP_ROWS,Vt),At.pixelStorei(k.UNPACK_SKIP_IMAGES,qt);const as=_.isDataArrayTexture||_.isData3DTexture,be=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){const ze=R.get(_),vi=R.get(D),we=R.get(ze.__renderTarget),_i=R.get(vi.__renderTarget);At.bindFramebuffer(k.READ_FRAMEBUFFER,we.__webglFramebuffer),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let rs=0;rs<Mt;rs++)as&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,R.get(_).__webglTexture,H,qt+rs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,R.get(D).__webglTexture,nt,Oe+rs)),k.blitFramebuffer(Pt,Vt,_t,ot,Ct,Zt,_t,ot,k.DEPTH_BUFFER_BIT,k.NEAREST);At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(H!==0||_.isRenderTargetTexture||R.has(_)){const ze=R.get(_),vi=R.get(D);At.bindFramebuffer(k.READ_FRAMEBUFFER,Ot),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,ft);for(let we=0;we<Mt;we++)as?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.__webglTexture,H,qt+we):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ze.__webglTexture,H),be?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vi.__webglTexture,nt,Oe+we):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vi.__webglTexture,nt),H!==0?k.blitFramebuffer(Pt,Vt,_t,ot,Ct,Zt,_t,ot,k.COLOR_BUFFER_BIT,k.NEAREST):be?k.copyTexSubImage3D(Nt,nt,Ct,Zt,Oe+we,Pt,Vt,_t,ot):k.copyTexSubImage2D(Nt,nt,Ct,Zt,Pt,Vt,_t,ot);At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else be?_.isDataTexture||_.isData3DTexture?k.texSubImage3D(Nt,nt,Ct,Zt,Oe,_t,ot,Mt,Se,nn,Fe.data):D.isCompressedArrayTexture?k.compressedTexSubImage3D(Nt,nt,Ct,Zt,Oe,_t,ot,Mt,Se,Fe.data):k.texSubImage3D(Nt,nt,Ct,Zt,Oe,_t,ot,Mt,Se,nn,Fe):_.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,nt,Ct,Zt,_t,ot,Se,nn,Fe.data):_.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,nt,Ct,Zt,Fe.width,Fe.height,Se,Fe.data):k.texSubImage2D(k.TEXTURE_2D,nt,Ct,Zt,_t,ot,Se,nn,Fe);At.pixelStorei(k.UNPACK_ROW_LENGTH,yn),At.pixelStorei(k.UNPACK_IMAGE_HEIGHT,fe),At.pixelStorei(k.UNPACK_SKIP_PIXELS,An),At.pixelStorei(k.UNPACK_SKIP_ROWS,Hn),At.pixelStorei(k.UNPACK_SKIP_IMAGES,xi),nt===0&&D.generateMipmaps&&k.generateMipmap(Nt),At.unbindTexture()},this.initRenderTarget=function(_){R.get(_).__webglFramebuffer===void 0&&S.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?S.setTextureCube(_,0):_.isData3DTexture?S.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?S.setTexture2DArray(_,0):S.setTexture2D(_,0),At.unbindTexture()},this.resetState=function(){z=0,W=0,F=null,At.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const xr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class zs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const av=new xc(-1,1,1,-1,0,1);class rv extends en{constructor(){super(),this.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ue([0,2,0,0,2,0],2))}}const ov=new rv;class vc{constructor(t){this._mesh=new ut(ov,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,av)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Gu extends zs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Aa.clone(t.uniforms),this.material=new Je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new vc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class zh extends zs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class lv extends zs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class cv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new wt);this._width=n.width,this._height=n.height,e=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:En}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gu(xr),this.copyPass.material.blending=Jn,this.timer=new op}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,a=this.passes.length;s<a;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}zh!==void 0&&(r instanceof zh?n=!0:r instanceof lv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class hv extends zs{constructor(t,e,n=null,s=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $t}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const uv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Fs extends zs{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new $t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(a,r,{type:En}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new _n(a,r,{type:En});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const h=new _n(a,r,{type:En});h.texture.name="UnrealBloomPass.v"+d,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),a=Math.round(a/2),r=Math.round(r/2)}const o=uv;this.highPassUniforms=Aa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Je({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new wt(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Aa.clone(xr.uniforms),this.blendMaterial=new Je({uniforms:this.copyUniforms,vertexShader:xr.vertexShader,fragmentShader:xr.fragmentShader,premultipliedAlpha:!0,blending:qi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $t,this._oldClearAlpha=1,this._basic=new Ln,this._fsQuad=new vc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,s),this.renderTargetsVertical[a].setSize(n,s),this.separableBlurMaterials[a].uniforms.invSize.value=new wt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Fs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Fs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Je({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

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

		}`},or={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class fv extends zs{constructor(){super(),this.isOutputPass=!0,this.uniforms=Aa.clone(or.uniforms),this.material=new Pu({name:or.name,uniforms:this.uniforms,vertexShader:or.vertexShader,fragmentShader:or.fragmentShader}),this._fsQuad=new vc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},oe.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$l?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Kl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Gr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===jl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ql?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Jl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class pv extends xu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new jt;t.deleteAttribute("uv");const e=new Te({side:un}),n=new Te,s=new gc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const a=new ut(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new bu(t,n,6),o=new Ge;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);const l=new ut(t,ws(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new ut(t,ws(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const d=new ut(t,ws(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const u=new ut(t,ws(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const h=new ut(t,ws(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const f=new ut(t,ws(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ws(i){return new jf({color:0,emissive:16777215,emissiveIntensity:i})}function Un(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function je(i,t){const e=Un(t),n=i-1,s=new Float32Array(i*i);for(let a=0;a<s.length;a++)s[a]=e();return(a,r,o=5,l=4)=>{let c=0,d=.5,u=0,h=l;for(let f=0;f<o;f++){let g=a*h,M=r*h;g-=Math.floor(g/i)*i,M-=Math.floor(M/i)*i;const p=g|0,m=M|0,v=g-p,T=M-m,y=v*v*(3-2*v),A=T*T*(3-2*T),b=p&n,w=(m&n)*i,x=p+1&n,E=(m+1&n)*i,P=s[w+b],L=s[w+x],I=s[E+b],z=s[E+x];c+=((P+(L-P)*y)*(1-A)+(I+(z-I)*y)*A)*d,u+=d,d*=.5,h*=2}return c/u}}function fn(i,t,e=5,n=4,s=1,a=1,r=0,o=0){const l=new Float32Array(i*i),c=1/i;for(let d=0;d<i;d++){const u=d*c*a+o,h=d*i;for(let f=0;f<i;f++)l[h+f]=t(f*c*s+r,u,e,n)}return l}function me(i,t=!0,e=1,n=1){const s=new Di(i);return s.wrapS=ba,s.wrapT=ba,s.repeat.set(e,n),s.anisotropy=8,s.colorSpace=t?qe:li,s.needsUpdate=!0,s}function Ui(i,t=2.6){const e=i.width,n=i.height,a=i.getContext("2d").getImageData(0,0,e,n).data,r=document.createElement("canvas");r.width=e,r.height=n;const o=r.getContext("2d"),l=o.createImageData(e,n),c=l.data,d=t/255;for(let u=0;u<n;u++){const h=(u===0?n-1:u-1)*e,f=u*e,g=(u===n-1?0:u+1)*e;for(let M=0;M<e;M++){const p=M===0?e-1:M-1,m=M===e-1?0:M+1,v=a[h+p<<2],T=a[h+M<<2],y=a[h+m<<2],A=a[f+p<<2],b=a[f+m<<2],w=a[g+p<<2],x=a[g+M<<2],E=a[g+m<<2];let P=-(y+2*b+E-(v+2*A+w))*d,L=(w+2*x+E-(v+2*T+y))*d;const I=1/Math.sqrt(P*P+L*L+1);P*=I,L*=I;const z=f+M<<2;c[z]=P*127.5+127.5|0,c[z+1]=L*127.5+127.5|0,c[z+2]=I*127.5+127.5|0,c[z+3]=255}}return o.putImageData(l,0,0),r}function _c(i,t,e,n,s,a,r=.55){const o=(l,c,d,u,h,f,g)=>{const p=Math.max(8,Math.floor(u/2.6)),m=[];let v=l,T=c,y=d,A=(s()-.5)*.08;for(let b=0;b<=p;b++){const w=b/p;m.push({x:v,y:T,w:Math.max(.25,h*Math.pow(1-w,1.35)),t:w}),A+=(s()-.5)*.05,A*=.92;const x=s()<.045?(s()-.5)*.72:(s()-.5)*.22;y+=A+x,v+=Math.cos(y)*(2.6*(.75+s()*.55)),T+=Math.sin(y)*(2.6*(.75+s()*.55)),g===0&&w>.16&&w<.72&&s()<.018&&o(v,T,y+(s()<.5?1:-1)*(.35+s()*.55),u*(.25+s()*.3),Math.max(.45,h*(1-w)*.72),f*.78,1)}i.save(),i.lineCap="round",i.lineJoin="round";for(let b=0;b<m.length-1;b++){const w=m[b],x=m[b+1],E=Math.sin((1-w.t)*Math.PI*.5);i.strokeStyle=`rgba(18, 17, 15, ${(.22*E).toFixed(3)})`,i.lineWidth=w.w*2.2+.6,i.beginPath(),i.moveTo(w.x,w.y),i.lineTo(x.x,x.y),i.stroke()}i.restore(),i.save(),i.lineCap="round",i.lineJoin="round";for(let b=0;b<m.length-1;b++){const w=m[b],x=m[b+1],E=Math.pow(1-w.t,.7),P=.65+.35*Math.sin(b*.7+g*3);i.strokeStyle=`rgba(26, 24, 20, ${(f*E*P).toFixed(3)})`,i.lineWidth=w.w,i.beginPath(),i.moveTo(w.x,w.y),i.lineTo(x.x,x.y),i.stroke()}i.restore(),t.save(),t.lineCap="round",t.lineJoin="round";for(let b=0;b<m.length-1;b++){const w=m[b],x=m[b+1],E=1-w.t;t.strokeStyle=`rgba(18, 18, 18, ${(.72*E).toFixed(3)})`,t.lineWidth=Math.max(.5,w.w*1.05),t.beginPath(),t.moveTo(w.x,w.y),t.lineTo(x.x,x.y),t.stroke()}t.restore()};for(let l=0;l<a;l++){const c=l%3,d=c===0?s()<.5?512:8:s()*e,u=c===1?s()<.5?512:8:s()*n*.85,h=c===0?(d<e*.5?0:Math.PI)+(s()-.5)*1.1:Math.PI*.5+(s()-.5)*1.2;o(d,u,h,120+s()*210,1.35+s()*1.25,.36+s()*r,0)}}function Ne(i,t,e,n,s,a,r,o,l,c=1){i.save();for(let d=0;d<s;d++){const u=n()*t,h=n()*e,f=18+n()*(t*.12),g=(24+n()*(e*.2))*c,M=Math.max(f,g),p=i.createRadialGradient(u,h,2,u,h,M);p.addColorStop(0,`rgba(${a},${r},${o},${(.14+n()*l).toFixed(3)})`),p.addColorStop(.58,`rgba(${a},${r},${o},${(n()*l*.42).toFixed(3)})`),p.addColorStop(1,`rgba(${a},${r},${o},0)`),i.fillStyle=p,i.save(),i.translate(u,h),i.scale(f/M,g/M),i.beginPath(),i.arc(0,0,M,0,Math.PI*2),i.fill(),i.restore()}i.restore()}function pn(i,t,e,n){const s=e|0,a=n|0,r=e-s,o=n-a,l=t-1,c=s+1&l,d=(a+1&l)*t,u=(a&l)*t,h=i[u+(s&l)],f=i[u+c],g=i[d+(s&l)],M=i[d+c];return h+(f-h)*r+(g+(M-g)*r-(h+(f-h)*r))*o}const Fo=new Map;function mn(i,t){return Fo.has(i)||Fo.set(i,t()),Fo.get(i)}function Mc(){return mn("walls",mv)}function mv(){const t=Un(4041),e=je(128,1337),n=je(128,9913),s=je(64,3307),a=fn(256,e,5,4),r=fn(256,n,4,16),o=fn(256,s,4,5,1,1,.17,.09),l=document.createElement("canvas"),c=document.createElement("canvas"),d=document.createElement("canvas");l.width=c.width=d.width=1024,l.height=c.height=d.height=1024;const u=l.getContext("2d"),h=c.getContext("2d"),f=d.getContext("2d"),g=u.createImageData(1024,1024),M=h.createImageData(1024,1024),p=f.createImageData(1024,1024);for(let F=0;F<1024;F++){const B=F/1024,G=B>.565,q=B>.548&&B<=.565,j=B>.92,Q=F*.25;for(let $=0;$<1024;$++){const dt=$*.25,pt=pn(a,256,dt,Q),Dt=pn(r,256,dt,Q),Gt=pn(o,256,dt,Q),Y=Math.sin($*12.9898+F*78.233)*43758.5453%1,lt=(Y-Math.floor(Y))*2-1,ht=(F*1024+$)*4,kt=.72+.36*pt;let Xt=(44+pt*24+Dt*14+lt*4)*kt,Ht=(44+pt*23+Dt*13+lt*4)*kt,le=(41+pt*20+Dt*11+lt*3)*kt,Yt=132+pt*72+Dt*36+lt*10,se=218+pt*24-Dt*14;if(q)Gt>.32&&(Xt=30+Dt*12+lt*3,Ht=29+Dt*11+lt*3,le=26+Dt*10+lt*2,Yt=158+Dt*22,se=165+Dt*34);else if(G&&!j){const Jt=Gt,ce=Jt>=.34&&Jt<.375;Jt<.34||B>.85&&pt<.56?(Xt*=.68,Ht*=.68,le*=.7,Yt=90+Dt*42+lt*12,se=238):(Xt=(36+pt*18+Dt*10+lt*3)*kt,Ht=(42+pt*19+Dt*11+lt*3)*kt,le=(36+pt*15+Dt*9+lt*2)*kt,Yt=178+Dt*22+lt*4,se=128+pt*48+(Jt<.42?32:0),ce&&(Xt+=13,Ht+=12,le+=10,Yt+=26))}else j&&(Xt*=.55,Ht*=.54,le*=.52,se=232);const _e=Math.min(1,B/.2),ne=Math.min(1,(1-B)/.24),Ae=.42+.58*Math.min(_e,ne);Xt*=Ae,Ht*=Ae,le*=Ae;const Me=Math.min($%512,512-$%512),Ze=Math.min(F%512,512-F%512);if(Me<6||B<.55&&Ze<4){const Jt=Math.min(Me/6,Ze/4),ce=.42+.58*Jt;Xt*=ce,Ht*=ce,le*=ce,Yt*=.35+.65*Jt,se=244}g.data[ht]=Math.max(0,Math.min(255,Xt)),g.data[ht+1]=Math.max(0,Math.min(255,Ht)),g.data[ht+2]=Math.max(0,Math.min(255,le)),g.data[ht+3]=255;const k=Math.max(0,Math.min(255,Yt));M.data[ht]=M.data[ht+1]=M.data[ht+2]=k,M.data[ht+3]=255;const Le=Math.max(0,Math.min(255,se));p.data[ht]=p.data[ht+1]=p.data[ht+2]=Le,p.data[ht+3]=255}}u.putImageData(g,0,0),h.putImageData(M,0,0),f.putImageData(p,0,0);const m=[[128,190],[384,190],[640,190],[896,190],[128,440],[384,440],[640,440],[896,440],[128,720],[384,720],[640,720],[896,720],[256,315],[768,315],[256,865],[768,865]];for(let F=0;F<m.length;F++){const[B,G]=m[F],q=t()*Math.PI,j=F%3===0,Q=u.createRadialGradient(B,G,3,B,G,19);Q.addColorStop(0,"rgba(58, 30, 16, 0.58)"),Q.addColorStop(.55,"rgba(66, 36, 18, 0.24)"),Q.addColorStop(1,"rgba(66, 36, 18, 0)"),u.fillStyle=Q,u.beginPath(),u.arc(B,G,19,0,Math.PI*2),u.fill();const $=u.createLinearGradient(0,G+4,0,G+58+t()*34);$.addColorStop(0,"rgba(62, 32, 16, 0.42)"),$.addColorStop(1,"rgba(62, 32, 16, 0)"),u.fillStyle=$,u.fillRect(B-2.5,G+4,5,58+t()*34),u.fillStyle="rgba(10, 9, 8, 0.72)",u.beginPath(),u.arc(B+1.5,G+2.2,9.5,0,Math.PI*2),u.fill();const dt=u.createLinearGradient(B-8,G-8,B+8,G+8);if(dt.addColorStop(0,"#3e3b36"),dt.addColorStop(.5,"#2b2925"),dt.addColorStop(1,"#1a1917"),u.fillStyle=dt,u.beginPath(),u.arc(B,G,8.8,0,Math.PI*2),u.fill(),f.fillStyle="rgb(188, 188, 188)",f.beginPath(),f.arc(B,G,8.8,0,Math.PI*2),f.fill(),h.fillStyle="rgb(200, 200, 200)",h.beginPath(),h.arc(B,G,9,0,Math.PI*2),h.fill(),u.save(),u.translate(B,G),u.rotate(q),h.save(),h.translate(B,G),h.rotate(q),j){u.fillStyle="#383530",u.beginPath();for(let pt=0;pt<6;pt++){const Dt=pt/6*Math.PI*2;pt===0?u.moveTo(Math.cos(Dt)*5.8,Math.sin(Dt)*5.8):u.lineTo(Math.cos(Dt)*5.8,Math.sin(Dt)*5.8)}u.closePath(),u.fill(),u.strokeStyle="rgba(18, 16, 14, 0.75)",u.lineWidth=1,u.stroke(),h.fillStyle="rgb(225, 225, 225)",h.beginPath();for(let pt=0;pt<6;pt++){const Dt=pt/6*Math.PI*2;pt===0?h.moveTo(Math.cos(Dt)*5.8,Math.sin(Dt)*5.8):h.lineTo(Math.cos(Dt)*5.8,Math.sin(Dt)*5.8)}h.closePath(),h.fill()}else{const pt=u.createRadialGradient(-1.5,-1.5,.5,0,0,6);pt.addColorStop(0,"#4a4741"),pt.addColorStop(1,"#201e1c"),u.fillStyle=pt,u.beginPath(),u.arc(0,0,5.8,0,Math.PI*2),u.fill(),h.fillStyle="rgb(222, 222, 222)",h.beginPath(),h.arc(0,0,5.8,0,Math.PI*2),h.fill(),u.fillStyle="rgba(14, 13, 12, 0.9)",h.fillStyle="rgb(28, 28, 28)",u.fillRect(-4.6,-1,9.2,2),h.fillRect(-4.6,-1,9.2,2),F%2===0&&(u.fillRect(-1,-4.6,2,9.2),h.fillRect(-1,-4.6,2,9.2))}u.restore(),h.restore()}Ne(u,1024,1024,t,24,22,20,17,.32,1.5),Ne(u,1024,1024,t,14,68,38,18,.22,1.7),Ne(u,1024,1024,t,12,28,38,25,.24,1.2),Ne(u,1024,1024,t,10,132,128,118,.13,1.3),Ne(f,1024,1024,t,16,48,48,48,.42,1.4),_c(u,h,1024,1024,t,3,.46);const v=Ui(c,3.1),T=new Te({map:me(l,!0,1,1),normalMap:me(v,!1,1,1),normalScale:new wt(1.05,1.05),roughnessMap:me(d,!1,1,1),roughness:.94,metalness:.04}),y=document.createElement("canvas");y.width=y.height=1024;const A=y.getContext("2d");A.drawImage(l,0,0);const b=document.createElement("canvas");b.width=b.height=1024;const w=b.getContext("2d");w.save(),w.translate(1024*.5,1024*.36),w.rotate(-.022),w.fillStyle="rgba(148, 132, 92, 0.72)",w.font='bold 112px "Courier New", Consolas, monospace',w.textAlign="center",w.textBaseline="middle",w.fillText("Б-4",0,-18),w.fillStyle="rgba(132, 122, 102, 0.65)",w.font='bold 38px "Courier New", Consolas, monospace',w.fillText("сек. II",0,56),w.fillStyle="rgba(118, 52, 42, 0.58)",w.fillRect(-130,22,260,7),w.globalCompositeOperation="destination-out",w.fillStyle="rgba(0,0,0,1)",w.fillRect(-122,-78,8,140),w.fillRect(-52,-78,7,140),w.fillRect(36,-78,8,140),w.fillRect(102,-78,6,140),w.fillRect(-170,-24,340,5);for(let F=0;F<650;F++){const B=(t()-.5)*340,G=(t()-.5)*180,q=1+t()*5.5;w.globalAlpha=.25+t()*.65,w.beginPath(),w.arc(B,G,q,0,Math.PI*2),w.fill()}w.restore(),w.save();for(const F of[-88,-14,62]){const B=w.createLinearGradient(0,378.88,0,491.52);B.addColorStop(0,"rgba(130, 114, 78, 0.32)"),B.addColorStop(1,"rgba(130, 114, 78, 0)"),w.fillStyle=B,w.fillRect(1024*.5+F,1024*.37,3+t()*4,1024*.11)}w.restore(),A.save(),A.globalAlpha=.54,A.drawImage(b,0,0),A.restore(),Ne(A,1024,1024,t,8,22,20,17,.28,1.4);const x=new Te({map:me(y,!0,1,1),normalMap:T.normalMap,normalScale:T.normalScale,roughnessMap:T.roughnessMap,roughness:.94,metalness:.04}),E=document.createElement("canvas");E.width=E.height=1024;const P=E.getContext("2d");P.save(),P.translate(1024,0),P.scale(-1,1),P.drawImage(l,0,0),P.restore(),Ne(P,1024,1024,t,18,28,30,26,.34,1.3),Ne(P,1024,1024,t,10,20,18,16,.32,1.6);const L=new Te({map:me(E,!0,1,1),normalMap:T.normalMap,normalScale:T.normalScale,roughnessMap:T.roughnessMap,roughness:.94,metalness:.04}),I=document.createElement("canvas");I.width=I.height=1024;const z=I.getContext("2d");z.drawImage(l,0,0),z.fillStyle="rgba(30, 34, 29, 0.82)",z.fillRect(0,1024*.568,1024,1024*.35),Ne(z,1024,1024,t,24,34,38,32,.28,1.4),Ne(z,1024,1024,t,14,16,15,13,.36,1.2);const W=new Te({map:me(I,!0,1,1),normalMap:T.normalMap,normalScale:T.normalScale,roughnessMap:T.roughnessMap,roughness:.94,metalness:.04});return{wallMat:T,wallAltMat:L,wallCleanMat:W,wallStencilMat:x}}function ku(){return mn("floor",gv)}function gv(){const t=Un(7719),e=je(128,2203),n=je(128,5501),s=fn(256,e,5,4),a=fn(256,n,4,18),r=fn(256,e,4,4,.85,.85,.4,.2),o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");o.width=l.width=c.width=1024,o.height=l.height=c.height=1024;const d=o.getContext("2d"),u=l.getContext("2d"),h=c.getContext("2d"),f=d.createImageData(1024,1024),g=u.createImageData(1024,1024),M=h.createImageData(1024,1024),p=256;for(let v=0;v<1024;v++){const T=v/p|0,y=v%p,A=Math.min(y,p-y),b=v*.25;for(let w=0;w<1024;w++){const x=w*.25,E=pn(s,256,x,b),P=pn(a,256,x,b),L=pn(r,256,x,b),I=Math.sin(w*19.19+v*47.73)*28411.13%1,z=(I-Math.floor(I))*2-1,F=((w/p|0)*17+T*31)%21-10,B=w%p,G=Math.min(B,p-B,A),q=G<7,j=G>=7&&G<13,Q=(v*1024+w)*4;let $=56+E*30+P*18+F*1.15+z*4,dt=55+E*28+P*16+F*.95+z*4,pt=50+E*24+P*14+F*.75+z*3,Dt=162+E*48+P*32+z*9,Gt=152+E*64-P*22;if(L<.36){const Y=(.36-L)/.36;$*=1-Y*.36,dt*=1-Y*.34,pt*=1-Y*.32,Gt=24+(1-Y)*95}if(j){const Y=(G-7)/6;Dt*=.65+.35*Y,$*=.82+.18*Y,dt*=.82+.18*Y,pt*=.82+.18*Y}q&&($=18+P*18,dt=17+P*16,pt=15+P*14,Dt=26+P*24,Gt=242),f.data[Q]=Math.max(0,Math.min(255,$)),f.data[Q+1]=Math.max(0,Math.min(255,dt)),f.data[Q+2]=Math.max(0,Math.min(255,pt)),f.data[Q+3]=255,g.data[Q]=g.data[Q+1]=g.data[Q+2]=Math.max(0,Math.min(255,Dt)),g.data[Q+3]=255,M.data[Q]=M.data[Q+1]=M.data[Q+2]=Math.max(0,Math.min(255,Gt)),M.data[Q+3]=255}}d.putImageData(f,0,0),u.putImageData(g,0,0),h.putImageData(M,0,0);for(let v=0;v<420;v++){const T=t()*1024,y=t()*1024,A=1+t()*3.2,b=35+Math.floor(t()*55);d.fillStyle=`rgb(${b},${b-2},${b-5})`,d.beginPath(),d.arc(T,y,A,0,Math.PI*2),d.fill(),u.fillStyle="rgb(245,245,245)",u.beginPath(),u.arc(T,y,A,0,Math.PI*2),u.fill()}Ne(d,1024,1024,t,22,18,16,14,.36,.9),Ne(d,1024,1024,t,10,64,34,18,.24,1),_c(d,u,1024,1024,t,4,.44);const m=Ui(l,3.3);return new Te({map:me(o,!0,1,1),normalMap:me(m,!1,1,1),normalScale:new wt(1,1),roughnessMap:me(c,!1,1,1),roughness:.88,metalness:.16})}function Hu(){return mn("ceiling",xv)}function xv(){const t=Un(9081),e=je(128,6103),n=je(128,1117),s=fn(128,e,4,4),a=fn(128,n,4,18),r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas");r.width=o.width=l.width=512,r.height=o.height=l.height=512;const c=r.getContext("2d"),d=o.getContext("2d"),u=l.getContext("2d"),h=c.createImageData(512,512),f=d.createImageData(512,512),g=u.createImageData(512,512),M=128;for(let p=0;p<512;p++){const m=p%M,v=p*.25,T=p/M|0;for(let y=0;y<512;y++){const A=y%M,b=y*.25,w=y/M|0,x=pn(s,128,b,v),E=pn(a,128,b,v),P=Math.sin(y*17.3+p*53.7)*24113.19%1,L=(P-Math.floor(P))*2-1,I=(w*13+T*29)%15-7,z=Math.min(A,M-A,m,M-m),W=z<5,F=z>=5&&z<8,B=(p*512+y)*4,G=L>.62?-14:0;let q=46+x*24+E*14+I+G,j=45+x*22+E*13+I+G,Q=41+x*19+E*11+I*.8+G,$=152+E*42+G*3,dt=228+x*20;F?(q*=.72,j*=.72,Q*=.72,$=92):W&&(q=26+E*10,j=26+E*9,Q=24+E*9,$=180,dt=212+E*18),h.data[B]=Math.max(0,Math.min(255,q)),h.data[B+1]=Math.max(0,Math.min(255,j)),h.data[B+2]=Math.max(0,Math.min(255,Q)),h.data[B+3]=255,f.data[B]=f.data[B+1]=f.data[B+2]=Math.max(0,Math.min(255,$)),f.data[B+3]=255,g.data[B]=g.data[B+1]=g.data[B+2]=Math.max(0,Math.min(255,dt)),g.data[B+3]=255}}c.putImageData(h,0,0),d.putImageData(f,0,0),u.putImageData(g,0,0);for(let p=0;p<8;p++){const m=t()*512,v=t()*512,T=28+t()*68,y=c.createRadialGradient(m,v,6,m,v,T);y.addColorStop(0,"rgba(34, 24, 14, 0.36)"),y.addColorStop(.75,"rgba(54, 38, 22, 0.24)"),y.addColorStop(.92,"rgba(66, 48, 28, 0.38)"),y.addColorStop(1,"rgba(66, 48, 28, 0)"),c.fillStyle=y,c.beginPath(),c.arc(m,v,T,0,Math.PI*2),c.fill()}return Ne(c,512,512,t,18,14,13,12,.38,1),_c(c,d,512,512,t,2,.36),new Te({map:me(r,!0,1,1),normalMap:me(Ui(o,2.5),!1,1,1),normalScale:new wt(.95,.95),roughnessMap:me(l,!1,1,1),roughness:.94,metalness:.04,envMapIntensity:.14})}function Wu(){return mn("lampHousing",()=>{const e=Un(4813),n=je(64,4801),s=fn(128,n,4,5),a=document.createElement("canvas"),r=document.createElement("canvas"),o=document.createElement("canvas");a.width=r.width=o.width=512,a.height=r.height=o.height=256;const l=a.getContext("2d"),c=r.getContext("2d"),d=o.getContext("2d"),u=l.createImageData(512,256),h=c.createImageData(512,256),f=d.createImageData(512,256);for(let g=0;g<256;g++){const M=g/256*128,p=g/256,m=Math.max(0,1-Math.min(p,1-p)/.18);for(let v=0;v<512;v++){const T=v/512*128,y=pn(s,128,T,M),A=v/512,b=Math.max(0,1-Math.min(A,1-A)/.22),w=y+m*.4>.78;let x=64+y*24-b*26,E=65+y*23-b*28,P=60+y*20-b*28,L=160+y*35,I=110+y*48+b*65;w&&(x=66+y*28,E=34+y*16,P=20+y*10,L=120+y*30,I=215);const z=(g*512+v)*4;u.data[z]=Math.max(0,Math.min(255,x)),u.data[z+1]=Math.max(0,Math.min(255,E)),u.data[z+2]=Math.max(0,Math.min(255,P)),u.data[z+3]=255,h.data[z]=h.data[z+1]=h.data[z+2]=Math.min(255,L),h.data[z+3]=255,f.data[z]=f.data[z+1]=f.data[z+2]=Math.min(255,I),f.data[z+3]=255}}l.putImageData(u,0,0),c.putImageData(h,0,0),d.putImageData(f,0,0),l.fillStyle="rgba(12, 11, 10, 0.8)",c.fillStyle="rgb(20, 20, 20)";for(let g=0;g<6;g++)l.fillRect(60+g*22,256*.2,8,256*.22),c.fillRect(60+g*22,256*.2,8,256*.22),l.fillRect(332+g*22,256*.2,8,256*.22),c.fillRect(332+g*22,256*.2,8,256*.22);return Ne(l,512,256,e,10,18,16,13,.34,1),new Te({map:me(a,!0,1,1),normalMap:me(Ui(r,2.2),!1,1,1),normalScale:new wt(.85,.85),roughnessMap:me(o,!1,1,1),roughness:.65,metalness:.72})})}function vv(i){return new Je({uniforms:{uColor:{value:new $t(i)},uPower:{value:1},uTime:{value:0},uPhase:{value:Math.random()*50}},vertexShader:`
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
    `})}function vr(i=[68,66,62]){const t=`metal_${i.join("_")}`;return mn(t,()=>{const e=mn("metal_base_textures",()=>_v());return new Te({map:e.map,normalMap:e.normalMap,normalScale:new wt(.45,.45),roughnessMap:e.roughnessMap,metalnessMap:e.metalnessMap,roughness:.9,metalness:.62,envMapIntensity:.25,color:new $t(i[0]/72,i[1]/70,i[2]/65)})})}function _v(){const t=Un(3191),e=je(64,4447),n=je(64,7211),s=je(64,9127),a=[62,60,56],r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");r.width=o.width=l.width=c.width=512,r.height=o.height=l.height=c.height=512;const d=r.getContext("2d"),u=o.getContext("2d"),h=l.getContext("2d"),f=c.getContext("2d"),g=d.createImageData(512,512),M=u.createImageData(512,512),p=h.createImageData(512,512),m=f.createImageData(512,512),v=fn(128,e,5,3),T=fn(128,n,4,9),y=fn(128,s,3,6);for(let A=0;A<512;A++){const b=A*.25;for(let w=0;w<512;w++){const x=w*.25,E=pn(v,128,x,b),P=pn(T,128,x,b),L=pn(y,128,x,b),I=(A*512+w)*4,z=E+(P-.5)*.14-.6,W=z>0?Math.min(1,z/.24):0,F=W>.2?Math.max(0,(L-.44)*1.1)*W:0,B=1-F*.26,G=(a[0]*(.8+E*.28+P*.08)+W*24)*B,q=(a[1]*(.8+E*.28+P*.08)+W*6)*B,j=(a[2]*(.8+E*.28+P*.07)-W*8)*B,Q=148+(P-.5)*14-W*34-F*22,$=112+P*28+W*96,dt=186-W*124;g.data[I]=Math.max(0,Math.min(255,G)),g.data[I+1]=Math.max(0,Math.min(255,q)),g.data[I+2]=Math.max(0,Math.min(255,j)),g.data[I+3]=255;const pt=Math.max(0,Math.min(255,Q));M.data[I]=M.data[I+1]=M.data[I+2]=pt,M.data[I+3]=255;const Dt=Math.max(0,Math.min(255,$));p.data[I]=p.data[I+1]=p.data[I+2]=Dt,p.data[I+3]=255;const Gt=Math.max(0,Math.min(255,dt));m.data[I]=m.data[I+1]=m.data[I+2]=Gt,m.data[I+3]=255}}d.putImageData(g,0,0),u.putImageData(M,0,0),h.putImageData(p,0,0),f.putImageData(m,0,0);for(let A=0;A<20;A++){const b=t()*512,w=t()*512,x=14+t()*64,E=(t()-.5)*2.2,P=b+Math.cos(E)*x,L=w+Math.sin(E)*x,I=.7+t()*.8;d.strokeStyle="rgba(118,114,106,0.18)",d.lineWidth=I,d.beginPath(),d.moveTo(b,w),d.lineTo(P,L),d.stroke(),u.strokeStyle="rgba(105,105,105,0.45)",u.lineWidth=I,u.beginPath(),u.moveTo(b,w),u.lineTo(P,L),u.stroke(),h.strokeStyle="rgba(72,72,72,0.45)",h.lineWidth=I,h.beginPath(),h.moveTo(b,w),h.lineTo(P,L),h.stroke()}return{map:me(r,!0,1,1),normalMap:me(Ui(o,1.6),!1,1,1),roughnessMap:me(l,!1,1,1),metalnessMap:me(c,!1,1,1)}}function Xu(){return mn("wood",Mv)}function Mv(){const t=Un(8821),e=je(96,8821),n=je(96,3319),s=document.createElement("canvas"),a=document.createElement("canvas"),r=document.createElement("canvas");s.width=a.width=r.width=512,s.height=a.height=r.height=512;const o=s.getContext("2d"),l=a.getContext("2d"),c=r.getContext("2d"),d=o.createImageData(512,512),u=l.createImageData(512,512),h=c.createImageData(512,512),f=4,g=512/f,M=Array.from({length:f},()=>({tint:(t()-.5)*18,offsetX:t()*3.1,offsetY:t()*3.1,freq:.24+t()*.16}));for(let p=0;p<512;p++){const m=p/512;for(let v=0;v<512;v++){const T=Math.min(f-1,Math.floor(v/g)),y=M[T],A=v-T*g,b=v/512,w=e(b*1.4+y.offsetX,m*.45+y.offsetY,4,4)*10.5,x=Math.sin((A+w)*y.freq)*.5+.5,E=n(b*10+y.offsetX,m*.65+y.offsetY,3,6),P=n(b*26+y.offsetY,m*1.1,2,8),L=Math.min(A,g-A),I=L<2.5,z=L>=2.5&&L<7,W=(p*512+v)*4;let F=82+y.tint+x*18+E*16+P*8,B=64+y.tint*.8+x*13+E*12+P*6,G=45+y.tint*.55+x*8+E*9+P*4,q=132+x*26+E*40+P*18,j=186+(1-x)*34+(1-E)*18;const Q=Math.min(m,1-m);if(Q<.08){const $=Q/.08;F*=.72+.28*$,B*=.72+.28*$,G*=.72+.28*$}if(z){const $=(L-2.5)/4.5;F*=.78+.22*$,B*=.78+.22*$,G*=.78+.22*$,q*=.68+.32*$}I&&(F=38,B=30,G=22,q=42,j=235),d.data[W]=Math.max(0,Math.min(255,F)),d.data[W+1]=Math.max(0,Math.min(255,B)),d.data[W+2]=Math.max(0,Math.min(255,G)),d.data[W+3]=255,u.data[W]=u.data[W+1]=u.data[W+2]=Math.max(0,Math.min(255,q)),u.data[W+3]=255,h.data[W]=h.data[W+1]=h.data[W+2]=Math.max(0,Math.min(255,j)),h.data[W+3]=255}}o.putImageData(d,0,0),l.putImageData(u,0,0),c.putImageData(h,0,0);for(let p=0;p<6;p++){const m=22+t()*468,v=50+t()*412,T=4+t()*5,y=9+t()*11,A=o.createRadialGradient(m,v,1,m,v,y);A.addColorStop(0,"rgba(32, 22, 14, 0.78)"),A.addColorStop(.55,"rgba(54, 38, 24, 0.42)"),A.addColorStop(1,"rgba(54, 38, 24, 0)"),o.save(),o.translate(m,v),o.scale(T/y,1),o.fillStyle=A,o.beginPath(),o.arc(0,0,y,0,Math.PI*2),o.fill(),o.restore()}for(let p=0;p<f;p++){const m=p*g;for(const v of[18,494])for(const T of[m+22,m+g-22])o.fillStyle="rgba(26, 22, 19, 0.85)",o.beginPath(),o.arc(T,v,3.4,0,Math.PI*2),o.fill(),l.fillStyle="rgb(235, 235, 235)",l.beginPath(),l.arc(T,v,3.2,0,Math.PI*2),l.fill()}return Ne(o,512,512,t,10,20,16,11,.28,1.3),new Te({map:me(s,!0,1,1),normalMap:me(Ui(a,1.9),!1,1,1),normalScale:new wt(.75,.75),roughnessMap:me(r,!1,1,1),roughness:.9,metalness:.04})}function qu(){return mn("tableTop",yv)}function yv(){const t=Un(5519),e=je(96,2293),n=document.createElement("canvas"),s=document.createElement("canvas"),a=document.createElement("canvas");n.width=s.width=a.width=512,n.height=s.height=a.height=512;const r=n.getContext("2d"),o=s.getContext("2d"),l=a.getContext("2d"),c=r.createImageData(512,512),d=o.createImageData(512,512),u=l.createImageData(512,512),h=fn(128,e,4,4);for(let f=0;f<512;f++){const g=f/512,M=f*.25;for(let p=0;p<512;p++){const m=p/512,v=pn(h,128,p*.25,M),T=Math.min(m,g,1-m,1-g),y=Math.max(0,Math.min(1,(.095-T)/.095)),A=Math.max(0,Math.min(1,(v-.3)/.28)),b=y*y*A,w=Math.max(0,Math.min(1,(v-.56)/.34)),x=(f*512+p)*4,E=46+v*22+w*28+b*42,P=52+v*22+w*22+b*12,L=45+v*18+w*18-b*8;c.data[x]=Math.min(255,E),c.data[x+1]=Math.min(255,P),c.data[x+2]=Math.min(255,L),c.data[x+3]=255;const I=152+v*26-b*32;d.data[x]=d.data[x+1]=d.data[x+2]=Math.max(0,Math.min(255,I)),d.data[x+3]=255;const z=128+v*52+b*82;u.data[x]=u.data[x+1]=u.data[x+2]=Math.max(0,Math.min(255,z)),u.data[x+3]=255}}r.putImageData(c,0,0),o.putImageData(d,0,0),l.putImageData(u,0,0),Ne(r,512,512,t,14,18,16,12,.34,1),Ne(l,512,512,t,8,36,36,36,.42,1),r.lineCap="round",o.lineCap="round",l.lineCap="round";for(let f=0;f<22;f++){const g=t()*512,M=t()*512,p=16+t()*78,m=t()*Math.PI*2,v=g+Math.cos(m)*p,T=M+Math.sin(m)*p,y=1.1+t()*.9;r.strokeStyle="rgba(128, 124, 114, 0.18)",r.lineWidth=y,r.beginPath(),r.moveTo(g,M),r.lineTo(v,T),r.stroke(),o.strokeStyle="rgba(98, 98, 98, 0.32)",o.lineWidth=y+.8,o.beginPath(),o.moveTo(g,M),o.lineTo(v,T),o.stroke(),l.strokeStyle="rgba(68, 68, 68, 0.38)",l.lineWidth=y+.6,l.beginPath(),l.moveTo(g,M),l.lineTo(v,T),l.stroke()}return new Te({map:me(n,!0,1,1),normalMap:me(Ui(s,1.4),!1,1,1),normalScale:new wt(.45,.45),roughnessMap:me(a,!1,1,1),roughness:.72,metalness:.42,envMapIntensity:.28})}function Sv(){return mn("batteryLabel",bv)}function bv(){const e=Un(9904),n=document.createElement("canvas");n.width=512,n.height=256;const s=n.getContext("2d");s.fillStyle="#1f221e",s.fillRect(0,0,512,256),s.fillStyle="#73855d",s.fillRect(0,0,512,66),s.fillStyle="#9c7d42",s.fillRect(0,66,512,10),s.fillStyle="#2b2d28",s.fillRect(0,218,512,38);for(const a of[128,384])s.fillStyle="#151714",s.font="bold 28px monospace",s.textAlign="center",s.fillText("R20  1.5V",a,42),s.fillStyle="#d4cfc2",s.font="bold 34px sans-serif",s.fillText("ПИТАНИЕ",a,134),s.fillStyle="#8d967c",s.font="18px monospace",s.fillText("ТЕХ. СЕРИЯ 04",a,168),s.fillStyle="#a8874b",s.font="bold 24px monospace",s.fillText("+",a,102),s.fillStyle="#9a968c",s.fillText("−",a,244);Ne(s,512,256,e,12,16,15,13,.25,1);for(let a=0;a<36;a++){s.strokeStyle=`rgba(180,175,160,${(.08+e()*.16).toFixed(2)})`,s.lineWidth=1;const r=e()*512,o=e()*256;s.beginPath(),s.moveTo(r,o),s.lineTo(r+(e()-.5)*34,o+(e()-.5)*14),s.stroke()}return new Te({map:me(n,!0,1,1),roughness:.42,metalness:.28,emissive:new $t(2042652),emissiveIntensity:.45})}function Tv(){return mn("fuseBody",Ev)}function Ev(){const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d");return n.fillStyle="#c8be9f",n.fillRect(0,0,256,128),n.fillStyle="#8b6830",n.fillRect(0,18,256,12),n.fillRect(0,98,256,12),n.fillStyle="#2c261c",n.font="bold 28px monospace",n.textAlign="center",n.fillText("250V 16A",256*.5,74),Ne(n,256,128,Un(411),8,42,34,24,.22,1),new Te({map:me(e,!0,1,1),roughness:.36,metalness:.14,emissive:new $t(7032350),emissiveIntensity:.55})}function Yu(){return mn("hazardDoor",wv)}function wv(){const t=Un(6012),e=document.createElement("canvas");e.width=e.height=512;const n=e.getContext("2d");n.fillStyle="#33322f",n.fillRect(0,0,512,512),n.save(),n.beginPath(),n.rect(0,512*.72,512,512*.14),n.clip(),n.fillStyle="#1b1a18",n.fillRect(0,512*.72,512,512*.14),n.fillStyle="#8b6f39";for(let s=-512;s<512*2;s+=44)n.beginPath(),n.moveTo(s,512*.72),n.lineTo(s+22,512*.72),n.lineTo(s-16,512*.86),n.lineTo(s-38,512*.86),n.closePath(),n.fill();return n.restore(),n.fillStyle="#121210",n.fillRect(512*.495,0,512*.01,512),n.fillStyle="#141716",n.fillRect(512*.18,512*.24,512*.22,512*.26),n.fillRect(512*.6,512*.24,512*.22,512*.26),n.strokeStyle="#4e4b45",n.lineWidth=4,n.strokeRect(512*.18,512*.24,512*.22,512*.26),n.strokeRect(512*.6,512*.24,512*.22,512*.26),n.fillStyle="rgba(205, 198, 180, 0.58)",n.font="bold 42px monospace",n.textAlign="center",n.fillText("ЛИФТ",512*.5,512*.14),Ne(n,512,512,t,24,18,16,14,.42,1.8),Ne(n,512,512,t,12,74,38,18,.25,1.5),new Te({map:me(e,!0,1,1),roughness:.6,metalness:.8})}function $u(){return mn("puddle",Av)}function Av(){const t=je(64,5151),e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createImageData(256,256);for(let a=0;a<256;a++)for(let r=0;r<256;r++){const o=(r/256-.5)*2,l=(a/256-.5)*2,c=Math.sqrt(o*o+l*l),d=t(r/256,a/256,5,4)*.48,u=1-Math.max(0,Math.min(1,(c+d-.58)/.14)),h=(a*256+r)*4;s.data[h]=16,s.data[h+1]=18,s.data[h+2]=16,s.data[h+3]=Math.round(u*222)}return n.putImageData(s,0,0),new Te({map:me(e,!0,1,1),transparent:!0,opacity:.68,roughness:.08,metalness:.24,envMapIntensity:.85,depthWrite:!1})}function Cr(i="olive"){return mn(`barrel_${i}`,()=>Cv(i))}function Cv(i){const e=Un(i==="olive"?5111:7333),n=je(128,i==="olive"?2213:4409),s=je(128,i==="olive"?6607:8803),a=fn(128,n,4,4),r=fn(128,s,4,18),o=i==="olive"?[52,60,48]:[68,42,36],l=document.createElement("canvas"),c=document.createElement("canvas"),d=document.createElement("canvas");l.width=c.width=d.width=512,l.height=c.height=d.height=512;const u=l.getContext("2d"),h=c.getContext("2d"),f=d.getContext("2d"),g=u.createImageData(512,512),M=h.createImageData(512,512),p=f.createImageData(512,512);for(let v=0;v<512;v++){const T=v/512,y=Math.max(0,1-Math.min(T,1-T)/.14),A=Math.max(0,1-Math.min(Math.abs(T-.33),Math.abs(T-.67))/.06),b=v*.25;for(let w=0;w<512;w++){const x=w*.25,E=pn(a,128,x,b),P=pn(r,128,x,b),L=Math.sin(w*13.7+v*41.3)*19531.17%1,I=(L-Math.floor(L))*2-1,z=E*.55+P*.45+y*.42+A*.34,W=z>.72,F=W?Math.min(1,(z-.72)/.14):0,B=z>.68&&z<=.72;let G=o[0]*(.76+P*.46)+I*4,q=o[1]*(.76+P*.46)+I*4,j=o[2]*(.76+P*.46)+I*3,Q=165+P*32+I*8,$=112+E*48+P*22;if(B)G+=16,q+=14,j+=12,Q+=18;else if(W){const Dt=66+P*36,Gt=32+P*18,Y=18+P*10;G=G*(1-F)+Dt*F,q=q*(1-F)+Gt*F,j=j*(1-F)+Y*F,Q=128+P*48-F*28,$=195+P*45}const dt=.62+.38*Math.min(1,(1-T)/.25);G*=dt,q*=dt,j*=dt;const pt=(v*512+w)*4;g.data[pt]=Math.max(0,Math.min(255,G)),g.data[pt+1]=Math.max(0,Math.min(255,q)),g.data[pt+2]=Math.max(0,Math.min(255,j)),g.data[pt+3]=255,M.data[pt]=M.data[pt+1]=M.data[pt+2]=Math.max(0,Math.min(255,Q)),M.data[pt+3]=255,p.data[pt]=p.data[pt+1]=p.data[pt+2]=Math.max(0,Math.min(255,$)),p.data[pt+3]=255}}u.putImageData(g,0,0),h.putImageData(M,0,0),f.putImageData(p,0,0),u.save(),f.save();for(let v=0;v<65;v++){const T=e()*512,y=e()*512,A=10+e()*52,b=(e()-.5)*1.4;u.strokeStyle=`rgba(148, 144, 136, ${(.18+e()*.22).toFixed(2)})`,u.lineWidth=.7+e()*.9,u.beginPath(),u.moveTo(T,y),u.lineTo(T+Math.cos(b)*A,y+Math.sin(b)*A),u.stroke(),f.strokeStyle="rgba(42, 42, 42, 0.65)",f.lineWidth=1.1,f.beginPath(),f.moveTo(T,y),f.lineTo(T+Math.cos(b)*A,y+Math.sin(b)*A),f.stroke()}u.restore(),f.restore(),u.save(),u.fillStyle="rgba(176, 168, 148, 0.42)",u.fillRect(0,512*.46,512,3),u.font='bold 26px "Courier New", monospace',u.fillStyle="rgba(182, 174, 152, 0.48)",u.textAlign="center";const m=i==="olive"?"МАСЛО  200 л":"ОГНЕОПАСНО";return u.fillText(m,512*.28,512*.54),u.fillText(m,512*.78,512*.54),u.restore(),Ne(u,512,512,e,14,18,15,12,.34,1.4),new Te({map:me(l,!0,1,1),normalMap:me(Ui(c,2.5),!1,1,1),normalScale:new wt(.9,.9),roughnessMap:me(d,!1,1,1),roughness:.72,metalness:.76})}function Rv(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,256,256);const n=256*.5,s=e.createRadialGradient(n,n,2,n,n,n*.98);s.addColorStop(0,"rgb(255, 252, 246)"),s.addColorStop(.42,"rgb(240, 236, 226)"),s.addColorStop(.72,"rgb(172, 166, 154)"),s.addColorStop(.9,"rgb(74, 70, 64)"),s.addColorStop(1,"rgb(0, 0, 0)"),e.fillStyle=s,e.fillRect(0,0,256,256);const a=e.createRadialGradient(n,n,n*.56,n,n,n*.78);a.addColorStop(0,"rgba(255, 248, 228, 0)"),a.addColorStop(.5,"rgba(255, 248, 228, 0.055)"),a.addColorStop(1,"rgba(255, 248, 228, 0)"),e.fillStyle=a,e.fillRect(0,0,256,256);const r=new Di(t);return r.colorSpace=qe,r}function Pv(){const e=document.createElement("canvas");e.width=128,e.height=256;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,"rgba(255, 250, 232, 0.24)"),s.addColorStop(.35,"rgba(235, 226, 200, 0.10)"),s.addColorStop(1,"rgba(220, 210, 185, 0)"),n.fillStyle=s,n.fillRect(0,0,128,256);const a=new Di(e);return a.colorSpace=qe,a}function Lv(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,2,64,64,62);n.addColorStop(0,"rgba(255, 250, 232, 0.52)"),n.addColorStop(.32,"rgba(235, 222, 192, 0.18)"),n.addColorStop(1,"rgba(220, 206, 175, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new Di(t);return s.colorSpace=qe,s}function Iv(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,6,64,64,62);return n.addColorStop(0,"rgba(0, 0, 0, 0.72)"),n.addColorStop(.55,"rgba(0, 0, 0, 0.36)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new Di(t)}function Zu(){return mn("edgeAO",()=>{const e=document.createElement("canvas");e.width=8,e.height=128;const n=e.getContext("2d"),s=n.createImageData(8,128);for(let r=0;r<128;r++){const o=1-r/127,l=Math.round(Math.pow(o,2.15)*195);for(let c=0;c<8;c++){const d=(r*8+c)*4;s.data[d]=0,s.data[d+1]=0,s.data[d+2]=0,s.data[d+3]=l}}n.putImageData(s,0,0);const a=new Di(e);return a.wrapS=On,a.wrapT=On,a})}function Ku(){return mn("floorGrime",()=>{const t=je(64,8821),e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){const l=(o/256-.5)*2,c=(r/256-.5)*2,d=Math.hypot(l,c),u=t(o/256,r/256,4,4),h=Math.max(0,1-(d+(u-.5)*.65)/.88),f=Math.round(Math.pow(h,1.8)*165),g=(r*256+o)*4;s.data[g]=14+Math.round(u*12),s.data[g+1]=13+Math.round(u*10),s.data[g+2]=10+Math.round(u*8),s.data[g+3]=f}n.putImageData(s,0,0);const a=new Di(e);return a.colorSpace=qe,a})}const it=3.6,Ce=3.35,Ca={1:["#############","#...#...#...#","#...#.#...#.#","#.#...#.#...#","#.#.###.#.###","#...#...#...#","###.#.#.#.###","#...#.#.#...#","#.#...#...#.#","#...#...#...#","#############"],2:["#############","#...#...#...#","#.#.#.#.#.#.#","#.....#.....#","#.###...###.#","#...#...#...#","#.###.#.###.#","#...#...#...#","#.#...#...#.#","#...#...#...#","#############"]};let Fl=Ca[1];const yc=Ca[1].length,qr=Ca[1][0].length;function Dv(i,t){return new U(i*it,0,t*it)}function fa(i,t){return{col:Math.max(0,Math.min(qr-1,Math.round(i/it))),row:Math.max(0,Math.min(yc-1,Math.round(t/it)))}}function De(i,t){return t<0||t>=yc||i<0||i>=qr?!1:Fl[t][i]!=="#"}function No(i,t,e,n){const s=e-i,a=n-t,r=Math.hypot(s,a);if(r<.6)return 0;const o=Math.min(48,Math.ceil(r/.45));let l=0,c=-1;for(let d=1;d<o;d++){const u=d/o,h=fa(i+s*u,t+a*u);if(De(h.col,h.row))c=-1;else{const f=h.row*qr+h.col;if(f!==c&&(l++,c=f,l>=3))return 3}}return l}function Uv(i,t,e,n){if(!De(e,n))return[];const s=(u,h)=>`${u},${h}`,a=[{c:i,r:t}],r=new Map;r.set(s(i,t),null);const o=[[1,0],[-1,0],[0,1],[0,-1]];let l=!1;for(;a.length>0;){const u=a.shift();if(u.c===e&&u.r===n){l=!0;break}for(const[h,f]of o){const g=u.c+h,M=u.r+f,p=s(g,M);De(g,M)&&!r.has(p)&&(r.set(p,u),a.push({c:g,r:M}))}}if(!l)return[];const c=[];let d={c:e,r:n};for(;d;)c.push(d),d=r.get(s(d.c,d.r));return c.reverse(),c.length>1&&c.shift(),c}function Bo(i,t,e,n=0,s=.78,a=.86,r=.58){const o=new Qe;o.position.set(i,0,t),o.rotation.y=n;const l=a*.5-.055,c=r*.5-.055,d=new jt(.042,s-.03,.042),u=new jt(.068,.024,.068);for(const A of[-1,1])for(const b of[-1,1]){const w=new ut(d,e.darkMetalMat);w.position.set(A*l,(s-.03)*.5+.012,b*c),w.castShadow=!0,w.receiveShadow=!0,o.add(w);const x=new ut(u,e.rubberMat);x.position.set(A*l,.012,b*c),o.add(x)}const h=new jt(a-.09,.048,.022),f=new jt(.022,.048,r-.09);for(const A of[-1,1]){const b=new ut(h,e.metalMat);b.position.set(0,s-.062,A*c),o.add(b)}for(const A of[-1,1]){const b=new ut(f,e.metalMat);b.position.set(A*l,s-.062,0),o.add(b)}const g=s*.28,M=new ut(new jt(a-.08,.018,r-.08),e.darkMetalMat);M.position.set(0,g,0),M.receiveShadow=!0,o.add(M);const p=new ut(new jt(a,.034,r),e.metalMat);p.position.set(0,s-.017,0),p.castShadow=!0,p.receiveShadow=!0,o.add(p);const m=new ut(new jt(a-.026,.012,r-.026),e.tableTopMat);m.position.set(0,s+.002,0),m.receiveShadow=!0,o.add(m);const v=new ut(new jt(a,.042,.018),e.metalMat);v.position.set(0,s+.021,-r*.5+.009),o.add(v);const T=new ue(.009,.009,.01,6);for(const A of[-1,1])for(const b of[-1,1]){const w=new ut(T,e.brassMat);w.position.set(A*(a*.5-.035),s+.009,b*(r*.5-.035)),o.add(w)}const y=new ut(new jt(.22,.12,.16),e.woodMat);y.position.set(-a*.22,g+.068,.04),y.rotation.y=.28,o.add(y);for(let A=0;A<3;A++){const b=new ut(new ue(.014,.014,.01,6),e.chromeMat);b.position.set(a*.3+(A-1)*.035,s+.013,-.1+A%2*.04),o.add(b)}return{group:o,topY:s+.008}}function Fv(i){const t=new Qe,e=new ut(new ue(.044,.044,.168,20,1,!0),i.batteryLabelMat);t.add(e);const n=new ut(new ue(.0445,.0445,.014,20),i.chromeMat);n.position.y=.086,t.add(n);const s=new ut(new ue(.0445,.043,.014,20),i.chromeMat);s.position.y=-.086,t.add(s);const a=new ut(new Ds(.03,.0045,8,20),i.rubberMat);a.rotation.x=Math.PI*.5,a.position.y=.094,t.add(a);const r=new ut(new ue(.02,.024,.008,16),i.brassMat);r.position.y=.097,t.add(r);const o=new ut(new ue(.014,.015,.014,16),i.brassMat);o.position.y=.106,t.add(o);const l=new ut(new ue(.026,.026,.004,16),i.darkMetalMat);return l.position.y=-.094,t.add(l),{group:t,haloColor:8955004}}function Nv(i){const t=new Qe,e=new ut(new ue(.048,.048,.24,20),i.fuseBodyMat);e.rotation.z=Math.PI*.5,t.add(e);for(const a of[-1,1]){const r=new ut(new ue(.054,.054,.068,20),i.brassMat);r.rotation.z=Math.PI*.5,r.position.x=a*.142,t.add(r);const o=new ut(new ue(.062,.062,.012,20),i.brassMat);o.rotation.z=Math.PI*.5,o.position.x=a*.11,t.add(o);const l=new ut(new jt(.036,.012,.038),i.chromeMat);l.position.x=a*.19,t.add(l)}const n=new ut(new jt(.08,.022,.022),i.rubberMat);n.position.set(0,.041,0),t.add(n);const s=new ut(new ue(.003,.003,.074,6),new Ln({color:15122282}));return s.rotation.z=Math.PI*.5,s.position.set(0,.046,0),t.add(s),{group:t,haloColor:12095302}}function Bv(i,t,e,n=0){const s=new Qe;s.position.set(i,e,t),s.rotation.y=n;const a=new Te({color:12761503,roughness:.92,metalness:.02,emissive:3880232,emissiveIntensity:.32}),r=new ut(new jt(.22,.006,.3),a);s.add(r);const o=new Ln({color:2894116});for(let l=0;l<5;l++){const c=new ut(new jt(.15-l%2*.03,.002,.01),o);c.position.set(-.01,.004,-.09+l*.042),s.add(c)}return s}function Ov(i,t,e){const n=new Qe;n.position.set(i,0,t);const s=new ue(.14,.14,Ce,14);{const f=s.attributes.uv;for(let g=0;g<f.count;g++)f.setXY(g,f.getX(g)*.6,f.getY(g)*(Ce/1.6));f.needsUpdate=!0}const a=new ut(s,e.pipeMat);a.position.y=Ce*.5,n.add(a);const r=new ut(new ue(.21,.21,.36,14),e.darkMetalMat);r.position.y=1.32,n.add(r);const o=new ut(new ue(.035,.035,.24,10),e.chromeMat);o.rotation.x=Math.PI*.5,o.position.set(0,1.32,.22),n.add(o);const l=new Qe;l.position.set(0,1.32,.32);const c=new Te({color:8137252,roughness:.56,metalness:.45,emissive:3871246,emissiveIntensity:.45}),d=new ut(new Ds(.22,.028,10,22),c);l.add(d);for(let f=0;f<4;f++){const g=new ut(new ue(.016,.016,.42,8),c);g.rotation.z=f*Math.PI/4,l.add(g)}const u=new ut(new ue(.048,.048,.05,10),e.brassMat);u.rotation.x=Math.PI*.5,l.add(u),n.add(l);const h={color:new $t(10369838),intensity:1.4,distance:4.4,pos:new U(i,1.35,t)};return{group:n,wheel:l,light:h,valveRed:c}}function Ju(i,t=1){Fl=Ca[t]||Ca[1];const e=new Qe;i.add(e);const{wallMat:n,wallAltMat:s,wallCleanMat:a,wallStencilMat:r}=Mc(),o=ku(),l=Hu(),c=vr([70,68,63]),d=vr([40,39,36]),u=vr([80,60,48]),h=Xu(),f=qu(),g=Sv(),M=Tv(),p=Cr("olive"),m=Cr("red"),v=Wu(),T=Yu(),y=$u(),A=Pv(),b=Lv(),w=Iv(),x=Zu(),E=Ku(),P=new Ln({map:x,transparent:!0,depthWrite:!1,opacity:.92}),L=new Ln({map:E,transparent:!0,depthWrite:!1,opacity:.72}),I=new Ln({map:w,transparent:!0,depthWrite:!1,opacity:.78}),z=(yt,Tt,ct,et)=>{const Ot=new ut(new Pn(ct,et),I);return Ot.rotation.x=-Math.PI*.5,Ot.position.set(yt,.008,Tt),e.add(Ot),Ot},W=new Te({color:1315858,roughness:.9,metalness:.05}),F=new Te({color:2105116,roughness:.78,metalness:.42}),B=new Te({color:723722,roughness:.42,metalness:.14}),G=new Te({color:7218464,roughness:.6}),q=new Te({color:9400630,roughness:.6}),j=new Te({color:6710108,roughness:.54,metalness:.56,envMapIntensity:.22}),Q=new Te({color:7297588,roughness:.54,metalness:.56,envMapIntensity:.22}),$={metalMat:c,darkMetalMat:d,pipeMat:u,woodMat:h,tableTopMat:f,batteryLabelMat:g,fuseBodyMat:M,rubberMat:W,chromeMat:j,brassMat:Q},dt=[],pt=[],Dt=[],Gt=[],Y=[],lt=[],ht=[],kt=[],Xt=new jt(it,Ce,it),Ht=new Pn(it,it),le=new Pn(it,it),Yt=(yt,Tt,ct,et=1.8)=>{const Ot=new jt(yt,Tt,ct),ft=Ot.attributes.uv,_=[[ct/et,Tt/et],[ct/et,Tt/et],[yt/et,ct/et],[yt/et,ct/et],[yt/et,Tt/et],[yt/et,Tt/et]];for(let D=0;D<6;D++){const[N,O]=_[D];for(let H=0;H<4;H++){const nt=D*4+H;ft.setXY(nt,ft.getX(nt)*N,ft.getY(nt)*O)}}return ft.needsUpdate=!0,Ot},se=(yt,Tt,ct=10,et=1.8)=>{const Ot=new ue(yt,yt,Tt,ct),ft=Ot.attributes.uv,_=Math.max(.5,2*Math.PI*yt/et),D=Tt/et;for(let N=0;N<ft.count;N++)ft.setXY(N,ft.getX(N)*_,ft.getY(N)*D);return ft.needsUpdate=!0,Ot},_e=Yt(it,.26,.42,2.2),ne=Yt(.06,.31,.48,1.2),Ae=Yt(.28,.22,it,2.4),Me=Yt(it,.22,.08,1.8),Ze=Yt(.08,.22,it,1.8),k=Yt(it,.14,.11,2.4),Le=Yt(.11,.14,it,2.4),Jt=Yt(.24,Ce,.24,3.2),ce=se(.065,it,10,1.6),At=se(.055,Ce,10,1.6),Pe=se(.018,1.45,6,1.2),R=new ue(.095,.095,.08,10),S=Yt(.24,.22,2.42,1.8),X=new Set(["2,0","6,4","10,4","4,8","10,8"]),J={mat:[],alt:[],clean:[],stencil:[]},rt=[],gt=[],St=[],Z=[],tt=[],at={beam:[],duct:[],flangeDuct:[],pipe:[],hanger:[],flange:[],bbNS:[],bbEW:[],crownNS:[],crownEW:[],pilaster:[],cap:[],foot:[]},Ut=new jt(.04,.42,.04),bt=new jt(.3,.14,.3),xt=new jt(.3,.24,.3),zt=(yt,Tt,ct,et,Ot=0)=>{const ft=new pe;Ot!==0?(Rt.setFromEuler(new vn(0,0,Ot)),mt.set(Tt,ct,et),ft.compose(mt,Rt,st)):ft.makeTranslation(Tt,ct,et),yt.push(ft)},Qt=.72,he=new Pn(it,Qt),V=new Pn(it,.56),vt=new Pn(1.5,1.5),K=new pe,Rt=new ci,mt=new U,st=new U(1,1,1),Ft=(yt,Tt,ct,et)=>{const Ot=et?.28:Qt*.5,ft=et?Ce-.007:.007;let _=0,D=0,N=0;ct==="n"?(D=-it*.5+Ot,N=0):ct==="s"?(D=it*.5-Ot,N=Math.PI):ct==="w"?(_=-it*.5+Ot,N=Math.PI*.5):(_=it*.5-Ot,N=-Math.PI*.5);const O=new ci().setFromEuler(new vn(et?Math.PI*.5:-Math.PI*.5,et?N+Math.PI:N,0,"YXZ")),H=new pe().compose(new U(yt+_,ft,Tt+D),O,st);et?Z.push(H):St.push(H)};for(let yt=0;yt<yc;yt++)for(let Tt=0;Tt<qr;Tt++){const ct=Tt*it,et=yt*it;if(Fl[yt][Tt]==="#"){const Ot=X.has(`${Tt},${yt}`),ft=(Tt*7+yt*13)%4;K.makeTranslation(ct,Ce*.5,et),Ot?J.stencil.push(K.clone()):ft===0?J.mat.push(K.clone()):ft===1?J.alt.push(K.clone()):J.clean.push(K.clone());const _={minX:ct-it*.5,maxX:ct+it*.5,minZ:et-it*.5,maxZ:et+it*.5};dt.push(_),pt.push(_)}else{if(kt.push({c:Tt,r:yt}),Rt.setFromEuler(new vn(-Math.PI*.5,0,0)),mt.set(ct,0,et),rt.push(new pe().compose(mt,Rt,st)),Rt.setFromEuler(new vn(Math.PI*.5,0,0)),mt.set(ct,Ce,et),gt.push(new pe().compose(mt,Rt,st)),Tt%2===1&&zt(at.beam,ct-it*.42,Ce-.11,et),!De(Tt,yt-1)&&(zt(at.duct,ct,Ce-.16,et-it*.36),zt(at.flangeDuct,ct-it*.47,Ce-.16,et-it*.36),Tt%2===0)){const ft=new ut(new jt(.62,.03,.26),F);ft.position.set(ct,Ce-.3,et-it*.36),e.add(ft)}if(!De(Tt,yt+1)){for(const ft of[-.22,-.36])zt(at.pipe,ct,Ce+ft,et+it*.38,Math.PI*.5);for(const ft of[-it*.35,it*.35])zt(at.hanger,ct+ft,Ce-.21,et+it*.38);zt(at.flange,ct-it*.44,Ce-.22,et+it*.38,Math.PI*.5)}if(!De(Tt-1,yt)&&!De(Tt,yt-1)){const ft=new ut(At,u);ft.position.set(ct-it*.43,Ce*.5,et-it*.43),e.add(ft);for(const _ of[.85,2.25]){const D=new ut(new ue(.08,.08,.06,10),F);D.position.set(ct-it*.43,_,et-it*.43),e.add(D)}}if((Tt+yt)%3===0&&!De(Tt,yt+1)){const ft=new ut(new jt(.22,.24,.08),F);ft.position.set(ct-.8,1.85,et+it*.475),e.add(ft);const _=new ut(Pe,F);_.position.set(ct-.8,2.6,et+it*.475),e.add(_)}if(De(Tt,yt-1)||(zt(at.bbNS,ct,.11,et-it*.48),zt(at.crownNS,ct,Ce-.07,et-it*.47),Ft(ct,et,"n",!1),Ft(ct,et,"n",!0)),De(Tt,yt+1)||(zt(at.bbNS,ct,.11,et+it*.48),zt(at.crownNS,ct,Ce-.07,et+it*.47),Ft(ct,et,"s",!1),Ft(ct,et,"s",!0)),De(Tt-1,yt)||(zt(at.bbEW,ct-it*.48,.11,et),zt(at.crownEW,ct-it*.47,Ce-.07,et),Ft(ct,et,"w",!1),Ft(ct,et,"w",!0)),De(Tt+1,yt)||(zt(at.bbEW,ct+it*.48,.11,et),zt(at.crownEW,ct+it*.47,Ce-.07,et),Ft(ct,et,"e",!1),Ft(ct,et,"e",!0)),(Tt*11+yt*7)%2===0){const ft=(Tt*37+yt*53)%100/100,_=ct+(ft-.5)*1.4,D=et+((Tt*19+yt*41)%100/100-.5)*1.4,N=.65+ft*.85,O=new ci().setFromEuler(new vn(-Math.PI*.5,ft*Math.PI*2,0,"YXZ"));tt.push(new pe().compose(new U(_,.005,D),O,new U(N,N*(.75+ft*.4),1)))}const Ot=[[-1,-1,!De(Tt-1,yt)&&!De(Tt,yt-1)],[1,-1,!De(Tt+1,yt)&&!De(Tt,yt-1)],[-1,1,!De(Tt-1,yt)&&!De(Tt,yt+1)],[1,1,!De(Tt+1,yt)&&!De(Tt,yt+1)]];for(const[ft,_,D]of Ot){if(!D)continue;const N=ct+ft*(it*.465),O=et+_*(it*.465);zt(at.pilaster,N,Ce*.5,O),zt(at.cap,N,Ce-.07,O),zt(at.foot,N,.12,O)}if((Tt+yt)%2===1&&!De(Tt,yt-1)){const ft=et-it*.5,_=ct-1.15,D=ct+1.15,N=2.52;for(const nt of[_,D]){const _t=new ut(new jt(.18,.2,.09),d);_t.position.set(nt,N,ft+.045),e.add(_t);const ot=new ut(new ue(.022,.022,.06,8),Q);ot.rotation.z=Math.PI*.5,ot.position.set(nt+(nt<ct?.1:-.1),N-.02,ft+.065),e.add(ot)}const O=new Au([new U(_+.1,N-.02,ft+.065),new U(ct-.42,N-.22,ft+.085),new U(ct+.42,N-.24,ft+.085),new U(D-.1,N-.02,ft+.065)]),H=new ut(new pc(O,18,.015,7,!1),B);e.add(H);for(const[nt,_t]of[[.28,G],[.72,q]]){const ot=O.getPoint(nt),Mt=new ut(new ue(.02,.02,.036,8),_t);Mt.rotation.z=Math.PI*.5,Mt.position.copy(ot),e.add(Mt)}}if((Tt*7+yt*13)%3===0){const ft=2+(Tt+yt)%2;for(let _=0;_<ft;_++){const D=(Tt*17+yt*29+_*11)%100/100*Math.PI*2,N=.85+(_*37+Tt)%10*.05,O=ct+Math.cos(D)*N,H=et+Math.sin(D)*N,nt=.09+_*13%6*.025,_t=.045+_*19%4*.015,ot=.08+_*11%5*.022,Mt=new ut(new Hr(Math.max(nt,ot)*.58,0),_%3===0?d:n);Mt.scale.set(1,_t/Math.max(nt,ot),ot/nt),Mt.position.set(O,_t*.55,H),Mt.rotation.set(_*.6,_*1.3,_*.4),e.add(Mt),Dt.push({kind:"debris",mesh:Mt,material:_%3===0?"metal":"concrete",mass:_%3===0?1.8:1.3}),lt.push({type:"debris",label:_%3===0?"Подобрать обломок":"Подобрать камень",group:Mt,hitPos:Mt.position.clone(),radius:.7,collected:!1})}}}}const Bt=(yt,Tt,ct,et=!0)=>{if(!ct.length)return;const Ot=new bu(yt,Tt,ct.length);for(let ft=0;ft<ct.length;ft++)Ot.setMatrixAt(ft,ct[ft]);Ot.instanceMatrix.needsUpdate=!0,Ot.receiveShadow=et,e.add(Ot)};Bt(Xt,n,J.mat,!0),Bt(Xt,s,J.alt,!0),Bt(Xt,a,J.clean,!0),Bt(Xt,r,J.stencil,!0),Bt(Ht,o,rt,!0),Bt(le,l,gt,!1),Bt(he,P,St,!1),Bt(V,P,Z,!1),Bt(vt,L,tt,!1),Bt(Ae,l,at.beam,!1),Bt(_e,c,at.duct,!1),Bt(ne,F,at.flangeDuct,!1),Bt(ce,u,at.pipe,!1),Bt(Ut,F,at.hanger,!1),Bt(R,F,at.flange,!1),Bt(Me,F,at.bbNS,!1),Bt(Ze,F,at.bbEW,!1),Bt(k,l,at.crownNS,!1),Bt(Le,l,at.crownEW,!1),Bt(Jt,n,at.pilaster,!1),Bt(bt,F,at.cap,!1),Bt(xt,F,at.foot,!1);const Ie=[[2,1,1.05],[5,2,1.15],[9,2,.95],[3,5,1.1],[6,5,1.35],[9,5,1],[2,7,1.2],[7,8,1.05],[10,9,1.15]],xe=new Pn(2.2,2.2);for(const[yt,Tt,ct]of Ie){const et=new ut(xe,y);et.rotation.x=-Math.PI*.5,et.position.set(yt*it+(yt%2===0?.25:-.2),.012,Tt*it+(Tt%2===0?-.2:.25)),et.scale.set(ct,ct*.85,1),et.rotation.z=(yt*1.7+Tt*.9)%Math.PI,e.add(et),Gt.push({x:et.position.x,z:et.position.z,radius:.88*ct})}const Xe=(yt,Tt,ct,et,Ot,ft=!1)=>{const _=yt*it,D=Tt*it,N=new Qe;N.position.set(_,Ce,D);const O=new ut(new jt(.2,.06,.2),d);O.position.y=-.03,N.add(O);for(const Ct of[-.46,.46]){const Zt=new ut(new ue(.012,.012,.24,6),d);Zt.position.set(Ct,-.12,0),N.add(Zt)}const H=new ut(new jt(1.36,.045,.3),v);H.position.y=-.22,N.add(H);for(const Ct of[-.155,.155]){const Zt=new ut(new jt(1.36,.09,.018),v);Zt.position.set(0,-.26,Ct),Zt.rotation.x=Ct<0?.32:-.32,N.add(Zt)}for(const Ct of[-.62,.62]){const Zt=new ut(new jt(.06,.1,.28),d);Zt.position.set(Ct,-.265,0),N.add(Zt)}const nt=vv(ct);for(const Ct of[-.068,.068]){const Zt=new ut(new ue(.022,.022,1.18,12),nt);Zt.rotation.z=Math.PI*.5,Zt.position.set(0,-.275,Ct),N.add(Zt)}for(let Ct=-2;Ct<=2;Ct++){const Zt=new ut(new jt(.012,.012,.31),d);Zt.position.set(Ct*.26,-.322,0),N.add(Zt)}for(const Ct of[-.11,.11]){const Zt=new ut(new jt(1.22,.01,.01),d);Zt.position.set(0,-.322,Ct),N.add(Zt)}const _t=new ut(new ue(.01,.01,.22,6),W);_t.position.set(-.18,-.11,.05),N.add(_t);const ot=new ha({map:b,color:ct,transparent:!0,opacity:.28,depthWrite:!1,blending:qi}),Mt=new mr(ot);Mt.position.set(0,-.32,0),Mt.scale.set(2,.88,1),N.add(Mt);const Pt=new Ln({map:A,color:ct,transparent:!0,opacity:.11,depthWrite:!1,side:$n,blending:qi}),Vt=new ut(new ue(.32,1.55,2.75,16,1,!0),Pt);Vt.position.set(0,-1.68,0),N.add(Vt),e.add(N);const qt={color:new $t(ct),intensity:et,distance:Ot};Y.push({pos:new U(_,Ce-.52,D),light:qt,bulbMat:nt,haloMat:ot,coneMat:Pt,baseColor:new $t(ct),offColor:new $t(1447444),flicker:ft,phase:Math.random()*100,baseIntensity:et,isOn:!0})};Xe(1,1,9383462,2.5,11,!1),Xe(6,1,9736582,2.6,12,!0),Xe(11,1,8685950,2.2,10,!0),Xe(2,5,9275772,2.3,11,!0),Xe(6,5,9999234,2.8,12,!0),Xe(10,5,8620157,2.1,10,!1),Xe(1,9,8815222,2.1,10,!0),Xe(6,9,9275772,2.4,11,!1),Xe(11,9,9383462,2.7,11,!1);const wn=(yt,Tt,ct,et,Ot,ft,_=!0)=>{const D=new ut(Yt(ct,et,Ot,1.4),ft);return D.position.set(yt,et*.5,Tt),D.castShadow=!0,D.receiveShadow=!0,e.add(D),_&&dt.push({minX:yt-ct*.5,maxX:yt+ct*.5,minZ:Tt-Ot*.5,maxZ:Tt+Ot*.5}),D},ti=(yt,Tt,ct="olive")=>{const et=new Qe;et.position.set(yt,.47,Tt);const Ot=ct==="red"?m:p,ft=new ut(new ue(.305,.305,.92,36),Ot);ft.castShadow=!0,ft.receiveShadow=!0,et.add(ft);for(const N of[-1,1]){const O=new ut(new Ds(.302,.016,12,36),d);O.rotation.x=Math.PI*.5,O.position.y=N*.456,et.add(O)}for(const N of[-.16,.16]){const O=new ut(new Ds(.307,.015,10,36),Ot);O.rotation.x=Math.PI*.5,O.position.y=N,et.add(O)}const _=new ut(new ue(.288,.288,.012,36),d);_.position.y=.448,et.add(_);for(const[N,O,H]of[[.14,.08,.036],[-.15,-.07,.02]]){const nt=new ut(new ue(H*1.25,H*1.35,.02,16),c);nt.position.set(N,.458,O),et.add(nt);const _t=new ut(new ue(H,H,.022,6),Q);_t.position.set(N,.468,O),et.add(_t)}e.add(et);const D=z(yt,Tt,.96,.96);Dt.push({kind:"barrel",mesh:et,shadow:D,radius:.318,height:.94,material:"metal",mass:16})},Fi=(yt,Tt,ct,et,Ot,ft,_=0,D=!0)=>{const N=new Qe;N.position.set(yt,ct+Ot*.5,Tt),N.rotation.y=_;const O=new ut(new jt(et-.05,Ot-.05,ft-.05),h);O.castShadow=!0,O.receiveShadow=!0,N.add(O);const H=.048,nt=.068;for(const Pt of[-1,1])for(const Vt of[-1,1]){const qt=new ut(new jt(nt,Ot,nt),h);qt.position.set(Pt*(et*.5-nt*.45),0,Vt*(ft*.5-nt*.45)),qt.castShadow=!0,N.add(qt);for(const Ct of[-1,1]){const Zt=new ut(new jt(.082,.082,.082),d);Zt.position.set(Pt*(et*.5-.036),Ct*(Ot*.5-.036),Vt*(ft*.5-.036)),N.add(Zt)}}for(const Pt of[-1,1]){for(const Vt of[-1,1]){const qt=new ut(new jt(et,nt,H),h);qt.position.set(0,Pt*(Ot*.5-nt*.45),Vt*(ft*.5-H*.45)),N.add(qt)}for(const Vt of[-1,1]){const qt=new ut(new jt(H,nt,ft),h);qt.position.set(Vt*(et*.5-H*.45),Pt*(Ot*.5-nt*.45),0),N.add(qt)}}const _t=Math.hypot(et-nt*1.4,Ot-nt*1.4),ot=Math.atan2(Ot-nt*1.4,et-nt*1.4);for(const Pt of[-1,1]){const Vt=new ut(new jt(_t,.056,.026),h);Vt.position.set(0,0,Pt*(ft*.5-.022)),Vt.rotation.z=Pt>0?ot:-ot,N.add(Vt)}e.add(N);const Mt=ct===0?z(yt,Tt,et*1.48,ft*1.48):null;return Dt.push({kind:"crate",mesh:N,shadow:Mt,w:et,h:Ot,d:ft,material:"wood",mass:ct>0?7:28}),N};Fi(3*it+1.1,1*it-1.1,0,.9,.9,.9,.04,!0),Fi(3*it+1.08,1*it-1.12,.9,.72,.72,.72,-.14,!1),ti(1*it-1.25,2*it+.9,"olive"),ti(1*it-.62,2*it+1.22,"red"),Fi(7*it+1.2,1*it-1.1,0,1,.85,.8,-.06,!0),wn(9*it-1.25,1*it-.9,.65,2.2,1.4,c),ti(11*it+1.25,2*it+.7,"red"),Fi(1*it-1.2,7*it+1.1,0,.85,.85,.85,.08,!0),ti(3*it+1.2,7*it-1.1,"olive"),Fi(5*it+1.25,9*it+1.1,0,.85,.78,1.18,.03,!0),ti(7*it+1.15,9*it+1.2,"red");const ei=(yt,Tt,ct="north")=>{const et=yt*it,Ot=Tt*it,ft=new Qe;ct==="north"?ft.position.set(et,2.05,Ot-it*.5+.04):ct==="south"?(ft.position.set(et,2.05,Ot+it*.5-.04),ft.rotation.y=Math.PI):ct==="west"?(ft.position.set(et-it*.5+.04,2.05,Ot),ft.rotation.y=Math.PI*.5):(ft.position.set(et+it*.5-.04,2.05,Ot),ft.rotation.y=-Math.PI*.5);const _=new ut(new jt(.24,.16,.08),d);ft.add(_);const D=new ut(new ue(.036,.042,.04,12),W);D.rotation.x=Math.PI*.5,D.position.set(-.045,0,.045),ft.add(D);const N=new Ln({color:5208136}),O=new ut(new jt(.045,.025,.02),N);O.position.set(.06,.02,.042),ft.add(O),e.add(ft),ht.push({pos:ft.position.clone(),ledMat:N,cooldown:0,alertTimer:0})};t===1?(ei(5,1,"north"),ei(6,5,"north"),ei(7,9,"south")):(ei(5,1,"north"),ei(6,7,"north"),ei(7,9,"south"));const mi=11*it+it*.49,Mn=9*it,Ni=new ut(new jt(.14,2.65,2.15),T);if(Ni.position.set(mi,1.325,Mn),e.add(Ni),t===2){const yt=new ut(new Pn(2.15,2.65),new Ln({color:9345180}));yt.rotation.y=-Math.PI*.5,yt.position.set(mi+.06,1.325,Mn),e.add(yt)}const Ws=new ut(S,F);Ws.position.set(mi-.03,2.76,Mn),e.add(Ws);const Xs=new Ln({color:9383210}),Bi=new ut(new jt(.08,.14,.45),Xs);Bi.position.set(mi-.08,2.98,Mn),e.add(Bi);const qs={type:"elevator",label:t===1?"Лифт закрыт":"Шлюз заблокирован",mesh:Ni,open:!1,openProgress:0,baseY:1.325,hitPos:new U(mi-.2,1.4,Mn),radius:1.45};lt.push(qs);let gi=null;const Ys=[],is=(yt,Tt,ct,et=!1,Ot=0,ft=0,_=0)=>{const D=yt*it+ft,N=Tt*it+_;let O=.82,H=D,nt=N;if(et)O=.834,H=D+.22,nt=N-.12;else{const ot=Bo(D,N,$,Ot,.74,.66,.48);e.add(ot.group),dt.push({minX:D-.33,maxX:D+.33,minZ:N-.24,maxZ:N+.24}),O=ot.topY+.006}const _t=Bv(H,nt,O,Ot+.15);e.add(_t),lt.push({type:"note",noteId:ct,label:"Прочитать журнал",group:_t,hitPos:new U(H,O+.04,nt),radius:.9,collected:!1})},ss=(yt,Tt,ct,et=0,Ot=0,ft=0)=>{const _=yt*it+Ot,D=Tt*it+ft,N=Bo(_,D,$,et,.72,.68,.48);e.add(N.group),z(_,D,1.02,.78),Dt.push({kind:"table",mesh:N.group,w:.68,h:.72,d:.48,material:"metal"}),dt.push({minX:_-.34,maxX:_+.34,minZ:D-.24,maxZ:D+.24});const O=Fv($);O.group.rotation.order="YXZ",O.group.rotation.z=Math.PI*.5,O.group.rotation.y=.42,O.group.position.set(_-.04,N.topY+.045,D+.02),e.add(O.group);const H=new mr(new ha({map:b,color:O.haloColor,transparent:!0,opacity:.42,depthWrite:!1,blending:qi}));H.position.set(_-.04,N.topY+.14,D+.02),H.scale.set(.62,.42,1),e.add(H);const nt=new ut(new ue(.032,.032,.022,12),d);nt.position.set(_+.16,N.topY+.011,D-.08),e.add(nt),lt.push({type:"battery",id:ct,label:"Батарейка для фонаря",group:O.group,halo:H,hitPos:new U(_,N.topY+.08,D),radius:.85,collected:!1})};if(t===1){const yt=11*it,Tt=9*it+it*.47,ct=new Qe;ct.position.set(yt,1.42,Tt);const et=new ut(Yt(.95,1.05,.18,1.1),c);ct.add(et);const Ot=[];for(let D=0;D<3;D++){const N=new Te({color:1710359,emissive:9383210,emissiveIntensity:.9,roughness:.4}),O=new ut(new jt(.14,.34,.08),N);O.position.set((D-1)*.26,.04,-.09),ct.add(O),Ot.push(N)}const ft={color:new $t(9383210),intensity:1.4,distance:4.5,pos:new U(yt,1.57,Tt-.55)};e.add(ct),gi={type:"panel",label:"Щиток",mesh:et,installed:0,slotMeshes:Ot,panelLight:ft,hitPos:new U(yt,1.42,Tt-.18),radius:1.1},lt.push(gi);const _=(D,N,O,H=0,nt=0,_t=0)=>{const ot=D*it+nt,Mt=N*it+_t,Pt=Bo(ot,Mt,$,H,.82,.84,.56);e.add(Pt.group),z(ot,Mt,1.24,.92),Dt.push({kind:"table",mesh:Pt.group,w:.84,h:.82,d:.56,material:"metal"}),dt.push({minX:ot-.42,maxX:ot+.42,minZ:Mt-.28,maxZ:Mt+.28});const Vt=new ut(new jt(.46,.012,.28),W);Vt.position.set(ot,Pt.topY+.006,Mt),Vt.rotation.y=H,e.add(Vt);const qt=Nv($);qt.group.position.set(ot,Pt.topY+.068,Mt),qt.group.rotation.y=H+.08,e.add(qt.group);const Ct=new mr(new ha({map:b,color:qt.haloColor,transparent:!0,opacity:.48,depthWrite:!1,blending:qi}));Ct.position.set(ot,Pt.topY+.18,Mt),Ct.scale.set(.75,.48,1),e.add(Ct),lt.push({type:"fuse",id:O,label:"Предохранитель для щитка",group:qt.group,halo:Ct,hitPos:new U(ot,Pt.topY+.09,Mt),radius:.9,collected:!1})};_(11,1,"f1",0,0,-1.18),_(1,9,"f2",Math.PI,0,1.18),_(6,5,"f3",0,0,-1.18),ss(6,1,"b1",0,0,-1.18),ss(1,5,"b2",Math.PI*.5,-1.18,0),is(11,1,"n1",!0,0,0,-1.18),is(1,9,"n2",!0,Math.PI,0,1.18)}else{const yt=[[11,1,"v1",Math.PI],[1,9,"v2",0]];for(const[Tt,ct,et,Ot]of yt){const ft=Tt*it,_=ct*it,D=Ov(ft,_,$);D.group.rotation.y=Ot,e.add(D.group),dt.push({minX:ft-.28,maxX:ft+.28,minZ:_-.28,maxZ:_+.28});const N={type:"valve",id:et,label:"Сбросить давление",wheel:D.wheel,light:D.light,valveRed:D.valveRed,turned:!1,turnProgress:0,hitPos:new U(ft,1.32,_),radius:1.15};Ys.push(N),lt.push(N)}ss(6,4,"b3",0,0,-1.05),ss(6,9,"b4",Math.PI,0,1.18),is(9,9,"n3",!1,Math.PI,0,1.18)}return{stage:t,levelGroup:e,colliders:dt,wallBoxes:pt,physicsSpecs:Dt,puddles:Gt,lamps:Y,sensors:ht,interactables:lt,patrolTiles:kt,elevatorTarget:qs,elevIndicatorMat:Xs,elevatorLamp:Y[Y.length-1],panelTarget:gi,valves:Ys,spawnPlayer:{x:1*it,z:1*it,yaw:-Math.PI*.5},spawnEntity:t===1?{x:10*it,z:5*it}:{x:10*it,z:3*it}}}function Vh(i,t=4,e=!1){const n=Math.floor(i.sampleRate*t),s=i.createBuffer(1,n,i.sampleRate),a=s.getChannelData(0);let r=0,o=0,l=0,c=0,d=0,u=0,h=0;for(let f=0;f<n;f++){const g=Math.random()*2-1;e?(r=.99886*r+g*.0555179,o=.99332*o+g*.0750759,l=.969*l+g*.153852,c=.8665*c+g*.3104856,d=.55*d+g*.5329522,u=-.7616*u-g*.016898,a[f]=(r+o+l+c+d+u+h+g*.5362)*.11,h=g*.115926):a[f]=g}return s}function zv(i,t=3.2,e=2.6){const n=i.sampleRate,s=Math.floor(n*t),a=i.createBuffer(2,s,n),r=[[.011,.55],[.019,.42],[.027,.36],[.038,.3],[.049,.24],[.067,.19]];for(let o=0;o<2;o++){const l=a.getChannelData(o);let c=0;for(let u=0;u<s;u++){const h=u/s,f=(Math.random()*2-1)*Math.pow(1-h,e),g=.28+.6*h;c=c*g+f*(1-g),l[u]=c*.66}const d=o===0?0:.0024;for(const[u,h]of r){const f=Math.floor((u+d)*n);if(f+3<s){const g=(f+o)%2===0?1:-1;l[f]+=g*h*.75,l[f+1]+=g*h*.38,l[f+2]-=g*h*.18}}}return a}class Vv{constructor(){this.ctx=null,this.master=null,this.dryBus=null,this.reverbSend=null,this.noiseBuf=null,this.pinkBuf=null,this.volume=.85,this.muted=!1,this.initialized=!1,this.lampNodes=[],this.entityPanner=null,this.entityOccFilter=null,this.entityOccGain=null,this.entityOccRevSend=null,this.entityBreathGain=null,this.entityBreathFilter=null,this.entityStepTimer=0,this.occTimer=0,this.precomputed=null,this.prewarmPromise=null,this.lastListenerPos={x:0,y:1.6,z:0},this.droneGain=null,this.tensionFilter=null,this.heartTimer=0,this.breathTimer=0,this.ambientEventTimer=2.5,this.powerHumOsc=null,this.powerHumGain=null,this.stepIndex=0,this.lastStepPitch=1,this.lastEntityStepPitch=1,this.brownBuf=null,this.forwardTmp={x:0,y:0,z:-1},this.upTmp={x:0,y:1,z:0}}prewarm(){return this.prewarmPromise?this.prewarmPromise:(this.prewarmPromise=new Promise(t=>{try{const e=new Worker(new URL(""+new URL("audioWorker-BuvdOZqo.js",import.meta.url).href,import.meta.url),{type:"module"});e.onmessage=n=>{this.precomputed=n.data,e.terminate(),t()},e.onerror=()=>{e.terminate(),t()},e.postMessage({sampleRate:48e3})}catch{t()}}),this.prewarmPromise)}_wrapBuffer(t,e){const n=this.ctx.createBuffer(1,t.length,e);return n.copyToChannel(t,0),n}init(){if(this.initialized){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.precomputed;e&&e.sampleRate===this.ctx.sampleRate?(this.noiseBuf=this._wrapBuffer(e.white,e.sampleRate),this.pinkBuf=this._wrapBuffer(e.pink,e.sampleRate),this.brownBuf=this._wrapBuffer(e.brown,e.sampleRate)):e?(this.noiseBuf=this._wrapBuffer(e.white,e.sampleRate),this.pinkBuf=this._wrapBuffer(e.pink,e.sampleRate),this.brownBuf=this._wrapBuffer(e.brown,e.sampleRate)):(this.noiseBuf=Vh(this.ctx,4,!1),this.pinkBuf=Vh(this.ctx,5,!0),this.brownBuf=(()=>{const r=Math.floor(this.ctx.sampleRate*4),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),l=o.getChannelData(0);let c=0;for(let d=0;d<r;d++){const u=Math.random()*2-1;c=(c+.045*u)/1.045,l[d]=c*3.4}return o})());const n=this.ctx.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=18,n.ratio.value=6,n.attack.value=.008,n.release.value=.16,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(n),n.connect(this.ctx.destination),this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=1,this.dryBus.connect(this.master);const s=this.ctx.createConvolver();if(e&&e.irL&&e.irR){const r=this.ctx.createBuffer(2,e.irL.length,e.sampleRate);r.copyToChannel(e.irL,0),r.copyToChannel(e.irR,1),s.buffer=r}else s.buffer=zv(this.ctx,3.1,2.5);this.precomputed=null;const a=this.ctx.createGain();a.gain.value=.42,this.reverbSend=this.ctx.createGain(),this.reverbSend.gain.value=1,this.reverbSend.connect(s),s.connect(a),a.connect(this.master),this._startAmbientBeds(),this._setupEntityLoop(),this.initialized=!0}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.04)}setPaused(t){if(!this.ctx||!this.master)return;const e=t?this.volume*.22:this.volume;this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.08)}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}_startAmbientBeds(){const t=this.ctx.currentTime;this.droneGain=this.ctx.createGain(),this.droneGain.gain.value=.13,this.tensionFilter=this.ctx.createBiquadFilter(),this.tensionFilter.type="lowpass",this.tensionFilter.frequency.value=110,this.tensionFilter.Q.value=2.2;const e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=38;const n=this.ctx.createOscillator();n.type="triangle",n.frequency.value=57.1;const s=this.ctx.createOscillator();s.type="sine",s.frequency.value=29;const a=this.ctx.createGain();a.gain.value=.35;const r=this.ctx.createGain();r.gain.value=.22;const o=this.ctx.createGain();o.gain.value=.55,e.connect(a),a.connect(this.tensionFilter),n.connect(r),r.connect(this.tensionFilter),s.connect(o),o.connect(this.tensionFilter),this.tensionFilter.connect(this.droneGain),this.droneGain.connect(this.dryBus);const l=this.ctx.createBufferSource();l.buffer=this.pinkBuf,l.loop=!0;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=195,c.Q.value=2.4;const d=this.ctx.createOscillator();d.frequency.value=.085;const u=this.ctx.createGain();u.gain.value=78,d.connect(u),u.connect(c.frequency);const h=this.ctx.createGain();h.gain.value=.095,l.connect(c),c.connect(h),h.connect(this.dryBus),h.connect(this.reverbSend),this.powerHumOsc=this.ctx.createOscillator(),this.powerHumOsc.type="sawtooth",this.powerHumOsc.frequency.value=50;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=180,this.powerHumGain=this.ctx.createGain(),this.powerHumGain.gain.value=0,this.powerHumOsc.connect(f),f.connect(this.powerHumGain),this.powerHumGain.connect(this.dryBus),e.start(t),n.start(t),s.start(t),l.start(t),d.start(t),this.powerHumOsc.start(t)}_makePanner(t,e,n,s=1.6,a=24,r=1.6){const o=this.ctx.createPanner();return o.panningModel="HRTF",o.distanceModel="inverse",o.refDistance=s,o.maxDistance=a,o.rolloffFactor=r,o.positionX.value=t,o.positionY.value=e,o.positionZ.value=n,o}_connectOccludedPanner(t,e=3.2,n=26,s=.9,a=.42){const r=this._makePanner(t.x,t.y,t.z,e,n,s);r.panningModel="equalpower";const o=this.lastListenerPos,l=No(o.x,o.z,t.x,t.z),c=Math.hypot(t.x-o.x,t.z-o.z),d=[16e3,920,460,260][l],u=18e3/(1+Math.max(0,c-5)*.09),h=this.ctx.createBiquadFilter();h.type="lowpass",h.frequency.value=Math.min(d,u),h.Q.value=.72;const f=this.ctx.createGain();f.gain.value=[1,.76,.54,.34][l];const g=this.ctx.createGain();return g.gain.value=a+l*.12,r.connect(h),h.connect(f),f.connect(this.dryBus),h.connect(g),g.connect(this.reverbSend),r}registerFlickerLamps(t){if(this.initialized){for(const e of this.lampNodes)try{e.osc.stop(),e.panner.disconnect()}catch{}this.lampNodes=[];for(const e of t){if(!e.flicker)continue;const n=this._makePanner(e.pos.x,e.pos.y,e.pos.z,1,14,1.9),s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.value=98+Math.random()*6;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=260,a.Q.value=3.2;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=1800;const o=this.ctx.createGain();o.gain.value=0,s.connect(a),a.connect(o),o.connect(n),n.connect(r),r.connect(this.dryBus),r.connect(this.reverbSend),s.start(),this.lampNodes.push({lamp:e,osc:s,gain:o,panner:n,occFilter:r})}}}_setupEntityLoop(){this.entityPanner=this._makePanner(0,1.5,-20,3,32,1.05),this.entityPanner.panningModel="equalpower",this.entityOccFilter=this.ctx.createBiquadFilter(),this.entityOccFilter.type="lowpass",this.entityOccFilter.frequency.value=12e3,this.entityOccFilter.Q.value=.72,this.entityOccGain=this.ctx.createGain(),this.entityOccGain.gain.value=1,this.entityOccRevSend=this.ctx.createGain(),this.entityOccRevSend.gain.value=.65,this.entityPanner.connect(this.entityOccFilter),this.entityOccFilter.connect(this.entityOccGain),this.entityOccGain.connect(this.dryBus),this.entityOccFilter.connect(this.entityOccRevSend),this.entityOccRevSend.connect(this.reverbSend);const t=this.ctx.createBufferSource();t.buffer=this.pinkBuf,t.loop=!0,this.entityBreathFilter=this.ctx.createBiquadFilter(),this.entityBreathFilter.type="bandpass",this.entityBreathFilter.frequency.value=320,this.entityBreathFilter.Q.value=5.5;const e=this.ctx.createOscillator();e.frequency.value=.55;const n=this.ctx.createGain();n.gain.value=140,e.connect(n),n.connect(this.entityBreathFilter.frequency),this.entityBreathGain=this.ctx.createGain(),this.entityBreathGain.gain.value=.08,t.connect(this.entityBreathFilter),this.entityBreathFilter.connect(this.entityBreathGain),this.entityBreathGain.connect(this.entityPanner),t.start(),e.start()}updateListener(t){if(!this.initialized||!this.ctx)return;const e=this.ctx.listener,n=t.position;this.lastListenerPos.x=n.x,this.lastListenerPos.y=n.y,this.lastListenerPos.z=n.z,t.updateMatrixWorld();const s=t.matrixWorld.elements,a=-s[8],r=-s[9],o=-s[10],l=s[4],c=s[5],d=s[6];if(e.positionX){const u=this.ctx.currentTime;e.positionX.setTargetAtTime(n.x,u,.01),e.positionY.setTargetAtTime(n.y,u,.01),e.positionZ.setTargetAtTime(n.z,u,.01),e.forwardX.setTargetAtTime(a,u,.01),e.forwardY.setTargetAtTime(r,u,.01),e.forwardZ.setTargetAtTime(o,u,.01),e.upX.setTargetAtTime(l,u,.01),e.upY.setTargetAtTime(c,u,.01),e.upZ.setTargetAtTime(d,u,.01)}else e.setPosition&&(e.setPosition(n.x,n.y,n.z),e.setOrientation(a,r,o,l,c,d))}update(t,e){if(!this.initialized||!this.ctx||e.paused||e.ended)return;const n=this.ctx.currentTime;this.occTimer-=t;const s=this.occTimer<=0;if(s&&(this.occTimer=.1),this.entityPanner&&e.entityPos){this.entityPanner.positionX.setTargetAtTime(e.entityPos.x,n,.03),this.entityPanner.positionY.setTargetAtTime(1.55,n,.03),this.entityPanner.positionZ.setTargetAtTime(e.entityPos.z,n,.03);const o=e.entityMode==="chase";if(this.entityBreathGain.gain.setTargetAtTime(o?.52:.24,n,.12),this.entityBreathFilter.frequency.setTargetAtTime(o?680:380,n,.15),s&&this.entityOccFilter&&e.playerPos){const l=No(e.playerPos.x,e.playerPos.z,e.entityPos.x,e.entityPos.z),c=[16e3,1050,560,340][l],d=18e3/(1+Math.max(0,e.entityDist-4)*.09);this.entityOccFilter.frequency.setTargetAtTime(Math.min(c,d),n,.075),this.entityOccGain.gain.setTargetAtTime([1,.78,.56,.36][l],n,.08),this.entityOccRevSend.gain.setTargetAtTime(.55+l*.12,n,.09)}e.entityStepped&&this.playEntityStep(o?.92:.62)}const a=Math.max(0,Math.min(1,1-(e.entityDist-2.2)/16));this.droneGain&&this.tensionFilter&&(this.droneGain.gain.setTargetAtTime(.11+a*.24,n,.15),this.tensionFilter.frequency.setTargetAtTime(95+a*240,n,.18));for(const o of this.lampNodes){const l=o.lamp.isOn?.018:0;if(o.gain.gain.setTargetAtTime(l,n,.015),s&&o.occFilter&&e.playerPos){const c=No(e.playerPos.x,e.playerPos.z,o.lamp.pos.x,o.lamp.pos.z);o.occFilter.frequency.setTargetAtTime([2800,620,280,160][c],n,.12)}}let r=0;if(a>.16||e.stamina<.35){const o=Math.max(a,(.35-e.stamina)*1.6),l=64+o*96;this.heartTimer-=t,this.heartTimer<=0&&(this.heartTimer=60/l,this.playHeartbeat(Math.min(1,o)),r=Math.min(1,o))}if(e.stamina<.72||a>.45){const o=Math.max((.72-e.stamina)/.72,(a-.35)*1.1);this.breathTimer-=t,this.breathTimer<=0&&(this.breathTimer=1.65-o*.78,this.playPlayerBreath(Math.max(.1,Math.min(.85,o))))}return this.ambientEventTimer-=t,this.ambientEventTimer<=0&&(this.ambientEventTimer=2.6+Math.random()*5.2,this._triggerAmbientEvent(e.playerPos)),r}playFootstep(t,e,n){if(!this.initialized||!this.brownBuf)return;const s=this.ctx.currentTime,a=this.stepIndex++%2===0;let r=.84+Math.random()*.34;Math.abs(r-this.lastStepPitch)<.08&&(r=r>1?r-.14:r+.14),this.lastStepPitch=r;const o=a?.96:1.05,c=(n?.15:e?.42:.27)*(.86+Math.random()*.28),d=this.ctx.createStereoPanner();d.pan.value=(a?-.13:.13)+(Math.random()-.5)*.05,d.connect(this.dryBus);const u=this.ctx.createGain();u.gain.value=t?.42:e?.36:.26,d.connect(u),u.connect(this.reverbSend);const h=e?.095:n?.065:.082,f=this.ctx.createBufferSource();f.buffer=this.brownBuf;const g=Math.random()*3.1,M=this.ctx.createBiquadFilter();M.type="bandpass",M.frequency.value=(e?118:96)*r*o,M.Q.value=1.6+Math.random()*.9;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.value=(t?290:255)*r*(.9+Math.random()*.25),p.Q.value=1.4+Math.random()*.8;const m=this.ctx.createGain();m.gain.setValueAtTime(.001,s),m.gain.linearRampToValueAtTime(c*1.15,s+.004+Math.random()*.004),m.gain.exponentialRampToValueAtTime(.001,s+h),f.connect(M),f.connect(p),M.connect(m),p.connect(m),m.connect(d),f.start(s,g,h+.02);const v=(e?.036:n?.092:.062)*(.85+Math.random()*.35),T=(e?.075:.115)*(.85+Math.random()*.3),y=this.ctx.createBufferSource();y.buffer=this.pinkBuf;const A=this.ctx.createBiquadFilter();A.type="bandpass";const b=(t?520:380)*r;A.frequency.setValueAtTime(b,s+v),A.frequency.exponentialRampToValueAtTime(b*(1.85+Math.random()*.55),s+v+T),A.Q.value=t?.9:1.5+Math.random()*.7;const w=this.ctx.createGain();w.gain.setValueAtTime(.001,s+v),w.gain.linearRampToValueAtTime(c*(t?.52:.34),s+v+.014),w.gain.exponentialRampToValueAtTime(.001,s+v+T),y.connect(A),A.connect(w),w.connect(d),y.start(s+v,Math.random()*3.8,T+.03);const x=t?1:e?3+Math.floor(Math.random()*2):2+Math.floor(Math.random()*2);for(let E=0;E<x;E++){const P=s+.008+Math.random()*(v+.075),L=.007+Math.random()*.013,I=this.ctx.createBufferSource();I.buffer=this.pinkBuf;const z=this.ctx.createBiquadFilter();z.type="bandpass",z.frequency.value=950+Math.random()*1950,z.Q.value=3.6+Math.random()*2.4;const W=this.ctx.createGain(),F=c*(.045+Math.random()*.11);W.gain.setValueAtTime(.001,P),W.gain.linearRampToValueAtTime(F,P+.002),W.gain.exponentialRampToValueAtTime(.001,P+L),I.connect(z),z.connect(W),W.connect(d),I.start(P,Math.random()*3.5,L+.01)}if(t){const E=this.ctx.createBufferSource();E.buffer=this.pinkBuf;const P=this.ctx.createBiquadFilter();P.type="bandpass",P.frequency.setValueAtTime(680+Math.random()*180,s+.008),P.frequency.exponentialRampToValueAtTime(1950+Math.random()*480,s+.045),P.frequency.exponentialRampToValueAtTime(880+Math.random()*240,s+.19),P.Q.value=1.15;const L=this.ctx.createGain();L.gain.setValueAtTime(.001,s+.008),L.gain.linearRampToValueAtTime(c*.72,s+.028),L.gain.exponentialRampToValueAtTime(.001,s+.21+Math.random()*.04),E.connect(P),P.connect(L),L.connect(d),E.start(s+.008,Math.random()*3,.26);const I=.042+Math.random()*.025,z=this.ctx.createBufferSource();z.buffer=this.pinkBuf;const W=this.ctx.createBiquadFilter();W.type="bandpass",W.frequency.setValueAtTime(1650+Math.random()*520,s+I),W.frequency.exponentialRampToValueAtTime(760+Math.random()*220,s+I+.16),W.Q.value=1.5;const F=this.ctx.createGain();F.gain.setValueAtTime(.001,s+I),F.gain.linearRampToValueAtTime(c*.36,s+I+.022),F.gain.exponentialRampToValueAtTime(.001,s+I+.18+Math.random()*.05),z.connect(W),W.connect(F),F.connect(d),z.start(s+I,Math.random()*3.2,.24);const B=this.ctx.createBufferSource();B.buffer=this.noiseBuf;const G=this.ctx.createBiquadFilter();G.type="highpass",G.frequency.value=2400+Math.random()*900;const q=this.ctx.createGain();q.gain.setValueAtTime(.001,s+.015),q.gain.linearRampToValueAtTime(c*.16,s+.022),q.gain.exponentialRampToValueAtTime(.001,s+.095),B.connect(G),G.connect(q),q.connect(d),B.start(s+.015,Math.random()*3,.11)}if(!n||Math.random()<.6){const E=s+.02+Math.random()*.055,P=.08+Math.random()*.07,L=this.ctx.createBufferSource();L.buffer=this.pinkBuf;const I=this.ctx.createBiquadFilter();I.type="bandpass",I.frequency.value=1400+Math.random()*1100,I.Q.value=1.6;const z=this.ctx.createGain();z.gain.setValueAtTime(.001,E),z.gain.linearRampToValueAtTime(c*(.07+Math.random()*.07),E+.024),z.gain.exponentialRampToValueAtTime(.001,E+P),L.connect(I),I.connect(z),z.connect(d),L.start(E,Math.random()*3.8,P+.02)}}playEntityStep(t=.6){if(!this.initialized||!this.entityPanner||!this.brownBuf)return;const e=this.ctx.currentTime;let n=.8+Math.random()*.4;Math.abs(n-this.lastEntityStepPitch)<.1&&(n=n>1?n-.15:n+.15),this.lastEntityStepPitch=n;const s=this.ctx.createBufferSource();s.buffer=this.brownBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=110*n,a.Q.value=1.1;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=310*n,r.Q.value=1.3;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,e),o.gain.linearRampToValueAtTime(1.15*t,e+.008),o.gain.exponentialRampToValueAtTime(.001,e+.24),s.connect(a),s.connect(r),a.connect(o),r.connect(o),o.connect(this.entityPanner),s.start(e,Math.random()*2.8,.26);const l=.045+Math.random()*.06,c=.16+Math.random()*.18,d=this.ctx.createBufferSource();d.buffer=this.pinkBuf;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(640+Math.random()*340,e+l),u.frequency.exponentialRampToValueAtTime(310+Math.random()*140,e+l+c),u.Q.value=2.6+Math.random()*1.4;const h=this.ctx.createGain();h.gain.setValueAtTime(.001,e+l),h.gain.linearRampToValueAtTime(.42*t,e+l+.045),h.gain.exponentialRampToValueAtTime(.001,e+l+c),d.connect(u),u.connect(h),h.connect(this.entityPanner),d.start(e+l,Math.random()*2.8,c+.03);for(let f=0;f<2;f++){const g=e+.015+Math.random()*.12,M=this.ctx.createBufferSource();M.buffer=this.pinkBuf;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.value=920+Math.random()*1200,p.Q.value=2.8;const m=this.ctx.createGain();m.gain.setValueAtTime(.001,g),m.gain.linearRampToValueAtTime(.18*t,g+.004),m.gain.exponentialRampToValueAtTime(.001,g+.025+Math.random()*.02),M.connect(p),p.connect(m),m.connect(this.entityPanner),M.start(g,Math.random()*3,.05)}}playFlashlightClick(t){if(!this.initialized)return;const e=this.ctx.currentTime;(t?[2400,1450]:[1850,980]).forEach((s,a)=>{const r=e+a*.022,o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=s,l.Q.value=4;const c=this.ctx.createGain();c.gain.setValueAtTime(.26,r),c.gain.exponentialRampToValueAtTime(.001,r+.022),o.connect(l),l.connect(c),c.connect(this.dryBus),o.start(r,Math.random(),.03)})}playPickup(t="fuse"){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type=t==="fuse"?"triangle":"sine",n.frequency.setValueAtTime(t==="fuse"?680:420,e),n.frequency.exponentialRampToValueAtTime(t==="fuse"?320:190,e+.13);const s=this.ctx.createGain();s.gain.setValueAtTime(.28,e),s.gain.exponentialRampToValueAtTime(.001,e+.16),n.connect(s),s.connect(this.dryBus),s.connect(this.reverbSend),n.start(e),n.stop(e+.18);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=t==="fuse"?2100:1300,r.Q.value=6;const o=this.ctx.createGain();o.gain.setValueAtTime(.24,e+.03),o.gain.exponentialRampToValueAtTime(.001,e+.08),a.connect(r),r.connect(o),o.connect(this.dryBus),a.start(e+.03,Math.random(),.06)}playInstallFuse(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(42,e+.18);const s=this.ctx.createGain();s.gain.setValueAtTime(.45,e),s.gain.exponentialRampToValueAtTime(.001,e+.24),n.connect(s),s.connect(this.dryBus),s.connect(this.reverbSend),n.start(e),n.stop(e+.26);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2800,r.Q.value=3;const o=this.ctx.createGain();o.gain.setValueAtTime(.26,e+.05),o.gain.exponentialRampToValueAtTime(.001,e+.38),a.connect(r),r.connect(o),o.connect(this.reverbSend),a.start(e+.05,Math.random(),.36),this.powerHumGain&&this.powerHumOsc&&(this.powerHumOsc.frequency.setTargetAtTime(50+t*12,e,.25),this.powerHumGain.gain.setTargetAtTime(t*.045,e,.3))}playElevatorOpen(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(340,t),n.frequency.linearRampToValueAtTime(620,t+1.1),n.frequency.linearRampToValueAtTime(220,t+2.2),n.Q.value=4;const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.42,t+.2),s.gain.linearRampToValueAtTime(.32,t+1.7),s.gain.exponentialRampToValueAtTime(.001,t+2.4),e.connect(n),n.connect(s),s.connect(this.dryBus),s.connect(this.reverbSend),e.start(t,0,2.5);const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(493.8,t+.05);const r=this.ctx.createGain();r.gain.setValueAtTime(.18,t+.05),r.gain.exponentialRampToValueAtTime(.001,t+1.6),a.connect(r),r.connect(this.reverbSend),a.start(t+.05),a.stop(t+1.7)}playHeartbeat(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=[{offset:0,freq:56,amp:.36*t},{offset:.19,freq:48,amp:.24*t}];for(const s of n){const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(s.freq,e+s.offset),a.frequency.exponentialRampToValueAtTime(24,e+s.offset+.12);const r=this.ctx.createGain();r.gain.setValueAtTime(.001,e+s.offset),r.gain.linearRampToValueAtTime(s.amp,e+s.offset+.015),r.gain.exponentialRampToValueAtTime(.001,e+s.offset+.16),a.connect(r),r.connect(this.dryBus),a.start(e+s.offset),a.stop(e+s.offset+.18)}}playPlayerBreath(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(420,e),s.frequency.linearRampToValueAtTime(640,e+.28),s.frequency.linearRampToValueAtTime(320,e+.72),s.Q.value=1.9;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.11*t,e+.22),a.gain.exponentialRampToValueAtTime(.001,e+.74),n.connect(s),s.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2,.78)}playSpotStinger(){if(!this.initialized)return;const t=this.ctx.currentTime;[103.8,110,293.6,311.1].forEach((n,s)=>{const a=this.ctx.createOscillator();a.type=s%2===0?"sawtooth":"triangle",a.frequency.setValueAtTime(n,t),a.frequency.exponentialRampToValueAtTime(n*.94,t+1.4);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(n*3.2,t),r.frequency.exponentialRampToValueAtTime(n*1.4,t+1.4),r.Q.value=2.6;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.16,t+.03),o.gain.exponentialRampToValueAtTime(.001,t+1.8),a.connect(r),r.connect(o),o.connect(this.dryBus),o.connect(this.reverbSend),a.start(t),a.stop(t+1.85)})}playCaughtScare(){if(!this.initialized||!this.brownBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.setValueAtTime(18e3,t),e.frequency.setValueAtTime(15e3,t+1.25),e.frequency.exponentialRampToValueAtTime(280,t+2.45),e.Q.value=.7;const n=this.ctx.createGain();n.gain.setValueAtTime(1.25,t),n.gain.setValueAtTime(1.05,t+1.35),n.gain.exponentialRampToValueAtTime(.001,t+2.65),e.connect(n),n.connect(this.dryBus);const s=this.ctx.createBufferSource();s.buffer=this.brownBuf;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=320;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(1.35,t+.008),r.gain.exponentialRampToValueAtTime(.001,t+.42),s.connect(a),a.connect(r),r.connect(e),r.connect(this.reverbSend),s.start(t,.2,.45);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=2100,l.Q.value=1.4;const c=this.ctx.createGain();c.gain.setValueAtTime(.82,t),c.gain.exponentialRampToValueAtTime(.001,t+.14),o.connect(l),l.connect(c),c.connect(e),o.start(t,.1,.16);for(let b=0;b<5;b++){const w=t+.04+b*.052+Math.random()*.02,x=this.ctx.createBufferSource();x.buffer=this.noiseBuf;const E=this.ctx.createBiquadFilter();E.type="bandpass",E.frequency.value=1950+Math.random()*2400,E.Q.value=4;const P=this.ctx.createGain();P.gain.setValueAtTime(.001,w),P.gain.linearRampToValueAtTime(.45-b*.05,w+.003),P.gain.exponentialRampToValueAtTime(.001,w+.04+Math.random()*.025),x.connect(E),E.connect(P),P.connect(e),x.start(w,Math.random()*2.5,.08)}const d=this.ctx.createWaveShaper(),u=new Float32Array(512);for(let b=0;b<512;b++){const w=b*2/512-1;u[b]=Math.tanh(w*2.4)}d.curve=u;const h=this.ctx.createBufferSource();h.buffer=this.pinkBuf;const f=this.ctx.createGain();f.gain.value=1.15,f.connect(d),d.connect(e),d.connect(this.reverbSend);const g=[{f0:540,f1:185,q:3.1,amp:.78},{f0:1240,f1:390,q:3.8,amp:.68},{f0:2550,f1:920,q:4.5,amp:.45}];for(const b of g){const w=this.ctx.createBiquadFilter();w.type="bandpass",w.frequency.setValueAtTime(b.f0,t+.015),w.frequency.exponentialRampToValueAtTime(b.f1,t+1.45),w.Q.value=b.q;const x=this.ctx.createGain();x.gain.setValueAtTime(.001,t+.015),x.gain.linearRampToValueAtTime(b.amp,t+.06),x.gain.exponentialRampToValueAtTime(.001,t+1.6),h.connect(w),w.connect(x),x.connect(f)}h.start(t+.015,Math.random()*1.5,1.65);const M=[{f0:73.4,f1:65.4,type:"sawtooth",amp:.22,lp:460},{f0:103.8,f1:98,type:"triangle",amp:.34,lp:900},{f0:466.2,f1:440,type:"sawtooth",amp:.14,lp:1800},{f0:493.9,f1:466.2,type:"sawtooth",amp:.14,lp:1950}];for(const b of M){const w=this.ctx.createOscillator();w.type=b.type,w.frequency.setValueAtTime(b.f0,t),w.frequency.exponentialRampToValueAtTime(b.f1,t+1.8);const x=this.ctx.createBiquadFilter();x.type="lowpass",x.frequency.value=b.lp;const E=this.ctx.createGain();E.gain.setValueAtTime(.001,t),E.gain.linearRampToValueAtTime(b.amp,t+.025),E.gain.exponentialRampToValueAtTime(.001,t+2.05),w.connect(x),x.connect(E),E.connect(e),E.connect(this.reverbSend),w.start(t),w.stop(t+2.1)}const p=t+.72,m=this.ctx.createBufferSource();m.buffer=this.brownBuf;const v=this.ctx.createBiquadFilter();v.type="lowpass",v.frequency.value=210;const T=this.ctx.createGain();T.gain.setValueAtTime(.001,p),T.gain.linearRampToValueAtTime(1.15,p+.012),T.gain.exponentialRampToValueAtTime(.001,p+.45),m.connect(v),v.connect(T),T.connect(this.dryBus),T.connect(this.reverbSend),m.start(p,.7,.5),setTimeout(()=>this.playHeartbeat(.9),1180);const y=this.ctx.createOscillator();y.type="sine",y.frequency.value=2850;const A=this.ctx.createGain();A.gain.setValueAtTime(.001,t+1.05),A.gain.linearRampToValueAtTime(.04,t+1.5),A.gain.exponentialRampToValueAtTime(.001,t+4.1),y.connect(A),A.connect(this.dryBus),y.start(t+1.05),y.stop(t+4.15)}playPaper(){if(!this.initialized)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=t+e*.055,s=this.ctx.createBufferSource();s.buffer=this.pinkBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1800+e*700+Math.random()*450,a.Q.value=1.8;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(.18-e*.03,n+.02),r.gain.exponentialRampToValueAtTime(.001,n+.11),s.connect(a),a.connect(r),r.connect(this.dryBus),s.start(n,Math.random()*3,.13)}}playValveTurn(){if(!this.initialized)return;const t=this.ctx.currentTime;for(let a=0;a<2;a++){const r=t+a*.34,o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(165+a*28,r),o.frequency.linearRampToValueAtTime(220+a*32,r+.18),o.frequency.linearRampToValueAtTime(135,r+.28);const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=540,l.Q.value=9;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,r),c.gain.linearRampToValueAtTime(.24,r+.05),c.gain.exponentialRampToValueAtTime(.001,r+.3),o.connect(l),l.connect(c),c.connect(this.dryBus),c.connect(this.reverbSend),o.start(r),o.stop(r+.32)}const e=this.ctx.createBufferSource();e.buffer=this.noiseBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(2600,t+.45),n.frequency.exponentialRampToValueAtTime(980,t+2.6),n.Q.value=1.1;const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t+.45),s.gain.linearRampToValueAtTime(.42,t+.62),s.gain.exponentialRampToValueAtTime(.001,t+2.75),e.connect(n),n.connect(s),s.connect(this.dryBus),s.connect(this.reverbSend),e.start(t+.45,0,2.8)}playElevatorRide(){if(!this.initialized||!this.brownBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.brownBuf;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(120,t),n.frequency.linearRampToValueAtTime(210,t+1.8),n.frequency.linearRampToValueAtTime(95,t+3.2);const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.65,t+.35),s.gain.setValueAtTime(.55,t+2.6),s.gain.exponentialRampToValueAtTime(.001,t+3.35),e.connect(n),n.connect(s),s.connect(this.dryBus),e.start(t,.2,3.4);const a=t+1.55,r=this.ctx.createBufferSource();r.buffer=this.brownBuf;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=115,o.Q.value=1.4;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(1.1,a+.01),l.gain.exponentialRampToValueAtTime(.001,a+.55),r.connect(o),o.connect(l),l.connect(this.dryBus),l.connect(this.reverbSend),r.start(a,1.1,.6);const c=this.ctx.createOscillator();c.type="triangle",c.frequency.setValueAtTime(210,a),c.frequency.exponentialRampToValueAtTime(84,a+.48);const d=this.ctx.createGain();d.gain.setValueAtTime(.28,a),d.gain.exponentialRampToValueAtTime(.001,a+.55),c.connect(d),d.connect(this.reverbSend),c.start(a),c.stop(a+.58)}playWindExit(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(360,t),n.frequency.linearRampToValueAtTime(720,t+1.4),n.frequency.linearRampToValueAtTime(280,t+3.4),n.Q.value=1.6;const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.32,t+.9),s.gain.exponentialRampToValueAtTime(.001,t+3.6),e.connect(n),n.connect(s),s.connect(this.dryBus),e.start(t,0,3.7)}playSensorBeep(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this._connectOccludedPanner(t,2.8,26,1,.48);for(let s=0;s<2;s++){const a=e+s*.145,r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(s===0?1040:880,a);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=2200;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.24,a+.012),l.gain.exponentialRampToValueAtTime(.001,a+.098),r.connect(o),o.connect(l),l.connect(n),r.start(a),r.stop(a+.11)}}playCrouch(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(t?980:1240,e),s.frequency.linearRampToValueAtTime(t?620:1580,e+.24),s.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(t?.14:.16,e+.055),a.gain.exponentialRampToValueAtTime(.001,e+.28),n.connect(s),s.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2.5,.3);const r=this.ctx.createBufferSource();r.buffer=this.pinkBuf;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=t?380+Math.random()*110:510+Math.random()*130,o.Q.value=2.1;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e+.08),l.gain.linearRampToValueAtTime(.075,e+.11),l.gain.exponentialRampToValueAtTime(.001,e+.2),r.connect(o),o.connect(l),l.connect(this.dryBus),r.start(e+.08,Math.random()*3,.14);const c=this.ctx.createBufferSource();c.buffer=this.pinkBuf;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.value=t?390:510,d.Q.value=2.1;const u=this.ctx.createGain();u.gain.setValueAtTime(.001,e+.03),u.gain.linearRampToValueAtTime(t?.045:.058,e+.11),u.gain.exponentialRampToValueAtTime(.001,e+.29),c.connect(d),d.connect(u),u.connect(this.dryBus),c.start(e+.03,Math.random()*2.5,.28)}playThrow(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.brownBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(220,t),n.frequency.exponentialRampToValueAtTime(640,t+.08),n.frequency.exponentialRampToValueAtTime(190,t+.18),n.Q.value=1.05;const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.55,t+.045),s.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n),n.connect(s),s.connect(this.dryBus),e.start(t,Math.random()*2,.22)}playPhysicsImpact(t,e,n){if(!this.initialized||!this.brownBuf)return;const s=Math.max(0,Math.min(1,(e-.25)/5));if(s<.02)return;const a=this.ctx.currentTime,r=this._connectOccludedPanner(n,3.8,28,.85,.44),o=(.42+s*.92)*(.9+Math.random()*.2);if(t==="metal")[175+Math.random()*45,298+Math.random()*65,512+Math.random()*90].forEach((c,d)=>{const u=this.ctx.createOscillator();u.type=d===0?"triangle":"sine",u.frequency.setValueAtTime(c*(1+s*.08),a),u.frequency.exponentialRampToValueAtTime(c*.92,a+.28+s*.25);const h=this.ctx.createGain();h.gain.setValueAtTime(o*(.38/(d+1)),a),h.gain.exponentialRampToValueAtTime(.001,a+.26+s*.28),u.connect(h),h.connect(r),u.start(a),u.stop(a+.6)});else if(t==="wood"){const l=this.ctx.createBufferSource();l.buffer=this.brownBuf;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=145+s*95+Math.random()*40,c.Q.value=2.4;const d=this.ctx.createGain();d.gain.setValueAtTime(.001,a),d.gain.linearRampToValueAtTime(o*1.1,a+.005),d.gain.exponentialRampToValueAtTime(.001,a+.14+s*.12),l.connect(c),c.connect(d),d.connect(r),l.start(a,Math.random()*2.5,.3);const u=this.ctx.createBufferSource();u.buffer=this.noiseBuf;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=780+Math.random()*420,h.Q.value=3.2;const f=this.ctx.createGain();f.gain.setValueAtTime(o*.42,a),f.gain.exponentialRampToValueAtTime(.001,a+.055),u.connect(h),h.connect(f),f.connect(r),u.start(a,Math.random()*3,.08)}else{const l=(c,d,u)=>{const h=this.ctx.createBufferSource();h.buffer=this.brownBuf;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=(380+s*240)*u;const g=this.ctx.createGain();g.gain.setValueAtTime(.001,c),g.gain.linearRampToValueAtTime(o*1.45*d,c+.003),g.gain.exponentialRampToValueAtTime(.001,c+.055+s*.03),h.connect(f),f.connect(g),g.connect(r),h.start(c,Math.random()*2.4,.1);const M=[{f:(310+Math.random()*90)*u,dur:.032,a:.42},{f:(720+Math.random()*220)*u,dur:.024,a:.36},{f:(1280+Math.random()*380)*u,dur:.017,a:.22}];for(const p of M){const m=this.ctx.createOscillator();m.type="triangle",m.frequency.setValueAtTime(p.f,c),m.frequency.exponentialRampToValueAtTime(p.f*.93,c+p.dur);const v=this.ctx.createGain();v.gain.setValueAtTime(.001,c),v.gain.linearRampToValueAtTime(o*p.a*d,c+.0015),v.gain.exponentialRampToValueAtTime(.001,c+p.dur),m.connect(v),v.connect(r),m.start(c),m.stop(c+p.dur+.008)}};l(a,1,.94+Math.random()*.14),e>1.8&&l(a+.065+Math.random()*.045,.42,1.08+Math.random()*.12)}}playPhysicsScrape(t,e,n){if(!this.initialized)return;const s=Math.max(0,Math.min(1,(e-.18)/3.2));if(s<.05)return;const a=this.ctx.currentTime,r=this._connectOccludedPanner(n,3.4,24,.9,.25),o=this.ctx.createBufferSource();o.buffer=t==="metal"?this.pinkBuf:this.brownBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=t==="metal"?320+s*280+Math.random()*90:190+s*180+Math.random()*60,l.Q.value=t==="metal"?3.2:1.6;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,a),c.gain.linearRampToValueAtTime(s*(t==="metal"?.36:.44),a+.025),c.gain.exponentialRampToValueAtTime(.001,a+.15),o.connect(l),l.connect(c),c.connect(r),o.start(a,Math.random()*2.8,.17)}_triggerAmbientEvent(t){if(!this.initialized||!t)return;const e=this.ctx.currentTime,n=Math.random()*Math.PI*2,s=5+Math.random()*11,a=t.x+Math.cos(n)*s,r=t.z+Math.sin(n)*s,o=this._makePanner(a,.4+Math.random()*2.4,r,1.5,24,1.4);o.connect(this.dryBus),o.connect(this.reverbSend);const l=Math.random();if(l<.48){const c=this.ctx.createOscillator();c.type="sine";const d=780+Math.random()*900;c.frequency.setValueAtTime(d,e),c.frequency.exponentialRampToValueAtTime(d*2.1,e+.065);const u=this.ctx.createGain();u.gain.setValueAtTime(.001,e),u.gain.linearRampToValueAtTime(.11,e+.006),u.gain.exponentialRampToValueAtTime(.001,e+.14),c.connect(u),u.connect(o),c.start(e),c.stop(e+.15)}else if(l<.78){const c=this.ctx.createOscillator();c.type="triangle";const d=185+Math.random()*110;c.frequency.setValueAtTime(d,e),c.frequency.exponentialRampToValueAtTime(d*.76,e+.65);const u=this.ctx.createGain();u.gain.setValueAtTime(.22,e),u.gain.exponentialRampToValueAtTime(.001,e+.85),c.connect(u),u.connect(o),c.start(e),c.stop(e+.9)}else{const c=this.ctx.createOscillator();c.type="sawtooth";const d=140+Math.random()*120;c.frequency.setValueAtTime(d,e),c.frequency.linearRampToValueAtTime(d*1.38,e+.45),c.frequency.linearRampToValueAtTime(d*.92,e+1.05);const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=d*3.1,u.Q.value=10;const h=this.ctx.createGain();h.gain.setValueAtTime(.001,e),h.gain.linearRampToValueAtTime(.14,e+.18),h.gain.exponentialRampToValueAtTime(.001,e+1.1),c.connect(u),u.connect(h),h.connect(o),c.start(e),c.stop(e+1.15)}}}function Gv(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,"rgba(18, 16, 15, 0.88)"),n.addColorStop(.38,"rgba(42, 40, 38, 0.56)"),n.addColorStop(.68,"rgba(128, 124, 114, 0.22)"),n.addColorStop(1,"rgba(100, 98, 92, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),e.strokeStyle="rgba(165, 160, 148, 0.16)",e.lineWidth=1.5;for(let a=0;a<14;a++){const r=a/14*Math.PI*2,o=16+a%3*7,l=40+a%4*5;e.beginPath(),e.moveTo(64+Math.cos(r)*o,64+Math.sin(r)*o),e.lineTo(64+Math.cos(r+.18)*l,64+Math.sin(r+.18)*l),e.stroke()}const s=new Di(t);return s.colorSpace=qe,s}class kv{constructor(t,e,n){this.scene=t,this.patrolTiles=n,this.pos=new U(e.x,0,e.z),this.mode="patrol",this.path=[],this.pathTimer=0,this.investigateTarget=null,this.memoryTimer=0,this.moving=!1,this.yaw=0,this.spottedPlayed=!1,this.stepTimer=0,this.lungeTimer=0,this.lungeCooldown=4,this.lungeActive=!1,this.lastCause="echo",this.sensorTimer=0,this.time=0,this.root=new Qe,this.root.position.set(e.x,0,e.z);const s=Gv();this.cloudSprites=[];for(let a=0;a<3;a++){const r=new ha({map:s,transparent:!0,opacity:.72-a*.14,depthWrite:!1}),o=new mr(r);o.position.set(0,.75+a*.48,0),o.scale.set(1.05+a*.28,1.35+a*.18,1),this.root.add(o),this.cloudSprites.push(o)}this.scene.add(this.root)}reset(t){this.pos.set(t.x,0,t.z),this.root.position.set(t.x,0,t.z),this.mode="patrol",this.path=[],this.pathTimer=0,this.investigateTarget=null,this.memoryTimer=0,this.spottedPlayed=!1,this.stepTimer=0,this.lungeTimer=0,this.lungeCooldown=4,this.lungeActive=!1,this.lastCause="echo",this.sensorTimer=0}hearNoise(t,e=1,n="echo"){const s=Math.hypot(t.x-this.pos.x,t.z-this.pos.z);s>17*e||(this.investigateTarget=new U(t.x,0,t.z),n==="sensor"&&(this.lastCause="sensor",this.sensorTimer=8),e>=1.45?this.mode=s<7.5?"chase":"investigate":this.mode!=="chase"&&(this.mode="investigate"),this.pathTimer=0,this.memoryTimer=Math.max(this.memoryTimer,e>=1.45?5.5:4))}_hasLineOfSight(t,e){const n=t.x-this.pos.x,s=t.z-this.pos.z,a=Math.hypot(n,s),r=Math.ceil(a/.45);for(let o=1;o<r;o++){const l=o/r;if(e(this.pos.x+n*l,this.pos.z+s*l))return!1}return!0}update(t,e,n,s){this.time+=t,this.sensorTimer>0&&(this.sensorTimer-=t,this.sensorTimer<=0&&(this.lastCause="echo"));const a=e.x-this.pos.x,r=e.z-this.pos.z,o=Math.hypot(a,r),l=(g,M)=>{const p=fa(g,M);return!De(p.col,p.row)},c=n.crouching?n.flashlightOn?3.5:1.9:n.flashlightOn?8.5:4.8,d=o<c&&this._hasLineOfSight(e,l);if(d?(this.mode!=="chase"&&!this.spottedPlayed&&(s.playSpotStinger(),this.spottedPlayed=!0),this.mode="chase",this.memoryTimer=n.crouching?3.2:5.5,this.investigateTarget=new U(e.x,0,e.z)):this.mode==="chase"?(this.memoryTimer-=t,this.memoryTimer<=0&&(this.mode="patrol",this.spottedPlayed=!1,this.path=[])):this.mode==="investigate"&&(this.memoryTimer-=t,this.memoryTimer<=0&&(this.mode="patrol",this.investigateTarget=null,this.path=[])),this.pathTimer-=t,this.pathTimer<=0||this.path.length===0){const g=fa(this.pos.x,this.pos.z);let M=null;if(this.mode==="chase"||this.mode==="investigate"&&this.investigateTarget)M=fa(this.investigateTarget.x,this.investigateTarget.z),this.pathTimer=this.mode==="chase"?.32:.7;else{const p=this.patrolTiles[Math.floor(Math.random()*this.patrolTiles.length)];M={col:p.c,row:p.r},this.pathTimer=1.6}M&&(this.path=Uv(g.col,g.row,M.col,M.row))}let u=1.4;if(this.mode==="investigate")u=2.15,this.lungeActive=!1;else if(this.mode==="chase"){this.lungeCooldown-=t,this.lungeActive?(this.lungeTimer-=t,(this.lungeTimer<=0||!d)&&(this.lungeActive=!1,this.lungeCooldown=3.5+Math.random()*2)):d&&o>2.6&&o<8&&this.lungeCooldown<=0&&(this.lungeActive=!0,this.lungeTimer=.75+Math.random()*.3,s.playSpotStinger());const g=2.85+n.fusesInstalled*.14;u=this.lungeActive?Math.min(3.85,g+.8):g}else this.lungeActive=!1;if(this.moving=!1,d&&o<5&&o>.2){const g=a/o,M=r/o,p=this.pos.x+g*u*t,m=this.pos.z+M*u*t;l(p,m)||(this.pos.x=p,this.pos.z=m),this.moving=!0,this.yaw=Math.atan2(g,M)}else if(this.path.length>0){const g=this.path[0],M=Dv(g.c,g.r),p=M.x-this.pos.x,m=M.z-this.pos.z,v=Math.hypot(p,m);if(v<.25)this.path.shift();else{const T=p/v,y=m/v;this.pos.x+=T*u*t,this.pos.z+=y*u*t,this.moving=!0,this.yaw=Math.atan2(T,y)}}this.root.position.set(this.pos.x,0,this.pos.z);const h=this.mode==="chase"?1.28:1;for(let g=0;g<this.cloudSprites.length;g++){const M=this.cloudSprites[g],p=this.time*(2.6+g*.9)+g*2.1;M.position.x=Math.sin(p)*(.14+g*.06)*h,M.position.z=Math.cos(p*.8)*(.14+g*.06)*h,M.position.y=.72+g*.48+Math.sin(p*1.3)*.1;const m=(1.02+g*.26+Math.sin(p*1.7)*.12)*(o<4?1.15:1);M.scale.set(m,m*1.22,1),M.material.opacity=(this.mode==="chase"?.76:.48)-g*.12}let f=!1;if(this.moving){const g=this.lungeActive?.32:this.mode==="chase"?.45:this.mode==="investigate"?.72:1.05;this.stepTimer-=t,this.stepTimer<=0&&(this.stepTimer=g*(.9+Math.random()*.2),f=!0)}return{dist:o,canSee:d,mode:this.mode,stepped:f,lunging:this.lungeActive}}dispose(){}}const wi=10;class Hv{constructor(t,e=220){this.count=e,this.boxSize=11,this.half=this.boxSize*.5,this.maxY=3.18,this.positions=new Float32Array(e*3),this.velocities=new Float32Array(e*3),this.radii=new Float32Array(e),this.seeds=new Float32Array(e);for(let r=0;r<e;r++){this.positions[r*3]=(Math.random()-.5)*this.boxSize,this.positions[r*3+1]=.2+Math.random()*(this.maxY-.2),this.positions[r*3+2]=(Math.random()-.5)*this.boxSize;const o=.65+Math.pow(Math.random(),1.8)*1;this.radii[r]=o,this.seeds[r]=Math.random()*100}this.geo=new en,this.geo.setAttribute("position",new dn(this.positions,3)),this.geo.setAttribute("aRadius",new dn(this.radii,1)),this.geo.setAttribute("aSeed",new dn(this.seeds,1));const n=Array.from({length:wi},()=>new U(0,-100,0)),s=new Float32Array(wi),a=Array.from({length:wi},()=>new $t(10131080));this.uniforms={uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uTime:{value:0},uCamPos:{value:new U},uFlashPos:{value:new U},uFlashDir:{value:new U(1,0,0)},uFlashIntensity:{value:0},uFlashCosOuter:{value:Math.cos(.68)},uFlashCosInner:{value:Math.cos(.28)},uLampPos:{value:n},uLampStr:{value:s},uLampCol:{value:a}},this.mat=new Je({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:Ki,vertexShader:`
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
        uniform vec3 uLampPos[${wi}];
        uniform float uLampStr[${wi}];
        uniform vec3 uLampCol[${wi}];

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
          for (int i = 0; i < ${wi}; i++) {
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
      `}),this.points=new If(this.geo,this.mat),this.points.frustumCulled=!1,t.add(this.points),this.prevPlayerPos=new U,this.hasPrev=!1}setPixelRatio(t){this.uniforms.uPixelRatio.value=Math.min(t,2)}update(t,e,n,s,a,r,o,l,c){const d=this.positions,u=this.velocities,h=this.radii,f=this.seeds;let g=0,M=0;this.hasPrev&&t>1e-4&&(g=Math.max(-6,Math.min(6,(s.x-this.prevPlayerPos.x)/t)),M=Math.max(-6,Math.min(6,(s.z-this.prevPlayerPos.z)/t))),this.prevPlayerPos.copy(s),this.hasPrev=!0;const p=Math.hypot(g,M),m=Math.exp(-3.4*t);for(let v=0;v<this.count;v++){const T=v*3;let y=d[T],A=d[T+1],b=d[T+2],w=u[T],x=u[T+1],E=u[T+2];const P=h[v],L=f[v],I=y-s.x,z=b-s.z;I>this.half?y-=this.boxSize:I<-this.half&&(y+=this.boxSize),z>this.half?b-=this.boxSize:z<-this.half&&(b+=this.boxSize);const W=Math.sin(A*1.1+e*.22+b*.35)*.07,F=Math.cos(y*.48+e*.18+b*.42)*.045,B=Math.sin(y*.4+e*.25+A*.9)*.07,G=-.022*P*P,q=.045/Math.sqrt(P),j=Math.sin(e*4.3+L*13.7)*Math.cos(e*2.9+L*7.1)*q,Q=Math.cos(e*3.7+L*19.3)*Math.sin(e*2.1+L*5.3)*q*.7,$=Math.sin(e*3.1+L*11.1)*Math.cos(e*4.7+L*3.7)*q;if(w=w*m+(W+j)*(1-m),x=x*m+(F+G+Q)*(1-m),E=E*m+(B+$)*(1-m),p>.25){const dt=y-s.x,pt=b-s.z,Dt=A-1.15,Gt=dt*dt+pt*pt+Dt*Dt*.45;if(Gt<2.8&&Gt>.04){const Y=Math.sqrt(Gt),lt=(1-Y/1.67)*Math.min(1.4,p*.28)*t;w+=dt/Y*lt*1.6+g*lt*.12,x+=.25*lt,E+=pt/Y*lt*1.6+M*lt*.12}}y+=w*t,A+=x*t,b+=E*t,A<.12?(A=this.maxY-Math.random()*.2,x=0):A>this.maxY&&(A=this.maxY,x=-Math.abs(x)*.3),d[T]=y,d[T+1]=A,d[T+2]=b,u[T]=w,u[T+1]=x,u[T+2]=E}this.geo.attributes.position.needsUpdate=!0,this.uniforms.uTime.value=e,this.uniforms.uCamPos.value.copy(n.position),this.uniforms.uFlashPos.value.copy(o),this.uniforms.uFlashDir.value.copy(l),this.uniforms.uFlashIntensity.value=a?r:0;for(let v=0;v<wi;v++)if(v<c.length){const T=c[v];this.uniforms.uLampPos.value[v].copy(T.pos),this.uniforms.uLampStr.value[v]=T.isOn?.42:0,this.uniforms.uLampCol.value[v].copy(T.baseColor)}else this.uniforms.uLampStr.value[v]=0}}function Nl(i,t,e,n,s,a,r,o){const l=2*(s*e-a*t),c=2*(a*i-n*e),d=2*(n*t-s*i);o.x=i+r*l+(s*d-a*c),o.y=t+r*c+(a*l-n*d),o.z=e+r*d+(n*c-s*l)}function Wv(i,t,e,n,s,a,r,o,l,c,d){const u=i-n,h=t-s,f=e-a;Nl(u,h,f,-r,-o,-l,c,d)}class Xv{constructor(t,e){this.audio=t,this.onLoudNoise=e,this.worker=new Worker(new URL(""+new URL("physicsWorker-CNFifZCM.js",import.meta.url).href,import.meta.url),{type:"module"}),this.items=[],this.pendingPushes=[],this.pendingAnomaly=null,this.inFlight=!1,this.tmpA={x:0,y:0,z:0},this.tmpB={x:0,y:0,z:0},this.stageGen=0,this.worker.onmessage=n=>{const s=n.data;if(s.type==="loaded"){this.inFlight=!1;return}if(s.type!=="state")return;this.inFlight=!1;const a=s.poses,r=this.items.length;if(a&&a.length===r*7){for(let o=0;o<r;o++){const l=this.items[o];if(l.removed)continue;const c=o*7;l.x=a[c],l.y=a[c+1],l.z=a[c+2],l.qx=a[c+3],l.qy=a[c+4],l.qz=a[c+5],l.qw=a[c+6],l.mesh.position.set(l.x,l.y,l.z),l.mesh.quaternion.set(l.qx,l.qy,l.qz,l.qw),l.shadow&&(l.shadow.position.x=l.x,l.shadow.position.z=l.z)}this.worker.postMessage({type:"returnBuf",buf:a},[a.buffer])}if(s.impacts)for(const o of s.impacts)this.audio.playPhysicsImpact(o.material,o.vel,o);if(s.scrapes)for(const o of s.scrapes)this.audio.playPhysicsScrape(o.material,o.speed,o);if(s.loud&&this.onLoudNoise)for(const o of s.loud)this.onLoudNoise(o,o.loudness)}}clearStage(){this.stageGen++,this.items=[],this.pendingPushes=[],this.pendingAnomaly=null,this.inFlight=!1}loadLevelPhysics(t,e){this.clearStage();const n=[];for(const s of e){const a=s.mesh,r={kind:s.kind,material:s.material,mass:s.mass,px:a.position.x,py:a.position.y,pz:a.position.z,qx:a.quaternion.x,qy:a.quaternion.y,qz:a.quaternion.z,qw:a.quaternion.w};if(s.kind==="table"){n.push({...r,w:s.w,h:s.h,d:s.d});continue}if(s.kind==="crate")n.push({...r,w:s.w,h:s.h,d:s.d});else if(s.kind==="barrel")n.push({...r,radius:s.radius,height:s.height});else if(s.kind==="debris"){const o=a.geometry,l=o.attributes.position,c=new Float32Array(l.array),d=o.index?new Uint32Array(o.index.array):null;n.push({...r,positions:c,indices:d,sx:a.scale.x,sy:a.scale.y,sz:a.scale.z})}else continue;this.items.push({mesh:a,shadow:s.shadow||null,kind:s.kind,halfW:s.kind==="crate"?s.w*.5:s.radius||.32,halfD:s.kind==="crate"?s.d*.5:s.radius||.32,halfH:s.kind==="crate"?s.h*.5:s.height?s.height*.5:.47,x:r.px,y:r.py,z:r.pz,qx:r.qx,qy:r.qy,qz:r.qz,qw:r.qw})}this.worker.postMessage({type:"load",wallBoxes:t,bodies:n})}updatePlayer(){}applyAnomalyPush(t,e=1){this.pendingAnomaly={x:t.x,z:t.z,strength:e}}pickupDebris(t){const e=this.items.findIndex(n=>n.mesh===t&&!n.removed);return e===-1?!1:(this.items[e].removed=!0,this.worker.postMessage({type:"remove",idx:e}),!0)}throwStone(t,e,n,s=10.5){t.position.set(e.x,e.y,e.z),this.items.push({mesh:t,shadow:null,kind:"debris",halfW:.065,halfD:.065,halfH:.065,x:e.x,y:e.y,z:e.z,qx:0,qy:0,qz:0,qw:1,removed:!1}),this.worker.postMessage({type:"spawnThrow",px:e.x,py:e.y,pz:e.z,vx:n.x*s,vy:n.y*s+1.8,vz:n.z*s})}resolvePlayerAgainstBodies(t,e=.26){const n=this.tmpA,s=this.tmpB;for(let a=0;a<this.items.length;a++){const r=this.items[a];if(r.removed||r.kind==="debris"||r.y>1.25)continue;let o=0,l=0,c=0;if(r.kind==="barrel")if(Nl(0,1,0,r.qx,r.qy,r.qz,r.qw,n),Math.abs(n.y)>.72){const d=t.x-r.x,u=t.z-r.z,h=Math.hypot(d,u),f=r.halfW+e;if(h>=f||h<1e-4)continue;c=f-h,o=d/h,l=u/h}else{const d=Math.hypot(n.x,n.z)||1,u=n.x/d,h=n.z/d,f=t.x-r.x,g=t.z-r.z,M=Math.max(-r.halfH,Math.min(r.halfH,f*u+g*h)),p=t.x-(r.x+u*M),m=t.z-(r.z+h*M),v=Math.hypot(p,m),T=r.halfW+e;if(v>=T||v<1e-4)continue;c=T-v,o=p/v,l=m/v}else if(r.kind==="crate"){Wv(t.x,r.y,t.z,r.x,r.y,r.z,r.qx,r.qy,r.qz,r.qw,n);const d=Math.max(-r.halfW,Math.min(n.x,r.halfW)),u=Math.max(-r.halfD,Math.min(n.z,r.halfD)),h=n.x-d,f=n.z-u,g=h*h+f*f;if(g>=e*e)continue;const M=Math.sqrt(g);let p=0,m=0;if(M>1e-4)p=h/M,m=f/M,c=e-M;else{const T=r.halfW-Math.abs(n.x),y=r.halfD-Math.abs(n.z);T<y?(p=n.x>=0?1:-1,c=T+e):(m=n.z>=0?1:-1,c=y+e)}Nl(p,0,m,r.qx,r.qy,r.qz,r.qw,s);const v=Math.hypot(s.x,s.z);if(v<1e-4)continue;o=s.x/v,l=s.z/v}if(!(c<=1e-4)&&(t.x+=o*c*.9,t.z+=l*c*.9,c>.01)){const d=r.kind==="barrel"?.32:.16;this.pendingPushes.push({idx:a,dvx:-o*c*d*11,dvz:-l*c*d*11})}}}step(t){if(this.inFlight)return;this.inFlight=!0;const e=this.pendingPushes.length?this.pendingPushes:null,n=this.pendingAnomaly;this.pendingPushes=[],this.pendingAnomaly=null,this.worker.postMessage({type:"step",dt:t,pushes:e,anomaly:n})}}const ju={n1:{code:"Журнал 14-Б",date:"19.10, смена II",title:"Акустическая изоляция",body:["После прорыва в четвёртом контуре автоматику перевели в аварийный режим: настенные датчики реагируют на бег, шаги по воде и грохот металла. На присяде — не срабатывают.","Снял три предохранителя с основной ветки. Когда будешь идти к щитку — не спеши, в секции ходит что-то невидимое. Его не видно в свете, но под ним гаснут лампы и катятся бочки."]},n2:{code:"Служебная записка",date:"20.10, 03:40",title:"Как обойти «Эхо»",body:["Оно не видит тебя напрямую — только слышит. Толкни бочку или обломок в дальний угол и тихо отойди в тень: сработает датчик, и аномалия уйдёт на звук.","Лифт остановится на верхнем шлюзе в насосной. Чтобы сорвать задвижку выхода, придётся провернуть оба запорных вентиля — пар оглушит весь зал."]},n3:{code:"Протокол закрытия",date:"21.10, без подписи",title:"Причина герметизации",body:["Датчики и переборки заварили не из-за утечки газа. После запуска контура в камере осталась акустическая масса: она гасит питание в пяти метрах вокруг себя.","Если оба вентиля уже сброшены — не стой под лампами у гермозатвора. Как только створка поднимется, уходи в просвет."]}},Rr={1:{title:"Блок 4",subtitle:"Секция II"},2:{title:"Верхний шлюз",subtitle:"Насосная станция"}},Dn=document.getElementById("game-canvas"),Oo=document.getElementById("loading-screen"),Gh=document.getElementById("loading-fill"),kh=document.getElementById("loading-step"),Gn=document.getElementById("hud"),Hh=document.getElementById("crosshair"),zo=document.getElementById("interact-label"),Pr=document.getElementById("battery-fill"),Wh=Array.from(document.querySelectorAll("#fuse-slots .fuse-slot")),Xh=document.getElementById("hud-counter"),ui=document.getElementById("damage-vignette"),Yr=document.getElementById("note-overlay"),qv=document.getElementById("note-code"),Yv=document.getElementById("note-date"),$v=document.getElementById("note-title"),qh=document.getElementById("note-body"),Zv=document.getElementById("btn-note-close"),Ra=document.getElementById("inventory-overlay"),Vo=document.getElementById("inv-list"),Kv=document.getElementById("inv-count"),Jv=document.getElementById("btn-inv-close"),$r=document.getElementById("chapter-card"),jv=document.getElementById("chapter-title"),Qv=document.getElementById("chapter-subtitle"),Ns=document.getElementById("menu-screen"),t_=document.getElementById("menu-title"),e_=document.getElementById("menu-subtitle"),n_=document.getElementById("menu-main"),i_=document.getElementById("panel-controls"),s_=document.getElementById("panel-settings"),a_=document.getElementById("btn-start"),r_=document.getElementById("btn-start-text"),o_=document.getElementById("btn-controls"),l_=document.getElementById("btn-controls-back"),c_=document.getElementById("btn-settings"),h_=document.getElementById("btn-settings-back"),Qu=document.getElementById("btn-restart"),Bl=document.getElementById("opt-sensitivity"),td=document.getElementById("val-sensitivity"),pa=document.getElementById("opt-gamma"),u_=document.getElementById("val-gamma"),Ol=document.getElementById("opt-volume"),ed=document.getElementById("val-volume"),zl=document.getElementById("opt-invert-y"),Yh=document.getElementById("opt-gfx-preset"),Vs=Yh?Array.from(Yh.querySelectorAll(".seg-btn")):[],ma=document.getElementById("opt-res-scale"),nd=document.getElementById("val-res-scale"),ga=document.getElementById("opt-shadows"),xa=document.getElementById("opt-dust"),va=document.getElementById("opt-bloom"),$h=document.getElementById("row-opt-bloom"),_a=document.getElementById("opt-fps60"),Go=document.getElementById("fade-curtain"),oa=document.getElementById("calibration-screen"),Ma=document.getElementById("opt-calib-gamma"),d_=document.getElementById("val-calib-gamma"),Zh=document.getElementById("btn-calib-done"),f_=[document.getElementById("calib-box-1"),document.getElementById("calib-box-2"),document.getElementById("calib-box-3")],id=document.getElementById("end-screen"),lr=document.getElementById("end-title"),Kh=document.getElementById("end-subtitle"),p_=document.getElementById("btn-retry"),Rs=document.getElementById("touch-joystick"),Lr=document.getElementById("touch-stick"),m_=document.getElementById("btn-touch-pause"),g_=document.getElementById("btn-touch-inv"),Vl=document.getElementById("btn-touch-throw"),sd=document.getElementById("btn-touch-interact"),Gl=document.getElementById("btn-touch-flashlight"),ad=document.getElementById("btn-touch-crouch"),rd=document.getElementById("btn-touch-sprint"),Ir=window.matchMedia("(pointer: coarse)");let Re=Ir.matches,la=null;const od=()=>{Re=Ir.matches,document.documentElement.classList.toggle("is-touch",Re),la&&(la.bloomPass&&(la.bloomPass.enabled=!Re),la.flashlight.castShadow=!Re,We.setPixelRatio(ks()),We.setSize(window.innerWidth,window.innerHeight))};od();Ir.addEventListener&&Ir.addEventListener("change",od);const te={joyId:null,joyOriginX:0,joyOriginY:0,joyX:0,joyY:0,lookId:null,lookLastX:0,lookLastY:0,crouch:!1,sprint:!1};function Gs(){te.joyId=null,te.joyX=0,te.joyY=0,te.lookId=null,te.crouch=!1,te.sprint=!1,Lr&&(Lr.style.transform=""),Pa()}const qn={flash:null,crouch:null,sprint:null,interact:null,thrw:null};function Pa(){if(!Gl)return;const i=!!C.flashlightOn,t=!!te.crouch,e=!!te.sprint,n=!!C.activeTarget,s=C.inventory.stones>0;qn.flash!==i&&(qn.flash=i,Gl.classList.toggle("active",i)),qn.crouch!==t&&(qn.crouch=t,ad.classList.toggle("active",t)),qn.sprint!==e&&(qn.sprint=e,rd.classList.toggle("active",e)),qn.interact!==n&&(qn.interact=n,sd.classList.toggle("ready",n)),qn.thrw!==s&&Vl&&(qn.thrw=s,Vl.classList.toggle("ready",s))}const ld="block4_settings_v1",It={sensitivity:1.2,volume:.85,invertY:!1,gamma:1,calibrated:!1,gfxPreset:Re?"medium":"high",resScale:1,shadows:!Re,dust:!0,bloom:!Re,fps60:Re},kl={low:i=>({resScale:.75,shadows:!1,dust:!1,bloom:!1,fps60:!0}),medium:i=>({resScale:1,shadows:!i,dust:!0,bloom:!i,fps60:i}),high:i=>({resScale:i?1.2:1.05,shadows:!0,dust:!0,bloom:!i,fps60:!1})};try{const i=JSON.parse(localStorage.getItem(ld)||"null");i&&typeof i=="object"&&(typeof i.sensitivity=="number"&&(It.sensitivity=Math.max(.4,Math.min(3,i.sensitivity))),typeof i.volume=="number"&&(It.volume=Math.max(0,Math.min(1,i.volume))),typeof i.invertY=="boolean"&&(It.invertY=i.invertY),typeof i.gamma=="number"&&(It.gamma=Math.max(.65,Math.min(1.65,i.gamma))),typeof i.calibrated=="boolean"&&(It.calibrated=i.calibrated),typeof i.gfxPreset=="string"&&kl[i.gfxPreset]&&(It.gfxPreset=i.gfxPreset),typeof i.resScale=="number"&&(It.resScale=Math.max(.6,Math.min(1.4,i.resScale))),typeof i.shadows=="boolean"&&(It.shadows=i.shadows),typeof i.dust=="boolean"&&(It.dust=i.dust),typeof i.bloom=="boolean"&&(It.bloom=i.bloom),typeof i.fps60=="boolean"&&(It.fps60=i.fps60))}catch{}let ko=!1;function Zr(i,t=240,e=280){if(ko||!Go){i();return}ko=!0,Go.classList.add("active"),setTimeout(()=>{i(),setTimeout(()=>{Go.classList.remove("active"),setTimeout(()=>{ko=!1},e)},30)},t)}function x_(){const i=It.gamma,t=[13,30,58],e=5;f_.forEach((n,s)=>{if(!n)return;const a=Math.max(e,Math.min(220,Math.round(e+(t[s]-e)*Math.pow(i,1.9))));n.style.color=`rgb(${a}, ${a}, ${Math.max(e,a-1)})`})}function Sc(){Bl.value=String(It.sensitivity),td.textContent=It.sensitivity.toFixed(1),pa&&(pa.value=String(It.gamma),u_.textContent=It.gamma.toFixed(2)),Ma&&(Ma.value=String(It.gamma),d_.textContent=It.gamma.toFixed(2)),Ol.value=String(It.volume),ed.textContent=`${Math.round(It.volume*100)}%`,zl.checked=It.invertY,ma&&(ma.value=String(It.resScale),nd.textContent=`${Math.round(It.resScale*100)}%`),ga&&(ga.checked=It.shadows),xa&&(xa.checked=It.dust),va&&(va.checked=It.bloom),$h&&$h.classList.toggle("hidden",Re),_a&&(_a.checked=It.fps60),Vs.forEach(i=>i.classList.toggle("active",i.dataset.preset===It.gfxPreset)),x_()}Sc();function kn(){try{localStorage.setItem(ld,JSON.stringify(It))}catch{}}const ks=()=>Math.max(.5,Math.min(2,Math.min(window.devicePixelRatio||1,Re?1.35:1.25)*It.resScale)),Hl=Re,We=new sv({canvas:Dn,antialias:Hl,powerPreference:Hl?"high-performance":"default"});We.setPixelRatio(ks());We.setSize(window.innerWidth,window.innerHeight);We.shadowMap.enabled=It.shadows;We.shadowMap.type=ca;We.toneMapping=Gr;We.toneMappingExposure=.9*It.gamma;We.outputColorSpace=qe;const Ee=new xu;Ee.background=new $t(790030);Ee.fog=new hc(790030,.105);const Wt=new gn(72,window.innerWidth/window.innerHeight,.08,45);Wt.rotation.order="YXZ";Ee.add(Wt);const cd=new ep(3290680,1184530,.24);Ee.add(cd);const Ji=new Ge;Ee.add(Ji);const ge=new ip(14275524,11.5,22,.64,.8,1.58);ge.castShadow=It.shadows;const Jh=It.gfxPreset==="high"&&!Re?1024:512;ge.shadow.mapSize.set(Jh,Jh);ge.shadow.camera.near=.15;ge.shadow.camera.far=18;ge.shadow.bias=-4e-4;ge.shadow.normalBias=.025;ge.shadow.radius=2.2;ge.target=Ji;Ee.add(ge);let xn=null,di=null,Dr=null;const bc=()=>{if(!Dr)return;const i=ks();Dr.material.uniforms.resolution.value.set(1/(window.innerWidth*i),1/(window.innerHeight*i))};Hl||(xn=new cv(We),xn.setPixelRatio(ks()),xn.addPass(new hv(Ee,Wt)),di=new Fs(new wt(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),.1,.28,.95),di.enabled=It.bloom,xn.addPass(di),xn.addPass(new fv),Dr=new Gu(dv),bc(),xn.addPass(Dr));const Zi=()=>{Re||!xn?We.render(Ee,Wt):xn.render()};la={bloomPass:di,flashlight:ge};const Ur=new gc(14274224,.45,3.8,2);Ee.add(Ur);const jh=[0,1,2].map(()=>{const i=new gc(9736582,0,12,1.85);return Ee.add(i),i}),Qh=Array.from({length:16},()=>({pos:null,color:null,intensity:0,distance:10,dSq:0})),cr=[];let tu=It.shadows;function La(){const i=ks();We.setPixelRatio(i),We.setSize(window.innerWidth,window.innerHeight),xn&&(xn.setPixelRatio(i),xn.setSize(window.innerWidth,window.innerHeight)),di&&(di.enabled=It.bloom,di.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5)))),bc();const t=It.gfxPreset==="high"&&!Re?1024:512;ge.shadow.mapSize.x!==t&&(ge.shadow.mapSize.set(t,t),ge.shadow.map&&(ge.shadow.map.dispose(),ge.shadow.map=null)),tu!==It.shadows&&(tu=It.shadows,We.shadowMap.enabled=It.shadows,ge.castShadow=It.shadows,Ee.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material.forEach(n=>{n.needsUpdate=!0}):e.material.needsUpdate=!0)})),Pi&&Pi.points&&(Pi.points.visible=It.dust)}let hd=!1,Et=null;const ae=new Vv;ae.setVolume(It.volume);let He=null,Pi=null,Fr=999;function Nr(i,t=6.5,e=1.9){if(!(!Et||!Et.sensors||!He))for(const n of Et.sensors){if(n.cooldown>0)continue;Math.hypot(n.pos.x-i.x,n.pos.z-i.z)<=t&&(n.alertTimer=3.2,n.cooldown=5.5,n.ledMat.color.setHex(12857899),ae.playSensorBeep(n.pos),He.hearNoise(n.pos,e,"sensor"))}}const Ci=new Xv(ae,(i,t)=>{if(!He)return;const e=new U(i.x,0,i.z);He.hearNoise(e,t),Nr(e,7,Math.max(1.8,t))}),C={phase:"menu",stage:1,nextStage:2,hasStarted:!1,notesRead:new Set,inventory:{batteries:0,stones:0,notes:[]},transitionTimer:0,pos:new U(3.6,1.66,3.6),yaw:-Math.PI*.5,pitch:0,targetYaw:-Math.PI*.5,targetPitch:0,eyeHeight:1.66,stamina:1,battery:1,flashlightOn:!0,fusesCarried:0,fusesInstalled:0,crouching:!1,wasCrouching:!1,crouchVel:0,crouchDipPitch:0,lastCrouchSound:0,sprinting:!1,bobTime:0,bobBlend:0,lastBobSign:1,stompShake:0,stompSign:1,heartPulse:0,prevEntityMode:"patrol",threatCharge:0,spawnGrace:2.5,scareTimer:0,scareBasePos:new U,scareFwd:new U,elapsed:0,activeTarget:null,endType:null,menuOrbit:0},Ve=new Set,As=new U,eu=new U,Br=new U(1,0,0),hn=new U,Rn=new U,ud=new U(0,1,0);function dd(i,t=!1){Ee.remove(Et.levelGroup),C.stage=i,Et=Ju(Ee,i),i===2?(Ee.background.setHex(658962),Ee.fog.color.setHex(658962),Ee.fog.density=.112):(Ee.background.setHex(790030),Ee.fog.color.setHex(790030),Ee.fog.density=.105),C.pos.set(Et.spawnPlayer.x,1.66,Et.spawnPlayer.z),C.yaw=Et.spawnPlayer.yaw,C.pitch=0,C.targetYaw=Et.spawnPlayer.yaw,C.targetPitch=0,C.eyeHeight=1.66,C.stamina=1,C.fusesCarried=0,C.fusesInstalled=0,C.crouching=!1,C.wasCrouching=!1,C.crouchVel=0,C.crouchDipPitch=0,C.sprinting=!1,C.bobTime=0,C.bobBlend=0,C.lastBobSign=1,C.stompShake=0,C.heartPulse=0,C.prevEntityMode="patrol",C.threatCharge=0,C.spawnGrace=2.5,Fr=999,C.activeTarget=null,ui.style.background="",Gs(),t||(C.elapsed=0,C.battery=1,C.flashlightOn=!0,C.notesRead.clear(),C.inventory.batteries=0,C.inventory.stones=0,C.inventory.notes=[]),He.patrolTiles=Et.patrolTiles,He.reset(Et.spawnEntity),Ci.loadLevelPhysics(Et.wallBoxes,Et.physicsSpecs),ae.initialized&&(ae.registerFlickerLamps(Et.lamps),ae.powerHumGain&&(ae.powerHumGain.gain.value=0)),ya()}function fd(){C.scareTimer=0,C.transitionTimer=0,C.endType=null,Yr.classList.add("hidden"),Ra.classList.add("hidden"),$r.classList.add("hidden"),dd(1,!1)}let Or=-1,Wl="",nu="";function v_(i){const t=i.toFixed(2);t!==Wl&&(Wl=t,ui.style.opacity=t)}function iu(i){i!==nu&&(nu=i,ui.style.background=i)}function ya(i=!1){const t=Math.max(0,Math.min(100,Math.round(C.battery*100)));if((i||t!==Or)&&(Or=t,Pr.style.width=`${t}%`,Pr.classList.toggle("low",C.battery<.22)),C.stage===1){Xh.title="Предохранители";const e=C.fusesCarried+C.fusesInstalled;Wh.forEach((n,s)=>{n.classList.remove("hidden"),n.classList.toggle("filled",s<e)})}else{Xh.title="Вентили";const e=Et.valves.filter(n=>n.turned).length;Wh.forEach((n,s)=>{n.classList.toggle("hidden",s>=2),n.classList.toggle("filled",s<e)})}}function pd(){const i=Math.max(0,Math.min(100,Math.round(C.battery*100)));i!==Or&&(Or=i,Pr.style.width=`${i}%`,Pr.classList.toggle("low",C.battery<.22))}function __(i,t){for(const e of Et.puddles){const n=i-e.x,s=t-e.z;if(n*n+s*s<e.radius*e.radius)return!0}return!1}function su(i,t=.42){for(const e of Et.colliders){const n=Math.max(e.minX,Math.min(i.x,e.maxX)),s=Math.max(e.minZ,Math.min(i.z,e.maxZ)),a=i.x-n,r=i.z-s,o=a*a+r*r;if(o<t*t){const l=Math.sqrt(o);if(l>1e-4){const c=t-l;i.x+=a/l*c,i.z+=r/l*c}else{const c=Math.abs(i.x-e.minX),d=Math.abs(e.maxX-i.x),u=Math.abs(i.z-e.minZ),h=Math.abs(e.maxZ-i.z),f=Math.min(c,d,u,h);f===c?i.x=e.minX-t:f===d?i.x=e.maxX+t:f===u?i.z=e.minZ-t:i.z=e.maxZ+t}}}}function Ia(){if(!Re)try{const i=Dn.requestPointerLock({unadjustedMovement:!0});i&&typeof i.catch=="function"&&i.catch(()=>{try{const t=Dn.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}})}catch{try{const i=Dn.requestPointerLock();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}}function Hs(i){n_.classList.toggle("hidden",i!=="main"),i_.classList.toggle("hidden",i!=="controls"),s_.classList.toggle("hidden",i!=="settings")}function md(i){It.gamma=Math.max(.65,Math.min(1.65,i)),We.toneMappingExposure=.9*It.gamma,Sc(),kn()}function Tc(){ae.init(),ae.resume(),ae.registerFlickerLamps(Et.lamps);const i=!C.hasStarted,t=()=>{i&&(C.hasStarted=!0,ya(!0)),C.phase="playing",window.__block4Playing=!0,Sa=performance.now(),ae.setPaused(!1),Ns.classList.add("hidden"),id.classList.add("hidden"),Gn.classList.remove("hidden"),Hs("main"),Ia()};i?Zr(t,220,300):t()}function Ec(){C.phase==="playing"&&(C.phase="paused",window.__block4Playing=!1,Ve.clear(),Gs(),ae.setPaused(!0),Gn.classList.add("hidden"),t_.textContent="Пауза",e_.textContent=`${Rr[C.stage].title} · ${Rr[C.stage].subtitle}`,r_.textContent="Продолжить",Qu.classList.remove("hidden"),Hs("main"),Ns.classList.remove("hidden"))}function gd(i){const t=ju[i];if(t){if(C.notesRead.add(i),C.phase="note",Ve.clear(),Gs(),ae.playPaper(),document.pointerLockElement===Dn)try{document.exitPointerLock()}catch{}Gn.classList.add("hidden"),qv.textContent=t.code,Yv.textContent=t.date,$v.textContent=t.title,qh.innerHTML="";for(const e of t.body){const n=document.createElement("p");n.textContent=e,qh.appendChild(n)}Yr.classList.remove("hidden")}}function Xl(){C.phase==="note"&&(Yr.classList.add("hidden"),C.phase="playing",Gn.classList.remove("hidden"),ae.playPaper(),Ia())}function wc(){if(C.inventory.stones<=0||!Et)return;C.inventory.stones-=1,Wt.getWorldDirection(hn);const i=Wt.position.x+hn.x*.42,t=Wt.position.z+hn.z*.42,e=fa(i,t),n=De(e.col,e.row),s={x:n?i:Wt.position.x,y:Math.max(.28,Wt.position.y-.12+hn.y*.35),z:n?t:Wt.position.z},{wallMat:a}=Mc(),r=new ut(new Hr(.068,0),a);Et.levelGroup.add(r),Ci.throwStone(r,s,hn,7.6),ae.playThrow(),Re&&Pa()}const hr={fuse:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="4" width="12" height="16"/><path d="M9 9h6M9 15h6M12 9v6"/></svg>',battery:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="12" height="14"/><path d="M10 3h4"/></svg>',stone:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 16l6-8 6 5-3 6-7-1-2-2Z"/></svg>',note:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 4h9l3 3v13H6V4Z"/><path d="M9 11h6M9 15h4"/></svg>'};function xd(){Vo.innerHTML="";const i=C.fusesCarried+C.inventory.batteries+C.inventory.stones+C.inventory.notes.length;if(Kv.textContent=String(i),i===0){const e=document.createElement("div");e.className="inv-empty",e.textContent="Пусто",Vo.appendChild(e);return}const t=(e,n,s,a,r)=>{const o=document.createElement("div");o.className="inv-row";const l=document.createElement("span");l.innerHTML=e,o.appendChild(l);const c=document.createElement("div");c.className="inv-row-info";const d=document.createElement("div");d.className="inv-row-name",d.textContent=n;const u=document.createElement("div");if(u.className="inv-row-sub",u.textContent=s,c.appendChild(d),c.appendChild(u),o.appendChild(c),a&&r){const h=document.createElement("button");h.type="button",h.className="inv-action",h.textContent=a,h.addEventListener("click",r),o.appendChild(h)}Vo.appendChild(o)};C.fusesCarried>0&&t(hr.fuse,"Предохранитель",`${C.fusesCarried} шт. · для щитка`,null,null),C.inventory.batteries>0&&t(hr.battery,"Батарейка",`${C.inventory.batteries} шт. · +55% заряда`,"Использовать",()=>{C.inventory.batteries<=0||C.battery>=.99||(C.inventory.batteries-=1,C.battery=Math.min(1,C.battery+.55),ae.playPickup("battery"),pd(),xd())}),C.inventory.stones>0&&t(hr.stone,"Камень",`${C.inventory.stones} шт. · отвлекает по звуку`,"Бросить",()=>{zr(),wc()});for(const e of C.inventory.notes){const n=ju[e];n&&t(hr.note,n.title,n.code,"Открыть",()=>{Ra.classList.add("hidden"),gd(e)})}}function vd(){if(C.phase==="playing"){if(C.phase="inventory",Ve.clear(),Gs(),document.pointerLockElement===Dn)try{document.exitPointerLock()}catch{}Gn.classList.add("hidden"),xd(),Ra.classList.remove("hidden")}}function zr(){C.phase==="inventory"&&(Ra.classList.add("hidden"),C.phase="playing",Gn.classList.remove("hidden"),Ia())}function M_(i){C.phase="transition",C.transitionTimer=0,C.nextStage=i,Ve.clear(),Gn.classList.add("hidden"),jv.textContent=Rr[i].title,Qv.textContent=Rr[i].subtitle,$r.classList.remove("hidden"),ae.playElevatorRide()}function y_(){C.phase="jumpscare",C.scareTimer=0,Ve.clear(),Gs(),Gn.classList.add("hidden"),C.scareBasePos.copy(Wt.position),Wt.getWorldDirection(C.scareFwd),C.scareFwd.y=0,C.scareFwd.lengthSq()<.001&&C.scareFwd.set(0,0,-1),C.scareFwd.normalize(),ae.playCaughtScare()}function _d(i){if(C.phase="ended",window.__block4Playing=!1,C.endType=i,Ve.clear(),Gs(),document.pointerLockElement===Dn)try{document.exitPointerLock()}catch{}if(Gn.classList.add("hidden"),Ns.classList.add("hidden"),Yr.classList.add("hidden"),Ra.classList.add("hidden"),$r.classList.add("hidden"),id.classList.remove("hidden"),i==="win"){ae.playWindExit(),lr.textContent="Снаружи",lr.className="title ok";const t=Math.floor(C.elapsed),e=Math.floor(t/60),n=String(t%60).padStart(2,"0");Kh.textContent=`Шлюз запечатан за спиной. Снаружи холодно и тихо — только из-под люка всё ещё слышен скрежет. Время: ${e}:${n} · Записок: ${C.notesRead.size}/3`}else{lr.textContent="Связь потеряна",lr.className="title danger";const t=C.stage===1?`Секция II · предохранителей: ${C.fusesInstalled}/3`:`Верхний шлюз · вентилей: ${Et.valves.filter(n=>n.turned).length}/2`,e=He&&He.lastCause==="sensor"?"Датчик тревоги привлёк аномалию «Эхо»":"Перехват аномалией «Эхо» — реагирует на свет и шум";Kh.textContent=`${e} · ${t} · Записок: ${C.notesRead.size}/3`}}function S_(){Wt.getWorldDirection(hn);let i=null,t=-1;for(const e of Et.interactables){if(e.collected)continue;const n=e.type==="debris"?e.group.position:e.hitPos,s=n.x-Wt.position.x,a=n.y-Wt.position.y,r=n.z-Wt.position.z,o=Math.hypot(s,a,r);if(o>2.65)continue;const l=(s*hn.x+a*hn.y+r*hn.z)/Math.max(o,.001);if(l<.87)continue;const c=l-o*.08;c>t&&(t=c,i=e)}return i}function b_(i){if(!i)return"";if(i.type==="fuse")return"Предохранитель для щитка";if(i.type==="battery")return"Взять батарейку";if(i.type==="debris")return i.label||"Подобрать камень";if(i.type==="note")return"Взять и прочитать журнал";if(i.type==="valve")return i.turned?"Давление сброшено":"Сбросить давление";if(i.type==="panel"){if(i.installed>=3)return"Питание подано";if(C.fusesCarried>0){const t=Math.min(3-i.installed,C.fusesCarried);return t>1?`Вставить все предохранители (${t} шт.)`:`Вставить предохранитель (${i.installed}/3)`}return`Нужны предохранители (${i.installed}/3)`}if(i.type==="elevator"){if(C.stage===1)return!Et.panelTarget||Et.panelTarget.installed<3?"Нет питания":i.open?"Подняться на верхний шлюз":"Вызвать лифт";const t=Et.valves.filter(e=>e.turned).length;return t<2?`Шлюз под давлением (${t}/2)`:"Выйти наружу"}return i.label||""}function Ac(){const i=C.activeTarget;if(i){if(i.type==="note"){i.collected=!0,i.group.visible=!1,C.inventory.notes.includes(i.noteId)||C.inventory.notes.push(i.noteId),gd(i.noteId);return}if(i.type==="debris"){i.collected=!0,i.group.visible=!1,Ci.pickupDebris(i.group),C.inventory.stones+=1,ae.playPickup("fuse"),Re&&Pa();return}if(i.type==="fuse")i.collected=!0,i.group.visible=!1,i.halo&&(i.halo.visible=!1),C.fusesCarried+=1,ae.playPickup("fuse"),He.hearNoise(C.pos,.65),ya();else if(i.type==="battery")i.collected=!0,i.group.visible=!1,i.halo&&(i.halo.visible=!1),C.inventory.batteries+=1,ae.playPickup("battery");else if(i.type==="valve")i.turned||(i.turned=!0,i.valveRed.color.setHex(5400651),i.valveRed.emissive.setHex(2175005),i.light.color.setHex(7309928),ae.playValveTurn(),He.hearNoise(i.hitPos,3.6),Nr(i.hitPos,9,2.4),ya(),Et.valves.filter(e=>e.turned).length>=2&&(Et.elevIndicatorMat.color.setHex(9345180),Et.elevatorLamp.baseColor.setHex(10266797),Et.elevatorLamp.light.color.setHex(10266797),Et.elevatorLamp.bulbMat.uniforms&&Et.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(10266797),Et.elevatorLamp.haloMat&&Et.elevatorLamp.haloMat.color.setHex(10266797),Et.elevatorLamp.coneMat&&Et.elevatorLamp.coneMat.color.setHex(10266797),Et.elevatorTarget.open=!0,setTimeout(()=>ae.playElevatorOpen(),450),He.hearNoise(Et.elevatorTarget.hitPos,4)));else if(i.type==="panel"){if(i.installed<3&&C.fusesCarried>0){const t=Math.min(3-i.installed,C.fusesCarried);for(let e=0;e<t;e++){const n=i.installed;C.fusesCarried-=1,i.installed+=1,C.fusesInstalled=i.installed,i.slotMeshes[n].emissive.setHex(7309928),i.slotMeshes[n].emissiveIntensity=1.25;const s=i.installed;setTimeout(()=>ae.playInstallFuse(s),e*190)}He.hearNoise(i.hitPos,1.85),Nr(i.hitPos,8,2.2),ya(),i.installed>=3&&(i.panelLight.color.setHex(7309928),Et.elevIndicatorMat.color.setHex(7309928),Et.elevatorLamp.baseColor.setHex(7309928),Et.elevatorLamp.light.color.setHex(7309928),Et.elevatorLamp.bulbMat.uniforms&&Et.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(7309928),Et.elevatorLamp.haloMat&&Et.elevatorLamp.haloMat.color.setHex(7309928),Et.elevatorLamp.coneMat&&Et.elevatorLamp.coneMat.color.setHex(7309928),Et.elevatorTarget.open=!0,setTimeout(()=>ae.playElevatorOpen(),t*190+120),He.hearNoise(Et.elevatorTarget.hitPos,4))}}else i.type==="elevator"&&(C.stage===1&&Et.panelTarget&&Et.panelTarget.installed>=3&&i.open?M_(2):C.stage===2&&i.open&&_d("win"))}}a_.addEventListener("click",Tc);Zv.addEventListener("click",Xl);Jv.addEventListener("click",zr);o_.addEventListener("click",()=>Hs("controls"));l_.addEventListener("click",()=>Hs("main"));c_.addEventListener("click",()=>Hs("settings"));h_.addEventListener("click",()=>Hs("main"));Qu.addEventListener("click",()=>{Zr(()=>{fd(),Tc()},220,280)});p_.addEventListener("click",()=>{Zr(()=>{fd(),Tc()},220,280)});pa&&pa.addEventListener("input",()=>md(parseFloat(pa.value)));Ma&&Ma.addEventListener("input",()=>md(parseFloat(Ma.value)));Zh&&Zh.addEventListener("click",()=>{It.calibrated=!0,kn(),Zr(()=>{oa.classList.add("hidden"),Ns.classList.remove("hidden")},220,300)});Bl.addEventListener("input",()=>{It.sensitivity=parseFloat(Bl.value),td.textContent=It.sensitivity.toFixed(1),kn()});Ol.addEventListener("input",()=>{It.volume=parseFloat(Ol.value),ed.textContent=`${Math.round(It.volume*100)}%`,ae.setVolume(It.volume),kn()});zl.addEventListener("change",()=>{It.invertY=zl.checked,kn()});Vs.forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.preset;kl[t]&&(It.gfxPreset=t,Object.assign(It,kl[t](Re)),Sc(),La(),kn())})});ma&&ma.addEventListener("input",()=>{It.resScale=parseFloat(ma.value),It.gfxPreset="custom",nd.textContent=`${Math.round(It.resScale*100)}%`,Vs.forEach(i=>i.classList.remove("active")),La(),kn()});ga&&ga.addEventListener("change",()=>{It.shadows=ga.checked,It.gfxPreset="custom",Vs.forEach(i=>i.classList.remove("active")),La(),kn()});xa&&xa.addEventListener("change",()=>{It.dust=xa.checked,It.gfxPreset="custom",Vs.forEach(i=>i.classList.remove("active")),La(),kn()});va&&va.addEventListener("change",()=>{It.bloom=va.checked,It.gfxPreset="custom",Vs.forEach(i=>i.classList.remove("active")),La(),kn()});_a&&_a.addEventListener("change",()=>{It.fps60=_a.checked,kn()});document.addEventListener("pointerlockchange",()=>{if(Re)return;!(document.pointerLockElement===Dn)&&C.phase==="playing"&&Ec()});document.addEventListener("mousemove",i=>{if(Re||C.phase!=="playing"||document.pointerLockElement!==Dn||Math.abs(i.movementX)>280||Math.abs(i.movementY)>280)return;const t=.00215*It.sensitivity,e=It.invertY?-1:1;C.targetYaw-=i.movementX*t,C.targetPitch-=i.movementY*t*e,C.targetPitch=Math.max(-1.42,Math.min(1.42,C.targetPitch))});Dn.addEventListener("mousedown",i=>{if(!(Re||C.phase!=="playing")){if(document.pointerLockElement!==Dn){Ia();return}i.button===0&&Ac()}});const Md=(i,t)=>{const n=i-te.joyOriginX,s=t-te.joyOriginY,a=Math.hypot(n,s),r=Math.min(36,a),o=a>.001?n/a:0,l=a>.001?s/a:0,c=r/36,d=c<.12?0:(c-.12)/.88;te.joyX=o*d,te.joyY=l*d,Lr.style.transform=`translate3d(${(o*r).toFixed(1)}px, ${(l*r).toFixed(1)}px, 0)`};Rs.addEventListener("pointerdown",i=>{if(C.phase!=="playing"||te.joyId!==null)return;i.preventDefault(),i.stopPropagation();const t=Rs.getBoundingClientRect();te.joyId=i.pointerId,te.joyOriginX=t.left+t.width*.5,te.joyOriginY=t.top+t.height*.5;try{Rs.setPointerCapture(i.pointerId)}catch{}Md(i.clientX,i.clientY)});Rs.addEventListener("pointermove",i=>{i.pointerId===te.joyId&&(i.preventDefault(),Md(i.clientX,i.clientY))});const yd=i=>{i.pointerId===te.joyId&&(te.joyId=null,te.joyX=0,te.joyY=0,Lr.style.transform="")};Rs.addEventListener("pointerup",yd);Rs.addEventListener("pointercancel",yd);Dn.addEventListener("pointerdown",i=>{!Re||C.phase!=="playing"||te.lookId!==null||(i.preventDefault(),te.lookId=i.pointerId,te.lookLastX=i.clientX,te.lookLastY=i.clientY)});window.addEventListener("pointermove",i=>{if(!Re||i.pointerId!==te.lookId||C.phase!=="playing")return;const t=i.clientX-te.lookLastX,e=i.clientY-te.lookLastY;if(te.lookLastX=i.clientX,te.lookLastY=i.clientY,Math.abs(t)>160||Math.abs(e)>160)return;const n=.0044*It.sensitivity,s=It.invertY?-1:1;C.targetYaw-=t*n,C.targetPitch-=e*n*s,C.targetPitch=Math.max(-1.42,Math.min(1.42,C.targetPitch))});const Sd=i=>{i.pointerId===te.lookId&&(te.lookId=null)};window.addEventListener("pointerup",Sd);window.addEventListener("pointercancel",Sd);const ns=(i,t)=>{i.addEventListener("pointerdown",e=>{C.phase==="playing"&&(e.preventDefault(),e.stopPropagation(),t(),Pa())})};ns(m_,Ec);ns(g_,vd);ns(Vl,wc);ns(sd,Ac);ns(Gl,()=>{C.battery>.01?(C.flashlightOn=!C.flashlightOn,ae.playFlashlightClick(C.flashlightOn)):ae.playFlashlightClick(!1)});ns(ad,()=>{te.crouch=!te.crouch,te.crouch&&(te.sprint=!1)});ns(rd,()=>{te.sprint=!te.sprint,te.sprint&&(te.crouch=!1)});window.addEventListener("keydown",i=>{if(i.code==="Escape"){C.phase==="note"?Xl():C.phase==="inventory"?zr():C.phase==="playing"&&Ec();return}if((i.code==="KeyI"||i.code==="Tab")&&!i.repeat){if(C.phase==="playing"){i.preventDefault(),vd();return}if(C.phase==="inventory"){i.preventDefault(),zr();return}}if(Ve.add(i.code),C.phase==="note"&&i.code==="KeyE"&&!i.repeat){Xl();return}C.phase==="playing"&&(i.code==="KeyQ"&&!i.repeat&&wc(),i.code==="KeyF"&&!i.repeat&&(C.battery>.01?(C.flashlightOn=!C.flashlightOn,ae.playFlashlightClick(C.flashlightOn)):ae.playFlashlightClick(!1)),i.code==="KeyE"&&!i.repeat&&Ac())});window.addEventListener("keyup",i=>{Ve.delete(i.code)});window.addEventListener("resize",()=>{const i=ks();Wt.aspect=window.innerWidth/window.innerHeight,Wt.updateProjectionMatrix(),We.setPixelRatio(i),We.setSize(window.innerWidth,window.innerHeight),xn&&(xn.setPixelRatio(i),xn.setSize(window.innerWidth,window.innerHeight)),di&&di.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),bc()});let Sa=performance.now();function T_(i,t=null,e=!1){for(const o of Et.lamps){const l=o.bulbMat.uniforms;if(l&&(l.uTime.value=i),e){o.isOn=!1,o.light.intensity=.02,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=0),o.haloMat&&(o.haloMat.opacity=0),o.coneMat&&(o.coneMat.opacity=0);continue}let c=1,d=!1;if(t){const g=Math.hypot(o.pos.x-t.x,o.pos.z-t.z);if(g<4.8)if(g<2.9)d=!0;else{const M=Math.sin(i*47+o.phase)*Math.sin(i*19.3+o.phase*1.7),p=(g-2.9)/1.9;d=M<.35*(1-p),c=.25+.75*p}}if(d){o.isOn=!1,o.light.intensity=.04,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=0),o.haloMat&&(o.haloMat.opacity=0),o.coneMat&&(o.coneMat.opacity=0);continue}if(!o.flicker){o.light.intensity=o.baseIntensity*c,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=c),o.haloMat&&(o.haloMat.opacity=.24*c),o.coneMat&&(o.coneMat.opacity=.09*c),o.isOn=!0;continue}const h=Math.sin(i*9.5+o.phase)*Math.sin(i*23.1+o.phase*.7)*Math.sin(i*3.2+o.phase*1.9)>-.32;o.isOn=h;const f=(.75+.25*Math.sin(i*40+o.phase))*c;o.light.intensity=h?o.baseIntensity*f:.05,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=h?f:0),o.haloMat&&(o.haloMat.opacity=h?.24*f:0),o.coneMat&&(o.coneMat.opacity=h?.09*f:0)}let n=0;cr.length=0;const s=Wt.position.x,a=Wt.position.z,r=(o,l,c,d)=>{if(n>=Qh.length)return;const u=o.x-s,h=o.z-a,f=Qh[n++];f.pos=o,f.color=l,f.intensity=c,f.distance=d,f.dSq=u*u+h*h,cr.push(f)};for(let o=0;o<Et.lamps.length;o++){const l=Et.lamps[o];l.light.intensity<=.03||r(l.pos,l.light.color,l.light.intensity,l.light.distance)}if(!e&&Et.panelTarget&&Et.panelTarget.panelLight){const o=Et.panelTarget.panelLight;r(o.pos,o.color,o.intensity,o.distance)}if(!e&&Et.valves)for(let o=0;o<Et.valves.length;o++){const l=Et.valves[o].light;r(l.pos,l.color,l.intensity,l.distance)}cr.sort((o,l)=>o.dSq-l.dSq);for(let o=0;o<jh.length;o++){const l=jh[o],c=cr[o];if(c&&c.dSq<256){const d=Math.sqrt(c.dSq),u=d>11?Math.max(0,1-(d-11)/5):1;l.position.copy(c.pos),l.color.copy(c.color),l.distance=c.distance,l.intensity=c.intensity*u}else l.intensity=0}}function au(i,t){C.flashlightOn&&C.battery>0&&(C.battery=Math.max(0,C.battery-i*.0085),C.battery===0&&(C.flashlightOn=!1,ae.playFlashlightClick(!1)),pd());let e=C.flashlightOn?11.5:0;C.flashlightOn&&C.battery<.22&&(e=Math.sin(t*38)*Math.sin(t*13.7)>-.25?7.2*(.4+C.battery*2.5):.35);let n=0;if(C.flashlightOn&&Fr<5.5){const a=Math.pow(1-Fr/5.5,1.35);Math.sin(t*53)*Math.sin(t*17.9+.8)<-.55+a*.72?e*=.08:e*=1-a*.48*Math.abs(Math.sin(t*31)),n=a*.04}ge.intensity=e,Ur.intensity=C.flashlightOn?Math.min(.52,e*.045+.08):.14,Wt.getWorldDirection(hn);const s=1-Math.exp(-15*i);Br.lerp(hn,s).normalize(),Rn.crossVectors(hn,ud).normalize(),As.copy(Wt.position).addScaledVector(Rn,.16),As.y-=.12,n>0&&(As.x+=Math.sin(t*61)*n,As.y+=Math.cos(t*47)*n*.6),ge.position.copy(As),Ur.position.copy(Wt.position),eu.copy(As).addScaledVector(Br,6),Ji.position.copy(eu)}function bd(i){if(requestAnimationFrame(bd),!hd||It.fps60&&i-Sa<15.8)return;const t=Math.min(.05,(i-Sa)*.001);Sa=i;const e=i*.001;if(T_(e,C.phase==="playing"?He.pos:null,C.phase==="jumpscare"&&C.scareTimer>.18),C.phase==="menu"&&!C.hasStarted){C.menuOrbit+=t*.12;const n=Et.spawnPlayer;Wt.position.set(n.x+Math.sin(C.menuOrbit)*.16,1.66+Math.sin(C.menuOrbit*1.9)*.025,n.z+.15+Math.cos(C.menuOrbit*.8)*.14),Wt.rotation.set(-.02+Math.sin(C.menuOrbit*1.1)*.025,n.yaw+.18+Math.sin(C.menuOrbit*.55)*.16,0),ui.style.opacity="0.50",Wl="0.50",au(t,e),It.dust&&Pi.update(t,e,Wt,Wt.position,C.flashlightOn,ge.intensity,ge.position,Br,Et.lamps),Zi();return}if(C.phase==="transition"){C.transitionTimer+=t,C.transitionTimer>=3.4&&(dd(C.nextStage,!0),$r.classList.add("hidden"),C.phase="playing",Gn.classList.remove("hidden"),Ia());return}if(C.phase==="jumpscare"){C.scareTimer+=t;const n=1.65,s=C.scareTimer,a=Math.min(1,s/n);let r=C.scareBasePos.y,o=0,l=0,c=0,d=0;if(s<.24){const p=s/.24;l=p*.26,r=C.scareBasePos.y-p*.2,o=p*.38,c=Math.sin(e*52)*.12*(1-p*.4)+p*.35,d=p*.28,Wt.fov=72-p*8}else if(s<.85){const p=Math.min(1,(s-.24)/.38),m=Math.pow(p,2.2),v=s>.62?Math.sin((s-.62)*20)*Math.exp(-(s-.62)*8)*.075:0;l=.26+m*.46,r=C.scareBasePos.y-.2-m*(C.scareBasePos.y-.26)+v,o=.38+m*.96,c=.35-m*.12,d=.28-m*.4,Wt.fov=64+m*16}else{const p=(s-.85)/(n-.85);l=.72+p*.04,r=.26,o=1.34+Math.sin(e*2.5)*.025,c=.23,d=-.12,Wt.fov=80+p*6}Rn.crossVectors(C.scareFwd,ud).normalize(),Wt.position.set(C.scareBasePos.x-C.scareFwd.x*l,r,C.scareBasePos.z-C.scareFwd.z*l);const u=C.scareBasePos.x+C.scareFwd.x*2.2+Rn.x*Math.sin(c)*1.1,h=C.scareBasePos.z+C.scareFwd.z*2.2+Rn.z*Math.sin(c)*1.1;Wt.lookAt(u,Math.max(.28,r+d),h),Wt.rotation.z+=o,Wt.updateProjectionMatrix();const f=a<.42?1:Math.max(0,1-(a-.42)/.42),g=Math.sin(e*48)*Math.sin(e*19)>-.15?1:.06;ge.position.set(Wt.position.x+Rn.x*.42,.14,Wt.position.z+Rn.z*.42),Ji.position.set(u,.25,h),ge.intensity=3.8*f*g,Ur.intensity=.16*f;const M=s>.78?Math.min(1,(s-.78)/.8):0;ui.style.background=`radial-gradient(circle at center, rgba(0, 0, 0, ${(M*.99).toFixed(2)}) ${Math.max(0,28-M*28)}%, rgba(28, 3, 3, 0.97) ${Math.max(12,78-M*66)}%)`,ui.style.opacity="1",s>=n&&(Wt.fov=72,Wt.updateProjectionMatrix(),_d("caught")),Zi();return}if(C.phase==="playing"){C.elapsed+=t;const n=1-Math.exp(-19*t);C.yaw+=(C.targetYaw-C.yaw)*n,C.pitch+=(C.targetPitch-C.pitch)*n;const s=(Ve.has("KeyW")||Ve.has("ArrowUp")?1:0)-(Ve.has("KeyS")||Ve.has("ArrowDown")?1:0),a=(Ve.has("KeyD")||Ve.has("ArrowRight")?1:0)-(Ve.has("KeyA")||Ve.has("ArrowLeft")?1:0),r=Math.max(-1,Math.min(1,s-te.joyY)),o=Math.max(-1,Math.min(1,a+te.joyX)),l=Math.min(1,Math.hypot(r,o)),c=l>.04;C.crouching=Ve.has("KeyC")||Ve.has("ControlLeft")||Ve.has("ControlRight")||te.crouch,C.crouching!==C.wasCrouching&&(C.wasCrouching=C.crouching,e-C.lastCrouchSound>.28&&(C.lastCrouchSound=e,ae.playCrouch(C.crouching)));const d=C.crouching?-.018:0;C.crouchDipPitch+=(d-C.crouchDipPitch)*(1-Math.exp(-8*t));const u=(Ve.has("ShiftLeft")||Ve.has("ShiftRight")||te.sprint)&&!C.crouching&&c;C.sprinting=u&&C.stamina>.05,C.sprinting?C.stamina=Math.max(0,C.stamina-t*.3):C.stamina=Math.min(1,C.stamina+t*(c?.11:.24));const h=(C.crouching?1.8:C.sprinting?4.55:2.98)*l;if(hn.set(-Math.sin(C.yaw),0,-Math.cos(C.yaw)),Rn.set(Math.cos(C.yaw),0,-Math.sin(C.yaw)),c){const $=Math.hypot(r,o),dt=(hn.x*r+Rn.x*o)/$,pt=(hn.z*r+Rn.z*o)/$;C.pos.x+=dt*h*t,C.pos.z+=pt*h*t,su(C.pos,.26)}const p=((C.crouching?1.04:1.66)-C.eyeHeight)*49-C.crouchVel*14;C.crouchVel+=p*t,C.eyeHeight+=C.crouchVel*t,Ci.updatePlayer(C.pos,C.crouching),Ci.step(t),Ci.resolvePlayerAgainstBodies(C.pos,.26),su(C.pos,.26);const m=c?1:0;if(C.bobBlend+=(m-C.bobBlend)*Math.min(1,t*7),c){const $=C.crouching?4.6:C.sprinting?8.8:6.4;C.bobTime+=t*$;const dt=Math.sin(C.bobTime)>=0?1:-1;if(dt!==C.lastBobSign){C.lastBobSign=dt;const pt=__(C.pos.x,C.pos.z);ae.playFootstep(pt,C.sprinting,C.crouching),(C.sprinting||pt)&&(He.hearNoise(C.pos,C.sprinting?1.25:.68),Nr(C.pos,C.sprinting?6.5:4.6,C.sprinting?1.95:1.45))}}const v=C.crouching?.012:C.sprinting?.026:.017,T=Math.sin(C.bobTime*2)*v*C.bobBlend+Math.sin(e*1.4)*.008,y=Math.cos(C.bobTime)*v*.55*C.bobBlend;if(Et.elevatorTarget.open&&Et.elevatorTarget.openProgress<1&&(Et.elevatorTarget.openProgress=Math.min(1,Et.elevatorTarget.openProgress+t*.48),Et.elevatorTarget.mesh.position.y=Et.elevatorTarget.baseY+Et.elevatorTarget.openProgress*2.55),Et.valves)for(const $ of Et.valves)$.turned&&$.turnProgress<1&&($.turnProgress=Math.min(1,$.turnProgress+t*.72),$.wheel.rotation.z=$.turnProgress*Math.PI*2.5);if(Et.sensors)for(const $ of Et.sensors)$.cooldown>0&&($.cooldown=Math.max(0,$.cooldown-t)),$.alertTimer>0&&($.alertTimer=Math.max(0,$.alertTimer-t),$.alertTimer===0&&$.ledMat.color.setHex(5208136));const A=He.update(t,C.pos,{flashlightOn:C.flashlightOn,crouching:C.crouching,fusesInstalled:C.stage===1?C.fusesInstalled:Et.valves.filter($=>$.turned).length+1},ae);if(Fr=A.dist,Ci.applyAnomalyPush(He.pos,A.mode==="chase"?1.4:.75),C.spawnGrace>0&&(C.spawnGrace=Math.max(0,C.spawnGrace-t)),C.spawnGrace<=0&&A.dist<2.2){if(C.threatCharge=Math.min(1,C.threatCharge+t*(A.dist<1.15?1.85:.95)),C.threatCharge>=1){y_(),Zi();return}}else C.threatCharge>0&&(C.threatCharge=Math.max(0,C.threatCharge-t*.75));const b=Math.max(0,Math.min(1,1-(A.dist-1.8)/11)),w=Math.max(0,Math.min(1,1-(A.dist-1.5)/7.5));if(A.stepped&&A.dist<8.5){const $=Math.pow(1-A.dist/8.5,1.9);C.stompShake=Math.min(.7,C.stompShake+$*(A.lunging?.62:.36)),C.stompSign*=-1}C.stompShake*=Math.exp(-6.5*t),A.mode==="chase"&&C.prevEntityMode!=="chase"&&A.dist<10&&(C.stompShake=Math.min(.65,C.stompShake+.45),C.heartPulse=.85),C.prevEntityMode=A.mode;const x=w>0?Math.pow(w,1.5)*(A.lunging?1.45:1):0,E=x*(Math.sin(e*3.8)*.014+Math.sin(e*9.3)*.005),P=x*(Math.sin(e*5.9+1.1)*.011+Math.cos(e*10.7)*.004),L=x*Math.sin(e*2.6)*.028,I=-C.stompShake*.042,z=C.stompShake*C.stompSign*.022,W=-C.stompShake*.016;C.heartPulse*=Math.exp(-5.5*t);const F=A.mode==="chase"?-3*w:0,B=C.heartPulse*1.4*w,G=(C.sprinting?76:C.crouching?70:72)+F+B;Math.abs(Wt.fov-G)>.04&&(Wt.fov+=(G-Wt.fov)*Math.min(1,t*6.5),Wt.updateProjectionMatrix()),Wt.position.set(C.pos.x+Rn.x*(y+E),C.eyeHeight+T+P+I,C.pos.z+Rn.z*(y+E)),Wt.rotation.set(C.pitch+C.crouchDipPitch+P*1.2+W,C.yaw+E*.9,-y*.08+L+z);const q=.54+b*.36+(1-C.stamina)*.12+C.heartPulse*.12+C.threatCharge*.25;if(C.threatCharge>.02||b>.45){const $=Math.min(.88,C.threatCharge*.78+Math.max(0,b-.45)*.35);iu(`radial-gradient(circle at center, transparent 36%, rgba(110, 18, 16, ${$.toFixed(2)}) 100%)`)}else iu("");v_(Math.min(.96,q));const j=S_();C.activeTarget=j,j?(Hh.classList.add("active"),zo.textContent=b_(j),zo.classList.remove("hidden")):(Hh.classList.remove("active"),zo.classList.add("hidden")),Re&&Pa(),au(t,e),It.dust&&Pi.update(t,e,Wt,C.pos,C.flashlightOn,ge.intensity,ge.position,Br,Et.lamps),ae.updateListener(Wt);const Q=ae.update(t,{paused:!1,ended:!1,playerPos:C.pos,entityPos:He.pos,entityDist:A.dist,entityMode:A.mode,entityMoving:He.moving,entityStepped:A.stepped,stamina:C.stamina});Q>0&&(C.heartPulse=Math.max(C.heartPulse,Q*.85))}Zi()}const ki=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0))),oi=(i,t)=>{Gh&&(Gh.style.width=`${i}%`),kh&&(kh.textContent=t)};async function E_(){oi(6,"Звуковые буферы");const i=ae.prewarm();oi(12,"Освещение и среда"),await ki();const t=new Il(We);Ee.environment=t.fromScene(new pv,.06).texture,Ee.environmentIntensity=.035,t.dispose(),ge.map=Rv(),oi(28,"Текстуры стен"),await ki(),Mc(),oi(48,"Текстуры пола и потолка"),await ki(),ku(),Hu(),oi(66,"Текстуры материалов"),await ki(),vr([70,68,63]),Xu(),qu(),Cr("olive"),Cr("red"),Wu(),Yu(),$u(),Zu(),Ku(),oi(80,"Геометрия уровня"),await ki(),Et=Ju(Ee,1),oi(90,"Физика и частицы"),await ki(),He=new kv(Ee,Et.spawnEntity,Et.patrolTiles),Pi=new Hv(Ee,Re?90:220),Pi.points&&(Pi.points.visible=It.dust),Ci.loadLevelPhysics(Et.wallBoxes,Et.physicsSpecs),C.pos.set(Et.spawnPlayer.x,1.66,Et.spawnPlayer.z),C.yaw=Et.spawnPlayer.yaw,C.targetYaw=Et.spawnPlayer.yaw,oi(96,"Компиляция шейдеров"),await ki(),We.compile(Ee,Wt),await i,Sa=performance.now(),oi(100,"Готово"),hd=!0,Oo&&(Oo.classList.add("is-fading-out"),setTimeout(()=>Oo.classList.add("hidden"),280));const e=new URLSearchParams(window.location.search).get("shot");e?(Ns.classList.add("hidden"),oa&&oa.classList.add("hidden"),Gn.classList.toggle("hidden",e==="scare"),ui.style.opacity=e==="scare"?"0.52":"0.14",cd.intensity=1.4,Ee.environmentIntensity=.8,We.toneMappingExposure=1.45,Ee.fog.density=.055,C.hasStarted=!0,C.phase="paused",window.__block4Playing=!1,e==="corridor"?(Wt.position.set(1.2*3.6,1.62,1*3.6),Wt.lookAt(3.6*3.6,1.4,1*3.6),ge.position.copy(Wt.position),Ji.position.set(3.6*3.6,1.3,1*3.6),ge.intensity=18,Zi()):e==="props"?(Wt.position.set(1*3.6+.9,1.48,2*3.6-.5),Wt.lookAt(1*3.6-.9,.58,2*3.6+1),ge.position.copy(Wt.position),Ji.position.set(1*3.6-.9,.58,2*3.6+1),ge.intensity=18,Zi()):e==="scare"&&(Wt.position.set(6*3.6,.28,5*3.6+2.1),Wt.lookAt(6*3.6+.6,.4,5*3.6),Wt.rotation.z+=1.28,ge.position.set(Wt.position.x+.45,.14,Wt.position.z),Ji.position.set(6*3.6+.6,.35,5*3.6),ge.intensity=5.5,ui.style.background="radial-gradient(circle at center, rgba(0,0,0,0.35) 18%, rgba(28,3,3,0.92) 85%)",ui.style.opacity="0.9",Zi())):!It.calibrated&&oa?oa.classList.remove("hidden"):Ns.classList.remove("hidden"),requestAnimationFrame(bd)}E_();
