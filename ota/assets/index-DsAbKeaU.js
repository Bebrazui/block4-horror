(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rh="184",ap=0,ou=1,rp=2,sr=1,op=2,Qa=3,ts=0,qn=1,Ri=2,Li=0,Us=1,Zi=2,lu=3,cu=4,lp=5,As=100,cp=101,hp=102,up=103,dp=104,fp=200,pp=201,mp=202,gp=203,nc=204,ic=205,xp=206,vp=207,_p=208,Mp=209,yp=210,Sp=211,bp=212,Tp=213,wp=214,sc=0,ac=1,rc=2,va=3,oc=4,lc=5,cc=6,hc=7,oh=0,Ep=1,Ap=2,Di=0,lh=1,ch=2,hh=3,Wo=4,uh=5,dh=6,fh=7,Dd=300,Fs=301,_a=302,rl=303,ol=304,Xo=306,Mr=1e3,xi=1001,uc=1002,Pn=1003,Cp=1004,Br=1005,Bn=1006,ll=1007,Rs=1008,ti=1009,Ud=1010,Nd=1011,yr=1012,ph=1013,Ui=1014,vi=1015,ei=1016,mh=1017,gh=1018,Sr=1020,Fd=35902,Bd=35899,zd=1021,Od=1022,_i=1023,es=1026,Ps=1027,xh=1028,vh=1029,Bs=1030,_h=1031,Mh=1033,go=33776,xo=33777,vo=33778,_o=33779,dc=35840,fc=35841,pc=35842,mc=35843,gc=36196,xc=37492,vc=37496,_c=37488,Mc=37489,wo=37490,yc=37491,Sc=37808,bc=37809,Tc=37810,wc=37811,Ec=37812,Ac=37813,Cc=37814,Rc=37815,Pc=37816,Ic=37817,Lc=37818,Dc=37819,Uc=37820,Nc=37821,Fc=36492,Bc=36494,zc=36495,Oc=36283,Vc=36284,Eo=36285,Gc=36286,Rp=3200,Ao=0,Pp=1,Yi="",Sn="srgb",Co="srgb-linear",Ro="linear",Xe="srgb",qs=7680,hu=519,Ip=512,Lp=513,Dp=514,yh=515,Up=516,Np=517,Sh=518,Fp=519,kc=35044,uu="300 es",Ii=2e3,br=2001;function Bp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Po(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zp(){const s=Po("canvas");return s.style.display="block",s}const du={};function Io(...s){const t="THREE."+s.shift();console.log(t,...s)}function Vd(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ce(...s){s=Vd(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ue(...s){s=Vd(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Hc(...s){const t=s.join(" ");t in du||(du[t]=!0,ce(...s))}function Op(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const Vp={[sc]:ac,[rc]:cc,[oc]:hc,[va]:lc,[ac]:sc,[cc]:rc,[hc]:oc,[lc]:va};class Os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cl=Math.PI/180,Lo=180/Math.PI;function ps(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[s&255]+Un[s>>8&255]+Un[s>>16&255]+Un[s>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function Re(s,t,e){return Math.max(t,Math.min(e,s))}function Gp(s,t){return(s%t+t)%t}function hl(s,t,e){return(1-e)*s+e*t}function Pi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ze(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Jh=class Jh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jh.prototype.isVector2=!0;let Ct=Jh;class Ki{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=a[r+0],f=a[r+1],g=a[r+2],M=a[r+3];if(u!==M||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*M;p<0&&(d=-d,f=-f,g=-g,M=-M,p=-p);let m=1-o;if(p<.9995){const v=Math.acos(p),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+M*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+M*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[r],d=a[r+1],f=a[r+2],g=a[r+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(a/2),d=l(n/2),f=l(i/2),g=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(a+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(a-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-i)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const jh=class jh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-a*i),u=2*(a*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=i+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ul.copy(this).projectOnVector(t),this.sub(ul)}reflect(t){return this.sub(ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jh.prototype.isVector3=!0;let D=jh;const ul=new D,fu=new Ki,Qh=class Qh{constructor(t,e,n,i,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],M=i[0],p=i[3],m=i[6],v=i[1],b=i[4],_=i[7],C=i[2],S=i[5],w=i[8];return a[0]=r*M+o*v+l*C,a[3]=r*p+o*b+l*S,a[6]=r*m+o*_+l*w,a[1]=c*M+h*v+u*C,a[4]=c*p+h*b+u*S,a[7]=c*m+h*_+u*w,a[2]=d*M+f*v+g*C,a[5]=d*p+f*b+g*S,a[8]=d*m+f*_+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return t[0]=u*M,t[1]=(i*c-h*n)*M,t[2]=(o*n-i*r)*M,t[3]=d*M,t[4]=(h*e-i*l)*M,t[5]=(i*a-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(r*e-n*a)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(dl.makeScale(t,e)),this}rotate(t){return this.premultiply(dl.makeRotation(-t)),this}translate(t,e){return this.premultiply(dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qh.prototype.isMatrix3=!0;let ye=Qh;const dl=new ye,pu=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){const s={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Xe&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Xe&&(i.r=fa(i.r),i.g=fa(i.g),i.b=fa(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yi?Ro:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return Hc("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return Hc("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Co]:{primaries:t,whitePoint:n,transfer:Ro,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:Xe,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),s}const Ie=kp();function Ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ys;class Hp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ys===void 0&&(Ys=Po("canvas")),Ys.width=t.width,Ys.height=t.height;const i=Ys.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Po("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Ji(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wp=0;class bh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(fl(i[r].image)):a.push(fl(i[r]))}else a=fl(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function fl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}let Xp=0;const pl=new D;class zn extends Os{constructor(t=zn.DEFAULT_IMAGE,e=zn.DEFAULT_MAPPING,n=xi,i=xi,a=Bn,r=Rs,o=_i,l=ti,c=zn.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ps(),this.name="",this.source=new bh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(pl).x}get height(){return this.source.getSize(pl).y}get depth(){return this.source.getSize(pl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Dd;zn.DEFAULT_ANISOTROPY=1;const tu=class tu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,_=(f+1)/2,C=(m+1)/2,S=(h+d)/4,w=(u+M)/4,x=(g+p)/4;return b>_&&b>C?b<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(b),i=S/n,a=w/n):_>C?_<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(_),n=S/i,a=x/i):C<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(C),n=w/a,i=x/a),this.set(n,i,a,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-M)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tu.prototype.isVector4=!0;let un=tu;class qp extends Os{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new un(0,0,t,e),this.scissorTest=!1,this.viewport=new un(0,0,t,e),this.textures=[];const i={width:t,height:e,depth:n.depth},a=new zn(i),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new bh(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends qp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Gd extends zn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yp extends zn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ho=class Ho{constructor(t,e,n,i,a,r,o,l,c,h,u,d,f,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,h,u,d,f,g,M,p)}set(t,e,n,i,a,r,o,l,c,h,u,d,f,g,M,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ho().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,i=1/$s.setFromMatrixColumn(t,0).length(),a=1/$s.setFromMatrixColumn(t,1).length(),r=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=r*h,f=r*u,g=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,M=c*u;e[0]=d+M*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=f*o-g,e[6]=M+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,M=c*u;e[0]=d-M*o,e[4]=-r*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*h,e[9]=M-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=o*h,M=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+M,e[1]=l*u,e[5]=M*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=o*l,M=o*c;e[0]=l*h,e[4]=M-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-M*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+M,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,Zp)}lookAt(t,e,n){const i=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),as.crossVectors(n,jn),as.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),as.crossVectors(n,jn)),as.normalize(),zr.crossVectors(jn,as),i[0]=as.x,i[4]=zr.x,i[8]=jn.x,i[1]=as.y,i[5]=zr.y,i[9]=jn.y,i[2]=as.z,i[6]=zr.z,i[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],M=n[6],p=n[10],m=n[14],v=n[3],b=n[7],_=n[11],C=n[15],S=i[0],w=i[4],x=i[8],E=i[12],R=i[1],I=i[5],L=i[9],B=i[13],G=i[2],N=i[6],U=i[10],O=i[14],Z=i[3],tt=i[7],et=i[11],Q=i[15];return a[0]=r*S+o*R+l*G+c*Z,a[4]=r*w+o*I+l*N+c*tt,a[8]=r*x+o*L+l*U+c*et,a[12]=r*E+o*B+l*O+c*Q,a[1]=h*S+u*R+d*G+f*Z,a[5]=h*w+u*I+d*N+f*tt,a[9]=h*x+u*L+d*U+f*et,a[13]=h*E+u*B+d*O+f*Q,a[2]=g*S+M*R+p*G+m*Z,a[6]=g*w+M*I+p*N+m*tt,a[10]=g*x+M*L+p*U+m*et,a[14]=g*E+M*B+p*O+m*Q,a[3]=v*S+b*R+_*G+C*Z,a[7]=v*w+b*I+_*N+C*tt,a[11]=v*x+b*L+_*U+C*et,a[15]=v*E+b*B+_*O+C*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],M=t[7],p=t[11],m=t[15],v=l*f-c*d,b=o*f-c*u,_=o*d-l*u,C=r*f-c*h,S=r*d-l*h,w=r*u-o*h;return e*(M*v-p*b+m*_)-n*(g*v-p*C+m*S)+i*(g*b-M*C+m*w)-a*(g*_-M*S+p*w)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],M=t[13],p=t[14],m=t[15],v=e*o-n*r,b=e*l-i*r,_=e*c-a*r,C=n*l-i*o,S=n*c-a*o,w=i*c-a*l,x=h*M-u*g,E=h*p-d*g,R=h*m-f*g,I=u*p-d*M,L=u*m-f*M,B=d*m-f*p,G=v*B-b*L+_*I+C*R-S*E+w*x;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/G;return t[0]=(o*B-l*L+c*I)*N,t[1]=(i*L-n*B-a*I)*N,t[2]=(M*w-p*S+m*C)*N,t[3]=(d*S-u*w-f*C)*N,t[4]=(l*R-r*B-c*E)*N,t[5]=(e*B-i*R+a*E)*N,t[6]=(p*_-g*w-m*b)*N,t[7]=(h*w-d*_+f*b)*N,t[8]=(r*L-o*R+c*x)*N,t[9]=(n*R-e*L-a*x)*N,t[10]=(g*S-M*_+m*v)*N,t[11]=(u*_-h*S-f*v)*N,t[12]=(o*E-r*I-l*x)*N,t[13]=(e*I-n*E+i*x)*N,t[14]=(M*b-g*C-p*v)*N,t[15]=(h*C-u*b+d*v)*N,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,g=a*u,M=r*h,p=r*u,m=o*u,v=l*c,b=l*h,_=l*u,C=n.x,S=n.y,w=n.z;return i[0]=(1-(M+m))*C,i[1]=(f+_)*C,i[2]=(g-b)*C,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(d+m))*S,i[6]=(p+v)*S,i[7]=0,i[8]=(g+b)*w,i[9]=(p-v)*w,i[10]=(1-(d+M))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const a=this.determinant();if(a===0)return n.set(1,1,1),e.identity(),this;let r=$s.set(i[0],i[1],i[2]).length();const o=$s.set(i[4],i[5],i[6]).length(),l=$s.set(i[8],i[9],i[10]).length();a<0&&(r=-r),fi.copy(this);const c=1/r,h=1/o,u=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,e.setFromRotationMatrix(fi),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,i,a,r,o=Ii,l=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,M;if(l)g=a/(r-a),M=r*a/(r-a);else if(o===Ii)g=-(r+a)/(r-a),M=-2*r*a/(r-a);else if(o===br)g=-r/(r-a),M=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=Ii,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,M;if(l)g=1/(r-a),M=r/(r-a);else if(o===Ii)g=-2/(r-a),M=-(r+a)/(r-a);else if(o===br)g=-1/(r-a),M=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ho.prototype.isMatrix4=!0;let Ne=Ho;const $s=new D,fi=new Ne,$p=new D(0,0,0),Zp=new D(1,1,1),as=new D,zr=new D,jn=new D,gu=new Ne,xu=new Ki;class Wn{constructor(t=0,e=0,n=0,i=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class kd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kp=0;const vu=new D,Zs=new Ki,Oi=new Ne,Or=new D,Va=new D,Jp=new D,jp=new Ki,_u=new D(1,0,0),Mu=new D(0,1,0),yu=new D(0,0,1),Su={type:"added"},Qp={type:"removed"},Ks={type:"childadded",child:null},ml={type:"childremoved",child:null};class pn extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const t=new D,e=new Wn,n=new Ki,i=new D(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ne},normalMatrix:{value:new ye}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(Mu,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return vu.copy(t).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(Mu,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Or.copy(t):Or.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Va,Or,this.up):Oi.lookAt(Or,Va,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),Zs.setFromRotationMatrix(Oi),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Su),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qp),ml.child=t,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Su),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*i,a[13]+=n-a[1]*e-a[5]*n-a[9]*i,a[14]+=i-a[2]*e-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}pn.DEFAULT_UP=new D(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vn extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const t0={type:"move"};class gl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const M of t.hand.values()){const p=e.getJointPose(M,n),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function xl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class se{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ie.workingColorSpace){if(t=Gp(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=xl(r,a,t+1/3),this.g=xl(r,a,t),this.b=xl(r,a,t-1/3)}return Ie.colorSpaceToWorking(this,i),this}setStyle(t,e=Sn){function n(a){a!==void 0&&parseFloat(a)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){const n=Hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=fa(t.r),this.g=fa(t.g),this.b=fa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Ie.workingToColorSpace(Nn.copy(this),t),Math.round(Re(Nn.r*255,0,255))*65536+Math.round(Re(Nn.g*255,0,255))*256+Math.round(Re(Nn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(Nn.copy(this),e);const n=Nn.r,i=Nn.g,a=Nn.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=Sn){Ie.workingToColorSpace(Nn.copy(this),t);const e=Nn.r,n=Nn.g,i=Nn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(Vr);const n=hl(rs.h,Vr.h,e),i=hl(rs.s,Vr.s,e),a=hl(rs.l,Vr.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new se;se.NAMES=Hd;class Th{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new se(t),this.density=e}clone(){return new Th(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wd extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const pi=new D,Vi=new D,vl=new D,Gi=new D,Js=new D,js=new D,bu=new D,_l=new D,Ml=new D,yl=new D,Sl=new un,bl=new un,Tl=new un;class oi{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pi.subVectors(t,e),i.cross(pi);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){pi.subVectors(i,e),Vi.subVectors(n,e),vl.subVectors(t,e);const r=pi.dot(pi),o=pi.dot(Vi),l=pi.dot(vl),c=Vi.dot(Vi),h=Vi.dot(vl),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(r*h-o*l)*d;return a.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Gi.x),l.addScaledVector(r,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return Sl.setScalar(0),bl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(t,e),bl.fromBufferAttribute(t,n),Tl.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Sl,a.x),r.addScaledVector(bl,a.y),r.addScaledVector(Tl,a.z),r}static isFrontFacing(t,e,n,i){return pi.subVectors(n,e),Vi.subVectors(t,e),pi.cross(Vi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),pi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return oi.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;Js.subVectors(i,n),js.subVectors(a,n),_l.subVectors(t,n);const l=Js.dot(_l),c=js.dot(_l);if(l<=0&&c<=0)return e.copy(n);Ml.subVectors(t,i);const h=Js.dot(Ml),u=js.dot(Ml);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Js,r);yl.subVectors(t,a);const f=Js.dot(yl),g=js.dot(yl);if(g>=0&&f<=g)return e.copy(a);const M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(js,o);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return bu.subVectors(a,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(bu,o);const m=1/(p+M+d);return r=M*m,o=d*m,e.copy(n).addScaledVector(Js,r).addScaledVector(js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Vs{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,mi):mi.fromBufferAttribute(a,r),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ga),kr.subVectors(this.max,Ga),Qs.subVectors(t.a,Ga),ta.subVectors(t.b,Ga),ea.subVectors(t.c,Ga),os.subVectors(ta,Qs),ls.subVectors(ea,ta),_s.subVectors(Qs,ea);let e=[0,-os.z,os.y,0,-ls.z,ls.y,0,-_s.z,_s.y,os.z,0,-os.x,ls.z,0,-ls.x,_s.z,0,-_s.x,-os.y,os.x,0,-ls.y,ls.x,0,-_s.y,_s.x,0];return!wl(e,Qs,ta,ea,kr)||(e=[1,0,0,0,1,0,0,0,1],!wl(e,Qs,ta,ea,kr))?!1:(Hr.crossVectors(os,ls),e=[Hr.x,Hr.y,Hr.z],wl(e,Qs,ta,ea,kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ki=[new D,new D,new D,new D,new D,new D,new D,new D],mi=new D,Gr=new Vs,Qs=new D,ta=new D,ea=new D,os=new D,ls=new D,_s=new D,Ga=new D,kr=new D,Hr=new D,Ms=new D;function wl(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Ms.fromArray(s,a);const o=i.x*Math.abs(Ms.x)+i.y*Math.abs(Ms.y)+i.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const xn=new D,Wr=new Ct;let e0=0;class Tn extends Os{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array),a=Ze(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kc&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class Xd extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class qd extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qe extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const n0=new Vs,ka=new D,El=new D;class Ea{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):n0.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ka.subVectors(t,this.center);const e=ka.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ka,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(El.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ka.copy(t.center).add(El)),this.expandByPoint(ka.copy(t.center).sub(El))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let i0=0;const ai=new Ne,Al=new pn,na=new D,Qn=new Vs,Ha=new Vs,Rn=new D;class yn extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bp(t)?qd:Xd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new ye().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Qe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];Qn.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(Rn.addVectors(Qn.min,Ha.min),Qn.expandByPoint(Rn),Rn.addVectors(Qn.max,Ha.max),Qn.expandByPoint(Rn)):(Qn.expandByPoint(Ha.min),Qn.expandByPoint(Ha.max))}Qn.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)Rn.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(Rn));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rn.fromBufferAttribute(o,c),l&&(na.fromBufferAttribute(t,c),Rn.add(na)),i=Math.max(i,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new D,l[x]=new D;const c=new D,h=new D,u=new D,d=new Ct,f=new Ct,g=new Ct,M=new D,p=new D;function m(x,E,R){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),d.fromBufferAttribute(a,x),f.fromBufferAttribute(a,E),g.fromBufferAttribute(a,R),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[x].add(M),o[E].add(M),o[R].add(M),l[x].add(p),l[E].add(p),l[R].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let x=0,E=v.length;x<E;++x){const R=v[x],I=R.start,L=R.count;for(let B=I,G=I+L;B<G;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const b=new D,_=new D,C=new D,S=new D;function w(x){C.fromBufferAttribute(i,x),S.copy(C);const E=o[x];b.copy(E),b.sub(C.multiplyScalar(C.dot(E))).normalize(),_.crossVectors(S,E);const I=_.dot(l[x])<0?-1:1;r.setXYZW(x,b.x,b.y,b.z,I)}for(let x=0,E=v.length;x<E;++x){const R=v[x],I=R.start,L=R.count;for(let B=I,G=I+L;B<G;B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new D,a=new D,r=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),M=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,M),r.fromBufferAttribute(e,p),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Tn(d,h,u)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new yn,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class s0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gn=new D;class Do{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array),a=Ze(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){Io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Do(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let a0=0;class gs extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Us,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==ic&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==va&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ar extends gs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ia;const Wa=new D,sa=new D,aa=new D,ra=new Ct,Xa=new Ct,Yd=new Ne,Xr=new D,qa=new D,qr=new D,Tu=new Ct,Cl=new Ct,wu=new Ct;class Mo extends pn{constructor(t=new ar){if(super(),this.isSprite=!0,this.type="Sprite",ia===void 0){ia=new yn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new s0(e,5);ia.setIndex([0,1,2,0,2,3]),ia.setAttribute("position",new Do(n,3,0,!1)),ia.setAttribute("uv",new Do(n,2,3,!1))}this.geometry=ia,this.material=t,this.center=new Ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),Yd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),aa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-aa.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const r=this.center;Yr(Xr.set(-.5,-.5,0),aa,r,sa,i,a),Yr(qa.set(.5,-.5,0),aa,r,sa,i,a),Yr(qr.set(.5,.5,0),aa,r,sa,i,a),Tu.set(0,0),Cl.set(1,0),wu.set(1,1);let o=t.ray.intersectTriangle(Xr,qa,qr,!1,Wa);if(o===null&&(Yr(qa.set(-.5,.5,0),aa,r,sa,i,a),Cl.set(0,1),o=t.ray.intersectTriangle(Xr,qr,qa,!1,Wa),o===null))return;const l=t.ray.origin.distanceTo(Wa);l<t.near||l>t.far||e.push({distance:l,point:Wa.clone(),uv:oi.getInterpolation(Wa,Xr,qa,qr,Tu,Cl,wu,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Yr(s,t,e,n,i,a){ra.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Xa.x=a*ra.x-i*ra.y,Xa.y=i*ra.x+a*ra.y):Xa.copy(ra),s.copy(t),s.x+=Xa.x,s.y+=Xa.y,s.applyMatrix4(Yd)}const Hi=new D,Rl=new D,$r=new D,cs=new D,Pl=new D,Zr=new D,Il=new D;class $d{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Rl.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),cs.copy(this.origin).sub(Rl);const a=t.distanceTo(e)*.5,r=-this.direction.dot($r),o=cs.dot(this.direction),l=-cs.dot($r),c=cs.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-o,d=r*o-l,g=a*h,u>=0)if(d>=-g)if(d<=g){const M=1/h;u*=M,d*=M,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Rl).addScaledVector($r,d),f}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);const n=Hi.dot(this.direction),i=Hi.dot(Hi)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,i,a){Pl.subVectors(e,t),Zr.subVectors(n,t),Il.crossVectors(Pl,Zr);let r=this.direction.dot(Il),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;cs.subVectors(this.origin,t);const l=o*this.direction.dot(Zr.crossVectors(cs,Zr));if(l<0)return null;const c=o*this.direction.dot(Pl.cross(cs));if(c<0||l+c>r)return null;const h=-o*cs.dot(Il);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gi extends gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Eu=new Ne,ys=new $d,Kr=new Ea,Au=new D,Jr=new D,jr=new D,Qr=new D,Ll=new D,to=new D,Cu=new D,eo=new D;class K extends pn{constructor(t=new yn,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){to.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(Ll.fromBufferAttribute(u,t),r?to.addScaledVector(Ll,h):to.addScaledVector(Ll.sub(e),h))}e.add(to)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(a),ys.copy(t.ray).recast(t.near),!(Kr.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Kr,Au)===null||ys.origin.distanceToSquared(Au)>(t.far-t.near)**2))&&(Eu.copy(a).invert(),ys.copy(t.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,M=d.length;g<M;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,C=b;_<C;_+=3){const S=o.getX(_),w=o.getX(_+1),x=o.getX(_+2);i=no(this,m,t,n,c,h,u,S,w,x),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){const v=o.getX(p),b=o.getX(p+1),_=o.getX(p+2);i=no(this,r,t,n,c,h,u,v,b,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,M=d.length;g<M;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,C=b;_<C;_+=3){const S=_,w=_+1,x=_+2;i=no(this,m,t,n,c,h,u,S,w,x),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){const v=p,b=p+1,_=p+2;i=no(this,r,t,n,c,h,u,v,b,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function r0(s,t,e,n,i,a,r,o){let l;if(t.side===qn?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===ts,o),l===null)return null;eo.copy(o),eo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(eo);return c<e.near||c>e.far?null:{distance:c,point:eo.clone(),object:s}}function no(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,Jr),s.getVertexPosition(l,jr),s.getVertexPosition(c,Qr);const h=r0(s,t,e,n,Jr,jr,Qr,Cu);if(h){const u=new D;oi.getBarycoord(Cu,Jr,jr,Qr,u),i&&(h.uv=oi.getInterpolatedAttribute(i,o,l,c,u,new Ct)),a&&(h.uv1=oi.getInterpolatedAttribute(a,o,l,c,u,new Ct)),r&&(h.normal=oi.getInterpolatedAttribute(r,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};oi.getNormal(Jr,jr,Qr,d.normal),h.face=d,h.barycoord=u}return h}class Zd extends zn{constructor(t=null,e=1,n=1,i,a,r,o,l,c=Pn,h=Pn,u,d){super(null,r,o,l,c,h,i,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ru extends Tn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const oa=new Ne,Pu=new Ne,io=[],Iu=new Vs,o0=new Ne,Ya=new K,$a=new Ea;class Kd extends K{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ru(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,o0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oa),Iu.copy(t.boundingBox).applyMatrix4(oa),this.boundingBox.union(Iu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ea),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oa),$a.copy(t.boundingSphere).applyMatrix4(oa),this.boundingSphere.union($a)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(n),t.ray.intersectsSphere($a)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,oa),Pu.multiplyMatrices(n,oa),Ya.matrixWorld=Pu,Ya.raycast(t,io);for(let r=0,o=io.length;r<o;r++){const l=io[r];l.instanceId=a,l.object=this,e.push(l)}io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ru(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zd(new Float32Array(i*this.count),i,this.count,xh,vi));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Dl=new D,l0=new D,c0=new ye;class Es{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Dl.subVectors(n,e).cross(l0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Dl),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||c0.getNormalMatrix(t),i=this.coplanarPoint(Dl).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ss=new Ea,h0=new Ct(.5,.5),so=new D;class wh{constructor(t=new Es,e=new Es,n=new Es,i=new Es,a=new Es,r=new Es){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ii,n=!1){const i=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],f=a[7],g=a[8],M=a[9],p=a[10],m=a[11],v=a[12],b=a[13],_=a[14],C=a[15];if(i[0].setComponents(c-r,f-h,m-g,C-v).normalize(),i[1].setComponents(c+r,f+h,m+g,C+v).normalize(),i[2].setComponents(c+o,f+u,m+M,C+b).normalize(),i[3].setComponents(c-o,f-u,m-M,C-b).normalize(),n)i[4].setComponents(l,d,p,_).normalize(),i[5].setComponents(c-l,f-d,m-p,C-_).normalize();else if(i[4].setComponents(c-l,f-d,m-p,C-_).normalize(),e===Ii)i[5].setComponents(c+l,f+d,m+p,C+_).normalize();else if(e===br)i[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);const e=h0.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(so.x=i.normal.x>0?t.max.x:t.min.x,so.y=i.normal.y>0?t.max.y:t.min.y,so.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Eh extends gs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Lu=new Ne,Wc=new $d,ao=new Ea,ro=new D;class Ah extends pn{constructor(t=new yn,e=new Eh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(i),ao.radius+=a,t.ray.intersectsSphere(ao)===!1)return;Lu.copy(i).invert(),Wc.copy(t.ray).applyMatrix4(Lu);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,M=f;g<M;g++){const p=c.getX(g);ro.fromBufferAttribute(u,p),Du(ro,p,l,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,M=f;g<M;g++)ro.fromBufferAttribute(u,g),Du(ro,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Du(s,t,e,n,i,a,r){const o=Wc.distanceSqToPoint(s);if(o<e){const l=new D;Wc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Jd extends zn{constructor(t=[],e=Fs,n,i,a,r,o,l,c,h){super(t,e,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xs extends zn{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ma extends zn{constructor(t,e,n=Ui,i,a,r,o=Pn,l=Pn,c,h=es,u=1){if(h!==es&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class u0 extends Ma{constructor(t,e=Ui,n=Fs,i,a,r=Pn,o=Pn,l,c=es){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class jd extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Jt extends yn{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,a,4),g("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function g(M,p,m,v,b,_,C,S,w,x,E){const R=_/w,I=C/x,L=_/2,B=C/2,G=S/2,N=w+1,U=x+1;let O=0,Z=0;const tt=new D;for(let et=0;et<U;et++){const Q=et*I-B;for(let gt=0;gt<N;gt++){const dt=gt*R-L;tt[M]=dt*v,tt[p]=Q*b,tt[m]=G,c.push(tt.x,tt.y,tt.z),tt[M]=0,tt[p]=0,tt[m]=S>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(gt/w),u.push(1-et/x),O+=1}}for(let et=0;et<x;et++)for(let Q=0;Q<w;Q++){const gt=d+Q+N*et,dt=d+Q+N*(et+1),Lt=d+(Q+1)+N*(et+1),Ot=d+(Q+1)+N*et;l.push(gt,dt,Ot),l.push(dt,Lt,Ot),Z+=6}o.addGroup(f,Z,E),f+=Z,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class oe extends yn{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],d=[],f=[];let g=0;const M=[],p=n/2;let m=0;v(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function v(){const _=new D,C=new D;let S=0;const w=(e-t)/n;for(let x=0;x<=a;x++){const E=[],R=x/a,I=R*(e-t)+t;for(let L=0;L<=i;L++){const B=L/i,G=B*l+o,N=Math.sin(G),U=Math.cos(G);C.x=I*N,C.y=-R*n+p,C.z=I*U,u.push(C.x,C.y,C.z),_.set(N,w,U).normalize(),d.push(_.x,_.y,_.z),f.push(B,1-R),E.push(g++)}M.push(E)}for(let x=0;x<i;x++)for(let E=0;E<a;E++){const R=M[E][x],I=M[E+1][x],L=M[E+1][x+1],B=M[E][x+1];(t>0||E!==0)&&(h.push(R,I,B),S+=3),(e>0||E!==a-1)&&(h.push(I,L,B),S+=3)}c.addGroup(m,S,0),m+=S}function b(_){const C=g,S=new Ct,w=new D;let x=0;const E=_===!0?t:e,R=_===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;const I=g;for(let L=0;L<=i;L++){const G=L/i*l+o,N=Math.cos(G),U=Math.sin(G);w.x=E*U,w.y=p*R,w.z=E*N,u.push(w.x,w.y,w.z),d.push(0,R,0),S.x=N*.5+.5,S.y=U*.5*R+.5,f.push(S.x,S.y),g++}for(let L=0;L<i;L++){const B=C+L,G=I+L;_===!0?h.push(G,G+1,B):h.push(G+1,G,B),x+=3}c.addGroup(m,x,_===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qo extends yn{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];o(i),c(n),h(),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(a.slice(),3)),this.setAttribute("uv",new Qe(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const b=new D,_=new D,C=new D;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],_),f(e[S+2],C),l(b,_,C,v)}function l(v,b,_,C){const S=C+1,w=[];for(let x=0;x<=S;x++){w[x]=[];const E=v.clone().lerp(_,x/S),R=b.clone().lerp(_,x/S),I=S-x;for(let L=0;L<=I;L++)L===0&&x===S?w[x][L]=E:w[x][L]=E.clone().lerp(R,L/I)}for(let x=0;x<S;x++)for(let E=0;E<2*(S-x)-1;E++){const R=Math.floor(E/2);E%2===0?(d(w[x][R+1]),d(w[x+1][R]),d(w[x][R])):(d(w[x][R+1]),d(w[x+1][R+1]),d(w[x+1][R]))}}function c(v){const b=new D;for(let _=0;_<a.length;_+=3)b.x=a[_+0],b.y=a[_+1],b.z=a[_+2],b.normalize().multiplyScalar(v),a[_+0]=b.x,a[_+1]=b.y,a[_+2]=b.z}function h(){const v=new D;for(let b=0;b<a.length;b+=3){v.x=a[b+0],v.y=a[b+1],v.z=a[b+2];const _=p(v)/2/Math.PI+.5,C=m(v)/Math.PI+.5;r.push(_,1-C)}g(),u()}function u(){for(let v=0;v<r.length;v+=6){const b=r[v+0],_=r[v+2],C=r[v+4],S=Math.max(b,_,C),w=Math.min(b,_,C);S>.9&&w<.1&&(b<.2&&(r[v+0]+=1),_<.2&&(r[v+2]+=1),C<.2&&(r[v+4]+=1))}}function d(v){a.push(v.x,v.y,v.z)}function f(v,b){const _=v*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){const v=new D,b=new D,_=new D,C=new D,S=new Ct,w=new Ct,x=new Ct;for(let E=0,R=0;E<a.length;E+=9,R+=6){v.set(a[E+0],a[E+1],a[E+2]),b.set(a[E+3],a[E+4],a[E+5]),_.set(a[E+6],a[E+7],a[E+8]),S.set(r[R+0],r[R+1]),w.set(r[R+2],r[R+3]),x.set(r[R+4],r[R+5]),C.copy(v).add(b).add(_).divideScalar(3);const I=p(C);M(S,R+0,v,I),M(w,R+2,b,I),M(x,R+4,_,I)}}function M(v,b,_,C){C<0&&v.x===1&&(r[b]=v.x-1),_.x===0&&_.z===0&&(r[b]=C/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.vertices,t.indices,t.radius,t.detail)}}class Yo extends qo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yo(t.radius,t.detail)}}class ns{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=e||(r.isVector2?new Ct:new D);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,i=[],a=[],r=[],o=new D,l=new Ne;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new D)}a[0]=new D,r[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Re(i[f-1].dot(i[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(i[f],a[f])}if(e===!0){let f=Math.acos(Re(a[0].dot(a[t]),-1,1));f/=t,i[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let g=1;g<=t;g++)a[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],a[g])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qd extends ns{constructor(t=0,e=0,n=1,i=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){const n=e,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class d0 extends Qd{constructor(t,e,n,i,a,r){super(t,e,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ch(){let s=0,t=0,e=0,n=0;function i(a,r,o,l){s=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let d=(r-a)/c-(o-a)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,i(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return s+t*a+e*r+n*o}}}const Uu=new D,Nu=new D,Ul=new Ch,Nl=new Ch,Fl=new Ch;class yo extends ns{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,a=i.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%a]:(Nu.subVectors(i[0],i[1]).add(i[0]),c=Nu);const u=i[o%a],d=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:(Uu.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=Uu),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),Ul.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,M,p),Nl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,M,p),Fl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,M,p)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Nl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ul.calc(l),Nl.calc(l),Fl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fu(s,t,e,n,i){const a=(n-t)*.5,r=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+a+r)*l+(-3*e+3*n-2*a-r)*o+a*s+e}function f0(s,t){const e=1-s;return e*e*t}function p0(s,t){return 2*(1-s)*s*t}function m0(s,t){return s*s*t}function rr(s,t,e,n){return f0(s,t)+p0(s,e)+m0(s,n)}function g0(s,t){const e=1-s;return e*e*e*t}function x0(s,t){const e=1-s;return 3*e*e*s*t}function v0(s,t){return 3*(1-s)*s*s*t}function _0(s,t){return s*s*s*t}function or(s,t,e,n,i){return g0(s,t)+x0(s,e)+v0(s,n)+_0(s,i)}class M0 extends ns{constructor(t=new Ct,e=new Ct,n=new Ct,i=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ct){const n=e,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(or(t,i.x,a.x,r.x,o.x),or(t,i.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class y0 extends ns{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(or(t,i.x,a.x,r.x,o.x),or(t,i.y,a.y,r.y,o.y),or(t,i.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class S0 extends ns{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class b0 extends ns{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class T0 extends ns{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){const n=e,i=this.v0,a=this.v1,r=this.v2;return n.set(rr(t,i.x,a.x,r.x),rr(t,i.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tf extends ns{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,a=this.v1,r=this.v2;return n.set(rr(t,i.x,a.x,r.x),rr(t,i.y,a.y,r.y),rr(t,i.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class w0 extends ns{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){const n=e,i=this.points,a=(i.length-1)*t,r=Math.floor(a),o=a-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Fu(o,l.x,c.x,h.x,u.x),Fu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Ct().fromArray(i))}return this}}var E0=Object.freeze({__proto__:null,ArcCurve:d0,CatmullRomCurve3:yo,CubicBezierCurve:M0,CubicBezierCurve3:y0,EllipseCurve:Qd,LineCurve:S0,LineCurve3:b0,QuadraticBezierCurve:T0,QuadraticBezierCurve3:tf,SplineCurve:w0});class Rh extends qo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rh(t.radius,t.detail)}}class Fn extends yn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],M=[],p=[];for(let m=0;m<h;m++){const v=m*d-r;for(let b=0;b<c;b++){const _=b*u-a;g.push(_,-v,0),M.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const b=v+c*m,_=v+c*(m+1),C=v+1+c*(m+1),S=v+1+c*m;f.push(b,_,S),f.push(_,C,S)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(M,3)),this.setAttribute("uv",new Qe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ph extends yn{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],g=[],M=[],p=[];for(let m=0;m<=n;m++){const v=[],b=m/n;let _=0;m===0&&r===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const S=C/e;u.x=-t*Math.cos(i+S*a)*Math.sin(r+b*o),u.y=t*Math.cos(r+b*o),u.z=t*Math.sin(i+S*a)*Math.sin(r+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),p.push(S+_,1-b),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const b=h[m][v+1],_=h[m][v],C=h[m+1][v],S=h[m+1][v+1];(m!==0||r>0)&&f.push(b,_,S),(m!==n-1||l<Math.PI)&&f.push(_,C,S)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(M,3)),this.setAttribute("uv",new Qe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ph(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $i extends yn{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],d=new D,f=new D,g=new D;for(let M=0;M<=n;M++){const p=r+M/n*o;for(let m=0;m<=i;m++){const v=m/i*a;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/i),u.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=i;p++){const m=(i+1)*M+p-1,v=(i+1)*(M-1)+p-1,b=(i+1)*(M-1)+p,_=(i+1)*M+p;l.push(m,v,_),l.push(v,b,_)}this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class lr extends yn{constructor(t=new tf(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new D,l=new D,c=new Ct;let h=new D;const u=[],d=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function M(){for(let b=0;b<e;b++)p(b);p(a===!1?e:0),v(),m()}function p(b){h=t.getPointAt(b/e,h);const _=r.normals[b],C=r.binormals[b];for(let S=0;S<=i;S++){const w=S/i*Math.PI*2,x=Math.sin(w),E=-Math.cos(w);l.x=E*_.x+x*C.x,l.y=E*_.y+x*C.y,l.z=E*_.z+x*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=e;b++)for(let _=1;_<=i;_++){const C=(i+1)*(b-1)+(_-1),S=(i+1)*b+(_-1),w=(i+1)*b+_,x=(i+1)*(b-1)+_;g.push(C,S,x),g.push(S,w,x)}}function v(){for(let b=0;b<=e;b++)for(let _=0;_<=i;_++)c.x=b/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new lr(new E0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ya(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Bu(i))i.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Bu(i[0])){const a=[];for(let r=0,o=i.length;r<o;r++)a[r]=i[r].clone();t[e][n]=a}else t[e][n]=i.slice();else t[e][n]=i}}return t}function kn(s){const t={};for(let e=0;e<s.length;e++){const n=ya(s[e]);for(const i in n)t[i]=n[i]}return t}function Bu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function A0(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ef(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}const Tr={clone:ya,merge:kn};var C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ya(t.uniforms),this.uniformsGroups=A0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class nf extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Be extends gs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class P0 extends gs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=oh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class I0 extends gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class L0 extends gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ih extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class D0 extends Ih{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Bl=new Ne,zu=new D,Ou=new D;class sf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wh,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(zu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),Bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bl,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===br||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const oo=new D,lo=new Ki,wi=new D;class af extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oo,lo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(oo,lo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const hs=new D,Vu=new Ct,Gu=new Ct;class Kn extends af{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Vu,Gu),e.subVectors(Gu,Vu)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class U0 extends sf{constructor(){super(new Kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Lo*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(n!==e.fov||i!==e.aspect||a!==e.far)&&(e.fov=n,e.aspect=i,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class N0 extends Ih{constructor(t,e,n=0,i=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new U0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class F0 extends sf{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0}}class Lh extends Ih{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new F0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Dh extends af{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const la=-90,ca=1;class B0 extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Kn(la,ca,t,e);i.layers=this.layers,this.add(i);const a=new Kn(la,ca,t,e);a.layers=this.layers,this.add(a);const r=new Kn(la,ca,t,e);r.layers=this.layers,this.add(r);const o=new Kn(la,ca,t,e);o.layers=this.layers,this.add(o);const l=new Kn(la,ca,t,e);l.layers=this.layers,this.add(l);const c=new Kn(la,ca,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class z0 extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class O0{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=V0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function V0(){this._document.hidden===!1&&this.reset()}const eu=class eu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=i,this}};eu.prototype.isMatrix2=!0;let ku=eu;function Hu(s,t,e,n){const i=G0(n);switch(e){case zd:return s*t;case xh:return s*t/i.components*i.byteLength;case vh:return s*t/i.components*i.byteLength;case Bs:return s*t*2/i.components*i.byteLength;case _h:return s*t*2/i.components*i.byteLength;case Od:return s*t*3/i.components*i.byteLength;case _i:return s*t*4/i.components*i.byteLength;case Mh:return s*t*4/i.components*i.byteLength;case go:case xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case vo:case _o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fc:case mc:return Math.max(s,16)*Math.max(t,8)/4;case dc:case pc:return Math.max(s,8)*Math.max(t,8)/2;case gc:case xc:case _c:case Mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case vc:case wo:case yc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Fc:case Bc:case zc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Oc:case Vc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Eo:case Gc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G0(s){switch(s){case ti:case Ud:return{byteLength:1,components:1};case yr:case Nd:case ei:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case Ui:case ph:case vi:return{byteLength:4,components:1};case Fd:case Bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rh}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rf(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function k0(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],M=u[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const M=u[f];s.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z0=`#ifdef USE_AOMAP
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
#endif`,K0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J0=`#ifdef USE_BATCHING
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
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nm=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vm=`PhysicalMaterial material;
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
#endif`,Gm=`uniform sampler2D dfgLUT;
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
}`,km=`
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qm=`#if defined( USE_POINTS_UV )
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
#endif`,tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ig=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`uniform float scale;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,rx=`#define LAMBERT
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
}`,ox=`#define MATCAP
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
}`,lx=`#define MATCAP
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
}`,cx=`#define NORMAL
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
}`,hx=`#define NORMAL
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
}`,ux=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,fx=`#define STANDARD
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
}`,px=`#define STANDARD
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
}`,mx=`#define TOON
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
}`,gx=`#define TOON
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
}`,xx=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,yx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:H0,alphahash_pars_fragment:W0,alphamap_fragment:X0,alphamap_pars_fragment:q0,alphatest_fragment:Y0,alphatest_pars_fragment:$0,aomap_fragment:Z0,aomap_pars_fragment:K0,batching_pars_vertex:J0,batching_vertex:j0,begin_vertex:Q0,beginnormal_vertex:tm,bsdfs:em,iridescence_fragment:nm,bumpmap_pars_fragment:im,clipping_planes_fragment:sm,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:rm,clipping_planes_vertex:om,color_fragment:lm,color_pars_fragment:cm,color_pars_vertex:hm,color_vertex:um,common:dm,cube_uv_reflection_fragment:fm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:xm,emissivemap_pars_fragment:vm,colorspace_fragment:_m,colorspace_pars_fragment:Mm,envmap_fragment:ym,envmap_common_pars_fragment:Sm,envmap_pars_fragment:bm,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:Nm,envmap_vertex:wm,fog_vertex:Em,fog_pars_vertex:Am,fog_fragment:Cm,fog_pars_fragment:Rm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Im,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Dm,lights_pars_begin:Um,lights_toon_fragment:Fm,lights_toon_pars_fragment:Bm,lights_phong_fragment:zm,lights_phong_pars_fragment:Om,lights_physical_fragment:Vm,lights_physical_pars_fragment:Gm,lights_fragment_begin:km,lights_fragment_maps:Hm,lights_fragment_end:Wm,lightprobes_pars_fragment:Xm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:$m,logdepthbuf_vertex:Zm,map_fragment:Km,map_pars_fragment:Jm,map_particle_fragment:jm,map_particle_pars_fragment:Qm,metalnessmap_fragment:tg,metalnessmap_pars_fragment:eg,morphinstance_vertex:ng,morphcolor_vertex:ig,morphnormal_vertex:sg,morphtarget_pars_vertex:ag,morphtarget_vertex:rg,normal_fragment_begin:og,normal_fragment_maps:lg,normal_pars_fragment:cg,normal_pars_vertex:hg,normal_vertex:ug,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:pg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:gg,opaque_fragment:xg,packing:vg,premultiplied_alpha_fragment:_g,project_vertex:Mg,dithering_fragment:yg,dithering_pars_fragment:Sg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:Tg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Eg,shadowmap_vertex:Ag,shadowmask_pars_fragment:Cg,skinbase_vertex:Rg,skinning_pars_vertex:Pg,skinning_vertex:Ig,skinnormal_vertex:Lg,specularmap_fragment:Dg,specularmap_pars_fragment:Ug,tonemapping_fragment:Ng,tonemapping_pars_fragment:Fg,transmission_fragment:Bg,transmission_pars_fragment:zg,uv_pars_fragment:Og,uv_pars_vertex:Vg,uv_vertex:Gg,worldpos_vertex:kg,background_vert:Hg,background_frag:Wg,backgroundCube_vert:Xg,backgroundCube_frag:qg,cube_vert:Yg,cube_frag:$g,depth_vert:Zg,depth_frag:Kg,distance_vert:Jg,distance_frag:jg,equirect_vert:Qg,equirect_frag:tx,linedashed_vert:ex,linedashed_frag:nx,meshbasic_vert:ix,meshbasic_frag:sx,meshlambert_vert:ax,meshlambert_frag:rx,meshmatcap_vert:ox,meshmatcap_frag:lx,meshnormal_vert:cx,meshnormal_frag:hx,meshphong_vert:ux,meshphong_frag:dx,meshphysical_vert:fx,meshphysical_frag:px,meshtoon_vert:mx,meshtoon_frag:gx,points_vert:xx,points_frag:vx,shadow_vert:_x,shadow_frag:Mx,sprite_vert:yx,sprite_frag:Sx},Ut={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Ci={basic:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:kn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:kn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:kn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:kn([Ut.points,Ut.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:kn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:kn([Ut.common,Ut.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:kn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:kn([Ut.sprite,Ut.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:kn([Ut.common,Ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:kn([Ut.lights,Ut.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Ci.physical={uniforms:kn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};const co={r:0,b:0,g:0},bx=new Ne,of=new ye;of.set(-1,0,0,0,1,0,0,0,1);function Tx(s,t,e,n,i,a){const r=new se(0);let o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){const _=v.backgroundBlurriness>0;b=t.get(b,_)}return b}function g(v){let b=!1;const _=f(v);_===null?p(r,o):_&&_.isColor&&(p(_,1),b=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(v,b){const _=f(b);_&&(_.isCubeTexture||_.mapping===Xo)?(c===void 0&&(c=new K(new Jt(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:ya(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bx.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(of),c.material.toneMapped=Ie.getTransfer(_.colorSpace)!==Xe,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new K(new Fn(2,2),new bn({name:"BackgroundMaterial",uniforms:ya(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(_.colorSpace)!==Xe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(co,ef(s)),e.buffers.color.setClear(co.r,co.g,co.b,b,a)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,b=1){r.set(v),o=b,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(r,o)},render:g,addToRenderList:M,dispose:m}}function wx(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let a=i,r=!1;function o(I,L,B,G,N){let U=!1;const O=u(I,G,B,L);a!==O&&(a=O,c(a.object)),U=f(I,G,B,N),U&&g(I,G,B,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(U||r)&&(r=!1,_(I,L,B,G),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,L,B,G){const N=G.wireframe===!0;let U=n[L.id];U===void 0&&(U={},n[L.id]=U);const O=I.isInstancedMesh===!0?I.id:0;let Z=U[O];Z===void 0&&(Z={},U[O]=Z);let tt=Z[B.id];tt===void 0&&(tt={},Z[B.id]=tt);let et=tt[N];return et===void 0&&(et=d(l()),tt[N]=et),et}function d(I){const L=[],B=[],G=[];for(let N=0;N<e;N++)L[N]=0,B[N]=0,G[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:G,object:I,attributes:{},index:null}}function f(I,L,B,G){const N=a.attributes,U=L.attributes;let O=0;const Z=B.getAttributes();for(const tt in Z)if(Z[tt].location>=0){const Q=N[tt];let gt=U[tt];if(gt===void 0&&(tt==="instanceMatrix"&&I.instanceMatrix&&(gt=I.instanceMatrix),tt==="instanceColor"&&I.instanceColor&&(gt=I.instanceColor)),Q===void 0||Q.attribute!==gt||gt&&Q.data!==gt.data)return!0;O++}return a.attributesNum!==O||a.index!==G}function g(I,L,B,G){const N={},U=L.attributes;let O=0;const Z=B.getAttributes();for(const tt in Z)if(Z[tt].location>=0){let Q=U[tt];Q===void 0&&(tt==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),tt==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor));const gt={};gt.attribute=Q,Q&&Q.data&&(gt.data=Q.data),N[tt]=gt,O++}a.attributes=N,a.attributesNum=O,a.index=G}function M(){const I=a.newAttributes;for(let L=0,B=I.length;L<B;L++)I[L]=0}function p(I){m(I,0)}function m(I,L){const B=a.newAttributes,G=a.enabledAttributes,N=a.attributeDivisors;B[I]=1,G[I]===0&&(s.enableVertexAttribArray(I),G[I]=1),N[I]!==L&&(s.vertexAttribDivisor(I,L),N[I]=L)}function v(){const I=a.newAttributes,L=a.enabledAttributes;for(let B=0,G=L.length;B<G;B++)L[B]!==I[B]&&(s.disableVertexAttribArray(B),L[B]=0)}function b(I,L,B,G,N,U,O){O===!0?s.vertexAttribIPointer(I,L,B,N,U):s.vertexAttribPointer(I,L,B,G,N,U)}function _(I,L,B,G){M();const N=G.attributes,U=B.getAttributes(),O=L.defaultAttributeValues;for(const Z in U){const tt=U[Z];if(tt.location>=0){let et=N[Z];if(et===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(et=I.instanceColor)),et!==void 0){const Q=et.normalized,gt=et.itemSize,dt=t.get(et);if(dt===void 0)continue;const Lt=dt.buffer,Ot=dt.type,$=dt.bytesPerElement,ft=Ot===s.INT||Ot===s.UNSIGNED_INT||et.gpuType===ph;if(et.isInterleavedBufferAttribute){const ht=et.data,Ht=ht.stride,kt=et.offset;if(ht.isInstancedInterleavedBuffer){for(let qt=0;qt<tt.locationSize;qt++)m(tt.location+qt,ht.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let qt=0;qt<tt.locationSize;qt++)p(tt.location+qt);s.bindBuffer(s.ARRAY_BUFFER,Lt);for(let qt=0;qt<tt.locationSize;qt++)b(tt.location+qt,gt/tt.locationSize,Ot,Q,Ht*$,(kt+gt/tt.locationSize*qt)*$,ft)}else{if(et.isInstancedBufferAttribute){for(let ht=0;ht<tt.locationSize;ht++)m(tt.location+ht,et.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ht=0;ht<tt.locationSize;ht++)p(tt.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Lt);for(let ht=0;ht<tt.locationSize;ht++)b(tt.location+ht,gt/tt.locationSize,Ot,Q,gt*$,gt/tt.locationSize*ht*$,ft)}}else if(O!==void 0){const Q=O[Z];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(tt.location,Q);break;case 3:s.vertexAttrib3fv(tt.location,Q);break;case 4:s.vertexAttrib4fv(tt.location,Q);break;default:s.vertexAttrib1fv(tt.location,Q)}}}}v()}function C(){E();for(const I in n){const L=n[I];for(const B in L){const G=L[B];for(const N in G){const U=G[N];for(const O in U)h(U[O].object),delete U[O];delete G[N]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;const L=n[I.id];for(const B in L){const G=L[B];for(const N in G){const U=G[N];for(const O in U)h(U[O].object),delete U[O];delete G[N]}}delete n[I.id]}function w(I){for(const L in n){const B=n[L];for(const G in B){const N=B[G];if(N[I.id]===void 0)continue;const U=N[I.id];for(const O in U)h(U[O].object),delete U[O];delete N[I.id]}}}function x(I){for(const L in n){const B=n[L],G=I.isInstancedMesh===!0?I.id:0,N=B[G];if(N!==void 0){for(const U in N){const O=N[U];for(const Z in O)h(O[Z].object),delete O[Z];delete N[U]}delete B[G],Object.keys(B).length===0&&delete n[L]}}}function E(){R(),r=!0,a!==i&&(a=i,c(a.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:p,disableUnusedAttributes:v}}function Ex(s,t,e){let n;function i(l){n=l}function a(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Ax(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){return!(w!==_i&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const x=w===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ti&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==vi&&!x)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:C,samples:S}}function Cx(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new Es,o=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||a&&!p)a?h(null):c();else{const v=a?0:n,b=v*4;let _=m.clippingState||null;l.value=_,_=h(g,d,b,f);for(let C=0;C!==b;++C)_[C]=e[C];m.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const M=u!==null?u.length:0;let p=null;if(M!==0){if(p=l.value,g!==!0||p===null){const m=f+M*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,_=f;b!==M;++b,_+=4)r.copy(u[b]).applyMatrix4(v,o),r.normal.toArray(p,_),p[_+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}const ds=4,Wu=[.125,.215,.35,.446,.526,.582],Cs=20,Rx=256,Za=new Dh,Xu=new se;let zl=null,Ol=0,Vl=0,Gl=!1;const Px=new D;class Xc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,a={}){const{size:r=256,position:o=Px}=a;zl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(zl,Ol,Vl),this._renderer.xr.enabled=Gl,t.scissorTest=!1,ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===_a?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:ei,format:_i,colorSpace:Co,depthBuffer:!1},i=qu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qu(t,e,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ix(a)),this._blurMaterial=Dx(a,t,e),this._ggxMaterial=Lx(a,t,e)}return i}_compileMaterial(t){const e=new K(new yn,t);this._renderer.compile(e,Za)}_sceneToCubeUV(t,e,n,i,a){const l=new Kn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Xu),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new K(new Jt,new gi({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,p=M.material;let m=!1;const v=t.background;v?v.isColor&&(p.color.copy(v),t.background=null,m=!0):(p.color.copy(Xu),m=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[b],a.y,a.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[b],a.z)):(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[b]));const C=this._cubeSize;ha(i,_*C,b>2?C:0,C,C),u.setRenderTarget(i),m&&u.render(M,l),u.render(t,l)}u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Fs||t.mapping===_a;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$u()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yu());const a=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;ha(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Za)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=n}_applyGGXFilter(t,e,n){const i=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=0+c*1.25,f=u*d,{_lodMax:g}=this,M=this._sizeLods[n],p=3*M*(n>g-ds?n-g+ds:0),m=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,ha(a,p,m,3*M,2*M),i.setRenderTarget(a),i.render(o,Za),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-n,ha(t,p,m,3*M,2*M),i.setRenderTarget(t),i.render(o,Za)}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Ue("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[i];u.material=c;const d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Cs-1),M=a/g,p=isFinite(a)?1+Math.floor(h*M):Cs;p>Cs&&ce(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Cs}`);const m=[];let v=0;for(let w=0;w<Cs;++w){const x=w/M,E=Math.exp(-x*x/2);m.push(E),w===0?v+=E:w<p&&(v+=2*E)}for(let w=0;w<m.length;w++)m[w]=m[w]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const _=this._sizeLods[i],C=3*_*(i>b-ds?i-b+ds:0),S=4*(this._cubeSize-_);ha(e,C,S,3*_,2*_),l.setRenderTarget(e),l.render(u,Za)}}function Ix(s){const t=[],e=[],n=[];let i=s;const a=s-ds+1+Wu.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);t.push(o);let l=1/o;r>s-ds?l=Wu[r-s+ds-1]:r===0&&(l=0),e.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,M=3,p=2,m=1,v=new Float32Array(M*g*f),b=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let S=0;S<f;S++){const w=S%3*2/3-1,x=S>2?0:-1,E=[w,x,0,w+2/3,x,0,w+2/3,x+1,0,w,x,0,w+2/3,x+1,0,w,x+1,0];v.set(E,M*g*S),b.set(d,p*g*S);const R=[S,S,S,S,S,S];_.set(R,m*g*S)}const C=new yn;C.setAttribute("position",new Tn(v,M)),C.setAttribute("uv",new Tn(b,p)),C.setAttribute("faceIndex",new Tn(_,m)),n.push(new K(C,null)),i>ds&&i--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function qu(s,t,e){const n=new Jn(s,t,e);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Lx(s,t,e){return new bn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Rx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$o(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Dx(s,t,e){const n=new Float32Array(Cs),i=new D(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:$o(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Yu(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$o(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function $u(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function $o(){return`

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
	`}class lf extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Jd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Jt(5,5,5),a=new bn({name:"CubemapFromEquirect",uniforms:ya(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:Li});a.uniforms.tEquirect.value=e;const r=new K(i,a),o=e.minFilter;return e.minFilter===Rs&&(e.minFilter=Bn),new B0(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}function Ux(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===rl||f===ol)if(t.has(d)){const g=t.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const M=new lf(g.height);return M.fromEquirectangularTexture(s,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const f=d.mapping,g=f===rl||f===ol,M=f===Fs||f===_a;if(g||M){let p=e.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Xc(s)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const v=d.image;return g&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new Xc(s)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===rl?d.mapping=Fs:f===ol&&(d.mapping=_a),d}function l(d){let f=0;const g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Nx(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Hc("WebGLRenderer: "+n+" extension not supported."),i}}}function Fx(s,t,e,n){const i={},a=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=a.get(d);f&&(t.remove(f),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let M=0;if(g===void 0)return;if(f!==null){const v=f.array;M=f.version;for(let b=0,_=v.length;b<_;b+=3){const C=v[b+0],S=v[b+1],w=v[b+2];d.push(C,S,S,w,w,C)}}else{const v=g.array;M=g.version;for(let b=0,_=v.length/3-1;b<_;b+=3){const C=b+0,S=b+1,w=b+2;d.push(C,S,S,w,w,C)}}const p=new(g.count>=65535?qd:Xd)(d,1);p.version=M;const m=a.get(u);m&&t.remove(m),a.set(u,p)}function h(u){const d=a.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Bx(s,t,e){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){s.drawElements(n,d,a,u*r),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,a,u*r,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,f);let M=0;for(let p=0;p<f;p++)M+=d[p];e.update(M,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zx(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:Ue("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ox(s,t,e){const n=new WeakMap,i=new un;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let E=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),g===!0&&(b=2),M===!0&&(b=3);let _=o.attributes.position.count*b,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const S=new Float32Array(_*C*4*u),w=new Gd(S,_,C,u);w.type=vi,w.needsUpdate=!0;const x=b*4;for(let R=0;R<u;R++){const I=p[R],L=m[R],B=v[R],G=_*C*4*R;for(let N=0;N<I.count;N++){const U=N*x;f===!0&&(i.fromBufferAttribute(I,N),S[G+U+0]=i.x,S[G+U+1]=i.y,S[G+U+2]=i.z,S[G+U+3]=0),g===!0&&(i.fromBufferAttribute(L,N),S[G+U+4]=i.x,S[G+U+5]=i.y,S[G+U+6]=i.z,S[G+U+7]=0),M===!0&&(i.fromBufferAttribute(B,N),S[G+U+8]=i.x,S[G+U+9]=i.y,S[G+U+10]=i.z,S[G+U+11]=B.itemSize===4?i.w:1)}}d={count:u,texture:w,size:new Ct(_,C)},n.set(o,d),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function Vx(s,t,e,n,i){let a=new WeakMap;function r(c){const h=i.render.frame,u=c.geometry,d=t.get(c,u);if(a.get(d)!==h&&(t.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const Gx={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[Wo]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function kx(s,t,e,n,i){const a=new Jn(t,e,{type:s,depthBuffer:n,stencilBuffer:i,depthTexture:n?new Ma(t,e):void 0}),r=new Jn(t,e,{type:ei,depthBuffer:!1,stencilBuffer:!1}),o=new yn;o.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Qe([0,2,0,0,2,0],2));const l=new nf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new K(o,l),h=new Dh(-1,1,1,-1,0,1);let u=null,d=null,f=!1,g,M=null,p=[],m=!1;this.setSize=function(v,b){a.setSize(v,b),r.setSize(v,b);for(let _=0;_<p.length;_++){const C=p[_];C.setSize&&C.setSize(v,b)}},this.setEffects=function(v){p=v,m=p.length>0&&p[0].isRenderPass===!0;const b=a.width,_=a.height;for(let C=0;C<p.length;C++){const S=p[C];S.setSize&&S.setSize(b,_)}},this.begin=function(v,b){if(f||v.toneMapping===Di&&p.length===0)return!1;if(M=b,b!==null){const _=b.width,C=b.height;(a.width!==_||a.height!==C)&&this.setSize(_,C)}return m===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=Di,!0},this.hasRenderPass=function(){return m},this.end=function(v,b){v.toneMapping=g,f=!0;let _=a,C=r;for(let S=0;S<p.length;S++){const w=p[S];if(w.enabled!==!1&&(w.render(v,C,_,b),w.needsSwap!==!1)){const x=_;_=C,C=x}}if(u!==v.outputColorSpace||d!==v.toneMapping){u=v.outputColorSpace,d=v.toneMapping,l.defines={},Ie.getTransfer(u)===Xe&&(l.defines.SRGB_TRANSFER="");const S=Gx[d];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(M),v.render(c,h),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),r.dispose(),o.dispose(),l.dispose()}}const cf=new zn,qc=new Ma(1,1),hf=new Gd,uf=new Yp,df=new Jd,Zu=[],Ku=[],Ju=new Float32Array(16),ju=new Float32Array(9),Qu=new Float32Array(4);function Aa(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=Zu[i];if(a===void 0&&(a=new Float32Array(i),Zu[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function wn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function En(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Zo(s,t){let e=Ku[t];e===void 0&&(e=new Int32Array(t),Ku[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Hx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Wx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;s.uniform2fv(this.addr,t),En(e,t)}}function Xx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;s.uniform3fv(this.addr,t),En(e,t)}}function qx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;s.uniform4fv(this.addr,t),En(e,t)}}function Yx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(wn(e,n))return;Qu.set(n),s.uniformMatrix2fv(this.addr,!1,Qu),En(e,n)}}function $x(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(wn(e,n))return;ju.set(n),s.uniformMatrix3fv(this.addr,!1,ju),En(e,n)}}function Zx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(wn(e,n))return;Ju.set(n),s.uniformMatrix4fv(this.addr,!1,Ju),En(e,n)}}function Kx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Jx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;s.uniform2iv(this.addr,t),En(e,t)}}function jx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;s.uniform3iv(this.addr,t),En(e,t)}}function Qx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;s.uniform4iv(this.addr,t),En(e,t)}}function tv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ev(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;s.uniform2uiv(this.addr,t),En(e,t)}}function nv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;s.uniform3uiv(this.addr,t),En(e,t)}}function iv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;s.uniform4uiv(this.addr,t),En(e,t)}}function sv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(qc.compareFunction=e.isReversedDepthBuffer()?Sh:yh,a=qc):a=cf,e.setTexture2D(t||a,i)}function av(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||uf,i)}function rv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||df,i)}function ov(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||hf,i)}function lv(s){switch(s){case 5126:return Hx;case 35664:return Wx;case 35665:return Xx;case 35666:return qx;case 35674:return Yx;case 35675:return $x;case 35676:return Zx;case 5124:case 35670:return Kx;case 35667:case 35671:return Jx;case 35668:case 35672:return jx;case 35669:case 35673:return Qx;case 5125:return tv;case 36294:return ev;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return ov}}function cv(s,t){s.uniform1fv(this.addr,t)}function hv(s,t){const e=Aa(t,this.size,2);s.uniform2fv(this.addr,e)}function uv(s,t){const e=Aa(t,this.size,3);s.uniform3fv(this.addr,e)}function dv(s,t){const e=Aa(t,this.size,4);s.uniform4fv(this.addr,e)}function fv(s,t){const e=Aa(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function pv(s,t){const e=Aa(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function mv(s,t){const e=Aa(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function gv(s,t){s.uniform1iv(this.addr,t)}function xv(s,t){s.uniform2iv(this.addr,t)}function vv(s,t){s.uniform3iv(this.addr,t)}function _v(s,t){s.uniform4iv(this.addr,t)}function Mv(s,t){s.uniform1uiv(this.addr,t)}function yv(s,t){s.uniform2uiv(this.addr,t)}function Sv(s,t){s.uniform3uiv(this.addr,t)}function bv(s,t){s.uniform4uiv(this.addr,t)}function Tv(s,t,e){const n=this.cache,i=t.length,a=Zo(e,i);wn(n,a)||(s.uniform1iv(this.addr,a),En(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=qc:r=cf;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||r,a[o])}function wv(s,t,e){const n=this.cache,i=t.length,a=Zo(e,i);wn(n,a)||(s.uniform1iv(this.addr,a),En(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||uf,a[r])}function Ev(s,t,e){const n=this.cache,i=t.length,a=Zo(e,i);wn(n,a)||(s.uniform1iv(this.addr,a),En(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||df,a[r])}function Av(s,t,e){const n=this.cache,i=t.length,a=Zo(e,i);wn(n,a)||(s.uniform1iv(this.addr,a),En(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||hf,a[r])}function Cv(s){switch(s){case 5126:return cv;case 35664:return hv;case 35665:return uv;case 35666:return dv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return vv;case 35669:case 35673:return _v;case 5125:return Mv;case 36294:return yv;case 36295:return Sv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Av}}class Rv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lv(e.type)}}class Pv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cv(e.type)}}class Iv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const kl=/(\w+)(\])?(\[|\.)?/g;function td(s,t){s.seq.push(t),s.map[t.id]=t}function Lv(s,t,e){const n=s.name,i=n.length;for(kl.lastIndex=0;;){const a=kl.exec(n),r=kl.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){td(e,c===void 0?new Rv(o,s,t):new Pv(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Iv(o),td(e,u)),e=u}}}class So{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);Lv(o,l,this)}const i=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function ed(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Dv=37297;let Uv=0;function Nv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const nd=new ye;function Fv(s){Ie._getMatrix(nd,Ie.workingColorSpace,s);const t=`mat3( ${nd.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(s)){case Ro:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function id(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Nv(s.getShaderSource(t),o)}else return a}function Bv(s,t){const e=Fv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const zv={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[Wo]:"ACESFilmic",[dh]:"AgX",[fh]:"Neutral",[uh]:"Custom"};function Ov(s,t){const e=zv[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ho=new D;function Vv(){Ie.getLuminanceCoefficients(ho);const s=ho.x.toFixed(4),t=ho.y.toFixed(4),e=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function kv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function tr(s){return s!==""}function sd(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ad(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(s){return s.replace(Wv,qv)}const Xv=new Map;function qv(s,t){let e=Ee[t];if(e===void 0){const n=Xv.get(t);if(n!==void 0)e=Ee[n],ce('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yc(e)}const Yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(s){return s.replace(Yv,$v)}function $v(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function od(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Zv={[sr]:"SHADOWMAP_TYPE_PCF",[Qa]:"SHADOWMAP_TYPE_VSM"};function Kv(s){return Zv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Jv={[Fs]:"ENVMAP_TYPE_CUBE",[_a]:"ENVMAP_TYPE_CUBE",[Xo]:"ENVMAP_TYPE_CUBE_UV"};function jv(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Jv[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const Qv={[_a]:"ENVMAP_MODE_REFRACTION"};function t1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Qv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const e1={[oh]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Ap]:"ENVMAP_BLENDING_ADD"};function n1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":e1[s.combine]||"ENVMAP_BLENDING_NONE"}function i1(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function s1(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Kv(e),c=jv(e),h=t1(e),u=n1(e),d=i1(e),f=Gv(e),g=kv(a),M=i.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),m.length>0&&(m+=`
`)):(p=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),m=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Ee.tonemapping_pars_fragment:"",e.toneMapping!==Di?Ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,Bv("linearToOutputTexel",e.outputColorSpace),Vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),r=Yc(r),r=sd(r,e),r=ad(r,e),o=Yc(o),o=sd(o,e),o=ad(o,e),r=rd(r),o=rd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=v+p+r,_=v+m+o,C=ed(i,i.VERTEX_SHADER,b),S=ed(i,i.FRAGMENT_SHADER,_);i.attachShader(M,C),i.attachShader(M,S),e.index0AttributeName!==void 0?i.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function w(I){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(M)||"",B=i.getShaderInfoLog(C)||"",G=i.getShaderInfoLog(S)||"",N=L.trim(),U=B.trim(),O=G.trim();let Z=!0,tt=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,M,C,S);else{const et=id(i,C,"vertex"),Q=id(i,S,"fragment");Ue("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+et+`
`+Q)}else N!==""?ce("WebGLProgram: Program Info Log:",N):(U===""||O==="")&&(tt=!1);tt&&(I.diagnostics={runnable:Z,programLog:N,vertexShader:{log:U,prefix:p},fragmentShader:{log:O,prefix:m}})}i.deleteShader(C),i.deleteShader(S),x=new So(i,M),E=Hv(i,M)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(M,Dv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uv++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=C,this.fragmentShader=S,this}let a1=0;class r1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new o1(t),e.set(t,n)),n}}class o1{constructor(t){this.id=a1++,this.code=t,this.usedTimes=0}}function l1(s){return s===Bs||s===wo||s===Eo}function c1(s,t,e,n,i,a){const r=new kd,o=new r1,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer;let d=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function M(x,E,R,I,L,B){const G=I.fog,N=L.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=t.get(x.envMap||U,O),tt=Z&&Z.mapping===Xo?Z.image.height:null,et=f[x.type];x.precision!==null&&(d=n.getMaxPrecision(x.precision),d!==x.precision&&ce("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,gt=Q!==void 0?Q.length:0;let dt=0;N.morphAttributes.position!==void 0&&(dt=1),N.morphAttributes.normal!==void 0&&(dt=2),N.morphAttributes.color!==void 0&&(dt=3);let Lt,Ot,$,ft;if(et){const ge=Ci[et];Lt=ge.vertexShader,Ot=ge.fragmentShader}else Lt=x.vertexShader,Ot=x.fragmentShader,o.update(x),$=o.getVertexShaderID(x),ft=o.getFragmentShaderID(x);const ht=s.getRenderTarget(),Ht=s.state.buffers.depth.getReversed(),kt=L.isInstancedMesh===!0,qt=L.isBatchedMesh===!0,Ae=!!x.map,ie=!!x.matcap,be=!!Z,ne=!!x.aoMap,re=!!x.lightMap,Ye=!!x.bumpMap,Ge=!!x.normalMap,on=!!x.displacementMap,F=!!x.emissiveMap,tn=!!x.metalnessMap,de=!!x.roughnessMap,De=x.anisotropy>0,Pt=x.clearcoat>0,sn=x.dispersion>0,P=x.iridescence>0,T=x.sheen>0,k=x.transmission>0,ot=De&&!!x.anisotropyMap,mt=Pt&&!!x.clearcoatMap,bt=Pt&&!!x.clearcoatNormalMap,Et=Pt&&!!x.clearcoatRoughnessMap,it=P&&!!x.iridescenceMap,ct=P&&!!x.iridescenceThicknessMap,Nt=T&&!!x.sheenColorMap,Dt=T&&!!x.sheenRoughnessMap,vt=!!x.specularMap,yt=!!x.specularColorMap,he=!!x.specularIntensityMap,me=k&&!!x.transmissionMap,Le=k&&!!x.thicknessMap,z=!!x.gradientMap,St=!!x.alphaMap,at=x.alphaTest>0,rt=!!x.alphaHash,wt=!!x.extensions;let pt=Di;x.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(pt=s.toneMapping);const jt={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:Lt,fragmentShader:Ot,defines:x.defines,customVertexShaderID:$,customFragmentShaderID:ft,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:qt,batchingColor:qt&&L._colorsTexture!==null,instancing:kt,instancingColor:kt&&L.instanceColor!==null,instancingMorph:kt&&L.morphTexture!==null,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ae,matcap:ie,envMap:be,envMapMode:be&&Z.mapping,envMapCubeUVHeight:tt,aoMap:ne,lightMap:re,bumpMap:Ye,normalMap:Ge,displacementMap:on,emissiveMap:F,normalMapObjectSpace:Ge&&x.normalMapType===Pp,normalMapTangentSpace:Ge&&x.normalMapType===Ao,packedNormalMap:Ge&&x.normalMapType===Ao&&l1(x.normalMap.format),metalnessMap:tn,roughnessMap:de,anisotropy:De,anisotropyMap:ot,clearcoat:Pt,clearcoatMap:mt,clearcoatNormalMap:bt,clearcoatRoughnessMap:Et,dispersion:sn,iridescence:P,iridescenceMap:it,iridescenceThicknessMap:ct,sheen:T,sheenColorMap:Nt,sheenRoughnessMap:Dt,specularMap:vt,specularColorMap:yt,specularIntensityMap:he,transmission:k,transmissionMap:me,thicknessMap:Le,gradientMap:z,opaque:x.transparent===!1&&x.blending===Us&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:at,alphaHash:rt,combine:x.combine,mapUv:Ae&&g(x.map.channel),aoMapUv:ne&&g(x.aoMap.channel),lightMapUv:re&&g(x.lightMap.channel),bumpMapUv:Ye&&g(x.bumpMap.channel),normalMapUv:Ge&&g(x.normalMap.channel),displacementMapUv:on&&g(x.displacementMap.channel),emissiveMapUv:F&&g(x.emissiveMap.channel),metalnessMapUv:tn&&g(x.metalnessMap.channel),roughnessMapUv:de&&g(x.roughnessMap.channel),anisotropyMapUv:ot&&g(x.anisotropyMap.channel),clearcoatMapUv:mt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:bt&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&g(x.sheenRoughnessMap.channel),specularMapUv:vt&&g(x.specularMap.channel),specularColorMapUv:yt&&g(x.specularColorMap.channel),specularIntensityMapUv:he&&g(x.specularIntensityMap.channel),transmissionMapUv:me&&g(x.transmissionMap.channel),thicknessMapUv:Le&&g(x.thicknessMap.channel),alphaMapUv:St&&g(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ge||De),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Ae||St),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&Ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ht,skinning:L.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:dt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:pt,decodeVideoTexture:Ae&&x.map.isVideoTexture===!0&&Ie.getTransfer(x.map.colorSpace)===Xe,decodeVideoTextureEmissive:F&&x.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(x.emissiveMap.colorSpace)===Xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ri,flipSided:x.side===qn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:wt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&x.extensions.multiDraw===!0||qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function p(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)E.push(R),E.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(E,x),v(E,x),E.push(s.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function v(x,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),x.push(r.mask)}function b(x){const E=f[x.type];let R;if(E){const I=Ci[E];R=Tr.clone(I.uniforms)}else R=x.uniforms;return R}function _(x,E){let R=h.get(E);return R!==void 0?++R.usedTimes:(R=new s1(s,E,x,i),c.push(R),h.set(E,R)),R}function C(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function w(){o.dispose()}return{getParameters:M,getProgramCacheKey:p,getUniforms:b,acquireProgram:_,releaseProgram:C,releaseShaderCache:S,programs:c,dispose:w}}function h1(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function u1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ld(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function cd(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,M,p,m){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:r(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:m},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=r(d),v.groupOrder=M,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function l(d,f,g,M,p,m){const v=o(d,f,g,M,p,m);g.transmission>0?n.push(v):g.transparent===!0?i.push(v):e.push(v)}function c(d,f,g,M,p,m){const v=o(d,f,g,M,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||u1),n.length>1&&n.sort(f||ld),i.length>1&&i.sort(f||ld)}function u(){for(let d=t,f=s.length;d<f;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:l,unshift:c,finish:u,sort:h}}function d1(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new cd,s.set(n,[r])):i>=a.length?(r=new cd,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function f1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new se};break;case"SpotLight":e={position:new D,direction:new D,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function p1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let m1=0;function g1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function x1(s){const t=new f1,e=p1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,a=new Ne,r=new Ne;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,M=0,p=0,m=0,v=0,b=0,_=0,C=0,S=0,w=0;c.sort(g1);for(let E=0,R=c.length;E<R;E++){const I=c[E],L=I.color,B=I.intensity,G=I.distance;let N=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Bs?N=I.shadow.map.texture:N=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=L.r*B,u+=L.g*B,d+=L.b*B;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],B);w++}else if(I.isDirectionalLight){const U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const O=I.shadow,Z=e.get(I);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize=O.mapSize,n.directionalShadow[f]=Z,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=U,f++}else if(I.isSpotLight){const U=t.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(L).multiplyScalar(B),U.distance=G,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[M]=U;const O=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,O.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[M]=O.matrix,I.castShadow){const Z=e.get(I);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize=O.mapSize,n.spotShadow[M]=Z,n.spotShadowMap[M]=N,_++}M++}else if(I.isRectAreaLight){const U=t.get(I);U.color.copy(L).multiplyScalar(B),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=U,p++}else if(I.isPointLight){const U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){const O=I.shadow,Z=e.get(I);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize=O.mapSize,Z.shadowCameraNear=O.camera.near,Z.shadowCameraFar=O.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=U,g++}else if(I.isHemisphereLight){const U=t.get(I);U.skyColor.copy(I.color).multiplyScalar(B),U.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[m]=U,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const x=n.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==M||x.rectAreaLength!==p||x.hemiLength!==m||x.numDirectionalShadows!==v||x.numPointShadows!==b||x.numSpotShadows!==_||x.numSpotMaps!==C||x.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=M,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+C-S,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,x.directionalLength=f,x.pointLength=g,x.spotLength=M,x.rectAreaLength=p,x.hemiLength=m,x.numDirectionalShadows=v,x.numPointShadows=b,x.numSpotShadows=_,x.numSpotMaps=C,x.numLightProbes=w,n.version=m1++)}function l(c,h){let u=0,d=0,f=0,g=0,M=0;const p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const b=c[m];if(b.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(b.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(b.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),r.identity(),a.copy(b.matrixWorld),a.premultiply(p),r.extractRotation(a),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(b.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){const _=n.hemi[M];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(p),M++}}}return{setup:o,setupView:l,state:n}}function hd(s){const t=new x1(s),e=[],n=[],i=[];function a(d){u.camera=d,e.length=0,n.length=0,i.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function l(d){i.push(d)}function c(){t.setup(e)}function h(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function v1(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new hd(s),t.set(i,[o])):a>=r.length?(o=new hd(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const _1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
}`,y1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],S1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],ud=new Ne,Ka=new D,Hl=new D;function b1(s,t,e){let n=new wh;const i=new Ct,a=new Ct,r=new un,o=new I0,l=new L0,c={},h=e.maxTextureSize,u={[ts]:qn,[qn]:ts,[Ri]:Ri},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:_1,fragmentShader:M1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new yn;g.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new K(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let m=this.type;this.render=function(S,w,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===op&&(ce("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=sr);const E=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Li),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const B=m!==this.type;B&&w.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(N=>N.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,N=S.length;G<N;G++){const U=S[G],O=U.shadow;if(O===void 0){ce("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const Z=O.getFrameExtents();i.multiply(Z),a.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/Z.x),i.x=a.x*Z.x,O.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/Z.y),i.y=a.y*Z.y,O.mapSize.y=a.y));const tt=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=tt,O.map===null||B===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Qa){if(U.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Jn(i.x,i.y,{format:Bs,type:ei,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new Ma(i.x,i.y,vi),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=es,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pn,O.map.depthTexture.magFilter=Pn}else U.isPointLight?(O.map=new lf(i.x),O.map.depthTexture=new u0(i.x,Ui)):(O.map=new Jn(i.x,i.y),O.map.depthTexture=new Ma(i.x,i.y,Ui)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=es,this.type===sr?(O.map.depthTexture.compareFunction=tt?Sh:yh,O.map.depthTexture.minFilter=Bn,O.map.depthTexture.magFilter=Bn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pn,O.map.depthTexture.magFilter=Pn);O.camera.updateProjectionMatrix()}const et=O.map.isWebGLCubeRenderTarget?6:1;for(let Q=0;Q<et;Q++){if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,Q),s.clear();else{Q===0&&(s.setRenderTarget(O.map),s.clear());const gt=O.getViewport(Q);r.set(a.x*gt.x,a.y*gt.y,a.x*gt.z,a.y*gt.w),L.viewport(r)}if(U.isPointLight){const gt=O.camera,dt=O.matrix,Lt=U.distance||gt.far;Lt!==gt.far&&(gt.far=Lt,gt.updateProjectionMatrix()),Ka.setFromMatrixPosition(U.matrixWorld),gt.position.copy(Ka),Hl.copy(gt.position),Hl.add(y1[Q]),gt.up.copy(S1[Q]),gt.lookAt(Hl),gt.updateMatrixWorld(),dt.makeTranslation(-Ka.x,-Ka.y,-Ka.z),ud.multiplyMatrices(gt.projectionMatrix,gt.matrixWorldInverse),O._frustum.setFromProjectionMatrix(ud,gt.coordinateSystem,gt.reversedDepth)}else O.updateMatrices(U);n=O.getFrustum(),_(w,x,O.camera,U,this.type)}O.isPointLightShadow!==!0&&this.type===Qa&&v(O,x),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(E,R,I)};function v(S,w){const x=t.update(M);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Jn(i.x,i.y,{format:Bs,type:ei})),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(w,null,x,d,M,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(w,null,x,f,M,null)}function b(S,w,x,E){let R=null;const I=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)R=I;else if(R=x.isPointLight===!0?l:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const L=R.uuid,B=w.uuid;let G=c[L];G===void 0&&(G={},c[L]=G);let N=G[B];N===void 0&&(N=R.clone(),G[B]=N,w.addEventListener("dispose",C)),R=N}if(R.visible=w.visible,R.wireframe=w.wireframe,E===Qa?R.side=w.shadowSide!==null?w.shadowSide:w.side:R.side=w.shadowSide!==null?w.shadowSide:u[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const L=s.properties.get(R);L.light=x}return R}function _(S,w,x,E,R){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Qa)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);const B=t.update(S),G=S.material;if(Array.isArray(G)){const N=B.groups;for(let U=0,O=N.length;U<O;U++){const Z=N[U],tt=G[Z.materialIndex];if(tt&&tt.visible){const et=b(S,tt,E,R);S.onBeforeShadow(s,S,w,x,B,et,Z),s.renderBufferDirect(x,null,B,et,S,Z),S.onAfterShadow(s,S,w,x,B,et,Z)}}}else if(G.visible){const N=b(S,G,E,R);S.onBeforeShadow(s,S,w,x,B,N,null),s.renderBufferDirect(x,null,B,N,S,null),S.onAfterShadow(s,S,w,x,B,N,null)}}const L=S.children;for(let B=0,G=L.length;B<G;B++)_(L[B],w,x,E,R)}function C(S){S.target.removeEventListener("dispose",C);for(const x in c){const E=c[x],R=S.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function T1(s,t){function e(){let z=!1;const St=new un;let at=null;const rt=new un(0,0,0,0);return{setMask:function(wt){at!==wt&&!z&&(s.colorMask(wt,wt,wt,wt),at=wt)},setLocked:function(wt){z=wt},setClear:function(wt,pt,jt,ge,ln){ln===!0&&(wt*=ge,pt*=ge,jt*=ge),St.set(wt,pt,jt,ge),rt.equals(St)===!1&&(s.clearColor(wt,pt,jt,ge),rt.copy(St))},reset:function(){z=!1,at=null,rt.set(-1,0,0,0)}}}function n(){let z=!1,St=!1,at=null,rt=null,wt=null;return{setReversed:function(pt){if(St!==pt){const jt=t.get("EXT_clip_control");pt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),St=pt;const ge=wt;wt=null,this.setClear(ge)}},getReversed:function(){return St},setTest:function(pt){pt?ht(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(pt){at!==pt&&!z&&(s.depthMask(pt),at=pt)},setFunc:function(pt){if(St&&(pt=Vp[pt]),rt!==pt){switch(pt){case sc:s.depthFunc(s.NEVER);break;case ac:s.depthFunc(s.ALWAYS);break;case rc:s.depthFunc(s.LESS);break;case va:s.depthFunc(s.LEQUAL);break;case oc:s.depthFunc(s.EQUAL);break;case lc:s.depthFunc(s.GEQUAL);break;case cc:s.depthFunc(s.GREATER);break;case hc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=pt}},setLocked:function(pt){z=pt},setClear:function(pt){wt!==pt&&(wt=pt,St&&(pt=1-pt),s.clearDepth(pt))},reset:function(){z=!1,at=null,rt=null,wt=null,St=!1}}}function i(){let z=!1,St=null,at=null,rt=null,wt=null,pt=null,jt=null,ge=null,ln=null;return{setTest:function(ke){z||(ke?ht(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(ke){St!==ke&&!z&&(s.stencilMask(ke),St=ke)},setFunc:function(ke,hi,ni){(at!==ke||rt!==hi||wt!==ni)&&(s.stencilFunc(ke,hi,ni),at=ke,rt=hi,wt=ni)},setOp:function(ke,hi,ni){(pt!==ke||jt!==hi||ge!==ni)&&(s.stencilOp(ke,hi,ni),pt=ke,jt=hi,ge=ni)},setLocked:function(ke){z=ke},setClear:function(ke){ln!==ke&&(s.clearStencil(ke),ln=ke)},reset:function(){z=!1,St=null,at=null,rt=null,wt=null,pt=null,jt=null,ge=null,ln=null}}}const a=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,b=null,_=null,C=null,S=null,w=null,x=new se(0,0,0),E=0,R=!1,I=null,L=null,B=null,G=null,N=null;const U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Z=0;const tt=s.getParameter(s.VERSION);tt.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(tt)[1]),O=Z>=1):tt.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),O=Z>=2);let et=null,Q={};const gt=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),Lt=new un().fromArray(gt),Ot=new un().fromArray(dt);function $(z,St,at,rt){const wt=new Uint8Array(4),pt=s.createTexture();s.bindTexture(z,pt),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let jt=0;jt<at;jt++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(St,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(St+jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return pt}const ft={};ft[s.TEXTURE_2D]=$(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=$(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[s.TEXTURE_2D_ARRAY]=$(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=$(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ht(s.DEPTH_TEST),r.setFunc(va),Ye(!1),Ge(ou),ht(s.CULL_FACE),ne(Li);function ht(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function Ht(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function kt(z,St){return d[z]!==St?(s.bindFramebuffer(z,St),d[z]=St,z===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=St),z===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=St),!0):!1}function qt(z,St){let at=g,rt=!1;if(z){at=f.get(St),at===void 0&&(at=[],f.set(St,at));const wt=z.textures;if(at.length!==wt.length||at[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,jt=wt.length;pt<jt;pt++)at[pt]=s.COLOR_ATTACHMENT0+pt;at.length=wt.length,rt=!0}}else at[0]!==s.BACK&&(at[0]=s.BACK,rt=!0);rt&&s.drawBuffers(at)}function Ae(z){return M!==z?(s.useProgram(z),M=z,!0):!1}const ie={[As]:s.FUNC_ADD,[cp]:s.FUNC_SUBTRACT,[hp]:s.FUNC_REVERSE_SUBTRACT};ie[up]=s.MIN,ie[dp]=s.MAX;const be={[fp]:s.ZERO,[pp]:s.ONE,[mp]:s.SRC_COLOR,[nc]:s.SRC_ALPHA,[yp]:s.SRC_ALPHA_SATURATE,[_p]:s.DST_COLOR,[xp]:s.DST_ALPHA,[gp]:s.ONE_MINUS_SRC_COLOR,[ic]:s.ONE_MINUS_SRC_ALPHA,[Mp]:s.ONE_MINUS_DST_COLOR,[vp]:s.ONE_MINUS_DST_ALPHA,[Sp]:s.CONSTANT_COLOR,[bp]:s.ONE_MINUS_CONSTANT_COLOR,[Tp]:s.CONSTANT_ALPHA,[wp]:s.ONE_MINUS_CONSTANT_ALPHA};function ne(z,St,at,rt,wt,pt,jt,ge,ln,ke){if(z===Li){p===!0&&(Ht(s.BLEND),p=!1);return}if(p===!1&&(ht(s.BLEND),p=!0),z!==lp){if(z!==m||ke!==R){if((v!==As||C!==As)&&(s.blendEquation(s.FUNC_ADD),v=As,C=As),ke)switch(z){case Us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zi:s.blendFunc(s.ONE,s.ONE);break;case lu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ue("WebGLState: Invalid blending: ",z);break}else switch(z){case Us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case lu:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",z);break}b=null,_=null,S=null,w=null,x.set(0,0,0),E=0,m=z,R=ke}return}wt=wt||St,pt=pt||at,jt=jt||rt,(St!==v||wt!==C)&&(s.blendEquationSeparate(ie[St],ie[wt]),v=St,C=wt),(at!==b||rt!==_||pt!==S||jt!==w)&&(s.blendFuncSeparate(be[at],be[rt],be[pt],be[jt]),b=at,_=rt,S=pt,w=jt),(ge.equals(x)===!1||ln!==E)&&(s.blendColor(ge.r,ge.g,ge.b,ln),x.copy(ge),E=ln),m=z,R=!1}function re(z,St){z.side===Ri?Ht(s.CULL_FACE):ht(s.CULL_FACE);let at=z.side===qn;St&&(at=!at),Ye(at),z.blending===Us&&z.transparent===!1?ne(Li):ne(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),a.setMask(z.colorWrite);const rt=z.stencilWrite;o.setTest(rt),rt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),F(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(z){I!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),I=z)}function Ge(z){z!==ap?(ht(s.CULL_FACE),z!==L&&(z===ou?s.cullFace(s.BACK):z===rp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),L=z}function on(z){z!==B&&(O&&s.lineWidth(z),B=z)}function F(z,St,at){z?(ht(s.POLYGON_OFFSET_FILL),(G!==St||N!==at)&&(G=St,N=at,r.getReversed()&&(St=-St),s.polygonOffset(St,at))):Ht(s.POLYGON_OFFSET_FILL)}function tn(z){z?ht(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function de(z){z===void 0&&(z=s.TEXTURE0+U-1),et!==z&&(s.activeTexture(z),et=z)}function De(z,St,at){at===void 0&&(et===null?at=s.TEXTURE0+U-1:at=et);let rt=Q[at];rt===void 0&&(rt={type:void 0,texture:void 0},Q[at]=rt),(rt.type!==z||rt.texture!==St)&&(et!==at&&(s.activeTexture(at),et=at),s.bindTexture(z,St||ft[z]),rt.type=z,rt.texture=St)}function Pt(){const z=Q[et];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function sn(){try{s.compressedTexImage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function P(){try{s.compressedTexImage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function T(){try{s.texSubImage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function k(){try{s.texSubImage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function ot(){try{s.compressedTexSubImage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function mt(){try{s.compressedTexSubImage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function bt(){try{s.texStorage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function Et(){try{s.texStorage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function it(){try{s.texImage2D(...arguments)}catch(z){Ue("WebGLState:",z)}}function ct(){try{s.texImage3D(...arguments)}catch(z){Ue("WebGLState:",z)}}function Nt(z){return u[z]!==void 0?u[z]:s.getParameter(z)}function Dt(z,St){u[z]!==St&&(s.pixelStorei(z,St),u[z]=St)}function vt(z){Lt.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),Lt.copy(z))}function yt(z){Ot.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),Ot.copy(z))}function he(z,St){let at=c.get(St);at===void 0&&(at=new WeakMap,c.set(St,at));let rt=at.get(z);rt===void 0&&(rt=s.getUniformBlockIndex(St,z.name),at.set(z,rt))}function me(z,St){const rt=c.get(St).get(z);l.get(St)!==rt&&(s.uniformBlockBinding(St,rt,z.__bindingPointIndex),l.set(St,rt))}function Le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,Q={},d={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,b=null,_=null,C=null,S=null,w=null,x=new se(0,0,0),E=0,R=!1,I=null,L=null,B=null,G=null,N=null,Lt.set(0,0,s.canvas.width,s.canvas.height),Ot.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ht,disable:Ht,bindFramebuffer:kt,drawBuffers:qt,useProgram:Ae,setBlending:ne,setMaterial:re,setFlipSided:Ye,setCullFace:Ge,setLineWidth:on,setPolygonOffset:F,setScissorTest:tn,activeTexture:de,bindTexture:De,unbindTexture:Pt,compressedTexImage2D:sn,compressedTexImage3D:P,texImage2D:it,texImage3D:ct,pixelStorei:Dt,getParameter:Nt,updateUBOMapping:he,uniformBlockBinding:me,texStorage2D:bt,texStorage3D:Et,texSubImage2D:T,texSubImage3D:k,compressedTexSubImage2D:ot,compressedTexSubImage3D:mt,scissor:vt,viewport:yt,reset:Le}}function w1(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u=new Set;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(P,T){return g?new OffscreenCanvas(P,T):Po("canvas")}function p(P,T,k){let ot=1;const mt=sn(P);if((mt.width>k||mt.height>k)&&(ot=k/Math.max(mt.width,mt.height)),ot<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const bt=Math.floor(ot*mt.width),Et=Math.floor(ot*mt.height);d===void 0&&(d=M(bt,Et));const it=T?M(bt,Et):d;return it.width=bt,it.height=Et,it.getContext("2d").drawImage(P,0,0,bt,Et),ce("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+bt+"x"+Et+")."),it}else return"data"in P&&ce("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function m(P){return P.generateMipmaps}function v(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(P,T,k,ot,mt,bt=!1){if(P!==null){if(s[P]!==void 0)return s[P];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Et;ot&&(Et=t.get("EXT_texture_norm16"),Et||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=T;if(T===s.RED&&(k===s.FLOAT&&(it=s.R32F),k===s.HALF_FLOAT&&(it=s.R16F),k===s.UNSIGNED_BYTE&&(it=s.R8),k===s.UNSIGNED_SHORT&&Et&&(it=Et.R16_EXT),k===s.SHORT&&Et&&(it=Et.R16_SNORM_EXT)),T===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(it=s.R8UI),k===s.UNSIGNED_SHORT&&(it=s.R16UI),k===s.UNSIGNED_INT&&(it=s.R32UI),k===s.BYTE&&(it=s.R8I),k===s.SHORT&&(it=s.R16I),k===s.INT&&(it=s.R32I)),T===s.RG&&(k===s.FLOAT&&(it=s.RG32F),k===s.HALF_FLOAT&&(it=s.RG16F),k===s.UNSIGNED_BYTE&&(it=s.RG8),k===s.UNSIGNED_SHORT&&Et&&(it=Et.RG16_EXT),k===s.SHORT&&Et&&(it=Et.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(it=s.RG8UI),k===s.UNSIGNED_SHORT&&(it=s.RG16UI),k===s.UNSIGNED_INT&&(it=s.RG32UI),k===s.BYTE&&(it=s.RG8I),k===s.SHORT&&(it=s.RG16I),k===s.INT&&(it=s.RG32I)),T===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(it=s.RGB8UI),k===s.UNSIGNED_SHORT&&(it=s.RGB16UI),k===s.UNSIGNED_INT&&(it=s.RGB32UI),k===s.BYTE&&(it=s.RGB8I),k===s.SHORT&&(it=s.RGB16I),k===s.INT&&(it=s.RGB32I)),T===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),k===s.UNSIGNED_INT&&(it=s.RGBA32UI),k===s.BYTE&&(it=s.RGBA8I),k===s.SHORT&&(it=s.RGBA16I),k===s.INT&&(it=s.RGBA32I)),T===s.RGB&&(k===s.UNSIGNED_SHORT&&Et&&(it=Et.RGB16_EXT),k===s.SHORT&&Et&&(it=Et.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(it=s.R11F_G11F_B10F)),T===s.RGBA){const ct=bt?Ro:Ie.getTransfer(mt);k===s.FLOAT&&(it=s.RGBA32F),k===s.HALF_FLOAT&&(it=s.RGBA16F),k===s.UNSIGNED_BYTE&&(it=ct===Xe?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&Et&&(it=Et.RGBA16_EXT),k===s.SHORT&&Et&&(it=Et.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function C(P,T){let k;return P?T===null||T===Ui||T===Sr?k=s.DEPTH24_STENCIL8:T===vi?k=s.DEPTH32F_STENCIL8:T===yr&&(k=s.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ui||T===Sr?k=s.DEPTH_COMPONENT24:T===vi?k=s.DEPTH_COMPONENT32F:T===yr&&(k=s.DEPTH_COMPONENT16),k}function S(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pn&&P.minFilter!==Bn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function w(P){const T=P.target;T.removeEventListener("dispose",w),E(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function x(P){const T=P.target;T.removeEventListener("dispose",x),I(T)}function E(P){const T=n.get(P);if(T.__webglInit===void 0)return;const k=P.source,ot=f.get(k);if(ot){const mt=ot[T.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&R(P),Object.keys(ot).length===0&&f.delete(k)}n.remove(P)}function R(P){const T=n.get(P);s.deleteTexture(T.__webglTexture);const k=P.source,ot=f.get(k);delete ot[T.__cacheKey],r.memory.textures--}function I(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(T.__webglFramebuffer[ot]))for(let mt=0;mt<T.__webglFramebuffer[ot].length;mt++)s.deleteFramebuffer(T.__webglFramebuffer[ot][mt]);else s.deleteFramebuffer(T.__webglFramebuffer[ot]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ot])}else{if(Array.isArray(T.__webglFramebuffer))for(let ot=0;ot<T.__webglFramebuffer.length;ot++)s.deleteFramebuffer(T.__webglFramebuffer[ot]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ot=0;ot<T.__webglColorRenderbuffer.length;ot++)T.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ot]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const k=P.textures;for(let ot=0,mt=k.length;ot<mt;ot++){const bt=n.get(k[ot]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),r.memory.textures--),n.remove(k[ot])}n.remove(P)}let L=0;function B(){L=0}function G(){return L}function N(P){L=P}function U(){const P=L;return P>=i.maxTextures&&ce("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function O(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Z(P,T){const k=n.get(P);if(P.isVideoTexture&&De(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){const ot=P.image;if(ot===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(k,P,T);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+T)}function tt(P,T){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Ht(k,P,T);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+T)}function et(P,T){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Ht(k,P,T);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+T)}function Q(P,T){const k=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&k.__version!==P.version){kt(k,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+T)}const gt={[Mr]:s.REPEAT,[xi]:s.CLAMP_TO_EDGE,[uc]:s.MIRRORED_REPEAT},dt={[Pn]:s.NEAREST,[Cp]:s.NEAREST_MIPMAP_NEAREST,[Br]:s.NEAREST_MIPMAP_LINEAR,[Bn]:s.LINEAR,[ll]:s.LINEAR_MIPMAP_NEAREST,[Rs]:s.LINEAR_MIPMAP_LINEAR},Lt={[Ip]:s.NEVER,[Fp]:s.ALWAYS,[Lp]:s.LESS,[yh]:s.LEQUAL,[Dp]:s.EQUAL,[Sh]:s.GEQUAL,[Up]:s.GREATER,[Np]:s.NOTEQUAL};function Ot(P,T){if(T.type===vi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Bn||T.magFilter===ll||T.magFilter===Br||T.magFilter===Rs||T.minFilter===Bn||T.minFilter===ll||T.minFilter===Br||T.minFilter===Rs)&&ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,gt[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,gt[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,gt[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,dt[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,dt[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pn||T.minFilter!==Br&&T.minFilter!==Rs||T.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function $(P,T){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",w));const ot=T.source;let mt=f.get(ot);mt===void 0&&(mt={},f.set(ot,mt));const bt=O(T);if(bt!==P.__cacheKey){mt[bt]===void 0&&(mt[bt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,k=!0),mt[bt].usedTimes++;const Et=mt[P.__cacheKey];Et!==void 0&&(mt[P.__cacheKey].usedTimes--,Et.usedTimes===0&&R(T)),P.__cacheKey=bt,P.__webglTexture=mt[bt].texture}return k}function ft(P,T,k){return Math.floor(Math.floor(P/k)/T)}function ht(P,T,k,ot){const bt=P.updateRanges;if(bt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,k,ot,T.data);else{bt.sort((Dt,vt)=>Dt.start-vt.start);let Et=0;for(let Dt=1;Dt<bt.length;Dt++){const vt=bt[Et],yt=bt[Dt],he=vt.start+vt.count,me=ft(yt.start,T.width,4),Le=ft(vt.start,T.width,4);yt.start<=he+1&&me===Le&&ft(yt.start+yt.count-1,T.width,4)===me?vt.count=Math.max(vt.count,yt.start+yt.count-vt.start):(++Et,bt[Et]=yt)}bt.length=Et+1;const it=e.getParameter(s.UNPACK_ROW_LENGTH),ct=e.getParameter(s.UNPACK_SKIP_PIXELS),Nt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Dt=0,vt=bt.length;Dt<vt;Dt++){const yt=bt[Dt],he=Math.floor(yt.start/4),me=Math.ceil(yt.count/4),Le=he%T.width,z=Math.floor(he/T.width),St=me,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Le),e.pixelStorei(s.UNPACK_SKIP_ROWS,z),e.texSubImage2D(s.TEXTURE_2D,0,Le,z,St,at,k,ot,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,it),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt)}}function Ht(P,T,k){let ot=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=s.TEXTURE_3D);const mt=$(P,T),bt=T.source;e.bindTexture(ot,P.__webglTexture,s.TEXTURE0+k);const Et=n.get(bt);if(bt.version!==Et.__version||mt===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const at=Ie.getPrimaries(Ie.workingColorSpace),rt=T.colorSpace===Yi?null:Ie.getPrimaries(T.colorSpace),wt=T.colorSpace===Yi||at===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let ct=p(T.image,!1,i.maxTextureSize);ct=Pt(T,ct);const Nt=a.convert(T.format,T.colorSpace),Dt=a.convert(T.type);let vt=_(T.internalFormat,Nt,Dt,T.normalized,T.colorSpace,T.isVideoTexture);Ot(ot,T);let yt;const he=T.mipmaps,me=T.isVideoTexture!==!0,Le=Et.__version===void 0||mt===!0,z=bt.dataReady,St=S(T,ct);if(T.isDepthTexture)vt=C(T.format===Ps,T.type),Le&&(me?e.texStorage2D(s.TEXTURE_2D,1,vt,ct.width,ct.height):e.texImage2D(s.TEXTURE_2D,0,vt,ct.width,ct.height,0,Nt,Dt,null));else if(T.isDataTexture)if(he.length>0){me&&Le&&e.texStorage2D(s.TEXTURE_2D,St,vt,he[0].width,he[0].height);for(let at=0,rt=he.length;at<rt;at++)yt=he[at],me?z&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,yt.width,yt.height,Nt,Dt,yt.data):e.texImage2D(s.TEXTURE_2D,at,vt,yt.width,yt.height,0,Nt,Dt,yt.data);T.generateMipmaps=!1}else me?(Le&&e.texStorage2D(s.TEXTURE_2D,St,vt,ct.width,ct.height),z&&ht(T,ct,Nt,Dt)):e.texImage2D(s.TEXTURE_2D,0,vt,ct.width,ct.height,0,Nt,Dt,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){me&&Le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,vt,he[0].width,he[0].height,ct.depth);for(let at=0,rt=he.length;at<rt;at++)if(yt=he[at],T.format!==_i)if(Nt!==null)if(me){if(z)if(T.layerUpdates.size>0){const wt=Hu(yt.width,yt.height,T.format,T.type);for(const pt of T.layerUpdates){const jt=yt.data.subarray(pt*wt/yt.data.BYTES_PER_ELEMENT,(pt+1)*wt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,pt,yt.width,yt.height,1,Nt,jt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,yt.width,yt.height,ct.depth,Nt,yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,vt,yt.width,yt.height,ct.depth,0,yt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,yt.width,yt.height,ct.depth,Nt,Dt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,vt,yt.width,yt.height,ct.depth,0,Nt,Dt,yt.data)}else{me&&Le&&e.texStorage2D(s.TEXTURE_2D,St,vt,he[0].width,he[0].height);for(let at=0,rt=he.length;at<rt;at++)yt=he[at],T.format!==_i?Nt!==null?me?z&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,yt.width,yt.height,Nt,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,at,vt,yt.width,yt.height,0,yt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?z&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,yt.width,yt.height,Nt,Dt,yt.data):e.texImage2D(s.TEXTURE_2D,at,vt,yt.width,yt.height,0,Nt,Dt,yt.data)}else if(T.isDataArrayTexture)if(me){if(Le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,vt,ct.width,ct.height,ct.depth),z)if(T.layerUpdates.size>0){const at=Hu(ct.width,ct.height,T.format,T.type);for(const rt of T.layerUpdates){const wt=ct.data.subarray(rt*at/ct.data.BYTES_PER_ELEMENT,(rt+1)*at/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,rt,ct.width,ct.height,1,Nt,Dt,wt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Nt,Dt,ct.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,vt,ct.width,ct.height,ct.depth,0,Nt,Dt,ct.data);else if(T.isData3DTexture)me?(Le&&e.texStorage3D(s.TEXTURE_3D,St,vt,ct.width,ct.height,ct.depth),z&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Nt,Dt,ct.data)):e.texImage3D(s.TEXTURE_3D,0,vt,ct.width,ct.height,ct.depth,0,Nt,Dt,ct.data);else if(T.isFramebufferTexture){if(Le)if(me)e.texStorage2D(s.TEXTURE_2D,St,vt,ct.width,ct.height);else{let at=ct.width,rt=ct.height;for(let wt=0;wt<St;wt++)e.texImage2D(s.TEXTURE_2D,wt,vt,at,rt,0,Nt,Dt,null),at>>=1,rt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){const at=s.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),ct.parentNode!==at){at.appendChild(ct),u.add(T),at.onpaint=ge=>{const ln=ge.changedElements;for(const ke of u)ln.includes(ke.image)&&(ke.needsUpdate=!0)},at.requestPaint();return}const rt=0,wt=s.RGBA,pt=s.RGBA,jt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,rt,wt,pt,jt,ct),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(me&&Le){const at=sn(he[0]);e.texStorage2D(s.TEXTURE_2D,St,vt,at.width,at.height)}for(let at=0,rt=he.length;at<rt;at++)yt=he[at],me?z&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Nt,Dt,yt):e.texImage2D(s.TEXTURE_2D,at,vt,Nt,Dt,yt);T.generateMipmaps=!1}else if(me){if(Le){const at=sn(ct);e.texStorage2D(s.TEXTURE_2D,St,vt,at.width,at.height)}z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Nt,Dt,ct)}else e.texImage2D(s.TEXTURE_2D,0,vt,Nt,Dt,ct);m(T)&&v(ot),Et.__version=bt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function kt(P,T,k){if(T.image.length!==6)return;const ot=$(P,T),mt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+k);const bt=n.get(mt);if(mt.version!==bt.__version||ot===!0){e.activeTexture(s.TEXTURE0+k);const Et=Ie.getPrimaries(Ie.workingColorSpace),it=T.colorSpace===Yi?null:Ie.getPrimaries(T.colorSpace),ct=T.colorSpace===Yi||Et===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);const Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,Dt=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let pt=0;pt<6;pt++)!Nt&&!Dt?vt[pt]=p(T.image[pt],!0,i.maxCubemapSize):vt[pt]=Dt?T.image[pt].image:T.image[pt],vt[pt]=Pt(T,vt[pt]);const yt=vt[0],he=a.convert(T.format,T.colorSpace),me=a.convert(T.type),Le=_(T.internalFormat,he,me,T.normalized,T.colorSpace),z=T.isVideoTexture!==!0,St=bt.__version===void 0||ot===!0,at=mt.dataReady;let rt=S(T,yt);Ot(s.TEXTURE_CUBE_MAP,T);let wt;if(Nt){z&&St&&e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Le,yt.width,yt.height);for(let pt=0;pt<6;pt++){wt=vt[pt].mipmaps;for(let jt=0;jt<wt.length;jt++){const ge=wt[jt];T.format!==_i?he!==null?z?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt,0,0,ge.width,ge.height,he,ge.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt,Le,ge.width,ge.height,0,ge.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt,0,0,ge.width,ge.height,he,me,ge.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt,Le,ge.width,ge.height,0,he,me,ge.data)}}}else{if(wt=T.mipmaps,z&&St){wt.length>0&&rt++;const pt=sn(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Le,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(Dt){z?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,vt[pt].width,vt[pt].height,he,me,vt[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Le,vt[pt].width,vt[pt].height,0,he,me,vt[pt].data);for(let jt=0;jt<wt.length;jt++){const ln=wt[jt].image[pt].image;z?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt+1,0,0,ln.width,ln.height,he,me,ln.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt+1,Le,ln.width,ln.height,0,he,me,ln.data)}}else{z?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,he,me,vt[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Le,he,me,vt[pt]);for(let jt=0;jt<wt.length;jt++){const ge=wt[jt];z?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt+1,0,0,he,me,ge.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,jt+1,Le,he,me,ge.image[pt])}}}m(T)&&v(s.TEXTURE_CUBE_MAP),bt.__version=mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function qt(P,T,k,ot,mt,bt){const Et=a.convert(k.format,k.colorSpace),it=a.convert(k.type),ct=_(k.internalFormat,Et,it,k.normalized,k.colorSpace),Nt=n.get(T),Dt=n.get(k);if(Dt.__renderTarget=T,!Nt.__hasExternalTextures){const vt=Math.max(1,T.width>>bt),yt=Math.max(1,T.height>>bt);mt===s.TEXTURE_3D||mt===s.TEXTURE_2D_ARRAY?e.texImage3D(mt,bt,ct,vt,yt,T.depth,0,Et,it,null):e.texImage2D(mt,bt,ct,vt,yt,0,Et,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),de(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,mt,Dt.__webglTexture,0,tn(T)):(mt===s.TEXTURE_2D||mt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,mt,Dt.__webglTexture,bt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(P,T,k){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const ot=T.depthTexture,mt=ot&&ot.isDepthTexture?ot.type:null,bt=C(T.stencilBuffer,mt),Et=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;de(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tn(T),bt,T.width,T.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,tn(T),bt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,bt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Et,s.RENDERBUFFER,P)}else{const ot=T.textures;for(let mt=0;mt<ot.length;mt++){const bt=ot[mt],Et=a.convert(bt.format,bt.colorSpace),it=a.convert(bt.type),ct=_(bt.internalFormat,Et,it,bt.normalized,bt.colorSpace);de(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tn(T),ct,T.width,T.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,tn(T),ct,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ct,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ie(P,T,k){const ot=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=n.get(T.depthTexture);if(mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ot){if(mt.__webglInit===void 0&&(mt.__webglInit=!0,T.depthTexture.addEventListener("dispose",w)),mt.__webglTexture===void 0){mt.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,mt.__webglTexture),Ot(s.TEXTURE_CUBE_MAP,T.depthTexture);const Nt=a.convert(T.depthTexture.format),Dt=a.convert(T.depthTexture.type);let vt;T.depthTexture.format===es?vt=s.DEPTH_COMPONENT24:T.depthTexture.format===Ps&&(vt=s.DEPTH24_STENCIL8);for(let yt=0;yt<6;yt++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,T.width,T.height,0,Nt,Dt,null)}}else Z(T.depthTexture,0);const bt=mt.__webglTexture,Et=tn(T),it=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,ct=T.depthTexture.format===Ps?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===es)de(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,it,bt,0,Et):s.framebufferTexture2D(s.FRAMEBUFFER,ct,it,bt,0);else if(T.depthTexture.format===Ps)de(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,it,bt,0,Et):s.framebufferTexture2D(s.FRAMEBUFFER,ct,it,bt,0);else throw new Error("Unknown depthTexture format")}function be(P){const T=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const ot=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){const mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",mt)};ot.addEventListener("dispose",mt),T.__depthDisposeCallback=mt}T.__boundDepthTexture=ot}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let ot=0;ot<6;ot++)ie(T.__webglFramebuffer[ot],P,ot);else{const ot=P.texture.mipmaps;ot&&ot.length>0?ie(T.__webglFramebuffer[0],P,0):ie(T.__webglFramebuffer,P,0)}else if(k){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=s.createRenderbuffer(),Ae(T.__webglDepthbuffer[ot],P,!1);else{const mt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=T.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,bt)}}else{const ot=P.texture.mipmaps;if(ot&&ot.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ae(T.__webglDepthbuffer,P,!1);else{const mt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,bt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(P,T,k){const ot=n.get(P);T!==void 0&&qt(ot.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&be(P)}function re(P){const T=P.texture,k=n.get(P),ot=n.get(T);P.addEventListener("dispose",x);const mt=P.textures,bt=P.isWebGLCubeRenderTarget===!0,Et=mt.length>1;if(Et||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=T.version,r.memory.textures++),bt){k.__webglFramebuffer=[];for(let it=0;it<6;it++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[it]=[];for(let ct=0;ct<T.mipmaps.length;ct++)k.__webglFramebuffer[it][ct]=s.createFramebuffer()}else k.__webglFramebuffer[it]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let it=0;it<T.mipmaps.length;it++)k.__webglFramebuffer[it]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Et)for(let it=0,ct=mt.length;it<ct;it++){const Nt=n.get(mt[it]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&de(P)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let it=0;it<mt.length;it++){const ct=mt[it];k.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[it]);const Nt=a.convert(ct.format,ct.colorSpace),Dt=a.convert(ct.type),vt=_(ct.internalFormat,Nt,Dt,ct.normalized,ct.colorSpace,P.isXRRenderTarget===!0),yt=tn(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,vt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,k.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Ae(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(bt){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),Ot(s.TEXTURE_CUBE_MAP,T);for(let it=0;it<6;it++)if(T.mipmaps&&T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)qt(k.__webglFramebuffer[it][ct],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,ct);else qt(k.__webglFramebuffer[it],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(T)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let it=0,ct=mt.length;it<ct;it++){const Nt=mt[it],Dt=n.get(Nt);let vt=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(vt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,Dt.__webglTexture),Ot(vt,Nt),qt(k.__webglFramebuffer,P,Nt,s.COLOR_ATTACHMENT0+it,vt,0),m(Nt)&&v(vt)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,ot.__webglTexture),Ot(it,T),T.mipmaps&&T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)qt(k.__webglFramebuffer[ct],P,T,s.COLOR_ATTACHMENT0,it,ct);else qt(k.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,it,0);m(T)&&v(it),e.unbindTexture()}P.depthBuffer&&be(P)}function Ye(P){const T=P.textures;for(let k=0,ot=T.length;k<ot;k++){const mt=T[k];if(m(mt)){const bt=b(P),Et=n.get(mt).__webglTexture;e.bindTexture(bt,Et),v(bt),e.unbindTexture()}}}const Ge=[],on=[];function F(P){if(P.samples>0){if(de(P)===!1){const T=P.textures,k=P.width,ot=P.height;let mt=s.COLOR_BUFFER_BIT;const bt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=n.get(P),it=T.length>1;if(it)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);const ct=P.texture.mipmaps;ct&&ct.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Et.__webglColorRenderbuffer[Nt]);const Dt=n.get(T[Nt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Dt,0)}s.blitFramebuffer(0,0,k,ot,0,0,k,ot,mt,s.NEAREST),l===!0&&(Ge.length=0,on.length=0,Ge.push(s.COLOR_ATTACHMENT0+Nt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ge.push(bt),on.push(bt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,on)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.RENDERBUFFER,Et.__webglColorRenderbuffer[Nt]);const Dt=n.get(T[Nt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.TEXTURE_2D,Dt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function tn(P){return Math.min(i.maxSamples,P.samples)}function de(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function De(P){const T=r.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Pt(P,T){const k=P.colorSpace,ot=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Co&&k!==Yi&&(Ie.getTransfer(k)===Xe?(ot!==_i||mt!==ti)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",k)),T}function sn(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=B,this.getTextureUnits=G,this.setTextureUnits=N,this.setTexture2D=Z,this.setTexture2DArray=tt,this.setTexture3D=et,this.setTextureCube=Q,this.rebindTextures=ne,this.setupRenderTarget=re,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=de,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function E1(s,t){function e(n,i=Yi){let a;const r=Ie.getTransfer(i);if(n===ti)return s.UNSIGNED_BYTE;if(n===mh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===gh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Bd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ud)return s.BYTE;if(n===Nd)return s.SHORT;if(n===yr)return s.UNSIGNED_SHORT;if(n===ph)return s.INT;if(n===Ui)return s.UNSIGNED_INT;if(n===vi)return s.FLOAT;if(n===ei)return s.HALF_FLOAT;if(n===zd)return s.ALPHA;if(n===Od)return s.RGB;if(n===_i)return s.RGBA;if(n===es)return s.DEPTH_COMPONENT;if(n===Ps)return s.DEPTH_STENCIL;if(n===xh)return s.RED;if(n===vh)return s.RED_INTEGER;if(n===Bs)return s.RG;if(n===_h)return s.RG_INTEGER;if(n===Mh)return s.RGBA_INTEGER;if(n===go||n===xo||n===vo||n===_o)if(r===Xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===go)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===go)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===fc||n===pc||n===mc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===dc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===vc||n===_c||n===Mc||n===wo||n===yc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===gc||n===xc)return r===Xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===vc)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===_c)return a.COMPRESSED_R11_EAC;if(n===Mc)return a.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return a.COMPRESSED_RG11_EAC;if(n===yc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sc||n===bc||n===Tc||n===wc||n===Ec||n===Ac||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uc||n===Nc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Sc)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return r===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Bc||n===zc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Fc)return r===Xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Vc||n===Eo||n===Gc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Oc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`;class R1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new jd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new bn({vertexShader:A1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new K(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P1 extends Os{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",p=new R1,m={},v=e.getContextAttributes();let b=null,_=null;const C=[],S=[],w=new Ct;let x=null;const E=new Kn;E.viewport=new un;const R=new Kn;R.viewport=new un;const I=[E,R],L=new z0;let B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ft=C[$];return ft===void 0&&(ft=new gl,C[$]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function($){let ft=C[$];return ft===void 0&&(ft=new gl,C[$]=ft),ft.getGripSpace()},this.getHand=function($){let ft=C[$];return ft===void 0&&(ft=new gl,C[$]=ft),ft.getHandSpace()};function N($){const ft=S.indexOf($.inputSource);if(ft===-1)return;const ht=C[ft];ht!==void 0&&(ht.update($.inputSource,$.frame,c||r),ht.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",O);for(let $=0;$<C.length;$++){const ft=S[$];ft!==null&&(S[$]=null,C[$].disconnect(ft))}B=null,G=null,p.reset();for(const $ in m)delete m[$];t.setRenderTarget(b),f=null,d=null,u=null,i=null,_=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",U),i.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(w),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Ht=null,kt=null;v.depth&&(kt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=v.stencil?Ps:es,Ht=v.stencil?Sr:Ui);const qt={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(qt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Jn(d.textureWidth,d.textureHeight,{format:_i,type:ti,depthTexture:new Ma(d.textureWidth,d.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ht={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Jn(f.framebufferWidth,f.framebufferHeight,{format:_i,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Ot.setContext(i),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O($){for(let ft=0;ft<$.removed.length;ft++){const ht=$.removed[ft],Ht=S.indexOf(ht);Ht>=0&&(S[Ht]=null,C[Ht].disconnect(ht))}for(let ft=0;ft<$.added.length;ft++){const ht=$.added[ft];let Ht=S.indexOf(ht);if(Ht===-1){for(let qt=0;qt<C.length;qt++)if(qt>=S.length){S.push(ht),Ht=qt;break}else if(S[qt]===null){S[qt]=ht,Ht=qt;break}if(Ht===-1)break}const kt=C[Ht];kt&&kt.connect(ht)}}const Z=new D,tt=new D;function et($,ft,ht){Z.setFromMatrixPosition(ft.matrixWorld),tt.setFromMatrixPosition(ht.matrixWorld);const Ht=Z.distanceTo(tt),kt=ft.projectionMatrix.elements,qt=ht.projectionMatrix.elements,Ae=kt[14]/(kt[10]-1),ie=kt[14]/(kt[10]+1),be=(kt[9]+1)/kt[5],ne=(kt[9]-1)/kt[5],re=(kt[8]-1)/kt[0],Ye=(qt[8]+1)/qt[0],Ge=Ae*re,on=Ae*Ye,F=Ht/(-re+Ye),tn=F*-re;if(ft.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(tn),$.translateZ(F),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),kt[10]===-1)$.projectionMatrix.copy(ft.projectionMatrix),$.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{const de=Ae+F,De=ie+F,Pt=Ge-tn,sn=on+(Ht-tn),P=be*ie/De*de,T=ne*ie/De*de;$.projectionMatrix.makePerspective(Pt,sn,P,T,de,De),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Q($,ft){ft===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ft.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ft=$.near,ht=$.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),L.near=R.near=E.near=ft,L.far=R.far=E.far=ht,(B!==L.near||G!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,G=L.far),L.layers.mask=$.layers.mask|6,E.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;const Ht=$.parent,kt=L.cameras;Q(L,Ht);for(let qt=0;qt<kt.length;qt++)Q(kt[qt],Ht);kt.length===2?et(L,E,R):L.projectionMatrix.copy(E.projectionMatrix),gt($,L,Ht)};function gt($,ft,ht){ht===null?$.matrix.copy(ft.matrixWorld):($.matrix.copy(ht.matrixWorld),$.matrix.invert(),$.matrix.multiply(ft.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ft.projectionMatrix),$.projectionMatrixInverse.copy(ft.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Lo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function($){return m[$]};let dt=null;function Lt($,ft){if(h=ft.getViewerPose(c||r),g=ft,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Ht=!1;ht.length!==L.cameras.length&&(L.cameras.length=0,Ht=!0);for(let ie=0;ie<ht.length;ie++){const be=ht[ie];let ne=null;if(f!==null)ne=f.getViewport(be);else{const Ye=u.getViewSubImage(d,be);ne=Ye.viewport,ie===0&&(t.setRenderTargetTextures(_,Ye.colorTexture,Ye.depthStencilTexture),t.setRenderTarget(_))}let re=I[ie];re===void 0&&(re=new Kn,re.layers.enable(ie),re.viewport=new un,I[ie]=re),re.matrix.fromArray(be.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(be.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ne.x,ne.y,ne.width,ne.height),ie===0&&(L.matrix.copy(re.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ht===!0&&L.cameras.push(re)}const kt=i.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&M){u=n.getBinding();const ie=u.getDepthInformation(ht[0]);ie&&ie.isValid&&ie.texture&&p.init(ie,i.renderState)}if(kt&&kt.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let ie=0;ie<ht.length;ie++){const be=ht[ie].camera;if(be){let ne=m[be];ne||(ne=new jd,m[be]=ne);const re=u.getCameraImage(be);ne.sourceTexture=re}}}}for(let ht=0;ht<C.length;ht++){const Ht=S[ht],kt=C[ht];Ht!==null&&kt!==void 0&&kt.update(Ht,ft,c||r)}dt&&dt($,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),g=null}const Ot=new rf;Ot.setAnimationLoop(Lt),this.setAnimationLoop=function($){dt=$},this.dispose=function(){}}}const I1=new Ne,ff=new ye;ff.set(-1,0,0,0,1,0,0,0,1);function L1(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ef(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(p,m):m.isMeshLambertMaterial?(a(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(p,m),u(p,m)):m.isMeshPhongMaterial?(a(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(a(p,m),g(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),M(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),b=v.envMap,_=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(I1.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ff),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function D1(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){const _=b.program;n.uniformBlockBinding(v,_)}function c(v,b){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",p));const C=b.program;n.updateUBOMapping(v,C);const S=t.render.frame;a[v.id]!==S&&(d(v),a[v.id]=S)}function h(v){const b=u();v.__bindingPointIndex=b;const _=s.createBuffer(),C=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,C,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,_),_}function u(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return Ue("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const b=i[v.id],_=v.uniforms,C=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,w=_.length;S<w;S++){const x=Array.isArray(_[S])?_[S]:[_[S]];for(let E=0,R=x.length;E<R;E++){const I=x[E];if(f(I,S,E,C)===!0){const L=I.__offset,B=Array.isArray(I.value)?I.value:[I.value];let G=0;for(let N=0;N<B.length;N++){const U=B[N],O=M(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,L+G,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):ArrayBuffer.isView(U)?I.__data.set(new U.constructor(U.buffer,U.byteOffset,I.__data.length)):(U.toArray(I.__data,G),G+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,b,_,C){const S=v.value,w=b+"_"+_;if(C[w]===void 0)return typeof S=="number"||typeof S=="boolean"?C[w]=S:ArrayBuffer.isView(S)?C[w]=S.slice():C[w]=S.clone(),!0;{const x=C[w];if(typeof S=="number"||typeof S=="boolean"){if(x!==S)return C[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(x.equals(S)===!1)return x.copy(S),!0}}return!1}function g(v){const b=v.uniforms;let _=0;const C=16;for(let w=0,x=b.length;w<x;w++){const E=Array.isArray(b[w])?b[w]:[b[w]];for(let R=0,I=E.length;R<I;R++){const L=E[R],B=Array.isArray(L.value)?L.value:[L.value];for(let G=0,N=B.length;G<N;G++){const U=B[G],O=M(U),Z=_%C,tt=Z%O.boundary,et=Z+tt;_+=tt,et!==0&&C-et<O.storage&&(_+=C-et),L.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=O.storage}}}const S=_%C;return S>0&&(_+=C-S),v.__size=_,v.__cache={},this}function M(v){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",v),b}function p(v){const b=v.target;b.removeEventListener("dispose",p);const _=r.indexOf(b.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete a[b.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);r=[],i={},a={}}return{bind:l,update:c,dispose:m}}const U1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ei=null;function N1(){return Ei===null&&(Ei=new Zd(U1,16,16,Bs,ei),Ei.name="DFG_LUT",Ei.minFilter=Bn,Ei.magFilter=Bn,Ei.wrapS=xi,Ei.wrapT=xi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}class F1{constructor(t={}){const{canvas:e=zp(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ti}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const M=f,p=new Set([Mh,_h,vh]),m=new Set([ti,Ui,yr,Sr,mh,gh]),v=new Uint32Array(4),b=new Int32Array(4),_=new D;let C=null,S=null;const w=[],x=[];let E=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,L=null;this._outputColorSpace=Sn;let B=0,G=0,N=null,U=-1,O=null;const Z=new un,tt=new un;let et=null;const Q=new se(0);let gt=0,dt=e.width,Lt=e.height,Ot=1,$=null,ft=null;const ht=new un(0,0,dt,Lt),Ht=new un(0,0,dt,Lt);let kt=!1;const qt=new wh;let Ae=!1,ie=!1;const be=new Ne,ne=new D,re=new un,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function on(){return N===null?Ot:1}let F=n;function tn(A,V){return e.getContext(A,V)}try{const A={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rh}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",ge,!1),F===null){const V="webgl2";if(F=tn(V,A),F===null)throw tn(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw Ue("WebGLRenderer: "+A.message),A}let de,De,Pt,sn,P,T,k,ot,mt,bt,Et,it,ct,Nt,Dt,vt,yt,he,me,Le,z,St,at;function rt(){de=new Nx(F),de.init(),z=new E1(F,de),De=new Ax(F,de,t,z),Pt=new T1(F,de),De.reversedDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),sn=new zx(F),P=new h1,T=new w1(F,de,Pt,P,De,z,sn),k=new Ux(R),ot=new k0(F),St=new wx(F,ot),mt=new Fx(F,ot,sn,St),bt=new Vx(F,mt,ot,St,sn),he=new Ox(F,De,T),Dt=new Cx(P),Et=new c1(R,k,de,De,St,Dt),it=new L1(R,P),ct=new d1,Nt=new v1(de),yt=new Tx(R,k,Pt,bt,g,l),vt=new b1(R,bt,De),at=new D1(F,sn,De,Pt),me=new Ex(F,de,sn),Le=new Bx(F,de,sn),sn.programs=Et.programs,R.capabilities=De,R.extensions=de,R.properties=P,R.renderLists=ct,R.shadowMap=vt,R.state=Pt,R.info=sn}rt(),M!==ti&&(E=new kx(M,e.width,e.height,i,a));const wt=new P1(R,F);this.xr=wt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=de.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=de.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ot},this.setPixelRatio=function(A){A!==void 0&&(Ot=A,this.setSize(dt,Lt,!1))},this.getSize=function(A){return A.set(dt,Lt)},this.setSize=function(A,V,J=!0){if(wt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=A,Lt=V,e.width=Math.floor(A*Ot),e.height=Math.floor(V*Ot),J===!0&&(e.style.width=A+"px",e.style.height=V+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(dt*Ot,Lt*Ot).floor()},this.setDrawingBufferSize=function(A,V,J){dt=A,Lt=V,Ot=J,e.width=Math.floor(A*J),e.height=Math.floor(V*J),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(M===ti){Ue("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){ce("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(ht)},this.setViewport=function(A,V,J,Y){A.isVector4?ht.set(A.x,A.y,A.z,A.w):ht.set(A,V,J,Y),Pt.viewport(Z.copy(ht).multiplyScalar(Ot).round())},this.getScissor=function(A){return A.copy(Ht)},this.setScissor=function(A,V,J,Y){A.isVector4?Ht.set(A.x,A.y,A.z,A.w):Ht.set(A,V,J,Y),Pt.scissor(tt.copy(Ht).multiplyScalar(Ot).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(A){Pt.setScissorTest(kt=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){ft=A},this.getClearColor=function(A){return A.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,J=!0){let Y=0;if(A){let W=!1;if(N!==null){const It=N.texture.format;W=p.has(It)}if(W){const It=N.texture.type,Gt=m.has(It),Rt=yt.getClearColor(),Yt=yt.getClearAlpha(),Mt=Rt.r,xe=Rt.g,Te=Rt.b;Gt?(v[0]=Mt,v[1]=xe,v[2]=Te,v[3]=Yt,F.clearBufferuiv(F.COLOR,0,v)):(b[0]=Mt,b[1]=xe,b[2]=Te,b[3]=Yt,F.clearBufferiv(F.COLOR,0,b))}else Y|=F.COLOR_BUFFER_BIT}V&&(Y|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",ge,!1),yt.dispose(),ct.dispose(),Nt.dispose(),P.dispose(),k.dispose(),bt.dispose(),St.dispose(),at.dispose(),Et.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Ir),wt.removeEventListener("sessionend",Lr),Ni.stop()};function pt(A){A.preventDefault(),Io("WebGLRenderer: Context Lost."),I=!0}function jt(){Io("WebGLRenderer: Context Restored."),I=!1;const A=sn.autoReset,V=vt.enabled,J=vt.autoUpdate,Y=vt.needsUpdate,W=vt.type;rt(),sn.autoReset=A,vt.enabled=V,vt.autoUpdate=J,vt.needsUpdate=Y,vt.type=W}function ge(A){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ln(A){const V=A.target;V.removeEventListener("dispose",ln),ke(V)}function ke(A){hi(A),P.remove(A)}function hi(A){const V=P.get(A).programs;V!==void 0&&(V.forEach(function(J){Et.releaseProgram(J)}),A.isShaderMaterial&&Et.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,J,Y,W,It){V===null&&(V=Ye);const Gt=W.isMesh&&W.matrixWorld.determinant()<0,Rt=Xs(A,V,J,Y,W);Pt.setMaterial(Y,Gt);let Yt=J.index,Mt=1;if(Y.wireframe===!0){if(Yt=mt.getWireframeAttribute(J),Yt===void 0)return;Mt=2}const xe=J.drawRange,Te=J.attributes.position;let ee=xe.start*Mt,He=(xe.start+xe.count)*Mt;It!==null&&(ee=Math.max(ee,It.start*Mt),He=Math.min(He,(It.start+It.count)*Mt)),Yt!==null?(ee=Math.max(ee,0),He=Math.min(He,Yt.count)):Te!=null&&(ee=Math.max(ee,0),He=Math.min(He,Te.count));const Oe=He-ee;if(Oe<0||Oe===1/0)return;St.setup(W,Y,Rt,J,Yt);let an,Fe=me;if(Yt!==null&&(an=ot.get(Yt),Fe=Le,Fe.setIndex(an)),W.isMesh)Y.wireframe===!0?(Pt.setLineWidth(Y.wireframeLinewidth*on()),Fe.setMode(F.LINES)):Fe.setMode(F.TRIANGLES);else if(W.isLine){let hn=Y.linewidth;hn===void 0&&(hn=1),Pt.setLineWidth(hn*on()),W.isLineSegments?Fe.setMode(F.LINES):W.isLineLoop?Fe.setMode(F.LINE_LOOP):Fe.setMode(F.LINE_STRIP)}else W.isPoints?Fe.setMode(F.POINTS):W.isSprite&&Fe.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Fe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const hn=W._multiDrawStarts,Ft=W._multiDrawCounts,Je=W._multiDrawCount,fe=Yt?ot.get(Yt).bytesPerElement:1,mn=P.get(Y).currentProgram.getUniforms();for(let ii=0;ii<Je;ii++)mn.setValue(F,"_gl_DrawID",ii),Fe.render(hn[ii]/fe,Ft[ii])}else if(W.isInstancedMesh)Fe.renderInstances(ee,Oe,W.count);else if(J.isInstancedBufferGeometry){const hn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ft=Math.min(J.instanceCount,hn);Fe.renderInstances(ee,Oe,Ft)}else Fe.render(ee,Oe)};function ni(A,V,J){A.transparent===!0&&A.side===Ri&&A.forceSinglePass===!1?(A.side=qn,A.needsUpdate=!0,Ws(A,V,J),A.side=ts,A.needsUpdate=!0,Ws(A,V,J),A.side=Ri):Ws(A,V,J)}this.compile=function(A,V,J=null){J===null&&(J=A),S=Nt.get(J),S.init(V),x.push(S),J.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),A!==J&&A.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights();const Y=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const It=W.material;if(It)if(Array.isArray(It))for(let Gt=0;Gt<It.length;Gt++){const Rt=It[Gt];ni(Rt,J,W),Y.add(Rt)}else ni(It,J,W),Y.add(It)}),S=x.pop(),Y},this.compileAsync=function(A,V,J=null){const Y=this.compile(A,V,J);return new Promise(W=>{function It(){if(Y.forEach(function(Gt){P.get(Gt).currentProgram.isReady()&&Y.delete(Gt)}),Y.size===0){W(A);return}setTimeout(It,10)}de.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let ks=null;function Ua(A){ks&&ks(A)}function Ir(){Ni.stop()}function Lr(){Ni.start()}const Ni=new rf;Ni.setAnimationLoop(Ua),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(A){ks=A,wt.setAnimationLoop(A),A===null?Ni.stop():Ni.start()},wt.addEventListener("sessionstart",Ir),wt.addEventListener("sessionend",Lr),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,V);const J=wt.enabled===!0&&wt.isPresenting===!0,Y=E!==null&&(N===null||J)&&E.begin(R,N);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(V),V=wt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,V,N),S=Nt.get(A,x.length),S.init(V),S.state.textureUnits=T.getTextureUnits(),x.push(S),be.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),qt.setFromProjectionMatrix(be,Ii,V.reversedDepth),ie=this.localClippingEnabled,Ae=Dt.init(this.clippingPlanes,ie),C=ct.get(A,w.length),C.init(),w.push(C),wt.enabled===!0&&wt.isPresenting===!0){const Gt=R.xr.getDepthSensingMesh();Gt!==null&&Na(Gt,V,-1/0,R.sortObjects)}Na(A,V,0,R.sortObjects),C.finish(),R.sortObjects===!0&&C.sort($,ft),Ge=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,Ge&&yt.addToRenderList(C,A),this.info.render.frame++,Ae===!0&&Dt.beginShadows();const W=S.state.shadowsArray;if(vt.render(W,A,V),Ae===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Y&&E.hasRenderPass())===!1){const Gt=C.opaque,Rt=C.transmissive;if(S.setupLights(),V.isArrayCamera){const Yt=V.cameras;if(Rt.length>0)for(let Mt=0,xe=Yt.length;Mt<xe;Mt++){const Te=Yt[Mt];Fa(Gt,Rt,A,Te)}Ge&&yt.render(A);for(let Mt=0,xe=Yt.length;Mt<xe;Mt++){const Te=Yt[Mt];ze(C,A,Te,Te.viewport)}}else Rt.length>0&&Fa(Gt,Rt,A,V),Ge&&yt.render(A),ze(C,A,V)}N!==null&&G===0&&(T.updateMultisampleRenderTarget(N),T.updateRenderTargetMipmap(N)),Y&&E.end(R),A.isScene===!0&&A.onAfterRender(R,A,V),St.resetDefaultState(),U=-1,O=null,x.pop(),x.length>0?(S=x[x.length-1],T.setTextureUnits(S.state.textureUnits),Ae===!0&&Dt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?C=w[w.length-1]:C=null,L!==null&&L.renderEnd()};function Na(A,V,J,Y){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLightProbeGrid)S.pushLightProbeGrid(A);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||qt.intersectsSprite(A)){Y&&re.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);const Gt=bt.update(A),Rt=A.material;Rt.visible&&C.push(A,Gt,Rt,J,re.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||qt.intersectsObject(A))){const Gt=bt.update(A),Rt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),re.copy(A.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),re.copy(Gt.boundingSphere.center)),re.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(Rt)){const Yt=Gt.groups;for(let Mt=0,xe=Yt.length;Mt<xe;Mt++){const Te=Yt[Mt],ee=Rt[Te.materialIndex];ee&&ee.visible&&C.push(A,Gt,ee,J,re.z,Te)}}else Rt.visible&&C.push(A,Gt,Rt,J,re.z,null)}}const It=A.children;for(let Gt=0,Rt=It.length;Gt<Rt;Gt++)Na(It[Gt],V,J,Y)}function ze(A,V,J,Y){const{opaque:W,transmissive:It,transparent:Gt}=A;S.setupLightsView(J),Ae===!0&&Dt.setGlobalState(R.clippingPlanes,J),Y&&Pt.viewport(Z.copy(Y)),W.length>0&&Hs(W,V,J),It.length>0&&Hs(It,V,J),Gt.length>0&&Hs(Gt,V,J),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Fa(A,V,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){const ee=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new Jn(1,1,{generateMipmaps:!0,type:ee?ei:ti,minFilter:Rs,samples:Math.max(4,De.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}const It=S.state.transmissionRenderTarget[Y.id],Gt=Y.viewport||Z;It.setSize(Gt.z*R.transmissionResolutionScale,Gt.w*R.transmissionResolutionScale);const Rt=R.getRenderTarget(),Yt=R.getActiveCubeFace(),Mt=R.getActiveMipmapLevel();R.setRenderTarget(It),R.getClearColor(Q),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),Ge&&yt.render(J);const xe=R.toneMapping;R.toneMapping=Di;const Te=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),Ae===!0&&Dt.setGlobalState(R.clippingPlanes,Y),Hs(A,J,Y),T.updateMultisampleRenderTarget(It),T.updateRenderTargetMipmap(It),de.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let He=0,Oe=V.length;He<Oe;He++){const an=V[He],{object:Fe,geometry:hn,material:Ft,group:Je}=an;if(Ft.side===Ri&&Fe.layers.test(Y.layers)){const fe=Ft.side;Ft.side=qn,Ft.needsUpdate=!0,Dr(Fe,J,Y,hn,Ft,Je),Ft.side=fe,Ft.needsUpdate=!0,ee=!0}}ee===!0&&(T.updateMultisampleRenderTarget(It),T.updateRenderTargetMipmap(It))}R.setRenderTarget(Rt,Yt,Mt),R.setClearColor(Q,gt),Te!==void 0&&(Y.viewport=Te),R.toneMapping=xe}function Hs(A,V,J){const Y=V.isScene===!0?V.overrideMaterial:null;for(let W=0,It=A.length;W<It;W++){const Gt=A[W],{object:Rt,geometry:Yt,group:Mt}=Gt;let xe=Gt.material;xe.allowOverride===!0&&Y!==null&&(xe=Y),Rt.layers.test(J.layers)&&Dr(Rt,V,J,Yt,xe,Mt)}}function Dr(A,V,J,Y,W,It){A.onBeforeRender(R,V,J,Y,W,It),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(R,V,J,Y,A,It),W.transparent===!0&&W.side===Ri&&W.forceSinglePass===!1?(W.side=qn,W.needsUpdate=!0,R.renderBufferDirect(J,V,Y,W,A,It),W.side=ts,W.needsUpdate=!0,R.renderBufferDirect(J,V,Y,W,A,It),W.side=Ri):R.renderBufferDirect(J,V,Y,W,A,It),A.onAfterRender(R,V,J,Y,W,It)}function Ws(A,V,J){V.isScene!==!0&&(V=Ye);const Y=P.get(A),W=S.state.lights,It=S.state.shadowsArray,Gt=W.state.version,Rt=Et.getParameters(A,W.state,It,V,J,S.state.lightProbeGridArray),Yt=Et.getProgramCacheKey(Rt);let Mt=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;const xe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=k.get(A.envMap||Y.environment,xe),Y.envMapRotation=Y.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Mt===void 0&&(A.addEventListener("dispose",ln),Mt=new Map,Y.programs=Mt);let Te=Mt.get(Yt);if(Te!==void 0){if(Y.currentProgram===Te&&Y.lightsStateVersion===Gt)return ui(A,Rt),Te}else Rt.uniforms=Et.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,J,Rt),A.onBeforeCompile(Rt,R),Te=Et.acquireProgram(Rt,Yt),Mt.set(Yt,Te),Y.uniforms=Rt.uniforms;const ee=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ee.clippingPlanes=Dt.uniform),ui(A,Rt),Y.needsLights=Ba(A),Y.lightsStateVersion=Gt,Y.needsLights&&(ee.ambientLightColor.value=W.state.ambient,ee.lightProbe.value=W.state.probe,ee.directionalLights.value=W.state.directional,ee.directionalLightShadows.value=W.state.directionalShadow,ee.spotLights.value=W.state.spot,ee.spotLightShadows.value=W.state.spotShadow,ee.rectAreaLights.value=W.state.rectArea,ee.ltc_1.value=W.state.rectAreaLTC1,ee.ltc_2.value=W.state.rectAreaLTC2,ee.pointLights.value=W.state.point,ee.pointLightShadows.value=W.state.pointShadow,ee.hemisphereLights.value=W.state.hemi,ee.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ee.spotLightMatrix.value=W.state.spotLightMatrix,ee.spotLightMap.value=W.state.spotLightMap,ee.pointShadowMatrix.value=W.state.pointShadowMatrix),Y.lightProbeGrid=S.state.lightProbeGridArray.length>0,Y.currentProgram=Te,Y.uniformsList=null,Te}function ss(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=So.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function ui(A,V){const J=P.get(A);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function yi(A,V){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;_.setFromMatrixPosition(V.matrixWorld);for(let J=0,Y=A.length;J<Y;J++){const W=A[J];if(W.texture!==null&&W.boundingBox.containsPoint(_))return W}return null}function Xs(A,V,J,Y,W){V.isScene!==!0&&(V=Ye),T.resetTextureUnits();const It=V.fog,Gt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,Rt=N===null?R.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ie.workingColorSpace,Yt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Mt=k.get(Y.envMap||Gt,Yt),xe=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Te=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ee=!!J.morphAttributes.position,He=!!J.morphAttributes.normal,Oe=!!J.morphAttributes.color;let an=Di;Y.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(an=R.toneMapping);const Fe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,hn=Fe!==void 0?Fe.length:0,Ft=P.get(Y),Je=S.state.lights;if(Ae===!0&&(ie===!0||A!==O)){const $e=A===O&&Y.id===U;Dt.setState(Y,A,$e)}let fe=!1;Y.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Je.state.version||Ft.outputColorSpace!==Rt||W.isBatchedMesh&&Ft.batching===!1||!W.isBatchedMesh&&Ft.batching===!0||W.isBatchedMesh&&Ft.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ft.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ft.instancing===!1||!W.isInstancedMesh&&Ft.instancing===!0||W.isSkinnedMesh&&Ft.skinning===!1||!W.isSkinnedMesh&&Ft.skinning===!0||W.isInstancedMesh&&Ft.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ft.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ft.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ft.instancingMorph===!1&&W.morphTexture!==null||Ft.envMap!==Mt||Y.fog===!0&&Ft.fog!==It||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Dt.numPlanes||Ft.numIntersection!==Dt.numIntersection)||Ft.vertexAlphas!==xe||Ft.vertexTangents!==Te||Ft.morphTargets!==ee||Ft.morphNormals!==He||Ft.morphColors!==Oe||Ft.toneMapping!==an||Ft.morphTargetsCount!==hn||!!Ft.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(fe=!0):(fe=!0,Ft.__version=Y.version);let mn=Ft.currentProgram;fe===!0&&(mn=Ws(Y,V,W),L&&Y.isNodeMaterial&&L.onUpdateProgram(Y,mn,Ft));let ii=!1,Zn=!1,Fi=!1;const We=mn.getUniforms(),rn=Ft.uniforms;if(Pt.useProgram(mn.program)&&(ii=!0,Zn=!0,Fi=!0),Y.id!==U&&(U=Y.id,Zn=!0),Ft.needsLights){const $e=yi(S.state.lightProbeGridArray,W);Ft.lightProbeGrid!==$e&&(Ft.lightProbeGrid=$e,Zn=!0)}if(ii||O!==A){Pt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),We.setValue(F,"projectionMatrix",A.projectionMatrix),We.setValue(F,"viewMatrix",A.matrixWorldInverse);const di=We.map.cameraPosition;di!==void 0&&di.setValue(F,ne.setFromMatrixPosition(A.matrixWorld)),De.logarithmicDepthBuffer&&We.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&We.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),O!==A&&(O=A,Zn=!0,Fi=!0)}if(Ft.needsLights&&(Je.state.directionalShadowMap.length>0&&We.setValue(F,"directionalShadowMap",Je.state.directionalShadowMap,T),Je.state.spotShadowMap.length>0&&We.setValue(F,"spotShadowMap",Je.state.spotShadowMap,T),Je.state.pointShadowMap.length>0&&We.setValue(F,"pointShadowMap",Je.state.pointShadowMap,T)),W.isSkinnedMesh){We.setOptional(F,W,"bindMatrix"),We.setOptional(F,W,"bindMatrixInverse");const $e=W.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),We.setValue(F,"boneTexture",$e.boneTexture,T))}W.isBatchedMesh&&(We.setOptional(F,W,"batchingTexture"),We.setValue(F,"batchingTexture",W._matricesTexture,T),We.setOptional(F,W,"batchingIdTexture"),We.setValue(F,"batchingIdTexture",W._indirectTexture,T),We.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&We.setValue(F,"batchingColorTexture",W._colorsTexture,T));const si=J.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&he.update(W,J,mn),(Zn||Ft.receiveShadow!==W.receiveShadow)&&(Ft.receiveShadow=W.receiveShadow,We.setValue(F,"receiveShadow",W.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(rn.envMapIntensity.value=V.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=N1()),Zn){if(We.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ft.needsLights&&Si(rn,Fi),It&&Y.fog===!0&&it.refreshFogUniforms(rn,It),it.refreshMaterialUniforms(rn,Y,Ot,Lt,S.state.transmissionRenderTarget[A.id]),Ft.needsLights&&Ft.lightProbeGrid){const $e=Ft.lightProbeGrid;rn.probesSH.value=$e.texture,rn.probesMin.value.copy($e.boundingBox.min),rn.probesMax.value.copy($e.boundingBox.max),rn.probesResolution.value.copy($e.resolution)}So.upload(F,ss(Ft),rn,T)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(So.upload(F,ss(Ft),rn,T),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&We.setValue(F,"center",W.center),We.setValue(F,"modelViewMatrix",W.modelViewMatrix),We.setValue(F,"normalMatrix",W.normalMatrix),We.setValue(F,"modelMatrix",W.matrixWorld),Y.uniformsGroups!==void 0){const $e=Y.uniformsGroups;for(let di=0,Bi=$e.length;di<Bi;di++){const Oa=$e[di];at.update(Oa,mn),at.bind(Oa,mn)}}return mn}function Si(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Ba(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(A,V,J){const Y=P.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),P.get(A.texture).__webglTexture=V,P.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const J=P.get(A);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0};const jo=F.createFramebuffer();this.setRenderTarget=function(A,V=0,J=0){N=A,B=V,G=J;let Y=null,W=!1,It=!1;if(A){const Rt=P.get(A);if(Rt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(F.FRAMEBUFFER,Rt.__webglFramebuffer),Z.copy(A.viewport),tt.copy(A.scissor),et=A.scissorTest,Pt.viewport(Z),Pt.scissor(tt),Pt.setScissorTest(et),U=-1;return}else if(Rt.__webglFramebuffer===void 0)T.setupRenderTarget(A);else if(Rt.__hasExternalTextures)T.rebindTextures(A,P.get(A.texture).__webglTexture,P.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const xe=A.depthTexture;if(Rt.__boundDepthTexture!==xe){if(xe!==null&&P.has(xe)&&(A.width!==xe.image.width||A.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(A)}}const Yt=A.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(It=!0);const Mt=P.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Mt[V])?Y=Mt[V][J]:Y=Mt[V],W=!0):A.samples>0&&T.useMultisampledRTT(A)===!1?Y=P.get(A).__webglMultisampledFramebuffer:Array.isArray(Mt)?Y=Mt[J]:Y=Mt,Z.copy(A.viewport),tt.copy(A.scissor),et=A.scissorTest}else Z.copy(ht).multiplyScalar(Ot).floor(),tt.copy(Ht).multiplyScalar(Ot).floor(),et=kt;if(J!==0&&(Y=jo),Pt.bindFramebuffer(F.FRAMEBUFFER,Y)&&Pt.drawBuffers(A,Y),Pt.viewport(Z),Pt.scissor(tt),Pt.setScissorTest(et),W){const Rt=P.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,Rt.__webglTexture,J)}else if(It){const Rt=V;for(let Yt=0;Yt<A.textures.length;Yt++){const Mt=P.get(A.textures[Yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Yt,Mt.__webglTexture,J,Rt)}}else if(A!==null&&J!==0){const Rt=P.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rt.__webglTexture,J)}U=-1},this.readRenderTargetPixels=function(A,V,J,Y,W,It,Gt,Rt=0){if(!(A&&A.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=P.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Gt!==void 0&&(Yt=Yt[Gt]),Yt){Pt.bindFramebuffer(F.FRAMEBUFFER,Yt);try{const Mt=A.textures[Rt],xe=Mt.format,Te=Mt.type;if(A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Rt),!De.textureFormatReadable(xe)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Te)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Y&&J>=0&&J<=A.height-W&&F.readPixels(V,J,Y,W,z.convert(xe),z.convert(Te),It)}finally{const Mt=N!==null?P.get(N).__webglFramebuffer:null;Pt.bindFramebuffer(F.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(A,V,J,Y,W,It,Gt,Rt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=P.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Gt!==void 0&&(Yt=Yt[Gt]),Yt)if(V>=0&&V<=A.width-Y&&J>=0&&J<=A.height-W){Pt.bindFramebuffer(F.FRAMEBUFFER,Yt);const Mt=A.textures[Rt],xe=Mt.format,Te=Mt.type;if(A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Rt),!De.textureFormatReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ee),F.bufferData(F.PIXEL_PACK_BUFFER,It.byteLength,F.STREAM_READ),F.readPixels(V,J,Y,W,z.convert(xe),z.convert(Te),0);const He=N!==null?P.get(N).__webglFramebuffer:null;Pt.bindFramebuffer(F.FRAMEBUFFER,He);const Oe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Op(F,Oe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ee),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,It),F.deleteBuffer(ee),F.deleteSync(Oe),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,J=0){const Y=Math.pow(2,-J),W=Math.floor(A.image.width*Y),It=Math.floor(A.image.height*Y),Gt=V!==null?V.x:0,Rt=V!==null?V.y:0;T.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,Gt,Rt,W,It),Pt.unbindTexture()};const za=F.createFramebuffer(),Ur=F.createFramebuffer();this.copyTextureToTexture=function(A,V,J=null,Y=null,W=0,It=0){let Gt,Rt,Yt,Mt,xe,Te,ee,He,Oe;const an=A.isCompressedTexture?A.mipmaps[It]:A.image;if(J!==null)Gt=J.max.x-J.min.x,Rt=J.max.y-J.min.y,Yt=J.isBox3?J.max.z-J.min.z:1,Mt=J.min.x,xe=J.min.y,Te=J.isBox3?J.min.z:0;else{const rn=Math.pow(2,-W);Gt=Math.floor(an.width*rn),Rt=Math.floor(an.height*rn),A.isDataArrayTexture?Yt=an.depth:A.isData3DTexture?Yt=Math.floor(an.depth*rn):Yt=1,Mt=0,xe=0,Te=0}Y!==null?(ee=Y.x,He=Y.y,Oe=Y.z):(ee=0,He=0,Oe=0);const Fe=z.convert(V.format),hn=z.convert(V.type);let Ft;V.isData3DTexture?(T.setTexture3D(V,0),Ft=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(T.setTexture2DArray(V,0),Ft=F.TEXTURE_2D_ARRAY):(T.setTexture2D(V,0),Ft=F.TEXTURE_2D),Pt.activeTexture(F.TEXTURE0),Pt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),Pt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Pt.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const Je=Pt.getParameter(F.UNPACK_ROW_LENGTH),fe=Pt.getParameter(F.UNPACK_IMAGE_HEIGHT),mn=Pt.getParameter(F.UNPACK_SKIP_PIXELS),ii=Pt.getParameter(F.UNPACK_SKIP_ROWS),Zn=Pt.getParameter(F.UNPACK_SKIP_IMAGES);Pt.pixelStorei(F.UNPACK_ROW_LENGTH,an.width),Pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,an.height),Pt.pixelStorei(F.UNPACK_SKIP_PIXELS,Mt),Pt.pixelStorei(F.UNPACK_SKIP_ROWS,xe),Pt.pixelStorei(F.UNPACK_SKIP_IMAGES,Te);const Fi=A.isDataArrayTexture||A.isData3DTexture,We=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const rn=P.get(A),si=P.get(V),$e=P.get(rn.__renderTarget),di=P.get(si.__renderTarget);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,$e.__webglFramebuffer),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let Bi=0;Bi<Yt;Bi++)Fi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,P.get(A).__webglTexture,W,Te+Bi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,P.get(V).__webglTexture,It,Oe+Bi)),F.blitFramebuffer(Mt,xe,Gt,Rt,ee,He,Gt,Rt,F.DEPTH_BUFFER_BIT,F.NEAREST);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||P.has(A)){const rn=P.get(A),si=P.get(V);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,za),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ur);for(let $e=0;$e<Yt;$e++)Fi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rn.__webglTexture,W,Te+$e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,rn.__webglTexture,W),We?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,si.__webglTexture,It,Oe+$e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,si.__webglTexture,It),W!==0?F.blitFramebuffer(Mt,xe,Gt,Rt,ee,He,Gt,Rt,F.COLOR_BUFFER_BIT,F.NEAREST):We?F.copyTexSubImage3D(Ft,It,ee,He,Oe+$e,Mt,xe,Gt,Rt):F.copyTexSubImage2D(Ft,It,ee,He,Mt,xe,Gt,Rt);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else We?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Ft,It,ee,He,Oe,Gt,Rt,Yt,Fe,hn,an.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(Ft,It,ee,He,Oe,Gt,Rt,Yt,Fe,an.data):F.texSubImage3D(Ft,It,ee,He,Oe,Gt,Rt,Yt,Fe,hn,an):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,It,ee,He,Gt,Rt,Fe,hn,an.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,It,ee,He,an.width,an.height,Fe,an.data):F.texSubImage2D(F.TEXTURE_2D,It,ee,He,Gt,Rt,Fe,hn,an);Pt.pixelStorei(F.UNPACK_ROW_LENGTH,Je),Pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe),Pt.pixelStorei(F.UNPACK_SKIP_PIXELS,mn),Pt.pixelStorei(F.UNPACK_SKIP_ROWS,ii),Pt.pixelStorei(F.UNPACK_SKIP_IMAGES,Zn),It===0&&V.generateMipmaps&&F.generateMipmap(Ft),Pt.unbindTexture()},this.initRenderTarget=function(A){P.get(A).__webglFramebuffer===void 0&&T.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?T.setTextureCube(A,0):A.isData3DTexture?T.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?T.setTexture2DArray(A,0):T.setTexture2D(A,0),Pt.unbindTexture()},this.resetState=function(){B=0,G=0,N=null,Pt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}}const bo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ca{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const B1=new Dh(-1,1,1,-1,0,1);class z1 extends yn{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}}const O1=new z1;class Uh{constructor(t){this._mesh=new K(O1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,B1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class $c extends Ca{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof bn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Tr.clone(t.uniforms),this.material=new bn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Uh(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class dd extends Ca{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class V1 extends Ca{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class G1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Ct);this._width=n.width,this._height=n.height,e=new Jn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $c(bo),this.copyPass.material.blending=Li,this.timer=new O0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}dd!==void 0&&(r instanceof dd?n=!0:r instanceof V1&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class k1 extends Ca{constructor(t,e,n=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new se}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const H1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Sa extends Ca{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Ct(t.x,t.y):new Ct(256,256),this.clearColor=new se(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Jn(a,r,{type:ei}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Jn(a,r,{type:ei});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Jn(a,r,{type:ei});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}const o=H1;this.highPassUniforms=Tr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ct(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Tr.clone(bo.uniforms),this.blendMaterial=new bn({uniforms:this.copyUniforms,vertexShader:bo.vertexShader,fragmentShader:bo.fragmentShader,premultipliedAlpha:!0,blending:Zi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new se,this._oldClearAlpha=1,this._basic=new gi,this._fsQuad=new Uh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Ct(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Sa.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Sa.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new bn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ct(.5,.5)},direction:{value:new Ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new bn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Sa.BlurDirectionX=new Ct(1,0);Sa.BlurDirectionY=new Ct(0,1);const W1={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ct(1/1024,1/512)}},vertexShader:`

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

		}`},uo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class X1 extends Ca{constructor(){super(),this.isOutputPass=!0,this.uniforms=Tr.clone(uo.uniforms),this.material=new nf({name:uo.name,uniforms:this.uniforms,vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader}),this._fsQuad=new Uh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ie.getTransfer(this._outputColorSpace)===Xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ch?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===dh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===uh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class q1 extends Wd{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new Jt;t.deleteAttribute("uv");const e=new Be({side:qn}),n=new Be,i=new Lh(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const a=new K(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new Kd(t,n,6),o=new pn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);const l=new K(t,ua(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new K(t,ua(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new K(t,ua(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new K(t,ua(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const d=new K(t,ua(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new K(t,ua(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ua(s){return new P0({color:0,emissive:16777215,emissiveIntensity:s})}function In(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function _n(s,t){const e=In(t),n=s-1,i=new Float32Array(s*s);for(let a=0;a<i.length;a++)i[a]=e();return(a,r,o=5,l=4)=>{let c=0,h=.5,u=0,d=l;for(let f=0;f<o;f++){let g=a*d,M=r*d;g-=Math.floor(g/s)*s,M-=Math.floor(M/s)*s;const p=g|0,m=M|0,v=g-p,b=M-m,_=v*v*(3-2*v),C=b*b*(3-2*b),S=p&n,w=(m&n)*s,x=p+1&n,E=(m+1&n)*s,R=i[w+S],I=i[w+x],L=i[E+S],B=i[E+x];c+=((R+(I-R)*_)*(1-C)+(L+(B-L)*_)*C)*h,u+=h,h*=.5,d*=2}return c/u}}function Yn(s,t,e=5,n=4,i=1,a=1,r=0,o=0){const l=new Float32Array(s*s),c=1/s;for(let h=0;h<s;h++){const u=h*c*a+o,d=h*s;for(let f=0;f<s;f++)l[d+f]=t(f*c*i+r,u,e,n)}return l}function ve(s,t=!0,e=1,n=1){const i=new xs(s);return i.wrapS=Mr,i.wrapT=Mr,i.repeat.set(e,n),i.anisotropy=8,i.colorSpace=t?Sn:Yi,i.needsUpdate=!0,i}function vs(s,t=2.6){const e=s.width,n=s.height,a=s.getContext("2d").getImageData(0,0,e,n).data,r=document.createElement("canvas");r.width=e,r.height=n;const o=r.getContext("2d"),l=o.createImageData(e,n),c=l.data,h=t/255;for(let u=0;u<n;u++){const d=(u===0?n-1:u-1)*e,f=u*e,g=(u===n-1?0:u+1)*e;for(let M=0;M<e;M++){const p=M===0?e-1:M-1,m=M===e-1?0:M+1,v=a[d+p<<2],b=a[d+M<<2],_=a[d+m<<2],C=a[f+p<<2],S=a[f+m<<2],w=a[g+p<<2],x=a[g+M<<2],E=a[g+m<<2];let R=-(_+2*S+E-(v+2*C+w))*h,I=(w+2*x+E-(v+2*b+_))*h;const L=1/Math.sqrt(R*R+I*I+1);R*=L,I*=L;const B=f+M<<2;c[B]=R*127.5+127.5|0,c[B+1]=I*127.5+127.5|0,c[B+2]=L*127.5+127.5|0,c[B+3]=255}}return o.putImageData(l,0,0),r}function Nh(s,t,e,n,i,a,r=.55){const o=(l,c,h,u,d,f,g)=>{const p=Math.max(8,Math.floor(u/2.6)),m=[];let v=l,b=c,_=h,C=(i()-.5)*.08;for(let S=0;S<=p;S++){const w=S/p;m.push({x:v,y:b,w:Math.max(.25,d*Math.pow(1-w,1.35)),t:w}),C+=(i()-.5)*.05,C*=.92;const x=i()<.045?(i()-.5)*.72:(i()-.5)*.22;_+=C+x,v+=Math.cos(_)*(2.6*(.75+i()*.55)),b+=Math.sin(_)*(2.6*(.75+i()*.55)),g===0&&w>.16&&w<.72&&i()<.018&&o(v,b,_+(i()<.5?1:-1)*(.35+i()*.55),u*(.25+i()*.3),Math.max(.45,d*(1-w)*.72),f*.78,1)}s.save(),s.lineCap="round",s.lineJoin="round";for(let S=0;S<m.length-1;S++){const w=m[S],x=m[S+1],E=Math.sin((1-w.t)*Math.PI*.5);s.strokeStyle=`rgba(18, 17, 15, ${(.22*E).toFixed(3)})`,s.lineWidth=w.w*2.2+.6,s.beginPath(),s.moveTo(w.x,w.y),s.lineTo(x.x,x.y),s.stroke()}s.restore(),s.save(),s.lineCap="round",s.lineJoin="round";for(let S=0;S<m.length-1;S++){const w=m[S],x=m[S+1],E=Math.pow(1-w.t,.7),R=.65+.35*Math.sin(S*.7+g*3);s.strokeStyle=`rgba(26, 24, 20, ${(f*E*R).toFixed(3)})`,s.lineWidth=w.w,s.beginPath(),s.moveTo(w.x,w.y),s.lineTo(x.x,x.y),s.stroke()}s.restore(),t.save(),t.lineCap="round",t.lineJoin="round";for(let S=0;S<m.length-1;S++){const w=m[S],x=m[S+1],E=1-w.t;t.strokeStyle=`rgba(18, 18, 18, ${(.72*E).toFixed(3)})`,t.lineWidth=Math.max(.5,w.w*1.05),t.beginPath(),t.moveTo(w.x,w.y),t.lineTo(x.x,x.y),t.stroke()}t.restore()};for(let l=0;l<a;l++){const c=l%3,h=c===0?i()<.5?512:8:i()*e,u=c===1?i()<.5?512:8:i()*n*.85,d=c===0?(h<e*.5?0:Math.PI)+(i()-.5)*1.1:Math.PI*.5+(i()-.5)*1.2;o(h,u,d,120+i()*210,1.35+i()*1.25,.36+i()*r,0)}}function en(s,t,e,n,i,a,r,o,l,c=1){s.save();for(let h=0;h<i;h++){const u=n()*t,d=n()*e,f=18+n()*(t*.12),g=(24+n()*(e*.2))*c,M=Math.max(f,g),p=s.createRadialGradient(u,d,2,u,d,M);p.addColorStop(0,`rgba(${a},${r},${o},${(.14+n()*l).toFixed(3)})`),p.addColorStop(.58,`rgba(${a},${r},${o},${(n()*l*.42).toFixed(3)})`),p.addColorStop(1,`rgba(${a},${r},${o},0)`),s.fillStyle=p,s.save(),s.translate(u,d),s.scale(f/M,g/M),s.beginPath(),s.arc(0,0,M,0,Math.PI*2),s.fill(),s.restore()}s.restore()}function $n(s,t,e,n){const i=e|0,a=n|0,r=e-i,o=n-a,l=t-1,c=i+1&l,h=(a+1&l)*t,u=(a&l)*t,d=s[u+(i&l)],f=s[u+c],g=s[h+(i&l)],M=s[h+c];return d+(f-d)*r+(g+(M-g)*r-(d+(f-d)*r))*o}const Wl=new Map;function dn(s,t){return Wl.has(s)||Wl.set(s,t()),Wl.get(s)}function Fh(){return dn("walls",Y1)}function Y1(){const t=In(4041),e=_n(128,1337),n=_n(128,9913),i=_n(64,3307),a=Yn(256,e,5,4),r=Yn(256,n,4,16),o=Yn(256,i,4,5,1,1,.17,.09),l=document.createElement("canvas"),c=document.createElement("canvas"),h=document.createElement("canvas");l.width=c.width=h.width=1024,l.height=c.height=h.height=1024;const u=l.getContext("2d"),d=c.getContext("2d"),f=h.getContext("2d"),g=u.createImageData(1024,1024),M=d.createImageData(1024,1024),p=f.createImageData(1024,1024);for(let N=0;N<1024;N++){const U=N/1024,O=U>.565,Z=U>.548&&U<=.565,tt=U>.92,et=N*.25;for(let Q=0;Q<1024;Q++){const gt=Q*.25,dt=$n(a,256,gt,et),Lt=$n(r,256,gt,et),Ot=$n(o,256,gt,et),$=Math.sin(Q*12.9898+N*78.233)*43758.5453%1,ft=($-Math.floor($))*2-1,ht=(N*1024+Q)*4,Ht=.72+.36*dt;let kt=(44+dt*24+Lt*14+ft*4)*Ht,qt=(44+dt*23+Lt*13+ft*4)*Ht,Ae=(41+dt*20+Lt*11+ft*3)*Ht,ie=132+dt*72+Lt*36+ft*10,be=218+dt*24-Lt*14;if(Z)Ot>.32&&(kt=30+Lt*12+ft*3,qt=29+Lt*11+ft*3,Ae=26+Lt*10+ft*2,ie=158+Lt*22,be=165+Lt*34);else if(O&&!tt){const de=Ot,De=de>=.34&&de<.375;de<.34||U>.85&&dt<.56?(kt*=.68,qt*=.68,Ae*=.7,ie=90+Lt*42+ft*12,be=238):(kt=(36+dt*18+Lt*10+ft*3)*Ht,qt=(42+dt*19+Lt*11+ft*3)*Ht,Ae=(36+dt*15+Lt*9+ft*2)*Ht,ie=178+Lt*22+ft*4,be=128+dt*48+(de<.42?32:0),De&&(kt+=13,qt+=12,Ae+=10,ie+=26))}else tt&&(kt*=.55,qt*=.54,Ae*=.52,be=232);const ne=Math.min(1,U/.2),re=Math.min(1,(1-U)/.24),Ye=.42+.58*Math.min(ne,re);kt*=Ye,qt*=Ye,Ae*=Ye;const Ge=Math.min(Q%512,512-Q%512),on=Math.min(N%512,512-N%512);if(Ge<6||U<.55&&on<4){const de=Math.min(Ge/6,on/4),De=.42+.58*de;kt*=De,qt*=De,Ae*=De,ie*=.35+.65*de,be=244}g.data[ht]=Math.max(0,Math.min(255,kt)),g.data[ht+1]=Math.max(0,Math.min(255,qt)),g.data[ht+2]=Math.max(0,Math.min(255,Ae)),g.data[ht+3]=255;const F=Math.max(0,Math.min(255,ie));M.data[ht]=M.data[ht+1]=M.data[ht+2]=F,M.data[ht+3]=255;const tn=Math.max(0,Math.min(255,be));p.data[ht]=p.data[ht+1]=p.data[ht+2]=tn,p.data[ht+3]=255}}u.putImageData(g,0,0),d.putImageData(M,0,0),f.putImageData(p,0,0);const m=[[128,190],[384,190],[640,190],[896,190],[128,440],[384,440],[640,440],[896,440],[128,720],[384,720],[640,720],[896,720],[256,315],[768,315],[256,865],[768,865]];for(let N=0;N<m.length;N++){const[U,O]=m[N],Z=t()*Math.PI,tt=N%3===0,et=u.createRadialGradient(U,O,3,U,O,19);et.addColorStop(0,"rgba(58, 30, 16, 0.58)"),et.addColorStop(.55,"rgba(66, 36, 18, 0.24)"),et.addColorStop(1,"rgba(66, 36, 18, 0)"),u.fillStyle=et,u.beginPath(),u.arc(U,O,19,0,Math.PI*2),u.fill();const Q=u.createLinearGradient(0,O+4,0,O+58+t()*34);Q.addColorStop(0,"rgba(62, 32, 16, 0.42)"),Q.addColorStop(1,"rgba(62, 32, 16, 0)"),u.fillStyle=Q,u.fillRect(U-2.5,O+4,5,58+t()*34),u.fillStyle="rgba(10, 9, 8, 0.72)",u.beginPath(),u.arc(U+1.5,O+2.2,9.5,0,Math.PI*2),u.fill();const gt=u.createLinearGradient(U-8,O-8,U+8,O+8);if(gt.addColorStop(0,"#3e3b36"),gt.addColorStop(.5,"#2b2925"),gt.addColorStop(1,"#1a1917"),u.fillStyle=gt,u.beginPath(),u.arc(U,O,8.8,0,Math.PI*2),u.fill(),f.fillStyle="rgb(188, 188, 188)",f.beginPath(),f.arc(U,O,8.8,0,Math.PI*2),f.fill(),d.fillStyle="rgb(200, 200, 200)",d.beginPath(),d.arc(U,O,9,0,Math.PI*2),d.fill(),u.save(),u.translate(U,O),u.rotate(Z),d.save(),d.translate(U,O),d.rotate(Z),tt){u.fillStyle="#383530",u.beginPath();for(let dt=0;dt<6;dt++){const Lt=dt/6*Math.PI*2;dt===0?u.moveTo(Math.cos(Lt)*5.8,Math.sin(Lt)*5.8):u.lineTo(Math.cos(Lt)*5.8,Math.sin(Lt)*5.8)}u.closePath(),u.fill(),u.strokeStyle="rgba(18, 16, 14, 0.75)",u.lineWidth=1,u.stroke(),d.fillStyle="rgb(225, 225, 225)",d.beginPath();for(let dt=0;dt<6;dt++){const Lt=dt/6*Math.PI*2;dt===0?d.moveTo(Math.cos(Lt)*5.8,Math.sin(Lt)*5.8):d.lineTo(Math.cos(Lt)*5.8,Math.sin(Lt)*5.8)}d.closePath(),d.fill()}else{const dt=u.createRadialGradient(-1.5,-1.5,.5,0,0,6);dt.addColorStop(0,"#4a4741"),dt.addColorStop(1,"#201e1c"),u.fillStyle=dt,u.beginPath(),u.arc(0,0,5.8,0,Math.PI*2),u.fill(),d.fillStyle="rgb(222, 222, 222)",d.beginPath(),d.arc(0,0,5.8,0,Math.PI*2),d.fill(),u.fillStyle="rgba(14, 13, 12, 0.9)",d.fillStyle="rgb(28, 28, 28)",u.fillRect(-4.6,-1,9.2,2),d.fillRect(-4.6,-1,9.2,2),N%2===0&&(u.fillRect(-1,-4.6,2,9.2),d.fillRect(-1,-4.6,2,9.2))}u.restore(),d.restore()}en(u,1024,1024,t,24,22,20,17,.32,1.5),en(u,1024,1024,t,14,68,38,18,.22,1.7),en(u,1024,1024,t,12,28,38,25,.24,1.2),en(u,1024,1024,t,10,132,128,118,.13,1.3),en(f,1024,1024,t,16,48,48,48,.42,1.4),Nh(u,d,1024,1024,t,3,.46);const v=vs(c,3.1),b=new Be({map:ve(l,!0,1,1),normalMap:ve(v,!1,1,1),normalScale:new Ct(1.05,1.05),roughnessMap:ve(h,!1,1,1),roughness:.94,metalness:.04}),_=document.createElement("canvas");_.width=_.height=1024;const C=_.getContext("2d");C.drawImage(l,0,0);const S=document.createElement("canvas");S.width=S.height=1024;const w=S.getContext("2d");w.save(),w.translate(1024*.5,1024*.36),w.rotate(-.022),w.fillStyle="rgba(148, 132, 92, 0.72)",w.font='bold 112px "Courier New", Consolas, monospace',w.textAlign="center",w.textBaseline="middle",w.fillText("Б-4",0,-18),w.fillStyle="rgba(132, 122, 102, 0.65)",w.font='bold 38px "Courier New", Consolas, monospace',w.fillText("сек. II",0,56),w.fillStyle="rgba(118, 52, 42, 0.58)",w.fillRect(-130,22,260,7),w.globalCompositeOperation="destination-out",w.fillStyle="rgba(0,0,0,1)",w.fillRect(-122,-78,8,140),w.fillRect(-52,-78,7,140),w.fillRect(36,-78,8,140),w.fillRect(102,-78,6,140),w.fillRect(-170,-24,340,5);for(let N=0;N<650;N++){const U=(t()-.5)*340,O=(t()-.5)*180,Z=1+t()*5.5;w.globalAlpha=.25+t()*.65,w.beginPath(),w.arc(U,O,Z,0,Math.PI*2),w.fill()}w.restore(),w.save();for(const N of[-88,-14,62]){const U=w.createLinearGradient(0,378.88,0,491.52);U.addColorStop(0,"rgba(130, 114, 78, 0.32)"),U.addColorStop(1,"rgba(130, 114, 78, 0)"),w.fillStyle=U,w.fillRect(1024*.5+N,1024*.37,3+t()*4,1024*.11)}w.restore(),C.save(),C.globalAlpha=.54,C.drawImage(S,0,0),C.restore(),en(C,1024,1024,t,8,22,20,17,.28,1.4);const x=new Be({map:ve(_,!0,1,1),normalMap:b.normalMap,normalScale:b.normalScale,roughnessMap:b.roughnessMap,roughness:.94,metalness:.04}),E=document.createElement("canvas");E.width=E.height=1024;const R=E.getContext("2d");R.save(),R.translate(1024,0),R.scale(-1,1),R.drawImage(l,0,0),R.restore(),en(R,1024,1024,t,18,28,30,26,.34,1.3),en(R,1024,1024,t,10,20,18,16,.32,1.6);const I=new Be({map:ve(E,!0,1,1),normalMap:b.normalMap,normalScale:b.normalScale,roughnessMap:b.roughnessMap,roughness:.94,metalness:.04}),L=document.createElement("canvas");L.width=L.height=1024;const B=L.getContext("2d");B.drawImage(l,0,0),B.fillStyle="rgba(30, 34, 29, 0.82)",B.fillRect(0,1024*.568,1024,1024*.35),en(B,1024,1024,t,24,34,38,32,.28,1.4),en(B,1024,1024,t,14,16,15,13,.36,1.2);const G=new Be({map:ve(L,!0,1,1),normalMap:b.normalMap,normalScale:b.normalScale,roughnessMap:b.roughnessMap,roughness:.94,metalness:.04});return{wallMat:b,wallAltMat:I,wallCleanMat:G,wallStencilMat:x}}function pf(){return dn("floor",$1)}function $1(){const t=In(7719),e=_n(128,2203),n=_n(128,5501),i=Yn(256,e,5,4),a=Yn(256,n,4,18),r=Yn(256,e,4,4,.85,.85,.4,.2),o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");o.width=l.width=c.width=1024,o.height=l.height=c.height=1024;const h=o.getContext("2d"),u=l.getContext("2d"),d=c.getContext("2d"),f=h.createImageData(1024,1024),g=u.createImageData(1024,1024),M=d.createImageData(1024,1024),p=256;for(let v=0;v<1024;v++){const b=v/p|0,_=v%p,C=Math.min(_,p-_),S=v*.25;for(let w=0;w<1024;w++){const x=w*.25,E=$n(i,256,x,S),R=$n(a,256,x,S),I=$n(r,256,x,S),L=Math.sin(w*19.19+v*47.73)*28411.13%1,B=(L-Math.floor(L))*2-1,N=((w/p|0)*17+b*31)%21-10,U=w%p,O=Math.min(U,p-U,C),Z=O<7,tt=O>=7&&O<13,et=(v*1024+w)*4;let Q=56+E*30+R*18+N*1.15+B*4,gt=55+E*28+R*16+N*.95+B*4,dt=50+E*24+R*14+N*.75+B*3,Lt=162+E*48+R*32+B*9,Ot=152+E*64-R*22;if(I<.36){const $=(.36-I)/.36;Q*=1-$*.36,gt*=1-$*.34,dt*=1-$*.32,Ot=24+(1-$)*95}if(tt){const $=(O-7)/6;Lt*=.65+.35*$,Q*=.82+.18*$,gt*=.82+.18*$,dt*=.82+.18*$}Z&&(Q=18+R*18,gt=17+R*16,dt=15+R*14,Lt=26+R*24,Ot=242),f.data[et]=Math.max(0,Math.min(255,Q)),f.data[et+1]=Math.max(0,Math.min(255,gt)),f.data[et+2]=Math.max(0,Math.min(255,dt)),f.data[et+3]=255,g.data[et]=g.data[et+1]=g.data[et+2]=Math.max(0,Math.min(255,Lt)),g.data[et+3]=255,M.data[et]=M.data[et+1]=M.data[et+2]=Math.max(0,Math.min(255,Ot)),M.data[et+3]=255}}h.putImageData(f,0,0),u.putImageData(g,0,0),d.putImageData(M,0,0);for(let v=0;v<420;v++){const b=t()*1024,_=t()*1024,C=1+t()*3.2,S=35+Math.floor(t()*55);h.fillStyle=`rgb(${S},${S-2},${S-5})`,h.beginPath(),h.arc(b,_,C,0,Math.PI*2),h.fill(),u.fillStyle="rgb(245,245,245)",u.beginPath(),u.arc(b,_,C,0,Math.PI*2),u.fill()}en(h,1024,1024,t,22,18,16,14,.36,.9),en(h,1024,1024,t,10,64,34,18,.24,1),Nh(h,u,1024,1024,t,4,.44);const m=vs(l,3.3);return new Be({map:ve(o,!0,1,1),normalMap:ve(m,!1,1,1),normalScale:new Ct(1,1),roughnessMap:ve(c,!1,1,1),roughness:.88,metalness:.16})}function mf(){return dn("ceiling",Z1)}function Z1(){const t=In(9081),e=_n(128,6103),n=_n(128,1117),i=Yn(128,e,4,4),a=Yn(128,n,4,18),r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas");r.width=o.width=l.width=512,r.height=o.height=l.height=512;const c=r.getContext("2d"),h=o.getContext("2d"),u=l.getContext("2d"),d=c.createImageData(512,512),f=h.createImageData(512,512),g=u.createImageData(512,512),M=128;for(let p=0;p<512;p++){const m=p%M,v=p*.25,b=p/M|0;for(let _=0;_<512;_++){const C=_%M,S=_*.25,w=_/M|0,x=$n(i,128,S,v),E=$n(a,128,S,v),R=Math.sin(_*17.3+p*53.7)*24113.19%1,I=(R-Math.floor(R))*2-1,L=(w*13+b*29)%15-7,B=Math.min(C,M-C,m,M-m),G=B<5,N=B>=5&&B<8,U=(p*512+_)*4,O=I>.62?-14:0;let Z=46+x*24+E*14+L+O,tt=45+x*22+E*13+L+O,et=41+x*19+E*11+L*.8+O,Q=152+E*42+O*3,gt=228+x*20;N?(Z*=.72,tt*=.72,et*=.72,Q=92):G&&(Z=26+E*10,tt=26+E*9,et=24+E*9,Q=180,gt=212+E*18),d.data[U]=Math.max(0,Math.min(255,Z)),d.data[U+1]=Math.max(0,Math.min(255,tt)),d.data[U+2]=Math.max(0,Math.min(255,et)),d.data[U+3]=255,f.data[U]=f.data[U+1]=f.data[U+2]=Math.max(0,Math.min(255,Q)),f.data[U+3]=255,g.data[U]=g.data[U+1]=g.data[U+2]=Math.max(0,Math.min(255,gt)),g.data[U+3]=255}}c.putImageData(d,0,0),h.putImageData(f,0,0),u.putImageData(g,0,0);for(let p=0;p<8;p++){const m=t()*512,v=t()*512,b=28+t()*68,_=c.createRadialGradient(m,v,6,m,v,b);_.addColorStop(0,"rgba(34, 24, 14, 0.36)"),_.addColorStop(.75,"rgba(54, 38, 22, 0.24)"),_.addColorStop(.92,"rgba(66, 48, 28, 0.38)"),_.addColorStop(1,"rgba(66, 48, 28, 0)"),c.fillStyle=_,c.beginPath(),c.arc(m,v,b,0,Math.PI*2),c.fill()}return en(c,512,512,t,18,14,13,12,.38,1),Nh(c,h,512,512,t,2,.36),new Be({map:ve(r,!0,1,1),normalMap:ve(vs(o,2.5),!1,1,1),normalScale:new Ct(.95,.95),roughnessMap:ve(l,!1,1,1),roughness:.94,metalness:.04,envMapIntensity:.14})}function gf(){return dn("lampHousing",()=>{const e=In(4813),n=_n(64,4801),i=Yn(128,n,4,5),a=document.createElement("canvas"),r=document.createElement("canvas"),o=document.createElement("canvas");a.width=r.width=o.width=512,a.height=r.height=o.height=256;const l=a.getContext("2d"),c=r.getContext("2d"),h=o.getContext("2d"),u=l.createImageData(512,256),d=c.createImageData(512,256),f=h.createImageData(512,256);for(let g=0;g<256;g++){const M=g/256*128,p=g/256,m=Math.max(0,1-Math.min(p,1-p)/.18);for(let v=0;v<512;v++){const b=v/512*128,_=$n(i,128,b,M),C=v/512,S=Math.max(0,1-Math.min(C,1-C)/.22),w=_+m*.4>.78;let x=64+_*24-S*26,E=65+_*23-S*28,R=60+_*20-S*28,I=160+_*35,L=110+_*48+S*65;w&&(x=66+_*28,E=34+_*16,R=20+_*10,I=120+_*30,L=215);const B=(g*512+v)*4;u.data[B]=Math.max(0,Math.min(255,x)),u.data[B+1]=Math.max(0,Math.min(255,E)),u.data[B+2]=Math.max(0,Math.min(255,R)),u.data[B+3]=255,d.data[B]=d.data[B+1]=d.data[B+2]=Math.min(255,I),d.data[B+3]=255,f.data[B]=f.data[B+1]=f.data[B+2]=Math.min(255,L),f.data[B+3]=255}}l.putImageData(u,0,0),c.putImageData(d,0,0),h.putImageData(f,0,0),l.fillStyle="rgba(12, 11, 10, 0.8)",c.fillStyle="rgb(20, 20, 20)";for(let g=0;g<6;g++)l.fillRect(60+g*22,256*.2,8,256*.22),c.fillRect(60+g*22,256*.2,8,256*.22),l.fillRect(332+g*22,256*.2,8,256*.22),c.fillRect(332+g*22,256*.2,8,256*.22);return en(l,512,256,e,10,18,16,13,.34,1),new Be({map:ve(a,!0,1,1),normalMap:ve(vs(r,2.2),!1,1,1),normalScale:new Ct(.85,.85),roughnessMap:ve(o,!1,1,1),roughness:.65,metalness:.72})})}function K1(s){return new bn({uniforms:{uColor:{value:new se(s)},uPower:{value:1},uTime:{value:0},uPhase:{value:Math.random()*50}},vertexShader:`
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
    `})}function To(s=[68,66,62]){const t=`metal_${s.join("_")}`;return dn(t,()=>{const e=dn("metal_base_textures",()=>J1());return new Be({map:e.map,normalMap:e.normalMap,normalScale:new Ct(.45,.45),roughnessMap:e.roughnessMap,metalnessMap:e.metalnessMap,roughness:.9,metalness:.62,envMapIntensity:.25,color:new se(s[0]/72,s[1]/70,s[2]/65)})})}function J1(){const t=In(3191),e=_n(64,4447),n=_n(64,7211),i=_n(64,9127),a=[62,60,56],r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");r.width=o.width=l.width=c.width=512,r.height=o.height=l.height=c.height=512;const h=r.getContext("2d"),u=o.getContext("2d"),d=l.getContext("2d"),f=c.getContext("2d"),g=h.createImageData(512,512),M=u.createImageData(512,512),p=d.createImageData(512,512),m=f.createImageData(512,512),v=Yn(128,e,5,3),b=Yn(128,n,4,9),_=Yn(128,i,3,6);for(let C=0;C<512;C++){const S=C*.25;for(let w=0;w<512;w++){const x=w*.25,E=$n(v,128,x,S),R=$n(b,128,x,S),I=$n(_,128,x,S),L=(C*512+w)*4,B=E+(R-.5)*.14-.6,G=B>0?Math.min(1,B/.24):0,N=G>.2?Math.max(0,(I-.44)*1.1)*G:0,U=1-N*.26,O=(a[0]*(.8+E*.28+R*.08)+G*24)*U,Z=(a[1]*(.8+E*.28+R*.08)+G*6)*U,tt=(a[2]*(.8+E*.28+R*.07)-G*8)*U,et=148+(R-.5)*14-G*34-N*22,Q=112+R*28+G*96,gt=186-G*124;g.data[L]=Math.max(0,Math.min(255,O)),g.data[L+1]=Math.max(0,Math.min(255,Z)),g.data[L+2]=Math.max(0,Math.min(255,tt)),g.data[L+3]=255;const dt=Math.max(0,Math.min(255,et));M.data[L]=M.data[L+1]=M.data[L+2]=dt,M.data[L+3]=255;const Lt=Math.max(0,Math.min(255,Q));p.data[L]=p.data[L+1]=p.data[L+2]=Lt,p.data[L+3]=255;const Ot=Math.max(0,Math.min(255,gt));m.data[L]=m.data[L+1]=m.data[L+2]=Ot,m.data[L+3]=255}}h.putImageData(g,0,0),u.putImageData(M,0,0),d.putImageData(p,0,0),f.putImageData(m,0,0);for(let C=0;C<20;C++){const S=t()*512,w=t()*512,x=14+t()*64,E=(t()-.5)*2.2,R=S+Math.cos(E)*x,I=w+Math.sin(E)*x,L=.7+t()*.8;h.strokeStyle="rgba(118,114,106,0.18)",h.lineWidth=L,h.beginPath(),h.moveTo(S,w),h.lineTo(R,I),h.stroke(),u.strokeStyle="rgba(105,105,105,0.45)",u.lineWidth=L,u.beginPath(),u.moveTo(S,w),u.lineTo(R,I),u.stroke(),d.strokeStyle="rgba(72,72,72,0.45)",d.lineWidth=L,d.beginPath(),d.moveTo(S,w),d.lineTo(R,I),d.stroke()}return{map:ve(r,!0,1,1),normalMap:ve(vs(o,1.6),!1,1,1),roughnessMap:ve(l,!1,1,1),metalnessMap:ve(c,!1,1,1)}}function pa(s=0){const t=s%3;return dn(`wood_${t}`,()=>j1(t))}function j1(s=0){const e=In(8821+s*1337),n=_n(96,8821+s*409),i=_n(96,3319+s*701),a=[{base:[60,50,39],paint:null,stencil:"Б-4 / ГРУЗ",sub:"28 кг",stencilCol:"rgba(18, 16, 14, 0.52)"},{base:[50,43,35],paint:null,stencil:"ВЕРХ ↑",sub:"Сек. II",stencilCol:"rgba(116, 34, 28, 0.58)"},{base:[56,48,38],paint:[45,50,40],stencil:"С-14 / 07",sub:"ИНВ.",stencilCol:"rgba(176, 166, 138, 0.44)"}],r=a[s]||a[0],o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");o.width=l.width=c.width=512,o.height=l.height=c.height=512;const h=o.getContext("2d"),u=l.getContext("2d"),d=c.getContext("2d"),f=h.createImageData(512,512),g=u.createImageData(512,512),M=d.createImageData(512,512),p=s===1?5:4,m=512/p,v=Array.from({length:p},()=>({tint:(e()-.5)*16,offsetX:e()*3.1,offsetY:e()*3.1,freq:.22+e()*.16}));for(let C=0;C<512;C++){const S=C/512,w=.56+.44*Math.min(1,(1-S)/.34),x=.78+.22*Math.min(1,S/.14),E=Math.min(w,x);for(let R=0;R<512;R++){const I=Math.min(p-1,Math.floor(R/m)),L=v[I],B=R-I*m,G=R/512,N=n(G*1.4+L.offsetX,S*.45+L.offsetY,4,4)*10.5,U=Math.sin((B+N)*L.freq)*.5+.5,O=i(G*10+L.offsetX,S*.65+L.offsetY,3,6),Z=n(G*1.8+.4,S*1.8+.9,4,3),tt=i(G*26+L.offsetY,S*1.1,2,8),et=Math.min(B,m-B),Q=et<2.8,gt=et>=2.8&&et<8.5,dt=(C*512+R)*4,Lt=(.76+.3*Z)*E;let Ot=(r.base[0]+L.tint+U*13+O*12+tt*5)*Lt,$=(r.base[1]+L.tint*.8+U*10+O*9+tt*4)*Lt,ft=(r.base[2]+L.tint*.6+U*7+O*7+tt*3)*Lt,ht=132+U*24+O*36+tt*14,Ht=204+(1-U)*28+(1-O)*16-(S>.78?24:0);if(r.paint){const kt=Math.min(G,1-G,S,1-S);Z>.3&&kt>.04&&et>6&&(Ot=(r.paint[0]+L.tint*.5+O*10+Z*14)*E,$=(r.paint[1]+L.tint*.5+O*11+Z*14)*E,ft=(r.paint[2]+L.tint*.4+O*8+Z*10)*E,ht+=18,Ht=166+(1-Z)*42)}if(gt){const kt=(et-2.8)/5.7;Ot*=.68+.32*kt,$*=.68+.32*kt,ft*=.68+.32*kt,ht*=.64+.36*kt}Q&&(Ot=18,$=15,ft=12,ht=34,Ht=242),f.data[dt]=Math.max(0,Math.min(255,Ot)),f.data[dt+1]=Math.max(0,Math.min(255,$)),f.data[dt+2]=Math.max(0,Math.min(255,ft)),f.data[dt+3]=255,g.data[dt]=g.data[dt+1]=g.data[dt+2]=Math.max(0,Math.min(255,ht)),g.data[dt+3]=255,M.data[dt]=M.data[dt+1]=M.data[dt+2]=Math.max(0,Math.min(255,Ht)),M.data[dt+3]=255}}h.putImageData(f,0,0),u.putImageData(g,0,0),d.putImageData(M,0,0);for(let C=0;C<8;C++){const S=22+e()*468,w=46+e()*420,x=4+e()*5,E=9+e()*12,R=h.createRadialGradient(S,w,1,S,w,E);R.addColorStop(0,"rgba(20, 14, 10, 0.85)"),R.addColorStop(.55,"rgba(42, 30, 20, 0.45)"),R.addColorStop(1,"rgba(42, 30, 20, 0)"),h.save(),h.translate(S,w),h.scale(x/E,1),h.fillStyle=R,h.beginPath(),h.arc(0,0,E,0,Math.PI*2),h.fill(),h.restore()}en(h,512,512,e,18,16,14,10,.42,1.45),en(d,512,512,e,10,44,44,44,.36,1.2);const b=document.createElement("canvas");b.width=b.height=512;const _=b.getContext("2d");_.save(),_.translate(512*.5+(e()-.5)*32,512*(s===1?.34:.46)+(e()-.5)*18),_.rotate((e()-.5)*.05),_.font='bold 52px "Courier New", Consolas, monospace',_.textAlign="center",_.textBaseline="middle",_.fillStyle=r.stencilCol,_.fillText(r.stencil,0,-14),_.fillStyle=s===1?"rgba(118, 42, 34, 0.55)":"rgba(92, 82, 58, 0.48)",_.fillRect(-105,16,210,4),_.font='bold 26px "Courier New", Consolas, monospace',_.fillStyle=r.stencilCol,_.fillText(r.sub,0,42),_.globalCompositeOperation="destination-out",_.fillStyle="rgba(0,0,0,1)";for(const C of[-78,-28,22,72])_.fillRect(C,-52,4.5,118);_.fillRect(-135,-18,270,3);for(let C=0;C<340;C++){const S=(e()-.5)*290,w=(e()-.5)*130,x=1+e()*3.8;_.globalAlpha=.25+e()*.65,_.beginPath(),_.arc(S,w,x,0,Math.PI*2),_.fill()}_.restore(),h.save(),h.globalAlpha=.85,h.drawImage(b,0,0),h.restore();for(let C=0;C<p;C++){const S=C*m;for(const w of[22,490])for(const x of[S+22,S+m-22]){const E=h.createRadialGradient(x,w,2,x,w,14);E.addColorStop(0,"rgba(44, 24, 14, 0.62)"),E.addColorStop(1,"rgba(44, 24, 14, 0)"),h.fillStyle=E,h.beginPath(),h.arc(x,w,14,0,Math.PI*2),h.fill(),h.fillStyle="rgba(20, 17, 15, 0.9)",h.beginPath(),h.arc(x,w,3.6,0,Math.PI*2),h.fill(),u.fillStyle="rgb(225, 225, 225)",u.beginPath(),u.arc(x,w,3.4,0,Math.PI*2),u.fill()}}return new Be({map:ve(o,!0,1,1),normalMap:ve(vs(l,1.9),!1,1,1),normalScale:new Ct(.7,.7),roughnessMap:ve(c,!1,1,1),roughness:.93,metalness:.03,envMapIntensity:.14})}function xf(){return dn("tableTop",Q1)}function Q1(){const t=In(5519),e=_n(96,2293),n=document.createElement("canvas"),i=document.createElement("canvas"),a=document.createElement("canvas");n.width=i.width=a.width=512,n.height=i.height=a.height=512;const r=n.getContext("2d"),o=i.getContext("2d"),l=a.getContext("2d"),c=r.createImageData(512,512),h=o.createImageData(512,512),u=l.createImageData(512,512),d=Yn(128,e,4,4);for(let f=0;f<512;f++){const g=f/512,M=f*.25;for(let p=0;p<512;p++){const m=p/512,v=$n(d,128,p*.25,M),b=Math.min(m,g,1-m,1-g),_=Math.max(0,Math.min(1,(.095-b)/.095)),C=Math.max(0,Math.min(1,(v-.3)/.28)),S=_*_*C,w=Math.max(0,Math.min(1,(v-.56)/.34)),x=(f*512+p)*4,E=46+v*22+w*28+S*42,R=52+v*22+w*22+S*12,I=45+v*18+w*18-S*8;c.data[x]=Math.min(255,E),c.data[x+1]=Math.min(255,R),c.data[x+2]=Math.min(255,I),c.data[x+3]=255;const L=152+v*26-S*32;h.data[x]=h.data[x+1]=h.data[x+2]=Math.max(0,Math.min(255,L)),h.data[x+3]=255;const B=128+v*52+S*82;u.data[x]=u.data[x+1]=u.data[x+2]=Math.max(0,Math.min(255,B)),u.data[x+3]=255}}r.putImageData(c,0,0),o.putImageData(h,0,0),l.putImageData(u,0,0),en(r,512,512,t,14,18,16,12,.34,1),en(l,512,512,t,8,36,36,36,.42,1),r.lineCap="round",o.lineCap="round",l.lineCap="round";for(let f=0;f<22;f++){const g=t()*512,M=t()*512,p=16+t()*78,m=t()*Math.PI*2,v=g+Math.cos(m)*p,b=M+Math.sin(m)*p,_=1.1+t()*.9;r.strokeStyle="rgba(128, 124, 114, 0.18)",r.lineWidth=_,r.beginPath(),r.moveTo(g,M),r.lineTo(v,b),r.stroke(),o.strokeStyle="rgba(98, 98, 98, 0.32)",o.lineWidth=_+.8,o.beginPath(),o.moveTo(g,M),o.lineTo(v,b),o.stroke(),l.strokeStyle="rgba(68, 68, 68, 0.38)",l.lineWidth=_+.6,l.beginPath(),l.moveTo(g,M),l.lineTo(v,b),l.stroke()}return new Be({map:ve(n,!0,1,1),normalMap:ve(vs(i,1.4),!1,1,1),normalScale:new Ct(.45,.45),roughnessMap:ve(a,!1,1,1),roughness:.72,metalness:.42,envMapIntensity:.28})}function t_(){return dn("batteryLabel",e_)}function e_(){const e=In(9904),n=document.createElement("canvas");n.width=512,n.height=256;const i=n.getContext("2d");i.fillStyle="#1f221e",i.fillRect(0,0,512,256),i.fillStyle="#73855d",i.fillRect(0,0,512,66),i.fillStyle="#9c7d42",i.fillRect(0,66,512,10),i.fillStyle="#2b2d28",i.fillRect(0,218,512,38);for(const a of[128,384])i.fillStyle="#151714",i.font="bold 28px monospace",i.textAlign="center",i.fillText("R20  1.5V",a,42),i.fillStyle="#d4cfc2",i.font="bold 34px sans-serif",i.fillText("ПИТАНИЕ",a,134),i.fillStyle="#8d967c",i.font="18px monospace",i.fillText("ТЕХ. СЕРИЯ 04",a,168),i.fillStyle="#a8874b",i.font="bold 24px monospace",i.fillText("+",a,102),i.fillStyle="#9a968c",i.fillText("−",a,244);en(i,512,256,e,12,16,15,13,.25,1);for(let a=0;a<36;a++){i.strokeStyle=`rgba(180,175,160,${(.08+e()*.16).toFixed(2)})`,i.lineWidth=1;const r=e()*512,o=e()*256;i.beginPath(),i.moveTo(r,o),i.lineTo(r+(e()-.5)*34,o+(e()-.5)*14),i.stroke()}return new Be({map:ve(n,!0,1,1),roughness:.42,metalness:.28,emissive:new se(2042652),emissiveIntensity:.45})}function n_(){return dn("fuseBody",i_)}function i_(){const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d");return n.fillStyle="#c8be9f",n.fillRect(0,0,256,128),n.fillStyle="#8b6830",n.fillRect(0,18,256,12),n.fillRect(0,98,256,12),n.fillStyle="#2c261c",n.font="bold 28px monospace",n.textAlign="center",n.fillText("250V 16A",256*.5,74),en(n,256,128,In(411),8,42,34,24,.22,1),new Be({map:ve(e,!0,1,1),roughness:.36,metalness:.14,emissive:new se(7032350),emissiveIntensity:.55})}function vf(){return dn("hazardDoor",s_)}function s_(){const t=In(6012),e=document.createElement("canvas");e.width=e.height=512;const n=e.getContext("2d");n.fillStyle="#33322f",n.fillRect(0,0,512,512),n.save(),n.beginPath(),n.rect(0,512*.72,512,512*.14),n.clip(),n.fillStyle="#1b1a18",n.fillRect(0,512*.72,512,512*.14),n.fillStyle="#8b6f39";for(let i=-512;i<512*2;i+=44)n.beginPath(),n.moveTo(i,512*.72),n.lineTo(i+22,512*.72),n.lineTo(i-16,512*.86),n.lineTo(i-38,512*.86),n.closePath(),n.fill();return n.restore(),n.fillStyle="#121210",n.fillRect(512*.495,0,512*.01,512),n.fillStyle="#141716",n.fillRect(512*.18,512*.24,512*.22,512*.26),n.fillRect(512*.6,512*.24,512*.22,512*.26),n.strokeStyle="#4e4b45",n.lineWidth=4,n.strokeRect(512*.18,512*.24,512*.22,512*.26),n.strokeRect(512*.6,512*.24,512*.22,512*.26),n.fillStyle="rgba(205, 198, 180, 0.58)",n.font="bold 42px monospace",n.textAlign="center",n.fillText("ЛИФТ",512*.5,512*.14),en(n,512,512,t,24,18,16,14,.42,1.8),en(n,512,512,t,12,74,38,18,.25,1.5),new Be({map:ve(e,!0,1,1),roughness:.6,metalness:.8})}function _f(){return dn("puddle",a_)}function a_(){const t=_n(64,5151),e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);for(let a=0;a<256;a++)for(let r=0;r<256;r++){const o=(r/256-.5)*2,l=(a/256-.5)*2,c=Math.sqrt(o*o+l*l),h=t(r/256,a/256,5,4)*.48,u=1-Math.max(0,Math.min(1,(c+h-.58)/.14)),d=(a*256+r)*4;i.data[d]=16,i.data[d+1]=18,i.data[d+2]=16,i.data[d+3]=Math.round(u*222)}return n.putImageData(i,0,0),new Be({map:ve(e,!0,1,1),transparent:!0,opacity:.68,roughness:.08,metalness:.24,envMapIntensity:.85,depthWrite:!1})}function Uo(s="olive"){return dn(`barrel_${s}`,()=>r_(s))}function r_(s){const e=In(s==="olive"?5111:7333),n=_n(128,s==="olive"?2213:4409),i=_n(128,s==="olive"?6607:8803),a=Yn(128,n,4,4),r=Yn(128,i,4,18),o=s==="olive"?[52,60,48]:[68,42,36],l=document.createElement("canvas"),c=document.createElement("canvas"),h=document.createElement("canvas");l.width=c.width=h.width=512,l.height=c.height=h.height=512;const u=l.getContext("2d"),d=c.getContext("2d"),f=h.getContext("2d"),g=u.createImageData(512,512),M=d.createImageData(512,512),p=f.createImageData(512,512);for(let v=0;v<512;v++){const b=v/512,_=Math.max(0,1-Math.min(b,1-b)/.14),C=Math.max(0,1-Math.min(Math.abs(b-.33),Math.abs(b-.67))/.06),S=v*.25;for(let w=0;w<512;w++){const x=w*.25,E=$n(a,128,x,S),R=$n(r,128,x,S),I=Math.sin(w*13.7+v*41.3)*19531.17%1,L=(I-Math.floor(I))*2-1,B=E*.55+R*.45+_*.42+C*.34,G=B>.72,N=G?Math.min(1,(B-.72)/.14):0,U=B>.68&&B<=.72;let O=o[0]*(.76+R*.46)+L*4,Z=o[1]*(.76+R*.46)+L*4,tt=o[2]*(.76+R*.46)+L*3,et=165+R*32+L*8,Q=112+E*48+R*22;if(U)O+=16,Z+=14,tt+=12,et+=18;else if(G){const Lt=66+R*36,Ot=32+R*18,$=18+R*10;O=O*(1-N)+Lt*N,Z=Z*(1-N)+Ot*N,tt=tt*(1-N)+$*N,et=128+R*48-N*28,Q=195+R*45}const gt=.62+.38*Math.min(1,(1-b)/.25);O*=gt,Z*=gt,tt*=gt;const dt=(v*512+w)*4;g.data[dt]=Math.max(0,Math.min(255,O)),g.data[dt+1]=Math.max(0,Math.min(255,Z)),g.data[dt+2]=Math.max(0,Math.min(255,tt)),g.data[dt+3]=255,M.data[dt]=M.data[dt+1]=M.data[dt+2]=Math.max(0,Math.min(255,et)),M.data[dt+3]=255,p.data[dt]=p.data[dt+1]=p.data[dt+2]=Math.max(0,Math.min(255,Q)),p.data[dt+3]=255}}u.putImageData(g,0,0),d.putImageData(M,0,0),f.putImageData(p,0,0),u.save(),f.save();for(let v=0;v<65;v++){const b=e()*512,_=e()*512,C=10+e()*52,S=(e()-.5)*1.4;u.strokeStyle=`rgba(148, 144, 136, ${(.18+e()*.22).toFixed(2)})`,u.lineWidth=.7+e()*.9,u.beginPath(),u.moveTo(b,_),u.lineTo(b+Math.cos(S)*C,_+Math.sin(S)*C),u.stroke(),f.strokeStyle="rgba(42, 42, 42, 0.65)",f.lineWidth=1.1,f.beginPath(),f.moveTo(b,_),f.lineTo(b+Math.cos(S)*C,_+Math.sin(S)*C),f.stroke()}u.restore(),f.restore(),u.save(),u.fillStyle="rgba(176, 168, 148, 0.42)",u.fillRect(0,512*.46,512,3),u.font='bold 26px "Courier New", monospace',u.fillStyle="rgba(182, 174, 152, 0.48)",u.textAlign="center";const m=s==="olive"?"МАСЛО  200 л":"ОГНЕОПАСНО";return u.fillText(m,512*.28,512*.54),u.fillText(m,512*.78,512*.54),u.restore(),en(u,512,512,e,14,18,15,12,.34,1.4),new Be({map:ve(l,!0,1,1),normalMap:ve(vs(c,2.5),!1,1,1),normalScale:new Ct(.9,.9),roughnessMap:ve(h,!1,1,1),roughness:.72,metalness:.76})}function o_(){return dn("sensorFace",()=>{const e=In(4417),n=document.createElement("canvas");n.width=256,n.height=184;const i=n.getContext("2d");i.fillStyle="#252421",i.fillRect(0,0,256,184);for(let a=0;a<180;a++){const r=e()*256,o=e()*184;i.fillStyle=e()>.5?"rgba(60, 58, 52, 0.14)":"rgba(14, 13, 12, 0.18)",i.fillRect(r,o,4+e()*14,2+e()*8)}i.strokeStyle="rgba(12, 11, 10, 0.85)",i.lineWidth=4,i.strokeRect(8,8,240,168),i.strokeStyle="rgba(84, 80, 72, 0.35)",i.lineWidth=1,i.strokeRect(12,12,232,160),i.fillStyle="#735a2f",i.fillRect(146,26,82,8),i.fillStyle="#1b1a18";for(let a=146;a<228;a+=14)i.beginPath(),i.moveTo(a,26),i.lineTo(a+7,26),i.lineTo(a+3,34),i.lineTo(a-4,34),i.closePath(),i.fill();i.fillStyle="rgba(162, 152, 126, 0.72)",i.font='bold 20px "Courier New", Consolas, monospace',i.textAlign="left",i.fillText("АС-4",150,128),i.font='bold 12px "Courier New", Consolas, monospace',i.fillStyle="rgba(130, 124, 110, 0.62)",i.fillText("АКУСТ.",150,146),i.fillStyle="#0e0d0c";for(let a=0;a<4;a++)i.fillRect(148+a*20,158,12,4);for(const[a,r]of[[20,20],[236,20],[20,164],[236,164]])i.fillStyle="#121110",i.beginPath(),i.arc(a,r,4.2,0,Math.PI*2),i.fill(),i.fillStyle="#48453e",i.beginPath(),i.arc(a-.5,r-.5,2.8,0,Math.PI*2),i.fill();return new Be({map:ve(n,!0,1,1),roughness:.78,metalness:.36,envMapIntensity:.18})})}function l_(){return dn("micGrille",()=>{const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#2d2b27",e.fillRect(0,0,128,128),e.fillStyle="#0a0908";for(let n=6;n<128;n+=8){const i=n/8%2*4;for(let a=6+i;a<128;a+=8)e.beginPath(),e.arc(a,n,2.3,0,Math.PI*2),e.fill()}return new Be({map:ve(t,!0,1,1),roughness:.72,metalness:.48,envMapIntensity:.22})})}function Mf(){return dn("notePaper",()=>{const e=In(7731),n=document.createElement("canvas");n.width=256,n.height=340;const i=n.getContext("2d");i.fillStyle="#bfb498",i.fillRect(0,0,256,340);const a=i.createRadialGradient(256*.5,340*.5,256*.25,256*.5,340*.5,340*.62);a.addColorStop(0,"rgba(180, 168, 138, 0)"),a.addColorStop(1,"rgba(92, 76, 52, 0.52)"),i.fillStyle=a,i.fillRect(0,0,256,340),en(i,256,340,e,10,62,50,34,.22,1.1);const r=i.createLinearGradient(0,340*.48,0,340*.53);r.addColorStop(0,"rgba(40, 34, 24, 0)"),r.addColorStop(.5,"rgba(40, 34, 24, 0.28)"),r.addColorStop(1,"rgba(255, 248, 224, 0.16)"),i.fillStyle=r,i.fillRect(0,340*.48,256,340*.05),i.strokeStyle="rgba(98, 36, 30, 0.55)",i.lineWidth=2,i.strokeRect(22,22,84,30),i.fillStyle="rgba(98, 36, 30, 0.62)",i.font='bold 14px "Courier New", Consolas, monospace',i.fillText("БЛОК 4",32,42),i.fillStyle="rgba(34, 30, 26, 0.72)",i.font='bold 11px "Courier New", Consolas, monospace',i.fillText("СМЕНА № 14",128,36),i.fillRect(22,66,212,1.5),i.fillStyle="rgba(32, 28, 24, 0.62)";let o=88;for(let l=0;l<14;l++){if(l===5||l===10){o+=10;continue}const c=115+e()*88;let h=22;for(;h<22+c;){const u=14+e()*34;i.fillRect(h,o,Math.min(u,22+c-h),4),h+=u+6+e()*5}o+=15}return i.strokeStyle="rgba(30, 32, 46, 0.55)",i.lineWidth=1.6,i.beginPath(),i.moveTo(148,304),i.quadraticCurveTo(176,288,194,302),i.quadraticCurveTo(208,308,224,294),i.stroke(),new Be({map:ve(n,!0,1,1),roughness:.94,metalness:.01,emissive:2499097,emissiveIntensity:.24})})}function c_(){return dn("ventGrille",()=>{const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d");n.fillStyle="#070707",n.fillRect(0,0,256,128),n.strokeStyle="#363530",n.lineWidth=14,n.strokeRect(7,7,242,114);for(let i=18;i<114;i+=13){const a=n.createLinearGradient(0,i,0,i+8);a.addColorStop(0,"#41403b"),a.addColorStop(.45,"#252420"),a.addColorStop(1,"#090908"),n.fillStyle=a,n.fillRect(14,i,228,7)}n.fillStyle="#2d2c28",n.fillRect(256*.34,14,6,100),n.fillRect(256*.66-6,14,6,100);for(const[i,a]of[[10,10],[246,10],[10,118],[246,118]])n.fillStyle="#181715",n.beginPath(),n.arc(i,a,4,0,Math.PI*2),n.fill(),n.fillStyle="#525049",n.beginPath(),n.arc(i-.5,a-.5,2.4,0,Math.PI*2),n.fill();return new Be({map:ve(e,!0,1,1),roughness:.78,metalness:.34,envMapIntensity:.16})})}function h_(){return dn("panelFace",()=>{const e=In(6019),n=document.createElement("canvas");n.width=512,n.height=560;const i=n.getContext("2d");i.fillStyle="#2f322c",i.fillRect(0,0,512,560),en(i,512,560,e,18,22,20,18,.32,1.4),i.strokeStyle="rgba(10, 10, 9, 0.9)",i.lineWidth=8,i.strokeRect(18,18,476,524),i.strokeStyle="rgba(88, 90, 80, 0.32)",i.lineWidth=2,i.strokeRect(26,26,460,508),i.fillStyle="#181816",i.fillRect(62,178,388,210),i.strokeStyle="#3d3e38",i.lineWidth=4,i.strokeRect(62,178,388,210),i.fillStyle="rgba(156, 118, 52, 0.72)",i.fillRect(66,62,176,66),i.fillStyle="#181612",i.font='bold 34px "Courier New", Consolas, monospace',i.textAlign="center",i.fillText("380 В",154,96),i.font='bold 14px "Courier New", Consolas, monospace',i.fillText("ОПАСНО",154,118),i.fillStyle="#171715",i.beginPath(),i.arc(366,98,52,0,Math.PI*2),i.fill(),i.fillStyle="#aca58f",i.beginPath(),i.arc(366,98,42,0,Math.PI*2),i.fill(),i.strokeStyle="#201e1a",i.lineWidth=2;for(let a=0;a<=8;a++){const r=Math.PI*1.15+a/8*Math.PI*.7;i.beginPath(),i.moveTo(366+Math.cos(r)*28,108+Math.sin(r)*28),i.lineTo(366+Math.cos(r)*36,108+Math.sin(r)*36),i.stroke()}i.strokeStyle="#8f2d2a",i.lineWidth=2.5,i.beginPath(),i.moveTo(366,108),i.lineTo(340,82),i.stroke(),i.fillStyle="#1b1a18",i.font='bold 14px "Courier New", Consolas, monospace',i.fillText("V",366,126),i.fillStyle="rgba(176, 168, 146, 0.74)",i.font='bold 20px "Courier New", Consolas, monospace';for(let a=0;a<3;a++)i.fillText(["I","II","III"][a],118+a*138,412);i.fillStyle="rgba(138, 130, 108, 0.56)",i.font='bold 18px "Courier New", Consolas, monospace',i.fillText("ЩИТ ЛИФТА · Б-4",512*.5,498);for(const[a,r]of[[38,38],[474,38],[38,522],[474,522],[38,560*.5],[474,560*.5]])i.fillStyle="#141412",i.beginPath(),i.arc(a,r,6,0,Math.PI*2),i.fill(),i.fillStyle="#50524a",i.beginPath(),i.arc(a-1,r-1,3.6,0,Math.PI*2),i.fill();return new Be({map:ve(n,!0,1,1),roughness:.76,metalness:.32,envMapIntensity:.18})})}function u_(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),i=256*.5,a=1/i;for(let o=0;o<256;o++)for(let l=0;l<256;l++){const c=(l-i)*a,h=(o-i)*a,u=Math.hypot(c,h);if(u>=1)continue;const d=Math.exp(-u*u*14.5)*.85,f=Math.exp(-u*u*4.2)*.42,g=Math.max(0,1-u),M=Math.pow(g,1.85)*.36,p=Math.exp(-Math.pow((u-.56)/.11,2))*.045,m=Math.min(1,u*1.15),v=(Math.sin(l*12.9898+o*78.233)*43758.5453%1-.5)*1.6,b=Math.min(1,d+f+M+p),_=(o*256+l)*4;n.data[_]=Math.max(0,Math.min(255,Math.round(b*255+v))),n.data[_+1]=Math.max(0,Math.min(255,Math.round(b*(252-m*14)+v))),n.data[_+2]=Math.max(0,Math.min(255,Math.round(b*(242-m*34)+v))),n.data[_+3]=255}e.putImageData(n,0,0);const r=new xs(t);return r.colorSpace=Sn,r}function d_(){const e=document.createElement("canvas");e.width=128,e.height=256;const n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"rgba(255, 250, 232, 0.24)"),i.addColorStop(.35,"rgba(235, 226, 200, 0.10)"),i.addColorStop(1,"rgba(220, 210, 185, 0)"),n.fillStyle=i,n.fillRect(0,0,128,256);const a=new xs(e);return a.colorSpace=Sn,a}function f_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,2,64,64,62);n.addColorStop(0,"rgba(255, 250, 232, 0.52)"),n.addColorStop(.32,"rgba(235, 222, 192, 0.18)"),n.addColorStop(1,"rgba(220, 206, 175, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const i=new xs(t);return i.colorSpace=Sn,i}function p_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,6,64,64,62);return n.addColorStop(0,"rgba(0, 0, 0, 0.72)"),n.addColorStop(.55,"rgba(0, 0, 0, 0.36)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new xs(t)}function yf(){return dn("edgeAO",()=>{const e=document.createElement("canvas");e.width=8,e.height=128;const n=e.getContext("2d"),i=n.createImageData(8,128);for(let r=0;r<128;r++){const o=1-r/127,l=Math.round(Math.pow(o,2.15)*195);for(let c=0;c<8;c++){const h=(r*8+c)*4;i.data[h]=0,i.data[h+1]=0,i.data[h+2]=0,i.data[h+3]=l}}n.putImageData(i,0,0);const a=new xs(e);return a.wrapS=xi,a.wrapT=xi,a})}function m_(){return dn("brokenConcrete",()=>{const t=_n(64,5179),e=In(5179),n=document.createElement("canvas"),i=document.createElement("canvas"),a=document.createElement("canvas");n.width=i.width=a.width=256,n.height=i.height=a.height=256;const r=n.getContext("2d"),o=i.getContext("2d"),l=a.getContext("2d"),c=r.createImageData(256,256),h=o.createImageData(256,256),u=l.createImageData(256,256);for(let d=0;d<256;d++)for(let f=0;f<256;f++){const g=f/256,M=d/256,p=t(g,M,5,5),m=t(g+.31,M+.73,4,14),v=(e()-.5)*18,b=66+(p-.5)*44+(m-.5)*28+v,_=(d*256+f)*4;c.data[_]=Math.max(24,Math.min(130,b*1.02)),c.data[_+1]=Math.max(22,Math.min(126,b*.99)),c.data[_+2]=Math.max(20,Math.min(120,b*.92)),c.data[_+3]=255;const C=Math.max(0,Math.min(255,Math.round(p*150+m*95+(e()-.5)*35)));h.data[_]=h.data[_+1]=h.data[_+2]=C,h.data[_+3]=255;const S=Math.max(210,Math.min(255,Math.round(238-m*24)));u.data[_]=u.data[_+1]=u.data[_+2]=S,u.data[_+3]=255}r.putImageData(c,0,0),o.putImageData(h,0,0),l.putImageData(u,0,0);for(let d=0;d<65;d++){const f=e()*256,g=e()*256,M=1.5+e()*3.8,p=42+Math.floor(e()*58);r.fillStyle=`rgb(${p+4}, ${p+1}, ${p-3})`,r.beginPath(),r.arc(f,g,M,0,Math.PI*2),r.fill(),o.fillStyle=`rgb(${150+Math.floor(e()*80)}, ${150+Math.floor(e()*80)}, 180)`,o.beginPath(),o.arc(f,g,M,0,Math.PI*2),o.fill()}return new Be({map:ve(n,!0,1,1),bumpMap:ve(i,!1,1,1),bumpScale:.04,roughnessMap:ve(a,!1,1,1),roughness:.96,metalness:.02,envMapIntensity:.08})})}function g_(){return dn("rebarRibbed",()=>{const e=_n(64,7309),n=In(7309),i=document.createElement("canvas"),a=document.createElement("canvas"),r=document.createElement("canvas"),o=document.createElement("canvas");i.width=a.width=r.width=o.width=128,i.height=a.height=r.height=o.height=256;const l=i.getContext("2d"),c=a.getContext("2d"),h=r.getContext("2d"),u=o.getContext("2d"),d=l.createImageData(128,256),f=h.createImageData(128,256),g=u.createImageData(128,256),M=new Float32Array(128*256);for(let m=0;m<256;m++){const v=m/256;for(let b=0;b<128;b++){const _=b/128,C=e(_,v,4,6),S=e(_+.41,v+.27,4,14),w=Math.exp(-Math.pow((Math.abs(_-.5)-.48)*28,2))+Math.exp(-Math.pow(_*28,2)),x=Math.sin((v*22+(_<.5?_:1-_)*3.4)*Math.PI*2),E=Math.max(0,x)*(1-w*.5),R=.35+E*.48+w*.22+(C-.5)*.16-S*.12;M[m*128+b]=R;const I=Math.max(0,Math.min(1,(C-.26)*1.65+(1-E)*.28+(n()-.5)*.1)),L=46+E*24+w*12,B=L*(1-I)+(112+S*46)*I,G=L*(1-I)+(56+S*28)*I,N=L*(1-I)+(30+S*16)*I,U=(m*128+b)*4;d.data[U]=Math.max(18,Math.min(175,B)),d.data[U+1]=Math.max(16,Math.min(125,G)),d.data[U+2]=Math.max(14,Math.min(95,N)),d.data[U+3]=255;const O=Math.round(145+I*102-E*24);f.data[U]=f.data[U+1]=f.data[U+2]=Math.max(95,Math.min(252,O)),f.data[U+3]=255;const Z=Math.round(195*(1-I*.85));g.data[U]=g.data[U+1]=g.data[U+2]=Math.max(18,Math.min(210,Z)),g.data[U+3]=255}}l.putImageData(d,0,0),h.putImageData(f,0,0),u.putImageData(g,0,0);const p=c.createImageData(128,256);for(let m=0;m<256;m++)for(let v=0;v<128;v++){const b=M[m*128+(v-1+128)%128],_=M[m*128+(v+1)%128],C=M[(m-1+256)%256*128+v],S=M[(m+1)%256*128+v],w=(b-_)*3.8,x=(C-S)*3.8,E=1,R=Math.hypot(w,x,E),I=(m*128+v)*4;p.data[I]=Math.round((w/R*.5+.5)*255),p.data[I+1]=Math.round((x/R*.5+.5)*255),p.data[I+2]=Math.round((E/R*.5+.5)*255),p.data[I+3]=255}return c.putImageData(p,0,0),new Be({map:ve(i,!0,1,2),normalMap:ve(a,!1,1,2),normalScale:new Ct(1.15,1.15),roughnessMap:ve(r,!1,1,2),metalnessMap:ve(o,!1,1,2),roughness:.92,metalness:.78,envMapIntensity:.36})})}function Sf(){return dn("floorGrime",()=>{const t=_n(64,8821),e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){const l=(o/256-.5)*2,c=(r/256-.5)*2,h=Math.hypot(l,c),u=t(o/256,r/256,4,4),d=Math.max(0,1-(h+(u-.5)*.65)/.88),f=Math.round(Math.pow(d,1.8)*165),g=(r*256+o)*4;i.data[g]=14+Math.round(u*12),i.data[g+1]=13+Math.round(u*10),i.data[g+2]=10+Math.round(u*8),i.data[g+3]=f}n.putImageData(i,0,0);const a=new xs(e);return a.colorSpace=Sn,a})}const st=3.6,pe=3.35,wr={1:["#############","#...#...#...#","#...#.#...#.#","#.#...#.#...#","#.#.###.#.###","#...#...#...#","###.#.#.#.###","#...#.#.#...#","#.#...#...#.#","#...#...#...#","#############"],2:["#############","#...#...#...#","#.#.#.#.#.#.#","#.....#.....#","#.###...###.#","#...#...#...#","#.###.#.###.#","#...#...#...#","#.#...#...#.#","#...#...#...#","#############"]};let Zc=wr[1];const Bh=wr[1].length,Ko=wr[1][0].length;function x_(s,t){return new D(s*st,0,t*st)}function cr(s,t){return{col:Math.max(0,Math.min(Ko-1,Math.round(s/st))),row:Math.max(0,Math.min(Bh-1,Math.round(t/st)))}}function ue(s,t){return t<0||t>=Bh||s<0||s>=Ko?!1:Zc[t][s]!=="#"}function Xl(s,t,e,n){const i=e-s,a=n-t,r=Math.hypot(i,a);if(r<.6)return 0;const o=Math.min(48,Math.ceil(r/.45));let l=0,c=-1;for(let h=1;h<o;h++){const u=h/o,d=cr(s+i*u,t+a*u);if(ue(d.col,d.row))c=-1;else{const f=d.row*Ko+d.col;if(f!==c&&(l++,c=f,l>=3))return 3}}return l}function v_(s,t,e,n){if(!ue(e,n))return[];const i=(u,d)=>`${u},${d}`,a=[{c:s,r:t}],r=new Map;r.set(i(s,t),null);const o=[[1,0],[-1,0],[0,1],[0,-1]];let l=!1;for(;a.length>0;){const u=a.shift();if(u.c===e&&u.r===n){l=!0;break}for(const[d,f]of o){const g=u.c+d,M=u.r+f,p=i(g,M);ue(g,M)&&!r.has(p)&&(r.set(p,u),a.push({c:g,r:M}))}}if(!l)return[];const c=[];let h={c:e,r:n};for(;h;)c.push(h),h=r.get(i(h.c,h.r));return c.reverse(),c.length>1&&c.shift(),c}function ql(s,t,e,n=0,i=.78,a=.86,r=.58){const o=new vn;o.position.set(s,0,t),o.rotation.y=n;const l=a*.5-.055,c=r*.5-.055,h=new Jt(.042,i-.03,.042),u=new Jt(.068,.024,.068);for(const C of[-1,1])for(const S of[-1,1]){const w=new K(h,e.darkMetalMat);w.position.set(C*l,(i-.03)*.5+.012,S*c),w.castShadow=!0,w.receiveShadow=!0,o.add(w);const x=new K(u,e.rubberMat);x.position.set(C*l,.012,S*c),o.add(x)}const d=new Jt(a-.09,.048,.022),f=new Jt(.022,.048,r-.09);for(const C of[-1,1]){const S=new K(d,e.metalMat);S.position.set(0,i-.062,C*c),o.add(S)}for(const C of[-1,1]){const S=new K(f,e.metalMat);S.position.set(C*l,i-.062,0),o.add(S)}const g=i*.28,M=new K(new Jt(a-.08,.018,r-.08),e.darkMetalMat);M.position.set(0,g,0),M.receiveShadow=!0,o.add(M);const p=new K(new Jt(a,.034,r),e.metalMat);p.position.set(0,i-.017,0),p.castShadow=!0,p.receiveShadow=!0,o.add(p);const m=new K(new Jt(a-.026,.012,r-.026),e.tableTopMat);m.position.set(0,i+.002,0),m.receiveShadow=!0,o.add(m);const v=new K(new Jt(a,.042,.018),e.metalMat);v.position.set(0,i+.021,-r*.5+.009),o.add(v);const b=new oe(.009,.009,.01,6);for(const C of[-1,1])for(const S of[-1,1]){const w=new K(b,e.brassMat);w.position.set(C*(a*.5-.035),i+.009,S*(r*.5-.035)),o.add(w)}const _=new K(new Jt(.22,.12,.16),e.woodMat);_.position.set(-a*.22,g+.068,.04),_.rotation.y=.28,o.add(_);for(let C=0;C<3;C++){const S=new K(new oe(.014,.014,.01,6),e.chromeMat);S.position.set(a*.3+(C-1)*.035,i+.013,-.1+C%2*.04),o.add(S)}return{group:o,topY:i+.008}}function __(s){const t=new vn,e=new K(new oe(.044,.044,.168,20,1,!0),s.batteryLabelMat);t.add(e);const n=new K(new oe(.0445,.0445,.014,20),s.chromeMat);n.position.y=.086,t.add(n);const i=new K(new oe(.0445,.043,.014,20),s.chromeMat);i.position.y=-.086,t.add(i);const a=new K(new $i(.03,.0045,8,20),s.rubberMat);a.rotation.x=Math.PI*.5,a.position.y=.094,t.add(a);const r=new K(new oe(.02,.024,.008,16),s.brassMat);r.position.y=.097,t.add(r);const o=new K(new oe(.014,.015,.014,16),s.brassMat);o.position.y=.106,t.add(o);const l=new K(new oe(.026,.026,.004,16),s.darkMetalMat);return l.position.y=-.094,t.add(l),{group:t,haloColor:8955004}}function M_(s){const t=new vn,e=new K(new oe(.048,.048,.24,20),s.fuseBodyMat);e.rotation.z=Math.PI*.5,t.add(e);for(const a of[-1,1]){const r=new K(new oe(.054,.054,.068,20),s.brassMat);r.rotation.z=Math.PI*.5,r.position.x=a*.142,t.add(r);const o=new K(new oe(.062,.062,.012,20),s.brassMat);o.rotation.z=Math.PI*.5,o.position.x=a*.11,t.add(o);const l=new K(new Jt(.036,.012,.038),s.chromeMat);l.position.x=a*.19,t.add(l)}const n=new K(new Jt(.08,.022,.022),s.rubberMat);n.position.set(0,.041,0),t.add(n);const i=new K(new oe(.003,.003,.074,6),new gi({color:15122282}));return i.rotation.z=Math.PI*.5,i.position.set(0,.046,0),t.add(i),{group:t,haloColor:12095302}}function y_(s,t,e,n=0,i=null){const a=new vn;a.position.set(s,e,t),a.rotation.y=n;const r=i||Mf(),o=new K(new Jt(.22,.005,.3),r);return a.add(o),a}function S_(s,t,e){const n=new vn;n.position.set(s,0,t);const i=new oe(.14,.14,pe,14);{const f=i.attributes.uv;for(let g=0;g<f.count;g++)f.setXY(g,f.getX(g)*.6,f.getY(g)*(pe/1.6));f.needsUpdate=!0}const a=new K(i,e.pipeMat);a.position.y=pe*.5,n.add(a);const r=new K(new oe(.21,.21,.36,14),e.darkMetalMat);r.position.y=1.32,n.add(r);const o=new K(new oe(.035,.035,.24,10),e.chromeMat);o.rotation.x=Math.PI*.5,o.position.set(0,1.32,.22),n.add(o);const l=new vn;l.position.set(0,1.32,.32);const c=new Be({color:8137252,roughness:.56,metalness:.45,emissive:3871246,emissiveIntensity:.45}),h=new K(new $i(.22,.028,10,22),c);l.add(h);for(let f=0;f<4;f++){const g=new K(new oe(.016,.016,.42,8),c);g.rotation.z=f*Math.PI/4,l.add(g)}const u=new K(new oe(.048,.048,.05,10),e.brassMat);u.rotation.x=Math.PI*.5,l.add(u),n.add(l);const d={color:new se(10369838),intensity:1.4,distance:4.4,pos:new D(s,1.35,t)};return{group:n,wheel:l,light:d,valveRed:c}}function bf(s,t=1){Zc=wr[t]||wr[1];const e=new vn;s.add(e);const{wallMat:n,wallAltMat:i,wallCleanMat:a,wallStencilMat:r}=Fh(),o=pf(),l=mf(),c=To([70,68,63]),h=To([40,39,36]),u=To([80,60,48]),d=[pa(0),pa(1),pa(2)],f=d[0],g=xf(),M=t_(),p=n_(),m=Uo("olive"),v=Uo("red"),b=gf(),_=vf(),C=_f(),S=o_(),w=l_(),x=Mf(),E=c_(),R=h_(),I=d_(),L=f_(),B=p_(),G=yf(),N=Sf(),U=new gi({map:G,transparent:!0,depthWrite:!1,opacity:.92}),O=new gi({map:N,transparent:!0,depthWrite:!1,opacity:.72}),Z=new gi({map:B,transparent:!0,depthWrite:!1,opacity:.78}),tt=(X,q,j,H)=>{const _t=new K(new Fn(j,H),Z);return _t.rotation.x=-Math.PI*.5,_t.position.set(X,.008,q),e.add(_t),_t},et=new Be({color:1315858,roughness:.9,metalness:.05}),Q=new Be({color:2105116,roughness:.78,metalness:.42}),gt=new Be({color:723722,roughness:.42,metalness:.14}),dt=new Be({color:7218464,roughness:.6}),Lt=new Be({color:9400630,roughness:.6}),Ot=new Be({color:6710108,roughness:.54,metalness:.56,envMapIntensity:.22}),$=new Be({color:7297588,roughness:.54,metalness:.56,envMapIntensity:.22}),ft={metalMat:c,darkMetalMat:h,pipeMat:u,woodMat:f,tableTopMat:g,batteryLabelMat:M,fuseBodyMat:p,rubberMat:et,chromeMat:Ot,brassMat:$},ht=[],Ht=[],kt=[],qt=[],Ae=[],ie=[],be=[],ne=[],re=new Jt(st,pe,st,1,6,1);(X=>{const q=X.attributes.position,j=new Float32Array(q.count*3);for(let H=0;H<q.count;H++){const _t=q.getY(H)+pe*.5,nt=Math.min(1,_t/.62),At=Math.min(1,(pe-_t)/.68),Bt=(.58+.42*nt*nt)*(.56+.44*At*At);j[H*3]=Bt,j[H*3+1]=Bt*.99,j[H*3+2]=Bt*.97}X.setAttribute("color",new Tn(j,3))})(re);const Ge=new Fn(st,st),on=new Fn(st,st),F=(X,q,j,H=1.8)=>{const _t=new Jt(X,q,j),nt=_t.attributes.uv,At=[[j/H,q/H],[j/H,q/H],[X/H,j/H],[X/H,j/H],[X/H,q/H],[X/H,q/H]];for(let Bt=0;Bt<6;Bt++){const[xt,Tt]=At[Bt];for(let $t=0;$t<4;$t++){const ae=Bt*4+$t;nt.setXY(ae,nt.getX(ae)*xt,nt.getY(ae)*Tt)}}return nt.needsUpdate=!0,_t},tn=(X,q,j=10,H=1.8)=>{const _t=new oe(X,X,q,j),nt=_t.attributes.uv,At=Math.max(.5,2*Math.PI*X/H),Bt=q/H;for(let xt=0;xt<nt.count;xt++)nt.setXY(xt,nt.getX(xt)*At,nt.getY(xt)*Bt);return nt.needsUpdate=!0,_t},de=F(st,.26,.42,2.2),De=F(.06,.31,.48,1.2),Pt=F(.28,.22,st,2.4),sn=F(st,.22,.08,1.8),P=F(.08,.22,st,1.8),T=F(st,.14,.11,2.4),k=F(.11,.14,st,2.4),ot=F(.24,pe,.24,3.2),mt=tn(.065,st,10,1.6),bt=tn(.055,pe,10,1.6),Et=tn(.018,1.45,6,1.2),it=new oe(.095,.095,.08,10),ct=F(.24,.22,2.42,1.8),Nt=new Set(["2,0","6,4","10,4","4,8","10,8"]),Dt={mat:[],alt:[],clean:[],stencil:[]},vt={mat:[],alt:[],clean:[],stencil:[]},yt=[],he=[],me=[],Le=[],z=[],St=[],at=[],rt={beam:[],duct:[],flangeDuct:[],grille:[],pipe:[],hanger:[],flange:[],bbNS:[],bbEW:[],crownNS:[],crownEW:[],pilaster:[],cap:[],foot:[],archJamb:[],archLintelNS:[],archLintelEW:[],archSillNS:[],archSillEW:[],bulkheadNS:[],bulkheadEW:[]},wt=F(.28,pe,.34,1.6),pt=F(st,.56,.36,1.8),jt=F(.36,.56,st,1.8),ge=F(st-.1,.02,.28,1.4),ln=F(.28,.02,st-.1,1.4),ke=F(st,.34,.48,2),hi=F(.48,.34,st,2),ni=new Set(["1,1","6,1","11,1","2,5","6,5","10,5","1,9","6,9","11,9"]),ks=new Jt(.19,.21,.018),Ua=new oe(.008,.008,.012,6);Ua.rotateX(Math.PI*.5);const Ir=new Jt(.62,.032,.28),Lr=new Jt(.04,.42,.04),Ni=new Jt(.3,.14,.3),Na=new Jt(.3,.24,.3),ze=(X,q,j,H,_t=0)=>{const nt=new Ne;_t!==0?(ui.setFromEuler(new Wn(0,0,_t)),yi.set(q,j,H),nt.compose(yi,ui,Xs)):nt.makeTranslation(q,j,H),X.push(nt)},Fa=.72,Hs=new Fn(st,Fa),Dr=new Fn(st,.56),Ws=new Fn(1.5,1.5),ss=new Ne,ui=new Ki,yi=new D,Xs=new D(1,1,1),Si=(X,q,j,H)=>{const _t=H?.28:Fa*.5,nt=H?pe-.007:.007;let At=0,Bt=0,xt=0;j==="n"?(Bt=-st*.5+_t,xt=0):j==="s"?(Bt=st*.5-_t,xt=Math.PI):j==="w"?(At=-st*.5+_t,xt=Math.PI*.5):(At=st*.5-_t,xt=-Math.PI*.5);const Tt=new Ki().setFromEuler(new Wn(H?Math.PI*.5:-Math.PI*.5,H?xt+Math.PI:xt,0,"YXZ")),$t=new Ne().compose(new D(X+At,nt,q+Bt),Tt,Xs);H?St.push($t):z.push($t)},Ba=g_(),jo=m_(),za=new Rh(.046,1);{const X=za.attributes.position;for(let q=0;q<X.count;q++){const j=X.getX(q),H=X.getY(q),_t=X.getZ(q),nt=.72+.44*(Math.abs(Math.sin(j*73.1+H*41.7+_t*59.3)*43758.5453)%1);X.setXYZ(q,j*nt,H*nt*.78,_t*nt)}za.computeVertexNormals()}const Ur=[],A=new Map,V=X=>{if(!A.has(X)){const q=X.clone();q.vertexColors=!0,A.set(X,q)}return A.get(X)},J=V,Y=new Wn,W=(X,q,j,H)=>{const _t=Math.sin(X*127.1+q*311.7+j*74.7+H*19.19)*43758.5453123;return _t-Math.floor(_t)},It=(X,q,j,H)=>{const _t=Math.floor(X),nt=Math.floor(q),At=Math.floor(j),Bt=X-_t,xt=q-nt,Tt=j-At,$t=Bt*Bt*(3-2*Bt),ae=xt*xt*(3-2*xt),Me=Tt*Tt*(3-2*Tt),Pe=(Wt,Zt,ut)=>Wt+(Zt-Wt)*ut;return Pe(Pe(Pe(W(_t,nt,At,H),W(_t+1,nt,At,H),$t),Pe(W(_t,nt+1,At,H),W(_t+1,nt+1,At,H),$t),ae),Pe(Pe(W(_t,nt,At+1,H),W(_t+1,nt,At+1,H),$t),Pe(W(_t,nt+1,At+1,H),W(_t+1,nt+1,At+1,H),$t),ae),Me)},Gt=(X,q,j,H)=>It(X,q,j,H)*.55+It(X*2.13,q*2.13,j*2.13,H+11)*.3+It(X*4.41,q*4.41,j*4.41,H+29)*.15,Rt=(X,q,j)=>{const H=Math.max(0,Math.min(1,(j-X)/(q-X)));return H*H*(3-2*H)},Yt=(X,q,j,H,_t)=>{const nt=st*.5,At=st*.5,Bt=pe*.5,xt=new Jt(st,pe,st,14,24,14),Tt=xt.attributes.position,$t=xt.attributes.normal,ae=xt.attributes.uv,Me=ut=>Math.sign(ut)*(1-Math.pow(1-Math.abs(ut),2.35));for(let ut=0;ut<Tt.count;ut++){const Qt=Me(Tt.getX(ut)/nt)*nt,Xt=Tt.getY(ut),Vt=Me(Tt.getZ(ut)/At)*At;Tt.setXYZ(ut,Qt,Xt,Vt);const Kt=$t.getX(ut),we=$t.getZ(ut);Kt>.5?ae.setXY(ut,.5-Vt/st,.5+Xt/pe):Kt<-.5?ae.setXY(ut,.5+Vt/st,.5+Xt/pe):we>.5?ae.setXY(ut,.5+Qt/st,.5+Xt/pe):we<-.5&&ae.setXY(ut,.5-Qt/st,.5+Xt/pe)}const Pe=H.map(([ut,Qt],Xt)=>{const Vt=_t+Xt*97+ut*13+Qt*29,Kt=we=>Math.abs(Math.sin(Vt*12.9898+we*78.233)*43758.5453)%1;return{kx:ut,kz:Qt,seed:Vt,h:Kt,yCenter:.72+Kt(1)*1.12,halfH:.34+Kt(2)*.36,reachX:.16+Kt(3)*.22,reachZ:.16+Kt(4)*.22,maxDepth:.095+Kt(5)*.065,skew:(Kt(6)-.5)*.45}}),Wt=new Float32Array(Tt.count*3);for(let ut=0;ut<Tt.count;ut++){let Qt=Tt.getX(ut),Xt=Tt.getY(ut),Vt=Tt.getZ(ut);const Kt=Xt+Bt,we=Math.min(1,Kt/.62),Ke=Math.min(1,(pe-Kt)/.68),Ce=(.58+.42*we*we)*(.56+.44*Ke*Ke);let On=Ce,Ln=Ce*.99,Dn=Ce*.97;for(const le of Pe){const cn=nt-le.kx*Qt,An=At-le.kz*Vt,gn=Math.max(le.reachX,le.reachZ);if(Kt<.26||Kt>pe-.26||cn>gn+.12||An>gn+.12)continue;const Vn=Gt(cn*5.2,Kt*3.8,An*5.2,le.seed),Cn=Gt(cn*12.5,Kt*9.5,An*12.5,le.seed+47),zi=Kt-le.yCenter+le.skew*(cn-An),bi=Math.abs(zi)/le.halfH+(Vn-.5)*.52;if(bi>=1.25)continue;const el=le.reachX*(.62+Vn*.72),Qf=le.reachZ*(.62+Vn*.72),au=Math.hypot(cn/el,An/Qf)+(Cn-.5)*.34,tp=1-Rt(.18,1.05,bi),ep=1-Rt(.08,1,au),ru=tp*ep;if(ru>.001){const Fr=.62+Cn*.56,Ti=le.maxDepth*Math.pow(ru,.78)*Fr;Qt-=le.kx*Ti*.74,Vt-=le.kz*Ti*.74;const nl=Math.min(.012,Ti*.16);Xt+=(Cn-.5)*nl*1.4,Qt+=(Vn-.5)*nl,Vt+=(Cn-.5)*nl;const il=Rt(.002,.032,Ti),sl=Math.max(0,1-Math.hypot(cn,An)/.11)*Math.max(0,.9-bi)*Rt(0,.05,Ti),al=.2+.17*(1-Math.min(1,Ti/le.maxDepth))+(Cn-.5)*.07,np=al*1.05+sl*.18,ip=al*.99+sl*.05,sp=al*.91-sl*.03;On=Math.min(On,Ce*(1+(np-1)*il)),Ln=Math.min(Ln,Ce*(1+(ip-1)*il)),Dn=Math.min(Dn,Ce*(1+(sp-1)*il))}else{const Fr=(1-Rt(.95,1.24,au))*(1-Rt(.55,1.15,bi));if(Fr>.01){const Ti=Fr*.16;On=Math.min(On,Ce*(1-Ti*.45)),Ln=Math.min(Ln,Ce*(1-Ti*.52)),Dn=Math.min(Dn,Ce*(1-Ti*.72))}}}Tt.setXYZ(ut,Qt,Xt,Vt),Wt[ut*3]=On,Wt[ut*3+1]=Ln,Wt[ut*3+2]=Dn}xt.setAttribute("color",new Tn(Wt,3)),xt.computeVertexNormals();const Zt=new K(xt,J(j));Zt.position.set(X,Bt,q),Zt.receiveShadow=!0,e.add(Zt);for(const ut of Pe){const Qt=new vn,Xt=ut.maxDepth*.34,Vt=Math.max(.3,ut.yCenter-ut.halfH*.88),Kt=Math.min(pe-.3,ut.yCenter+ut.halfH*.88),we=Kt-Vt,Ke=[],Ce=[],On=2;for(let le=0;le<On;le++){const cn=Xt+(le===0?.008:.044),An=Xt+(le===0?.044:.008),gn=X+ut.kx*(nt-cn),Vn=q+ut.kz*(At-An);Ke.push(gn),Ce.push(Vn);const Cn=(ut.h(12+le)-.35)*.022,zi=(ut.h(16+le)-.5)*.014,bi=new yo([new D(gn-ut.kx*.018,Vt-.04,Vn-ut.kz*.018),new D(gn+ut.kx*Cn*.65,Vt+we*.32,Vn+ut.kz*(Cn*.45+zi)),new D(gn+ut.kx*Cn,Vt+we*.56,Vn+ut.kz*(Cn*.72-zi)),new D(gn+ut.kx*Cn*.4,Vt+we*.78,Vn+ut.kz*Cn*.35),new D(gn-ut.kx*.018,Kt+.04,Vn-ut.kz*.018)]),el=new K(new lr(bi,10,.0074,6,!1),Ba);Qt.add(el)}const Ln=we>.62?3:2;for(let le=0;le<Ln;le++){const cn=Vt+we*((le+1)/(Ln+1))+(ut.h(22+le)-.5)*.045,An=(ut.h(27+le)-.5)*.032,gn=new yo([new D(X+ut.kx*(nt-Xt-.14),cn-An,q+ut.kz*(At-Xt-.025)),new D(X+ut.kx*(nt-Xt-.01),cn,q+ut.kz*(At-Xt-.01)),new D(X+ut.kx*(nt-Xt-.025),cn+An,q+ut.kz*(At-Xt-.14))]);Qt.add(new K(new lr(gn,7,.0045,5,!1),Ba));const Vn=Ke[le%2],Cn=Ce[le%2],zi=new $i(.0105,.0018,4,8),bi=new K(zi,Ba);bi.position.set(Vn,cn,Cn),bi.rotation.set(Math.PI*.35+ut.h(32+le)*.4,ut.h(36+le)*3.1,.5),Qt.add(bi)}e.add(Qt);const Dn=4+Math.floor(ut.h(40)*4);for(let le=0;le<Dn;le++){const cn=ut.h(45+le)*Math.PI*.5,An=.06+ut.h(55+le)*.42,gn=X+ut.kx*(nt+Math.cos(cn)*An),Vn=q+ut.kz*(At+Math.sin(cn)*An),Cn=.36+ut.h(65+le)*.85,zi=Cn*(.28+ut.h(75+le)*.28);yi.set(gn,zi*.024,Vn),Y.set(ut.h(80+le)*3,ut.h(85+le)*3,ut.h(90+le)*3),ui.setFromEuler(Y),Ur.push(new Ne().compose(yi,ui,new D(Cn,zi,Cn*(.72+ut.h(95+le)*.4))))}}};for(let X=0;X<Bh;X++)for(let q=0;q<Ko;q++){const j=q*st,H=X*st;if(Zc[X][q]==="#"){const _t=Nt.has(`${q},${X}`),nt=(q*7+X*13)%4,At=_t?r:nt===0?n:nt===1?i:a,Bt=[];if(!_t)for(const[Tt,$t]of[[-1,-1],[1,-1],[-1,1],[1,1]])ue(q+Tt,X)&&ue(q,X+$t)&&ue(q+Tt,X+$t)&&(q*19+X*23+(Tt+2)*11+($t+2)*13+t*7)%9<2&&Bt.push([Tt,$t]);if(Bt.length>0)Yt(j,H,At,Bt,q*43+X*29+t*17);else{ss.makeTranslation(j,pe*.5,H);const $t=.88+(q*31+X*47+t*13)%100/100*.17,ae=.96+(q*17+X*29)%100/100*.08,Me=new se($t*ae,$t,$t*(2-ae));_t?(Dt.stencil.push(ss.clone()),vt.stencil.push(Me)):nt===0?(Dt.mat.push(ss.clone()),vt.mat.push(Me)):nt===1?(Dt.alt.push(ss.clone()),vt.alt.push(Me)):(Dt.clean.push(ss.clone()),vt.clean.push(Me))}const xt={minX:j-st*.5,maxX:j+st*.5,minZ:H-st*.5,maxZ:H+st*.5};ht.push(xt),Ht.push(xt)}else{ne.push({c:q,r:X});const _t=(ue(q-1,X)?0:1)+(ue(q+1,X)?0:1)+(ue(q,X-1)?0:1)+(ue(q,X+1)?0:1),nt=(q*23+X*41+t*19)%100/100,At=(1-_t*.095)*(.94+nt*.1),Bt=(1-_t*.11)*(.93+nt*.1);ui.setFromEuler(new Wn(-Math.PI*.5,0,0)),yi.set(j,0,H),yt.push(new Ne().compose(yi,ui,Xs)),he.push(new se(At*1.01,At,At*.97)),ui.setFromEuler(new Wn(Math.PI*.5,0,0)),yi.set(j,pe,H),me.push(new Ne().compose(yi,ui,Xs)),Le.push(new se(Bt,Bt,Bt*1.02));const xt=ni.has(`${q},${X}`),Tt=!(q===1&&X===1)&&!(q===11&&X===9)&&!xt,$t=!ue(q-1,X)&&!ue(q+1,X)&&ue(q,X-1)&&ue(q,X+1),ae=!ue(q,X-1)&&!ue(q,X+1)&&ue(q-1,X)&&ue(q+1,X);let Me=!1;if(Tt&&$t&&(q+X+t)%3===0?(ze(rt.archJamb,j-(st*.5-.14),pe*.5,H),ze(rt.archJamb,j+(st*.5-.14),pe*.5,H),ze(rt.archLintelNS,j,pe-.28,H),ze(rt.archSillNS,j,.01,H),Me=!0):Tt&&ae&&(q+X+t)%3===0&&(ze(rt.archJamb,j,pe*.5,H-(st*.5-.14)),ze(rt.archJamb,j,pe*.5,H+(st*.5-.14)),ze(rt.archLintelEW,j,pe-.28,H),ze(rt.archSillEW,j,.01,H),Me=!0),!Me&&Tt&&(q*7+X*11+t*3)%5===0&&(ue(q,X-1)&&ue(q,X+1)?ze(rt.bulkheadNS,j,pe-.17,H):ue(q-1,X)&&ue(q+1,X)&&ze(rt.bulkheadEW,j,pe-.17,H)),q%2===1&&ze(rt.beam,j-st*.42,pe-.11,H),ue(q,X-1)||(ze(rt.duct,j,pe-.16,H-st*.36),ze(rt.flangeDuct,j-st*.47,pe-.16,H-st*.36),q%2===0&&ze(rt.grille,j,pe-.3,H-st*.36)),!ue(q,X+1)){for(const Wt of[-.22,-.36])ze(rt.pipe,j,pe+Wt,H+st*.38,Math.PI*.5);for(const Wt of[-st*.35,st*.35])ze(rt.hanger,j+Wt,pe-.21,H+st*.38);ze(rt.flange,j-st*.44,pe-.22,H+st*.38,Math.PI*.5)}if(!ue(q-1,X)&&!ue(q,X-1)){const Wt=new K(bt,u);Wt.position.set(j-st*.43,pe*.5,H-st*.43),e.add(Wt);for(const Zt of[.85,2.25]){const ut=new K(new oe(.08,.08,.06,10),Q);ut.position.set(j-st*.43,Zt,H-st*.43),e.add(ut)}}if((q+X)%3===0&&!ue(q,X+1)){const Wt=j-.8,Zt=H+st*.475,ut=new K(F(.22,.24,.08,.6),Q);ut.position.set(Wt,1.85,Zt),e.add(ut);const Qt=new K(ks,h);Qt.position.set(Wt,1.85,Zt-.044),e.add(Qt);for(const[Kt,we]of[[-.075,-.085],[.075,-.085],[-.075,.085],[.075,.085]]){const Ke=new K(Ua,$);Ke.position.set(Wt+Kt,1.85+we,Zt-.055),e.add(Ke)}const Xt=new K(new oe(.018,.02,.04,8),$);Xt.position.set(Wt,1.98,Zt),e.add(Xt);const Vt=new K(Et,Q);Vt.position.set(Wt,2.6,Zt),e.add(Vt)}if(ue(q,X-1)||(ze(rt.bbNS,j,.11,H-st*.48),ze(rt.crownNS,j,pe-.07,H-st*.47),Si(j,H,"n",!1),Si(j,H,"n",!0)),ue(q,X+1)||(ze(rt.bbNS,j,.11,H+st*.48),ze(rt.crownNS,j,pe-.07,H+st*.47),Si(j,H,"s",!1),Si(j,H,"s",!0)),ue(q-1,X)||(ze(rt.bbEW,j-st*.48,.11,H),ze(rt.crownEW,j-st*.47,pe-.07,H),Si(j,H,"w",!1),Si(j,H,"w",!0)),ue(q+1,X)||(ze(rt.bbEW,j+st*.48,.11,H),ze(rt.crownEW,j+st*.47,pe-.07,H),Si(j,H,"e",!1),Si(j,H,"e",!0)),(q*11+X*7)%2===0){const Wt=(q*37+X*53)%100/100,Zt=j+(Wt-.5)*1.4,ut=H+((q*19+X*41)%100/100-.5)*1.4,Qt=.65+Wt*.85,Xt=new Ki().setFromEuler(new Wn(-Math.PI*.5,Wt*Math.PI*2,0,"YXZ"));at.push(new Ne().compose(new D(Zt,.005,ut),Xt,new D(Qt,Qt*(.75+Wt*.4),1)))}const Pe=[[-1,-1,!ue(q-1,X)&&!ue(q,X-1)],[1,-1,!ue(q+1,X)&&!ue(q,X-1)],[-1,1,!ue(q-1,X)&&!ue(q,X+1)],[1,1,!ue(q+1,X)&&!ue(q,X+1)]];for(const[Wt,Zt,ut]of Pe){if(!ut)continue;const Qt=j+Wt*(st*.465),Xt=H+Zt*(st*.465);ze(rt.pilaster,Qt,pe*.5,Xt),ze(rt.cap,Qt,pe-.07,Xt),ze(rt.foot,Qt,.12,Xt)}if((q+X)%2===1&&!ue(q,X-1)){const Wt=H-st*.5,Zt=j-1.15,ut=j+1.15,Qt=2.52;for(const Kt of[Zt,ut]){const we=new K(F(.18,.2,.09,.6),h);we.position.set(Kt,Qt,Wt+.045),e.add(we);const Ke=new K(ks,Q);Ke.scale.set(.84,.84,1),Ke.position.set(Kt,Qt,Wt+.094),e.add(Ke);for(const[On,Ln]of[[-.06,-.068],[.06,-.068],[-.06,.068],[.06,.068]]){const Dn=new K(Ua,$);Dn.position.set(Kt+On,Qt+Ln,Wt+.105),e.add(Dn)}const Ce=new K(new oe(.022,.022,.06,8),$);Ce.rotation.z=Math.PI*.5,Ce.position.set(Kt+(Kt<j?.1:-.1),Qt-.02,Wt+.065),e.add(Ce)}const Xt=new yo([new D(Zt+.1,Qt-.02,Wt+.065),new D(j-.42,Qt-.22,Wt+.085),new D(j+.42,Qt-.24,Wt+.085),new D(ut-.1,Qt-.02,Wt+.065)]),Vt=new K(new lr(Xt,18,.015,7,!1),gt);e.add(Vt);for(const[Kt,we]of[[.28,dt],[.72,Lt]]){const Ke=Xt.getPoint(Kt),Ce=new K(new oe(.02,.02,.036,8),we);Ce.rotation.z=Math.PI*.5,Ce.position.copy(Ke),e.add(Ce)}}if((q*7+X*13)%3===0){const Wt=2+(q+X)%2;for(let Zt=0;Zt<Wt;Zt++){const ut=(q*17+X*29+Zt*11)%100/100*Math.PI*2,Qt=.85+(Zt*37+q)%10*.05,Xt=j+Math.cos(ut)*Qt,Vt=H+Math.sin(ut)*Qt,Kt=.09+Zt*13%6*.025,we=.045+Zt*19%4*.015,Ke=.08+Zt*11%5*.022,Ce=new K(new Yo(Math.max(Kt,Ke)*.58,0),Zt%3===0?h:n);Ce.scale.set(1,we/Math.max(Kt,Ke),Ke/Kt),Ce.position.set(Xt,we*.55,Vt),Ce.rotation.set(Zt*.6,Zt*1.3,Zt*.4),e.add(Ce),kt.push({kind:"debris",mesh:Ce,material:Zt%3===0?"metal":"concrete",mass:Zt%3===0?1.8:1.3}),ie.push({type:"debris",label:Zt%3===0?"Подобрать обломок":"Подобрать камень",group:Ce,hitPos:Ce.position.clone(),radius:.7,collected:!1})}}}}const Mt=(X,q,j,H=!0,_t=null)=>{if(!j.length)return;const nt=new Kd(X,q,j.length);for(let At=0;At<j.length;At++)nt.setMatrixAt(At,j[At]),_t&&_t[At]&&nt.setColorAt(At,_t[At]);nt.instanceMatrix.needsUpdate=!0,nt.instanceColor&&(nt.instanceColor.needsUpdate=!0),nt.receiveShadow=H,e.add(nt)};Mt(re,V(n),Dt.mat,!0,vt.mat),Mt(re,V(i),Dt.alt,!0,vt.alt),Mt(re,V(a),Dt.clean,!0,vt.clean),Mt(re,V(r),Dt.stencil,!0,vt.stencil),Mt(Ge,o,yt,!0,he),Mt(on,l,me,!1,Le),Mt(Hs,U,z,!1),Mt(Dr,U,St,!1),Mt(Ws,O,at,!1),Mt(Pt,l,rt.beam,!1),Mt(de,c,rt.duct,!1),Mt(De,Q,rt.flangeDuct,!1),Mt(Ir,E,rt.grille,!1),Mt(mt,u,rt.pipe,!1),Mt(Lr,Q,rt.hanger,!1),Mt(it,Q,rt.flange,!1),Mt(sn,Q,rt.bbNS,!1),Mt(P,Q,rt.bbEW,!1),Mt(T,l,rt.crownNS,!1),Mt(k,l,rt.crownEW,!1),Mt(ot,n,rt.pilaster,!1),Mt(Ni,Q,rt.cap,!1),Mt(Na,Q,rt.foot,!1),Mt(wt,Q,rt.archJamb,!0),Mt(pt,Q,rt.archLintelNS,!1),Mt(jt,Q,rt.archLintelEW,!1),Mt(ge,h,rt.archSillNS,!0),Mt(ln,h,rt.archSillEW,!0),Mt(ke,l,rt.bulkheadNS,!1),Mt(hi,l,rt.bulkheadEW,!1),Mt(za,jo,Ur,!1);const xe=(X,q,j)=>{const H=X*st,_t=q*st,nt=new vn,At=.88,Bt=1.96,xt=.34,Tt=new K(F(At,Bt,xt,1.25),c);Tt.position.y=Bt*.5,Tt.castShadow=!0,Tt.receiveShadow=!0,nt.add(Tt);const $t=new K(F(At+.02,.1,xt+.02,1),Q);$t.position.y=.05,nt.add($t);const ae=new K(F(At+.03,.04,xt+.03,1),Q);ae.position.y=Bt+.015,nt.add(ae);const Me=new K(new Jt(.02,Bt-.14,.018),h);Me.position.set(0,Bt*.5+.04,xt*.5+.006),nt.add(Me);for(const we of[-1,1]){const Ke=we*.22,Ce=new K(new Fn(.28,.14),E);Ce.position.set(Ke,Bt-.26,xt*.5+.007),nt.add(Ce);const On=new K(new Fn(.28,.11),E);On.position.set(Ke,.28,xt*.5+.007),nt.add(On);const Ln=new K(new Jt(.022,.14,.034),Ot);Ln.position.set(we*.068,1.04,xt*.5+.018),nt.add(Ln);const Dn=new K(new Jt(.11,.052,.01),$);Dn.position.set(Ke,Bt-.48,xt*.5+.007),nt.add(Dn);for(const le of[.42,1.02,1.62]){const cn=new K(new oe(.011,.011,.068,8),h);cn.position.set(we*(At*.5-.01),le,xt*.5+.008),nt.add(cn)}}const Pe=new K(new Jt(.055,.026,.028),h);Pe.position.set(0,1.04,xt*.5+.018),nt.add(Pe);const Wt=new K(new Jt(.036,.044,.02),$);Wt.position.set(0,1.005,xt*.5+.024),nt.add(Wt);const Zt=st*.5-xt*.5-.01;let ut=0,Qt=0,Xt=0,Vt=At*.5,Kt=xt*.5;j==="n"?(Qt=-Zt,Xt=0):j==="s"?(Qt=Zt,Xt=Math.PI):j==="w"?(ut=-Zt,Xt=Math.PI*.5,Vt=xt*.5,Kt=At*.5):(ut=Zt,Xt=-Math.PI*.5,Vt=xt*.5,Kt=At*.5),nt.position.set(H+ut,0,_t+Qt),nt.rotation.y=Xt,e.add(nt),tt(H+ut,_t+Qt,Vt*2.4,Kt*2.4),ht.push({minX:H+ut-Vt,maxX:H+ut+Vt,minZ:_t+Qt-Kt,maxZ:_t+Qt+Kt})},Te=t===1?[[3,1,"n"],[7,1,"n"],[5,9,"s"],[9,7,"s"],[11,3,"e"],[1,7,"w"]]:[[3,1,"n"],[7,1,"n"],[5,5,"s"],[11,3,"e"],[1,7,"w"],[9,7,"s"]];for(const[X,q,j]of Te){if(!ue(X,q))continue;(j==="n"?!ue(X,q-1):j==="s"?!ue(X,q+1):j==="w"?!ue(X-1,q):!ue(X+1,q))&&xe(X,q,j)}const ee=[[2,1,1.05],[5,2,1.15],[9,2,.95],[3,5,1.1],[6,5,1.35],[9,5,1],[2,7,1.2],[7,8,1.05],[10,9,1.15]],He=new Fn(2.2,2.2);for(const[X,q,j]of ee){const H=new K(He,C);H.rotation.x=-Math.PI*.5,H.position.set(X*st+(X%2===0?.25:-.2),.012,q*st+(q%2===0?-.2:.25)),H.scale.set(j,j*.85,1),H.rotation.z=(X*1.7+q*.9)%Math.PI,e.add(H),qt.push({x:H.position.x,z:H.position.z,radius:.88*j})}const Oe=(X,q,j,H,_t,nt=!1)=>{const At=X*st,Bt=q*st,xt=new vn;xt.position.set(At,pe,Bt);const Tt=new K(new Jt(.2,.06,.2),h);Tt.position.y=-.03,xt.add(Tt);for(const Xt of[-.46,.46]){const Vt=new K(new oe(.012,.012,.24,6),h);Vt.position.set(Xt,-.12,0),xt.add(Vt)}const $t=new K(new Jt(1.36,.045,.3),b);$t.position.y=-.22,xt.add($t);for(const Xt of[-.155,.155]){const Vt=new K(new Jt(1.36,.09,.018),b);Vt.position.set(0,-.26,Xt),Vt.rotation.x=Xt<0?.32:-.32,xt.add(Vt)}for(const Xt of[-.62,.62]){const Vt=new K(new Jt(.06,.1,.28),h);Vt.position.set(Xt,-.265,0),xt.add(Vt)}const ae=K1(j);for(const Xt of[-.068,.068]){const Vt=new K(new oe(.022,.022,1.18,12),ae);Vt.rotation.z=Math.PI*.5,Vt.position.set(0,-.275,Xt),xt.add(Vt)}for(let Xt=-2;Xt<=2;Xt++){const Vt=new K(new Jt(.012,.012,.31),h);Vt.position.set(Xt*.26,-.322,0),xt.add(Vt)}for(const Xt of[-.11,.11]){const Vt=new K(new Jt(1.22,.01,.01),h);Vt.position.set(0,-.322,Xt),xt.add(Vt)}const Me=new K(new oe(.01,.01,.22,6),et);Me.position.set(-.18,-.11,.05),xt.add(Me);const Pe=new ar({map:L,color:j,transparent:!0,opacity:.28,depthWrite:!1,blending:Zi}),Wt=new Mo(Pe);Wt.position.set(0,-.32,0),Wt.scale.set(2,.88,1),xt.add(Wt);const Zt=new gi({map:I,color:j,transparent:!0,opacity:.11,depthWrite:!1,side:Ri,blending:Zi}),ut=new K(new oe(.32,1.55,2.75,16,1,!0),Zt);ut.position.set(0,-1.68,0),xt.add(ut),e.add(xt);const Qt={color:new se(j),intensity:H,distance:_t};Ae.push({pos:new D(At,pe-.52,Bt),light:Qt,bulbMat:ae,haloMat:Pe,coneMat:Zt,baseColor:new se(j),offColor:new se(1447444),flicker:nt,phase:Math.random()*100,baseIntensity:H,isOn:!0})};Oe(1,1,9383462,2.5,11,!1),Oe(6,1,9736582,2.6,12,!0),Oe(11,1,8685950,2.2,10,!0),Oe(2,5,9275772,2.3,11,!0),Oe(6,5,9999234,2.8,12,!0),Oe(10,5,8620157,2.1,10,!1),Oe(1,9,8815222,2.1,10,!0),Oe(6,9,9275772,2.4,11,!1),Oe(11,9,9383462,2.7,11,!1);const an=(X,q,j,H,_t,nt,At=!0)=>{const Bt=new K(F(j,H,_t,1.4),nt);return Bt.position.set(X,H*.5,q),Bt.castShadow=!0,Bt.receiveShadow=!0,e.add(Bt),At&&ht.push({minX:X-j*.5,maxX:X+j*.5,minZ:q-_t*.5,maxZ:q+_t*.5}),Bt},Fe=(X,q,j="olive")=>{const H=new vn;H.position.set(X,.47,q);const _t=j==="red"?v:m,nt=new K(new oe(.305,.305,.92,36),_t);nt.castShadow=!0,nt.receiveShadow=!0,H.add(nt);for(const xt of[-1,1]){const Tt=new K(new $i(.302,.016,12,36),h);Tt.rotation.x=Math.PI*.5,Tt.position.y=xt*.456,H.add(Tt)}for(const xt of[-.16,.16]){const Tt=new K(new $i(.307,.015,10,36),_t);Tt.rotation.x=Math.PI*.5,Tt.position.y=xt,H.add(Tt)}const At=new K(new oe(.288,.288,.012,36),h);At.position.y=.448,H.add(At);for(const[xt,Tt,$t]of[[.14,.08,.036],[-.15,-.07,.02]]){const ae=new K(new oe($t*1.25,$t*1.35,.02,16),c);ae.position.set(xt,.458,Tt),H.add(ae);const Me=new K(new oe($t,$t,.022,6),$);Me.position.set(xt,.468,Tt),H.add(Me)}e.add(H);const Bt=tt(X,q,.96,.96);kt.push({kind:"barrel",mesh:H,shadow:Bt,radius:.318,height:.94,material:"metal",mass:16})},hn=(X,q,j,H,_t,nt,At=0,Bt=!0,xt=0)=>{const Tt=new vn;Tt.position.set(X,j+_t*.5,q),Tt.rotation.y=At;const $t=d[xt%d.length],ae=d[(xt+1)%d.length],Me=new K(new Jt(H-.05,_t-.05,nt-.05),$t);Me.castShadow=!0,Me.receiveShadow=!0,Tt.add(Me);const Pe=.048,Wt=.068;for(const Vt of[-1,1])for(const Kt of[-1,1]){const we=new K(new Jt(Wt,_t,Wt),ae);we.position.set(Vt*(H*.5-Wt*.45),0,Kt*(nt*.5-Wt*.45)),Tt.add(we);for(const Ke of[-1,1]){const Ce=new K(new Jt(.082,.082,.082),Q);Ce.position.set(Vt*(H*.5-.036),Ke*(_t*.5-.036),Kt*(nt*.5-.036)),Tt.add(Ce)}}for(const Vt of[-1,1]){for(const Kt of[-1,1]){const we=new K(new Jt(H,Wt,Pe),ae);we.position.set(0,Vt*(_t*.5-Wt*.45),Kt*(nt*.5-Pe*.45)),Tt.add(we)}for(const Kt of[-1,1]){const we=new K(new Jt(Pe,Wt,nt),ae);we.position.set(Kt*(H*.5-Pe*.45),Vt*(_t*.5-Wt*.45),0),Tt.add(we)}}const Zt=Math.hypot(H-Wt*1.4,_t-Wt*1.4),ut=Math.atan2(_t-Wt*1.4,H-Wt*1.4),Qt=xt%2===0?1:-1;for(const Vt of[-1,1]){const Kt=new K(new Jt(Zt,.056,.026),ae);Kt.position.set(0,0,Vt*(nt*.5-.022)),Kt.rotation.z=(Vt>0?ut:-ut)*Qt,Tt.add(Kt)}e.add(Tt);const Xt=j===0?tt(X,q,H*1.48,nt*1.48):null;return kt.push({kind:"crate",mesh:Tt,shadow:Xt,w:H,h:_t,d:nt,material:"wood",mass:j>0?7:28}),Tt};hn(3*st+1.1,1*st-1.1,0,.9,.9,.9,.04,!0,0),hn(3*st+1.08,1*st-1.12,.9,.72,.72,.72,-.14,!1,2),Fe(1*st-1.25,2*st+.9,"olive"),Fe(1*st-.62,2*st+1.22,"red"),hn(7*st+1.2,1*st-1.1,0,1,.85,.8,-.06,!0,1),an(9*st-1.25,1*st-.9,.65,2.2,1.4,c),Fe(11*st+1.25,2*st+.7,"red"),hn(1*st-1.2,7*st+1.1,0,.85,.85,.85,.08,!0,2),Fe(3*st+1.2,7*st-1.1,"olive"),hn(5*st+1.25,9*st+1.1,0,.85,.78,1.18,.03,!0,1),Fe(7*st+1.15,9*st+1.2,"red");const Ft=(X,q,j="north")=>{const H=X*st,_t=q*st,nt=new vn;j==="north"?nt.position.set(H,2.05,_t-st*.5+.008):j==="south"?(nt.position.set(H,2.05,_t+st*.5-.008),nt.rotation.y=Math.PI):j==="west"?(nt.position.set(H-st*.5+.008,2.05,_t),nt.rotation.y=Math.PI*.5):(nt.position.set(H+st*.5-.008,2.05,_t),nt.rotation.y=-Math.PI*.5);const At=new K(new Jt(.3,.22,.016),Q);At.position.z=.008,nt.add(At);const Bt=new oe(.008,.008,.012,6);for(const cn of[-.125,.125])for(const An of[-.088,.088]){const gn=new K(Bt,Ot);gn.rotation.x=Math.PI*.5,gn.position.set(cn,An,.02),nt.add(gn)}const xt=new K(new Jt(.256,.184,.068),Q);xt.position.z=.05,nt.add(xt);const Tt=new K(new Fn(.252,.18),S);Tt.position.z=.085,nt.add(Tt);for(const cn of[-.132,.132])for(const An of[-.048,0,.048]){const gn=new K(new Jt(.012,.012,.056),Q);gn.position.set(cn,An,.05),nt.add(gn)}const $t=new K(new Jt(.272,.012,.098),Q);$t.position.set(0,.094,.062),nt.add($t);const ae=-.052,Me=-.004,Pe=new K(new oe(.052,.056,.028,20),Q);Pe.rotation.x=Math.PI*.5,Pe.position.set(ae,Me,.094),nt.add(Pe);const Wt=new K(new $i(.045,.0055,8,22),et);Wt.position.set(ae,Me,.106),nt.add(Wt);const Zt=new K(new oe(.043,.043,.008,20),w);Zt.rotation.x=Math.PI*.5,Zt.position.set(ae,Me,.106),nt.add(Zt);const ut=new K(new $i(.036,.003,6,20),$);ut.position.set(ae,Me,.111),nt.add(ut);const Qt=new K(new Jt(.088,.005,.005),Q);Qt.position.set(ae,Me,.116),nt.add(Qt);const Xt=new K(new Jt(.005,.088,.005),Q);Xt.position.set(ae,Me,.116),nt.add(Xt);const Vt=.068,Kt=.024,we=new K(new oe(.019,.022,.018,14),Q);we.rotation.x=Math.PI*.5,we.position.set(Vt,Kt,.09),nt.add(we);const Ke=new gi({color:5208136}),Ce=new K(new Ph(.011,12,8),Ke);Ce.scale.set(1,1,.65),Ce.position.set(Vt,Kt,.096),nt.add(Ce);const On=new K(new Jt(.044,.006,.022),Q);On.position.set(Vt,Kt+.019,.098),nt.add(On);const Ln=new K(new oe(.015,.017,.032,8),$);Ln.position.set(.06,.112,.048),nt.add(Ln);const Dn=new K(new oe(.011,.011,.52,8),gt);Dn.position.set(.06,.38,.048),nt.add(Dn);const le=new K(new Jt(.046,.022,.036),Q);le.position.set(.06,.48,.038),nt.add(le),e.add(nt),be.push({pos:nt.position.clone(),ledMat:Ke,cooldown:0,alertTimer:0})};t===1?(Ft(5,1,"north"),Ft(6,5,"north"),Ft(7,9,"south")):(Ft(5,1,"north"),Ft(6,7,"north"),Ft(7,9,"south"));const Je=11*st+st*.49,fe=9*st,mn=new vn,ii=new Jt(.14,2.65,2.15),Zn=new K(ii,_);Zn.position.set(Je,1.325,fe);for(const X of[-.88,-.05,.88]){const q=new K(new Jt(.032,.08,1.98),Q);q.position.set(-.075,X,0),Zn.add(q)}const Fi=new K(new Jt(.045,.04,.72),Ot);Fi.position.set(-.1,-.22,0),Zn.add(Fi),e.add(Zn);for(const X of[-1.14,1.14]){const q=new K(F(.24,2.76,.16,1.5),Q);q.position.set(Je-.03,1.38,fe+X),mn.add(q);for(const j of[.35,1.05,1.75,2.45]){const H=new K(new oe(.016,.016,.025,6),$);H.rotation.z=Math.PI*.5,H.position.set(Je-.155,j,fe+X),mn.add(H)}}const We=new K(F(.32,.035,2.38,1.4),h);We.position.set(Je-.06,.017,fe),mn.add(We);const rn=new K(F(.08,.28,.16,.6),Q);rn.position.set(Je-.05,1.28,fe-1.36),mn.add(rn);const si=new K(new oe(.024,.026,.02,12),$);si.rotation.z=Math.PI*.5,si.position.set(Je-.095,1.28,fe-1.36),mn.add(si);const $e=new K(new oe(.012,.012,1.45,6),h);if($e.position.set(Je-.05,2.12,fe-1.36),mn.add($e),e.add(mn),t===2){const X=new K(new Fn(2.15,2.65),new gi({color:9345180}));X.rotation.y=-Math.PI*.5,X.position.set(Je+.06,1.325,fe),e.add(X)}const di=new K(ct,Q);di.position.set(Je-.03,2.76,fe),e.add(di);const Bi=new K(new Jt(.16,.2,.54),Q);Bi.position.set(Je-.06,2.98,fe),e.add(Bi);const Oa=new gi({color:9383210}),nu=new K(new Jt(.08,.12,.44),Oa);nu.position.set(Je-.12,2.98,fe),e.add(nu);const iu={type:"elevator",label:t===1?"Лифт закрыт":"Шлюз заблокирован",mesh:Zn,open:!1,openProgress:0,baseY:1.325,hitPos:new D(Je-.2,1.4,fe),radius:1.45};ie.push(iu);let Qo=null;const su=[],tl=(X,q,j,H=!1,_t=0,nt=0,At=0)=>{const Bt=X*st+nt,xt=q*st+At;let Tt=.82,$t=Bt,ae=xt;if(H)Tt=.834,$t=Bt+.22,ae=xt-.12;else{const Pe=ql(Bt,xt,ft,_t,.74,.66,.48);e.add(Pe.group),ht.push({minX:Bt-.33,maxX:Bt+.33,minZ:xt-.24,maxZ:xt+.24}),Tt=Pe.topY+.006}const Me=y_($t,ae,Tt,_t+.15,x);e.add(Me),ie.push({type:"note",noteId:j,label:"Прочитать журнал",group:Me,hitPos:new D($t,Tt+.04,ae),radius:.9,collected:!1})},Nr=(X,q,j,H=0,_t=0,nt=0)=>{const At=X*st+_t,Bt=q*st+nt,xt=ql(At,Bt,ft,H,.72,.68,.48);e.add(xt.group),tt(At,Bt,1.02,.78),kt.push({kind:"table",mesh:xt.group,w:.68,h:.72,d:.48,material:"metal"}),ht.push({minX:At-.34,maxX:At+.34,minZ:Bt-.24,maxZ:Bt+.24});const Tt=__(ft);Tt.group.rotation.order="YXZ",Tt.group.rotation.z=Math.PI*.5,Tt.group.rotation.y=.42,Tt.group.position.set(At-.04,xt.topY+.045,Bt+.02),e.add(Tt.group);const $t=new Mo(new ar({map:L,color:Tt.haloColor,transparent:!0,opacity:.42,depthWrite:!1,blending:Zi}));$t.position.set(At-.04,xt.topY+.14,Bt+.02),$t.scale.set(.62,.42,1),e.add($t);const ae=new K(new oe(.032,.032,.022,12),h);ae.position.set(At+.16,xt.topY+.011,Bt-.08),e.add(ae),ie.push({type:"battery",id:j,label:"Батарейка для фонаря",group:Tt.group,halo:$t,hitPos:new D(At,xt.topY+.08,Bt),radius:.85,collected:!1})};if(t===1){const X=11*st,q=9*st+st*.5-.09,j=new vn;j.position.set(X,1.42,q);const H=new K(new Jt(.96,1.06,.18),Q);j.add(H);const _t=new K(new Fn(.94,1.04),R);_t.rotation.y=Math.PI,_t.position.z=-.092,j.add(_t);for(const Tt of[-.32,.32]){const $t=new K(new oe(.016,.016,.09,8),Ot);$t.position.set(.475,Tt,-.09),j.add($t)}const nt=new K(new Jt(.04,.14,.03),Ot);nt.position.set(-.42,0,-.105),j.add(nt);const At=[];for(let Tt=0;Tt<3;Tt++){const $t=(Tt-1)*.255,ae=new K(new Jt(.16,.34,.03),et);ae.position.set($t,.01,-.105),j.add(ae);for(const Wt of[-.12,.12]){const Zt=new K(new Jt(.09,.036,.048),$);Zt.position.set($t,.01+Wt,-.125),j.add(Zt)}const Me=new Be({color:1710359,emissive:9383210,emissiveIntensity:1.05,roughness:.4}),Pe=new K(new oe(.022,.022,.028,12),Me);Pe.rotation.x=Math.PI*.5,Pe.position.set($t,.22,-.102),j.add(Pe),At.push(Me)}for(const Tt of[-.26,-.09,.22]){const $t=new K(new oe(.026,.03,.055,8),$);$t.position.set(Tt,-.555,-.01),j.add($t);const ae=new K(new oe(.018,.018,.88,8),gt);ae.position.set(Tt,-1,-.01),j.add(ae)}const Bt={color:new se(9383210),intensity:1.4,distance:4.5,pos:new D(X,1.57,q-.55)};e.add(j),Qo={type:"panel",label:"Щиток",mesh:H,installed:0,slotMeshes:At,panelLight:Bt,hitPos:new D(X,1.42,q-.18),radius:1.1},ie.push(Qo);const xt=(Tt,$t,ae,Me=0,Pe=0,Wt=0)=>{const Zt=Tt*st+Pe,ut=$t*st+Wt,Qt=ql(Zt,ut,ft,Me,.82,.84,.56);e.add(Qt.group),tt(Zt,ut,1.24,.92),kt.push({kind:"table",mesh:Qt.group,w:.84,h:.82,d:.56,material:"metal"}),ht.push({minX:Zt-.42,maxX:Zt+.42,minZ:ut-.28,maxZ:ut+.28});const Xt=new K(new Jt(.46,.012,.28),et);Xt.position.set(Zt,Qt.topY+.006,ut),Xt.rotation.y=Me,e.add(Xt);const Vt=M_(ft);Vt.group.position.set(Zt,Qt.topY+.068,ut),Vt.group.rotation.y=Me+.08,e.add(Vt.group);const Kt=new Mo(new ar({map:L,color:Vt.haloColor,transparent:!0,opacity:.48,depthWrite:!1,blending:Zi}));Kt.position.set(Zt,Qt.topY+.18,ut),Kt.scale.set(.75,.48,1),e.add(Kt),ie.push({type:"fuse",id:ae,label:"Предохранитель для щитка",group:Vt.group,halo:Kt,hitPos:new D(Zt,Qt.topY+.09,ut),radius:.9,collected:!1})};xt(11,1,"f1",0,0,-1.18),xt(1,9,"f2",Math.PI,0,1.18),xt(6,5,"f3",0,0,-1.18),Nr(6,1,"b1",0,0,-1.18),Nr(1,5,"b2",Math.PI*.5,-1.18,0),tl(11,1,"n1",!0,0,0,-1.18),tl(1,9,"n2",!0,Math.PI,0,1.18)}else{const X=[[11,1,"v1",Math.PI],[1,9,"v2",0]];for(const[q,j,H,_t]of X){const nt=q*st,At=j*st,Bt=S_(nt,At,ft);Bt.group.rotation.y=_t,e.add(Bt.group),ht.push({minX:nt-.28,maxX:nt+.28,minZ:At-.28,maxZ:At+.28});const xt={type:"valve",id:H,label:"Сбросить давление",wheel:Bt.wheel,light:Bt.light,valveRed:Bt.valveRed,turned:!1,turnProgress:0,hitPos:new D(nt,1.32,At),radius:1.15};su.push(xt),ie.push(xt)}Nr(6,4,"b3",0,0,-1.05),Nr(6,9,"b4",Math.PI,0,1.18),tl(9,9,"n3",!1,Math.PI,0,1.18)}return{stage:t,levelGroup:e,colliders:ht,wallBoxes:Ht,physicsSpecs:kt,puddles:qt,lamps:Ae,sensors:be,interactables:ie,patrolTiles:ne,elevatorTarget:iu,elevIndicatorMat:Oa,elevatorLamp:Ae[Ae.length-1],panelTarget:Qo,valves:su,spawnPlayer:{x:1*st,z:1*st,yaw:-Math.PI*.5},spawnEntity:t===1?{x:10*st,z:5*st}:{x:10*st,z:3*st}}}function fd(s,t=4,e=!1){const n=Math.floor(s.sampleRate*t),i=s.createBuffer(1,n,s.sampleRate),a=i.getChannelData(0);let r=0,o=0,l=0,c=0,h=0,u=0,d=0;for(let f=0;f<n;f++){const g=Math.random()*2-1;e?(r=.99886*r+g*.0555179,o=.99332*o+g*.0750759,l=.969*l+g*.153852,c=.8665*c+g*.3104856,h=.55*h+g*.5329522,u=-.7616*u-g*.016898,a[f]=(r+o+l+c+h+u+d+g*.5362)*.11,d=g*.115926):a[f]=g}return i}function b_(s,t=3.2,e=2.6){const n=s.sampleRate,i=Math.floor(n*t),a=s.createBuffer(2,i,n),r=[[.011,.55],[.019,.42],[.027,.36],[.038,.3],[.049,.24],[.067,.19]];for(let o=0;o<2;o++){const l=a.getChannelData(o);let c=0;for(let u=0;u<i;u++){const d=u/i,f=(Math.random()*2-1)*Math.pow(1-d,e),g=.28+.6*d;c=c*g+f*(1-g),l[u]=c*.66}const h=o===0?0:.0024;for(const[u,d]of r){const f=Math.floor((u+h)*n);if(f+3<i){const g=(f+o)%2===0?1:-1;l[f]+=g*d*.75,l[f+1]+=g*d*.38,l[f+2]-=g*d*.18}}}return a}class T_{constructor(){this.ctx=null,this.master=null,this.dryBus=null,this.reverbSend=null,this.noiseBuf=null,this.pinkBuf=null,this.volume=.85,this.muted=!1,this.initialized=!1,this.lampNodes=[],this.entityPanner=null,this.entityOccFilter=null,this.entityOccGain=null,this.entityOccRevSend=null,this.entityBreathGain=null,this.entityBreathFilter=null,this.entityStepTimer=0,this.occTimer=0,this.precomputed=null,this.prewarmPromise=null,this.lastListenerPos={x:0,y:1.6,z:0},this.droneGain=null,this.tensionFilter=null,this.heartTimer=0,this.breathTimer=0,this.ambientEventTimer=2.5,this.powerHumOsc=null,this.powerHumGain=null,this.stepIndex=0,this.lastStepPitch=1,this.lastEntityStepPitch=1,this.brownBuf=null,this.forwardTmp={x:0,y:0,z:-1},this.upTmp={x:0,y:1,z:0}}prewarm(){return this.prewarmPromise?this.prewarmPromise:(this.prewarmPromise=new Promise(t=>{try{const e=new Worker(new URL(""+new URL("audioWorker-BuvdOZqo.js",import.meta.url).href,import.meta.url),{type:"module"});e.onmessage=n=>{this.precomputed=n.data,e.terminate(),t()},e.onerror=()=>{e.terminate(),t()},e.postMessage({sampleRate:48e3})}catch{t()}}),this.prewarmPromise)}_wrapBuffer(t,e){const n=this.ctx.createBuffer(1,t.length,e);return n.copyToChannel(t,0),n}init(){if(this.initialized){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.precomputed;e&&e.sampleRate===this.ctx.sampleRate?(this.noiseBuf=this._wrapBuffer(e.white,e.sampleRate),this.pinkBuf=this._wrapBuffer(e.pink,e.sampleRate),this.brownBuf=this._wrapBuffer(e.brown,e.sampleRate)):e?(this.noiseBuf=this._wrapBuffer(e.white,e.sampleRate),this.pinkBuf=this._wrapBuffer(e.pink,e.sampleRate),this.brownBuf=this._wrapBuffer(e.brown,e.sampleRate)):(this.noiseBuf=fd(this.ctx,4,!1),this.pinkBuf=fd(this.ctx,5,!0),this.brownBuf=(()=>{const r=Math.floor(this.ctx.sampleRate*4),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),l=o.getChannelData(0);let c=0;for(let h=0;h<r;h++){const u=Math.random()*2-1;c=(c+.045*u)/1.045,l[h]=c*3.4}return o})());const n=this.ctx.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=18,n.ratio.value=6,n.attack.value=.008,n.release.value=.16,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(n),n.connect(this.ctx.destination),this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=1,this.dryBus.connect(this.master);const i=this.ctx.createConvolver();if(e&&e.irL&&e.irR){const r=this.ctx.createBuffer(2,e.irL.length,e.sampleRate);r.copyToChannel(e.irL,0),r.copyToChannel(e.irR,1),i.buffer=r}else i.buffer=b_(this.ctx,3.1,2.5);this.precomputed=null;const a=this.ctx.createGain();a.gain.value=.42,this.reverbSend=this.ctx.createGain(),this.reverbSend.gain.value=1,this.reverbSend.connect(i),i.connect(a),a.connect(this.master),this._startAmbientBeds(),this._setupEntityLoop(),this.initialized=!0}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.04)}setPaused(t){if(!this.ctx||!this.master)return;const e=t?this.volume*.22:this.volume;this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.08)}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}_startAmbientBeds(){const t=this.ctx.currentTime;this.droneGain=this.ctx.createGain(),this.droneGain.gain.value=.13,this.tensionFilter=this.ctx.createBiquadFilter(),this.tensionFilter.type="lowpass",this.tensionFilter.frequency.value=110,this.tensionFilter.Q.value=2.2;const e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=38;const n=this.ctx.createOscillator();n.type="triangle",n.frequency.value=57.1;const i=this.ctx.createOscillator();i.type="sine",i.frequency.value=29;const a=this.ctx.createGain();a.gain.value=.35;const r=this.ctx.createGain();r.gain.value=.22;const o=this.ctx.createGain();o.gain.value=.55,e.connect(a),a.connect(this.tensionFilter),n.connect(r),r.connect(this.tensionFilter),i.connect(o),o.connect(this.tensionFilter),this.tensionFilter.connect(this.droneGain),this.droneGain.connect(this.dryBus);const l=this.ctx.createBufferSource();l.buffer=this.pinkBuf,l.loop=!0;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=195,c.Q.value=2.4;const h=this.ctx.createOscillator();h.frequency.value=.085;const u=this.ctx.createGain();u.gain.value=78,h.connect(u),u.connect(c.frequency);const d=this.ctx.createGain();d.gain.value=.095,l.connect(c),c.connect(d),d.connect(this.dryBus),d.connect(this.reverbSend),this.powerHumOsc=this.ctx.createOscillator(),this.powerHumOsc.type="sawtooth",this.powerHumOsc.frequency.value=50;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=180,this.powerHumGain=this.ctx.createGain(),this.powerHumGain.gain.value=0,this.powerHumOsc.connect(f),f.connect(this.powerHumGain),this.powerHumGain.connect(this.dryBus),e.start(t),n.start(t),i.start(t),l.start(t),h.start(t),this.powerHumOsc.start(t)}_makePanner(t,e,n,i=1.6,a=24,r=1.6){const o=this.ctx.createPanner();return o.panningModel="HRTF",o.distanceModel="inverse",o.refDistance=i,o.maxDistance=a,o.rolloffFactor=r,o.positionX.value=t,o.positionY.value=e,o.positionZ.value=n,o}_connectOccludedPanner(t,e=3.2,n=26,i=.9,a=.42){const r=this._makePanner(t.x,t.y,t.z,e,n,i);r.panningModel="equalpower";const o=this.lastListenerPos,l=Xl(o.x,o.z,t.x,t.z),c=Math.hypot(t.x-o.x,t.z-o.z),h=[16e3,920,460,260][l],u=18e3/(1+Math.max(0,c-5)*.09),d=this.ctx.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.min(h,u),d.Q.value=.72;const f=this.ctx.createGain();f.gain.value=[1,.76,.54,.34][l];const g=this.ctx.createGain();return g.gain.value=a+l*.12,r.connect(d),d.connect(f),f.connect(this.dryBus),d.connect(g),g.connect(this.reverbSend),r}registerFlickerLamps(t){if(this.initialized){for(const e of this.lampNodes)try{e.osc.stop(),e.panner.disconnect()}catch{}this.lampNodes=[];for(const e of t){if(!e.flicker)continue;const n=this._makePanner(e.pos.x,e.pos.y,e.pos.z,1,14,1.9),i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=98+Math.random()*6;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=260,a.Q.value=3.2;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=1800;const o=this.ctx.createGain();o.gain.value=0,i.connect(a),a.connect(o),o.connect(n),n.connect(r),r.connect(this.dryBus),r.connect(this.reverbSend),i.start(),this.lampNodes.push({lamp:e,osc:i,gain:o,panner:n,occFilter:r})}}}_setupEntityLoop(){this.entityPanner=this._makePanner(0,1.5,-20,3,32,1.05),this.entityPanner.panningModel="equalpower",this.entityOccFilter=this.ctx.createBiquadFilter(),this.entityOccFilter.type="lowpass",this.entityOccFilter.frequency.value=12e3,this.entityOccFilter.Q.value=.72,this.entityOccGain=this.ctx.createGain(),this.entityOccGain.gain.value=1,this.entityOccRevSend=this.ctx.createGain(),this.entityOccRevSend.gain.value=.65,this.entityPanner.connect(this.entityOccFilter),this.entityOccFilter.connect(this.entityOccGain),this.entityOccGain.connect(this.dryBus),this.entityOccFilter.connect(this.entityOccRevSend),this.entityOccRevSend.connect(this.reverbSend);const t=this.ctx.createBufferSource();t.buffer=this.pinkBuf,t.loop=!0,this.entityBreathFilter=this.ctx.createBiquadFilter(),this.entityBreathFilter.type="bandpass",this.entityBreathFilter.frequency.value=320,this.entityBreathFilter.Q.value=5.5;const e=this.ctx.createOscillator();e.frequency.value=.55;const n=this.ctx.createGain();n.gain.value=140,e.connect(n),n.connect(this.entityBreathFilter.frequency),this.entityBreathGain=this.ctx.createGain(),this.entityBreathGain.gain.value=.08,t.connect(this.entityBreathFilter),this.entityBreathFilter.connect(this.entityBreathGain),this.entityBreathGain.connect(this.entityPanner),t.start(),e.start()}updateListener(t){if(!this.initialized||!this.ctx)return;const e=this.ctx.listener,n=t.position;this.lastListenerPos.x=n.x,this.lastListenerPos.y=n.y,this.lastListenerPos.z=n.z,t.updateMatrixWorld();const i=t.matrixWorld.elements,a=-i[8],r=-i[9],o=-i[10],l=i[4],c=i[5],h=i[6];if(e.positionX){const u=this.ctx.currentTime;e.positionX.setTargetAtTime(n.x,u,.01),e.positionY.setTargetAtTime(n.y,u,.01),e.positionZ.setTargetAtTime(n.z,u,.01),e.forwardX.setTargetAtTime(a,u,.01),e.forwardY.setTargetAtTime(r,u,.01),e.forwardZ.setTargetAtTime(o,u,.01),e.upX.setTargetAtTime(l,u,.01),e.upY.setTargetAtTime(c,u,.01),e.upZ.setTargetAtTime(h,u,.01)}else e.setPosition&&(e.setPosition(n.x,n.y,n.z),e.setOrientation(a,r,o,l,c,h))}update(t,e){if(!this.initialized||!this.ctx||e.paused||e.ended)return;const n=this.ctx.currentTime;this.occTimer-=t;const i=this.occTimer<=0;if(i&&(this.occTimer=.1),this.entityPanner&&e.entityPos){this.entityPanner.positionX.setTargetAtTime(e.entityPos.x,n,.03),this.entityPanner.positionY.setTargetAtTime(1.55,n,.03),this.entityPanner.positionZ.setTargetAtTime(e.entityPos.z,n,.03);const o=e.entityMode==="chase";if(this.entityBreathGain.gain.setTargetAtTime(o?.52:.24,n,.12),this.entityBreathFilter.frequency.setTargetAtTime(o?680:380,n,.15),i&&this.entityOccFilter&&e.playerPos){const l=Xl(e.playerPos.x,e.playerPos.z,e.entityPos.x,e.entityPos.z),c=[16e3,1050,560,340][l],h=18e3/(1+Math.max(0,e.entityDist-4)*.09);this.entityOccFilter.frequency.setTargetAtTime(Math.min(c,h),n,.075),this.entityOccGain.gain.setTargetAtTime([1,.78,.56,.36][l],n,.08),this.entityOccRevSend.gain.setTargetAtTime(.55+l*.12,n,.09)}e.entityStepped&&this.playEntityStep(o?.92:.62)}const a=Math.max(0,Math.min(1,1-(e.entityDist-2.2)/16));this.droneGain&&this.tensionFilter&&(this.droneGain.gain.setTargetAtTime(.11+a*.24,n,.15),this.tensionFilter.frequency.setTargetAtTime(95+a*240,n,.18));for(const o of this.lampNodes){const l=o.lamp.isOn?.018:0;if(o.gain.gain.setTargetAtTime(l,n,.015),i&&o.occFilter&&e.playerPos){const c=Xl(e.playerPos.x,e.playerPos.z,o.lamp.pos.x,o.lamp.pos.z);o.occFilter.frequency.setTargetAtTime([2800,620,280,160][c],n,.12)}}let r=0;if(a>.16||e.stamina<.35){const o=Math.max(a,(.35-e.stamina)*1.6),l=64+o*96;this.heartTimer-=t,this.heartTimer<=0&&(this.heartTimer=60/l,this.playHeartbeat(Math.min(1,o)),r=Math.min(1,o))}if(e.stamina<.72||a>.45){const o=Math.max((.72-e.stamina)/.72,(a-.35)*1.1);this.breathTimer-=t,this.breathTimer<=0&&(this.breathTimer=1.65-o*.78,this.playPlayerBreath(Math.max(.1,Math.min(.85,o))))}return this.ambientEventTimer-=t,this.ambientEventTimer<=0&&(this.ambientEventTimer=2.6+Math.random()*5.2,this._triggerAmbientEvent(e.playerPos)),r}playFootstep(t,e,n){if(!this.initialized||!this.brownBuf)return;const i=this.ctx.currentTime,a=this.stepIndex++%2===0;let r=.84+Math.random()*.34;Math.abs(r-this.lastStepPitch)<.08&&(r=r>1?r-.14:r+.14),this.lastStepPitch=r;const o=a?.96:1.05,c=(n?.15:e?.42:.27)*(.86+Math.random()*.28),h=this.ctx.createStereoPanner();h.pan.value=(a?-.13:.13)+(Math.random()-.5)*.05,h.connect(this.dryBus);const u=this.ctx.createGain();u.gain.value=t?.42:e?.36:.26,h.connect(u),u.connect(this.reverbSend);const d=e?.095:n?.065:.082,f=this.ctx.createBufferSource();f.buffer=this.brownBuf;const g=Math.random()*3.1,M=this.ctx.createBiquadFilter();M.type="bandpass",M.frequency.value=(e?118:96)*r*o,M.Q.value=1.6+Math.random()*.9;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.value=(t?290:255)*r*(.9+Math.random()*.25),p.Q.value=1.4+Math.random()*.8;const m=this.ctx.createGain();m.gain.setValueAtTime(.001,i),m.gain.linearRampToValueAtTime(c*1.15,i+.004+Math.random()*.004),m.gain.exponentialRampToValueAtTime(.001,i+d),f.connect(M),f.connect(p),M.connect(m),p.connect(m),m.connect(h),f.start(i,g,d+.02);const v=(e?.036:n?.092:.062)*(.85+Math.random()*.35),b=(e?.075:.115)*(.85+Math.random()*.3),_=this.ctx.createBufferSource();_.buffer=this.pinkBuf;const C=this.ctx.createBiquadFilter();C.type="bandpass";const S=(t?520:380)*r;C.frequency.setValueAtTime(S,i+v),C.frequency.exponentialRampToValueAtTime(S*(1.85+Math.random()*.55),i+v+b),C.Q.value=t?.9:1.5+Math.random()*.7;const w=this.ctx.createGain();w.gain.setValueAtTime(.001,i+v),w.gain.linearRampToValueAtTime(c*(t?.52:.34),i+v+.014),w.gain.exponentialRampToValueAtTime(.001,i+v+b),_.connect(C),C.connect(w),w.connect(h),_.start(i+v,Math.random()*3.8,b+.03);const x=t?1:e?3+Math.floor(Math.random()*2):2+Math.floor(Math.random()*2);for(let E=0;E<x;E++){const R=i+.008+Math.random()*(v+.075),I=.007+Math.random()*.013,L=this.ctx.createBufferSource();L.buffer=this.pinkBuf;const B=this.ctx.createBiquadFilter();B.type="bandpass",B.frequency.value=950+Math.random()*1950,B.Q.value=3.6+Math.random()*2.4;const G=this.ctx.createGain(),N=c*(.045+Math.random()*.11);G.gain.setValueAtTime(.001,R),G.gain.linearRampToValueAtTime(N,R+.002),G.gain.exponentialRampToValueAtTime(.001,R+I),L.connect(B),B.connect(G),G.connect(h),L.start(R,Math.random()*3.5,I+.01)}if(t){const E=this.ctx.createBufferSource();E.buffer=this.brownBuf;const R=this.ctx.createBiquadFilter();R.type="lowpass",R.frequency.value=(e?480:340)*r;const I=this.ctx.createGain();I.gain.setValueAtTime(.001,i+.004),I.gain.linearRampToValueAtTime(c*.92,i+.011),I.gain.exponentialRampToValueAtTime(.001,i+.085),E.connect(R),R.connect(I),I.connect(h),E.start(i+.004,Math.random()*2.5,.11);const L=[{d:.008,f0:900,f1:1850,dur:.15,q:1,a:.46},{d:.038+Math.random()*.02,f0:2100,f1:980,dur:.19,q:1.45,a:.3}];for(const Z of L){const tt=this.ctx.createBufferSource();tt.buffer=this.pinkBuf;const et=this.ctx.createBiquadFilter();et.type="bandpass",et.frequency.setValueAtTime(Z.f0*(.88+Math.random()*.24),i+Z.d),et.frequency.exponentialRampToValueAtTime(Z.f1*(.88+Math.random()*.24),i+Z.d+Z.dur),et.Q.value=Z.q;const Q=this.ctx.createGain();Q.gain.setValueAtTime(.001,i+Z.d),Q.gain.linearRampToValueAtTime(c*Z.a,i+Z.d+.018),Q.gain.exponentialRampToValueAtTime(.001,i+Z.d+Z.dur),tt.connect(et),et.connect(Q),Q.connect(h),tt.start(i+Z.d,Math.random()*3,Z.dur+.04)}const B=e?8:6;for(let Z=0;Z<B;Z++){const tt=i+.022+Math.random()*.165,et=.009+Math.random()*.014,Q=520+Math.random()*1650,gt=this.ctx.createOscillator();gt.type="sine",gt.frequency.setValueAtTime(Q,tt),gt.frequency.exponentialRampToValueAtTime(Q*(1.28+Math.random()*.36),tt+et);const dt=this.ctx.createGain(),Lt=c*(.045+Math.random()*.085);dt.gain.setValueAtTime(.001,tt),dt.gain.linearRampToValueAtTime(Lt,tt+.002),dt.gain.exponentialRampToValueAtTime(.001,tt+et),gt.connect(dt),dt.connect(h),gt.start(tt),gt.stop(tt+et+.005)}const G=i+(e?.075:.115)+Math.random()*.03,N=this.ctx.createBufferSource();N.buffer=this.pinkBuf;const U=this.ctx.createBiquadFilter();U.type="bandpass",U.frequency.setValueAtTime(480+Math.random()*120,G),U.frequency.exponentialRampToValueAtTime(1180+Math.random()*240,G+.085),U.Q.value=1.9;const O=this.ctx.createGain();O.gain.setValueAtTime(.001,G),O.gain.linearRampToValueAtTime(c*.24,G+.016),O.gain.exponentialRampToValueAtTime(.001,G+.095),N.connect(U),U.connect(O),O.connect(h),N.start(G,Math.random()*3,.12)}if(!n||Math.random()<.6){const E=i+.02+Math.random()*.055,R=.08+Math.random()*.07,I=this.ctx.createBufferSource();I.buffer=this.pinkBuf;const L=this.ctx.createBiquadFilter();L.type="bandpass",L.frequency.value=1400+Math.random()*1100,L.Q.value=1.6;const B=this.ctx.createGain();B.gain.setValueAtTime(.001,E),B.gain.linearRampToValueAtTime(c*(.07+Math.random()*.07),E+.024),B.gain.exponentialRampToValueAtTime(.001,E+R),I.connect(L),L.connect(B),B.connect(h),I.start(E,Math.random()*3.8,R+.02)}}playEntityStep(t=.6){if(!this.initialized||!this.entityPanner||!this.brownBuf)return;const e=this.ctx.currentTime;let n=.8+Math.random()*.4;Math.abs(n-this.lastEntityStepPitch)<.1&&(n=n>1?n-.15:n+.15),this.lastEntityStepPitch=n;const i=this.ctx.createBufferSource();i.buffer=this.brownBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=110*n,a.Q.value=1.1;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=310*n,r.Q.value=1.3;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,e),o.gain.linearRampToValueAtTime(1.15*t,e+.008),o.gain.exponentialRampToValueAtTime(.001,e+.24),i.connect(a),i.connect(r),a.connect(o),r.connect(o),o.connect(this.entityPanner),i.start(e,Math.random()*2.8,.26);const l=.045+Math.random()*.06,c=.16+Math.random()*.18,h=this.ctx.createBufferSource();h.buffer=this.pinkBuf;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(640+Math.random()*340,e+l),u.frequency.exponentialRampToValueAtTime(310+Math.random()*140,e+l+c),u.Q.value=2.6+Math.random()*1.4;const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e+l),d.gain.linearRampToValueAtTime(.42*t,e+l+.045),d.gain.exponentialRampToValueAtTime(.001,e+l+c),h.connect(u),u.connect(d),d.connect(this.entityPanner),h.start(e+l,Math.random()*2.8,c+.03);for(let f=0;f<2;f++){const g=e+.015+Math.random()*.12,M=this.ctx.createBufferSource();M.buffer=this.pinkBuf;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.value=920+Math.random()*1200,p.Q.value=2.8;const m=this.ctx.createGain();m.gain.setValueAtTime(.001,g),m.gain.linearRampToValueAtTime(.18*t,g+.004),m.gain.exponentialRampToValueAtTime(.001,g+.025+Math.random()*.02),M.connect(p),p.connect(m),m.connect(this.entityPanner),M.start(g,Math.random()*3,.05)}}playFlashlightClick(t){if(!this.initialized)return;const e=this.ctx.currentTime;(t?[2400,1450]:[1850,980]).forEach((i,a)=>{const r=e+a*.022,o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=i,l.Q.value=4;const c=this.ctx.createGain();c.gain.setValueAtTime(.26,r),c.gain.exponentialRampToValueAtTime(.001,r+.022),o.connect(l),l.connect(c),c.connect(this.dryBus),o.start(r,Math.random(),.03)})}playPickup(t="fuse"){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(t==="stone"?760:980,e),i.frequency.exponentialRampToValueAtTime(t==="stone"?420:560,e+.11),i.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.24,e+.016),a.gain.exponentialRampToValueAtTime(.001,e+.13),n.connect(i),i.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2.5,.15);const r=this.ctx.createBufferSource();r.buffer=this.brownBuf;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=t==="battery"?190:t==="stone"?280:230;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e+.018),l.gain.linearRampToValueAtTime(t==="battery"?.42:.34,e+.024),l.gain.exponentialRampToValueAtTime(.001,e+.1),r.connect(o),o.connect(l),l.connect(this.dryBus),r.start(e+.018,Math.random()*2,.12);const c=t==="fuse"?[{d:.028,f:2150,dur:.024,a:.14},{d:.062,f:3180,dur:.018,a:.1}]:t==="stone"?[{d:.022,f:420,dur:.026,a:.18},{d:.024,f:960,dur:.016,a:.12}]:[{d:.032,f:1480,dur:.02,a:.13}];for(const h of c){const u=this.ctx.createOscillator();u.type="triangle",u.frequency.setValueAtTime(h.f+(Math.random()-.5)*140,e+h.d),u.frequency.exponentialRampToValueAtTime(h.f*.9,e+h.d+h.dur);const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e+h.d),d.gain.linearRampToValueAtTime(h.a,e+h.d+.002),d.gain.exponentialRampToValueAtTime(.001,e+h.d+h.dur),u.connect(d),d.connect(this.dryBus),d.connect(this.reverbSend),u.start(e+h.d),u.stop(e+h.d+h.dur+.008)}}playInstallFuse(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(42,e+.18);const i=this.ctx.createGain();i.gain.setValueAtTime(.45,e),i.gain.exponentialRampToValueAtTime(.001,e+.24),n.connect(i),i.connect(this.dryBus),i.connect(this.reverbSend),n.start(e),n.stop(e+.26);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2800,r.Q.value=3;const o=this.ctx.createGain();o.gain.setValueAtTime(.26,e+.05),o.gain.exponentialRampToValueAtTime(.001,e+.38),a.connect(r),r.connect(o),o.connect(this.reverbSend),a.start(e+.05,Math.random(),.36),this.powerHumGain&&this.powerHumOsc&&(this.powerHumOsc.frequency.setTargetAtTime(50+t*12,e,.25),this.powerHumGain.gain.setTargetAtTime(t*.045,e,.3))}playElevatorOpen(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(340,t),n.frequency.linearRampToValueAtTime(620,t+1.1),n.frequency.linearRampToValueAtTime(220,t+2.2),n.Q.value=4;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.42,t+.2),i.gain.linearRampToValueAtTime(.32,t+1.7),i.gain.exponentialRampToValueAtTime(.001,t+2.4),e.connect(n),n.connect(i),i.connect(this.dryBus),i.connect(this.reverbSend),e.start(t,0,2.5);const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(493.8,t+.05);const r=this.ctx.createGain();r.gain.setValueAtTime(.18,t+.05),r.gain.exponentialRampToValueAtTime(.001,t+1.6),a.connect(r),r.connect(this.reverbSend),a.start(t+.05),a.stop(t+1.7)}playHeartbeat(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=[{offset:0,freq:56,amp:.36*t},{offset:.19,freq:48,amp:.24*t}];for(const i of n){const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(i.freq,e+i.offset),a.frequency.exponentialRampToValueAtTime(24,e+i.offset+.12);const r=this.ctx.createGain();r.gain.setValueAtTime(.001,e+i.offset),r.gain.linearRampToValueAtTime(i.amp,e+i.offset+.015),r.gain.exponentialRampToValueAtTime(.001,e+i.offset+.16),a.connect(r),r.connect(this.dryBus),a.start(e+i.offset),a.stop(e+i.offset+.18)}}playPlayerBreath(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(420,e),i.frequency.linearRampToValueAtTime(640,e+.28),i.frequency.linearRampToValueAtTime(320,e+.72),i.Q.value=1.9;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.11*t,e+.22),a.gain.exponentialRampToValueAtTime(.001,e+.74),n.connect(i),i.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2,.78)}playSpotStinger(){if(!this.initialized)return;const t=this.ctx.currentTime;[103.8,110,293.6,311.1].forEach((n,i)=>{const a=this.ctx.createOscillator();a.type=i%2===0?"sawtooth":"triangle",a.frequency.setValueAtTime(n,t),a.frequency.exponentialRampToValueAtTime(n*.94,t+1.4);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(n*3.2,t),r.frequency.exponentialRampToValueAtTime(n*1.4,t+1.4),r.Q.value=2.6;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.16,t+.03),o.gain.exponentialRampToValueAtTime(.001,t+1.8),a.connect(r),r.connect(o),o.connect(this.dryBus),o.connect(this.reverbSend),a.start(t),a.stop(t+1.85)})}playCaughtScare(){if(!this.initialized||!this.brownBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.setValueAtTime(18e3,t),e.frequency.setValueAtTime(15e3,t+1.25),e.frequency.exponentialRampToValueAtTime(280,t+2.45),e.Q.value=.7;const n=this.ctx.createGain();n.gain.setValueAtTime(1.25,t),n.gain.setValueAtTime(1.05,t+1.35),n.gain.exponentialRampToValueAtTime(.001,t+2.65),e.connect(n),n.connect(this.dryBus);const i=this.ctx.createBufferSource();i.buffer=this.brownBuf;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=320;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(1.35,t+.008),r.gain.exponentialRampToValueAtTime(.001,t+.42),i.connect(a),a.connect(r),r.connect(e),r.connect(this.reverbSend),i.start(t,.2,.45);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=2100,l.Q.value=1.4;const c=this.ctx.createGain();c.gain.setValueAtTime(.82,t),c.gain.exponentialRampToValueAtTime(.001,t+.14),o.connect(l),l.connect(c),c.connect(e),o.start(t,.1,.16);for(let S=0;S<5;S++){const w=t+.04+S*.052+Math.random()*.02,x=this.ctx.createBufferSource();x.buffer=this.noiseBuf;const E=this.ctx.createBiquadFilter();E.type="bandpass",E.frequency.value=1950+Math.random()*2400,E.Q.value=4;const R=this.ctx.createGain();R.gain.setValueAtTime(.001,w),R.gain.linearRampToValueAtTime(.45-S*.05,w+.003),R.gain.exponentialRampToValueAtTime(.001,w+.04+Math.random()*.025),x.connect(E),E.connect(R),R.connect(e),x.start(w,Math.random()*2.5,.08)}const h=this.ctx.createWaveShaper(),u=new Float32Array(512);for(let S=0;S<512;S++){const w=S*2/512-1;u[S]=Math.tanh(w*2.4)}h.curve=u;const d=this.ctx.createBufferSource();d.buffer=this.pinkBuf;const f=this.ctx.createGain();f.gain.value=1.15,f.connect(h),h.connect(e),h.connect(this.reverbSend);const g=[{f0:540,f1:185,q:3.1,amp:.78},{f0:1240,f1:390,q:3.8,amp:.68},{f0:2550,f1:920,q:4.5,amp:.45}];for(const S of g){const w=this.ctx.createBiquadFilter();w.type="bandpass",w.frequency.setValueAtTime(S.f0,t+.015),w.frequency.exponentialRampToValueAtTime(S.f1,t+1.45),w.Q.value=S.q;const x=this.ctx.createGain();x.gain.setValueAtTime(.001,t+.015),x.gain.linearRampToValueAtTime(S.amp,t+.06),x.gain.exponentialRampToValueAtTime(.001,t+1.6),d.connect(w),w.connect(x),x.connect(f)}d.start(t+.015,Math.random()*1.5,1.65);const M=[{f0:73.4,f1:65.4,type:"sawtooth",amp:.22,lp:460},{f0:103.8,f1:98,type:"triangle",amp:.34,lp:900},{f0:466.2,f1:440,type:"sawtooth",amp:.14,lp:1800},{f0:493.9,f1:466.2,type:"sawtooth",amp:.14,lp:1950}];for(const S of M){const w=this.ctx.createOscillator();w.type=S.type,w.frequency.setValueAtTime(S.f0,t),w.frequency.exponentialRampToValueAtTime(S.f1,t+1.8);const x=this.ctx.createBiquadFilter();x.type="lowpass",x.frequency.value=S.lp;const E=this.ctx.createGain();E.gain.setValueAtTime(.001,t),E.gain.linearRampToValueAtTime(S.amp,t+.025),E.gain.exponentialRampToValueAtTime(.001,t+2.05),w.connect(x),x.connect(E),E.connect(e),E.connect(this.reverbSend),w.start(t),w.stop(t+2.1)}const p=t+.72,m=this.ctx.createBufferSource();m.buffer=this.brownBuf;const v=this.ctx.createBiquadFilter();v.type="lowpass",v.frequency.value=210;const b=this.ctx.createGain();b.gain.setValueAtTime(.001,p),b.gain.linearRampToValueAtTime(1.15,p+.012),b.gain.exponentialRampToValueAtTime(.001,p+.45),m.connect(v),v.connect(b),b.connect(this.dryBus),b.connect(this.reverbSend),m.start(p,.7,.5),setTimeout(()=>this.playHeartbeat(.9),1180);const _=this.ctx.createOscillator();_.type="sine",_.frequency.value=2850;const C=this.ctx.createGain();C.gain.setValueAtTime(.001,t+1.05),C.gain.linearRampToValueAtTime(.04,t+1.5),C.gain.exponentialRampToValueAtTime(.001,t+4.1),_.connect(C),C.connect(this.dryBus),_.start(t+1.05),_.stop(t+4.15)}playPaper(){if(!this.initialized)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=t+e*.055,i=this.ctx.createBufferSource();i.buffer=this.pinkBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1800+e*700+Math.random()*450,a.Q.value=1.8;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(.18-e*.03,n+.02),r.gain.exponentialRampToValueAtTime(.001,n+.11),i.connect(a),a.connect(r),r.connect(this.dryBus),i.start(n,Math.random()*3,.13)}}playValveTurn(){if(!this.initialized)return;const t=this.ctx.currentTime;for(let a=0;a<2;a++){const r=t+a*.34,o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(165+a*28,r),o.frequency.linearRampToValueAtTime(220+a*32,r+.18),o.frequency.linearRampToValueAtTime(135,r+.28);const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=540,l.Q.value=9;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,r),c.gain.linearRampToValueAtTime(.24,r+.05),c.gain.exponentialRampToValueAtTime(.001,r+.3),o.connect(l),l.connect(c),c.connect(this.dryBus),c.connect(this.reverbSend),o.start(r),o.stop(r+.32)}const e=this.ctx.createBufferSource();e.buffer=this.noiseBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(2600,t+.45),n.frequency.exponentialRampToValueAtTime(980,t+2.6),n.Q.value=1.1;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t+.45),i.gain.linearRampToValueAtTime(.42,t+.62),i.gain.exponentialRampToValueAtTime(.001,t+2.75),e.connect(n),n.connect(i),i.connect(this.dryBus),i.connect(this.reverbSend),e.start(t+.45,0,2.8)}playElevatorRide(){if(!this.initialized||!this.brownBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.brownBuf;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(120,t),n.frequency.linearRampToValueAtTime(210,t+1.8),n.frequency.linearRampToValueAtTime(95,t+3.2);const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.65,t+.35),i.gain.setValueAtTime(.55,t+2.6),i.gain.exponentialRampToValueAtTime(.001,t+3.35),e.connect(n),n.connect(i),i.connect(this.dryBus),e.start(t,.2,3.4);const a=t+1.55,r=this.ctx.createBufferSource();r.buffer=this.brownBuf;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=115,o.Q.value=1.4;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(1.1,a+.01),l.gain.exponentialRampToValueAtTime(.001,a+.55),r.connect(o),o.connect(l),l.connect(this.dryBus),l.connect(this.reverbSend),r.start(a,1.1,.6);const c=this.ctx.createOscillator();c.type="triangle",c.frequency.setValueAtTime(210,a),c.frequency.exponentialRampToValueAtTime(84,a+.48);const h=this.ctx.createGain();h.gain.setValueAtTime(.28,a),h.gain.exponentialRampToValueAtTime(.001,a+.55),c.connect(h),h.connect(this.reverbSend),c.start(a),c.stop(a+.58)}playWindExit(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(360,t),n.frequency.linearRampToValueAtTime(720,t+1.4),n.frequency.linearRampToValueAtTime(280,t+3.4),n.Q.value=1.6;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.32,t+.9),i.gain.exponentialRampToValueAtTime(.001,t+3.6),e.connect(n),n.connect(i),i.connect(this.dryBus),e.start(t,0,3.7)}playSensorBeep(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this._connectOccludedPanner(t,2.8,26,1,.48);for(let i=0;i<2;i++){const a=e+i*.145,r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(i===0?1040:880,a);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=2200;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.24,a+.012),l.gain.exponentialRampToValueAtTime(.001,a+.098),r.connect(o),o.connect(l),l.connect(n),r.start(a),r.stop(a+.11)}}playCrouch(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(t?980:1240,e),i.frequency.linearRampToValueAtTime(t?620:1580,e+.24),i.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(t?.14:.16,e+.055),a.gain.exponentialRampToValueAtTime(.001,e+.28),n.connect(i),i.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2.5,.3);const r=this.ctx.createBufferSource();r.buffer=this.pinkBuf;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=t?380+Math.random()*110:510+Math.random()*130,o.Q.value=2.1;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e+.08),l.gain.linearRampToValueAtTime(.075,e+.11),l.gain.exponentialRampToValueAtTime(.001,e+.2),r.connect(o),o.connect(l),l.connect(this.dryBus),r.start(e+.08,Math.random()*3,.14);const c=this.ctx.createBufferSource();c.buffer=this.pinkBuf;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=t?390:510,h.Q.value=2.1;const u=this.ctx.createGain();u.gain.setValueAtTime(.001,e+.03),u.gain.linearRampToValueAtTime(t?.045:.058,e+.11),u.gain.exponentialRampToValueAtTime(.001,e+.29),c.connect(h),h.connect(u),u.connect(this.dryBus),c.start(e+.03,Math.random()*2.5,.28)}playThrow(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.brownBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(220,t),n.frequency.exponentialRampToValueAtTime(640,t+.08),n.frequency.exponentialRampToValueAtTime(190,t+.18),n.Q.value=1.05;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.55,t+.045),i.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n),n.connect(i),i.connect(this.dryBus),e.start(t,Math.random()*2,.22)}playPhysicsImpact(t,e,n){if(!this.initialized||!this.brownBuf)return;const i=Math.max(0,Math.min(1,(e-.25)/5));if(i<.02)return;const a=this.ctx.currentTime,r=this._connectOccludedPanner(n,3.8,28,.85,.44),o=(.42+i*.92)*(.9+Math.random()*.2);if(t==="metal")[175+Math.random()*45,298+Math.random()*65,512+Math.random()*90].forEach((c,h)=>{const u=this.ctx.createOscillator();u.type=h===0?"triangle":"sine",u.frequency.setValueAtTime(c*(1+i*.08),a),u.frequency.exponentialRampToValueAtTime(c*.92,a+.28+i*.25);const d=this.ctx.createGain();d.gain.setValueAtTime(o*(.38/(h+1)),a),d.gain.exponentialRampToValueAtTime(.001,a+.26+i*.28),u.connect(d),d.connect(r),u.start(a),u.stop(a+.6)});else if(t==="wood"){const l=this.ctx.createBufferSource();l.buffer=this.brownBuf;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=145+i*95+Math.random()*40,c.Q.value=2.4;const h=this.ctx.createGain();h.gain.setValueAtTime(.001,a),h.gain.linearRampToValueAtTime(o*1.1,a+.005),h.gain.exponentialRampToValueAtTime(.001,a+.14+i*.12),l.connect(c),c.connect(h),h.connect(r),l.start(a,Math.random()*2.5,.3);const u=this.ctx.createBufferSource();u.buffer=this.noiseBuf;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.value=780+Math.random()*420,d.Q.value=3.2;const f=this.ctx.createGain();f.gain.setValueAtTime(o*.42,a),f.gain.exponentialRampToValueAtTime(.001,a+.055),u.connect(d),d.connect(f),f.connect(r),u.start(a,Math.random()*3,.08)}else{const l=(c,h,u)=>{const d=this.ctx.createBufferSource();d.buffer=this.brownBuf;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=(380+i*240)*u;const g=this.ctx.createGain();g.gain.setValueAtTime(.001,c),g.gain.linearRampToValueAtTime(o*1.45*h,c+.003),g.gain.exponentialRampToValueAtTime(.001,c+.055+i*.03),d.connect(f),f.connect(g),g.connect(r),d.start(c,Math.random()*2.4,.1);const M=[{f:(310+Math.random()*90)*u,dur:.032,a:.42},{f:(720+Math.random()*220)*u,dur:.024,a:.36},{f:(1280+Math.random()*380)*u,dur:.017,a:.22}];for(const p of M){const m=this.ctx.createOscillator();m.type="triangle",m.frequency.setValueAtTime(p.f,c),m.frequency.exponentialRampToValueAtTime(p.f*.93,c+p.dur);const v=this.ctx.createGain();v.gain.setValueAtTime(.001,c),v.gain.linearRampToValueAtTime(o*p.a*h,c+.0015),v.gain.exponentialRampToValueAtTime(.001,c+p.dur),m.connect(v),v.connect(r),m.start(c),m.stop(c+p.dur+.008)}};l(a,1,.94+Math.random()*.14),e>1.8&&l(a+.065+Math.random()*.045,.42,1.08+Math.random()*.12)}}playPhysicsScrape(t,e,n){if(!this.initialized)return;const i=Math.max(0,Math.min(1,(e-.18)/3.2));if(i<.05)return;const a=this.ctx.currentTime,r=this._connectOccludedPanner(n,3.4,24,.9,.25),o=this.ctx.createBufferSource();o.buffer=t==="metal"?this.pinkBuf:this.brownBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=t==="metal"?320+i*280+Math.random()*90:190+i*180+Math.random()*60,l.Q.value=t==="metal"?3.2:1.6;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,a),c.gain.linearRampToValueAtTime(i*(t==="metal"?.36:.44),a+.025),c.gain.exponentialRampToValueAtTime(.001,a+.15),o.connect(l),l.connect(c),c.connect(r),o.start(a,Math.random()*2.8,.17)}_triggerAmbientEvent(t){if(!this.initialized||!t)return;const e=this.ctx.currentTime,n=Math.random()*Math.PI*2,i=5+Math.random()*11,a=t.x+Math.cos(n)*i,r=t.z+Math.sin(n)*i,o=this._makePanner(a,.4+Math.random()*2.4,r,1.5,24,1.4);o.connect(this.dryBus),o.connect(this.reverbSend);const l=Math.random();if(l<.48){const c=this.ctx.createOscillator();c.type="sine";const h=780+Math.random()*900;c.frequency.setValueAtTime(h,e),c.frequency.exponentialRampToValueAtTime(h*2.1,e+.065);const u=this.ctx.createGain();u.gain.setValueAtTime(.001,e),u.gain.linearRampToValueAtTime(.11,e+.006),u.gain.exponentialRampToValueAtTime(.001,e+.14),c.connect(u),u.connect(o),c.start(e),c.stop(e+.15)}else if(l<.78){const c=this.ctx.createOscillator();c.type="triangle";const h=185+Math.random()*110;c.frequency.setValueAtTime(h,e),c.frequency.exponentialRampToValueAtTime(h*.76,e+.65);const u=this.ctx.createGain();u.gain.setValueAtTime(.22,e),u.gain.exponentialRampToValueAtTime(.001,e+.85),c.connect(u),u.connect(o),c.start(e),c.stop(e+.9)}else{const c=this.ctx.createOscillator();c.type="sawtooth";const h=140+Math.random()*120;c.frequency.setValueAtTime(h,e),c.frequency.linearRampToValueAtTime(h*1.38,e+.45),c.frequency.linearRampToValueAtTime(h*.92,e+1.05);const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=h*3.1,u.Q.value=10;const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e),d.gain.linearRampToValueAtTime(.14,e+.18),d.gain.exponentialRampToValueAtTime(.001,e+1.1),c.connect(u),u.connect(d),d.connect(o),c.start(e),c.stop(e+1.15)}}}function w_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,"rgba(18, 16, 15, 0.88)"),n.addColorStop(.38,"rgba(42, 40, 38, 0.56)"),n.addColorStop(.68,"rgba(128, 124, 114, 0.22)"),n.addColorStop(1,"rgba(100, 98, 92, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),e.strokeStyle="rgba(165, 160, 148, 0.16)",e.lineWidth=1.5;for(let a=0;a<14;a++){const r=a/14*Math.PI*2,o=16+a%3*7,l=40+a%4*5;e.beginPath(),e.moveTo(64+Math.cos(r)*o,64+Math.sin(r)*o),e.lineTo(64+Math.cos(r+.18)*l,64+Math.sin(r+.18)*l),e.stroke()}const i=new xs(t);return i.colorSpace=Sn,i}class E_{constructor(t,e,n){this.scene=t,this.patrolTiles=n,this.pos=new D(e.x,0,e.z),this.mode="patrol",this.path=[],this.pathTimer=0,this.investigateTarget=null,this.memoryTimer=0,this.moving=!1,this.yaw=0,this.spottedPlayed=!1,this.stepTimer=0,this.lungeTimer=0,this.lungeCooldown=4,this.lungeActive=!1,this.lastCause="echo",this.sensorTimer=0,this.time=0,this.root=new vn,this.root.position.set(e.x,0,e.z);const i=w_();this.cloudSprites=[];for(let a=0;a<3;a++){const r=new ar({map:i,transparent:!0,opacity:.72-a*.14,depthWrite:!1}),o=new Mo(r);o.position.set(0,.75+a*.48,0),o.scale.set(1.05+a*.28,1.35+a*.18,1),this.root.add(o),this.cloudSprites.push(o)}this.scene.add(this.root)}reset(t){this.pos.set(t.x,0,t.z),this.root.position.set(t.x,0,t.z),this.mode="patrol",this.path=[],this.pathTimer=0,this.investigateTarget=null,this.memoryTimer=0,this.spottedPlayed=!1,this.stepTimer=0,this.lungeTimer=0,this.lungeCooldown=4,this.lungeActive=!1,this.lastCause="echo",this.sensorTimer=0}hearNoise(t,e=1,n="echo"){const i=Math.hypot(t.x-this.pos.x,t.z-this.pos.z);i>17*e||(this.investigateTarget=new D(t.x,0,t.z),n==="sensor"&&(this.lastCause="sensor",this.sensorTimer=8),e>=1.45?this.mode=i<7.5?"chase":"investigate":this.mode!=="chase"&&(this.mode="investigate"),this.pathTimer=0,this.memoryTimer=Math.max(this.memoryTimer,e>=1.45?5.5:4))}_hasLineOfSight(t,e){const n=t.x-this.pos.x,i=t.z-this.pos.z,a=Math.hypot(n,i),r=Math.ceil(a/.45);for(let o=1;o<r;o++){const l=o/r;if(e(this.pos.x+n*l,this.pos.z+i*l))return!1}return!0}update(t,e,n,i){this.time+=t,this.sensorTimer>0&&(this.sensorTimer-=t,this.sensorTimer<=0&&(this.lastCause="echo"));const a=e.x-this.pos.x,r=e.z-this.pos.z,o=Math.hypot(a,r),l=(g,M)=>{const p=cr(g,M);return!ue(p.col,p.row)},c=n.crouching?n.flashlightOn?3.5:1.9:n.flashlightOn?8.5:4.8,h=o<c&&this._hasLineOfSight(e,l);if(h?(this.mode!=="chase"&&!this.spottedPlayed&&(i.playSpotStinger(),this.spottedPlayed=!0),this.mode="chase",this.memoryTimer=n.crouching?3.2:5.5,this.investigateTarget=new D(e.x,0,e.z)):this.mode==="chase"?(this.memoryTimer-=t,this.memoryTimer<=0&&(this.mode="patrol",this.spottedPlayed=!1,this.path=[])):this.mode==="investigate"&&(this.memoryTimer-=t,this.memoryTimer<=0&&(this.mode="patrol",this.investigateTarget=null,this.path=[])),this.pathTimer-=t,this.pathTimer<=0||this.path.length===0){const g=cr(this.pos.x,this.pos.z);let M=null;if(this.mode==="chase"||this.mode==="investigate"&&this.investigateTarget)M=cr(this.investigateTarget.x,this.investigateTarget.z),this.pathTimer=this.mode==="chase"?.32:.7;else{const p=this.patrolTiles[Math.floor(Math.random()*this.patrolTiles.length)];M={col:p.c,row:p.r},this.pathTimer=1.6}M&&(this.path=v_(g.col,g.row,M.col,M.row))}let u=1.4;if(this.mode==="investigate")u=2.15,this.lungeActive=!1;else if(this.mode==="chase"){this.lungeCooldown-=t,this.lungeActive?(this.lungeTimer-=t,(this.lungeTimer<=0||!h)&&(this.lungeActive=!1,this.lungeCooldown=3.5+Math.random()*2)):h&&o>2.6&&o<8&&this.lungeCooldown<=0&&(this.lungeActive=!0,this.lungeTimer=.75+Math.random()*.3,i.playSpotStinger());const g=2.85+n.fusesInstalled*.14;u=this.lungeActive?Math.min(3.85,g+.8):g}else this.lungeActive=!1;if(this.moving=!1,h&&o<5&&o>.2){const g=a/o,M=r/o,p=this.pos.x+g*u*t,m=this.pos.z+M*u*t;l(p,m)||(this.pos.x=p,this.pos.z=m),this.moving=!0,this.yaw=Math.atan2(g,M)}else if(this.path.length>0){const g=this.path[0],M=x_(g.c,g.r),p=M.x-this.pos.x,m=M.z-this.pos.z,v=Math.hypot(p,m);if(v<.25)this.path.shift();else{const b=p/v,_=m/v;this.pos.x+=b*u*t,this.pos.z+=_*u*t,this.moving=!0,this.yaw=Math.atan2(b,_)}}this.root.position.set(this.pos.x,0,this.pos.z);const d=this.mode==="chase"?1.28:1;for(let g=0;g<this.cloudSprites.length;g++){const M=this.cloudSprites[g],p=this.time*(2.6+g*.9)+g*2.1;M.position.x=Math.sin(p)*(.14+g*.06)*d,M.position.z=Math.cos(p*.8)*(.14+g*.06)*d,M.position.y=.72+g*.48+Math.sin(p*1.3)*.1;const m=(1.02+g*.26+Math.sin(p*1.7)*.12)*(o<4?1.15:1);M.scale.set(m,m*1.22,1),M.material.opacity=(this.mode==="chase"?.76:.48)-g*.12}let f=!1;if(this.moving){const g=this.lungeActive?.32:this.mode==="chase"?.45:this.mode==="investigate"?.72:1.05;this.stepTimer-=t,this.stepTimer<=0&&(this.stepTimer=g*(.9+Math.random()*.2),f=!0)}return{dist:o,canSee:h,mode:this.mode,stepped:f,lunging:this.lungeActive}}dispose(){}}const us=10;class A_{constructor(t,e=220){this.count=e,this.boxSize=11,this.half=this.boxSize*.5,this.maxY=3.18,this.positions=new Float32Array(e*3),this.velocities=new Float32Array(e*3),this.radii=new Float32Array(e),this.seeds=new Float32Array(e);for(let r=0;r<e;r++){this.positions[r*3]=(Math.random()-.5)*this.boxSize,this.positions[r*3+1]=.2+Math.random()*(this.maxY-.2),this.positions[r*3+2]=(Math.random()-.5)*this.boxSize;const o=.65+Math.pow(Math.random(),1.8)*1;this.radii[r]=o,this.seeds[r]=Math.random()*100}this.geo=new yn,this.geo.setAttribute("position",new Tn(this.positions,3)),this.geo.setAttribute("aRadius",new Tn(this.radii,1)),this.geo.setAttribute("aSeed",new Tn(this.seeds,1));const n=Array.from({length:us},()=>new D(0,-100,0)),i=new Float32Array(us),a=Array.from({length:us},()=>new se(10131080));this.uniforms={uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uTime:{value:0},uCamPos:{value:new D},uFlashPos:{value:new D},uFlashDir:{value:new D(1,0,0)},uFlashIntensity:{value:0},uFlashCosOuter:{value:Math.cos(.68)},uFlashCosInner:{value:Math.cos(.28)},uLampPos:{value:n},uLampStr:{value:i},uLampCol:{value:a}},this.mat=new bn({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:Us,vertexShader:`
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
        uniform vec3 uLampPos[${us}];
        uniform float uLampStr[${us}];
        uniform vec3 uLampCol[${us}];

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
          for (int i = 0; i < ${us}; i++) {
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
      `}),this.points=new Ah(this.geo,this.mat),this.points.frustumCulled=!1,t.add(this.points),this.prevPlayerPos=new D,this.hasPrev=!1}setPixelRatio(t){this.uniforms.uPixelRatio.value=Math.min(t,2)}update(t,e,n,i,a,r,o,l,c){const h=this.positions,u=this.velocities,d=this.radii,f=this.seeds;let g=0,M=0;this.hasPrev&&t>1e-4&&(g=Math.max(-6,Math.min(6,(i.x-this.prevPlayerPos.x)/t)),M=Math.max(-6,Math.min(6,(i.z-this.prevPlayerPos.z)/t))),this.prevPlayerPos.copy(i),this.hasPrev=!0;const p=Math.hypot(g,M),m=Math.exp(-3.4*t);for(let v=0;v<this.count;v++){const b=v*3;let _=h[b],C=h[b+1],S=h[b+2],w=u[b],x=u[b+1],E=u[b+2];const R=d[v],I=f[v],L=_-i.x,B=S-i.z;L>this.half?_-=this.boxSize:L<-this.half&&(_+=this.boxSize),B>this.half?S-=this.boxSize:B<-this.half&&(S+=this.boxSize);const G=Math.sin(C*1.1+e*.22+S*.35)*.07,N=Math.cos(_*.48+e*.18+S*.42)*.045,U=Math.sin(_*.4+e*.25+C*.9)*.07,O=-.022*R*R,Z=.045/Math.sqrt(R),tt=Math.sin(e*4.3+I*13.7)*Math.cos(e*2.9+I*7.1)*Z,et=Math.cos(e*3.7+I*19.3)*Math.sin(e*2.1+I*5.3)*Z*.7,Q=Math.sin(e*3.1+I*11.1)*Math.cos(e*4.7+I*3.7)*Z;if(w=w*m+(G+tt)*(1-m),x=x*m+(N+O+et)*(1-m),E=E*m+(U+Q)*(1-m),p>.25){const gt=_-i.x,dt=S-i.z,Lt=C-1.15,Ot=gt*gt+dt*dt+Lt*Lt*.45;if(Ot<2.8&&Ot>.04){const $=Math.sqrt(Ot),ft=(1-$/1.67)*Math.min(1.4,p*.28)*t;w+=gt/$*ft*1.6+g*ft*.12,x+=.25*ft,E+=dt/$*ft*1.6+M*ft*.12}}_+=w*t,C+=x*t,S+=E*t,C<.12?(C=this.maxY-Math.random()*.2,x=0):C>this.maxY&&(C=this.maxY,x=-Math.abs(x)*.3),h[b]=_,h[b+1]=C,h[b+2]=S,u[b]=w,u[b+1]=x,u[b+2]=E}this.geo.attributes.position.needsUpdate=!0,this.uniforms.uTime.value=e,this.uniforms.uCamPos.value.copy(n.position),this.uniforms.uFlashPos.value.copy(o),this.uniforms.uFlashDir.value.copy(l),this.uniforms.uFlashIntensity.value=a?r:0;for(let v=0;v<us;v++)if(v<c.length){const b=c[v];this.uniforms.uLampPos.value[v].copy(b.pos),this.uniforms.uLampStr.value[v]=b.isOn?.42:0,this.uniforms.uLampCol.value[v].copy(b.baseColor)}else this.uniforms.uLampStr.value[v]=0}}function Kc(s,t,e,n,i,a,r,o){const l=2*(i*e-a*t),c=2*(a*s-n*e),h=2*(n*t-i*s);o.x=s+r*l+(i*h-a*c),o.y=t+r*c+(a*l-n*h),o.z=e+r*h+(n*c-i*l)}function C_(s,t,e,n,i,a,r,o,l,c,h){const u=s-n,d=t-i,f=e-a;Kc(u,d,f,-r,-o,-l,c,h)}class R_{constructor(t,e){this.audio=t,this.onLoudNoise=e,this.worker=new Worker(new URL(""+new URL("physicsWorker-CNFifZCM.js",import.meta.url).href,import.meta.url),{type:"module"}),this.items=[],this.pendingPushes=[],this.pendingAnomaly=null,this.inFlight=!1,this.tmpA={x:0,y:0,z:0},this.tmpB={x:0,y:0,z:0},this.stageGen=0,this.worker.onmessage=n=>{const i=n.data;if(i.type==="loaded"){this.inFlight=!1;return}if(i.type!=="state")return;this.inFlight=!1;const a=i.poses,r=this.items.length;if(a&&a.length===r*7){for(let o=0;o<r;o++){const l=this.items[o];if(l.removed)continue;const c=o*7;l.x=a[c],l.y=a[c+1],l.z=a[c+2],l.qx=a[c+3],l.qy=a[c+4],l.qz=a[c+5],l.qw=a[c+6],l.mesh.position.set(l.x,l.y,l.z),l.mesh.quaternion.set(l.qx,l.qy,l.qz,l.qw),l.shadow&&(l.shadow.position.x=l.x,l.shadow.position.z=l.z)}this.worker.postMessage({type:"returnBuf",buf:a},[a.buffer])}if(i.impacts)for(const o of i.impacts)this.audio.playPhysicsImpact(o.material,o.vel,o);if(i.scrapes)for(const o of i.scrapes)this.audio.playPhysicsScrape(o.material,o.speed,o);if(i.loud&&this.onLoudNoise)for(const o of i.loud)this.onLoudNoise(o,o.loudness)}}clearStage(){this.stageGen++,this.items=[],this.pendingPushes=[],this.pendingAnomaly=null,this.inFlight=!1}loadLevelPhysics(t,e){this.clearStage();const n=[];for(const i of e){const a=i.mesh,r={kind:i.kind,material:i.material,mass:i.mass,px:a.position.x,py:a.position.y,pz:a.position.z,qx:a.quaternion.x,qy:a.quaternion.y,qz:a.quaternion.z,qw:a.quaternion.w};if(i.kind==="table"){n.push({...r,w:i.w,h:i.h,d:i.d});continue}if(i.kind==="crate")n.push({...r,w:i.w,h:i.h,d:i.d});else if(i.kind==="barrel")n.push({...r,radius:i.radius,height:i.height});else if(i.kind==="debris"){const o=a.geometry,l=o.attributes.position,c=new Float32Array(l.array),h=o.index?new Uint32Array(o.index.array):null;n.push({...r,positions:c,indices:h,sx:a.scale.x,sy:a.scale.y,sz:a.scale.z})}else continue;this.items.push({mesh:a,shadow:i.shadow||null,kind:i.kind,halfW:i.kind==="crate"?i.w*.5:i.radius||.32,halfD:i.kind==="crate"?i.d*.5:i.radius||.32,halfH:i.kind==="crate"?i.h*.5:i.height?i.height*.5:.47,x:r.px,y:r.py,z:r.pz,qx:r.qx,qy:r.qy,qz:r.qz,qw:r.qw})}this.worker.postMessage({type:"load",wallBoxes:t,bodies:n})}updatePlayer(){}applyAnomalyPush(t,e=1){this.pendingAnomaly={x:t.x,z:t.z,strength:e}}pickupDebris(t){const e=this.items.findIndex(n=>n.mesh===t&&!n.removed);return e===-1?!1:(this.items[e].removed=!0,this.worker.postMessage({type:"remove",idx:e}),!0)}throwStone(t,e,n,i=10.5){t.position.set(e.x,e.y,e.z),this.items.push({mesh:t,shadow:null,kind:"debris",halfW:.065,halfD:.065,halfH:.065,x:e.x,y:e.y,z:e.z,qx:0,qy:0,qz:0,qw:1,removed:!1}),this.worker.postMessage({type:"spawnThrow",px:e.x,py:e.y,pz:e.z,vx:n.x*i,vy:n.y*i+1.8,vz:n.z*i})}resolvePlayerAgainstBodies(t,e=.26){const n=this.tmpA,i=this.tmpB;for(let a=0;a<this.items.length;a++){const r=this.items[a];if(r.removed||r.kind==="debris"||r.y>1.25)continue;let o=0,l=0,c=0;if(r.kind==="barrel")if(Kc(0,1,0,r.qx,r.qy,r.qz,r.qw,n),Math.abs(n.y)>.72){const h=t.x-r.x,u=t.z-r.z,d=Math.hypot(h,u),f=r.halfW+e;if(d>=f||d<1e-4)continue;c=f-d,o=h/d,l=u/d}else{const h=Math.hypot(n.x,n.z)||1,u=n.x/h,d=n.z/h,f=t.x-r.x,g=t.z-r.z,M=Math.max(-r.halfH,Math.min(r.halfH,f*u+g*d)),p=t.x-(r.x+u*M),m=t.z-(r.z+d*M),v=Math.hypot(p,m),b=r.halfW+e;if(v>=b||v<1e-4)continue;c=b-v,o=p/v,l=m/v}else if(r.kind==="crate"){C_(t.x,r.y,t.z,r.x,r.y,r.z,r.qx,r.qy,r.qz,r.qw,n);const h=Math.max(-r.halfW,Math.min(n.x,r.halfW)),u=Math.max(-r.halfD,Math.min(n.z,r.halfD)),d=n.x-h,f=n.z-u,g=d*d+f*f;if(g>=e*e)continue;const M=Math.sqrt(g);let p=0,m=0;if(M>1e-4)p=d/M,m=f/M,c=e-M;else{const b=r.halfW-Math.abs(n.x),_=r.halfD-Math.abs(n.z);b<_?(p=n.x>=0?1:-1,c=b+e):(m=n.z>=0?1:-1,c=_+e)}Kc(p,0,m,r.qx,r.qy,r.qz,r.qw,i);const v=Math.hypot(i.x,i.z);if(v<1e-4)continue;o=i.x/v,l=i.z/v}if(!(c<=1e-4)&&(t.x+=o*c*.9,t.z+=l*c*.9,c>.01)){const h=r.kind==="barrel"?.32:.16;this.pendingPushes.push({idx:a,dvx:-o*c*h*11,dvz:-l*c*h*11})}}}step(t){if(this.inFlight)return;this.inFlight=!0;const e=this.pendingPushes.length?this.pendingPushes:null,n=this.pendingAnomaly;this.pendingPushes=[],this.pendingAnomaly=null,this.worker.postMessage({type:"step",dt:t,pushes:e,anomaly:n})}}const Tf={n1:{code:"Журнал 14-Б",date:"19.10, смена II",title:"Акустическая изоляция",body:["После прорыва в четвёртом контуре автоматику перевели в аварийный режим: настенные датчики реагируют на бег, шаги по воде и грохот металла. На присяде — не срабатывают.","Снял три предохранителя с основной ветки. Когда будешь идти к щитку — не спеши, в секции ходит что-то невидимое. Его не видно в свете, но под ним гаснут лампы и катятся бочки."]},n2:{code:"Служебная записка",date:"20.10, 03:40",title:"Как обойти «Эхо»",body:["Оно не видит тебя напрямую — только слышит. Толкни бочку или обломок в дальний угол и тихо отойди в тень: сработает датчик, и аномалия уйдёт на звук.","Лифт остановится на верхнем шлюзе в насосной. Чтобы сорвать задвижку выхода, придётся провернуть оба запорных вентиля — пар оглушит весь зал."]},n3:{code:"Протокол закрытия",date:"21.10, без подписи",title:"Причина герметизации",body:["Датчики и переборки заварили не из-за утечки газа. После запуска контура в камере осталась акустическая масса: она гасит питание в пяти метрах вокруг себя.","Если оба вентиля уже сброшены — не стой под лампами у гермозатвора. Как только створка поднимется, уходи в просвет."]}},No={1:{title:"Блок 4",subtitle:"Секция II"},2:{title:"Верхний шлюз",subtitle:"Насосная станция"}},li=document.getElementById("game-canvas"),Yl=document.getElementById("loading-screen"),pd=document.getElementById("loading-fill"),md=document.getElementById("loading-step"),ci=document.getElementById("hud"),gd=document.getElementById("crosshair"),$l=document.getElementById("interact-label"),Fo=document.getElementById("battery-fill"),xd=Array.from(document.querySelectorAll("#fuse-slots .fuse-slot")),vd=document.getElementById("hud-counter"),ji=document.getElementById("damage-vignette"),Er=document.getElementById("note-overlay"),P_=document.getElementById("note-code"),I_=document.getElementById("note-date"),L_=document.getElementById("note-title"),_d=document.getElementById("note-body"),D_=document.getElementById("btn-note-close"),Ra=document.getElementById("inventory-overlay"),Zl=document.getElementById("inv-list"),U_=document.getElementById("inv-count"),N_=document.getElementById("btn-inv-close"),Ar=document.getElementById("chapter-card"),F_=document.getElementById("chapter-title"),B_=document.getElementById("chapter-subtitle"),zs=document.getElementById("menu-screen"),z_=document.getElementById("menu-title"),O_=document.getElementById("menu-subtitle"),V_=document.getElementById("menu-main"),G_=document.getElementById("panel-controls"),k_=document.getElementById("panel-saves"),Kl=document.getElementById("saves-list"),H_=document.getElementById("panel-settings"),W_=document.getElementById("btn-start"),wf=document.getElementById("btn-start-text"),X_=document.getElementById("btn-saves"),q_=document.getElementById("btn-saves-back"),Y_=document.getElementById("btn-controls"),$_=document.getElementById("btn-controls-back"),Z_=document.getElementById("btn-settings"),K_=document.getElementById("btn-settings-back"),zh=document.getElementById("btn-restart"),Jc=document.getElementById("opt-sensitivity"),Ef=document.getElementById("val-sensitivity"),hr=document.getElementById("opt-gamma"),J_=document.getElementById("val-gamma"),jc=document.getElementById("opt-volume"),Af=document.getElementById("val-volume"),Qc=document.getElementById("opt-invert-y"),Md=document.getElementById("opt-gfx-preset"),Pa=Md?Array.from(Md.querySelectorAll(".seg-btn")):[],ur=document.getElementById("opt-res-scale"),Cf=document.getElementById("val-res-scale"),dr=document.getElementById("opt-shadows"),fr=document.getElementById("opt-dust"),pr=document.getElementById("opt-bloom"),yd=document.getElementById("row-opt-bloom"),mr=document.getElementById("opt-fps60"),Jl=document.getElementById("fade-curtain"),er=document.getElementById("calibration-screen"),gr=document.getElementById("opt-calib-gamma"),j_=document.getElementById("val-calib-gamma"),Sd=document.getElementById("btn-calib-done"),Q_=[document.getElementById("calib-box-1"),document.getElementById("calib-box-2"),document.getElementById("calib-box-3")],Oh=document.getElementById("end-screen"),fo=document.getElementById("end-title"),bd=document.getElementById("end-subtitle"),tM=document.getElementById("btn-retry"),ma=document.getElementById("touch-joystick"),Bo=document.getElementById("touch-stick"),eM=document.getElementById("btn-touch-pause"),nM=document.getElementById("btn-touch-inv"),th=document.getElementById("btn-touch-throw"),Rf=document.getElementById("btn-touch-interact"),eh=document.getElementById("btn-touch-flashlight"),Pf=document.getElementById("btn-touch-crouch"),If=document.getElementById("btn-touch-sprint"),zo=window.matchMedia("(pointer: coarse)");let nn=zo.matches,nr=null;const Lf=()=>{nn=zo.matches,document.documentElement.classList.toggle("is-touch",nn),nr&&(nr.bloomPass&&(nr.bloomPass.enabled=!nn),nr.flashlight.castShadow=!nn,Mn.setPixelRatio(La()),Mn.setSize(window.innerWidth,window.innerHeight))};Lf();zo.addEventListener&&zo.addEventListener("change",Lf);const _e={joyId:null,joyOriginX:0,joyOriginY:0,joyX:0,joyY:0,lookId:null,lookLastX:0,lookLastY:0,crouch:!1,sprint:!1};function Ia(){_e.joyId=null,_e.joyX=0,_e.joyY=0,_e.lookId=null,_e.crouch=!1,_e.sprint=!1,Bo&&(Bo.style.transform=""),Cr()}const Ai={flash:null,crouch:null,sprint:null,interact:null,thrw:null};function Cr(){if(!eh)return;const s=!!y.flashlightOn,t=!!_e.crouch,e=!!_e.sprint,n=!!y.activeTarget,i=y.inventory.stones>0;Ai.flash!==s&&(Ai.flash=s,eh.classList.toggle("active",s)),Ai.crouch!==t&&(Ai.crouch=t,Pf.classList.toggle("active",t)),Ai.sprint!==e&&(Ai.sprint=e,If.classList.toggle("active",e)),Ai.interact!==n&&(Ai.interact=n,Rf.classList.toggle("ready",n)),Ai.thrw!==i&&th&&(Ai.thrw=i,th.classList.toggle("ready",i))}const Df="block4_settings_v1",zt={sensitivity:1.2,volume:.85,invertY:!1,gamma:1,calibrated:!1,gfxPreset:nn?"medium":"high",resScale:1,shadows:!nn,dust:!0,bloom:!nn,fps60:nn},nh={low:s=>({resScale:.75,shadows:!1,dust:!1,bloom:!1,fps60:!0}),medium:s=>({resScale:1,shadows:!s,dust:!0,bloom:!s,fps60:s}),high:s=>({resScale:s?1.2:1.05,shadows:!0,dust:!0,bloom:!s,fps60:!1})};try{const s=JSON.parse(localStorage.getItem(Df)||"null");s&&typeof s=="object"&&(typeof s.sensitivity=="number"&&(zt.sensitivity=Math.max(.4,Math.min(3,s.sensitivity))),typeof s.volume=="number"&&(zt.volume=Math.max(0,Math.min(1,s.volume))),typeof s.invertY=="boolean"&&(zt.invertY=s.invertY),typeof s.gamma=="number"&&(zt.gamma=Math.max(.65,Math.min(1.65,s.gamma))),typeof s.calibrated=="boolean"&&(zt.calibrated=s.calibrated),typeof s.gfxPreset=="string"&&nh[s.gfxPreset]&&(zt.gfxPreset=s.gfxPreset),typeof s.resScale=="number"&&(zt.resScale=Math.max(.6,Math.min(1.4,s.resScale))),typeof s.shadows=="boolean"&&(zt.shadows=s.shadows),typeof s.dust=="boolean"&&(zt.dust=s.dust),typeof s.bloom=="boolean"&&(zt.bloom=s.bloom),typeof s.fps60=="boolean"&&(zt.fps60=s.fps60))}catch{}let jl=!1;function Rr(s,t=240,e=280){if(jl||!Jl){s();return}jl=!0,Jl.classList.add("active"),setTimeout(()=>{s(),setTimeout(()=>{Jl.classList.remove("active"),setTimeout(()=>{jl=!1},e)},30)},t)}function iM(){const s=zt.gamma,t=[13,30,58],e=5;Q_.forEach((n,i)=>{if(!n)return;const a=Math.max(e,Math.min(220,Math.round(e+(t[i]-e)*Math.pow(s,1.9))));n.style.color=`rgb(${a}, ${a}, ${Math.max(e,a-1)})`})}function Vh(){Jc.value=String(zt.sensitivity),Ef.textContent=zt.sensitivity.toFixed(1),hr&&(hr.value=String(zt.gamma),J_.textContent=zt.gamma.toFixed(2)),gr&&(gr.value=String(zt.gamma),j_.textContent=zt.gamma.toFixed(2)),jc.value=String(zt.volume),Af.textContent=`${Math.round(zt.volume*100)}%`,Qc.checked=zt.invertY,ur&&(ur.value=String(zt.resScale),Cf.textContent=`${Math.round(zt.resScale*100)}%`),dr&&(dr.checked=zt.shadows),fr&&(fr.checked=zt.dust),pr&&(pr.checked=zt.bloom),yd&&yd.classList.toggle("hidden",nn),mr&&(mr.checked=zt.fps60),Pa.forEach(s=>s.classList.toggle("active",s.dataset.preset===zt.gfxPreset)),iM()}Vh();function Mi(){try{localStorage.setItem(Df,JSON.stringify(zt))}catch{}}const La=()=>Math.max(.5,Math.min(2,Math.min(window.devicePixelRatio||1,nn?1.35:1.25)*zt.resScale)),ih=nn,Mn=new F1({canvas:li,antialias:ih,powerPreference:ih?"high-performance":"default"});Mn.setPixelRatio(La());Mn.setSize(window.innerWidth,window.innerHeight);Mn.shadowMap.enabled=zt.shadows;Mn.shadowMap.type=sr;Mn.toneMapping=Wo;Mn.toneMappingExposure=.9*zt.gamma;Mn.outputColorSpace=Sn;const qe=new Wd;qe.background=new se(1580061);qe.fog=new Th(1580061,.088);const te=new Kn(72,window.innerWidth/window.innerHeight,.08,45);te.rotation.order="YXZ";qe.add(te);const Uf=new D0(4475470,2237732,.42);qe.add(Uf);const Ns=new pn;qe.add(Ns);const Ve=new N0(15722196,15.5,24,.76,.92,1.48);Ve.castShadow=zt.shadows;const Td=zt.gfxPreset==="high"&&!nn?1024:512;Ve.shadow.mapSize.set(Td,Td);Ve.shadow.camera.near=.15;Ve.shadow.camera.far=18;Ve.shadow.bias=-4e-4;Ve.shadow.normalBias=.025;Ve.shadow.radius=2.2;Ve.target=Ns;qe.add(Ve);let Hn=null,Qi=null,Oo=null,xr=null;const Gh=()=>{if(!Oo)return;const s=La();Oo.material.uniforms.resolution.value.set(1/(window.innerWidth*s),1/(window.innerHeight*s))},sM={uniforms:{tDiffuse:{value:null},uTime:{value:0},uThreat:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uThreat;
    varying vec2 vUv;
    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    void main() {
      vec2 centered = vUv - 0.5;
      float r2 = dot(centered, centered);
      float ca = (0.0005 + uThreat * 0.0032) * r2;
      vec2 dir = centered * ca;
      float r = texture2D(tDiffuse, vUv + dir).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - dir).b;
      vec3 col = vec3(r, g, b);
      // Тонкое живое зерно матрицы камеры (усиливается при наводках от «Эха»)
      float grainAmt = 0.014 + uThreat * 0.022;
      float n = (hash12(vUv * 960.0 + fract(uTime * 1.73) * 197.0) - 0.5) * grainAmt;
      col += n;
      // Едва заметное затемнение по углам объектива
      col *= 1.0 - r2 * (0.28 + uThreat * 0.18);
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `};ih||(Hn=new G1(Mn),Hn.setPixelRatio(La()),Hn.addPass(new k1(qe,te)),Qi=new Sa(new Ct(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),.1,.28,.95),Qi.enabled=zt.bloom,Hn.addPass(Qi),Hn.addPass(new X1),Oo=new $c(W1),Gh(),Hn.addPass(Oo),xr=new $c(sM),Hn.addPass(xr));const Is=()=>{if(xr){xr.uniforms.uTime.value=performance.now()*.001;const s=Math.max(y.threatCharge||0,wa<6.5?(1-wa/6.5)*.6:0);xr.uniforms.uThreat.value=s}nn||!Hn?Mn.render(qe,te):Hn.render()};nr={bloomPass:Qi,flashlight:Ve};const vr=new Lh(14668730,.62,5.2,1.7);qe.add(vr);const kh=new oe(.06,2.35,8.2,20,1,!0);kh.translate(0,-4.1,0);kh.rotateX(-Math.PI*.5);const Nf=new bn({transparent:!0,depthWrite:!1,side:ts,blending:Zi,uniforms:{uColor:{value:new se(15721676)},uOpacity:{value:.055}},vertexShader:`
    varying vec2 vUv;
    varying vec3 vNormalV;
    varying vec3 vViewDir;
    void main() {
      vUv = uv;
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vNormalV = normalize(normalMatrix * normal);
      vViewDir = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,fragmentShader:`
    uniform vec3 uColor;
    uniform float uOpacity;
    varying vec2 vUv;
    varying vec3 vNormalV;
    varying vec3 vViewDir;
    void main() {
      float along = smoothstep(0.0, 0.16, 1.0 - vUv.y) * smoothstep(0.0, 0.85, vUv.y);
      float fresnel = pow(max(0.0, abs(dot(vNormalV, vViewDir))), 2.2);
      gl_FragColor = vec4(uColor, along * fresnel * uOpacity);
    }
  `}),Ls=new K(kh,Nf);Ls.frustumCulled=!1;qe.add(Ls);const ba=24,Xi=new Float32Array(ba*3),bs=new Float32Array(ba*3),Ja=new Float32Array(ba);for(let s=0;s<ba;s++)Xi[s*3+1]=-99;const Hh=new yn;Hh.setAttribute("position",new Tn(Xi,3));const Ff=new Ah(Hh,new Eh({color:15119464,size:.042,transparent:!0,opacity:.85,depthWrite:!1,blending:Zi}));Ff.frustumCulled=!1;qe.add(Ff);let Ql=1.4;const Ta=24,qi=new Float32Array(Ta*3),da=new Float32Array(Ta*3),ja=new Float32Array(Ta);for(let s=0;s<Ta;s++)qi[s*3+1]=-99;const Wh=new yn;Wh.setAttribute("position",new Tn(qi,3));const Bf=new Ah(Wh,new Eh({color:12107450,size:.48,transparent:!0,opacity:.09,depthWrite:!1}));Bf.frustumCulled=!1;qe.add(Bf);let tc=.25;function aM(s){if(!lt)return;let t=!1;if(Ql-=s,Ql<=0){Ql=1.6+Math.random()*2.8;const n=lt.lamps.filter(i=>i.flicker&&i.isOn);if(n.length>0){const i=n[Math.floor(Math.random()*n.length)];let a=0;for(let r=0;r<ba&&a<5;r++)Ja[r]<=0&&(Ja[r]=.25+Math.random()*.35,Xi[r*3]=i.pos.x+(Math.random()-.5)*.55,Xi[r*3+1]=i.pos.y+.14,Xi[r*3+2]=i.pos.z+(Math.random()-.5)*.18,bs[r*3]=(Math.random()-.5)*1.6,bs[r*3+1]=-.3+Math.random()*.9,bs[r*3+2]=(Math.random()-.5)*1.6,a++,t=!0)}}for(let n=0;n<ba;n++)Ja[n]<=0||(Ja[n]-=s,Ja[n]<=0?Xi[n*3+1]=-99:(bs[n*3+1]-=7.8*s,Xi[n*3]+=bs[n*3]*s,Xi[n*3+1]+=bs[n*3+1]*s,Xi[n*3+2]+=bs[n*3+2]*s),t=!0);t&&(Hh.attributes.position.needsUpdate=!0);let e=!1;if(lt.valves&&lt.valves.length>0&&(tc-=s,tc<=0)){tc=.22+Math.random()*.2;const n=lt.valves[Math.floor(Math.random()*lt.valves.length)];for(let i=0;i<Ta;i++)if(ja[i]<=0){ja[i]=1.6+Math.random()*1.2,qi[i*3]=n.hitPos.x+(Math.random()-.5)*.18,qi[i*3+1]=n.hitPos.y+.15,qi[i*3+2]=n.hitPos.z+(Math.random()-.5)*.18,da[i*3]=(Math.random()-.5)*.16,da[i*3+1]=.42+Math.random()*.22,da[i*3+2]=(Math.random()-.5)*.16,e=!0;break}}for(let n=0;n<Ta;n++)ja[n]<=0||(ja[n]-=s,ja[n]<=0?qi[n*3+1]=-99:(qi[n*3]+=da[n*3]*s,qi[n*3+1]+=da[n*3+1]*s,qi[n*3+2]+=da[n*3+2]*s),e=!0);e&&(Wh.attributes.position.needsUpdate=!0)}const wd=[0,1,2].map(()=>{const s=new Lh(9736582,0,12,1.85);return qe.add(s),s}),Ed=Array.from({length:16},()=>({pos:null,color:null,intensity:0,distance:10,dSq:0})),po=[];let Ad=zt.shadows;function Pr(){const s=La();Mn.setPixelRatio(s),Mn.setSize(window.innerWidth,window.innerHeight),Hn&&(Hn.setPixelRatio(s),Hn.setSize(window.innerWidth,window.innerHeight)),Qi&&(Qi.enabled=zt.bloom,Qi.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5)))),Gh();const t=zt.gfxPreset==="high"&&!nn?1024:512;Ve.shadow.mapSize.x!==t&&(Ve.shadow.mapSize.set(t,t),Ve.shadow.map&&(Ve.shadow.map.dispose(),Ve.shadow.map=null)),Ad!==zt.shadows&&(Ad=zt.shadows,Mn.shadowMap.enabled=zt.shadows,Ve.castShadow=zt.shadows,qe.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material.forEach(n=>{n.needsUpdate=!0}):e.material.needsUpdate=!0)})),ms&&ms.points&&(ms.points.visible=zt.dust)}let zf=!1,lt=null;const Se=new T_;Se.setVolume(zt.volume);let je=null,ms=null,wa=999;function Vo(s,t=6.5,e=1.9){if(!(!lt||!lt.sensors||!je))for(const n of lt.sensors){if(n.cooldown>0)continue;Math.hypot(n.pos.x-s.x,n.pos.z-s.z)<=t&&(n.alertTimer=3.2,n.cooldown=5.5,n.ledMat.color.setHex(12857899),Se.playSensorBeep(n.pos),je.hearNoise(n.pos,e,"sensor"))}}const fs=new R_(Se,(s,t)=>{if(!je)return;const e=new D(s.x,0,s.z);je.hearNoise(e,t),Vo(e,7,Math.max(1.8,t))}),y={phase:"menu",stage:1,nextStage:2,hasStarted:!1,notesRead:new Set,inventory:{batteries:0,stones:0,notes:[]},transitionTimer:0,pos:new D(3.6,1.66,3.6),yaw:-Math.PI*.5,pitch:0,targetYaw:-Math.PI*.5,targetPitch:0,eyeHeight:1.66,stamina:1,battery:1,flashlightOn:!0,fusesCarried:0,fusesInstalled:0,crouching:!1,wasCrouching:!1,crouchVel:0,crouchDipPitch:0,lastCrouchSound:0,sprinting:!1,bobTime:0,bobBlend:0,lastBobSign:1,stepSide:1,stepDip:0,stepDipVel:0,stepRoll:0,stepRollVel:0,stepPitch:0,stepPitchVel:0,stepLat:0,stepLatVel:0,strafeRoll:0,movePitch:0,camRollSway:0,camRollVel:0,camPitchLag:0,stompShake:0,stompSign:1,heartPulse:0,prevEntityMode:"patrol",threatCharge:0,spawnGrace:2.5,scareTimer:0,scareBasePos:new D,scareFwd:new D,elapsed:0,activeTarget:null,endType:null,menuOrbit:0},fn=new Set,Ts=new D,ec=new D,_r=new D(1,0,0),Xn=new D,ri=new D,Of=new D(0,1,0);function Xh(s,t=!1){qe.remove(lt.levelGroup),y.stage=s,lt=bf(qe,s),s===2?(qe.background.setHex(1317666),qe.fog.color.setHex(1317666),qe.fog.density=.094):(qe.background.setHex(1580061),qe.fog.color.setHex(1580061),qe.fog.density=.088),y.pos.set(lt.spawnPlayer.x,1.66,lt.spawnPlayer.z),y.yaw=lt.spawnPlayer.yaw,y.pitch=0,y.targetYaw=lt.spawnPlayer.yaw,y.targetPitch=0,y.eyeHeight=1.66,y.stamina=1,y.fusesCarried=0,y.fusesInstalled=0,y.crouching=!1,y.wasCrouching=!1,y.crouchVel=0,y.crouchDipPitch=0,y.sprinting=!1,y.bobTime=0,y.bobBlend=0,y.lastBobSign=1,y.stepSide=1,y.stepDip=0,y.stepDipVel=0,y.stepRoll=0,y.stepRollVel=0,y.stepPitch=0,y.stepPitchVel=0,y.stepLat=0,y.stepLatVel=0,y.strafeRoll=0,y.movePitch=0,y.camRollSway=0,y.camRollVel=0,y.camPitchLag=0,y.stompShake=0,y.heartPulse=0,y.prevEntityMode="patrol",y.threatCharge=0,y.spawnGrace=2.5,wa=999,y.activeTarget=null,ji.style.background="",Ia(),t||(y.elapsed=0,y.battery=1,y.flashlightOn=!0,y.notesRead.clear(),y.inventory.batteries=0,y.inventory.stones=0,y.inventory.notes=[]),je.patrolTiles=lt.patrolTiles,je.reset(lt.spawnEntity),fs.loadLevelPhysics(lt.wallBoxes,lt.physicsSpecs),Se.initialized&&(Se.registerFlickerLamps(lt.lamps),Se.powerHumGain&&(Se.powerHumGain.gain.value=0)),ga()}function Vf(){y.scareTimer=0,y.transitionTimer=0,y.endType=null,Er.classList.add("hidden"),Ra.classList.add("hidden"),Ar.classList.add("hidden"),Xh(1,!1)}let Go=-1,sh="",Cd="";function rM(s){const t=s.toFixed(2);t!==sh&&(sh=t,ji.style.opacity=t)}function Rd(s){s!==Cd&&(Cd=s,ji.style.background=s)}function ga(s=!1){const t=Math.max(0,Math.min(100,Math.round(y.battery*100)));if((s||t!==Go)&&(Go=t,Fo.style.width=`${t}%`,Fo.classList.toggle("low",y.battery<.22)),y.stage===1){vd.title="Предохранители";const e=y.fusesCarried+y.fusesInstalled;xd.forEach((n,i)=>{n.classList.remove("hidden"),n.classList.toggle("filled",i<e)})}else{vd.title="Вентили";const e=lt.valves.filter(n=>n.turned).length;xd.forEach((n,i)=>{n.classList.toggle("hidden",i>=2),n.classList.toggle("filled",i<e)})}}function Gf(){const s=Math.max(0,Math.min(100,Math.round(y.battery*100)));s!==Go&&(Go=s,Fo.style.width=`${s}%`,Fo.classList.toggle("low",y.battery<.22))}function oM(s,t){for(const e of lt.puddles){const n=s-e.x,i=t-e.z;if(n*n+i*i<e.radius*e.radius)return!0}return!1}function Pd(s,t=.42){for(const e of lt.colliders){const n=Math.max(e.minX,Math.min(s.x,e.maxX)),i=Math.max(e.minZ,Math.min(s.z,e.maxZ)),a=s.x-n,r=s.z-i,o=a*a+r*r;if(o<t*t){const l=Math.sqrt(o);if(l>1e-4){const c=t-l;s.x+=a/l*c,s.z+=r/l*c}else{const c=Math.abs(s.x-e.minX),h=Math.abs(e.maxX-s.x),u=Math.abs(s.z-e.minZ),d=Math.abs(e.maxZ-s.z),f=Math.min(c,h,u,d);f===c?s.x=e.minX-t:f===h?s.x=e.maxX+t:f===u?s.z=e.minZ-t:s.z=e.maxZ+t}}}}function Da(){if(!nn)try{const s=li.requestPointerLock({unadjustedMovement:!0});s&&typeof s.catch=="function"&&s.catch(()=>{try{const t=li.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}})}catch{try{const s=li.requestPointerLock();s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}}function is(s){V_.classList.toggle("hidden",s!=="main"),k_.classList.toggle("hidden",s!=="saves"),G_.classList.toggle("hidden",s!=="controls"),H_.classList.toggle("hidden",s!=="settings")}const kf="block4_saves_v1",lM=[{id:"autosave",title:"Автосохранение",auto:!0},{id:"manual_1",title:"Слот 1",auto:!1},{id:"manual_2",title:"Слот 2",auto:!1},{id:"manual_3",title:"Слот 3",auto:!1}];let ir=0;function Jo(){try{const s=JSON.parse(localStorage.getItem(kf)||"{}");return s&&typeof s=="object"?s:{}}catch{return{}}}function Hf(s){try{localStorage.setItem(kf,JSON.stringify(s))}catch{}}function cM(s){if(!s)return"";const t=new Date(s),e=n=>String(n).padStart(2,"0");return`${e(t.getDate())}.${e(t.getMonth()+1)} ${e(t.getHours())}:${e(t.getMinutes())}`}function hM(){const s=[];for(const i of lt.interactables){if(!i.collected)continue;const a=i.id||i.noteId;a&&s.push(a)}const t=lt.valves?lt.valves.filter(i=>i.turned).map(i=>i.id):[],e=lt.panelTarget?lt.panelTarget.installed:0,n=y.stage===1?`Секция II · предохранителей: ${e}/3`:`Верхний шлюз · вентилей: ${t.length}/2`;return{stage:y.stage,player:{x:y.pos.x,z:y.pos.z,yaw:y.yaw,pitch:y.pitch,crouching:y.crouching},entity:{x:je.pos.x,z:je.pos.z,mode:je.mode},elapsed:y.elapsed,battery:y.battery,flashlightOn:y.flashlightOn,fusesCarried:y.fusesCarried,fusesInstalled:y.fusesInstalled,notesRead:Array.from(y.notesRead),inventory:{batteries:y.inventory.batteries,stones:y.inventory.stones,notes:y.inventory.notes.slice()},collectedIds:s,turnedValves:t,panelInstalled:e,savedAt:Date.now(),summary:n}}function Ds(s,t=!1){if(!lt||!je)return!1;const e=Jo();return e[s]=hM(),Hf(e),t||qh(),!0}function uM(s){const t=Jo();delete t[s],Hf(t),qh()}function Id(){lt.elevIndicatorMat.color.setHex(y.stage===1?7309928:9345180);const s=y.stage===1?7309928:10266797;lt.elevatorLamp.baseColor.setHex(s),lt.elevatorLamp.light.color.setHex(s),lt.elevatorLamp.bulbMat.uniforms&&lt.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(s),lt.elevatorLamp.haloMat&&lt.elevatorLamp.haloMat.color.setHex(s),lt.elevatorLamp.coneMat&&lt.elevatorLamp.coneMat.color.setHex(s),lt.elevatorTarget.open=!0,lt.elevatorTarget.openProgress=1,lt.elevatorTarget.mesh.position.y=lt.elevatorTarget.baseY+2.55}function dM(s){const e=Jo()[s];!e||e.stage!==1&&e.stage!==2||!e.player||(Se.init(),Se.resume(),Rr(()=>{Er.classList.add("hidden"),Ra.classList.add("hidden"),Ar.classList.add("hidden"),Oh.classList.add("hidden"),y.scareTimer=0,y.transitionTimer=0,y.endType=null,Xh(e.stage,!0),y.hasStarted=!0,y.elapsed=typeof e.elapsed=="number"?e.elapsed:0,y.battery=typeof e.battery=="number"?Math.max(0,Math.min(1,e.battery)):1,y.flashlightOn=!!e.flashlightOn,y.fusesCarried=typeof e.fusesCarried=="number"?e.fusesCarried:0,y.fusesInstalled=typeof e.fusesInstalled=="number"?e.fusesInstalled:0,y.notesRead=new Set(Array.isArray(e.notesRead)?e.notesRead:[]),y.inventory.batteries=e.inventory&&typeof e.inventory.batteries=="number"?e.inventory.batteries:0,y.inventory.stones=e.inventory&&typeof e.inventory.stones=="number"?e.inventory.stones:0,y.inventory.notes=e.inventory&&Array.isArray(e.inventory.notes)?e.inventory.notes.slice():[];const n=!!e.player.crouching,i=n?1.04:1.66;y.crouching=n,y.wasCrouching=n,y.eyeHeight=i,y.pos.set(e.player.x,i,e.player.z),y.yaw=typeof e.player.yaw=="number"?e.player.yaw:lt.spawnPlayer.yaw,y.targetYaw=y.yaw,y.pitch=typeof e.player.pitch=="number"?Math.max(-1.42,Math.min(1.42,e.player.pitch)):0,y.targetPitch=y.pitch;const a=new Set(Array.isArray(e.collectedIds)?e.collectedIds:[]);for(const r of lt.interactables){const o=r.id||r.noteId;!o||!a.has(o)||(r.collected=!0,r.group&&(r.group.visible=!1),r.halo&&(r.halo.visible=!1))}if(e.stage===1&&lt.panelTarget&&e.panelInstalled>0){const r=Math.min(3,e.panelInstalled);lt.panelTarget.installed=r,y.fusesInstalled=r;for(let o=0;o<r;o++)lt.panelTarget.slotMeshes[o].emissive.setHex(7309928),lt.panelTarget.slotMeshes[o].emissiveIntensity=1.25;r>=3&&(lt.panelTarget.panelLight.color.setHex(7309928),Id())}if(e.stage===2&&Array.isArray(e.turnedValves)){const r=new Set(e.turnedValves);let o=0;for(const l of lt.valves)r.has(l.id)&&(l.turned=!0,l.turnProgress=1,l.wheel.rotation.z=Math.PI*2.5,l.valveRed.color.setHex(5400651),l.valveRed.emissive.setHex(2175005),l.light.color.setHex(7309928),o++);o>=2&&Id()}e.entity&&typeof e.entity.x=="number"&&typeof e.entity.z=="number"&&(je.reset({x:e.entity.x,z:e.entity.z}),je.mode=e.entity.mode==="chase"||e.entity.mode==="investigate"?e.entity.mode:"patrol"),y.spawnGrace=2,y.threatCharge=0,ir=0,Se.registerFlickerLamps(lt.lamps),Se.setPaused(!1),ga(!0),y.phase="playing",window.__block4Playing=!0,xa=performance.now(),zs.classList.add("hidden"),ci.classList.remove("hidden"),wf.textContent="Продолжить",zh.classList.remove("hidden"),is("main"),Da()},220,300))}function qh(){if(!Kl)return;Kl.innerHTML="";const s=Jo(),t=y.phase==="paused"&&y.hasStarted;for(const e of lM){const n=s[e.id],i=document.createElement("div");i.className="save-row";const a=document.createElement("div");a.className="save-head";const r=document.createElement("div");r.className="inv-row-name",r.textContent=e.title;const o=document.createElement("div");if(o.className="inv-row-sub",o.textContent=n?cM(n.savedAt):"Пусто",a.appendChild(r),a.appendChild(o),i.appendChild(a),n&&n.summary){const c=document.createElement("div");c.className="inv-row-sub",c.textContent=n.summary,i.appendChild(c)}const l=document.createElement("div");if(l.className="save-actions",t&&!e.auto){const c=document.createElement("button");c.type="button",c.className="inv-action",c.textContent="Сохранить",c.addEventListener("click",()=>Ds(e.id,!1)),l.appendChild(c)}if(n){const c=document.createElement("button");c.type="button",c.className="inv-action",c.textContent="Загрузить",c.addEventListener("click",()=>dM(e.id)),l.appendChild(c);const h=document.createElement("button");h.type="button",h.className="inv-action",h.textContent="Удалить",h.addEventListener("click",()=>uM(e.id)),l.appendChild(h)}l.children.length>0&&i.appendChild(l),Kl.appendChild(i)}}function Wf(s){zt.gamma=Math.max(.65,Math.min(1.65,s)),Mn.toneMappingExposure=.9*zt.gamma,Vh(),Mi()}function Yh(){Se.init(),Se.resume(),Se.registerFlickerLamps(lt.lamps);const s=!y.hasStarted,t=()=>{s&&(y.hasStarted=!0,ga(!0)),y.phase="playing",window.__block4Playing=!0,xa=performance.now(),Se.setPaused(!1),zs.classList.add("hidden"),Oh.classList.add("hidden"),ci.classList.remove("hidden"),is("main"),Da()};s?Rr(t,220,300):t()}function $h(){y.phase==="playing"&&(y.phase="paused",window.__block4Playing=!1,fn.clear(),Ia(),Se.setPaused(!0),ci.classList.add("hidden"),z_.textContent="Пауза",O_.textContent=`${No[y.stage].title} · ${No[y.stage].subtitle}`,wf.textContent="Продолжить",zh.classList.remove("hidden"),is("main"),zs.classList.remove("hidden"))}function Xf(s){const t=Tf[s];if(t){if(y.notesRead.add(s),y.phase="note",fn.clear(),Ia(),Se.playPaper(),document.pointerLockElement===li)try{document.exitPointerLock()}catch{}ci.classList.add("hidden"),P_.textContent=t.code,I_.textContent=t.date,L_.textContent=t.title,_d.innerHTML="";for(const e of t.body){const n=document.createElement("p");n.textContent=e,_d.appendChild(n)}Er.classList.remove("hidden")}}function ah(){y.phase==="note"&&(Er.classList.add("hidden"),y.phase="playing",ci.classList.remove("hidden"),Se.playPaper(),Da())}function Zh(){if(y.inventory.stones<=0||!lt)return;y.inventory.stones-=1,te.getWorldDirection(Xn);const s=te.position.x+Xn.x*.42,t=te.position.z+Xn.z*.42,e=cr(s,t),n=ue(e.col,e.row),i={x:n?s:te.position.x,y:Math.max(.28,te.position.y-.12+Xn.y*.35),z:n?t:te.position.z},{wallMat:a}=Fh(),r=new K(new Yo(.068,0),a);lt.levelGroup.add(r),fs.throwStone(r,i,Xn,7.6),Se.playThrow(),nn&&Cr()}const mo={fuse:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="4" width="12" height="16"/><path d="M9 9h6M9 15h6M12 9v6"/></svg>',battery:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="12" height="14"/><path d="M10 3h4"/></svg>',stone:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 16l6-8 6 5-3 6-7-1-2-2Z"/></svg>',note:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 4h9l3 3v13H6V4Z"/><path d="M9 11h6M9 15h4"/></svg>'};function qf(){Zl.innerHTML="";const s=y.fusesCarried+y.inventory.batteries+y.inventory.stones+y.inventory.notes.length;if(U_.textContent=String(s),s===0){const e=document.createElement("div");e.className="inv-empty",e.textContent="Пусто",Zl.appendChild(e);return}const t=(e,n,i,a,r)=>{const o=document.createElement("div");o.className="inv-row";const l=document.createElement("span");l.innerHTML=e,o.appendChild(l);const c=document.createElement("div");c.className="inv-row-info";const h=document.createElement("div");h.className="inv-row-name",h.textContent=n;const u=document.createElement("div");if(u.className="inv-row-sub",u.textContent=i,c.appendChild(h),c.appendChild(u),o.appendChild(c),a&&r){const d=document.createElement("button");d.type="button",d.className="inv-action",d.textContent=a,d.addEventListener("click",r),o.appendChild(d)}Zl.appendChild(o)};y.fusesCarried>0&&t(mo.fuse,"Предохранитель",`${y.fusesCarried} шт. · для щитка`,null,null),y.inventory.batteries>0&&t(mo.battery,"Батарейка",`${y.inventory.batteries} шт. · +55% заряда`,"Использовать",()=>{y.inventory.batteries<=0||y.battery>=.99||(y.inventory.batteries-=1,y.battery=Math.min(1,y.battery+.55),Se.playPickup("battery"),Gf(),qf())}),y.inventory.stones>0&&t(mo.stone,"Камень",`${y.inventory.stones} шт. · отвлекает по звуку`,"Бросить",()=>{ko(),Zh()});for(const e of y.inventory.notes){const n=Tf[e];n&&t(mo.note,n.title,n.code,"Открыть",()=>{Ra.classList.add("hidden"),Xf(e)})}}function Yf(){if(y.phase==="playing"){if(y.phase="inventory",fn.clear(),Ia(),document.pointerLockElement===li)try{document.exitPointerLock()}catch{}ci.classList.add("hidden"),qf(),Ra.classList.remove("hidden")}}function ko(){y.phase==="inventory"&&(Ra.classList.add("hidden"),y.phase="playing",ci.classList.remove("hidden"),Da())}function fM(s){y.phase="transition",y.transitionTimer=0,y.nextStage=s,fn.clear(),ci.classList.add("hidden"),F_.textContent=No[s].title,B_.textContent=No[s].subtitle,Ar.classList.remove("hidden"),Se.playElevatorRide()}function pM(){y.phase="jumpscare",y.scareTimer=0,fn.clear(),Ia(),ci.classList.add("hidden"),y.scareBasePos.copy(te.position),te.getWorldDirection(y.scareFwd),y.scareFwd.y=0,y.scareFwd.lengthSq()<.001&&y.scareFwd.set(0,0,-1),y.scareFwd.normalize(),Se.playCaughtScare()}function $f(s){if(y.phase="ended",window.__block4Playing=!1,y.endType=s,fn.clear(),Ia(),document.pointerLockElement===li)try{document.exitPointerLock()}catch{}if(ci.classList.add("hidden"),zs.classList.add("hidden"),Er.classList.add("hidden"),Ra.classList.add("hidden"),Ar.classList.add("hidden"),Oh.classList.remove("hidden"),s==="win"){Se.playWindExit(),fo.textContent="Снаружи",fo.className="title ok";const t=Math.floor(y.elapsed),e=Math.floor(t/60),n=String(t%60).padStart(2,"0");bd.textContent=`Шлюз запечатан за спиной. Снаружи холодно и тихо — только из-под люка всё ещё слышен скрежет. Время: ${e}:${n} · Записок: ${y.notesRead.size}/3`}else{fo.textContent="Связь потеряна",fo.className="title danger";const t=y.stage===1?`Секция II · предохранителей: ${y.fusesInstalled}/3`:`Верхний шлюз · вентилей: ${lt.valves.filter(n=>n.turned).length}/2`,e=je&&je.lastCause==="sensor"?"Датчик тревоги привлёк аномалию «Эхо»":"Перехват аномалией «Эхо» — реагирует на свет и шум";bd.textContent=`${e} · ${t} · Записок: ${y.notesRead.size}/3`}}function mM(){te.getWorldDirection(Xn);let s=null,t=-1;for(const e of lt.interactables){if(e.collected)continue;const n=e.type==="debris"?e.group.position:e.hitPos,i=n.x-te.position.x,a=n.y-te.position.y,r=n.z-te.position.z,o=Math.hypot(i,a,r);if(o>2.65)continue;const l=(i*Xn.x+a*Xn.y+r*Xn.z)/Math.max(o,.001);if(l<.87)continue;const c=l-o*.08;c>t&&(t=c,s=e)}return s}function gM(s){if(!s)return"";if(s.type==="fuse")return"Предохранитель для щитка";if(s.type==="battery")return"Взять батарейку";if(s.type==="debris")return s.label||"Подобрать камень";if(s.type==="note")return"Взять и прочитать журнал";if(s.type==="valve")return s.turned?"Давление сброшено":"Сбросить давление";if(s.type==="panel"){if(s.installed>=3)return"Питание подано";if(y.fusesCarried>0){const t=Math.min(3-s.installed,y.fusesCarried);return t>1?`Вставить все предохранители (${t} шт.)`:`Вставить предохранитель (${s.installed}/3)`}return`Нужны предохранители (${s.installed}/3)`}if(s.type==="elevator"){if(y.stage===1)return!lt.panelTarget||lt.panelTarget.installed<3?"Нет питания":s.open?"Подняться на верхний шлюз":"Вызвать лифт";const t=lt.valves.filter(e=>e.turned).length;return t<2?`Шлюз под давлением (${t}/2)`:"Выйти наружу"}return s.label||""}function Kh(){const s=y.activeTarget;if(s){if(s.type==="note"){s.collected=!0,s.group.visible=!1,y.inventory.notes.includes(s.noteId)||y.inventory.notes.push(s.noteId),Xf(s.noteId),Ds("autosave",!0);return}if(s.type==="debris"){s.collected=!0,s.group.visible=!1,fs.pickupDebris(s.group),y.inventory.stones+=1,Se.playPickup("stone"),nn&&Cr();return}if(s.type==="fuse")s.collected=!0,s.group.visible=!1,s.halo&&(s.halo.visible=!1),y.fusesCarried+=1,Se.playPickup("fuse"),je.hearNoise(y.pos,.65),ga(),Ds("autosave",!0);else if(s.type==="battery")s.collected=!0,s.group.visible=!1,s.halo&&(s.halo.visible=!1),y.inventory.batteries+=1,Se.playPickup("battery");else if(s.type==="valve")s.turned||(s.turned=!0,s.valveRed.color.setHex(5400651),s.valveRed.emissive.setHex(2175005),s.light.color.setHex(7309928),Se.playValveTurn(),je.hearNoise(s.hitPos,3.6),Vo(s.hitPos,9,2.4),ga(),lt.valves.filter(e=>e.turned).length>=2&&(lt.elevIndicatorMat.color.setHex(9345180),lt.elevatorLamp.baseColor.setHex(10266797),lt.elevatorLamp.light.color.setHex(10266797),lt.elevatorLamp.bulbMat.uniforms&&lt.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(10266797),lt.elevatorLamp.haloMat&&lt.elevatorLamp.haloMat.color.setHex(10266797),lt.elevatorLamp.coneMat&&lt.elevatorLamp.coneMat.color.setHex(10266797),lt.elevatorTarget.open=!0,setTimeout(()=>Se.playElevatorOpen(),450),je.hearNoise(lt.elevatorTarget.hitPos,4)),Ds("autosave",!0));else if(s.type==="panel"){if(s.installed<3&&y.fusesCarried>0){const t=Math.min(3-s.installed,y.fusesCarried);for(let e=0;e<t;e++){const n=s.installed;y.fusesCarried-=1,s.installed+=1,y.fusesInstalled=s.installed,s.slotMeshes[n].emissive.setHex(7309928),s.slotMeshes[n].emissiveIntensity=1.25;const i=s.installed;setTimeout(()=>Se.playInstallFuse(i),e*190)}je.hearNoise(s.hitPos,1.85),Vo(s.hitPos,8,2.2),ga(),s.installed>=3&&(s.panelLight.color.setHex(7309928),lt.elevIndicatorMat.color.setHex(7309928),lt.elevatorLamp.baseColor.setHex(7309928),lt.elevatorLamp.light.color.setHex(7309928),lt.elevatorLamp.bulbMat.uniforms&&lt.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(7309928),lt.elevatorLamp.haloMat&&lt.elevatorLamp.haloMat.color.setHex(7309928),lt.elevatorLamp.coneMat&&lt.elevatorLamp.coneMat.color.setHex(7309928),lt.elevatorTarget.open=!0,setTimeout(()=>Se.playElevatorOpen(),t*190+120),je.hearNoise(lt.elevatorTarget.hitPos,4)),Ds("autosave",!0)}}else s.type==="elevator"&&(y.stage===1&&lt.panelTarget&&lt.panelTarget.installed>=3&&s.open?fM(2):y.stage===2&&s.open&&$f("win"))}}W_.addEventListener("click",Yh);D_.addEventListener("click",ah);N_.addEventListener("click",ko);X_.addEventListener("click",()=>{qh(),is("saves")});q_.addEventListener("click",()=>is("main"));Y_.addEventListener("click",()=>is("controls"));$_.addEventListener("click",()=>is("main"));Z_.addEventListener("click",()=>is("settings"));K_.addEventListener("click",()=>is("main"));zh.addEventListener("click",()=>{Rr(()=>{Vf(),Yh()},220,280)});tM.addEventListener("click",()=>{Rr(()=>{Vf(),Yh()},220,280)});hr&&hr.addEventListener("input",()=>Wf(parseFloat(hr.value)));gr&&gr.addEventListener("input",()=>Wf(parseFloat(gr.value)));Sd&&Sd.addEventListener("click",()=>{zt.calibrated=!0,Mi(),Rr(()=>{er.classList.add("hidden"),zs.classList.remove("hidden")},220,300)});Jc.addEventListener("input",()=>{zt.sensitivity=parseFloat(Jc.value),Ef.textContent=zt.sensitivity.toFixed(1),Mi()});jc.addEventListener("input",()=>{zt.volume=parseFloat(jc.value),Af.textContent=`${Math.round(zt.volume*100)}%`,Se.setVolume(zt.volume),Mi()});Qc.addEventListener("change",()=>{zt.invertY=Qc.checked,Mi()});Pa.forEach(s=>{s.addEventListener("click",()=>{const t=s.dataset.preset;nh[t]&&(zt.gfxPreset=t,Object.assign(zt,nh[t](nn)),Vh(),Pr(),Mi())})});ur&&ur.addEventListener("input",()=>{zt.resScale=parseFloat(ur.value),zt.gfxPreset="custom",Cf.textContent=`${Math.round(zt.resScale*100)}%`,Pa.forEach(s=>s.classList.remove("active")),Pr(),Mi()});dr&&dr.addEventListener("change",()=>{zt.shadows=dr.checked,zt.gfxPreset="custom",Pa.forEach(s=>s.classList.remove("active")),Pr(),Mi()});fr&&fr.addEventListener("change",()=>{zt.dust=fr.checked,zt.gfxPreset="custom",Pa.forEach(s=>s.classList.remove("active")),Pr(),Mi()});pr&&pr.addEventListener("change",()=>{zt.bloom=pr.checked,zt.gfxPreset="custom",Pa.forEach(s=>s.classList.remove("active")),Pr(),Mi()});mr&&mr.addEventListener("change",()=>{zt.fps60=mr.checked,Mi()});document.addEventListener("pointerlockchange",()=>{if(nn)return;!(document.pointerLockElement===li)&&y.phase==="playing"&&$h()});document.addEventListener("mousemove",s=>{if(nn||y.phase!=="playing"||document.pointerLockElement!==li||Math.abs(s.movementX)>280||Math.abs(s.movementY)>280)return;const t=.00215*zt.sensitivity,e=zt.invertY?-1:1;y.targetYaw-=s.movementX*t,y.targetPitch-=s.movementY*t*e,y.targetPitch=Math.max(-1.42,Math.min(1.42,y.targetPitch))});li.addEventListener("mousedown",s=>{if(!(nn||y.phase!=="playing")){if(document.pointerLockElement!==li){Da();return}s.button===0&&Kh()}});const Zf=(s,t)=>{const n=s-_e.joyOriginX,i=t-_e.joyOriginY,a=Math.hypot(n,i),r=Math.min(36,a),o=a>.001?n/a:0,l=a>.001?i/a:0,c=r/36,h=c<.12?0:(c-.12)/.88;_e.joyX=o*h,_e.joyY=l*h,Bo.style.transform=`translate3d(${(o*r).toFixed(1)}px, ${(l*r).toFixed(1)}px, 0)`};ma.addEventListener("pointerdown",s=>{if(y.phase!=="playing"||_e.joyId!==null)return;s.preventDefault(),s.stopPropagation();const t=ma.getBoundingClientRect();_e.joyId=s.pointerId,_e.joyOriginX=t.left+t.width*.5,_e.joyOriginY=t.top+t.height*.5;try{ma.setPointerCapture(s.pointerId)}catch{}Zf(s.clientX,s.clientY)});ma.addEventListener("pointermove",s=>{s.pointerId===_e.joyId&&(s.preventDefault(),Zf(s.clientX,s.clientY))});const Kf=s=>{s.pointerId===_e.joyId&&(_e.joyId=null,_e.joyX=0,_e.joyY=0,Bo.style.transform="")};ma.addEventListener("pointerup",Kf);ma.addEventListener("pointercancel",Kf);li.addEventListener("pointerdown",s=>{!nn||y.phase!=="playing"||_e.lookId!==null||(s.preventDefault(),_e.lookId=s.pointerId,_e.lookLastX=s.clientX,_e.lookLastY=s.clientY)});window.addEventListener("pointermove",s=>{if(!nn||s.pointerId!==_e.lookId||y.phase!=="playing")return;const t=s.clientX-_e.lookLastX,e=s.clientY-_e.lookLastY;if(_e.lookLastX=s.clientX,_e.lookLastY=s.clientY,Math.abs(t)>160||Math.abs(e)>160)return;const n=.0044*zt.sensitivity,i=zt.invertY?-1:1;y.targetYaw-=t*n,y.targetPitch-=e*n*i,y.targetPitch=Math.max(-1.42,Math.min(1.42,y.targetPitch))});const Jf=s=>{s.pointerId===_e.lookId&&(_e.lookId=null)};window.addEventListener("pointerup",Jf);window.addEventListener("pointercancel",Jf);const Gs=(s,t)=>{s.addEventListener("pointerdown",e=>{y.phase==="playing"&&(e.preventDefault(),e.stopPropagation(),t(),Cr())})};Gs(eM,$h);Gs(nM,Yf);Gs(th,Zh);Gs(Rf,Kh);Gs(eh,()=>{y.battery>.01?(y.flashlightOn=!y.flashlightOn,Se.playFlashlightClick(y.flashlightOn)):Se.playFlashlightClick(!1)});Gs(Pf,()=>{_e.crouch=!_e.crouch,_e.crouch&&(_e.sprint=!1)});Gs(If,()=>{_e.sprint=!_e.sprint,_e.sprint&&(_e.crouch=!1)});window.addEventListener("keydown",s=>{if(s.code==="Escape"){y.phase==="note"?ah():y.phase==="inventory"?ko():y.phase==="playing"&&$h();return}if((s.code==="KeyI"||s.code==="Tab")&&!s.repeat){if(y.phase==="playing"){s.preventDefault(),Yf();return}if(y.phase==="inventory"){s.preventDefault(),ko();return}}if(fn.add(s.code),y.phase==="note"&&s.code==="KeyE"&&!s.repeat){ah();return}y.phase==="playing"&&(s.code==="KeyQ"&&!s.repeat&&Zh(),s.code==="KeyF"&&!s.repeat&&(y.battery>.01?(y.flashlightOn=!y.flashlightOn,Se.playFlashlightClick(y.flashlightOn)):Se.playFlashlightClick(!1)),s.code==="KeyE"&&!s.repeat&&Kh())});window.addEventListener("keyup",s=>{fn.delete(s.code)});window.addEventListener("resize",()=>{const s=La();te.aspect=window.innerWidth/window.innerHeight,te.updateProjectionMatrix(),Mn.setPixelRatio(s),Mn.setSize(window.innerWidth,window.innerHeight),Hn&&(Hn.setPixelRatio(s),Hn.setSize(window.innerWidth,window.innerHeight)),Qi&&Qi.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),Gh()});let xa=performance.now();function xM(s,t=null,e=!1){for(const o of lt.lamps){const l=o.bulbMat.uniforms;if(l&&(l.uTime.value=s),e){o.isOn=!1,o.light.intensity=.02,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=0),o.haloMat&&(o.haloMat.opacity=0),o.coneMat&&(o.coneMat.opacity=0);continue}let c=1,h=!1;if(t){const g=Math.hypot(o.pos.x-t.x,o.pos.z-t.z);if(g<4.8)if(g<2.9)h=!0;else{const M=Math.sin(s*47+o.phase)*Math.sin(s*19.3+o.phase*1.7),p=(g-2.9)/1.9;h=M<.35*(1-p),c=.25+.75*p}}if(h){o.isOn=!1,o.light.intensity=.04,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=0),o.haloMat&&(o.haloMat.opacity=0),o.coneMat&&(o.coneMat.opacity=0);continue}if(!o.flicker){o.light.intensity=o.baseIntensity*c,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=c),o.haloMat&&(o.haloMat.opacity=.24*c),o.coneMat&&(o.coneMat.opacity=.09*c),o.isOn=!0;continue}const d=Math.sin(s*9.5+o.phase)*Math.sin(s*23.1+o.phase*.7)*Math.sin(s*3.2+o.phase*1.9)>-.32;o.isOn=d;const f=(.75+.25*Math.sin(s*40+o.phase))*c;o.light.intensity=d?o.baseIntensity*f:.05,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=d?f:0),o.haloMat&&(o.haloMat.opacity=d?.24*f:0),o.coneMat&&(o.coneMat.opacity=d?.09*f:0)}let n=0;po.length=0;const i=te.position.x,a=te.position.z,r=(o,l,c,h)=>{if(n>=Ed.length)return;const u=o.x-i,d=o.z-a,f=Ed[n++];f.pos=o,f.color=l,f.intensity=c,f.distance=h,f.dSq=u*u+d*d,po.push(f)};for(let o=0;o<lt.lamps.length;o++){const l=lt.lamps[o];l.light.intensity<=.03||r(l.pos,l.light.color,l.light.intensity,l.light.distance)}if(!e&&lt.panelTarget&&lt.panelTarget.panelLight){const o=lt.panelTarget.panelLight;r(o.pos,o.color,o.intensity,o.distance)}if(!e&&lt.valves)for(let o=0;o<lt.valves.length;o++){const l=lt.valves[o].light;r(l.pos,l.color,l.intensity,l.distance)}po.sort((o,l)=>o.dSq-l.dSq);for(let o=0;o<wd.length;o++){const l=wd[o],c=po[o];if(c&&c.dSq<256){const h=Math.sqrt(c.dSq),u=h>11?Math.max(0,1-(h-11)/5):1;l.position.copy(c.pos),l.color.copy(c.color),l.distance=c.distance,l.intensity=c.intensity*u}else l.intensity=0}}function Ld(s,t){y.flashlightOn&&y.battery>0&&(y.battery=Math.max(0,y.battery-s*.0085),y.battery===0&&(y.flashlightOn=!1,Se.playFlashlightClick(!1)),Gf());let e=y.flashlightOn?15.5:0;y.flashlightOn&&y.battery<.22&&(e=Math.sin(t*38)*Math.sin(t*13.7)>-.25?9.6*(.4+y.battery*2.5):.45);let n=0;if(y.flashlightOn&&wa<5.5){const a=Math.pow(1-wa/5.5,1.35);Math.sin(t*53)*Math.sin(t*17.9+.8)<-.55+a*.72?e*=.08:e*=1-a*.48*Math.abs(Math.sin(t*31)),n=a*.04}Ve.intensity=e,vr.intensity=y.flashlightOn?Math.min(.95,e*.055+.16):.26,te.getWorldDirection(Xn);const i=1-Math.exp(-15*s);_r.lerp(Xn,i).normalize(),ri.crossVectors(Xn,Of).normalize(),Ts.copy(te.position).addScaledVector(ri,.16),Ts.y-=.12,n>0&&(Ts.x+=Math.sin(t*61)*n,Ts.y+=Math.cos(t*47)*n*.6),Ve.position.copy(Ts),y.flashlightOn?vr.position.copy(te.position).addScaledVector(_r,.65):vr.position.copy(te.position),ec.copy(Ts).addScaledVector(_r,6),Ns.position.copy(ec),Ls.visible=y.flashlightOn&&e>.3&&y.phase!=="jumpscare",Ls.visible&&(Ls.position.copy(Ts),Ls.lookAt(ec),Nf.uniforms.uOpacity.value=Math.min(.06,e/15.5*.052))}function jf(s){if(requestAnimationFrame(jf),!zf||zt.fps60&&s-xa<15.8)return;const t=Math.min(.05,(s-xa)*.001);xa=s;const e=s*.001;if(xM(e,y.phase==="playing"?je.pos:null,y.phase==="jumpscare"&&y.scareTimer>.18),y.phase==="menu"&&!y.hasStarted){y.menuOrbit+=t*.12;const n=lt.spawnPlayer;te.position.set(n.x+Math.sin(y.menuOrbit)*.16,1.66+Math.sin(y.menuOrbit*1.9)*.025,n.z+.15+Math.cos(y.menuOrbit*.8)*.14),te.rotation.set(-.02+Math.sin(y.menuOrbit*1.1)*.025,n.yaw+.18+Math.sin(y.menuOrbit*.55)*.16,0),ji.style.opacity="0.50",sh="0.50",Ld(t,e),zt.dust&&ms.update(t,e,te,te.position,y.flashlightOn,Ve.intensity,Ve.position,_r,lt.lamps),Is();return}if(y.phase==="transition"){y.transitionTimer+=t,y.transitionTimer>=3.4&&(Xh(y.nextStage,!0),Ds("autosave",!0),ir=0,Ar.classList.add("hidden"),y.phase="playing",ci.classList.remove("hidden"),Da());return}if(y.phase==="jumpscare"){y.scareTimer+=t;const n=1.65,i=y.scareTimer,a=Math.min(1,i/n);let r=y.scareBasePos.y,o=0,l=0,c=0,h=0;if(i<.24){const p=i/.24;l=p*.26,r=y.scareBasePos.y-p*.2,o=p*.38,c=Math.sin(e*52)*.12*(1-p*.4)+p*.35,h=p*.28,te.fov=72-p*8}else if(i<.85){const p=Math.min(1,(i-.24)/.38),m=Math.pow(p,2.2),v=i>.62?Math.sin((i-.62)*20)*Math.exp(-(i-.62)*8)*.075:0;l=.26+m*.46,r=y.scareBasePos.y-.2-m*(y.scareBasePos.y-.26)+v,o=.38+m*.96,c=.35-m*.12,h=.28-m*.4,te.fov=64+m*16}else{const p=(i-.85)/(n-.85);l=.72+p*.04,r=.26,o=1.34+Math.sin(e*2.5)*.025,c=.23,h=-.12,te.fov=80+p*6}ri.crossVectors(y.scareFwd,Of).normalize(),te.position.set(y.scareBasePos.x-y.scareFwd.x*l,r,y.scareBasePos.z-y.scareFwd.z*l);const u=y.scareBasePos.x+y.scareFwd.x*2.2+ri.x*Math.sin(c)*1.1,d=y.scareBasePos.z+y.scareFwd.z*2.2+ri.z*Math.sin(c)*1.1;te.lookAt(u,Math.max(.28,r+h),d),te.rotation.z+=o,te.updateProjectionMatrix(),Ls.visible=!1;const f=a<.42?1:Math.max(0,1-(a-.42)/.42),g=Math.sin(e*48)*Math.sin(e*19)>-.15?1:.06;Ve.position.set(te.position.x+ri.x*.42,.14,te.position.z+ri.z*.42),Ns.position.set(u,.25,d),Ve.intensity=3.8*f*g,vr.intensity=.16*f;const M=i>.78?Math.min(1,(i-.78)/.8):0;ji.style.background=`radial-gradient(circle at center, rgba(0, 0, 0, ${(M*.99).toFixed(2)}) ${Math.max(0,28-M*28)}%, rgba(28, 3, 3, 0.97) ${Math.max(12,78-M*66)}%)`,ji.style.opacity="1",i>=n&&(te.fov=72,te.updateProjectionMatrix(),$f("caught")),Is();return}if(y.phase==="playing"){y.elapsed+=t,ir+=t,ir>=25&&(ir=0,Ds("autosave",!0));const n=1-Math.exp(-19*t);y.yaw+=(y.targetYaw-y.yaw)*n,y.pitch+=(y.targetPitch-y.pitch)*n;const i=(fn.has("KeyW")||fn.has("ArrowUp")?1:0)-(fn.has("KeyS")||fn.has("ArrowDown")?1:0),a=(fn.has("KeyD")||fn.has("ArrowRight")?1:0)-(fn.has("KeyA")||fn.has("ArrowLeft")?1:0),r=Math.max(-1,Math.min(1,i-_e.joyY)),o=Math.max(-1,Math.min(1,a+_e.joyX)),l=Math.min(1,Math.hypot(r,o)),c=l>.04;y.crouching=fn.has("KeyC")||fn.has("ControlLeft")||fn.has("ControlRight")||_e.crouch,y.crouching!==y.wasCrouching&&(y.wasCrouching=y.crouching,e-y.lastCrouchSound>.28&&(y.lastCrouchSound=e,Se.playCrouch(y.crouching)));const h=y.crouching?-.018:0;y.crouchDipPitch+=(h-y.crouchDipPitch)*(1-Math.exp(-8*t));const u=(fn.has("ShiftLeft")||fn.has("ShiftRight")||_e.sprint)&&!y.crouching&&c;y.sprinting=u&&y.stamina>.05,y.sprinting?y.stamina=Math.max(0,y.stamina-t*.3):y.stamina=Math.min(1,y.stamina+t*(c?.11:.24));const d=(y.crouching?1.8:y.sprinting?4.55:2.98)*l;if(Xn.set(-Math.sin(y.yaw),0,-Math.cos(y.yaw)),ri.set(Math.cos(y.yaw),0,-Math.sin(y.yaw)),c){const ne=Math.hypot(r,o),re=(Xn.x*r+ri.x*o)/ne,Ye=(Xn.z*r+ri.z*o)/ne;y.pos.x+=re*d*t,y.pos.z+=Ye*d*t,Pd(y.pos,.26)}const p=((y.crouching?1.04:1.66)-y.eyeHeight)*49-y.crouchVel*14;y.crouchVel+=p*t,y.eyeHeight+=y.crouchVel*t,fs.updatePlayer(y.pos,y.crouching),fs.step(t),fs.resolvePlayerAgainstBodies(y.pos,.26),Pd(y.pos,.26);const m=c?l:0;if(y.bobBlend+=(m-y.bobBlend)*Math.min(1,t*7),c){const ne=(y.crouching?4.4:y.sprinting?8.6:6.1)*(.62+.38*l);y.bobTime+=t*ne;const re=Math.sin(y.bobTime)>=0?1:-1;if(re!==y.lastBobSign){y.lastBobSign=re,y.stepSide*=-1;const Ye=oM(y.pos.x,y.pos.z);Se.playFootstep(Ye,y.sprinting,y.crouching),(y.sprinting||Ye)&&(je.hearNoise(y.pos,y.sprinting?1.25:.68),Vo(y.pos,y.sprinting?6.5:4.6,y.sprinting?1.95:1.45));const Ge=.86+Math.random()*.28,on=(y.crouching?.42:y.sprinting?1.48:.92)*l*Ge;y.stepDipVel-=.48*on,y.stepPitchVel-=.16*on,y.stepRollVel+=y.stepSide*.145*on,y.stepLatVel+=y.stepSide*.19*on}}y.stepDipVel+=(-y.stepDip*92-y.stepDipVel*13.5)*t,y.stepDip+=y.stepDipVel*t,y.stepPitchVel+=(-y.stepPitch*78-y.stepPitchVel*12)*t,y.stepPitch+=y.stepPitchVel*t,y.stepRollVel+=(-y.stepRoll*64-y.stepRollVel*10.5)*t,y.stepRoll+=y.stepRollVel*t,y.stepLatVel+=(-y.stepLat*58-y.stepLatVel*10)*t,y.stepLat+=y.stepLatVel*t;const v=-o*(y.sprinting?.036:.024);y.strafeRoll+=(v-y.strafeRoll)*Math.min(1,t*7.5);const b=-r*(y.sprinting?.022:.01);y.movePitch+=(b-y.movePitch)*Math.min(1,t*6.5);const _=(y.crouching?.008:y.sprinting?.018:.012)*y.bobBlend,C=(Math.sin(y.bobTime*2)*.72+Math.sin(y.bobTime*4)*.18)*_+y.stepDip,S=Math.cos(y.bobTime)*.85*_*.9+y.stepLat;if(lt.elevatorTarget.open&&lt.elevatorTarget.openProgress<1&&(lt.elevatorTarget.openProgress=Math.min(1,lt.elevatorTarget.openProgress+t*.48),lt.elevatorTarget.mesh.position.y=lt.elevatorTarget.baseY+lt.elevatorTarget.openProgress*2.55),lt.valves)for(const ne of lt.valves)ne.turned&&ne.turnProgress<1&&(ne.turnProgress=Math.min(1,ne.turnProgress+t*.72),ne.wheel.rotation.z=ne.turnProgress*Math.PI*2.5);if(lt.sensors)for(const ne of lt.sensors)ne.cooldown>0&&(ne.cooldown=Math.max(0,ne.cooldown-t)),ne.alertTimer>0&&(ne.alertTimer=Math.max(0,ne.alertTimer-t),ne.alertTimer===0&&ne.ledMat.color.setHex(5208136));const w=je.update(t,y.pos,{flashlightOn:y.flashlightOn,crouching:y.crouching,fusesInstalled:y.stage===1?y.fusesInstalled:lt.valves.filter(ne=>ne.turned).length+1},Se);if(wa=w.dist,fs.applyAnomalyPush(je.pos,w.mode==="chase"?1.4:.75),y.spawnGrace>0&&(y.spawnGrace=Math.max(0,y.spawnGrace-t)),y.spawnGrace<=0&&w.dist<2.2){if(y.threatCharge=Math.min(1,y.threatCharge+t*(w.dist<1.15?1.85:.95)),y.threatCharge>=1){pM(),Is();return}}else y.threatCharge>0&&(y.threatCharge=Math.max(0,y.threatCharge-t*.75));const x=Math.max(0,Math.min(1,1-(w.dist-1.8)/11)),E=Math.max(0,Math.min(1,1-(w.dist-1.5)/7.5));if(w.stepped&&w.dist<8.5){const ne=Math.pow(1-w.dist/8.5,1.9);y.stompShake=Math.min(.7,y.stompShake+ne*(w.lunging?.62:.36)),y.stompSign*=-1}y.stompShake*=Math.exp(-6.5*t),w.mode==="chase"&&y.prevEntityMode!=="chase"&&w.dist<10&&(y.stompShake=Math.min(.65,y.stompShake+.45),y.heartPulse=.85),y.prevEntityMode=w.mode;const R=E>0?Math.pow(E,1.5)*(w.lunging?1.45:1):0,I=R*(Math.sin(e*3.8)*.014+Math.sin(e*9.3)*.005),L=R*(Math.sin(e*5.9+1.1)*.011+Math.cos(e*10.7)*.004),B=R*Math.sin(e*2.6)*.028,G=-y.stompShake*.042,N=y.stompShake*y.stompSign*.022,U=-y.stompShake*.016;y.heartPulse*=Math.exp(-5.5*t);const O=w.mode==="chase"?-3*E:0,Z=y.heartPulse*1.4*E,tt=(y.sprinting?76:y.crouching?70:72)+O+Z;Math.abs(te.fov-tt)>.04&&(te.fov+=(tt-te.fov)*Math.min(1,t*6.5),te.updateProjectionMatrix());const et=y.targetYaw-y.yaw,Q=y.targetPitch-y.pitch,gt=Math.max(-3,Math.min(3,et/Math.max(t,.016)*.16)),Lt=(-Math.max(-.082,Math.min(.082,gt*.032))-y.camRollSway)*48-y.camRollVel*10.5;y.camRollVel+=Lt*t,y.camRollSway+=y.camRollVel*t;const Ot=Math.max(-.028,Math.min(.028,Q*.25));y.camPitchLag+=(Ot-y.camPitchLag)*Math.min(1,t*9.5);const $=y.sprinting?1.55:1+(1-y.stamina)*.9,ft=Math.min(1,(Math.abs(et)+Math.abs(Q))*2.4),ht=(Math.sin(e*.87)*.006+Math.sin(e*1.93)*.0028)*$,Ht=(Math.sin(e*1.31+.7)*.007+Math.sin(e*2.47)*.0022)*$-ft*.014,kt=(Math.sin(e*.69)*.0045+Math.sin(e*1.73+1.2)*.0025)*$+y.camRollSway,qt=y.stepRoll*.34;te.position.set(y.pos.x+ri.x*(S+I+ht),y.eyeHeight+C+L+G+Ht,y.pos.z+ri.z*(S+I+ht)),te.rotation.set(y.pitch+y.crouchDipPitch+y.movePitch+y.stepPitch+y.camPitchLag+L*1.2+U,y.yaw+qt+I*.9,y.stepRoll+y.strafeRoll+kt+B+N);const Ae=.54+x*.36+(1-y.stamina)*.12+y.heartPulse*.12+y.threatCharge*.25;if(y.threatCharge>.02||x>.45){const ne=Math.min(.88,y.threatCharge*.78+Math.max(0,x-.45)*.35);Rd(`radial-gradient(circle at center, transparent 36%, rgba(110, 18, 16, ${ne.toFixed(2)}) 100%)`)}else Rd("");rM(Math.min(.96,Ae));const ie=mM();y.activeTarget=ie,ie?(gd.classList.add("active"),$l.textContent=gM(ie),$l.classList.remove("hidden")):(gd.classList.remove("active"),$l.classList.add("hidden")),nn&&Cr(),Ld(t,e),aM(t),zt.dust&&ms.update(t,e,te,y.pos,y.flashlightOn,Ve.intensity,Ve.position,_r,lt.lamps),Se.updateListener(te);const be=Se.update(t,{paused:!1,ended:!1,playerPos:y.pos,entityPos:je.pos,entityDist:w.dist,entityMode:w.mode,entityMoving:je.moving,entityStepped:w.stepped,stamina:y.stamina});be>0&&(y.heartPulse=Math.max(y.heartPulse,be*.85))}Is()}const ws=()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,0))),Wi=(s,t)=>{pd&&(pd.style.width=`${s}%`),md&&(md.textContent=t)};async function vM(){Wi(6,"Звуковые буферы");const s=Se.prewarm();Wi(12,"Освещение и среда"),await ws();const t=new Xc(Mn);qe.environment=t.fromScene(new q1,.06).texture,qe.environmentIntensity=.06,t.dispose(),Ve.map=u_(),Wi(28,"Текстуры стен"),await ws(),Fh(),Wi(48,"Текстуры пола и потолка"),await ws(),pf(),mf(),Wi(66,"Текстуры материалов"),await ws(),To([70,68,63]),pa(0),pa(1),pa(2),xf(),Uo("olive"),Uo("red"),gf(),vf(),_f(),yf(),Sf(),Wi(80,"Геометрия уровня"),await ws(),lt=bf(qe,1),Wi(90,"Физика и частицы"),await ws(),je=new E_(qe,lt.spawnEntity,lt.patrolTiles),ms=new A_(qe,nn?90:220),ms.points&&(ms.points.visible=zt.dust),fs.loadLevelPhysics(lt.wallBoxes,lt.physicsSpecs),y.pos.set(lt.spawnPlayer.x,1.66,lt.spawnPlayer.z),y.yaw=lt.spawnPlayer.yaw,y.targetYaw=lt.spawnPlayer.yaw,Wi(96,"Компиляция шейдеров"),await ws(),Mn.compile(qe,te),await s,xa=performance.now(),Wi(100,"Готово"),zf=!0,Yl&&(Yl.classList.add("is-fading-out"),setTimeout(()=>Yl.classList.add("hidden"),280));const e=new URLSearchParams(window.location.search).get("shot");e?(zs.classList.add("hidden"),er&&er.classList.add("hidden"),ci.classList.toggle("hidden",e==="scare"),ji.style.opacity=e==="scare"?"0.52":"0.14",Uf.intensity=1.4,qe.environmentIntensity=.8,Mn.toneMappingExposure=1.45,qe.fog.density=.055,y.hasStarted=!0,y.phase="paused",window.__block4Playing=!1,e==="corridor"?(te.position.set(1.2*3.6,1.62,1*3.6),te.lookAt(3.6*3.6,1.4,1*3.6),Ve.position.copy(te.position),Ns.position.set(3.6*3.6,1.3,1*3.6),Ve.intensity=18,Is()):e==="props"?(te.position.set(1*3.6+.9,1.48,2*3.6-.5),te.lookAt(1*3.6-.9,.58,2*3.6+1),Ve.position.copy(te.position),Ns.position.set(1*3.6-.9,.58,2*3.6+1),Ve.intensity=18,Is()):e==="scare"&&(te.position.set(6*3.6,.28,5*3.6+2.1),te.lookAt(6*3.6+.6,.4,5*3.6),te.rotation.z+=1.28,Ve.position.set(te.position.x+.45,.14,te.position.z),Ns.position.set(6*3.6+.6,.35,5*3.6),Ve.intensity=5.5,ji.style.background="radial-gradient(circle at center, rgba(0,0,0,0.35) 18%, rgba(28,3,3,0.92) 85%)",ji.style.opacity="0.9",Is())):!zt.calibrated&&er?er.classList.remove("hidden"):zs.classList.remove("hidden"),requestAnimationFrame(jf)}vM();
