(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bc="184",_f=0,Sh=1,Mf=2,Ia=1,yf=2,wa=3,Ei=0,Tn=1,ai=2,li=0,us=1,yi=2,bh=3,Th=4,Sf=5,ss=100,bf=101,Tf=102,wf=103,Ef=104,Af=200,Cf=201,Rf=202,Pf=203,Ml=204,yl=205,If=206,Lf=207,Df=208,Uf=209,Ff=210,Nf=211,Bf=212,zf=213,Of=214,Sl=0,bl=1,Tl=2,Zs=3,wl=4,El=5,Al=6,Cl=7,Tc=0,Vf=1,Gf=2,ci=0,wc=1,Ec=2,Ac=3,fo=4,Cc=5,Rc=6,Pc=7,$u=300,fs=301,Ks=302,To=303,wo=304,po=306,Xa=1e3,$n=1001,Rl=1002,pn=1003,kf=1004,or=1005,xn=1006,Eo=1007,rs=1008,Dn=1009,Zu=1010,Ku=1011,qa=1012,Ic=1013,hi=1014,Zn=1015,Un=1016,Lc=1017,Dc=1018,Ya=1020,Ju=35902,ju=35899,Qu=1021,td=1022,Kn=1023,Ai=1026,os=1027,Uc=1028,Fc=1029,ps=1030,Nc=1031,Bc=1033,Or=33776,Vr=33777,Gr=33778,kr=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,Ul=36196,Fl=37492,Nl=37496,Bl=37488,zl=37489,qr=37490,Ol=37491,Vl=37808,Gl=37809,kl=37810,Hl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,$l=37816,Zl=37817,Kl=37818,Jl=37819,jl=37820,Ql=37821,tc=36492,ec=36494,nc=36495,ic=36283,sc=36284,Yr=36285,ac=36286,Hf=3200,$r=0,Wf=1,Mi="",rn="srgb",Zr="srgb-linear",Kr="linear",Fe="srgb",bs=7680,wh=519,Xf=512,qf=513,Yf=514,zc=515,$f=516,Zf=517,Oc=518,Kf=519,rc=35044,Eh="300 es",oi=2e3,$a=2001;function Jf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Jr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jf(){const s=Jr("canvas");return s.style.display="block",s}const Ah={};function jr(...s){const t="THREE."+s.shift();console.log(t,...s)}function ed(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ie(...s){s=ed(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ae(...s){s=ed(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function oc(...s){const t=s.join(" ");t in Ah||(Ah[t]=!0,ie(...s))}function Qf(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const tp={[Sl]:bl,[Tl]:Al,[wl]:Cl,[Zs]:El,[bl]:Sl,[Al]:Tl,[Cl]:wl,[El]:Zs};class gs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ao=Math.PI/180,Qr=180/Math.PI;function ki(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ye(s,t,e){return Math.max(t,Math.min(e,s))}function ep(s,t){return(s%t+t)%t}function Co(s,t,e){return(1-e)*s+e*t}function ri(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ze(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const mh=class mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mh.prototype.isVector2=!0;let Ct=mh;class Si{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=a[r+0],f=a[r+1],g=a[r+2],y=a[r+3];if(u!==y||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*y;p<0&&(d=-d,f=-f,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){const v=Math.acos(p),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+y*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[r],d=a[r+1],f=a[r+2],g=a[r+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(a/2),d=l(n/2),f=l(i/2),g=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(a+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(a-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-i)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const gh=class gh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ch.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-a*i),u=2*(a*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=i+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ro.copy(this).projectOnVector(t),this.sub(Ro)}reflect(t){return this.sub(Ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gh.prototype.isVector3=!0;let D=gh;const Ro=new D,Ch=new Si,xh=class xh{constructor(t,e,n,i,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=i[0],p=i[3],m=i[6],v=i[1],T=i[4],_=i[7],C=i[2],S=i[5],w=i[8];return a[0]=r*y+o*v+l*C,a[3]=r*p+o*T+l*S,a[6]=r*m+o*_+l*w,a[1]=c*y+h*v+u*C,a[4]=c*p+h*T+u*S,a[7]=c*m+h*_+u*w,a[2]=d*y+f*v+g*C,a[5]=d*p+f*T+g*S,a[8]=d*m+f*_+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return t[0]=u*y,t[1]=(i*c-h*n)*y,t[2]=(o*n-i*r)*y,t[3]=d*y,t[4]=(h*e-i*l)*y,t[5]=(i*a-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(r*e-n*a)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Po.makeScale(t,e)),this}rotate(t){return this.premultiply(Po.makeRotation(-t)),this}translate(t,e){return this.premultiply(Po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xh.prototype.isMatrix3=!0;let fe=xh;const Po=new fe,Rh=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){const s={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Fe&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Fe&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?Kr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return oc("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return oc("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Zr]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),s}const Se=np();function bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ts;class ip{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=Jr("canvas")),Ts.width=t.width,Ts.height=t.height;const i=Ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=bi(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sp=0;class Vc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(Io(i[r].image)):a.push(Io(i[r]))}else a=Io(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function Io(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ip.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}let ap=0;const Lo=new D;class vn extends gs{constructor(t=vn.DEFAULT_IMAGE,e=vn.DEFAULT_MAPPING,n=$n,i=$n,a=xn,r=rs,o=Kn,l=Dn,c=vn.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=ki(),this.name="",this.source=new Vc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Lo).x}get height(){return this.source.getSize(Lo).y}get depth(){return this.source.getSize(Lo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xa:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xa:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=$u;vn.DEFAULT_ANISOTROPY=1;const vh=class vh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,_=(f+1)/2,C=(m+1)/2,S=(h+d)/4,w=(u+y)/4,x=(g+p)/4;return T>_&&T>C?T<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(T),i=S/n,a=w/n):_>C?_<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(_),n=S/i,a=x/i):C<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(C),n=w/a,i=x/a),this.set(n,i,a,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vh.prototype.isVector4=!0;let $e=vh;class rp extends gs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];const i={width:t,height:e,depth:n.depth},a=new vn(i),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Vc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends rp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nd extends vn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class op extends vn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const uo=class uo{constructor(t,e,n,i,a,r,o,l,c,h,u,d,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,h,u,d,f,g,y,p)}set(t,e,n,i,a,r,o,l,c,h,u,d,f,g,y,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,i=1/ws.setFromMatrixColumn(t,0).length(),a=1/ws.setFromMatrixColumn(t,1).length(),r=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=r*h,f=r*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d+y*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=f*o-g,e[6]=y+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d-y*o,e[4]=-r*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*h,e[9]=y-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lp,t,cp)}lookAt(t,e,n){const i=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Li.crossVectors(n,In),Li.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Li.crossVectors(n,In)),Li.normalize(),lr.crossVectors(In,Li),i[0]=Li.x,i[4]=lr.x,i[8]=In.x,i[1]=Li.y,i[5]=lr.y,i[9]=In.y,i[2]=Li.z,i[6]=lr.z,i[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],v=n[3],T=n[7],_=n[11],C=n[15],S=i[0],w=i[4],x=i[8],E=i[12],P=i[1],I=i[5],L=i[9],B=i[13],G=i[2],U=i[6],F=i[10],z=i[14],q=i[3],Q=i[7],et=i[11],it=i[15];return a[0]=r*S+o*P+l*G+c*q,a[4]=r*w+o*I+l*U+c*Q,a[8]=r*x+o*L+l*F+c*et,a[12]=r*E+o*B+l*z+c*it,a[1]=h*S+u*P+d*G+f*q,a[5]=h*w+u*I+d*U+f*Q,a[9]=h*x+u*L+d*F+f*et,a[13]=h*E+u*B+d*z+f*it,a[2]=g*S+y*P+p*G+m*q,a[6]=g*w+y*I+p*U+m*Q,a[10]=g*x+y*L+p*F+m*et,a[14]=g*E+y*B+p*z+m*it,a[3]=v*S+T*P+_*G+C*q,a[7]=v*w+T*I+_*U+C*Q,a[11]=v*x+T*L+_*F+C*et,a[15]=v*E+T*B+_*z+C*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],p=t[11],m=t[15],v=l*f-c*d,T=o*f-c*u,_=o*d-l*u,C=r*f-c*h,S=r*d-l*h,w=r*u-o*h;return e*(y*v-p*T+m*_)-n*(g*v-p*C+m*S)+i*(g*T-y*C+m*w)-a*(g*_-y*S+p*w)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],p=t[14],m=t[15],v=e*o-n*r,T=e*l-i*r,_=e*c-a*r,C=n*l-i*o,S=n*c-a*o,w=i*c-a*l,x=h*y-u*g,E=h*p-d*g,P=h*m-f*g,I=u*p-d*y,L=u*m-f*y,B=d*m-f*p,G=v*B-T*L+_*I+C*P-S*E+w*x;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/G;return t[0]=(o*B-l*L+c*I)*U,t[1]=(i*L-n*B-a*I)*U,t[2]=(y*w-p*S+m*C)*U,t[3]=(d*S-u*w-f*C)*U,t[4]=(l*P-r*B-c*E)*U,t[5]=(e*B-i*P+a*E)*U,t[6]=(p*_-g*w-m*T)*U,t[7]=(h*w-d*_+f*T)*U,t[8]=(r*L-o*P+c*x)*U,t[9]=(n*P-e*L-a*x)*U,t[10]=(g*S-y*_+m*v)*U,t[11]=(u*_-h*S-f*v)*U,t[12]=(o*E-r*I-l*x)*U,t[13]=(e*I-n*E+i*x)*U,t[14]=(y*T-g*C-p*v)*U,t[15]=(h*C-u*T+d*v)*U,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,g=a*u,y=r*h,p=r*u,m=o*u,v=l*c,T=l*h,_=l*u,C=n.x,S=n.y,w=n.z;return i[0]=(1-(y+m))*C,i[1]=(f+_)*C,i[2]=(g-T)*C,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(d+m))*S,i[6]=(p+v)*S,i[7]=0,i[8]=(g+T)*w,i[9]=(p-v)*w,i[10]=(1-(d+y))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const a=this.determinant();if(a===0)return n.set(1,1,1),e.identity(),this;let r=ws.set(i[0],i[1],i[2]).length();const o=ws.set(i[4],i[5],i[6]).length(),l=ws.set(i[8],i[9],i[10]).length();a<0&&(r=-r),Wn.copy(this);const c=1/r,h=1/o,u=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,i,a,r,o=oi,l=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,y;if(l)g=a/(r-a),y=r*a/(r-a);else if(o===oi)g=-(r+a)/(r-a),y=-2*r*a/(r-a);else if(o===$a)g=-r/(r-a),y=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=oi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,y;if(l)g=1/(r-a),y=r/(r-a);else if(o===oi)g=-2/(r-a),y=-(r+a)/(r-a);else if(o===$a)g=-1/(r-a),y=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};uo.prototype.isMatrix4=!0;let Te=uo;const ws=new D,Wn=new Te,lp=new D(0,0,0),cp=new D(1,1,1),Li=new D,lr=new D,In=new D,Ih=new Te,Lh=new Si;class Sn{constructor(t=0,e=0,n=0,i=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ye(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class id{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let hp=0;const Dh=new D,Es=new Si,di=new Te,cr=new D,da=new D,up=new D,dp=new Si,Uh=new D(1,0,0),Fh=new D(0,1,0),Nh=new D(0,0,1),Bh={type:"added"},fp={type:"removed"},As={type:"childadded",child:null},Do={type:"childremoved",child:null};class je extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new D,e=new Sn,n=new Si,i=new D(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Te},normalMatrix:{value:new fe}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new id,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Uh,t)}rotateY(t){return this.rotateOnAxis(Fh,t)}rotateZ(t){return this.rotateOnAxis(Nh,t)}translateOnAxis(t,e){return Dh.copy(t).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uh,t)}translateY(t){return this.translateOnAxis(Fh,t)}translateZ(t){return this.translateOnAxis(Nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cr.copy(t):cr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(da,cr,this.up):di.lookAt(cr,da,this.up),this.quaternion.setFromRotationMatrix(di),i&&(di.extractRotation(i.matrixWorld),Es.setFromRotationMatrix(di),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),As.child=t,this.dispatchEvent(As),As.child=null):Ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fp),Do.child=t,this.dispatchEvent(Do),Do.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*i,a[13]+=n-a[1]*e-a[5]*n-a[9]*i,a[14]+=i-a[2]*e-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}je.DEFAULT_UP=new D(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class fn extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pp={type:"move"};class Uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const y of t.hand.values()){const p=e.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Fo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Se.workingColorSpace){if(t=ep(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Fo(r,a,t+1/3),this.g=Fo(r,a,t),this.b=Fo(r,a,t-1/3)}return Se.colorSpaceToWorking(this,i),this}setStyle(t,e=rn){function n(a){a!==void 0&&parseFloat(a)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const n=sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Se.workingToColorSpace(gn.copy(this),t),Math.round(ye(gn.r*255,0,255))*65536+Math.round(ye(gn.g*255,0,255))*256+Math.round(ye(gn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(gn.copy(this),e);const n=gn.r,i=gn.g,a=gn.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=rn){Se.workingToColorSpace(gn.copy(this),t);const e=gn.r,n=gn.g,i=gn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(hr);const n=Co(Di.h,hr.h,e),i=Co(Di.s,hr.s,e),a=Co(Di.l,hr.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new te;te.NAMES=sd;class Gc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new te(t),this.density=e}clone(){return new Gc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ad extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Xn=new D,fi=new D,No=new D,pi=new D,Cs=new D,Rs=new D,zh=new D,Bo=new D,zo=new D,Oo=new D,Vo=new $e,Go=new $e,ko=new $e;class On{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Xn.subVectors(t,e),i.cross(Xn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){Xn.subVectors(i,e),fi.subVectors(n,e),No.subVectors(t,e);const r=Xn.dot(Xn),o=Xn.dot(fi),l=Xn.dot(No),c=fi.dot(fi),h=fi.dot(No),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(r*h-o*l)*d;return a.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,pi.x),l.addScaledVector(r,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return Vo.setScalar(0),Go.setScalar(0),ko.setScalar(0),Vo.fromBufferAttribute(t,e),Go.fromBufferAttribute(t,n),ko.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Vo,a.x),r.addScaledVector(Go,a.y),r.addScaledVector(ko,a.z),r}static isFrontFacing(t,e,n,i){return Xn.subVectors(n,e),fi.subVectors(t,e),Xn.cross(fi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Xn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return On.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return On.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return On.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return On.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return On.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;Cs.subVectors(i,n),Rs.subVectors(a,n),Bo.subVectors(t,n);const l=Cs.dot(Bo),c=Rs.dot(Bo);if(l<=0&&c<=0)return e.copy(n);zo.subVectors(t,i);const h=Cs.dot(zo),u=Rs.dot(zo);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Cs,r);Oo.subVectors(t,a);const f=Cs.dot(Oo),g=Rs.dot(Oo);if(g>=0&&f<=g)return e.copy(a);const y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Rs,o);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return zh.subVectors(a,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(zh,o);const m=1/(p+y+d);return r=y*m,o=d*m,e.copy(n).addScaledVector(Cs,r).addScaledVector(Rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class xs{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,qn):qn.fromBufferAttribute(a,r),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fa),dr.subVectors(this.max,fa),Ps.subVectors(t.a,fa),Is.subVectors(t.b,fa),Ls.subVectors(t.c,fa),Ui.subVectors(Is,Ps),Fi.subVectors(Ls,Is),Ki.subVectors(Ps,Ls);let e=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-Ki.z,Ki.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,Ki.z,0,-Ki.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-Ki.y,Ki.x,0];return!Ho(e,Ps,Is,Ls,dr)||(e=[1,0,0,0,1,0,0,0,1],!Ho(e,Ps,Is,Ls,dr))?!1:(fr.crossVectors(Ui,Fi),e=[fr.x,fr.y,fr.z],Ho(e,Ps,Is,Ls,dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const mi=[new D,new D,new D,new D,new D,new D,new D,new D],qn=new D,ur=new xs,Ps=new D,Is=new D,Ls=new D,Ui=new D,Fi=new D,Ki=new D,fa=new D,dr=new D,fr=new D,Ji=new D;function Ho(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Ji.fromArray(s,a);const o=i.x*Math.abs(Ji.x)+i.y*Math.abs(Ji.y)+i.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const en=new D,pr=new Ct;let mp=0;class dn extends gs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array),a=ze(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rc&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class rd extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class od extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ge extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const gp=new xs,pa=new D,Wo=new D;class na{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):gp.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pa.subVectors(t,this.center);const e=pa.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(pa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pa.copy(t.center).add(Wo)),this.expandByPoint(pa.copy(t.center).sub(Wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let xp=0;const Bn=new Te,Xo=new je,Ds=new D,Ln=new xs,ma=new xs,un=new D;class sn extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jf(t)?od:rd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new fe().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return Xo.lookAt(t),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ge(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];Ln.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new na);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];ma.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Ln.min,ma.min),Ln.expandByPoint(un),un.addVectors(Ln.max,ma.max),Ln.expandByPoint(un)):(Ln.expandByPoint(ma.min),Ln.expandByPoint(ma.max))}Ln.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)un.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(un));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),un.add(Ds)),i=Math.max(i,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new D,l[x]=new D;const c=new D,h=new D,u=new D,d=new Ct,f=new Ct,g=new Ct,y=new D,p=new D;function m(x,E,P){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,P),d.fromBufferAttribute(a,x),f.fromBufferAttribute(a,E),g.fromBufferAttribute(a,P),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[x].add(y),o[E].add(y),o[P].add(y),l[x].add(p),l[E].add(p),l[P].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let x=0,E=v.length;x<E;++x){const P=v[x],I=P.start,L=P.count;for(let B=I,G=I+L;B<G;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const T=new D,_=new D,C=new D,S=new D;function w(x){C.fromBufferAttribute(i,x),S.copy(C);const E=o[x];T.copy(E),T.sub(C.multiplyScalar(C.dot(E))).normalize(),_.crossVectors(S,E);const I=_.dot(l[x])<0?-1:1;r.setXYZW(x,T.x,T.y,T.z,I)}for(let x=0,E=v.length;x<E;++x){const P=v[x],I=P.start,L=P.count;for(let B=I,G=I+L;B<G;B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new D,a=new D,r=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,y),r.fromBufferAttribute(e,p),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new dn(d,h,u)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new sn,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Mn=new D;class to{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array),a=ze(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new to(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let _p=0;class Wi extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=us,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=yl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ml&&(n.blendSrc=this.blendSrc),this.blendDst!==yl&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class La extends Wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Us;const ga=new D,Fs=new D,Ns=new D,Bs=new Ct,xa=new Ct,ld=new Te,mr=new D,va=new D,gr=new D,Oh=new Ct,qo=new Ct,Vh=new Ct;class Hr extends je{constructor(t=new La){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new sn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vp(e,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new to(n,3,0,!1)),Us.setAttribute("uv",new to(n,2,3,!1))}this.geometry=Us,this.material=t,this.center=new Ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&Ae('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),ld.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-Ns.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const r=this.center;xr(mr.set(-.5,-.5,0),Ns,r,Fs,i,a),xr(va.set(.5,-.5,0),Ns,r,Fs,i,a),xr(gr.set(.5,.5,0),Ns,r,Fs,i,a),Oh.set(0,0),qo.set(1,0),Vh.set(1,1);let o=t.ray.intersectTriangle(mr,va,gr,!1,ga);if(o===null&&(xr(va.set(-.5,.5,0),Ns,r,Fs,i,a),qo.set(0,1),o=t.ray.intersectTriangle(mr,gr,va,!1,ga),o===null))return;const l=t.ray.origin.distanceTo(ga);l<t.near||l>t.far||e.push({distance:l,point:ga.clone(),uv:On.getInterpolation(ga,mr,va,gr,Oh,qo,Vh,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function xr(s,t,e,n,i,a){Bs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(xa.x=a*Bs.x-i*Bs.y,xa.y=i*Bs.x+a*Bs.y):xa.copy(Bs),s.copy(t),s.x+=xa.x,s.y+=xa.y,s.applyMatrix4(ld)}const gi=new D,Yo=new D,vr=new D,Ni=new D,$o=new D,_r=new D,Zo=new D;class cd{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Yo.copy(t).add(e).multiplyScalar(.5),vr.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(Yo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(vr),o=Ni.dot(this.direction),l=-Ni.dot(vr),c=Ni.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-o,d=r*o-l,g=a*h,u>=0)if(d>=-g)if(d<=g){const y=1/h;u*=y,d*=y,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Yo).addScaledVector(vr,d),f}intersectSphere(t,e){gi.subVectors(t.center,this.origin);const n=gi.dot(this.direction),i=gi.dot(gi)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,i,a){$o.subVectors(e,t),_r.subVectors(n,t),Zo.crossVectors($o,_r);let r=this.direction.dot(Zo),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ni.subVectors(this.origin,t);const l=o*this.direction.dot(_r.crossVectors(Ni,_r));if(l<0)return null;const c=o*this.direction.dot($o.cross(Ni));if(c<0||l+c>r)return null;const h=-o*Ni.dot(Zo);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yn extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Gh=new Te,ji=new cd,Mr=new na,kh=new D,yr=new D,Sr=new D,br=new D,Ko=new D,Tr=new D,Hh=new D,wr=new D;class at extends je{constructor(t=new sn,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){Tr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(Ko.fromBufferAttribute(u,t),r?Tr.addScaledVector(Ko,h):Tr.addScaledVector(Ko.sub(e),h))}e.add(Tr)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(a),ji.copy(t.ray).recast(t.near),!(Mr.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Mr,kh)===null||ji.origin.distanceToSquared(kh)>(t.far-t.near)**2))&&(Gh.copy(a).invert(),ji.copy(t.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,y=d.length;g<y;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,C=T;_<C;_+=3){const S=o.getX(_),w=o.getX(_+1),x=o.getX(_+2);i=Er(this,m,t,n,c,h,u,S,w,x),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){const v=o.getX(p),T=o.getX(p+1),_=o.getX(p+2);i=Er(this,r,t,n,c,h,u,v,T,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,y=d.length;g<y;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,C=T;_<C;_+=3){const S=_,w=_+1,x=_+2;i=Er(this,m,t,n,c,h,u,S,w,x),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){const v=p,T=p+1,_=p+2;i=Er(this,r,t,n,c,h,u,v,T,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Mp(s,t,e,n,i,a,r,o){let l;if(t.side===Tn?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===Ei,o),l===null)return null;wr.copy(o),wr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(wr);return c<e.near||c>e.far?null:{distance:c,point:wr.clone(),object:s}}function Er(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,yr),s.getVertexPosition(l,Sr),s.getVertexPosition(c,br);const h=Mp(s,t,e,n,yr,Sr,br,Hh);if(h){const u=new D;On.getBarycoord(Hh,yr,Sr,br,u),i&&(h.uv=On.getInterpolatedAttribute(i,o,l,c,u,new Ct)),a&&(h.uv1=On.getInterpolatedAttribute(a,o,l,c,u,new Ct)),r&&(h.normal=On.getInterpolatedAttribute(r,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};On.getNormal(yr,Sr,br,d.normal),h.face=d,h.barycoord=u}return h}class hd extends vn{constructor(t=null,e=1,n=1,i,a,r,o,l,c=pn,h=pn,u,d){super(null,r,o,l,c,h,i,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wh extends dn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zs=new Te,Xh=new Te,Ar=[],qh=new xs,yp=new Te,_a=new at,Ma=new na;class ud extends at{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wh(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,yp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),qh.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(qh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new na),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Ma.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),t.ray.intersectsSphere(Ma)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,zs),Xh.multiplyMatrices(n,zs),_a.matrixWorld=Xh,_a.raycast(t,Ar);for(let r=0,o=Ar.length;r<o;r++){const l=Ar[r];l.instanceId=a,l.object=this,e.push(l)}Ar.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hd(new Float32Array(i*this.count),i,this.count,Uc,Zn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Jo=new D,Sp=new D,bp=new fe;class is{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Jo.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Jo),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||bp.getNormalMatrix(t),i=this.coplanarPoint(Jo).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new na,Tp=new Ct(.5,.5),Cr=new D;class kc{constructor(t=new is,e=new is,n=new is,i=new is,a=new is,r=new is){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){const i=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],f=a[7],g=a[8],y=a[9],p=a[10],m=a[11],v=a[12],T=a[13],_=a[14],C=a[15];if(i[0].setComponents(c-r,f-h,m-g,C-v).normalize(),i[1].setComponents(c+r,f+h,m+g,C+v).normalize(),i[2].setComponents(c+o,f+u,m+y,C+T).normalize(),i[3].setComponents(c-o,f-u,m-y,C-T).normalize(),n)i[4].setComponents(l,d,p,_).normalize(),i[5].setComponents(c-l,f-d,m-p,C-_).normalize();else if(i[4].setComponents(c-l,f-d,m-p,C-_).normalize(),e===oi)i[5].setComponents(c+l,f+d,m+p,C+_).normalize();else if(e===$a)i[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);const e=Tp.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Cr.x=i.normal.x>0?t.max.x:t.min.x,Cr.y=i.normal.y>0?t.max.y:t.min.y,Cr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hc extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yh=new Te,lc=new cd,Rr=new na,Pr=new D;class Wc extends je{constructor(t=new sn,e=new Hc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(i),Rr.radius+=a,t.ray.intersectsSphere(Rr)===!1)return;Yh.copy(i).invert(),lc.copy(t.ray).applyMatrix4(Yh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,y=f;g<y;g++){const p=c.getX(g);Pr.fromBufferAttribute(u,p),$h(Pr,p,l,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,y=f;g<y;g++)Pr.fromBufferAttribute(u,g),$h(Pr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function $h(s,t,e,n,i,a,r){const o=lc.distanceSqToPoint(s);if(o<e){const l=new D;lc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class dd extends vn{constructor(t=[],e=fs,n,i,a,r,o,l,c,h){super(t,e,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xi extends vn{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Js extends vn{constructor(t,e,n=hi,i,a,r,o=pn,l=pn,c,h=Ai,u=1){if(h!==Ai&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class wp extends Js{constructor(t,e=hi,n=fs,i,a,r=pn,o=pn,l,c=Ai){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class fd extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Qt extends sn{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,a,4),g("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2));function g(y,p,m,v,T,_,C,S,w,x,E){const P=_/w,I=C/x,L=_/2,B=C/2,G=S/2,U=w+1,F=x+1;let z=0,q=0;const Q=new D;for(let et=0;et<F;et++){const it=et*I-B;for(let vt=0;vt<U;vt++){const dt=vt*P-L;Q[y]=dt*v,Q[p]=it*T,Q[m]=G,c.push(Q.x,Q.y,Q.z),Q[y]=0,Q[p]=0,Q[m]=S>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(vt/w),u.push(1-et/x),z+=1}}for(let et=0;et<x;et++)for(let it=0;it<w;it++){const vt=d+it+U*et,dt=d+it+U*(et+1),Lt=d+(it+1)+U*(et+1),zt=d+(it+1)+U*et;l.push(vt,dt,zt),l.push(dt,Lt,zt),q+=6}o.addGroup(f,q,E),f+=q,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class le extends sn{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],d=[],f=[];let g=0;const y=[],p=n/2;let m=0;v(),r===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(f,2));function v(){const _=new D,C=new D;let S=0;const w=(e-t)/n;for(let x=0;x<=a;x++){const E=[],P=x/a,I=P*(e-t)+t;for(let L=0;L<=i;L++){const B=L/i,G=B*l+o,U=Math.sin(G),F=Math.cos(G);C.x=I*U,C.y=-P*n+p,C.z=I*F,u.push(C.x,C.y,C.z),_.set(U,w,F).normalize(),d.push(_.x,_.y,_.z),f.push(B,1-P),E.push(g++)}y.push(E)}for(let x=0;x<i;x++)for(let E=0;E<a;E++){const P=y[E][x],I=y[E+1][x],L=y[E+1][x+1],B=y[E][x+1];(t>0||E!==0)&&(h.push(P,I,B),S+=3),(e>0||E!==a-1)&&(h.push(I,L,B),S+=3)}c.addGroup(m,S,0),m+=S}function T(_){const C=g,S=new Ct,w=new D;let x=0;const E=_===!0?t:e,P=_===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,p*P,0),d.push(0,P,0),f.push(.5,.5),g++;const I=g;for(let L=0;L<=i;L++){const G=L/i*l+o,U=Math.cos(G),F=Math.sin(G);w.x=E*F,w.y=p*P,w.z=E*U,u.push(w.x,w.y,w.z),d.push(0,P,0),S.x=U*.5+.5,S.y=F*.5*P+.5,f.push(S.x,S.y),g++}for(let L=0;L<i;L++){const B=C+L,G=I+L;_===!0?h.push(G,G+1,B):h.push(G+1,G,B),x+=3}c.addGroup(m,x,_===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new le(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xc extends sn{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];o(i),c(n),h(),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(a.slice(),3)),this.setAttribute("uv",new Ge(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const T=new D,_=new D,C=new D;for(let S=0;S<e.length;S+=3)f(e[S+0],T),f(e[S+1],_),f(e[S+2],C),l(T,_,C,v)}function l(v,T,_,C){const S=C+1,w=[];for(let x=0;x<=S;x++){w[x]=[];const E=v.clone().lerp(_,x/S),P=T.clone().lerp(_,x/S),I=S-x;for(let L=0;L<=I;L++)L===0&&x===S?w[x][L]=E:w[x][L]=E.clone().lerp(P,L/I)}for(let x=0;x<S;x++)for(let E=0;E<2*(S-x)-1;E++){const P=Math.floor(E/2);E%2===0?(d(w[x][P+1]),d(w[x+1][P]),d(w[x][P])):(d(w[x][P+1]),d(w[x+1][P+1]),d(w[x+1][P]))}}function c(v){const T=new D;for(let _=0;_<a.length;_+=3)T.x=a[_+0],T.y=a[_+1],T.z=a[_+2],T.normalize().multiplyScalar(v),a[_+0]=T.x,a[_+1]=T.y,a[_+2]=T.z}function h(){const v=new D;for(let T=0;T<a.length;T+=3){v.x=a[T+0],v.y=a[T+1],v.z=a[T+2];const _=p(v)/2/Math.PI+.5,C=m(v)/Math.PI+.5;r.push(_,1-C)}g(),u()}function u(){for(let v=0;v<r.length;v+=6){const T=r[v+0],_=r[v+2],C=r[v+4],S=Math.max(T,_,C),w=Math.min(T,_,C);S>.9&&w<.1&&(T<.2&&(r[v+0]+=1),_<.2&&(r[v+2]+=1),C<.2&&(r[v+4]+=1))}}function d(v){a.push(v.x,v.y,v.z)}function f(v,T){const _=v*3;T.x=t[_+0],T.y=t[_+1],T.z=t[_+2]}function g(){const v=new D,T=new D,_=new D,C=new D,S=new Ct,w=new Ct,x=new Ct;for(let E=0,P=0;E<a.length;E+=9,P+=6){v.set(a[E+0],a[E+1],a[E+2]),T.set(a[E+3],a[E+4],a[E+5]),_.set(a[E+6],a[E+7],a[E+8]),S.set(r[P+0],r[P+1]),w.set(r[P+2],r[P+3]),x.set(r[P+4],r[P+5]),C.copy(v).add(T).add(_).divideScalar(3);const I=p(C);y(S,P+0,v,I),y(w,P+2,T,I),y(x,P+4,_,I)}}function y(v,T,_,C){C<0&&v.x===1&&(r[T]=v.x-1),_.x===0&&_.z===0&&(r[T]=C/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xc(t.vertices,t.indices,t.radius,t.detail)}}class Za extends Xc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class Ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=e||(r.isVector2?new Ct:new D);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,i=[],a=[],r=[],o=new D,l=new Te;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new D)}a[0]=new D,r[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ye(i[f-1].dot(i[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(i[f],a[f])}if(e===!0){let f=Math.acos(ye(a[0].dot(a[t]),-1,1));f/=t,i[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let g=1;g<=t;g++)a[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],a[g])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class pd extends Ci{constructor(t=0,e=0,n=1,i=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){const n=e,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ep extends pd{constructor(t,e,n,i,a,r){super(t,e,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function qc(){let s=0,t=0,e=0,n=0;function i(a,r,o,l){s=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let d=(r-a)/c-(o-a)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,i(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return s+t*a+e*r+n*o}}}const Zh=new D,Kh=new D,jo=new qc,Qo=new qc,tl=new qc;class md extends Ci{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,a=i.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%a]:(Kh.subVectors(i[0],i[1]).add(i[0]),c=Kh);const u=i[o%a],d=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:(Zh.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=Zh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),jo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,p),Qo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,p),tl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(jo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),tl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(jo.calc(l),Qo.calc(l),tl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Jh(s,t,e,n,i){const a=(n-t)*.5,r=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+a+r)*l+(-3*e+3*n-2*a-r)*o+a*s+e}function Ap(s,t){const e=1-s;return e*e*t}function Cp(s,t){return 2*(1-s)*s*t}function Rp(s,t){return s*s*t}function Da(s,t,e,n){return Ap(s,t)+Cp(s,e)+Rp(s,n)}function Pp(s,t){const e=1-s;return e*e*e*t}function Ip(s,t){const e=1-s;return 3*e*e*s*t}function Lp(s,t){return 3*(1-s)*s*s*t}function Dp(s,t){return s*s*s*t}function Ua(s,t,e,n,i){return Pp(s,t)+Ip(s,e)+Lp(s,n)+Dp(s,i)}class Up extends Ci{constructor(t=new Ct,e=new Ct,n=new Ct,i=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ct){const n=e,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ua(t,i.x,a.x,r.x,o.x),Ua(t,i.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fp extends Ci{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ua(t,i.x,a.x,r.x,o.x),Ua(t,i.y,a.y,r.y,o.y),Ua(t,i.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Np extends Ci{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bp extends Ci{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zp extends Ci{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){const n=e,i=this.v0,a=this.v1,r=this.v2;return n.set(Da(t,i.x,a.x,r.x),Da(t,i.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gd extends Ci{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,a=this.v1,r=this.v2;return n.set(Da(t,i.x,a.x,r.x),Da(t,i.y,a.y,r.y),Da(t,i.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Op extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){const n=e,i=this.points,a=(i.length-1)*t,r=Math.floor(a),o=a-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Jh(o,l.x,c.x,h.x,u.x),Jh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Ct().fromArray(i))}return this}}var Vp=Object.freeze({__proto__:null,ArcCurve:Ep,CatmullRomCurve3:md,CubicBezierCurve:Up,CubicBezierCurve3:Fp,EllipseCurve:pd,LineCurve:Np,LineCurve3:Bp,QuadraticBezierCurve:zp,QuadraticBezierCurve3:gd,SplineCurve:Op});class An extends sn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){const v=m*d-r;for(let T=0;T<c;T++){const _=T*u-a;g.push(_,-v,0),y.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const T=v+c*m,_=v+c*(m+1),C=v+1+c*(m+1),S=v+1+c*m;f.push(T,_,S),f.push(_,C,S)}this.setIndex(f),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(y,3)),this.setAttribute("uv",new Ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yc extends sn{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){const v=[],T=m/n;let _=0;m===0&&r===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const S=C/e;u.x=-t*Math.cos(i+S*a)*Math.sin(r+T*o),u.y=t*Math.cos(r+T*o),u.z=t*Math.sin(i+S*a)*Math.sin(r+T*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(S+_,1-T),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const T=h[m][v+1],_=h[m][v],C=h[m+1][v],S=h[m+1][v+1];(m!==0||r>0)&&f.push(T,_,S),(m!==n-1||l<Math.PI)&&f.push(_,C,S)}this.setIndex(f),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(y,3)),this.setAttribute("uv",new Ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Oi extends sn{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],d=new D,f=new D,g=new D;for(let y=0;y<=n;y++){const p=r+y/n*o;for(let m=0;m<=i;m++){const v=m/i*a;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/i),u.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=i;p++){const m=(i+1)*y+p-1,v=(i+1)*(y-1)+p-1,T=(i+1)*(y-1)+p,_=(i+1)*y+p;l.push(m,v,_),l.push(v,T,_)}this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $c extends sn{constructor(t=new gd(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new D,l=new D,c=new Ct;let h=new D;const u=[],d=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(f,2));function y(){for(let T=0;T<e;T++)p(T);p(a===!1?e:0),v(),m()}function p(T){h=t.getPointAt(T/e,h);const _=r.normals[T],C=r.binormals[T];for(let S=0;S<=i;S++){const w=S/i*Math.PI*2,x=Math.sin(w),E=-Math.cos(w);l.x=E*_.x+x*C.x,l.y=E*_.y+x*C.y,l.z=E*_.z+x*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=e;T++)for(let _=1;_<=i;_++){const C=(i+1)*(T-1)+(_-1),S=(i+1)*T+(_-1),w=(i+1)*T+_,x=(i+1)*(T-1)+_;g.push(C,S,x),g.push(S,w,x)}}function v(){for(let T=0;T<=e;T++)for(let _=0;_<=i;_++)c.x=T/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new $c(new Vp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function js(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(jh(i))i.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(jh(i[0])){const a=[];for(let r=0,o=i.length;r<o;r++)a[r]=i[r].clone();t[e][n]=a}else t[e][n]=i.slice();else t[e][n]=i}}return t}function yn(s){const t={};for(let e=0;e<s.length;e++){const n=js(s[e]);for(const i in n)t[i]=n[i]}return t}function jh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Gp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function xd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}const Ka={clone:js,merge:yn};var kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class vd extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pe extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wp extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xp extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qp extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Zc extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Yp extends Zc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const el=new Te,Qh=new D,tu=new D;class _d{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kc,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qh),tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tu),e.updateMatrixWorld(),el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===$a||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(el)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ir=new D,Lr=new Si,ei=new D;class Md extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ir,Lr,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Lr,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Ir,Lr,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Lr,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new D,eu=new Ct,nu=new Ct;class Cn extends Md{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,eu,nu),e.subVectors(nu,eu)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class $p extends _d{constructor(){super(new Cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Qr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(n!==e.fov||i!==e.aspect||a!==e.far)&&(e.fov=n,e.aspect=i,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Zp extends Zc{constructor(t,e,n=0,i=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new $p}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Kp extends _d{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}}class Kc extends Zc{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Kp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Jc extends Md{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Os=-90,Vs=1;class Jp extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Cn(Os,Vs,t,e);i.layers=this.layers,this.add(i);const a=new Cn(Os,Vs,t,e);a.layers=this.layers,this.add(a);const r=new Cn(Os,Vs,t,e);r.layers=this.layers,this.add(r);const o=new Cn(Os,Vs,t,e);o.layers=this.layers,this.add(o);const l=new Cn(Os,Vs,t,e);l.layers=this.layers,this.add(l);const c=new Cn(Os,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$a)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jp extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Qp{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=t0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function t0(){this._document.hidden===!1&&this.reset()}const _h=class _h{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=i,this}};_h.prototype.isMatrix2=!0;let iu=_h;function su(s,t,e,n){const i=e0(n);switch(e){case Qu:return s*t;case Uc:return s*t/i.components*i.byteLength;case Fc:return s*t/i.components*i.byteLength;case ps:return s*t*2/i.components*i.byteLength;case Nc:return s*t*2/i.components*i.byteLength;case td:return s*t*3/i.components*i.byteLength;case Kn:return s*t*4/i.components*i.byteLength;case Bc:return s*t*4/i.components*i.byteLength;case Or:case Vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Gr:case kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Il:case Dl:return Math.max(s,16)*Math.max(t,8)/4;case Pl:case Ll:return Math.max(s,8)*Math.max(t,8)/2;case Ul:case Fl:case Bl:case zl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Nl:case qr:case Ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case $l:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case jl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case tc:case ec:case nc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ic:case sc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Yr:case ac:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e0(s){switch(s){case Dn:case Zu:return{byteLength:1,components:1};case qa:case Ku:case Un:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case hi:case Ic:case Zn:return{byteLength:4,components:1};case Ju:case ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bc}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yd(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function n0(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const y=u[f];s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,A0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,C0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,X0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z0=`#ifdef USE_ENVMAP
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,em=`uniform sampler2D dfgLUT;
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
}`,nm=`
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,hg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,_g=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,Tg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,Eg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:a0,alphamap_pars_fragment:r0,alphatest_fragment:o0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:d0,begin_vertex:f0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:x0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:_0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:y0,color_fragment:S0,color_pars_fragment:b0,color_pars_vertex:T0,color_vertex:w0,common:E0,cube_uv_reflection_fragment:A0,defaultnormal_vertex:C0,displacementmap_pars_vertex:R0,displacementmap_vertex:P0,emissivemap_fragment:I0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:U0,envmap_fragment:F0,envmap_common_pars_fragment:N0,envmap_pars_fragment:B0,envmap_pars_vertex:z0,envmap_physical_pars_fragment:Z0,envmap_vertex:O0,fog_vertex:V0,fog_pars_vertex:G0,fog_fragment:k0,fog_pars_fragment:H0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:X0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Y0,lights_pars_begin:$0,lights_toon_fragment:K0,lights_toon_pars_fragment:J0,lights_phong_fragment:j0,lights_phong_pars_fragment:Q0,lights_physical_fragment:tm,lights_physical_pars_fragment:em,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:sm,lightprobes_pars_fragment:am,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:hm,map_pars_fragment:um,map_particle_fragment:dm,map_particle_pars_fragment:fm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:xm,morphnormal_vertex:vm,morphtarget_pars_vertex:_m,morphtarget_vertex:Mm,normal_fragment_begin:ym,normal_fragment_maps:Sm,normal_pars_fragment:bm,normal_pars_vertex:Tm,normal_vertex:wm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Pm,opaque_fragment:Im,packing:Lm,premultiplied_alpha_fragment:Dm,project_vertex:Um,dithering_fragment:Fm,dithering_pars_fragment:Nm,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Vm,shadowmap_vertex:Gm,shadowmask_pars_fragment:km,skinbase_vertex:Hm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:Ym,specularmap_pars_fragment:$m,tonemapping_fragment:Zm,tonemapping_pars_fragment:Km,transmission_fragment:Jm,transmission_pars_fragment:jm,uv_pars_fragment:Qm,uv_pars_vertex:tg,uv_vertex:eg,worldpos_vertex:ng,background_vert:ig,background_frag:sg,backgroundCube_vert:ag,backgroundCube_frag:rg,cube_vert:og,cube_frag:lg,depth_vert:cg,depth_frag:hg,distance_vert:ug,distance_frag:dg,equirect_vert:fg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:xg,meshbasic_frag:vg,meshlambert_vert:_g,meshlambert_frag:Mg,meshmatcap_vert:yg,meshmatcap_frag:Sg,meshnormal_vert:bg,meshnormal_frag:Tg,meshphong_vert:wg,meshphong_frag:Eg,meshphysical_vert:Ag,meshphysical_frag:Cg,meshtoon_vert:Rg,meshtoon_frag:Pg,points_vert:Ig,points_frag:Lg,shadow_vert:Dg,shadow_frag:Ug,sprite_vert:Fg,sprite_frag:Ng},Dt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},si={basic:{uniforms:yn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:yn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:yn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:yn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:yn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new te(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:yn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:yn([Dt.points,Dt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:yn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:yn([Dt.common,Dt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:yn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:yn([Dt.sprite,Dt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:yn([Dt.common,Dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:yn([Dt.lights,Dt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};si.physical={uniforms:yn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Dr={r:0,b:0,g:0},Bg=new Te,Sd=new fe;Sd.set(-1,0,0,0,1,0,0,0,1);function zg(s,t,e,n,i,a){const r=new te(0);let o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){const _=v.backgroundBlurriness>0;T=t.get(T,_)}return T}function g(v){let T=!1;const _=f(v);_===null?p(r,o):_&&_.isColor&&(p(_,1),T=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(v,T){const _=f(T);_&&(_.isCubeTexture||_.mapping===po)?(c===void 0&&(c=new at(new Qt(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:js(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sd),c.material.toneMapped=Se.getTransfer(_.colorSpace)!==Fe,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new at(new An(2,2),new on({name:"BackgroundMaterial",uniforms:js(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Se.getTransfer(_.colorSpace)!==Fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,T){v.getRGB(Dr,xd(s)),e.buffers.color.setClear(Dr.r,Dr.g,Dr.b,T,a)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,T=1){r.set(v),o=T,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(r,o)},render:g,addToRenderList:y,dispose:m}}function Og(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let a=i,r=!1;function o(I,L,B,G,U){let F=!1;const z=u(I,G,B,L);a!==z&&(a=z,c(a.object)),F=f(I,G,B,U),F&&g(I,G,B,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,_(I,L,B,G),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,L,B,G){const U=G.wireframe===!0;let F=n[L.id];F===void 0&&(F={},n[L.id]=F);const z=I.isInstancedMesh===!0?I.id:0;let q=F[z];q===void 0&&(q={},F[z]=q);let Q=q[B.id];Q===void 0&&(Q={},q[B.id]=Q);let et=Q[U];return et===void 0&&(et=d(l()),Q[U]=et),et}function d(I){const L=[],B=[],G=[];for(let U=0;U<e;U++)L[U]=0,B[U]=0,G[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:G,object:I,attributes:{},index:null}}function f(I,L,B,G){const U=a.attributes,F=L.attributes;let z=0;const q=B.getAttributes();for(const Q in q)if(q[Q].location>=0){const it=U[Q];let vt=F[Q];if(vt===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(vt=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(vt=I.instanceColor)),it===void 0||it.attribute!==vt||vt&&it.data!==vt.data)return!0;z++}return a.attributesNum!==z||a.index!==G}function g(I,L,B,G){const U={},F=L.attributes;let z=0;const q=B.getAttributes();for(const Q in q)if(q[Q].location>=0){let it=F[Q];it===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(it=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(it=I.instanceColor));const vt={};vt.attribute=it,it&&it.data&&(vt.data=it.data),U[Q]=vt,z++}a.attributes=U,a.attributesNum=z,a.index=G}function y(){const I=a.newAttributes;for(let L=0,B=I.length;L<B;L++)I[L]=0}function p(I){m(I,0)}function m(I,L){const B=a.newAttributes,G=a.enabledAttributes,U=a.attributeDivisors;B[I]=1,G[I]===0&&(s.enableVertexAttribArray(I),G[I]=1),U[I]!==L&&(s.vertexAttribDivisor(I,L),U[I]=L)}function v(){const I=a.newAttributes,L=a.enabledAttributes;for(let B=0,G=L.length;B<G;B++)L[B]!==I[B]&&(s.disableVertexAttribArray(B),L[B]=0)}function T(I,L,B,G,U,F,z){z===!0?s.vertexAttribIPointer(I,L,B,U,F):s.vertexAttribPointer(I,L,B,G,U,F)}function _(I,L,B,G){y();const U=G.attributes,F=B.getAttributes(),z=L.defaultAttributeValues;for(const q in F){const Q=F[q];if(Q.location>=0){let et=U[q];if(et===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(et=I.instanceColor)),et!==void 0){const it=et.normalized,vt=et.itemSize,dt=t.get(et);if(dt===void 0)continue;const Lt=dt.buffer,zt=dt.type,$=dt.bytesPerElement,ft=zt===s.INT||zt===s.UNSIGNED_INT||et.gpuType===Ic;if(et.isInterleavedBufferAttribute){const ut=et.data,Gt=ut.stride,Ot=et.offset;if(ut.isInstancedInterleavedBuffer){for(let Wt=0;Wt<Q.locationSize;Wt++)m(Q.location+Wt,ut.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Wt=0;Wt<Q.locationSize;Wt++)p(Q.location+Wt);s.bindBuffer(s.ARRAY_BUFFER,Lt);for(let Wt=0;Wt<Q.locationSize;Wt++)T(Q.location+Wt,vt/Q.locationSize,zt,it,Gt*$,(Ot+vt/Q.locationSize*Wt)*$,ft)}else{if(et.isInstancedBufferAttribute){for(let ut=0;ut<Q.locationSize;ut++)m(Q.location+ut,et.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ut=0;ut<Q.locationSize;ut++)p(Q.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Lt);for(let ut=0;ut<Q.locationSize;ut++)T(Q.location+ut,vt/Q.locationSize,zt,it,vt*$,vt/Q.locationSize*ut*$,ft)}}else if(z!==void 0){const it=z[q];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(Q.location,it);break;case 3:s.vertexAttrib3fv(Q.location,it);break;case 4:s.vertexAttrib4fv(Q.location,it);break;default:s.vertexAttrib1fv(Q.location,it)}}}}v()}function C(){E();for(const I in n){const L=n[I];for(const B in L){const G=L[B];for(const U in G){const F=G[U];for(const z in F)h(F[z].object),delete F[z];delete G[U]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;const L=n[I.id];for(const B in L){const G=L[B];for(const U in G){const F=G[U];for(const z in F)h(F[z].object),delete F[z];delete G[U]}}delete n[I.id]}function w(I){for(const L in n){const B=n[L];for(const G in B){const U=B[G];if(U[I.id]===void 0)continue;const F=U[I.id];for(const z in F)h(F[z].object),delete F[z];delete U[I.id]}}}function x(I){for(const L in n){const B=n[L],G=I.isInstancedMesh===!0?I.id:0,U=B[G];if(U!==void 0){for(const F in U){const z=U[F];for(const q in z)h(z[q].object),delete z[q];delete U[F]}delete B[G],Object.keys(B).length===0&&delete n[L]}}}function E(){P(),r=!0,a!==i&&(a=i,c(a.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function Vg(s,t,e){let n;function i(l){n=l}function a(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Gg(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){return!(w!==Kn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const x=w===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Dn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Zn&&!x)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:_,maxSamples:C,samples:S}}function kg(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new is,o=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||a&&!p)a?h(null):c();else{const v=a?0:n,T=v*4;let _=m.clippingState||null;l.value=_,_=h(g,d,T,f);for(let C=0;C!==T;++C)_[C]=e[C];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const y=u!==null?u.length:0;let p=null;if(y!==0){if(p=l.value,g!==!0||p===null){const m=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,_=f;T!==y;++T,_+=4)r.copy(u[T]).applyMatrix4(v,o),r.normal.toArray(p,_),p[_+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}const Vi=4,au=[.125,.215,.35,.446,.526,.582],as=20,Hg=256,ya=new Jc,ru=new te;let nl=null,il=0,sl=0,al=!1;const Wg=new D;class cc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,a={}){const{size:r=256,position:o=Wg}=a;nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(nl,il,sl),this._renderer.xr.enabled=al,t.scissorTest=!1,Gs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Un,format:Kn,colorSpace:Zr,depthBuffer:!1},i=ou(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(t,e,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Xg(a)),this._blurMaterial=Yg(a,t,e),this._ggxMaterial=qg(a,t,e)}return i}_compileMaterial(t){const e=new at(new sn,t);this._renderer.compile(e,ya)}_sceneToCubeUV(t,e,n,i,a){const l=new Cn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ru),u.toneMapping=ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new at(new Qt,new Yn({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,p=y.material;let m=!1;const v=t.background;v?v.isColor&&(p.color.copy(v),t.background=null,m=!0):(p.color.copy(ru),m=!0);for(let T=0;T<6;T++){const _=T%3;_===0?(l.up.set(0,c[T],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[T],a.y,a.z)):_===1?(l.up.set(0,0,c[T]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[T],a.z)):(l.up.set(0,c[T],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[T]));const C=this._cubeSize;Gs(i,_*C,T>2?C:0,C,C),u.setRenderTarget(i),m&&u.render(y,l),u.render(t,l)}u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===fs||t.mapping===Ks;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lu());const a=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Gs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,ya)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=n}_applyGGXFilter(t,e,n){const i=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=0+c*1.25,f=u*d,{_lodMax:g}=this,y=this._sizeLods[n],p=3*y*(n>g-Vi?n-g+Vi:0),m=4*(this._cubeSize-y);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Gs(a,p,m,3*y,2*y),i.setRenderTarget(a),i.render(o,ya),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-n,Gs(t,p,m,3*y,2*y),i.setRenderTarget(t),i.render(o,ya)}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Ae("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[i];u.material=c;const d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*as-1),y=a/g,p=isFinite(a)?1+Math.floor(h*y):as;p>as&&ie(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${as}`);const m=[];let v=0;for(let w=0;w<as;++w){const x=w/y,E=Math.exp(-x*x/2);m.push(E),w===0?v+=E:w<p&&(v+=2*E)}for(let w=0;w<m.length;w++)m[w]=m[w]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;const _=this._sizeLods[i],C=3*_*(i>T-Vi?i-T+Vi:0),S=4*(this._cubeSize-_);Gs(e,C,S,3*_,2*_),l.setRenderTarget(e),l.render(u,ya)}}function Xg(s){const t=[],e=[],n=[];let i=s;const a=s-Vi+1+au.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);t.push(o);let l=1/o;r>s-Vi?l=au[r-s+Vi-1]:r===0&&(l=0),e.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,p=2,m=1,v=new Float32Array(y*g*f),T=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let S=0;S<f;S++){const w=S%3*2/3-1,x=S>2?0:-1,E=[w,x,0,w+2/3,x,0,w+2/3,x+1,0,w,x,0,w+2/3,x+1,0,w,x+1,0];v.set(E,y*g*S),T.set(d,p*g*S);const P=[S,S,S,S,S,S];_.set(P,m*g*S)}const C=new sn;C.setAttribute("position",new dn(v,y)),C.setAttribute("uv",new dn(T,p)),C.setAttribute("faceIndex",new dn(_,m)),n.push(new at(C,null)),i>Vi&&i--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function ou(s,t,e){const n=new Pn(s,t,e);return n.texture.mapping=po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function qg(s,t,e){return new on({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Hg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:mo(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Yg(s,t,e){const n=new Float32Array(as),i=new D(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:mo(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function lu(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mo(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function cu(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function mo(){return`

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
	`}class bd extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new dd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qt(5,5,5),a=new on({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:li});a.uniforms.tEquirect.value=e;const r=new at(i,a),o=e.minFilter;return e.minFilter===rs&&(e.minFilter=xn),new Jp(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}function $g(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===To||f===wo)if(t.has(d)){const g=t.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const y=new bd(g.height);return y.fromEquirectangularTexture(s,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const f=d.mapping,g=f===To||f===wo,y=f===fs||f===Ks;if(g||y){let p=e.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new cc(s)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const v=d.image;return g&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new cc(s)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===To?d.mapping=fs:f===wo&&(d.mapping=Ks),d}function l(d){let f=0;const g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Zg(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&oc("WebGLRenderer: "+n+" extension not supported."),i}}}function Kg(s,t,e,n){const i={},a=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=a.get(d);f&&(t.remove(f),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let y=0;if(g===void 0)return;if(f!==null){const v=f.array;y=f.version;for(let T=0,_=v.length;T<_;T+=3){const C=v[T+0],S=v[T+1],w=v[T+2];d.push(C,S,S,w,w,C)}}else{const v=g.array;y=g.version;for(let T=0,_=v.length/3-1;T<_;T+=3){const C=T+0,S=T+1,w=T+2;d.push(C,S,S,w,w,C)}}const p=new(g.count>=65535?od:rd)(d,1);p.version=y;const m=a.get(u);m&&t.remove(m),a.set(u,p)}function h(u){const d=a.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Jg(s,t,e){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){s.drawElements(n,d,a,u*r),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,a,u*r,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];e.update(y,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:Ae("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Qg(s,t,e){const n=new WeakMap,i=new $e;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let E=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let T=0;f===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let _=o.attributes.position.count*T,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const S=new Float32Array(_*C*4*u),w=new nd(S,_,C,u);w.type=Zn,w.needsUpdate=!0;const x=T*4;for(let P=0;P<u;P++){const I=p[P],L=m[P],B=v[P],G=_*C*4*P;for(let U=0;U<I.count;U++){const F=U*x;f===!0&&(i.fromBufferAttribute(I,U),S[G+F+0]=i.x,S[G+F+1]=i.y,S[G+F+2]=i.z,S[G+F+3]=0),g===!0&&(i.fromBufferAttribute(L,U),S[G+F+4]=i.x,S[G+F+5]=i.y,S[G+F+6]=i.z,S[G+F+7]=0),y===!0&&(i.fromBufferAttribute(B,U),S[G+F+8]=i.x,S[G+F+9]=i.y,S[G+F+10]=i.z,S[G+F+11]=B.itemSize===4?i.w:1)}}d={count:u,texture:w,size:new Ct(_,C)},n.set(o,d),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function tx(s,t,e,n,i){let a=new WeakMap;function r(c){const h=i.render.frame,u=c.geometry,d=t.get(c,u);if(a.get(d)!==h&&(t.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const ex={[wc]:"LINEAR_TONE_MAPPING",[Ec]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[fo]:"ACES_FILMIC_TONE_MAPPING",[Rc]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function nx(s,t,e,n,i){const a=new Pn(t,e,{type:s,depthBuffer:n,stencilBuffer:i,depthTexture:n?new Js(t,e):void 0}),r=new Pn(t,e,{type:Un,depthBuffer:!1,stencilBuffer:!1}),o=new sn;o.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ge([0,2,0,0,2,0],2));const l=new vd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new at(o,l),h=new Jc(-1,1,1,-1,0,1);let u=null,d=null,f=!1,g,y=null,p=[],m=!1;this.setSize=function(v,T){a.setSize(v,T),r.setSize(v,T);for(let _=0;_<p.length;_++){const C=p[_];C.setSize&&C.setSize(v,T)}},this.setEffects=function(v){p=v,m=p.length>0&&p[0].isRenderPass===!0;const T=a.width,_=a.height;for(let C=0;C<p.length;C++){const S=p[C];S.setSize&&S.setSize(T,_)}},this.begin=function(v,T){if(f||v.toneMapping===ci&&p.length===0)return!1;if(y=T,T!==null){const _=T.width,C=T.height;(a.width!==_||a.height!==C)&&this.setSize(_,C)}return m===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=ci,!0},this.hasRenderPass=function(){return m},this.end=function(v,T){v.toneMapping=g,f=!0;let _=a,C=r;for(let S=0;S<p.length;S++){const w=p[S];if(w.enabled!==!1&&(w.render(v,C,_,T),w.needsSwap!==!1)){const x=_;_=C,C=x}}if(u!==v.outputColorSpace||d!==v.toneMapping){u=v.outputColorSpace,d=v.toneMapping,l.defines={},Se.getTransfer(u)===Fe&&(l.defines.SRGB_TRANSFER="");const S=ex[d];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(y),v.render(c,h),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),r.dispose(),o.dispose(),l.dispose()}}const Td=new vn,hc=new Js(1,1),wd=new nd,Ed=new op,Ad=new dd,hu=[],uu=[],du=new Float32Array(16),fu=new Float32Array(9),pu=new Float32Array(4);function ia(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=hu[i];if(a===void 0&&(a=new Float32Array(i),hu[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function cn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function hn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function go(s,t){let e=uu[t];e===void 0&&(e=new Int32Array(t),uu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ix(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function sx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2fv(this.addr,t),hn(e,t)}}function ax(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;s.uniform3fv(this.addr,t),hn(e,t)}}function rx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4fv(this.addr,t),hn(e,t)}}function ox(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;pu.set(n),s.uniformMatrix2fv(this.addr,!1,pu),hn(e,n)}}function lx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;fu.set(n),s.uniformMatrix3fv(this.addr,!1,fu),hn(e,n)}}function cx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;du.set(n),s.uniformMatrix4fv(this.addr,!1,du),hn(e,n)}}function hx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ux(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2iv(this.addr,t),hn(e,t)}}function dx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3iv(this.addr,t),hn(e,t)}}function fx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4iv(this.addr,t),hn(e,t)}}function px(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function mx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2uiv(this.addr,t),hn(e,t)}}function gx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3uiv(this.addr,t),hn(e,t)}}function xx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4uiv(this.addr,t),hn(e,t)}}function vx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(hc.compareFunction=e.isReversedDepthBuffer()?Oc:zc,a=hc):a=Td,e.setTexture2D(t||a,i)}function _x(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ed,i)}function Mx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ad,i)}function yx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||wd,i)}function Sx(s){switch(s){case 5126:return ix;case 35664:return sx;case 35665:return ax;case 35666:return rx;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return yx}}function bx(s,t){s.uniform1fv(this.addr,t)}function Tx(s,t){const e=ia(t,this.size,2);s.uniform2fv(this.addr,e)}function wx(s,t){const e=ia(t,this.size,3);s.uniform3fv(this.addr,e)}function Ex(s,t){const e=ia(t,this.size,4);s.uniform4fv(this.addr,e)}function Ax(s,t){const e=ia(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Cx(s,t){const e=ia(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Rx(s,t){const e=ia(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Px(s,t){s.uniform1iv(this.addr,t)}function Ix(s,t){s.uniform2iv(this.addr,t)}function Lx(s,t){s.uniform3iv(this.addr,t)}function Dx(s,t){s.uniform4iv(this.addr,t)}function Ux(s,t){s.uniform1uiv(this.addr,t)}function Fx(s,t){s.uniform2uiv(this.addr,t)}function Nx(s,t){s.uniform3uiv(this.addr,t)}function Bx(s,t){s.uniform4uiv(this.addr,t)}function zx(s,t,e){const n=this.cache,i=t.length,a=go(e,i);cn(n,a)||(s.uniform1iv(this.addr,a),hn(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=hc:r=Td;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||r,a[o])}function Ox(s,t,e){const n=this.cache,i=t.length,a=go(e,i);cn(n,a)||(s.uniform1iv(this.addr,a),hn(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Ed,a[r])}function Vx(s,t,e){const n=this.cache,i=t.length,a=go(e,i);cn(n,a)||(s.uniform1iv(this.addr,a),hn(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Ad,a[r])}function Gx(s,t,e){const n=this.cache,i=t.length,a=go(e,i);cn(n,a)||(s.uniform1iv(this.addr,a),hn(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||wd,a[r])}function kx(s){switch(s){case 5126:return bx;case 35664:return Tx;case 35665:return wx;case 35666:return Ex;case 35674:return Ax;case 35675:return Cx;case 35676:return Rx;case 5124:case 35670:return Px;case 35667:case 35671:return Ix;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Ux;case 36294:return Fx;case 36295:return Nx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}class Hx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sx(e.type)}}class Wx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kx(e.type)}}class Xx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const rl=/(\w+)(\])?(\[|\.)?/g;function mu(s,t){s.seq.push(t),s.map[t.id]=t}function qx(s,t,e){const n=s.name,i=n.length;for(rl.lastIndex=0;;){const a=rl.exec(n),r=rl.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){mu(e,c===void 0?new Hx(o,s,t):new Wx(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Xx(o),mu(e,u)),e=u}}}class Wr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);qx(o,l,this)}const i=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function gu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Yx=37297;let $x=0;function Zx(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const xu=new fe;function Kx(s){Se._getMatrix(xu,Se.workingColorSpace,s);const t=`mat3( ${xu.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(s)){case Kr:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function vu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Zx(s.getShaderSource(t),o)}else return a}function Jx(s,t){const e=Kx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const jx={[wc]:"Linear",[Ec]:"Reinhard",[Ac]:"Cineon",[fo]:"ACESFilmic",[Rc]:"AgX",[Pc]:"Neutral",[Cc]:"Custom"};function Qx(s,t){const e=jx[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ur=new D;function tv(){Se.getLuminanceCoefficients(Ur);const s=Ur.x.toFixed(4),t=Ur.y.toFixed(4),e=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function nv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function iv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Ea(s){return s!==""}function _u(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(s){return s.replace(sv,rv)}const av=new Map;function rv(s,t){let e=ve[t];if(e===void 0){const n=av.get(t);if(n!==void 0)e=ve[n],ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}const ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(s){return s.replace(ov,lv)}function lv(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Su(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const cv={[Ia]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};function hv(s){return cv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const uv={[fs]:"ENVMAP_TYPE_CUBE",[Ks]:"ENVMAP_TYPE_CUBE",[po]:"ENVMAP_TYPE_CUBE_UV"};function dv(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":uv[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const fv={[Ks]:"ENVMAP_MODE_REFRACTION"};function pv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":fv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const mv={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Gf]:"ENVMAP_BLENDING_ADD"};function gv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":mv[s.combine]||"ENVMAP_BLENDING_NONE"}function xv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vv(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=hv(e),c=dv(e),h=pv(e),u=gv(e),d=xv(e),f=ev(e),g=nv(a),y=i.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ea).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ea).join(`
`),m.length>0&&(m+=`
`)):(p=[Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),m=[Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?ve.tonemapping_pars_fragment:"",e.toneMapping!==ci?Qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,Jx("linearToOutputTexel",e.outputColorSpace),tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),r=uc(r),r=_u(r,e),r=Mu(r,e),o=uc(o),o=_u(o,e),o=Mu(o,e),r=yu(r),o=yu(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const T=v+p+r,_=v+m+o,C=gu(i,i.VERTEX_SHADER,T),S=gu(i,i.FRAGMENT_SHADER,_);i.attachShader(y,C),i.attachShader(y,S),e.index0AttributeName!==void 0?i.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function w(I){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(y)||"",B=i.getShaderInfoLog(C)||"",G=i.getShaderInfoLog(S)||"",U=L.trim(),F=B.trim(),z=G.trim();let q=!0,Q=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,C,S);else{const et=vu(i,C,"vertex"),it=vu(i,S,"fragment");Ae("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+et+`
`+it)}else U!==""?ie("WebGLProgram: Program Info Log:",U):(F===""||z==="")&&(Q=!1);Q&&(I.diagnostics={runnable:q,programLog:U,vertexShader:{log:F,prefix:p},fragmentShader:{log:z,prefix:m}})}i.deleteShader(C),i.deleteShader(S),x=new Wr(i,y),E=iv(i,y)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(y,Yx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$x++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=S,this}let _v=0;class Mv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yv(t),e.set(t,n)),n}}class yv{constructor(t){this.id=_v++,this.code=t,this.usedTimes=0}}function Sv(s){return s===ps||s===qr||s===Yr}function bv(s,t,e,n,i,a){const r=new id,o=new Mv,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer;let d=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function y(x,E,P,I,L,B){const G=I.fog,U=L.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||F,z),Q=q&&q.mapping===po?q.image.height:null,et=f[x.type];x.precision!==null&&(d=n.getMaxPrecision(x.precision),d!==x.precision&&ie("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const it=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,vt=it!==void 0?it.length:0;let dt=0;U.morphAttributes.position!==void 0&&(dt=1),U.morphAttributes.normal!==void 0&&(dt=2),U.morphAttributes.color!==void 0&&(dt=3);let Lt,zt,$,ft;if(et){const he=si[et];Lt=he.vertexShader,zt=he.fragmentShader}else Lt=x.vertexShader,zt=x.fragmentShader,o.update(x),$=o.getVertexShaderID(x),ft=o.getFragmentShaderID(x);const ut=s.getRenderTarget(),Gt=s.state.buffers.depth.getReversed(),Ot=L.isInstancedMesh===!0,Wt=L.isBatchedMesh===!0,Me=!!x.map,jt=!!x.matcap,me=!!q,Jt=!!x.aoMap,ee=!!x.lightMap,De=!!x.bumpMap,Ue=!!x.normalMap,Ce=!!x.displacementMap,O=!!x.emissiveMap,qe=!!x.metalnessMap,re=!!x.roughnessMap,we=x.anisotropy>0,Rt=x.clearcoat>0,Xe=x.dispersion>0,R=x.iridescence>0,b=x.sheen>0,k=x.transmission>0,rt=we&&!!x.anisotropyMap,gt=Rt&&!!x.clearcoatMap,St=Rt&&!!x.clearcoatNormalMap,wt=Rt&&!!x.clearcoatRoughnessMap,nt=R&&!!x.iridescenceMap,ct=R&&!!x.iridescenceThicknessMap,At=b&&!!x.sheenColorMap,Nt=b&&!!x.sheenRoughnessMap,Tt=!!x.specularMap,yt=!!x.specularColorMap,se=!!x.specularIntensityMap,ce=k&&!!x.transmissionMap,kt=k&&!!x.thicknessMap,N=!!x.gradientMap,bt=!!x.alphaMap,st=x.alphaTest>0,Ft=!!x.alphaHash,xt=!!x.extensions;let pt=ci;x.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(pt=s.toneMapping);const $t={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:Lt,fragmentShader:zt,defines:x.defines,customVertexShaderID:$,customFragmentShaderID:ft,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Wt,batchingColor:Wt&&L._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&L.instanceColor!==null,instancingMorph:Ot&&L.morphTexture!==null,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Me,matcap:jt,envMap:me,envMapMode:me&&q.mapping,envMapCubeUVHeight:Q,aoMap:Jt,lightMap:ee,bumpMap:De,normalMap:Ue,displacementMap:Ce,emissiveMap:O,normalMapObjectSpace:Ue&&x.normalMapType===Wf,normalMapTangentSpace:Ue&&x.normalMapType===$r,packedNormalMap:Ue&&x.normalMapType===$r&&Sv(x.normalMap.format),metalnessMap:qe,roughnessMap:re,anisotropy:we,anisotropyMap:rt,clearcoat:Rt,clearcoatMap:gt,clearcoatNormalMap:St,clearcoatRoughnessMap:wt,dispersion:Xe,iridescence:R,iridescenceMap:nt,iridescenceThicknessMap:ct,sheen:b,sheenColorMap:At,sheenRoughnessMap:Nt,specularMap:Tt,specularColorMap:yt,specularIntensityMap:se,transmission:k,transmissionMap:ce,thicknessMap:kt,gradientMap:N,opaque:x.transparent===!1&&x.blending===us&&x.alphaToCoverage===!1,alphaMap:bt,alphaTest:st,alphaHash:Ft,combine:x.combine,mapUv:Me&&g(x.map.channel),aoMapUv:Jt&&g(x.aoMap.channel),lightMapUv:ee&&g(x.lightMap.channel),bumpMapUv:De&&g(x.bumpMap.channel),normalMapUv:Ue&&g(x.normalMap.channel),displacementMapUv:Ce&&g(x.displacementMap.channel),emissiveMapUv:O&&g(x.emissiveMap.channel),metalnessMapUv:qe&&g(x.metalnessMap.channel),roughnessMapUv:re&&g(x.roughnessMap.channel),anisotropyMapUv:rt&&g(x.anisotropyMap.channel),clearcoatMapUv:gt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:St&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:At&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&g(x.sheenRoughnessMap.channel),specularMapUv:Tt&&g(x.specularMap.channel),specularColorMapUv:yt&&g(x.specularColorMap.channel),specularIntensityMapUv:se&&g(x.specularIntensityMap.channel),transmissionMapUv:ce&&g(x.transmissionMap.channel),thicknessMapUv:kt&&g(x.thicknessMap.channel),alphaMapUv:bt&&g(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ue||we),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Me||bt),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Ue===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Gt,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:dt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:pt,decodeVideoTexture:Me&&x.map.isVideoTexture===!0&&Se.getTransfer(x.map.colorSpace)===Fe,decodeVideoTextureEmissive:O&&x.emissiveMap.isVideoTexture===!0&&Se.getTransfer(x.emissiveMap.colorSpace)===Fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ai,flipSided:x.side===Tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&x.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function p(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)E.push(P),E.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(E,x),v(E,x),E.push(s.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function v(x,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),x.push(r.mask)}function T(x){const E=f[x.type];let P;if(E){const I=si[E];P=Ka.clone(I.uniforms)}else P=x.uniforms;return P}function _(x,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new vv(s,E,x,i),c.push(P),h.set(E,P)),P}function C(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function w(){o.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:T,acquireProgram:_,releaseProgram:C,releaseShaderCache:S,programs:c,dispose:w}}function Tv(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function wv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function bu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Tu(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,y,p,m){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:r(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:m},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=r(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function l(d,f,g,y,p,m){const v=o(d,f,g,y,p,m);g.transmission>0?n.push(v):g.transparent===!0?i.push(v):e.push(v)}function c(d,f,g,y,p,m){const v=o(d,f,g,y,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||wv),n.length>1&&n.sort(f||bu),i.length>1&&i.sort(f||bu)}function u(){for(let d=t,f=s.length;d<f;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:l,unshift:c,finish:u,sort:h}}function Ev(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new Tu,s.set(n,[r])):i>=a.length?(r=new Tu,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Av(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new te};break;case"SpotLight":e={position:new D,direction:new D,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Cv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Rv=0;function Pv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Iv(s){const t=new Av,e=Cv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,a=new Te,r=new Te;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,v=0,T=0,_=0,C=0,S=0,w=0;c.sort(Pv);for(let E=0,P=c.length;E<P;E++){const I=c[E],L=I.color,B=I.intensity,G=I.distance;let U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ps?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=L.r*B,u+=L.g*B,d+=L.b*B;else if(I.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(I.sh.coefficients[F],B);w++}else if(I.isDirectionalLight){const F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const z=I.shadow,q=e.get(I);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=F,f++}else if(I.isSpotLight){const F=t.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(L).multiplyScalar(B),F.distance=G,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,n.spot[y]=F;const z=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,z.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[y]=z.matrix,I.castShadow){const q=e.get(I);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=U,_++}y++}else if(I.isRectAreaLight){const F=t.get(I);F.color.copy(L).multiplyScalar(B),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=F,p++}else if(I.isPointLight){const F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){const z=I.shadow,q=e.get(I);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,q.shadowCameraNear=z.camera.near,q.shadowCameraFar=z.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=F,g++}else if(I.isHemisphereLight){const F=t.get(I);F.skyColor.copy(I.color).multiplyScalar(B),F.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[m]=F,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const x=n.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==y||x.rectAreaLength!==p||x.hemiLength!==m||x.numDirectionalShadows!==v||x.numPointShadows!==T||x.numSpotShadows!==_||x.numSpotMaps!==C||x.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=_+C-S,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,x.directionalLength=f,x.pointLength=g,x.spotLength=y,x.rectAreaLength=p,x.hemiLength=m,x.numDirectionalShadows=v,x.numPointShadows=T,x.numSpotShadows=_,x.numSpotMaps=C,x.numLightProbes=w,n.version=Rv++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0;const p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const T=c[m];if(T.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(T.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(T.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(p),r.identity(),a.copy(T.matrixWorld),a.premultiply(p),r.extractRotation(a),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(T.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(p),d++}else if(T.isHemisphereLight){const _=n.hemi[y];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(p),y++}}}return{setup:o,setupView:l,state:n}}function wu(s){const t=new Iv(s),e=[],n=[],i=[];function a(d){u.camera=d,e.length=0,n.length=0,i.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function l(d){i.push(d)}function c(){t.setup(e)}function h(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function Lv(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new wu(s),t.set(i,[o])):a>=r.length?(o=new wu(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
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
}`,Fv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Nv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Eu=new Te,Sa=new D,ol=new D;function Bv(s,t,e){let n=new kc;const i=new Ct,a=new Ct,r=new $e,o=new Xp,l=new qp,c={},h=e.maxTextureSize,u={[Ei]:Tn,[Tn]:Ei,[ai]:ai},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Dv,fragmentShader:Uv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new sn;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new at(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let m=this.type;this.render=function(S,w,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===yf&&(ie("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ia);const E=s.getRenderTarget(),P=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),L=s.state;L.setBlending(li),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const B=m!==this.type;B&&w.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(U=>U.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,U=S.length;G<U;G++){const F=S[G],z=F.shadow;if(z===void 0){ie("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const q=z.getFrameExtents();i.multiply(q),a.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/q.x),i.x=a.x*q.x,z.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/q.y),i.y=a.y*q.y,z.mapSize.y=a.y));const Q=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Q,z.map===null||B===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===wa){if(F.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Pn(i.x,i.y,{format:ps,type:Un,minFilter:xn,magFilter:xn,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new Js(i.x,i.y,Zn),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=Ai,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=pn,z.map.depthTexture.magFilter=pn}else F.isPointLight?(z.map=new bd(i.x),z.map.depthTexture=new wp(i.x,hi)):(z.map=new Pn(i.x,i.y),z.map.depthTexture=new Js(i.x,i.y,hi)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=Ai,this.type===Ia?(z.map.depthTexture.compareFunction=Q?Oc:zc,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=pn,z.map.depthTexture.magFilter=pn);z.camera.updateProjectionMatrix()}const et=z.map.isWebGLCubeRenderTarget?6:1;for(let it=0;it<et;it++){if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,it),s.clear();else{it===0&&(s.setRenderTarget(z.map),s.clear());const vt=z.getViewport(it);r.set(a.x*vt.x,a.y*vt.y,a.x*vt.z,a.y*vt.w),L.viewport(r)}if(F.isPointLight){const vt=z.camera,dt=z.matrix,Lt=F.distance||vt.far;Lt!==vt.far&&(vt.far=Lt,vt.updateProjectionMatrix()),Sa.setFromMatrixPosition(F.matrixWorld),vt.position.copy(Sa),ol.copy(vt.position),ol.add(Fv[it]),vt.up.copy(Nv[it]),vt.lookAt(ol),vt.updateMatrixWorld(),dt.makeTranslation(-Sa.x,-Sa.y,-Sa.z),Eu.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Eu,vt.coordinateSystem,vt.reversedDepth)}else z.updateMatrices(F);n=z.getFrustum(),_(w,x,z.camera,F,this.type)}z.isPointLightShadow!==!0&&this.type===wa&&v(z,x),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(E,P,I)};function v(S,w){const x=t.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Pn(i.x,i.y,{format:ps,type:Un})),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(w,null,x,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(w,null,x,f,y,null)}function T(S,w,x,E){let P=null;const I=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)P=I;else if(P=x.isPointLight===!0?l:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const L=P.uuid,B=w.uuid;let G=c[L];G===void 0&&(G={},c[L]=G);let U=G[B];U===void 0&&(U=P.clone(),G[B]=U,w.addEventListener("dispose",C)),P=U}if(P.visible=w.visible,P.wireframe=w.wireframe,E===wa?P.side=w.shadowSide!==null?w.shadowSide:w.side:P.side=w.shadowSide!==null?w.shadowSide:u[w.side],P.alphaMap=w.alphaMap,P.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,P.map=w.map,P.clipShadows=w.clipShadows,P.clippingPlanes=w.clippingPlanes,P.clipIntersection=w.clipIntersection,P.displacementMap=w.displacementMap,P.displacementScale=w.displacementScale,P.displacementBias=w.displacementBias,P.wireframeLinewidth=w.wireframeLinewidth,P.linewidth=w.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const L=s.properties.get(P);L.light=x}return P}function _(S,w,x,E,P){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===wa)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);const B=t.update(S),G=S.material;if(Array.isArray(G)){const U=B.groups;for(let F=0,z=U.length;F<z;F++){const q=U[F],Q=G[q.materialIndex];if(Q&&Q.visible){const et=T(S,Q,E,P);S.onBeforeShadow(s,S,w,x,B,et,q),s.renderBufferDirect(x,null,B,et,S,q),S.onAfterShadow(s,S,w,x,B,et,q)}}}else if(G.visible){const U=T(S,G,E,P);S.onBeforeShadow(s,S,w,x,B,U,null),s.renderBufferDirect(x,null,B,U,S,null),S.onAfterShadow(s,S,w,x,B,U,null)}}const L=S.children;for(let B=0,G=L.length;B<G;B++)_(L[B],w,x,E,P)}function C(S){S.target.removeEventListener("dispose",C);for(const x in c){const E=c[x],P=S.target.uuid;P in E&&(E[P].dispose(),delete E[P])}}}function zv(s,t){function e(){let N=!1;const bt=new $e;let st=null;const Ft=new $e(0,0,0,0);return{setMask:function(xt){st!==xt&&!N&&(s.colorMask(xt,xt,xt,xt),st=xt)},setLocked:function(xt){N=xt},setClear:function(xt,pt,$t,he,Ye){Ye===!0&&(xt*=he,pt*=he,$t*=he),bt.set(xt,pt,$t,he),Ft.equals(bt)===!1&&(s.clearColor(xt,pt,$t,he),Ft.copy(bt))},reset:function(){N=!1,st=null,Ft.set(-1,0,0,0)}}}function n(){let N=!1,bt=!1,st=null,Ft=null,xt=null;return{setReversed:function(pt){if(bt!==pt){const $t=t.get("EXT_clip_control");pt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),bt=pt;const he=xt;xt=null,this.setClear(he)}},getReversed:function(){return bt},setTest:function(pt){pt?ut(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(pt){st!==pt&&!N&&(s.depthMask(pt),st=pt)},setFunc:function(pt){if(bt&&(pt=tp[pt]),Ft!==pt){switch(pt){case Sl:s.depthFunc(s.NEVER);break;case bl:s.depthFunc(s.ALWAYS);break;case Tl:s.depthFunc(s.LESS);break;case Zs:s.depthFunc(s.LEQUAL);break;case wl:s.depthFunc(s.EQUAL);break;case El:s.depthFunc(s.GEQUAL);break;case Al:s.depthFunc(s.GREATER);break;case Cl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ft=pt}},setLocked:function(pt){N=pt},setClear:function(pt){xt!==pt&&(xt=pt,bt&&(pt=1-pt),s.clearDepth(pt))},reset:function(){N=!1,st=null,Ft=null,xt=null,bt=!1}}}function i(){let N=!1,bt=null,st=null,Ft=null,xt=null,pt=null,$t=null,he=null,Ye=null;return{setTest:function(Ee){N||(Ee?ut(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Ee){bt!==Ee&&!N&&(s.stencilMask(Ee),bt=Ee)},setFunc:function(Ee,tn,Ze){(st!==Ee||Ft!==tn||xt!==Ze)&&(s.stencilFunc(Ee,tn,Ze),st=Ee,Ft=tn,xt=Ze)},setOp:function(Ee,tn,Ze){(pt!==Ee||$t!==tn||he!==Ze)&&(s.stencilOp(Ee,tn,Ze),pt=Ee,$t=tn,he=Ze)},setLocked:function(Ee){N=Ee},setClear:function(Ee){Ye!==Ee&&(s.clearStencil(Ee),Ye=Ee)},reset:function(){N=!1,bt=null,st=null,Ft=null,xt=null,pt=null,$t=null,he=null,Ye=null}}}const a=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d={},f=new WeakMap,g=[],y=null,p=!1,m=null,v=null,T=null,_=null,C=null,S=null,w=null,x=new te(0,0,0),E=0,P=!1,I=null,L=null,B=null,G=null,U=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,q=0;const Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(Q)[1]),z=q>=1):Q.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),z=q>=2);let et=null,it={};const vt=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),Lt=new $e().fromArray(vt),zt=new $e().fromArray(dt);function $(N,bt,st,Ft){const xt=new Uint8Array(4),pt=s.createTexture();s.bindTexture(N,pt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<st;$t++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(bt,0,s.RGBA,1,1,Ft,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(bt+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return pt}const ft={};ft[s.TEXTURE_2D]=$(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=$(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[s.TEXTURE_2D_ARRAY]=$(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=$(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ut(s.DEPTH_TEST),r.setFunc(Zs),De(!1),Ue(Sh),ut(s.CULL_FACE),Jt(li);function ut(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Gt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Ot(N,bt){return d[N]!==bt?(s.bindFramebuffer(N,bt),d[N]=bt,N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=bt),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=bt),!0):!1}function Wt(N,bt){let st=g,Ft=!1;if(N){st=f.get(bt),st===void 0&&(st=[],f.set(bt,st));const xt=N.textures;if(st.length!==xt.length||st[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,$t=xt.length;pt<$t;pt++)st[pt]=s.COLOR_ATTACHMENT0+pt;st.length=xt.length,Ft=!0}}else st[0]!==s.BACK&&(st[0]=s.BACK,Ft=!0);Ft&&s.drawBuffers(st)}function Me(N){return y!==N?(s.useProgram(N),y=N,!0):!1}const jt={[ss]:s.FUNC_ADD,[bf]:s.FUNC_SUBTRACT,[Tf]:s.FUNC_REVERSE_SUBTRACT};jt[wf]=s.MIN,jt[Ef]=s.MAX;const me={[Af]:s.ZERO,[Cf]:s.ONE,[Rf]:s.SRC_COLOR,[Ml]:s.SRC_ALPHA,[Ff]:s.SRC_ALPHA_SATURATE,[Df]:s.DST_COLOR,[If]:s.DST_ALPHA,[Pf]:s.ONE_MINUS_SRC_COLOR,[yl]:s.ONE_MINUS_SRC_ALPHA,[Uf]:s.ONE_MINUS_DST_COLOR,[Lf]:s.ONE_MINUS_DST_ALPHA,[Nf]:s.CONSTANT_COLOR,[Bf]:s.ONE_MINUS_CONSTANT_COLOR,[zf]:s.CONSTANT_ALPHA,[Of]:s.ONE_MINUS_CONSTANT_ALPHA};function Jt(N,bt,st,Ft,xt,pt,$t,he,Ye,Ee){if(N===li){p===!0&&(Gt(s.BLEND),p=!1);return}if(p===!1&&(ut(s.BLEND),p=!0),N!==Sf){if(N!==m||Ee!==P){if((v!==ss||C!==ss)&&(s.blendEquation(s.FUNC_ADD),v=ss,C=ss),Ee)switch(N){case us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yi:s.blendFunc(s.ONE,s.ONE);break;case bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Th:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ae("WebGLState: Invalid blending: ",N);break}else switch(N){case us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case bh:Ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:Ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ae("WebGLState: Invalid blending: ",N);break}T=null,_=null,S=null,w=null,x.set(0,0,0),E=0,m=N,P=Ee}return}xt=xt||bt,pt=pt||st,$t=$t||Ft,(bt!==v||xt!==C)&&(s.blendEquationSeparate(jt[bt],jt[xt]),v=bt,C=xt),(st!==T||Ft!==_||pt!==S||$t!==w)&&(s.blendFuncSeparate(me[st],me[Ft],me[pt],me[$t]),T=st,_=Ft,S=pt,w=$t),(he.equals(x)===!1||Ye!==E)&&(s.blendColor(he.r,he.g,he.b,Ye),x.copy(he),E=Ye),m=N,P=!1}function ee(N,bt){N.side===ai?Gt(s.CULL_FACE):ut(s.CULL_FACE);let st=N.side===Tn;bt&&(st=!st),De(st),N.blending===us&&N.transparent===!1?Jt(li):Jt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);const Ft=N.stencilWrite;o.setTest(Ft),Ft&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),O(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function De(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function Ue(N){N!==_f?(ut(s.CULL_FACE),N!==L&&(N===Sh?s.cullFace(s.BACK):N===Mf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),L=N}function Ce(N){N!==B&&(z&&s.lineWidth(N),B=N)}function O(N,bt,st){N?(ut(s.POLYGON_OFFSET_FILL),(G!==bt||U!==st)&&(G=bt,U=st,r.getReversed()&&(bt=-bt),s.polygonOffset(bt,st))):Gt(s.POLYGON_OFFSET_FILL)}function qe(N){N?ut(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function re(N){N===void 0&&(N=s.TEXTURE0+F-1),et!==N&&(s.activeTexture(N),et=N)}function we(N,bt,st){st===void 0&&(et===null?st=s.TEXTURE0+F-1:st=et);let Ft=it[st];Ft===void 0&&(Ft={type:void 0,texture:void 0},it[st]=Ft),(Ft.type!==N||Ft.texture!==bt)&&(et!==st&&(s.activeTexture(st),et=st),s.bindTexture(N,bt||ft[N]),Ft.type=N,Ft.texture=bt)}function Rt(){const N=it[et];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Xe(){try{s.compressedTexImage2D(...arguments)}catch(N){Ae("WebGLState:",N)}}function R(){try{s.compressedTexImage3D(...arguments)}catch(N){Ae("WebGLState:",N)}}function b(){try{s.texSubImage2D(...arguments)}catch(N){Ae("WebGLState:",N)}}function k(){try{s.texSubImage3D(...arguments)}catch(N){Ae("WebGLState:",N)}}function rt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Ae("WebGLState:",N)}}function gt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Ae("WebGLState:",N)}}function St(){try{s.texStorage2D(...arguments)}catch(N){Ae("WebGLState:",N)}}function wt(){try{s.texStorage3D(...arguments)}catch(N){Ae("WebGLState:",N)}}function nt(){try{s.texImage2D(...arguments)}catch(N){Ae("WebGLState:",N)}}function ct(){try{s.texImage3D(...arguments)}catch(N){Ae("WebGLState:",N)}}function At(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function Nt(N,bt){u[N]!==bt&&(s.pixelStorei(N,bt),u[N]=bt)}function Tt(N){Lt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Lt.copy(N))}function yt(N){zt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),zt.copy(N))}function se(N,bt){let st=c.get(bt);st===void 0&&(st=new WeakMap,c.set(bt,st));let Ft=st.get(N);Ft===void 0&&(Ft=s.getUniformBlockIndex(bt,N.name),st.set(N,Ft))}function ce(N,bt){const Ft=c.get(bt).get(N);l.get(bt)!==Ft&&(s.uniformBlockBinding(bt,Ft,N.__bindingPointIndex),l.set(bt,Ft))}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,it={},d={},f=new WeakMap,g=[],y=null,p=!1,m=null,v=null,T=null,_=null,C=null,S=null,w=null,x=new te(0,0,0),E=0,P=!1,I=null,L=null,B=null,G=null,U=null,Lt.set(0,0,s.canvas.width,s.canvas.height),zt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ut,disable:Gt,bindFramebuffer:Ot,drawBuffers:Wt,useProgram:Me,setBlending:Jt,setMaterial:ee,setFlipSided:De,setCullFace:Ue,setLineWidth:Ce,setPolygonOffset:O,setScissorTest:qe,activeTexture:re,bindTexture:we,unbindTexture:Rt,compressedTexImage2D:Xe,compressedTexImage3D:R,texImage2D:nt,texImage3D:ct,pixelStorei:Nt,getParameter:At,updateUBOMapping:se,uniformBlockBinding:ce,texStorage2D:St,texStorage3D:wt,texSubImage2D:b,texSubImage3D:k,compressedTexSubImage2D:rt,compressedTexSubImage3D:gt,scissor:Tt,viewport:yt,reset:kt}}function Ov(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u=new Set;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(R,b){return g?new OffscreenCanvas(R,b):Jr("canvas")}function p(R,b,k){let rt=1;const gt=Xe(R);if((gt.width>k||gt.height>k)&&(rt=k/Math.max(gt.width,gt.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const St=Math.floor(rt*gt.width),wt=Math.floor(rt*gt.height);d===void 0&&(d=y(St,wt));const nt=b?y(St,wt):d;return nt.width=St,nt.height=wt,nt.getContext("2d").drawImage(R,0,0,St,wt),ie("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+St+"x"+wt+")."),nt}else return"data"in R&&ie("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),R;return R}function m(R){return R.generateMipmaps}function v(R){s.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(R,b,k,rt,gt,St=!1){if(R!==null){if(s[R]!==void 0)return s[R];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let wt;rt&&(wt=t.get("EXT_texture_norm16"),wt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=b;if(b===s.RED&&(k===s.FLOAT&&(nt=s.R32F),k===s.HALF_FLOAT&&(nt=s.R16F),k===s.UNSIGNED_BYTE&&(nt=s.R8),k===s.UNSIGNED_SHORT&&wt&&(nt=wt.R16_EXT),k===s.SHORT&&wt&&(nt=wt.R16_SNORM_EXT)),b===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(nt=s.R8UI),k===s.UNSIGNED_SHORT&&(nt=s.R16UI),k===s.UNSIGNED_INT&&(nt=s.R32UI),k===s.BYTE&&(nt=s.R8I),k===s.SHORT&&(nt=s.R16I),k===s.INT&&(nt=s.R32I)),b===s.RG&&(k===s.FLOAT&&(nt=s.RG32F),k===s.HALF_FLOAT&&(nt=s.RG16F),k===s.UNSIGNED_BYTE&&(nt=s.RG8),k===s.UNSIGNED_SHORT&&wt&&(nt=wt.RG16_EXT),k===s.SHORT&&wt&&(nt=wt.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(nt=s.RG8UI),k===s.UNSIGNED_SHORT&&(nt=s.RG16UI),k===s.UNSIGNED_INT&&(nt=s.RG32UI),k===s.BYTE&&(nt=s.RG8I),k===s.SHORT&&(nt=s.RG16I),k===s.INT&&(nt=s.RG32I)),b===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),k===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),k===s.UNSIGNED_INT&&(nt=s.RGB32UI),k===s.BYTE&&(nt=s.RGB8I),k===s.SHORT&&(nt=s.RGB16I),k===s.INT&&(nt=s.RGB32I)),b===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),k===s.UNSIGNED_INT&&(nt=s.RGBA32UI),k===s.BYTE&&(nt=s.RGBA8I),k===s.SHORT&&(nt=s.RGBA16I),k===s.INT&&(nt=s.RGBA32I)),b===s.RGB&&(k===s.UNSIGNED_SHORT&&wt&&(nt=wt.RGB16_EXT),k===s.SHORT&&wt&&(nt=wt.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),b===s.RGBA){const ct=St?Kr:Se.getTransfer(gt);k===s.FLOAT&&(nt=s.RGBA32F),k===s.HALF_FLOAT&&(nt=s.RGBA16F),k===s.UNSIGNED_BYTE&&(nt=ct===Fe?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&wt&&(nt=wt.RGBA16_EXT),k===s.SHORT&&wt&&(nt=wt.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function C(R,b){let k;return R?b===null||b===hi||b===Ya?k=s.DEPTH24_STENCIL8:b===Zn?k=s.DEPTH32F_STENCIL8:b===qa&&(k=s.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hi||b===Ya?k=s.DEPTH_COMPONENT24:b===Zn?k=s.DEPTH_COMPONENT32F:b===qa&&(k=s.DEPTH_COMPONENT16),k}function S(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function w(R){const b=R.target;b.removeEventListener("dispose",w),E(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&u.delete(b)}function x(R){const b=R.target;b.removeEventListener("dispose",x),I(b)}function E(R){const b=n.get(R);if(b.__webglInit===void 0)return;const k=R.source,rt=f.get(k);if(rt){const gt=rt[b.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&P(R),Object.keys(rt).length===0&&f.delete(k)}n.remove(R)}function P(R){const b=n.get(R);s.deleteTexture(b.__webglTexture);const k=R.source,rt=f.get(k);delete rt[b.__cacheKey],r.memory.textures--}function I(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(b.__webglFramebuffer[rt]))for(let gt=0;gt<b.__webglFramebuffer[rt].length;gt++)s.deleteFramebuffer(b.__webglFramebuffer[rt][gt]);else s.deleteFramebuffer(b.__webglFramebuffer[rt]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let rt=0;rt<b.__webglFramebuffer.length;rt++)s.deleteFramebuffer(b.__webglFramebuffer[rt]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let rt=0;rt<b.__webglColorRenderbuffer.length;rt++)b.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[rt]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const k=R.textures;for(let rt=0,gt=k.length;rt<gt;rt++){const St=n.get(k[rt]);St.__webglTexture&&(s.deleteTexture(St.__webglTexture),r.memory.textures--),n.remove(k[rt])}n.remove(R)}let L=0;function B(){L=0}function G(){return L}function U(R){L=R}function F(){const R=L;return R>=i.maxTextures&&ie("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function z(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function q(R,b){const k=n.get(R);if(R.isVideoTexture&&we(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const rt=R.image;if(rt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(k,R,b);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+b)}function Q(R,b){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Gt(k,R,b);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+b)}function et(R,b){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Gt(k,R,b);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+b)}function it(R,b){const k=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&k.__version!==R.version){Ot(k,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+b)}const vt={[Xa]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[Rl]:s.MIRRORED_REPEAT},dt={[pn]:s.NEAREST,[kf]:s.NEAREST_MIPMAP_NEAREST,[or]:s.NEAREST_MIPMAP_LINEAR,[xn]:s.LINEAR,[Eo]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},Lt={[Xf]:s.NEVER,[Kf]:s.ALWAYS,[qf]:s.LESS,[zc]:s.LEQUAL,[Yf]:s.EQUAL,[Oc]:s.GEQUAL,[$f]:s.GREATER,[Zf]:s.NOTEQUAL};function zt(R,b){if(b.type===Zn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===xn||b.magFilter===Eo||b.magFilter===or||b.magFilter===rs||b.minFilter===xn||b.minFilter===Eo||b.minFilter===or||b.minFilter===rs)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,vt[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,vt[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,vt[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,dt[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,dt[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==or&&b.minFilter!==rs||b.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function $(R,b){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",w));const rt=b.source;let gt=f.get(rt);gt===void 0&&(gt={},f.set(rt,gt));const St=z(b);if(St!==R.__cacheKey){gt[St]===void 0&&(gt[St]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,k=!0),gt[St].usedTimes++;const wt=gt[R.__cacheKey];wt!==void 0&&(gt[R.__cacheKey].usedTimes--,wt.usedTimes===0&&P(b)),R.__cacheKey=St,R.__webglTexture=gt[St].texture}return k}function ft(R,b,k){return Math.floor(Math.floor(R/k)/b)}function ut(R,b,k,rt){const St=R.updateRanges;if(St.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,k,rt,b.data);else{St.sort((Nt,Tt)=>Nt.start-Tt.start);let wt=0;for(let Nt=1;Nt<St.length;Nt++){const Tt=St[wt],yt=St[Nt],se=Tt.start+Tt.count,ce=ft(yt.start,b.width,4),kt=ft(Tt.start,b.width,4);yt.start<=se+1&&ce===kt&&ft(yt.start+yt.count-1,b.width,4)===ce?Tt.count=Math.max(Tt.count,yt.start+yt.count-Tt.start):(++wt,St[wt]=yt)}St.length=wt+1;const nt=e.getParameter(s.UNPACK_ROW_LENGTH),ct=e.getParameter(s.UNPACK_SKIP_PIXELS),At=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Nt=0,Tt=St.length;Nt<Tt;Nt++){const yt=St[Nt],se=Math.floor(yt.start/4),ce=Math.ceil(yt.count/4),kt=se%b.width,N=Math.floor(se/b.width),bt=ce,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(s.UNPACK_SKIP_ROWS,N),e.texSubImage2D(s.TEXTURE_2D,0,kt,N,bt,st,k,rt,b.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,nt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,At)}}function Gt(R,b,k){let rt=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(rt=s.TEXTURE_3D);const gt=$(R,b),St=b.source;e.bindTexture(rt,R.__webglTexture,s.TEXTURE0+k);const wt=n.get(St);if(St.version!==wt.__version||gt===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const st=Se.getPrimaries(Se.workingColorSpace),Ft=b.colorSpace===Mi?null:Se.getPrimaries(b.colorSpace),xt=b.colorSpace===Mi||st===Ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let ct=p(b.image,!1,i.maxTextureSize);ct=Rt(b,ct);const At=a.convert(b.format,b.colorSpace),Nt=a.convert(b.type);let Tt=_(b.internalFormat,At,Nt,b.normalized,b.colorSpace,b.isVideoTexture);zt(rt,b);let yt;const se=b.mipmaps,ce=b.isVideoTexture!==!0,kt=wt.__version===void 0||gt===!0,N=St.dataReady,bt=S(b,ct);if(b.isDepthTexture)Tt=C(b.format===os,b.type),kt&&(ce?e.texStorage2D(s.TEXTURE_2D,1,Tt,ct.width,ct.height):e.texImage2D(s.TEXTURE_2D,0,Tt,ct.width,ct.height,0,At,Nt,null));else if(b.isDataTexture)if(se.length>0){ce&&kt&&e.texStorage2D(s.TEXTURE_2D,bt,Tt,se[0].width,se[0].height);for(let st=0,Ft=se.length;st<Ft;st++)yt=se[st],ce?N&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,yt.width,yt.height,At,Nt,yt.data):e.texImage2D(s.TEXTURE_2D,st,Tt,yt.width,yt.height,0,At,Nt,yt.data);b.generateMipmaps=!1}else ce?(kt&&e.texStorage2D(s.TEXTURE_2D,bt,Tt,ct.width,ct.height),N&&ut(b,ct,At,Nt)):e.texImage2D(s.TEXTURE_2D,0,Tt,ct.width,ct.height,0,At,Nt,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ce&&kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,Tt,se[0].width,se[0].height,ct.depth);for(let st=0,Ft=se.length;st<Ft;st++)if(yt=se[st],b.format!==Kn)if(At!==null)if(ce){if(N)if(b.layerUpdates.size>0){const xt=su(yt.width,yt.height,b.format,b.type);for(const pt of b.layerUpdates){const $t=yt.data.subarray(pt*xt/yt.data.BYTES_PER_ELEMENT,(pt+1)*xt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,pt,yt.width,yt.height,1,At,$t)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,yt.width,yt.height,ct.depth,At,yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,Tt,yt.width,yt.height,ct.depth,0,yt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,yt.width,yt.height,ct.depth,At,Nt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,Tt,yt.width,yt.height,ct.depth,0,At,Nt,yt.data)}else{ce&&kt&&e.texStorage2D(s.TEXTURE_2D,bt,Tt,se[0].width,se[0].height);for(let st=0,Ft=se.length;st<Ft;st++)yt=se[st],b.format!==Kn?At!==null?ce?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,yt.width,yt.height,At,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,st,Tt,yt.width,yt.height,0,yt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?N&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,yt.width,yt.height,At,Nt,yt.data):e.texImage2D(s.TEXTURE_2D,st,Tt,yt.width,yt.height,0,At,Nt,yt.data)}else if(b.isDataArrayTexture)if(ce){if(kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,Tt,ct.width,ct.height,ct.depth),N)if(b.layerUpdates.size>0){const st=su(ct.width,ct.height,b.format,b.type);for(const Ft of b.layerUpdates){const xt=ct.data.subarray(Ft*st/ct.data.BYTES_PER_ELEMENT,(Ft+1)*st/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ft,ct.width,ct.height,1,At,Nt,xt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,At,Nt,ct.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Tt,ct.width,ct.height,ct.depth,0,At,Nt,ct.data);else if(b.isData3DTexture)ce?(kt&&e.texStorage3D(s.TEXTURE_3D,bt,Tt,ct.width,ct.height,ct.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,At,Nt,ct.data)):e.texImage3D(s.TEXTURE_3D,0,Tt,ct.width,ct.height,ct.depth,0,At,Nt,ct.data);else if(b.isFramebufferTexture){if(kt)if(ce)e.texStorage2D(s.TEXTURE_2D,bt,Tt,ct.width,ct.height);else{let st=ct.width,Ft=ct.height;for(let xt=0;xt<bt;xt++)e.texImage2D(s.TEXTURE_2D,xt,Tt,st,Ft,0,At,Nt,null),st>>=1,Ft>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){const st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),ct.parentNode!==st){st.appendChild(ct),u.add(b),st.onpaint=he=>{const Ye=he.changedElements;for(const Ee of u)Ye.includes(Ee.image)&&(Ee.needsUpdate=!0)},st.requestPaint();return}const Ft=0,xt=s.RGBA,pt=s.RGBA,$t=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,Ft,xt,pt,$t,ct),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(se.length>0){if(ce&&kt){const st=Xe(se[0]);e.texStorage2D(s.TEXTURE_2D,bt,Tt,st.width,st.height)}for(let st=0,Ft=se.length;st<Ft;st++)yt=se[st],ce?N&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,At,Nt,yt):e.texImage2D(s.TEXTURE_2D,st,Tt,At,Nt,yt);b.generateMipmaps=!1}else if(ce){if(kt){const st=Xe(ct);e.texStorage2D(s.TEXTURE_2D,bt,Tt,st.width,st.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Nt,ct)}else e.texImage2D(s.TEXTURE_2D,0,Tt,At,Nt,ct);m(b)&&v(rt),wt.__version=St.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ot(R,b,k){if(b.image.length!==6)return;const rt=$(R,b),gt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+k);const St=n.get(gt);if(gt.version!==St.__version||rt===!0){e.activeTexture(s.TEXTURE0+k);const wt=Se.getPrimaries(Se.workingColorSpace),nt=b.colorSpace===Mi?null:Se.getPrimaries(b.colorSpace),ct=b.colorSpace===Mi||wt===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);const At=b.isCompressedTexture||b.image[0].isCompressedTexture,Nt=b.image[0]&&b.image[0].isDataTexture,Tt=[];for(let pt=0;pt<6;pt++)!At&&!Nt?Tt[pt]=p(b.image[pt],!0,i.maxCubemapSize):Tt[pt]=Nt?b.image[pt].image:b.image[pt],Tt[pt]=Rt(b,Tt[pt]);const yt=Tt[0],se=a.convert(b.format,b.colorSpace),ce=a.convert(b.type),kt=_(b.internalFormat,se,ce,b.normalized,b.colorSpace),N=b.isVideoTexture!==!0,bt=St.__version===void 0||rt===!0,st=gt.dataReady;let Ft=S(b,yt);zt(s.TEXTURE_CUBE_MAP,b);let xt;if(At){N&&bt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,kt,yt.width,yt.height);for(let pt=0;pt<6;pt++){xt=Tt[pt].mipmaps;for(let $t=0;$t<xt.length;$t++){const he=xt[$t];b.format!==Kn?se!==null?N?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t,0,0,he.width,he.height,se,he.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t,kt,he.width,he.height,0,he.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t,0,0,he.width,he.height,se,ce,he.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t,kt,he.width,he.height,0,se,ce,he.data)}}}else{if(xt=b.mipmaps,N&&bt){xt.length>0&&Ft++;const pt=Xe(Tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,kt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(Nt){N?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Tt[pt].width,Tt[pt].height,se,ce,Tt[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,kt,Tt[pt].width,Tt[pt].height,0,se,ce,Tt[pt].data);for(let $t=0;$t<xt.length;$t++){const Ye=xt[$t].image[pt].image;N?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t+1,0,0,Ye.width,Ye.height,se,ce,Ye.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t+1,kt,Ye.width,Ye.height,0,se,ce,Ye.data)}}else{N?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,se,ce,Tt[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,kt,se,ce,Tt[pt]);for(let $t=0;$t<xt.length;$t++){const he=xt[$t];N?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t+1,0,0,se,ce,he.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t+1,kt,se,ce,he.image[pt])}}}m(b)&&v(s.TEXTURE_CUBE_MAP),St.__version=gt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Wt(R,b,k,rt,gt,St){const wt=a.convert(k.format,k.colorSpace),nt=a.convert(k.type),ct=_(k.internalFormat,wt,nt,k.normalized,k.colorSpace),At=n.get(b),Nt=n.get(k);if(Nt.__renderTarget=b,!At.__hasExternalTextures){const Tt=Math.max(1,b.width>>St),yt=Math.max(1,b.height>>St);gt===s.TEXTURE_3D||gt===s.TEXTURE_2D_ARRAY?e.texImage3D(gt,St,ct,Tt,yt,b.depth,0,wt,nt,null):e.texImage2D(gt,St,ct,Tt,yt,0,wt,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),re(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,gt,Nt.__webglTexture,0,qe(b)):(gt===s.TEXTURE_2D||gt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,gt,Nt.__webglTexture,St),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Me(R,b,k){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){const rt=b.depthTexture,gt=rt&&rt.isDepthTexture?rt.type:null,St=C(b.stencilBuffer,gt),wt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;re(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe(b),St,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe(b),St,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,St,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,R)}else{const rt=b.textures;for(let gt=0;gt<rt.length;gt++){const St=rt[gt],wt=a.convert(St.format,St.colorSpace),nt=a.convert(St.type),ct=_(St.internalFormat,wt,nt,St.normalized,St.colorSpace);re(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe(b),ct,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe(b),ct,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ct,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function jt(R,b,k){const rt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=n.get(b.depthTexture);if(gt.__renderTarget=b,(!gt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),rt){if(gt.__webglInit===void 0&&(gt.__webglInit=!0,b.depthTexture.addEventListener("dispose",w)),gt.__webglTexture===void 0){gt.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,gt.__webglTexture),zt(s.TEXTURE_CUBE_MAP,b.depthTexture);const At=a.convert(b.depthTexture.format),Nt=a.convert(b.depthTexture.type);let Tt;b.depthTexture.format===Ai?Tt=s.DEPTH_COMPONENT24:b.depthTexture.format===os&&(Tt=s.DEPTH24_STENCIL8);for(let yt=0;yt<6;yt++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Tt,b.width,b.height,0,At,Nt,null)}}else q(b.depthTexture,0);const St=gt.__webglTexture,wt=qe(b),nt=rt?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,ct=b.depthTexture.format===os?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ai)re(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,nt,St,0,wt):s.framebufferTexture2D(s.FRAMEBUFFER,ct,nt,St,0);else if(b.depthTexture.format===os)re(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,nt,St,0,wt):s.framebufferTexture2D(s.FRAMEBUFFER,ct,nt,St,0);else throw new Error("Unknown depthTexture format")}function me(R){const b=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const rt=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),rt){const gt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,rt.removeEventListener("dispose",gt)};rt.addEventListener("dispose",gt),b.__depthDisposeCallback=gt}b.__boundDepthTexture=rt}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let rt=0;rt<6;rt++)jt(b.__webglFramebuffer[rt],R,rt);else{const rt=R.texture.mipmaps;rt&&rt.length>0?jt(b.__webglFramebuffer[0],R,0):jt(b.__webglFramebuffer,R,0)}else if(k){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]===void 0)b.__webglDepthbuffer[rt]=s.createRenderbuffer(),Me(b.__webglDepthbuffer[rt],R,!1);else{const gt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=b.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,St)}}else{const rt=R.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Me(b.__webglDepthbuffer,R,!1);else{const gt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,St)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(R,b,k){const rt=n.get(R);b!==void 0&&Wt(rt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&me(R)}function ee(R){const b=R.texture,k=n.get(R),rt=n.get(b);R.addEventListener("dispose",x);const gt=R.textures,St=R.isWebGLCubeRenderTarget===!0,wt=gt.length>1;if(wt||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=b.version,r.memory.textures++),St){k.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[nt]=[];for(let ct=0;ct<b.mipmaps.length;ct++)k.__webglFramebuffer[nt][ct]=s.createFramebuffer()}else k.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let nt=0;nt<b.mipmaps.length;nt++)k.__webglFramebuffer[nt]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(wt)for(let nt=0,ct=gt.length;nt<ct;nt++){const At=n.get(gt[nt]);At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&re(R)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let nt=0;nt<gt.length;nt++){const ct=gt[nt];k.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[nt]);const At=a.convert(ct.format,ct.colorSpace),Nt=a.convert(ct.type),Tt=_(ct.internalFormat,At,Nt,ct.normalized,ct.colorSpace,R.isXRRenderTarget===!0),yt=qe(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,Tt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,k.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Me(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(St){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),zt(s.TEXTURE_CUBE_MAP,b);for(let nt=0;nt<6;nt++)if(b.mipmaps&&b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)Wt(k.__webglFramebuffer[nt][ct],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ct);else Wt(k.__webglFramebuffer[nt],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(b)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let nt=0,ct=gt.length;nt<ct;nt++){const At=gt[nt],Nt=n.get(At);let Tt=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Tt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Tt,Nt.__webglTexture),zt(Tt,At),Wt(k.__webglFramebuffer,R,At,s.COLOR_ATTACHMENT0+nt,Tt,0),m(At)&&v(Tt)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,rt.__webglTexture),zt(nt,b),b.mipmaps&&b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)Wt(k.__webglFramebuffer[ct],R,b,s.COLOR_ATTACHMENT0,nt,ct);else Wt(k.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,nt,0);m(b)&&v(nt),e.unbindTexture()}R.depthBuffer&&me(R)}function De(R){const b=R.textures;for(let k=0,rt=b.length;k<rt;k++){const gt=b[k];if(m(gt)){const St=T(R),wt=n.get(gt).__webglTexture;e.bindTexture(St,wt),v(St),e.unbindTexture()}}}const Ue=[],Ce=[];function O(R){if(R.samples>0){if(re(R)===!1){const b=R.textures,k=R.width,rt=R.height;let gt=s.COLOR_BUFFER_BIT;const St=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(R),nt=b.length>1;if(nt)for(let At=0;At<b.length;At++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const ct=R.texture.mipmaps;ct&&ct.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let At=0;At<b.length;At++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(gt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(gt|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[At]);const Nt=n.get(b[At]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Nt,0)}s.blitFramebuffer(0,0,k,rt,0,0,k,rt,gt,s.NEAREST),l===!0&&(Ue.length=0,Ce.length=0,Ue.push(s.COLOR_ATTACHMENT0+At),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ue.push(St),Ce.push(St),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ce)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let At=0;At<b.length;At++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,wt.__webglColorRenderbuffer[At]);const Nt=n.get(b[At]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,Nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function qe(R){return Math.min(i.maxSamples,R.samples)}function re(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function we(R){const b=r.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Rt(R,b){const k=R.colorSpace,rt=R.format,gt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Zr&&k!==Mi&&(Se.getTransfer(k)===Fe?(rt!==Kn||gt!==Dn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ae("WebGLTextures: Unsupported texture color space:",k)),b}function Xe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=B,this.getTextureUnits=G,this.setTextureUnits=U,this.setTexture2D=q,this.setTexture2DArray=Q,this.setTexture3D=et,this.setTextureCube=it,this.rebindTextures=Jt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=re,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Vv(s,t){function e(n,i=Mi){let a;const r=Se.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===Lc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ju)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zu)return s.BYTE;if(n===Ku)return s.SHORT;if(n===qa)return s.UNSIGNED_SHORT;if(n===Ic)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===Zn)return s.FLOAT;if(n===Un)return s.HALF_FLOAT;if(n===Qu)return s.ALPHA;if(n===td)return s.RGB;if(n===Kn)return s.RGBA;if(n===Ai)return s.DEPTH_COMPONENT;if(n===os)return s.DEPTH_STENCIL;if(n===Uc)return s.RED;if(n===Fc)return s.RED_INTEGER;if(n===ps)return s.RG;if(n===Nc)return s.RG_INTEGER;if(n===Bc)return s.RGBA_INTEGER;if(n===Or||n===Vr||n===Gr||n===kr)if(r===Fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Or)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Or)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Pl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Fl||n===Nl||n===Bl||n===zl||n===qr||n===Ol)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Ul||n===Fl)return r===Fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Nl)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bl)return a.COMPRESSED_R11_EAC;if(n===zl)return a.COMPRESSED_SIGNED_R11_EAC;if(n===qr)return a.COMPRESSED_RG11_EAC;if(n===Ol)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Gl||n===kl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===Kl||n===Jl||n===jl||n===Ql)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Vl)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return r===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===ec||n===nc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===tc)return r===Fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===Yr||n===ac)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===ic)return a.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ya?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`;class Hv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new fd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new on({vertexShader:Gv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new at(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wv extends gs{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const y=typeof XRWebGLBinding<"u",p=new Hv,m={},v=e.getContextAttributes();let T=null,_=null;const C=[],S=[],w=new Ct;let x=null;const E=new Cn;E.viewport=new $e;const P=new Cn;P.viewport=new $e;const I=[E,P],L=new jp;let B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ft=C[$];return ft===void 0&&(ft=new Uo,C[$]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function($){let ft=C[$];return ft===void 0&&(ft=new Uo,C[$]=ft),ft.getGripSpace()},this.getHand=function($){let ft=C[$];return ft===void 0&&(ft=new Uo,C[$]=ft),ft.getHandSpace()};function U($){const ft=S.indexOf($.inputSource);if(ft===-1)return;const ut=C[ft];ut!==void 0&&(ut.update($.inputSource,$.frame,c||r),ut.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",z);for(let $=0;$<C.length;$++){const ft=S[$];ft!==null&&(S[$]=null,C[$].disconnect(ft))}B=null,G=null,p.reset();for(const $ in m)delete m[$];t.setRenderTarget(T),f=null,d=null,u=null,i=null,_=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",F),i.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(w),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Gt=null,Ot=null;v.depth&&(Ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=v.stencil?os:Ai,Gt=v.stencil?Ya:hi);const Wt={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Wt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Pn(d.textureWidth,d.textureHeight,{format:Kn,type:Dn,depthTexture:new Js(d.textureWidth,d.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,e,ut),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z($){for(let ft=0;ft<$.removed.length;ft++){const ut=$.removed[ft],Gt=S.indexOf(ut);Gt>=0&&(S[Gt]=null,C[Gt].disconnect(ut))}for(let ft=0;ft<$.added.length;ft++){const ut=$.added[ft];let Gt=S.indexOf(ut);if(Gt===-1){for(let Wt=0;Wt<C.length;Wt++)if(Wt>=S.length){S.push(ut),Gt=Wt;break}else if(S[Wt]===null){S[Wt]=ut,Gt=Wt;break}if(Gt===-1)break}const Ot=C[Gt];Ot&&Ot.connect(ut)}}const q=new D,Q=new D;function et($,ft,ut){q.setFromMatrixPosition(ft.matrixWorld),Q.setFromMatrixPosition(ut.matrixWorld);const Gt=q.distanceTo(Q),Ot=ft.projectionMatrix.elements,Wt=ut.projectionMatrix.elements,Me=Ot[14]/(Ot[10]-1),jt=Ot[14]/(Ot[10]+1),me=(Ot[9]+1)/Ot[5],Jt=(Ot[9]-1)/Ot[5],ee=(Ot[8]-1)/Ot[0],De=(Wt[8]+1)/Wt[0],Ue=Me*ee,Ce=Me*De,O=Gt/(-ee+De),qe=O*-ee;if(ft.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qe),$.translateZ(O),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ot[10]===-1)$.projectionMatrix.copy(ft.projectionMatrix),$.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{const re=Me+O,we=jt+O,Rt=Ue-qe,Xe=Ce+(Gt-qe),R=me*jt/we*re,b=Jt*jt/we*re;$.projectionMatrix.makePerspective(Rt,Xe,R,b,re,we),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function it($,ft){ft===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ft.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ft=$.near,ut=$.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(ut=p.depthFar)),L.near=P.near=E.near=ft,L.far=P.far=E.far=ut,(B!==L.near||G!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,G=L.far),L.layers.mask=$.layers.mask|6,E.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;const Gt=$.parent,Ot=L.cameras;it(L,Gt);for(let Wt=0;Wt<Ot.length;Wt++)it(Ot[Wt],Gt);Ot.length===2?et(L,E,P):L.projectionMatrix.copy(E.projectionMatrix),vt($,L,Gt)};function vt($,ft,ut){ut===null?$.matrix.copy(ft.matrixWorld):($.matrix.copy(ut.matrixWorld),$.matrix.invert(),$.matrix.multiply(ft.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ft.projectionMatrix),$.projectionMatrixInverse.copy(ft.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Qr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function($){return m[$]};let dt=null;function Lt($,ft){if(h=ft.getViewerPose(c||r),g=ft,h!==null){const ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Gt=!1;ut.length!==L.cameras.length&&(L.cameras.length=0,Gt=!0);for(let jt=0;jt<ut.length;jt++){const me=ut[jt];let Jt=null;if(f!==null)Jt=f.getViewport(me);else{const De=u.getViewSubImage(d,me);Jt=De.viewport,jt===0&&(t.setRenderTargetTextures(_,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(_))}let ee=I[jt];ee===void 0&&(ee=new Cn,ee.layers.enable(jt),ee.viewport=new $e,I[jt]=ee),ee.matrix.fromArray(me.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(me.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),jt===0&&(L.matrix.copy(ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Gt===!0&&L.cameras.push(ee)}const Ot=i.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){u=n.getBinding();const jt=u.getDepthInformation(ut[0]);jt&&jt.isValid&&jt.texture&&p.init(jt,i.renderState)}if(Ot&&Ot.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let jt=0;jt<ut.length;jt++){const me=ut[jt].camera;if(me){let Jt=m[me];Jt||(Jt=new fd,m[me]=Jt);const ee=u.getCameraImage(me);Jt.sourceTexture=ee}}}}for(let ut=0;ut<C.length;ut++){const Gt=S[ut],Ot=C[ut];Gt!==null&&Ot!==void 0&&Ot.update(Gt,ft,c||r)}dt&&dt($,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),g=null}const zt=new yd;zt.setAnimationLoop(Lt),this.setAnimationLoop=function($){dt=$},this.dispose=function(){}}}const Xv=new Te,Cd=new fe;Cd.set(-1,0,0,0,1,0,0,0,1);function qv(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,xd(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,T,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(p,m):m.isMeshLambertMaterial?(a(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(p,m),u(p,m)):m.isMeshPhongMaterial?(a(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(a(p,m),g(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),y(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),T=v.envMap,_=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Cd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Yv(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,T){const _=T.program;n.uniformBlockBinding(v,_)}function c(v,T){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",p));const C=T.program;n.updateUBOMapping(v,C);const S=t.render.frame;a[v.id]!==S&&(d(v),a[v.id]=S)}function h(v){const T=u();v.__bindingPointIndex=T;const _=s.createBuffer(),C=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,C,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,_),_}function u(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return Ae("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const T=i[v.id],_=v.uniforms,C=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let S=0,w=_.length;S<w;S++){const x=Array.isArray(_[S])?_[S]:[_[S]];for(let E=0,P=x.length;E<P;E++){const I=x[E];if(f(I,S,E,C)===!0){const L=I.__offset,B=Array.isArray(I.value)?I.value:[I.value];let G=0;for(let U=0;U<B.length;U++){const F=B[U],z=y(F);typeof F=="number"||typeof F=="boolean"?(I.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,L+G,I.__data)):F.isMatrix3?(I.__data[0]=F.elements[0],I.__data[1]=F.elements[1],I.__data[2]=F.elements[2],I.__data[3]=0,I.__data[4]=F.elements[3],I.__data[5]=F.elements[4],I.__data[6]=F.elements[5],I.__data[7]=0,I.__data[8]=F.elements[6],I.__data[9]=F.elements[7],I.__data[10]=F.elements[8],I.__data[11]=0):ArrayBuffer.isView(F)?I.__data.set(new F.constructor(F.buffer,F.byteOffset,I.__data.length)):(F.toArray(I.__data,G),G+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,T,_,C){const S=v.value,w=T+"_"+_;if(C[w]===void 0)return typeof S=="number"||typeof S=="boolean"?C[w]=S:ArrayBuffer.isView(S)?C[w]=S.slice():C[w]=S.clone(),!0;{const x=C[w];if(typeof S=="number"||typeof S=="boolean"){if(x!==S)return C[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(x.equals(S)===!1)return x.copy(S),!0}}return!1}function g(v){const T=v.uniforms;let _=0;const C=16;for(let w=0,x=T.length;w<x;w++){const E=Array.isArray(T[w])?T[w]:[T[w]];for(let P=0,I=E.length;P<I;P++){const L=E[P],B=Array.isArray(L.value)?L.value:[L.value];for(let G=0,U=B.length;G<U;G++){const F=B[G],z=y(F),q=_%C,Q=q%z.boundary,et=q+Q;_+=Q,et!==0&&C-et<z.storage&&(_+=C-et),L.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=z.storage}}}const S=_%C;return S>0&&(_+=C-S),v.__size=_,v.__cache={},this}function y(v){const T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=48,T.storage=48):v.isMatrix4?(T.boundary=64,T.storage=64):v.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",v),T}function p(v){const T=v.target;T.removeEventListener("dispose",p);const _=r.indexOf(T.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete a[T.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);r=[],i={},a={}}return{bind:l,update:c,dispose:m}}const $v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ni=null;function Zv(){return ni===null&&(ni=new hd($v,16,16,ps,Un),ni.name="DFG_LUT",ni.minFilter=xn,ni.magFilter=xn,ni.wrapS=$n,ni.wrapT=$n,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}class Kv{constructor(t={}){const{canvas:e=jf(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Dn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const y=f,p=new Set([Bc,Nc,Fc]),m=new Set([Dn,hi,qa,Ya,Lc,Dc]),v=new Uint32Array(4),T=new Int32Array(4),_=new D;let C=null,S=null;const w=[],x=[];let E=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let I=!1,L=null;this._outputColorSpace=rn;let B=0,G=0,U=null,F=-1,z=null;const q=new $e,Q=new $e;let et=null;const it=new te(0);let vt=0,dt=e.width,Lt=e.height,zt=1,$=null,ft=null;const ut=new $e(0,0,dt,Lt),Gt=new $e(0,0,dt,Lt);let Ot=!1;const Wt=new kc;let Me=!1,jt=!1;const me=new Te,Jt=new D,ee=new $e,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function Ce(){return U===null?zt:1}let O=n;function qe(A,V){return e.getContext(A,V)}try{const A={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bc}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",he,!1),O===null){const V="webgl2";if(O=qe(V,A),O===null)throw qe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw Ae("WebGLRenderer: "+A.message),A}let re,we,Rt,Xe,R,b,k,rt,gt,St,wt,nt,ct,At,Nt,Tt,yt,se,ce,kt,N,bt,st;function Ft(){re=new Zg(O),re.init(),N=new Vv(O,re),we=new Gg(O,re,t,N),Rt=new zv(O,re),we.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),Xe=new jg(O),R=new Tv,b=new Ov(O,re,Rt,R,we,N,Xe),k=new $g(P),rt=new n0(O),bt=new Og(O,rt),gt=new Kg(O,rt,Xe,bt),St=new tx(O,gt,rt,bt,Xe),se=new Qg(O,we,b),Nt=new kg(R),wt=new bv(P,k,re,we,bt,Nt),nt=new qv(P,R),ct=new Ev,At=new Lv(re),yt=new zg(P,k,Rt,St,g,l),Tt=new Bv(P,St,we),st=new Yv(O,Xe,we,Rt),ce=new Vg(O,re,Xe),kt=new Jg(O,re,Xe),Xe.programs=wt.programs,P.capabilities=we,P.extensions=re,P.properties=R,P.renderLists=ct,P.shadowMap=Tt,P.state=Rt,P.info=Xe}Ft(),y!==Dn&&(E=new nx(y,e.width,e.height,i,a));const xt=new Wv(P,O);this.xr=xt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const A=re.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=re.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return zt},this.setPixelRatio=function(A){A!==void 0&&(zt=A,this.setSize(dt,Lt,!1))},this.getSize=function(A){return A.set(dt,Lt)},this.setSize=function(A,V,Y=!0){if(xt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=A,Lt=V,e.width=Math.floor(A*zt),e.height=Math.floor(V*zt),Y===!0&&(e.style.width=A+"px",e.style.height=V+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(dt*zt,Lt*zt).floor()},this.setDrawingBufferSize=function(A,V,Y){dt=A,Lt=V,zt=Y,e.width=Math.floor(A*Y),e.height=Math.floor(V*Y),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(y===Dn){Ae("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){ie("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(ut)},this.setViewport=function(A,V,Y,H){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,V,Y,H),Rt.viewport(q.copy(ut).multiplyScalar(zt).round())},this.getScissor=function(A){return A.copy(Gt)},this.setScissor=function(A,V,Y,H){A.isVector4?Gt.set(A.x,A.y,A.z,A.w):Gt.set(A,V,Y,H),Rt.scissor(Q.copy(Gt).multiplyScalar(zt).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(A){Rt.setScissorTest(Ot=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){ft=A},this.getClearColor=function(A){return A.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,Y=!0){let H=0;if(A){let W=!1;if(U!==null){const It=U.texture.format;W=p.has(It)}if(W){const It=U.texture.type,Bt=m.has(It),Pt=yt.getClearColor(),Xt=yt.getClearAlpha(),Yt=Pt.r,ae=Pt.g,J=Pt.b;Bt?(v[0]=Yt,v[1]=ae,v[2]=J,v[3]=Xt,O.clearBufferuiv(O.COLOR,0,v)):(T[0]=Yt,T[1]=ae,T[2]=J,T[3]=Xt,O.clearBufferiv(O.COLOR,0,T))}else H|=O.COLOR_BUFFER_BIT}V&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",he,!1),yt.dispose(),ct.dispose(),At.dispose(),R.dispose(),k.dispose(),St.dispose(),bt.dispose(),st.dispose(),wt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",ir),xt.removeEventListener("sessionend",sr),ui.stop()};function pt(A){A.preventDefault(),jr("WebGLRenderer: Context Lost."),I=!0}function $t(){jr("WebGLRenderer: Context Restored."),I=!1;const A=Xe.autoReset,V=Tt.enabled,Y=Tt.autoUpdate,H=Tt.needsUpdate,W=Tt.type;Ft(),Xe.autoReset=A,Tt.enabled=V,Tt.autoUpdate=Y,Tt.needsUpdate=H,Tt.type=W}function he(A){Ae("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ye(A){const V=A.target;V.removeEventListener("dispose",Ye),Ee(V)}function Ee(A){tn(A),R.remove(A)}function tn(A){const V=R.get(A).programs;V!==void 0&&(V.forEach(function(Y){wt.releaseProgram(Y)}),A.isShaderMaterial&&wt.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,Y,H,W,It){V===null&&(V=De);const Bt=W.isMesh&&W.matrixWorld.determinant()<0,Pt=Mo(A,V,Y,H,W);Rt.setMaterial(H,Bt);let Xt=Y.index,Yt=1;if(H.wireframe===!0){if(Xt=gt.getWireframeAttribute(Y),Xt===void 0)return;Yt=2}const ae=Y.drawRange,J=Y.attributes.position;let X=ae.start*Yt,j=(ae.start+ae.count)*Yt;It!==null&&(X=Math.max(X,It.start*Yt),j=Math.min(j,(It.start+It.count)*Yt)),Xt!==null?(X=Math.max(X,0),j=Math.min(j,Xt.count)):J!=null&&(X=Math.max(X,0),j=Math.min(j,J.count));const K=j-X;if(K<0||K===1/0)return;bt.setup(W,H,Pt,Y,Xt);let Mt,Z=ce;if(Xt!==null&&(Mt=rt.get(Xt),Z=kt,Z.setIndex(Mt)),W.isMesh)H.wireframe===!0?(Rt.setLineWidth(H.wireframeLinewidth*Ce()),Z.setMode(O.LINES)):Z.setMode(O.TRIANGLES);else if(W.isLine){let _t=H.linewidth;_t===void 0&&(_t=1),Rt.setLineWidth(_t*Ce()),W.isLineSegments?Z.setMode(O.LINES):W.isLineLoop?Z.setMode(O.LINE_LOOP):Z.setMode(O.LINE_STRIP)}else W.isPoints?Z.setMode(O.POINTS):W.isSprite&&Z.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Z.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const _t=W._multiDrawStarts,tt=W._multiDrawCounts,mt=W._multiDrawCount,ht=Xt?rt.get(Xt).bytesPerElement:1,Ht=R.get(H).currentProgram.getUniforms();for(let qt=0;qt<mt;qt++)Ht.setValue(O,"_gl_DrawID",qt),Z.render(_t[qt]/ht,tt[qt])}else if(W.isInstancedMesh)Z.renderInstances(X,K,W.count);else if(Y.isInstancedBufferGeometry){const _t=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,tt=Math.min(Y.instanceCount,_t);Z.renderInstances(X,K,tt)}else Z.render(X,K)};function Ze(A,V,Y){A.transparent===!0&&A.side===ai&&A.forceSinglePass===!1?(A.side=Tn,A.needsUpdate=!0,Ss(A,V,Y),A.side=Ei,A.needsUpdate=!0,Ss(A,V,Y),A.side=ai):Ss(A,V,Y)}this.compile=function(A,V,Y=null){Y===null&&(Y=A),S=At.get(Y),S.init(V),x.push(S),Y.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),A!==Y&&A.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights();const H=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const It=W.material;if(It)if(Array.isArray(It))for(let Bt=0;Bt<It.length;Bt++){const Pt=It[Bt];Ze(Pt,Y,W),H.add(Pt)}else Ze(It,Y,W),H.add(It)}),S=x.pop(),H},this.compileAsync=function(A,V,Y=null){const H=this.compile(A,V,Y);return new Promise(W=>{function It(){if(H.forEach(function(Bt){R.get(Bt).currentProgram.isReady()&&H.delete(Bt)}),H.size===0){W(A);return}setTimeout(It,10)}re.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Pi=null;function jn(A){Pi&&Pi(A)}function ir(){ui.stop()}function sr(){ui.start()}const ui=new yd;ui.setAnimationLoop(jn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(A){Pi=A,xt.setAnimationLoop(A),A===null?ui.stop():ui.start()},xt.addEventListener("sessionstart",ir),xt.addEventListener("sessionend",sr),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){Ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,V);const Y=xt.enabled===!0&&xt.isPresenting===!0,H=E!==null&&(U===null||Y)&&E.begin(P,U);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(V),V=xt.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,V,U),S=At.get(A,x.length),S.init(V),S.state.textureUnits=b.getTextureUnits(),x.push(S),me.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Wt.setFromProjectionMatrix(me,oi,V.reversedDepth),jt=this.localClippingEnabled,Me=Nt.init(this.clippingPlanes,jt),C=ct.get(A,w.length),C.init(),w.push(C),xt.enabled===!0&&xt.isPresenting===!0){const Bt=P.xr.getDepthSensingMesh();Bt!==null&&_s(Bt,V,-1/0,P.sortObjects)}_s(A,V,0,P.sortObjects),C.finish(),P.sortObjects===!0&&C.sort($,ft),Ue=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Ue&&yt.addToRenderList(C,A),this.info.render.frame++,Me===!0&&Nt.beginShadows();const W=S.state.shadowsArray;if(Tt.render(W,A,V),Me===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&E.hasRenderPass())===!1){const Bt=C.opaque,Pt=C.transmissive;if(S.setupLights(),V.isArrayCamera){const Xt=V.cameras;if(Pt.length>0)for(let Yt=0,ae=Xt.length;Yt<ae;Yt++){const J=Xt[Yt];Ms(Bt,Pt,A,J)}Ue&&yt.render(A);for(let Yt=0,ae=Xt.length;Yt<ae;Yt++){const J=Xt[Yt];ha(C,A,J,J.viewport)}}else Pt.length>0&&Ms(Bt,Pt,A,V),Ue&&yt.render(A),ha(C,A,V)}U!==null&&G===0&&(b.updateMultisampleRenderTarget(U),b.updateRenderTargetMipmap(U)),H&&E.end(P),A.isScene===!0&&A.onAfterRender(P,A,V),bt.resetDefaultState(),F=-1,z=null,x.pop(),x.length>0?(S=x[x.length-1],b.setTextureUnits(S.state.textureUnits),Me===!0&&Nt.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?C=w[w.length-1]:C=null,L!==null&&L.renderEnd()};function _s(A,V,Y,H){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLightProbeGrid)S.pushLightProbeGrid(A);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Wt.intersectsSprite(A)){H&&ee.setFromMatrixPosition(A.matrixWorld).applyMatrix4(me);const Bt=St.update(A),Pt=A.material;Pt.visible&&C.push(A,Bt,Pt,Y,ee.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Wt.intersectsObject(A))){const Bt=St.update(A),Pt=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ee.copy(A.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),ee.copy(Bt.boundingSphere.center)),ee.applyMatrix4(A.matrixWorld).applyMatrix4(me)),Array.isArray(Pt)){const Xt=Bt.groups;for(let Yt=0,ae=Xt.length;Yt<ae;Yt++){const J=Xt[Yt],X=Pt[J.materialIndex];X&&X.visible&&C.push(A,Bt,X,Y,ee.z,J)}}else Pt.visible&&C.push(A,Bt,Pt,Y,ee.z,null)}}const It=A.children;for(let Bt=0,Pt=It.length;Bt<Pt;Bt++)_s(It[Bt],V,Y,H)}function ha(A,V,Y,H){const{opaque:W,transmissive:It,transparent:Bt}=A;S.setupLightsView(Y),Me===!0&&Nt.setGlobalState(P.clippingPlanes,Y),H&&Rt.viewport(q.copy(H)),W.length>0&&ys(W,V,Y),It.length>0&&ys(It,V,Y),Bt.length>0&&ys(Bt,V,Y),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Ms(A,V,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){const X=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new Pn(1,1,{generateMipmaps:!0,type:X?Un:Dn,minFilter:rs,samples:Math.max(4,we.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace})}const It=S.state.transmissionRenderTarget[H.id],Bt=H.viewport||q;It.setSize(Bt.z*P.transmissionResolutionScale,Bt.w*P.transmissionResolutionScale);const Pt=P.getRenderTarget(),Xt=P.getActiveCubeFace(),Yt=P.getActiveMipmapLevel();P.setRenderTarget(It),P.getClearColor(it),vt=P.getClearAlpha(),vt<1&&P.setClearColor(16777215,.5),P.clear(),Ue&&yt.render(Y);const ae=P.toneMapping;P.toneMapping=ci;const J=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),Me===!0&&Nt.setGlobalState(P.clippingPlanes,H),ys(A,Y,H),b.updateMultisampleRenderTarget(It),b.updateRenderTargetMipmap(It),re.has("WEBGL_multisampled_render_to_texture")===!1){let X=!1;for(let j=0,K=V.length;j<K;j++){const Mt=V[j],{object:Z,geometry:_t,material:tt,group:mt}=Mt;if(tt.side===ai&&Z.layers.test(H.layers)){const ht=tt.side;tt.side=Tn,tt.needsUpdate=!0,Yi(Z,Y,H,_t,tt,mt),tt.side=ht,tt.needsUpdate=!0,X=!0}}X===!0&&(b.updateMultisampleRenderTarget(It),b.updateRenderTargetMipmap(It))}P.setRenderTarget(Pt,Xt,Yt),P.setClearColor(it,vt),J!==void 0&&(H.viewport=J),P.toneMapping=ae}function ys(A,V,Y){const H=V.isScene===!0?V.overrideMaterial:null;for(let W=0,It=A.length;W<It;W++){const Bt=A[W],{object:Pt,geometry:Xt,group:Yt}=Bt;let ae=Bt.material;ae.allowOverride===!0&&H!==null&&(ae=H),Pt.layers.test(Y.layers)&&Yi(Pt,V,Y,Xt,ae,Yt)}}function Yi(A,V,Y,H,W,It){A.onBeforeRender(P,V,Y,H,W,It),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(P,V,Y,H,A,It),W.transparent===!0&&W.side===ai&&W.forceSinglePass===!1?(W.side=Tn,W.needsUpdate=!0,P.renderBufferDirect(Y,V,H,W,A,It),W.side=Ei,W.needsUpdate=!0,P.renderBufferDirect(Y,V,H,W,A,It),W.side=ai):P.renderBufferDirect(Y,V,H,W,A,It),A.onAfterRender(P,V,Y,H,W,It)}function Ss(A,V,Y){V.isScene!==!0&&(V=De);const H=R.get(A),W=S.state.lights,It=S.state.shadowsArray,Bt=W.state.version,Pt=wt.getParameters(A,W.state,It,V,Y,S.state.lightProbeGridArray),Xt=wt.getProgramCacheKey(Pt);let Yt=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,H.fog=V.fog;const ae=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=k.get(A.envMap||H.environment,ae),H.envMapRotation=H.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Yt===void 0&&(A.addEventListener("dispose",Ye),Yt=new Map,H.programs=Yt);let J=Yt.get(Xt);if(J!==void 0){if(H.currentProgram===J&&H.lightsStateVersion===Bt)return Be(A,Pt),J}else Pt.uniforms=wt.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Y,Pt),A.onBeforeCompile(Pt,P),J=wt.acquireProgram(Pt,Xt),Yt.set(Xt,J),H.uniforms=Pt.uniforms;const X=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(X.clippingPlanes=Nt.uniform),Be(A,Pt),H.needsLights=yo(A),H.lightsStateVersion=Bt,H.needsLights&&(X.ambientLightColor.value=W.state.ambient,X.lightProbe.value=W.state.probe,X.directionalLights.value=W.state.directional,X.directionalLightShadows.value=W.state.directionalShadow,X.spotLights.value=W.state.spot,X.spotLightShadows.value=W.state.spotShadow,X.rectAreaLights.value=W.state.rectArea,X.ltc_1.value=W.state.rectAreaLTC1,X.ltc_2.value=W.state.rectAreaLTC2,X.pointLights.value=W.state.point,X.pointLightShadows.value=W.state.pointShadow,X.hemisphereLights.value=W.state.hemi,X.directionalShadowMatrix.value=W.state.directionalShadowMatrix,X.spotLightMatrix.value=W.state.spotLightMatrix,X.spotLightMap.value=W.state.spotLightMap,X.pointShadowMatrix.value=W.state.pointShadowMatrix),H.lightProbeGrid=S.state.lightProbeGridArray.length>0,H.currentProgram=J,H.uniformsList=null,J}function ar(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=Wr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Be(A,V){const Y=R.get(A);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function _o(A,V){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;_.setFromMatrixPosition(V.matrixWorld);for(let Y=0,H=A.length;Y<H;Y++){const W=A[Y];if(W.texture!==null&&W.boundingBox.containsPoint(_))return W}return null}function Mo(A,V,Y,H,W){V.isScene!==!0&&(V=De),b.resetTextureUnits();const It=V.fog,Bt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?V.environment:null,Pt=U===null?P.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Se.workingColorSpace,Xt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Yt=k.get(H.envMap||Bt,Xt),ae=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,J=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),X=!!Y.morphAttributes.position,j=!!Y.morphAttributes.normal,K=!!Y.morphAttributes.color;let Mt=ci;H.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Mt=P.toneMapping);const Z=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_t=Z!==void 0?Z.length:0,tt=R.get(H),mt=S.state.lights;if(Me===!0&&(jt===!0||A!==z)){const ue=A===z&&H.id===F;Nt.setState(H,A,ue)}let ht=!1;H.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==mt.state.version||tt.outputColorSpace!==Pt||W.isBatchedMesh&&tt.batching===!1||!W.isBatchedMesh&&tt.batching===!0||W.isBatchedMesh&&tt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&tt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&tt.instancing===!1||!W.isInstancedMesh&&tt.instancing===!0||W.isSkinnedMesh&&tt.skinning===!1||!W.isSkinnedMesh&&tt.skinning===!0||W.isInstancedMesh&&tt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&tt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&tt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&tt.instancingMorph===!1&&W.morphTexture!==null||tt.envMap!==Yt||H.fog===!0&&tt.fog!==It||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==Nt.numPlanes||tt.numIntersection!==Nt.numIntersection)||tt.vertexAlphas!==ae||tt.vertexTangents!==J||tt.morphTargets!==X||tt.morphNormals!==j||tt.morphColors!==K||tt.toneMapping!==Mt||tt.morphTargetsCount!==_t||!!tt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ht=!0):(ht=!0,tt.__version=H.version);let Ht=tt.currentProgram;ht===!0&&(Ht=Ss(H,V,W),L&&H.isNodeMaterial&&L.onUpdateProgram(H,Ht,tt));let qt=!1,oe=!1,ge=!1;const Vt=Ht.getUniforms(),ne=tt.uniforms;if(Rt.useProgram(Ht.program)&&(qt=!0,oe=!0,ge=!0),H.id!==F&&(F=H.id,oe=!0),tt.needsLights){const ue=_o(S.state.lightProbeGridArray,W);tt.lightProbeGrid!==ue&&(tt.lightProbeGrid=ue,oe=!0)}if(qt||z!==A){Rt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Vt.setValue(O,"projectionMatrix",A.projectionMatrix),Vt.setValue(O,"viewMatrix",A.matrixWorldInverse);const Et=Vt.map.cameraPosition;Et!==void 0&&Et.setValue(O,Jt.setFromMatrixPosition(A.matrixWorld)),we.logarithmicDepthBuffer&&Vt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Vt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,oe=!0,ge=!0)}if(tt.needsLights&&(mt.state.directionalShadowMap.length>0&&Vt.setValue(O,"directionalShadowMap",mt.state.directionalShadowMap,b),mt.state.spotShadowMap.length>0&&Vt.setValue(O,"spotShadowMap",mt.state.spotShadowMap,b),mt.state.pointShadowMap.length>0&&Vt.setValue(O,"pointShadowMap",mt.state.pointShadowMap,b)),W.isSkinnedMesh){Vt.setOptional(O,W,"bindMatrix"),Vt.setOptional(O,W,"bindMatrixInverse");const ue=W.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),Vt.setValue(O,"boneTexture",ue.boneTexture,b))}W.isBatchedMesh&&(Vt.setOptional(O,W,"batchingTexture"),Vt.setValue(O,"batchingTexture",W._matricesTexture,b),Vt.setOptional(O,W,"batchingIdTexture"),Vt.setValue(O,"batchingIdTexture",W._indirectTexture,b),Vt.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&Vt.setValue(O,"batchingColorTexture",W._colorsTexture,b));const Ie=Y.morphAttributes;if((Ie.position!==void 0||Ie.normal!==void 0||Ie.color!==void 0)&&se.update(W,Y,Ht),(oe||tt.receiveShadow!==W.receiveShadow)&&(tt.receiveShadow=W.receiveShadow,Vt.setValue(O,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&V.environment!==null&&(ne.envMapIntensity.value=V.environmentIntensity),ne.dfgLUT!==void 0&&(ne.dfgLUT.value=Zv()),oe){if(Vt.setValue(O,"toneMappingExposure",P.toneMappingExposure),tt.needsLights&&kn(ne,ge),It&&H.fog===!0&&nt.refreshFogUniforms(ne,It),nt.refreshMaterialUniforms(ne,H,zt,Lt,S.state.transmissionRenderTarget[A.id]),tt.needsLights&&tt.lightProbeGrid){const ue=tt.lightProbeGrid;ne.probesSH.value=ue.texture,ne.probesMin.value.copy(ue.boundingBox.min),ne.probesMax.value.copy(ue.boundingBox.max),ne.probesResolution.value.copy(ue.resolution)}Wr.upload(O,ar(tt),ne,b)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Wr.upload(O,ar(tt),ne,b),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Vt.setValue(O,"center",W.center),Vt.setValue(O,"modelViewMatrix",W.modelViewMatrix),Vt.setValue(O,"normalMatrix",W.normalMatrix),Vt.setValue(O,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const ue=H.uniformsGroups;for(let Et=0,Kt=ue.length;Et<Kt;Et++){const be=ue[Et];st.update(be,Ht),st.bind(be,Ht)}}return Ht}function kn(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function yo(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(A,V,Y){const H=R.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),R.get(A.texture).__webglTexture=V,R.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const Y=R.get(A);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0};const $i=O.createFramebuffer();this.setRenderTarget=function(A,V=0,Y=0){U=A,B=V,G=Y;let H=null,W=!1,It=!1;if(A){const Pt=R.get(A);if(Pt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(O.FRAMEBUFFER,Pt.__webglFramebuffer),q.copy(A.viewport),Q.copy(A.scissor),et=A.scissorTest,Rt.viewport(q),Rt.scissor(Q),Rt.setScissorTest(et),F=-1;return}else if(Pt.__webglFramebuffer===void 0)b.setupRenderTarget(A);else if(Pt.__hasExternalTextures)b.rebindTextures(A,R.get(A.texture).__webglTexture,R.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ae=A.depthTexture;if(Pt.__boundDepthTexture!==ae){if(ae!==null&&R.has(ae)&&(A.width!==ae.image.width||A.height!==ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(A)}}const Xt=A.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(It=!0);const Yt=R.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Yt[V])?H=Yt[V][Y]:H=Yt[V],W=!0):A.samples>0&&b.useMultisampledRTT(A)===!1?H=R.get(A).__webglMultisampledFramebuffer:Array.isArray(Yt)?H=Yt[Y]:H=Yt,q.copy(A.viewport),Q.copy(A.scissor),et=A.scissorTest}else q.copy(ut).multiplyScalar(zt).floor(),Q.copy(Gt).multiplyScalar(zt).floor(),et=Ot;if(Y!==0&&(H=$i),Rt.bindFramebuffer(O.FRAMEBUFFER,H)&&Rt.drawBuffers(A,H),Rt.viewport(q),Rt.scissor(Q),Rt.setScissorTest(et),W){const Pt=R.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pt.__webglTexture,Y)}else if(It){const Pt=V;for(let Xt=0;Xt<A.textures.length;Xt++){const Yt=R.get(A.textures[Xt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Xt,Yt.__webglTexture,Y,Pt)}}else if(A!==null&&Y!==0){const Pt=R.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pt.__webglTexture,Y)}F=-1},this.readRenderTargetPixels=function(A,V,Y,H,W,It,Bt,Pt=0){if(!(A&&A.isWebGLRenderTarget)){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=R.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Bt!==void 0&&(Xt=Xt[Bt]),Xt){Rt.bindFramebuffer(O.FRAMEBUFFER,Xt);try{const Yt=A.textures[Pt],ae=Yt.format,J=Yt.type;if(A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Pt),!we.textureFormatReadable(ae)){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(J)){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-H&&Y>=0&&Y<=A.height-W&&O.readPixels(V,Y,H,W,N.convert(ae),N.convert(J),It)}finally{const Yt=U!==null?R.get(U).__webglFramebuffer:null;Rt.bindFramebuffer(O.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(A,V,Y,H,W,It,Bt,Pt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=R.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Bt!==void 0&&(Xt=Xt[Bt]),Xt)if(V>=0&&V<=A.width-H&&Y>=0&&Y<=A.height-W){Rt.bindFramebuffer(O.FRAMEBUFFER,Xt);const Yt=A.textures[Pt],ae=Yt.format,J=Yt.type;if(A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Pt),!we.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(J))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const X=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,X),O.bufferData(O.PIXEL_PACK_BUFFER,It.byteLength,O.STREAM_READ),O.readPixels(V,Y,H,W,N.convert(ae),N.convert(J),0);const j=U!==null?R.get(U).__webglFramebuffer:null;Rt.bindFramebuffer(O.FRAMEBUFFER,j);const K=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Qf(O,K,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,X),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,It),O.deleteBuffer(X),O.deleteSync(K),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,Y=0){const H=Math.pow(2,-Y),W=Math.floor(A.image.width*H),It=Math.floor(A.image.height*H),Bt=V!==null?V.x:0,Pt=V!==null?V.y:0;b.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Bt,Pt,W,It),Rt.unbindTexture()};const Zi=O.createFramebuffer(),Ii=O.createFramebuffer();this.copyTextureToTexture=function(A,V,Y=null,H=null,W=0,It=0){let Bt,Pt,Xt,Yt,ae,J,X,j,K;const Mt=A.isCompressedTexture?A.mipmaps[It]:A.image;if(Y!==null)Bt=Y.max.x-Y.min.x,Pt=Y.max.y-Y.min.y,Xt=Y.isBox3?Y.max.z-Y.min.z:1,Yt=Y.min.x,ae=Y.min.y,J=Y.isBox3?Y.min.z:0;else{const ne=Math.pow(2,-W);Bt=Math.floor(Mt.width*ne),Pt=Math.floor(Mt.height*ne),A.isDataArrayTexture?Xt=Mt.depth:A.isData3DTexture?Xt=Math.floor(Mt.depth*ne):Xt=1,Yt=0,ae=0,J=0}H!==null?(X=H.x,j=H.y,K=H.z):(X=0,j=0,K=0);const Z=N.convert(V.format),_t=N.convert(V.type);let tt;V.isData3DTexture?(b.setTexture3D(V,0),tt=O.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(b.setTexture2DArray(V,0),tt=O.TEXTURE_2D_ARRAY):(b.setTexture2D(V,0),tt=O.TEXTURE_2D),Rt.activeTexture(O.TEXTURE0),Rt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,V.flipY),Rt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Rt.pixelStorei(O.UNPACK_ALIGNMENT,V.unpackAlignment);const mt=Rt.getParameter(O.UNPACK_ROW_LENGTH),ht=Rt.getParameter(O.UNPACK_IMAGE_HEIGHT),Ht=Rt.getParameter(O.UNPACK_SKIP_PIXELS),qt=Rt.getParameter(O.UNPACK_SKIP_ROWS),oe=Rt.getParameter(O.UNPACK_SKIP_IMAGES);Rt.pixelStorei(O.UNPACK_ROW_LENGTH,Mt.width),Rt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Mt.height),Rt.pixelStorei(O.UNPACK_SKIP_PIXELS,Yt),Rt.pixelStorei(O.UNPACK_SKIP_ROWS,ae),Rt.pixelStorei(O.UNPACK_SKIP_IMAGES,J);const ge=A.isDataArrayTexture||A.isData3DTexture,Vt=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const ne=R.get(A),Ie=R.get(V),ue=R.get(ne.__renderTarget),Et=R.get(Ie.__renderTarget);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,ue.__webglFramebuffer),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Kt=0;Kt<Xt;Kt++)ge&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,R.get(A).__webglTexture,W,J+Kt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,R.get(V).__webglTexture,It,K+Kt)),O.blitFramebuffer(Yt,ae,Bt,Pt,X,j,Bt,Pt,O.DEPTH_BUFFER_BIT,O.NEAREST);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||R.has(A)){const ne=R.get(A),Ie=R.get(V);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,Zi),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ii);for(let ue=0;ue<Xt;ue++)ge?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ne.__webglTexture,W,J+ue):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ne.__webglTexture,W),Vt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ie.__webglTexture,It,K+ue):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ie.__webglTexture,It),W!==0?O.blitFramebuffer(Yt,ae,Bt,Pt,X,j,Bt,Pt,O.COLOR_BUFFER_BIT,O.NEAREST):Vt?O.copyTexSubImage3D(tt,It,X,j,K+ue,Yt,ae,Bt,Pt):O.copyTexSubImage2D(tt,It,X,j,Yt,ae,Bt,Pt);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Vt?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(tt,It,X,j,K,Bt,Pt,Xt,Z,_t,Mt.data):V.isCompressedArrayTexture?O.compressedTexSubImage3D(tt,It,X,j,K,Bt,Pt,Xt,Z,Mt.data):O.texSubImage3D(tt,It,X,j,K,Bt,Pt,Xt,Z,_t,Mt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,It,X,j,Bt,Pt,Z,_t,Mt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,It,X,j,Mt.width,Mt.height,Z,Mt.data):O.texSubImage2D(O.TEXTURE_2D,It,X,j,Bt,Pt,Z,_t,Mt);Rt.pixelStorei(O.UNPACK_ROW_LENGTH,mt),Rt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ht),Rt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ht),Rt.pixelStorei(O.UNPACK_SKIP_ROWS,qt),Rt.pixelStorei(O.UNPACK_SKIP_IMAGES,oe),It===0&&V.generateMipmaps&&O.generateMipmap(tt),Rt.unbindTexture()},this.initRenderTarget=function(A){R.get(A).__webglFramebuffer===void 0&&b.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?b.setTextureCube(A,0):A.isData3DTexture?b.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?b.setTexture2DArray(A,0):b.setTexture2D(A,0),Rt.unbindTexture()},this.resetState=function(){B=0,G=0,U=null,Rt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}}const Xr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class sa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Jv=new Jc(-1,1,1,-1,0,1);class jv extends sn{constructor(){super(),this.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ge([0,2,0,0,2,0],2))}}const Qv=new jv;class jc{constructor(t){this._mesh=new at(Qv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Jv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Rd extends sa{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof on?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ka.clone(t.uniforms),this.material=new on({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new jc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Au extends sa{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class t_ extends sa{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class e_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Ct);this._width=n.width,this._height=n.height,e=new Pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rd(Xr),this.copyPass.material.blending=li,this.timer=new Qp}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Au!==void 0&&(r instanceof Au?n=!0:r instanceof t_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class n_ extends sa{constructor(t,e,n=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new te}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const i_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Qs extends sa{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Ct(t.x,t.y):new Ct(256,256),this.clearColor=new te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Pn(a,r,{type:Un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Pn(a,r,{type:Un});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Pn(a,r,{type:Un});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}const o=i_;this.highPassUniforms=Ka.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ct(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ka.clone(Xr.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:Xr.vertexShader,fragmentShader:Xr.fragmentShader,premultipliedAlpha:!0,blending:yi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new te,this._oldClearAlpha=1,this._basic=new Yn,this._fsQuad=new jc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Ct(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Qs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Qs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new on({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ct(.5,.5)},direction:{value:new Ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new on({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Qs.BlurDirectionX=new Ct(1,0);Qs.BlurDirectionY=new Ct(0,1);const s_={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ct(1/1024,1/512)}},vertexShader:`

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

		}`},Fr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class a_ extends sa{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ka.clone(Fr.uniforms),this.material=new vd({name:Fr.name,uniforms:this.uniforms,vertexShader:Fr.vertexShader,fragmentShader:Fr.fragmentShader}),this._fsQuad=new jc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Se.getTransfer(this._outputColorSpace)===Fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ec?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Rc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Pc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Cc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class r_ extends ad{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new Qt;t.deleteAttribute("uv");const e=new Pe({side:Tn}),n=new Pe,i=new Kc(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const a=new at(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new ud(t,n,6),o=new je;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);const l=new at(t,ks(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new at(t,ks(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new at(t,ks(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new at(t,ks(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const d=new at(t,ks(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new at(t,ks(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ks(s){return new Wp({color:0,emissive:16777215,emissiveIntensity:s})}function _n(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ln(s,t){const e=_n(t),n=s-1,i=new Float32Array(s*s);for(let a=0;a<i.length;a++)i[a]=e();return(a,r,o=5,l=4)=>{let c=0,h=.5,u=0,d=l;for(let f=0;f<o;f++){let g=a*d,y=r*d;g-=Math.floor(g/s)*s,y-=Math.floor(y/s)*s;const p=g|0,m=y|0,v=g-p,T=y-m,_=v*v*(3-2*v),C=T*T*(3-2*T),S=p&n,w=(m&n)*s,x=p+1&n,E=(m+1&n)*s,P=i[w+S],I=i[w+x],L=i[E+S],B=i[E+x];c+=((P+(I-P)*_)*(1-C)+(L+(B-L)*_)*C)*h,u+=h,h*=.5,d*=2}return c/u}}function wn(s,t,e=5,n=4,i=1,a=1,r=0,o=0){const l=new Float32Array(s*s),c=1/s;for(let h=0;h<s;h++){const u=h*c*a+o,d=h*s;for(let f=0;f<s;f++)l[d+f]=t(f*c*i+r,u,e,n)}return l}function _e(s,t=!0,e=1,n=1){const i=new Xi(s);return i.wrapS=Xa,i.wrapT=Xa,i.repeat.set(e,n),i.anisotropy=8,i.colorSpace=t?rn:Mi,i.needsUpdate=!0,i}function qi(s,t=2.6){const e=s.width,n=s.height,a=s.getContext("2d").getImageData(0,0,e,n).data,r=document.createElement("canvas");r.width=e,r.height=n;const o=r.getContext("2d"),l=o.createImageData(e,n),c=l.data,h=t/255;for(let u=0;u<n;u++){const d=(u===0?n-1:u-1)*e,f=u*e,g=(u===n-1?0:u+1)*e;for(let y=0;y<e;y++){const p=y===0?e-1:y-1,m=y===e-1?0:y+1,v=a[d+p<<2],T=a[d+y<<2],_=a[d+m<<2],C=a[f+p<<2],S=a[f+m<<2],w=a[g+p<<2],x=a[g+y<<2],E=a[g+m<<2];let P=-(_+2*S+E-(v+2*C+w))*h,I=(w+2*x+E-(v+2*T+_))*h;const L=1/Math.sqrt(P*P+I*I+1);P*=L,I*=L;const B=f+y<<2;c[B]=P*127.5+127.5|0,c[B+1]=I*127.5+127.5|0,c[B+2]=L*127.5+127.5|0,c[B+3]=255}}return o.putImageData(l,0,0),r}function Qc(s,t,e,n,i,a,r=.55){const o=(l,c,h,u,d,f,g)=>{const p=Math.max(8,Math.floor(u/2.6)),m=[];let v=l,T=c,_=h,C=(i()-.5)*.08;for(let S=0;S<=p;S++){const w=S/p;m.push({x:v,y:T,w:Math.max(.25,d*Math.pow(1-w,1.35)),t:w}),C+=(i()-.5)*.05,C*=.92;const x=i()<.045?(i()-.5)*.72:(i()-.5)*.22;_+=C+x,v+=Math.cos(_)*(2.6*(.75+i()*.55)),T+=Math.sin(_)*(2.6*(.75+i()*.55)),g===0&&w>.16&&w<.72&&i()<.018&&o(v,T,_+(i()<.5?1:-1)*(.35+i()*.55),u*(.25+i()*.3),Math.max(.45,d*(1-w)*.72),f*.78,1)}s.save(),s.lineCap="round",s.lineJoin="round";for(let S=0;S<m.length-1;S++){const w=m[S],x=m[S+1],E=Math.sin((1-w.t)*Math.PI*.5);s.strokeStyle=`rgba(18, 17, 15, ${(.22*E).toFixed(3)})`,s.lineWidth=w.w*2.2+.6,s.beginPath(),s.moveTo(w.x,w.y),s.lineTo(x.x,x.y),s.stroke()}s.restore(),s.save(),s.lineCap="round",s.lineJoin="round";for(let S=0;S<m.length-1;S++){const w=m[S],x=m[S+1],E=Math.pow(1-w.t,.7),P=.65+.35*Math.sin(S*.7+g*3);s.strokeStyle=`rgba(26, 24, 20, ${(f*E*P).toFixed(3)})`,s.lineWidth=w.w,s.beginPath(),s.moveTo(w.x,w.y),s.lineTo(x.x,x.y),s.stroke()}s.restore(),t.save(),t.lineCap="round",t.lineJoin="round";for(let S=0;S<m.length-1;S++){const w=m[S],x=m[S+1],E=1-w.t;t.strokeStyle=`rgba(18, 18, 18, ${(.72*E).toFixed(3)})`,t.lineWidth=Math.max(.5,w.w*1.05),t.beginPath(),t.moveTo(w.x,w.y),t.lineTo(x.x,x.y),t.stroke()}t.restore()};for(let l=0;l<a;l++){const c=l%3,h=c===0?i()<.5?512:8:i()*e,u=c===1?i()<.5?512:8:i()*n*.85,d=c===0?(h<e*.5?0:Math.PI)+(i()-.5)*1.1:Math.PI*.5+(i()-.5)*1.2;o(h,u,d,120+i()*210,1.35+i()*1.25,.36+i()*r,0)}}function He(s,t,e,n,i,a,r,o,l,c=1){s.save();for(let h=0;h<i;h++){const u=n()*t,d=n()*e,f=18+n()*(t*.12),g=(24+n()*(e*.2))*c,y=Math.max(f,g),p=s.createRadialGradient(u,d,2,u,d,y);p.addColorStop(0,`rgba(${a},${r},${o},${(.14+n()*l).toFixed(3)})`),p.addColorStop(.58,`rgba(${a},${r},${o},${(n()*l*.42).toFixed(3)})`),p.addColorStop(1,`rgba(${a},${r},${o},0)`),s.fillStyle=p,s.save(),s.translate(u,d),s.scale(f/y,g/y),s.beginPath(),s.arc(0,0,y,0,Math.PI*2),s.fill(),s.restore()}s.restore()}function En(s,t,e,n){const i=e|0,a=n|0,r=e-i,o=n-a,l=t-1,c=i+1&l,h=(a+1&l)*t,u=(a&l)*t,d=s[u+(i&l)],f=s[u+c],g=s[h+(i&l)],y=s[h+c];return d+(f-d)*r+(g+(y-g)*r-(d+(f-d)*r))*o}const ll=new Map;function Qe(s,t){return ll.has(s)||ll.set(s,t()),ll.get(s)}function th(){return Qe("walls",o_)}function o_(){const t=_n(4041),e=ln(128,1337),n=ln(128,9913),i=ln(64,3307),a=wn(256,e,5,4),r=wn(256,n,4,16),o=wn(256,i,4,5,1,1,.17,.09),l=document.createElement("canvas"),c=document.createElement("canvas"),h=document.createElement("canvas");l.width=c.width=h.width=1024,l.height=c.height=h.height=1024;const u=l.getContext("2d"),d=c.getContext("2d"),f=h.getContext("2d"),g=u.createImageData(1024,1024),y=d.createImageData(1024,1024),p=f.createImageData(1024,1024);for(let U=0;U<1024;U++){const F=U/1024,z=F>.565,q=F>.548&&F<=.565,Q=F>.92,et=U*.25;for(let it=0;it<1024;it++){const vt=it*.25,dt=En(a,256,vt,et),Lt=En(r,256,vt,et),zt=En(o,256,vt,et),$=Math.sin(it*12.9898+U*78.233)*43758.5453%1,ft=($-Math.floor($))*2-1,ut=(U*1024+it)*4,Gt=.72+.36*dt;let Ot=(44+dt*24+Lt*14+ft*4)*Gt,Wt=(44+dt*23+Lt*13+ft*4)*Gt,Me=(41+dt*20+Lt*11+ft*3)*Gt,jt=132+dt*72+Lt*36+ft*10,me=218+dt*24-Lt*14;if(q)zt>.32&&(Ot=30+Lt*12+ft*3,Wt=29+Lt*11+ft*3,Me=26+Lt*10+ft*2,jt=158+Lt*22,me=165+Lt*34);else if(z&&!Q){const re=zt,we=re>=.34&&re<.375;re<.34||F>.85&&dt<.56?(Ot*=.68,Wt*=.68,Me*=.7,jt=90+Lt*42+ft*12,me=238):(Ot=(36+dt*18+Lt*10+ft*3)*Gt,Wt=(42+dt*19+Lt*11+ft*3)*Gt,Me=(36+dt*15+Lt*9+ft*2)*Gt,jt=178+Lt*22+ft*4,me=128+dt*48+(re<.42?32:0),we&&(Ot+=13,Wt+=12,Me+=10,jt+=26))}else Q&&(Ot*=.55,Wt*=.54,Me*=.52,me=232);const Jt=Math.min(1,F/.2),ee=Math.min(1,(1-F)/.24),De=.42+.58*Math.min(Jt,ee);Ot*=De,Wt*=De,Me*=De;const Ue=Math.min(it%512,512-it%512),Ce=Math.min(U%512,512-U%512);if(Ue<6||F<.55&&Ce<4){const re=Math.min(Ue/6,Ce/4),we=.42+.58*re;Ot*=we,Wt*=we,Me*=we,jt*=.35+.65*re,me=244}g.data[ut]=Math.max(0,Math.min(255,Ot)),g.data[ut+1]=Math.max(0,Math.min(255,Wt)),g.data[ut+2]=Math.max(0,Math.min(255,Me)),g.data[ut+3]=255;const O=Math.max(0,Math.min(255,jt));y.data[ut]=y.data[ut+1]=y.data[ut+2]=O,y.data[ut+3]=255;const qe=Math.max(0,Math.min(255,me));p.data[ut]=p.data[ut+1]=p.data[ut+2]=qe,p.data[ut+3]=255}}u.putImageData(g,0,0),d.putImageData(y,0,0),f.putImageData(p,0,0);const m=[[128,190],[384,190],[640,190],[896,190],[128,440],[384,440],[640,440],[896,440],[128,720],[384,720],[640,720],[896,720],[256,315],[768,315],[256,865],[768,865]];for(let U=0;U<m.length;U++){const[F,z]=m[U],q=t()*Math.PI,Q=U%3===0,et=u.createRadialGradient(F,z,3,F,z,19);et.addColorStop(0,"rgba(58, 30, 16, 0.58)"),et.addColorStop(.55,"rgba(66, 36, 18, 0.24)"),et.addColorStop(1,"rgba(66, 36, 18, 0)"),u.fillStyle=et,u.beginPath(),u.arc(F,z,19,0,Math.PI*2),u.fill();const it=u.createLinearGradient(0,z+4,0,z+58+t()*34);it.addColorStop(0,"rgba(62, 32, 16, 0.42)"),it.addColorStop(1,"rgba(62, 32, 16, 0)"),u.fillStyle=it,u.fillRect(F-2.5,z+4,5,58+t()*34),u.fillStyle="rgba(10, 9, 8, 0.72)",u.beginPath(),u.arc(F+1.5,z+2.2,9.5,0,Math.PI*2),u.fill();const vt=u.createLinearGradient(F-8,z-8,F+8,z+8);if(vt.addColorStop(0,"#3e3b36"),vt.addColorStop(.5,"#2b2925"),vt.addColorStop(1,"#1a1917"),u.fillStyle=vt,u.beginPath(),u.arc(F,z,8.8,0,Math.PI*2),u.fill(),f.fillStyle="rgb(188, 188, 188)",f.beginPath(),f.arc(F,z,8.8,0,Math.PI*2),f.fill(),d.fillStyle="rgb(200, 200, 200)",d.beginPath(),d.arc(F,z,9,0,Math.PI*2),d.fill(),u.save(),u.translate(F,z),u.rotate(q),d.save(),d.translate(F,z),d.rotate(q),Q){u.fillStyle="#383530",u.beginPath();for(let dt=0;dt<6;dt++){const Lt=dt/6*Math.PI*2;dt===0?u.moveTo(Math.cos(Lt)*5.8,Math.sin(Lt)*5.8):u.lineTo(Math.cos(Lt)*5.8,Math.sin(Lt)*5.8)}u.closePath(),u.fill(),u.strokeStyle="rgba(18, 16, 14, 0.75)",u.lineWidth=1,u.stroke(),d.fillStyle="rgb(225, 225, 225)",d.beginPath();for(let dt=0;dt<6;dt++){const Lt=dt/6*Math.PI*2;dt===0?d.moveTo(Math.cos(Lt)*5.8,Math.sin(Lt)*5.8):d.lineTo(Math.cos(Lt)*5.8,Math.sin(Lt)*5.8)}d.closePath(),d.fill()}else{const dt=u.createRadialGradient(-1.5,-1.5,.5,0,0,6);dt.addColorStop(0,"#4a4741"),dt.addColorStop(1,"#201e1c"),u.fillStyle=dt,u.beginPath(),u.arc(0,0,5.8,0,Math.PI*2),u.fill(),d.fillStyle="rgb(222, 222, 222)",d.beginPath(),d.arc(0,0,5.8,0,Math.PI*2),d.fill(),u.fillStyle="rgba(14, 13, 12, 0.9)",d.fillStyle="rgb(28, 28, 28)",u.fillRect(-4.6,-1,9.2,2),d.fillRect(-4.6,-1,9.2,2),U%2===0&&(u.fillRect(-1,-4.6,2,9.2),d.fillRect(-1,-4.6,2,9.2))}u.restore(),d.restore()}He(u,1024,1024,t,24,22,20,17,.32,1.5),He(u,1024,1024,t,14,68,38,18,.22,1.7),He(u,1024,1024,t,12,28,38,25,.24,1.2),He(u,1024,1024,t,10,132,128,118,.13,1.3),He(f,1024,1024,t,16,48,48,48,.42,1.4),Qc(u,d,1024,1024,t,3,.46);const v=qi(c,3.1),T=new Pe({map:_e(l,!0,1,1),normalMap:_e(v,!1,1,1),normalScale:new Ct(1.05,1.05),roughnessMap:_e(h,!1,1,1),roughness:.94,metalness:.04}),_=document.createElement("canvas");_.width=_.height=1024;const C=_.getContext("2d");C.drawImage(l,0,0);const S=document.createElement("canvas");S.width=S.height=1024;const w=S.getContext("2d");w.save(),w.translate(1024*.5,1024*.36),w.rotate(-.022),w.fillStyle="rgba(148, 132, 92, 0.72)",w.font='bold 112px "Courier New", Consolas, monospace',w.textAlign="center",w.textBaseline="middle",w.fillText("Б-4",0,-18),w.fillStyle="rgba(132, 122, 102, 0.65)",w.font='bold 38px "Courier New", Consolas, monospace',w.fillText("сек. II",0,56),w.fillStyle="rgba(118, 52, 42, 0.58)",w.fillRect(-130,22,260,7),w.globalCompositeOperation="destination-out",w.fillStyle="rgba(0,0,0,1)",w.fillRect(-122,-78,8,140),w.fillRect(-52,-78,7,140),w.fillRect(36,-78,8,140),w.fillRect(102,-78,6,140),w.fillRect(-170,-24,340,5);for(let U=0;U<650;U++){const F=(t()-.5)*340,z=(t()-.5)*180,q=1+t()*5.5;w.globalAlpha=.25+t()*.65,w.beginPath(),w.arc(F,z,q,0,Math.PI*2),w.fill()}w.restore(),w.save();for(const U of[-88,-14,62]){const F=w.createLinearGradient(0,378.88,0,491.52);F.addColorStop(0,"rgba(130, 114, 78, 0.32)"),F.addColorStop(1,"rgba(130, 114, 78, 0)"),w.fillStyle=F,w.fillRect(1024*.5+U,1024*.37,3+t()*4,1024*.11)}w.restore(),C.save(),C.globalAlpha=.54,C.drawImage(S,0,0),C.restore(),He(C,1024,1024,t,8,22,20,17,.28,1.4);const x=new Pe({map:_e(_,!0,1,1),normalMap:T.normalMap,normalScale:T.normalScale,roughnessMap:T.roughnessMap,roughness:.94,metalness:.04}),E=document.createElement("canvas");E.width=E.height=1024;const P=E.getContext("2d");P.save(),P.translate(1024,0),P.scale(-1,1),P.drawImage(l,0,0),P.restore(),He(P,1024,1024,t,18,28,30,26,.34,1.3),He(P,1024,1024,t,10,20,18,16,.32,1.6);const I=new Pe({map:_e(E,!0,1,1),normalMap:T.normalMap,normalScale:T.normalScale,roughnessMap:T.roughnessMap,roughness:.94,metalness:.04}),L=document.createElement("canvas");L.width=L.height=1024;const B=L.getContext("2d");B.drawImage(l,0,0),B.fillStyle="rgba(30, 34, 29, 0.82)",B.fillRect(0,1024*.568,1024,1024*.35),He(B,1024,1024,t,24,34,38,32,.28,1.4),He(B,1024,1024,t,14,16,15,13,.36,1.2);const G=new Pe({map:_e(L,!0,1,1),normalMap:T.normalMap,normalScale:T.normalScale,roughnessMap:T.roughnessMap,roughness:.94,metalness:.04});return{wallMat:T,wallAltMat:I,wallCleanMat:G,wallStencilMat:x}}function Pd(){return Qe("floor",l_)}function l_(){const t=_n(7719),e=ln(128,2203),n=ln(128,5501),i=wn(256,e,5,4),a=wn(256,n,4,18),r=wn(256,e,4,4,.85,.85,.4,.2),o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");o.width=l.width=c.width=1024,o.height=l.height=c.height=1024;const h=o.getContext("2d"),u=l.getContext("2d"),d=c.getContext("2d"),f=h.createImageData(1024,1024),g=u.createImageData(1024,1024),y=d.createImageData(1024,1024),p=256;for(let v=0;v<1024;v++){const T=v/p|0,_=v%p,C=Math.min(_,p-_),S=v*.25;for(let w=0;w<1024;w++){const x=w*.25,E=En(i,256,x,S),P=En(a,256,x,S),I=En(r,256,x,S),L=Math.sin(w*19.19+v*47.73)*28411.13%1,B=(L-Math.floor(L))*2-1,U=((w/p|0)*17+T*31)%21-10,F=w%p,z=Math.min(F,p-F,C),q=z<7,Q=z>=7&&z<13,et=(v*1024+w)*4;let it=56+E*30+P*18+U*1.15+B*4,vt=55+E*28+P*16+U*.95+B*4,dt=50+E*24+P*14+U*.75+B*3,Lt=162+E*48+P*32+B*9,zt=152+E*64-P*22;if(I<.36){const $=(.36-I)/.36;it*=1-$*.36,vt*=1-$*.34,dt*=1-$*.32,zt=24+(1-$)*95}if(Q){const $=(z-7)/6;Lt*=.65+.35*$,it*=.82+.18*$,vt*=.82+.18*$,dt*=.82+.18*$}q&&(it=18+P*18,vt=17+P*16,dt=15+P*14,Lt=26+P*24,zt=242),f.data[et]=Math.max(0,Math.min(255,it)),f.data[et+1]=Math.max(0,Math.min(255,vt)),f.data[et+2]=Math.max(0,Math.min(255,dt)),f.data[et+3]=255,g.data[et]=g.data[et+1]=g.data[et+2]=Math.max(0,Math.min(255,Lt)),g.data[et+3]=255,y.data[et]=y.data[et+1]=y.data[et+2]=Math.max(0,Math.min(255,zt)),y.data[et+3]=255}}h.putImageData(f,0,0),u.putImageData(g,0,0),d.putImageData(y,0,0);for(let v=0;v<420;v++){const T=t()*1024,_=t()*1024,C=1+t()*3.2,S=35+Math.floor(t()*55);h.fillStyle=`rgb(${S},${S-2},${S-5})`,h.beginPath(),h.arc(T,_,C,0,Math.PI*2),h.fill(),u.fillStyle="rgb(245,245,245)",u.beginPath(),u.arc(T,_,C,0,Math.PI*2),u.fill()}He(h,1024,1024,t,22,18,16,14,.36,.9),He(h,1024,1024,t,10,64,34,18,.24,1),Qc(h,u,1024,1024,t,4,.44);const m=qi(l,3.3);return new Pe({map:_e(o,!0,1,1),normalMap:_e(m,!1,1,1),normalScale:new Ct(1,1),roughnessMap:_e(c,!1,1,1),roughness:.88,metalness:.16})}function Id(){return Qe("ceiling",c_)}function c_(){const t=_n(9081),e=ln(128,6103),n=ln(128,1117),i=wn(128,e,4,4),a=wn(128,n,4,18),r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas");r.width=o.width=l.width=512,r.height=o.height=l.height=512;const c=r.getContext("2d"),h=o.getContext("2d"),u=l.getContext("2d"),d=c.createImageData(512,512),f=h.createImageData(512,512),g=u.createImageData(512,512),y=128;for(let p=0;p<512;p++){const m=p%y,v=p*.25,T=p/y|0;for(let _=0;_<512;_++){const C=_%y,S=_*.25,w=_/y|0,x=En(i,128,S,v),E=En(a,128,S,v),P=Math.sin(_*17.3+p*53.7)*24113.19%1,I=(P-Math.floor(P))*2-1,L=(w*13+T*29)%15-7,B=Math.min(C,y-C,m,y-m),G=B<5,U=B>=5&&B<8,F=(p*512+_)*4,z=I>.62?-14:0;let q=46+x*24+E*14+L+z,Q=45+x*22+E*13+L+z,et=41+x*19+E*11+L*.8+z,it=152+E*42+z*3,vt=228+x*20;U?(q*=.72,Q*=.72,et*=.72,it=92):G&&(q=26+E*10,Q=26+E*9,et=24+E*9,it=180,vt=212+E*18),d.data[F]=Math.max(0,Math.min(255,q)),d.data[F+1]=Math.max(0,Math.min(255,Q)),d.data[F+2]=Math.max(0,Math.min(255,et)),d.data[F+3]=255,f.data[F]=f.data[F+1]=f.data[F+2]=Math.max(0,Math.min(255,it)),f.data[F+3]=255,g.data[F]=g.data[F+1]=g.data[F+2]=Math.max(0,Math.min(255,vt)),g.data[F+3]=255}}c.putImageData(d,0,0),h.putImageData(f,0,0),u.putImageData(g,0,0);for(let p=0;p<8;p++){const m=t()*512,v=t()*512,T=28+t()*68,_=c.createRadialGradient(m,v,6,m,v,T);_.addColorStop(0,"rgba(34, 24, 14, 0.36)"),_.addColorStop(.75,"rgba(54, 38, 22, 0.24)"),_.addColorStop(.92,"rgba(66, 48, 28, 0.38)"),_.addColorStop(1,"rgba(66, 48, 28, 0)"),c.fillStyle=_,c.beginPath(),c.arc(m,v,T,0,Math.PI*2),c.fill()}return He(c,512,512,t,18,14,13,12,.38,1),Qc(c,h,512,512,t,2,.36),new Pe({map:_e(r,!0,1,1),normalMap:_e(qi(o,2.5),!1,1,1),normalScale:new Ct(.95,.95),roughnessMap:_e(l,!1,1,1),roughness:.94,metalness:.04,envMapIntensity:.14})}function Ld(){return Qe("lampHousing",()=>{const e=_n(4813),n=ln(64,4801),i=wn(128,n,4,5),a=document.createElement("canvas"),r=document.createElement("canvas"),o=document.createElement("canvas");a.width=r.width=o.width=512,a.height=r.height=o.height=256;const l=a.getContext("2d"),c=r.getContext("2d"),h=o.getContext("2d"),u=l.createImageData(512,256),d=c.createImageData(512,256),f=h.createImageData(512,256);for(let g=0;g<256;g++){const y=g/256*128,p=g/256,m=Math.max(0,1-Math.min(p,1-p)/.18);for(let v=0;v<512;v++){const T=v/512*128,_=En(i,128,T,y),C=v/512,S=Math.max(0,1-Math.min(C,1-C)/.22),w=_+m*.4>.78;let x=64+_*24-S*26,E=65+_*23-S*28,P=60+_*20-S*28,I=160+_*35,L=110+_*48+S*65;w&&(x=66+_*28,E=34+_*16,P=20+_*10,I=120+_*30,L=215);const B=(g*512+v)*4;u.data[B]=Math.max(0,Math.min(255,x)),u.data[B+1]=Math.max(0,Math.min(255,E)),u.data[B+2]=Math.max(0,Math.min(255,P)),u.data[B+3]=255,d.data[B]=d.data[B+1]=d.data[B+2]=Math.min(255,I),d.data[B+3]=255,f.data[B]=f.data[B+1]=f.data[B+2]=Math.min(255,L),f.data[B+3]=255}}l.putImageData(u,0,0),c.putImageData(d,0,0),h.putImageData(f,0,0),l.fillStyle="rgba(12, 11, 10, 0.8)",c.fillStyle="rgb(20, 20, 20)";for(let g=0;g<6;g++)l.fillRect(60+g*22,256*.2,8,256*.22),c.fillRect(60+g*22,256*.2,8,256*.22),l.fillRect(332+g*22,256*.2,8,256*.22),c.fillRect(332+g*22,256*.2,8,256*.22);return He(l,512,256,e,10,18,16,13,.34,1),new Pe({map:_e(a,!0,1,1),normalMap:_e(qi(r,2.2),!1,1,1),normalScale:new Ct(.85,.85),roughnessMap:_e(o,!1,1,1),roughness:.65,metalness:.72})})}function h_(s){return new on({uniforms:{uColor:{value:new te(s)},uPower:{value:1},uTime:{value:0},uPhase:{value:Math.random()*50}},vertexShader:`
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
    `})}function Aa(s=[68,66,62]){const t=`metal_${s.join("_")}`;return Qe(t,()=>{const e=Qe("metal_base_textures",()=>u_());return new Pe({map:e.map,normalMap:e.normalMap,normalScale:new Ct(.45,.45),roughnessMap:e.roughnessMap,metalnessMap:e.metalnessMap,roughness:.9,metalness:.62,envMapIntensity:.25,color:new te(s[0]/72,s[1]/70,s[2]/65)})})}function u_(){const t=_n(3191),e=ln(64,4447),n=ln(64,7211),i=ln(64,9127),a=[62,60,56],r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");r.width=o.width=l.width=c.width=512,r.height=o.height=l.height=c.height=512;const h=r.getContext("2d"),u=o.getContext("2d"),d=l.getContext("2d"),f=c.getContext("2d"),g=h.createImageData(512,512),y=u.createImageData(512,512),p=d.createImageData(512,512),m=f.createImageData(512,512),v=wn(128,e,5,3),T=wn(128,n,4,9),_=wn(128,i,3,6);for(let C=0;C<512;C++){const S=C*.25;for(let w=0;w<512;w++){const x=w*.25,E=En(v,128,x,S),P=En(T,128,x,S),I=En(_,128,x,S),L=(C*512+w)*4,B=E+(P-.5)*.14-.6,G=B>0?Math.min(1,B/.24):0,U=G>.2?Math.max(0,(I-.44)*1.1)*G:0,F=1-U*.26,z=(a[0]*(.8+E*.28+P*.08)+G*24)*F,q=(a[1]*(.8+E*.28+P*.08)+G*6)*F,Q=(a[2]*(.8+E*.28+P*.07)-G*8)*F,et=148+(P-.5)*14-G*34-U*22,it=112+P*28+G*96,vt=186-G*124;g.data[L]=Math.max(0,Math.min(255,z)),g.data[L+1]=Math.max(0,Math.min(255,q)),g.data[L+2]=Math.max(0,Math.min(255,Q)),g.data[L+3]=255;const dt=Math.max(0,Math.min(255,et));y.data[L]=y.data[L+1]=y.data[L+2]=dt,y.data[L+3]=255;const Lt=Math.max(0,Math.min(255,it));p.data[L]=p.data[L+1]=p.data[L+2]=Lt,p.data[L+3]=255;const zt=Math.max(0,Math.min(255,vt));m.data[L]=m.data[L+1]=m.data[L+2]=zt,m.data[L+3]=255}}h.putImageData(g,0,0),u.putImageData(y,0,0),d.putImageData(p,0,0),f.putImageData(m,0,0);for(let C=0;C<20;C++){const S=t()*512,w=t()*512,x=14+t()*64,E=(t()-.5)*2.2,P=S+Math.cos(E)*x,I=w+Math.sin(E)*x,L=.7+t()*.8;h.strokeStyle="rgba(118,114,106,0.18)",h.lineWidth=L,h.beginPath(),h.moveTo(S,w),h.lineTo(P,I),h.stroke(),u.strokeStyle="rgba(105,105,105,0.45)",u.lineWidth=L,u.beginPath(),u.moveTo(S,w),u.lineTo(P,I),u.stroke(),d.strokeStyle="rgba(72,72,72,0.45)",d.lineWidth=L,d.beginPath(),d.moveTo(S,w),d.lineTo(P,I),d.stroke()}return{map:_e(r,!0,1,1),normalMap:_e(qi(o,1.6),!1,1,1),roughnessMap:_e(l,!1,1,1),metalnessMap:_e(c,!1,1,1)}}function Xs(s=0){const t=s%3;return Qe(`wood_${t}`,()=>d_(t))}function d_(s=0){const e=_n(8821+s*1337),n=ln(96,8821+s*409),i=ln(96,3319+s*701),a=[{base:[60,50,39],paint:null,stencil:"Б-4 / ГРУЗ",sub:"28 кг",stencilCol:"rgba(18, 16, 14, 0.52)"},{base:[50,43,35],paint:null,stencil:"ВЕРХ ↑",sub:"Сек. II",stencilCol:"rgba(116, 34, 28, 0.58)"},{base:[56,48,38],paint:[45,50,40],stencil:"С-14 / 07",sub:"ИНВ.",stencilCol:"rgba(176, 166, 138, 0.44)"}],r=a[s]||a[0],o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");o.width=l.width=c.width=512,o.height=l.height=c.height=512;const h=o.getContext("2d"),u=l.getContext("2d"),d=c.getContext("2d"),f=h.createImageData(512,512),g=u.createImageData(512,512),y=d.createImageData(512,512),p=s===1?5:4,m=512/p,v=Array.from({length:p},()=>({tint:(e()-.5)*16,offsetX:e()*3.1,offsetY:e()*3.1,freq:.22+e()*.16}));for(let C=0;C<512;C++){const S=C/512,w=.56+.44*Math.min(1,(1-S)/.34),x=.78+.22*Math.min(1,S/.14),E=Math.min(w,x);for(let P=0;P<512;P++){const I=Math.min(p-1,Math.floor(P/m)),L=v[I],B=P-I*m,G=P/512,U=n(G*1.4+L.offsetX,S*.45+L.offsetY,4,4)*10.5,F=Math.sin((B+U)*L.freq)*.5+.5,z=i(G*10+L.offsetX,S*.65+L.offsetY,3,6),q=n(G*1.8+.4,S*1.8+.9,4,3),Q=i(G*26+L.offsetY,S*1.1,2,8),et=Math.min(B,m-B),it=et<2.8,vt=et>=2.8&&et<8.5,dt=(C*512+P)*4,Lt=(.76+.3*q)*E;let zt=(r.base[0]+L.tint+F*13+z*12+Q*5)*Lt,$=(r.base[1]+L.tint*.8+F*10+z*9+Q*4)*Lt,ft=(r.base[2]+L.tint*.6+F*7+z*7+Q*3)*Lt,ut=132+F*24+z*36+Q*14,Gt=204+(1-F)*28+(1-z)*16-(S>.78?24:0);if(r.paint){const Ot=Math.min(G,1-G,S,1-S);q>.3&&Ot>.04&&et>6&&(zt=(r.paint[0]+L.tint*.5+z*10+q*14)*E,$=(r.paint[1]+L.tint*.5+z*11+q*14)*E,ft=(r.paint[2]+L.tint*.4+z*8+q*10)*E,ut+=18,Gt=166+(1-q)*42)}if(vt){const Ot=(et-2.8)/5.7;zt*=.68+.32*Ot,$*=.68+.32*Ot,ft*=.68+.32*Ot,ut*=.64+.36*Ot}it&&(zt=18,$=15,ft=12,ut=34,Gt=242),f.data[dt]=Math.max(0,Math.min(255,zt)),f.data[dt+1]=Math.max(0,Math.min(255,$)),f.data[dt+2]=Math.max(0,Math.min(255,ft)),f.data[dt+3]=255,g.data[dt]=g.data[dt+1]=g.data[dt+2]=Math.max(0,Math.min(255,ut)),g.data[dt+3]=255,y.data[dt]=y.data[dt+1]=y.data[dt+2]=Math.max(0,Math.min(255,Gt)),y.data[dt+3]=255}}h.putImageData(f,0,0),u.putImageData(g,0,0),d.putImageData(y,0,0);for(let C=0;C<8;C++){const S=22+e()*468,w=46+e()*420,x=4+e()*5,E=9+e()*12,P=h.createRadialGradient(S,w,1,S,w,E);P.addColorStop(0,"rgba(20, 14, 10, 0.85)"),P.addColorStop(.55,"rgba(42, 30, 20, 0.45)"),P.addColorStop(1,"rgba(42, 30, 20, 0)"),h.save(),h.translate(S,w),h.scale(x/E,1),h.fillStyle=P,h.beginPath(),h.arc(0,0,E,0,Math.PI*2),h.fill(),h.restore()}He(h,512,512,e,18,16,14,10,.42,1.45),He(d,512,512,e,10,44,44,44,.36,1.2);const T=document.createElement("canvas");T.width=T.height=512;const _=T.getContext("2d");_.save(),_.translate(512*.5+(e()-.5)*32,512*(s===1?.34:.46)+(e()-.5)*18),_.rotate((e()-.5)*.05),_.font='bold 52px "Courier New", Consolas, monospace',_.textAlign="center",_.textBaseline="middle",_.fillStyle=r.stencilCol,_.fillText(r.stencil,0,-14),_.fillStyle=s===1?"rgba(118, 42, 34, 0.55)":"rgba(92, 82, 58, 0.48)",_.fillRect(-105,16,210,4),_.font='bold 26px "Courier New", Consolas, monospace',_.fillStyle=r.stencilCol,_.fillText(r.sub,0,42),_.globalCompositeOperation="destination-out",_.fillStyle="rgba(0,0,0,1)";for(const C of[-78,-28,22,72])_.fillRect(C,-52,4.5,118);_.fillRect(-135,-18,270,3);for(let C=0;C<340;C++){const S=(e()-.5)*290,w=(e()-.5)*130,x=1+e()*3.8;_.globalAlpha=.25+e()*.65,_.beginPath(),_.arc(S,w,x,0,Math.PI*2),_.fill()}_.restore(),h.save(),h.globalAlpha=.85,h.drawImage(T,0,0),h.restore();for(let C=0;C<p;C++){const S=C*m;for(const w of[22,490])for(const x of[S+22,S+m-22]){const E=h.createRadialGradient(x,w,2,x,w,14);E.addColorStop(0,"rgba(44, 24, 14, 0.62)"),E.addColorStop(1,"rgba(44, 24, 14, 0)"),h.fillStyle=E,h.beginPath(),h.arc(x,w,14,0,Math.PI*2),h.fill(),h.fillStyle="rgba(20, 17, 15, 0.9)",h.beginPath(),h.arc(x,w,3.6,0,Math.PI*2),h.fill(),u.fillStyle="rgb(225, 225, 225)",u.beginPath(),u.arc(x,w,3.4,0,Math.PI*2),u.fill()}}return new Pe({map:_e(o,!0,1,1),normalMap:_e(qi(l,1.9),!1,1,1),normalScale:new Ct(.7,.7),roughnessMap:_e(c,!1,1,1),roughness:.93,metalness:.03,envMapIntensity:.14})}function Dd(){return Qe("tableTop",f_)}function f_(){const t=_n(5519),e=ln(96,2293),n=document.createElement("canvas"),i=document.createElement("canvas"),a=document.createElement("canvas");n.width=i.width=a.width=512,n.height=i.height=a.height=512;const r=n.getContext("2d"),o=i.getContext("2d"),l=a.getContext("2d"),c=r.createImageData(512,512),h=o.createImageData(512,512),u=l.createImageData(512,512),d=wn(128,e,4,4);for(let f=0;f<512;f++){const g=f/512,y=f*.25;for(let p=0;p<512;p++){const m=p/512,v=En(d,128,p*.25,y),T=Math.min(m,g,1-m,1-g),_=Math.max(0,Math.min(1,(.095-T)/.095)),C=Math.max(0,Math.min(1,(v-.3)/.28)),S=_*_*C,w=Math.max(0,Math.min(1,(v-.56)/.34)),x=(f*512+p)*4,E=46+v*22+w*28+S*42,P=52+v*22+w*22+S*12,I=45+v*18+w*18-S*8;c.data[x]=Math.min(255,E),c.data[x+1]=Math.min(255,P),c.data[x+2]=Math.min(255,I),c.data[x+3]=255;const L=152+v*26-S*32;h.data[x]=h.data[x+1]=h.data[x+2]=Math.max(0,Math.min(255,L)),h.data[x+3]=255;const B=128+v*52+S*82;u.data[x]=u.data[x+1]=u.data[x+2]=Math.max(0,Math.min(255,B)),u.data[x+3]=255}}r.putImageData(c,0,0),o.putImageData(h,0,0),l.putImageData(u,0,0),He(r,512,512,t,14,18,16,12,.34,1),He(l,512,512,t,8,36,36,36,.42,1),r.lineCap="round",o.lineCap="round",l.lineCap="round";for(let f=0;f<22;f++){const g=t()*512,y=t()*512,p=16+t()*78,m=t()*Math.PI*2,v=g+Math.cos(m)*p,T=y+Math.sin(m)*p,_=1.1+t()*.9;r.strokeStyle="rgba(128, 124, 114, 0.18)",r.lineWidth=_,r.beginPath(),r.moveTo(g,y),r.lineTo(v,T),r.stroke(),o.strokeStyle="rgba(98, 98, 98, 0.32)",o.lineWidth=_+.8,o.beginPath(),o.moveTo(g,y),o.lineTo(v,T),o.stroke(),l.strokeStyle="rgba(68, 68, 68, 0.38)",l.lineWidth=_+.6,l.beginPath(),l.moveTo(g,y),l.lineTo(v,T),l.stroke()}return new Pe({map:_e(n,!0,1,1),normalMap:_e(qi(i,1.4),!1,1,1),normalScale:new Ct(.45,.45),roughnessMap:_e(a,!1,1,1),roughness:.72,metalness:.42,envMapIntensity:.28})}function p_(){return Qe("batteryLabel",m_)}function m_(){const e=_n(9904),n=document.createElement("canvas");n.width=512,n.height=256;const i=n.getContext("2d");i.fillStyle="#1f221e",i.fillRect(0,0,512,256),i.fillStyle="#73855d",i.fillRect(0,0,512,66),i.fillStyle="#9c7d42",i.fillRect(0,66,512,10),i.fillStyle="#2b2d28",i.fillRect(0,218,512,38);for(const a of[128,384])i.fillStyle="#151714",i.font="bold 28px monospace",i.textAlign="center",i.fillText("R20  1.5V",a,42),i.fillStyle="#d4cfc2",i.font="bold 34px sans-serif",i.fillText("ПИТАНИЕ",a,134),i.fillStyle="#8d967c",i.font="18px monospace",i.fillText("ТЕХ. СЕРИЯ 04",a,168),i.fillStyle="#a8874b",i.font="bold 24px monospace",i.fillText("+",a,102),i.fillStyle="#9a968c",i.fillText("−",a,244);He(i,512,256,e,12,16,15,13,.25,1);for(let a=0;a<36;a++){i.strokeStyle=`rgba(180,175,160,${(.08+e()*.16).toFixed(2)})`,i.lineWidth=1;const r=e()*512,o=e()*256;i.beginPath(),i.moveTo(r,o),i.lineTo(r+(e()-.5)*34,o+(e()-.5)*14),i.stroke()}return new Pe({map:_e(n,!0,1,1),roughness:.42,metalness:.28,emissive:new te(2042652),emissiveIntensity:.45})}function g_(){return Qe("fuseBody",x_)}function x_(){const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d");return n.fillStyle="#c8be9f",n.fillRect(0,0,256,128),n.fillStyle="#8b6830",n.fillRect(0,18,256,12),n.fillRect(0,98,256,12),n.fillStyle="#2c261c",n.font="bold 28px monospace",n.textAlign="center",n.fillText("250V 16A",256*.5,74),He(n,256,128,_n(411),8,42,34,24,.22,1),new Pe({map:_e(e,!0,1,1),roughness:.36,metalness:.14,emissive:new te(7032350),emissiveIntensity:.55})}function Ud(){return Qe("hazardDoor",v_)}function v_(){const t=_n(6012),e=document.createElement("canvas");e.width=e.height=512;const n=e.getContext("2d");n.fillStyle="#33322f",n.fillRect(0,0,512,512),n.save(),n.beginPath(),n.rect(0,512*.72,512,512*.14),n.clip(),n.fillStyle="#1b1a18",n.fillRect(0,512*.72,512,512*.14),n.fillStyle="#8b6f39";for(let i=-512;i<512*2;i+=44)n.beginPath(),n.moveTo(i,512*.72),n.lineTo(i+22,512*.72),n.lineTo(i-16,512*.86),n.lineTo(i-38,512*.86),n.closePath(),n.fill();return n.restore(),n.fillStyle="#121210",n.fillRect(512*.495,0,512*.01,512),n.fillStyle="#141716",n.fillRect(512*.18,512*.24,512*.22,512*.26),n.fillRect(512*.6,512*.24,512*.22,512*.26),n.strokeStyle="#4e4b45",n.lineWidth=4,n.strokeRect(512*.18,512*.24,512*.22,512*.26),n.strokeRect(512*.6,512*.24,512*.22,512*.26),n.fillStyle="rgba(205, 198, 180, 0.58)",n.font="bold 42px monospace",n.textAlign="center",n.fillText("ЛИФТ",512*.5,512*.14),He(n,512,512,t,24,18,16,14,.42,1.8),He(n,512,512,t,12,74,38,18,.25,1.5),new Pe({map:_e(e,!0,1,1),roughness:.6,metalness:.8})}function Fd(){return Qe("puddle",__)}function __(){const t=ln(64,5151),e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);for(let a=0;a<256;a++)for(let r=0;r<256;r++){const o=(r/256-.5)*2,l=(a/256-.5)*2,c=Math.sqrt(o*o+l*l),h=t(r/256,a/256,5,4)*.48,u=1-Math.max(0,Math.min(1,(c+h-.58)/.14)),d=(a*256+r)*4;i.data[d]=16,i.data[d+1]=18,i.data[d+2]=16,i.data[d+3]=Math.round(u*222)}return n.putImageData(i,0,0),new Pe({map:_e(e,!0,1,1),transparent:!0,opacity:.68,roughness:.08,metalness:.24,envMapIntensity:.85,depthWrite:!1})}function eo(s="olive"){return Qe(`barrel_${s}`,()=>M_(s))}function M_(s){const e=_n(s==="olive"?5111:7333),n=ln(128,s==="olive"?2213:4409),i=ln(128,s==="olive"?6607:8803),a=wn(128,n,4,4),r=wn(128,i,4,18),o=s==="olive"?[52,60,48]:[68,42,36],l=document.createElement("canvas"),c=document.createElement("canvas"),h=document.createElement("canvas");l.width=c.width=h.width=512,l.height=c.height=h.height=512;const u=l.getContext("2d"),d=c.getContext("2d"),f=h.getContext("2d"),g=u.createImageData(512,512),y=d.createImageData(512,512),p=f.createImageData(512,512);for(let v=0;v<512;v++){const T=v/512,_=Math.max(0,1-Math.min(T,1-T)/.14),C=Math.max(0,1-Math.min(Math.abs(T-.33),Math.abs(T-.67))/.06),S=v*.25;for(let w=0;w<512;w++){const x=w*.25,E=En(a,128,x,S),P=En(r,128,x,S),I=Math.sin(w*13.7+v*41.3)*19531.17%1,L=(I-Math.floor(I))*2-1,B=E*.55+P*.45+_*.42+C*.34,G=B>.72,U=G?Math.min(1,(B-.72)/.14):0,F=B>.68&&B<=.72;let z=o[0]*(.76+P*.46)+L*4,q=o[1]*(.76+P*.46)+L*4,Q=o[2]*(.76+P*.46)+L*3,et=165+P*32+L*8,it=112+E*48+P*22;if(F)z+=16,q+=14,Q+=12,et+=18;else if(G){const Lt=66+P*36,zt=32+P*18,$=18+P*10;z=z*(1-U)+Lt*U,q=q*(1-U)+zt*U,Q=Q*(1-U)+$*U,et=128+P*48-U*28,it=195+P*45}const vt=.62+.38*Math.min(1,(1-T)/.25);z*=vt,q*=vt,Q*=vt;const dt=(v*512+w)*4;g.data[dt]=Math.max(0,Math.min(255,z)),g.data[dt+1]=Math.max(0,Math.min(255,q)),g.data[dt+2]=Math.max(0,Math.min(255,Q)),g.data[dt+3]=255,y.data[dt]=y.data[dt+1]=y.data[dt+2]=Math.max(0,Math.min(255,et)),y.data[dt+3]=255,p.data[dt]=p.data[dt+1]=p.data[dt+2]=Math.max(0,Math.min(255,it)),p.data[dt+3]=255}}u.putImageData(g,0,0),d.putImageData(y,0,0),f.putImageData(p,0,0),u.save(),f.save();for(let v=0;v<65;v++){const T=e()*512,_=e()*512,C=10+e()*52,S=(e()-.5)*1.4;u.strokeStyle=`rgba(148, 144, 136, ${(.18+e()*.22).toFixed(2)})`,u.lineWidth=.7+e()*.9,u.beginPath(),u.moveTo(T,_),u.lineTo(T+Math.cos(S)*C,_+Math.sin(S)*C),u.stroke(),f.strokeStyle="rgba(42, 42, 42, 0.65)",f.lineWidth=1.1,f.beginPath(),f.moveTo(T,_),f.lineTo(T+Math.cos(S)*C,_+Math.sin(S)*C),f.stroke()}u.restore(),f.restore(),u.save(),u.fillStyle="rgba(176, 168, 148, 0.42)",u.fillRect(0,512*.46,512,3),u.font='bold 26px "Courier New", monospace',u.fillStyle="rgba(182, 174, 152, 0.48)",u.textAlign="center";const m=s==="olive"?"МАСЛО  200 л":"ОГНЕОПАСНО";return u.fillText(m,512*.28,512*.54),u.fillText(m,512*.78,512*.54),u.restore(),He(u,512,512,e,14,18,15,12,.34,1.4),new Pe({map:_e(l,!0,1,1),normalMap:_e(qi(c,2.5),!1,1,1),normalScale:new Ct(.9,.9),roughnessMap:_e(h,!1,1,1),roughness:.72,metalness:.76})}function y_(){return Qe("sensorFace",()=>{const e=_n(4417),n=document.createElement("canvas");n.width=256,n.height=184;const i=n.getContext("2d");i.fillStyle="#252421",i.fillRect(0,0,256,184);for(let a=0;a<180;a++){const r=e()*256,o=e()*184;i.fillStyle=e()>.5?"rgba(60, 58, 52, 0.14)":"rgba(14, 13, 12, 0.18)",i.fillRect(r,o,4+e()*14,2+e()*8)}i.strokeStyle="rgba(12, 11, 10, 0.85)",i.lineWidth=4,i.strokeRect(8,8,240,168),i.strokeStyle="rgba(84, 80, 72, 0.35)",i.lineWidth=1,i.strokeRect(12,12,232,160),i.fillStyle="#735a2f",i.fillRect(146,26,82,8),i.fillStyle="#1b1a18";for(let a=146;a<228;a+=14)i.beginPath(),i.moveTo(a,26),i.lineTo(a+7,26),i.lineTo(a+3,34),i.lineTo(a-4,34),i.closePath(),i.fill();i.fillStyle="rgba(162, 152, 126, 0.72)",i.font='bold 20px "Courier New", Consolas, monospace',i.textAlign="left",i.fillText("АС-4",150,128),i.font='bold 12px "Courier New", Consolas, monospace',i.fillStyle="rgba(130, 124, 110, 0.62)",i.fillText("АКУСТ.",150,146),i.fillStyle="#0e0d0c";for(let a=0;a<4;a++)i.fillRect(148+a*20,158,12,4);for(const[a,r]of[[20,20],[236,20],[20,164],[236,164]])i.fillStyle="#121110",i.beginPath(),i.arc(a,r,4.2,0,Math.PI*2),i.fill(),i.fillStyle="#48453e",i.beginPath(),i.arc(a-.5,r-.5,2.8,0,Math.PI*2),i.fill();return new Pe({map:_e(n,!0,1,1),roughness:.78,metalness:.36,envMapIntensity:.18})})}function S_(){return Qe("micGrille",()=>{const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#2d2b27",e.fillRect(0,0,128,128),e.fillStyle="#0a0908";for(let n=6;n<128;n+=8){const i=n/8%2*4;for(let a=6+i;a<128;a+=8)e.beginPath(),e.arc(a,n,2.3,0,Math.PI*2),e.fill()}return new Pe({map:_e(t,!0,1,1),roughness:.72,metalness:.48,envMapIntensity:.22})})}function Nd(){return Qe("notePaper",()=>{const e=_n(7731),n=document.createElement("canvas");n.width=256,n.height=340;const i=n.getContext("2d");i.fillStyle="#bfb498",i.fillRect(0,0,256,340);const a=i.createRadialGradient(256*.5,340*.5,256*.25,256*.5,340*.5,340*.62);a.addColorStop(0,"rgba(180, 168, 138, 0)"),a.addColorStop(1,"rgba(92, 76, 52, 0.52)"),i.fillStyle=a,i.fillRect(0,0,256,340),He(i,256,340,e,10,62,50,34,.22,1.1);const r=i.createLinearGradient(0,340*.48,0,340*.53);r.addColorStop(0,"rgba(40, 34, 24, 0)"),r.addColorStop(.5,"rgba(40, 34, 24, 0.28)"),r.addColorStop(1,"rgba(255, 248, 224, 0.16)"),i.fillStyle=r,i.fillRect(0,340*.48,256,340*.05),i.strokeStyle="rgba(98, 36, 30, 0.55)",i.lineWidth=2,i.strokeRect(22,22,84,30),i.fillStyle="rgba(98, 36, 30, 0.62)",i.font='bold 14px "Courier New", Consolas, monospace',i.fillText("БЛОК 4",32,42),i.fillStyle="rgba(34, 30, 26, 0.72)",i.font='bold 11px "Courier New", Consolas, monospace',i.fillText("СМЕНА № 14",128,36),i.fillRect(22,66,212,1.5),i.fillStyle="rgba(32, 28, 24, 0.62)";let o=88;for(let l=0;l<14;l++){if(l===5||l===10){o+=10;continue}const c=115+e()*88;let h=22;for(;h<22+c;){const u=14+e()*34;i.fillRect(h,o,Math.min(u,22+c-h),4),h+=u+6+e()*5}o+=15}return i.strokeStyle="rgba(30, 32, 46, 0.55)",i.lineWidth=1.6,i.beginPath(),i.moveTo(148,304),i.quadraticCurveTo(176,288,194,302),i.quadraticCurveTo(208,308,224,294),i.stroke(),new Pe({map:_e(n,!0,1,1),roughness:.94,metalness:.01,emissive:2499097,emissiveIntensity:.24})})}function b_(){return Qe("ventGrille",()=>{const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d");n.fillStyle="#070707",n.fillRect(0,0,256,128),n.strokeStyle="#363530",n.lineWidth=14,n.strokeRect(7,7,242,114);for(let i=18;i<114;i+=13){const a=n.createLinearGradient(0,i,0,i+8);a.addColorStop(0,"#41403b"),a.addColorStop(.45,"#252420"),a.addColorStop(1,"#090908"),n.fillStyle=a,n.fillRect(14,i,228,7)}n.fillStyle="#2d2c28",n.fillRect(256*.34,14,6,100),n.fillRect(256*.66-6,14,6,100);for(const[i,a]of[[10,10],[246,10],[10,118],[246,118]])n.fillStyle="#181715",n.beginPath(),n.arc(i,a,4,0,Math.PI*2),n.fill(),n.fillStyle="#525049",n.beginPath(),n.arc(i-.5,a-.5,2.4,0,Math.PI*2),n.fill();return new Pe({map:_e(e,!0,1,1),roughness:.78,metalness:.34,envMapIntensity:.16})})}function T_(){return Qe("panelFace",()=>{const e=_n(6019),n=document.createElement("canvas");n.width=512,n.height=560;const i=n.getContext("2d");i.fillStyle="#2f322c",i.fillRect(0,0,512,560),He(i,512,560,e,18,22,20,18,.32,1.4),i.strokeStyle="rgba(10, 10, 9, 0.9)",i.lineWidth=8,i.strokeRect(18,18,476,524),i.strokeStyle="rgba(88, 90, 80, 0.32)",i.lineWidth=2,i.strokeRect(26,26,460,508),i.fillStyle="#181816",i.fillRect(62,178,388,210),i.strokeStyle="#3d3e38",i.lineWidth=4,i.strokeRect(62,178,388,210),i.fillStyle="rgba(156, 118, 52, 0.72)",i.fillRect(66,62,176,66),i.fillStyle="#181612",i.font='bold 34px "Courier New", Consolas, monospace',i.textAlign="center",i.fillText("380 В",154,96),i.font='bold 14px "Courier New", Consolas, monospace',i.fillText("ОПАСНО",154,118),i.fillStyle="#171715",i.beginPath(),i.arc(366,98,52,0,Math.PI*2),i.fill(),i.fillStyle="#aca58f",i.beginPath(),i.arc(366,98,42,0,Math.PI*2),i.fill(),i.strokeStyle="#201e1a",i.lineWidth=2;for(let a=0;a<=8;a++){const r=Math.PI*1.15+a/8*Math.PI*.7;i.beginPath(),i.moveTo(366+Math.cos(r)*28,108+Math.sin(r)*28),i.lineTo(366+Math.cos(r)*36,108+Math.sin(r)*36),i.stroke()}i.strokeStyle="#8f2d2a",i.lineWidth=2.5,i.beginPath(),i.moveTo(366,108),i.lineTo(340,82),i.stroke(),i.fillStyle="#1b1a18",i.font='bold 14px "Courier New", Consolas, monospace',i.fillText("V",366,126),i.fillStyle="rgba(176, 168, 146, 0.74)",i.font='bold 20px "Courier New", Consolas, monospace';for(let a=0;a<3;a++)i.fillText(["I","II","III"][a],118+a*138,412);i.fillStyle="rgba(138, 130, 108, 0.56)",i.font='bold 18px "Courier New", Consolas, monospace',i.fillText("ЩИТ ЛИФТА · Б-4",512*.5,498);for(const[a,r]of[[38,38],[474,38],[38,522],[474,522],[38,560*.5],[474,560*.5]])i.fillStyle="#141412",i.beginPath(),i.arc(a,r,6,0,Math.PI*2),i.fill(),i.fillStyle="#50524a",i.beginPath(),i.arc(a-1,r-1,3.6,0,Math.PI*2),i.fill();return new Pe({map:_e(n,!0,1,1),roughness:.76,metalness:.32,envMapIntensity:.18})})}function w_(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),i=256*.5,a=1/i;for(let o=0;o<256;o++)for(let l=0;l<256;l++){const c=(l-i)*a,h=(o-i)*a,u=Math.hypot(c,h);if(u>=1)continue;const d=Math.exp(-u*u*14.5)*.85,f=Math.exp(-u*u*4.2)*.42,g=Math.max(0,1-u),y=Math.pow(g,1.85)*.36,p=Math.exp(-Math.pow((u-.56)/.11,2))*.045,m=Math.min(1,u*1.15),v=(Math.sin(l*12.9898+o*78.233)*43758.5453%1-.5)*1.6,T=Math.min(1,d+f+y+p),_=(o*256+l)*4;n.data[_]=Math.max(0,Math.min(255,Math.round(T*255+v))),n.data[_+1]=Math.max(0,Math.min(255,Math.round(T*(252-m*14)+v))),n.data[_+2]=Math.max(0,Math.min(255,Math.round(T*(242-m*34)+v))),n.data[_+3]=255}e.putImageData(n,0,0);const r=new Xi(t);return r.colorSpace=rn,r}function E_(){const e=document.createElement("canvas");e.width=128,e.height=256;const n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"rgba(255, 250, 232, 0.24)"),i.addColorStop(.35,"rgba(235, 226, 200, 0.10)"),i.addColorStop(1,"rgba(220, 210, 185, 0)"),n.fillStyle=i,n.fillRect(0,0,128,256);const a=new Xi(e);return a.colorSpace=rn,a}function A_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,2,64,64,62);n.addColorStop(0,"rgba(255, 250, 232, 0.52)"),n.addColorStop(.32,"rgba(235, 222, 192, 0.18)"),n.addColorStop(1,"rgba(220, 206, 175, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const i=new Xi(t);return i.colorSpace=rn,i}function C_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,6,64,64,62);return n.addColorStop(0,"rgba(0, 0, 0, 0.72)"),n.addColorStop(.55,"rgba(0, 0, 0, 0.36)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new Xi(t)}function Bd(){return Qe("edgeAO",()=>{const e=document.createElement("canvas");e.width=8,e.height=128;const n=e.getContext("2d"),i=n.createImageData(8,128);for(let r=0;r<128;r++){const o=1-r/127,l=Math.round(Math.pow(o,2.15)*195);for(let c=0;c<8;c++){const h=(r*8+c)*4;i.data[h]=0,i.data[h+1]=0,i.data[h+2]=0,i.data[h+3]=l}}n.putImageData(i,0,0);const a=new Xi(e);return a.wrapS=$n,a.wrapT=$n,a})}function R_(){return Qe("brokenConcrete",()=>{const t=ln(64,5179),e=_n(5179),n=document.createElement("canvas"),i=document.createElement("canvas"),a=document.createElement("canvas");n.width=i.width=a.width=256,n.height=i.height=a.height=256;const r=n.getContext("2d"),o=i.getContext("2d"),l=a.getContext("2d"),c=r.createImageData(256,256),h=o.createImageData(256,256),u=l.createImageData(256,256);for(let d=0;d<256;d++)for(let f=0;f<256;f++){const g=f/256,y=d/256,p=t(g,y,5,5),m=t(g+.31,y+.73,4,14),v=(e()-.5)*18,T=66+(p-.5)*44+(m-.5)*28+v,_=(d*256+f)*4;c.data[_]=Math.max(24,Math.min(130,T*1.02)),c.data[_+1]=Math.max(22,Math.min(126,T*.99)),c.data[_+2]=Math.max(20,Math.min(120,T*.92)),c.data[_+3]=255;const C=Math.max(0,Math.min(255,Math.round(p*150+m*95+(e()-.5)*35)));h.data[_]=h.data[_+1]=h.data[_+2]=C,h.data[_+3]=255;const S=Math.max(210,Math.min(255,Math.round(238-m*24)));u.data[_]=u.data[_+1]=u.data[_+2]=S,u.data[_+3]=255}r.putImageData(c,0,0),o.putImageData(h,0,0),l.putImageData(u,0,0);for(let d=0;d<65;d++){const f=e()*256,g=e()*256,y=1.5+e()*3.8,p=42+Math.floor(e()*58);r.fillStyle=`rgb(${p+4}, ${p+1}, ${p-3})`,r.beginPath(),r.arc(f,g,y,0,Math.PI*2),r.fill(),o.fillStyle=`rgb(${150+Math.floor(e()*80)}, ${150+Math.floor(e()*80)}, 180)`,o.beginPath(),o.arc(f,g,y,0,Math.PI*2),o.fill()}return new Pe({map:_e(n,!0,1,1),bumpMap:_e(i,!1,1,1),bumpScale:.04,roughnessMap:_e(a,!1,1,1),roughness:.96,metalness:.02,envMapIntensity:.08})})}function zd(){return Qe("floorGrime",()=>{const t=ln(64,8821),e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){const l=(o/256-.5)*2,c=(r/256-.5)*2,h=Math.hypot(l,c),u=t(o/256,r/256,4,4),d=Math.max(0,1-(h+(u-.5)*.65)/.88),f=Math.round(Math.pow(d,1.8)*165),g=(r*256+o)*4;i.data[g]=14+Math.round(u*12),i.data[g+1]=13+Math.round(u*10),i.data[g+2]=10+Math.round(u*8),i.data[g+3]=f}n.putImageData(i,0,0);const a=new Xi(e);return a.colorSpace=rn,a})}const ot=3.6,Re=3.35,Ja={1:["#############","#...#...#...#","#...#.#...#.#","#.#...#.#...#","#.#.###.#.###","#...#...#...#","###.#.#.#.###","#...#.#.#...#","#.#...#...#.#","#...#...#...#","#############"],2:["#############","#...#...#...#","#.#.#.#.#.#.#","#.....#.....#","#.###...###.#","#...#...#...#","#.###.#.###.#","#...#...#...#","#.#...#...#.#","#...#...#...#","#############"]};let dc=Ja[1];const eh=Ja[1].length,xo=Ja[1][0].length;function P_(s,t){return new D(s*ot,0,t*ot)}function Fa(s,t){return{col:Math.max(0,Math.min(xo-1,Math.round(s/ot))),row:Math.max(0,Math.min(eh-1,Math.round(t/ot)))}}function Oe(s,t){return t<0||t>=eh||s<0||s>=xo?!1:dc[t][s]!=="#"}function cl(s,t,e,n){const i=e-s,a=n-t,r=Math.hypot(i,a);if(r<.6)return 0;const o=Math.min(48,Math.ceil(r/.45));let l=0,c=-1;for(let h=1;h<o;h++){const u=h/o,d=Fa(s+i*u,t+a*u);if(Oe(d.col,d.row))c=-1;else{const f=d.row*xo+d.col;if(f!==c&&(l++,c=f,l>=3))return 3}}return l}function I_(s,t,e,n){if(!Oe(e,n))return[];const i=(u,d)=>`${u},${d}`,a=[{c:s,r:t}],r=new Map;r.set(i(s,t),null);const o=[[1,0],[-1,0],[0,1],[0,-1]];let l=!1;for(;a.length>0;){const u=a.shift();if(u.c===e&&u.r===n){l=!0;break}for(const[d,f]of o){const g=u.c+d,y=u.r+f,p=i(g,y);Oe(g,y)&&!r.has(p)&&(r.set(p,u),a.push({c:g,r:y}))}}if(!l)return[];const c=[];let h={c:e,r:n};for(;h;)c.push(h),h=r.get(i(h.c,h.r));return c.reverse(),c.length>1&&c.shift(),c}function hl(s,t,e,n=0,i=.78,a=.86,r=.58){const o=new fn;o.position.set(s,0,t),o.rotation.y=n;const l=a*.5-.055,c=r*.5-.055,h=new Qt(.042,i-.03,.042),u=new Qt(.068,.024,.068);for(const C of[-1,1])for(const S of[-1,1]){const w=new at(h,e.darkMetalMat);w.position.set(C*l,(i-.03)*.5+.012,S*c),w.castShadow=!0,w.receiveShadow=!0,o.add(w);const x=new at(u,e.rubberMat);x.position.set(C*l,.012,S*c),o.add(x)}const d=new Qt(a-.09,.048,.022),f=new Qt(.022,.048,r-.09);for(const C of[-1,1]){const S=new at(d,e.metalMat);S.position.set(0,i-.062,C*c),o.add(S)}for(const C of[-1,1]){const S=new at(f,e.metalMat);S.position.set(C*l,i-.062,0),o.add(S)}const g=i*.28,y=new at(new Qt(a-.08,.018,r-.08),e.darkMetalMat);y.position.set(0,g,0),y.receiveShadow=!0,o.add(y);const p=new at(new Qt(a,.034,r),e.metalMat);p.position.set(0,i-.017,0),p.castShadow=!0,p.receiveShadow=!0,o.add(p);const m=new at(new Qt(a-.026,.012,r-.026),e.tableTopMat);m.position.set(0,i+.002,0),m.receiveShadow=!0,o.add(m);const v=new at(new Qt(a,.042,.018),e.metalMat);v.position.set(0,i+.021,-r*.5+.009),o.add(v);const T=new le(.009,.009,.01,6);for(const C of[-1,1])for(const S of[-1,1]){const w=new at(T,e.brassMat);w.position.set(C*(a*.5-.035),i+.009,S*(r*.5-.035)),o.add(w)}const _=new at(new Qt(.22,.12,.16),e.woodMat);_.position.set(-a*.22,g+.068,.04),_.rotation.y=.28,o.add(_);for(let C=0;C<3;C++){const S=new at(new le(.014,.014,.01,6),e.chromeMat);S.position.set(a*.3+(C-1)*.035,i+.013,-.1+C%2*.04),o.add(S)}return{group:o,topY:i+.008}}function L_(s){const t=new fn,e=new at(new le(.044,.044,.168,20,1,!0),s.batteryLabelMat);t.add(e);const n=new at(new le(.0445,.0445,.014,20),s.chromeMat);n.position.y=.086,t.add(n);const i=new at(new le(.0445,.043,.014,20),s.chromeMat);i.position.y=-.086,t.add(i);const a=new at(new Oi(.03,.0045,8,20),s.rubberMat);a.rotation.x=Math.PI*.5,a.position.y=.094,t.add(a);const r=new at(new le(.02,.024,.008,16),s.brassMat);r.position.y=.097,t.add(r);const o=new at(new le(.014,.015,.014,16),s.brassMat);o.position.y=.106,t.add(o);const l=new at(new le(.026,.026,.004,16),s.darkMetalMat);return l.position.y=-.094,t.add(l),{group:t,haloColor:8955004}}function D_(s){const t=new fn,e=new at(new le(.048,.048,.24,20),s.fuseBodyMat);e.rotation.z=Math.PI*.5,t.add(e);for(const a of[-1,1]){const r=new at(new le(.054,.054,.068,20),s.brassMat);r.rotation.z=Math.PI*.5,r.position.x=a*.142,t.add(r);const o=new at(new le(.062,.062,.012,20),s.brassMat);o.rotation.z=Math.PI*.5,o.position.x=a*.11,t.add(o);const l=new at(new Qt(.036,.012,.038),s.chromeMat);l.position.x=a*.19,t.add(l)}const n=new at(new Qt(.08,.022,.022),s.rubberMat);n.position.set(0,.041,0),t.add(n);const i=new at(new le(.003,.003,.074,6),new Yn({color:15122282}));return i.rotation.z=Math.PI*.5,i.position.set(0,.046,0),t.add(i),{group:t,haloColor:12095302}}function U_(s,t,e,n=0,i=null){const a=new fn;a.position.set(s,e,t),a.rotation.y=n;const r=i||Nd(),o=new at(new Qt(.22,.005,.3),r);return a.add(o),a}function F_(s,t,e){const n=new fn;n.position.set(s,0,t);const i=new le(.14,.14,Re,14);{const f=i.attributes.uv;for(let g=0;g<f.count;g++)f.setXY(g,f.getX(g)*.6,f.getY(g)*(Re/1.6));f.needsUpdate=!0}const a=new at(i,e.pipeMat);a.position.y=Re*.5,n.add(a);const r=new at(new le(.21,.21,.36,14),e.darkMetalMat);r.position.y=1.32,n.add(r);const o=new at(new le(.035,.035,.24,10),e.chromeMat);o.rotation.x=Math.PI*.5,o.position.set(0,1.32,.22),n.add(o);const l=new fn;l.position.set(0,1.32,.32);const c=new Pe({color:8137252,roughness:.56,metalness:.45,emissive:3871246,emissiveIntensity:.45}),h=new at(new Oi(.22,.028,10,22),c);l.add(h);for(let f=0;f<4;f++){const g=new at(new le(.016,.016,.42,8),c);g.rotation.z=f*Math.PI/4,l.add(g)}const u=new at(new le(.048,.048,.05,10),e.brassMat);u.rotation.x=Math.PI*.5,l.add(u),n.add(l);const d={color:new te(10369838),intensity:1.4,distance:4.4,pos:new D(s,1.35,t)};return{group:n,wheel:l,light:d,valveRed:c}}function Od(s,t=1){dc=Ja[t]||Ja[1];const e=new fn;s.add(e);const{wallMat:n,wallAltMat:i,wallCleanMat:a,wallStencilMat:r}=th(),o=Pd(),l=Id(),c=Aa([70,68,63]),h=Aa([40,39,36]),u=Aa([80,60,48]),d=[Xs(0),Xs(1),Xs(2)],f=d[0],g=Dd(),y=p_(),p=g_(),m=eo("olive"),v=eo("red"),T=Ld(),_=Ud(),C=Fd(),S=y_(),w=S_(),x=Nd(),E=b_(),P=T_(),I=E_(),L=A_(),B=C_(),G=Bd(),U=zd(),F=new Yn({map:G,transparent:!0,depthWrite:!1,opacity:.92}),z=new Yn({map:U,transparent:!0,depthWrite:!1,opacity:.72}),q=new Yn({map:B,transparent:!0,depthWrite:!1,opacity:.78}),Q=(J,X,j,K)=>{const Mt=new at(new An(j,K),q);return Mt.rotation.x=-Math.PI*.5,Mt.position.set(J,.008,X),e.add(Mt),Mt},et=new Pe({color:1315858,roughness:.9,metalness:.05}),it=new Pe({color:2105116,roughness:.78,metalness:.42}),vt=new Pe({color:723722,roughness:.42,metalness:.14}),dt=new Pe({color:7218464,roughness:.6}),Lt=new Pe({color:9400630,roughness:.6}),zt=new Pe({color:6710108,roughness:.54,metalness:.56,envMapIntensity:.22}),$=new Pe({color:7297588,roughness:.54,metalness:.56,envMapIntensity:.22}),ft={metalMat:c,darkMetalMat:h,pipeMat:u,woodMat:f,tableTopMat:g,batteryLabelMat:y,fuseBodyMat:p,rubberMat:et,chromeMat:zt,brassMat:$},ut=[],Gt=[],Ot=[],Wt=[],Me=[],jt=[],me=[],Jt=[],ee=new Qt(ot,Re,ot),De=new An(ot,ot),Ue=new An(ot,ot),Ce=(J,X,j,K=1.8)=>{const Mt=new Qt(J,X,j),Z=Mt.attributes.uv,_t=[[j/K,X/K],[j/K,X/K],[J/K,j/K],[J/K,j/K],[J/K,X/K],[J/K,X/K]];for(let tt=0;tt<6;tt++){const[mt,ht]=_t[tt];for(let Ht=0;Ht<4;Ht++){const qt=tt*4+Ht;Z.setXY(qt,Z.getX(qt)*mt,Z.getY(qt)*ht)}}return Z.needsUpdate=!0,Mt},O=(J,X,j=10,K=1.8)=>{const Mt=new le(J,J,X,j),Z=Mt.attributes.uv,_t=Math.max(.5,2*Math.PI*J/K),tt=X/K;for(let mt=0;mt<Z.count;mt++)Z.setXY(mt,Z.getX(mt)*_t,Z.getY(mt)*tt);return Z.needsUpdate=!0,Mt},qe=Ce(ot,.26,.42,2.2),re=Ce(.06,.31,.48,1.2),we=Ce(.28,.22,ot,2.4),Rt=Ce(ot,.22,.08,1.8),Xe=Ce(.08,.22,ot,1.8),R=Ce(ot,.14,.11,2.4),b=Ce(.11,.14,ot,2.4),k=Ce(.24,Re,.24,3.2),rt=O(.065,ot,10,1.6),gt=O(.055,Re,10,1.6),St=O(.018,1.45,6,1.2),wt=new le(.095,.095,.08,10),nt=Ce(.24,.22,2.42,1.8),ct=new Set(["2,0","6,4","10,4","4,8","10,8"]),At={mat:[],alt:[],clean:[],stencil:[]},Nt=[],Tt=[],yt=[],se=[],ce=[],kt={beam:[],duct:[],flangeDuct:[],grille:[],pipe:[],hanger:[],flange:[],bbNS:[],bbEW:[],crownNS:[],crownEW:[],pilaster:[],cap:[],foot:[]},N=new Qt(.62,.032,.28),bt=new Qt(.04,.42,.04),st=new Qt(.3,.14,.3),Ft=new Qt(.3,.24,.3),xt=(J,X,j,K,Mt=0)=>{const Z=new Te;Mt!==0?(tn.setFromEuler(new Sn(0,0,Mt)),Ze.set(X,j,K),Z.compose(Ze,tn,Pi)):Z.makeTranslation(X,j,K),J.push(Z)},pt=.72,$t=new An(ot,pt),he=new An(ot,.56),Ye=new An(1.5,1.5),Ee=new Te,tn=new Si,Ze=new D,Pi=new D(1,1,1),jn=(J,X,j,K)=>{const Mt=K?.28:pt*.5,Z=K?Re-.007:.007;let _t=0,tt=0,mt=0;j==="n"?(tt=-ot*.5+Mt,mt=0):j==="s"?(tt=ot*.5-Mt,mt=Math.PI):j==="w"?(_t=-ot*.5+Mt,mt=Math.PI*.5):(_t=ot*.5-Mt,mt=-Math.PI*.5);const ht=new Si().setFromEuler(new Sn(K?Math.PI*.5:-Math.PI*.5,K?mt+Math.PI:mt,0,"YXZ")),Ht=new Te().compose(new D(J+_t,Z,X+tt),ht,Pi);K?se.push(Ht):yt.push(Ht)},ir=Aa([88,52,34]),sr=R_(),ui=new Za(.052,1),_s=[],ha=[],Ms=new Map,ys=J=>{if(!Ms.has(J)){const X=J.clone();X.vertexColors=!0,Ms.set(J,X)}return Ms.get(J)},Yi=new Sn,Ss=(J,X,j,K,Mt)=>{const Z=ot*.5,_t=ot*.5,tt=Re*.5,mt=new Qt(ot,Re,ot,16,26,16),ht=mt.attributes.position,Ht=mt.attributes.normal,qt=mt.attributes.uv,oe=Et=>Math.sign(Et)*(1-Math.pow(1-Math.abs(Et),2.15));for(let Et=0;Et<ht.count;Et++){const Kt=oe(ht.getX(Et)/Z)*Z,be=ht.getY(Et),ke=oe(ht.getZ(Et)/_t)*_t;ht.setXYZ(Et,Kt,be,ke);const xe=Ht.getX(Et),Ke=Ht.getZ(Et);xe>.5?qt.setXY(Et,.5-ke/ot,.5+be/Re):xe<-.5?qt.setXY(Et,.5+ke/ot,.5+be/Re):Ke>.5?qt.setXY(Et,.5+Kt/ot,.5+be/Re):Ke<-.5&&qt.setXY(Et,.5-Kt/ot,.5+be/Re)}const ge=K.map(([Et,Kt],be)=>{const ke=Mt+be*97+Et*13+Kt*29,xe=Ke=>Math.abs(Math.sin(ke*12.9898+Ke*78.233)*43758.5453)%1;return{kx:Et,kz:Kt,seed:ke,h:xe,yCenter:.78+xe(1)*.92,halfH:.36+xe(2)*.34,reach:.19+xe(3)*.15,maxDepth:.09+xe(4)*.06}}),Vt=mt.toNonIndexed();mt.dispose();const ne=Vt.attributes.position,Ie=new Float32Array(ne.count*3);for(let Et=0;Et<ne.count;Et++){let Kt=ne.getX(Et),be=ne.getY(Et),ke=ne.getZ(Et);const xe=be+tt;let Ke=1,Fn=1,Hn=1;for(const an of ge){const Qn=Z-an.kx*Kt,ti=_t-an.kz*ke;if(xe<.28||xe>Re-.28||Qn>an.reach+.07||ti>an.reach+.07)continue;const ua=(xe-an.yCenter)/an.halfH,Nn=Math.abs(ua);if(Nn>=1.18)continue;const gf=Math.sin(xe*13.7+an.seed)*.22+Math.sin(xe*29.3+an.seed*1.7)*.14,xf=an.reach*Math.max(.25,1+gf-Nn*Nn*.62),So=Math.hypot(Qn,ti)/Math.max(.06,xf),Mh=Math.max(0,1-Math.pow(Nn/1.05,2.2)),yh=Math.max(0,1-So);if(Mh>0&&yh>0){const vf=.68+.32*Math.sin(xe*21.1+(Qn-ti)*18.7+an.seed*2.3),rr=an.maxDepth*Math.pow(Mh,.72)*Math.pow(yh,.68)*vf;if(rr>.004){Kt-=an.kx*rr*.72,ke-=an.kz*rr*.72;const bo=.26+.18*(1-Math.min(1,rr/an.maxDepth));Ke=bo*1.04,Fn=bo*.99,Hn=bo*.91}}else So>=1&&So<1.24&&Nn<1.12&&(Ke=Math.min(Ke,.86),Fn=Math.min(Fn,.84),Hn=Math.min(Hn,.78))}ne.setXYZ(Et,Kt,be,ke),Ie[Et*3]=Ke,Ie[Et*3+1]=Fn,Ie[Et*3+2]=Hn}Vt.setAttribute("color",new dn(Ie,3)),Vt.computeVertexNormals();const ue=new at(Vt,ys(j));ue.position.set(J,tt,X),ue.receiveShadow=!0,e.add(ue);for(const Et of ge){const Kt=1+(Et.h(9)>.42?1:0),be=Et.halfH*1.48;for(let xe=0;xe<Kt;xe++){const Ke=xe===0?0:.032,Fn=J+Et.kx*(Z-Et.maxDepth*.34-(xe===1?Ke:0)),Hn=X+Et.kz*(_t-Et.maxDepth*.34-(xe===0?0:.008));Ze.set(Fn,Et.yCenter+(Et.h(12+xe)-.5)*.08,Hn),Yi.set((Et.h(15+xe)-.5)*.14,Et.h(18+xe)*3.1,(Et.h(21+xe)-.5)*.14),tn.setFromEuler(Yi),_s.push(new Te().compose(Ze,tn,new D(1,be,1)))}const ke=3+Math.floor(Et.h(30)*3);for(let xe=0;xe<ke;xe++){const Ke=Et.h(35+xe)*Math.PI*.5,Fn=.08+Et.h(45+xe)*.34,Hn=J+Et.kx*(Z+Math.cos(Ke)*Fn),an=X+Et.kz*(_t+Math.sin(Ke)*Fn),Qn=.42+Et.h(55+xe)*.88,ti=Qn*(.34+Et.h(65+xe)*.28);Ze.set(Hn,ti*.032,an),Yi.set(Et.h(70+xe)*3,Et.h(75+xe)*3,Et.h(80+xe)*3),tn.setFromEuler(Yi),ha.push(new Te().compose(Ze,tn,new D(Qn,ti,Qn*.82)))}}},ar=new le(.0068,.0064,1,6);for(let J=0;J<eh;J++)for(let X=0;X<xo;X++){const j=X*ot,K=J*ot;if(dc[J][X]==="#"){const Mt=ct.has(`${X},${J}`),Z=(X*7+J*13)%4,_t=Mt?r:Z===0?n:Z===1?i:a,tt=[];if(!Mt)for(const[ht,Ht]of[[-1,-1],[1,-1],[-1,1],[1,1]])Oe(X+ht,J)&&Oe(X,J+Ht)&&Oe(X+ht,J+Ht)&&(X*19+J*23+(ht+2)*11+(Ht+2)*13+t*7)%9<4&&tt.push([ht,Ht]);tt.length>0?Ss(j,K,_t,tt,X*43+J*29+t*17):(Ee.makeTranslation(j,Re*.5,K),Mt?At.stencil.push(Ee.clone()):Z===0?At.mat.push(Ee.clone()):Z===1?At.alt.push(Ee.clone()):At.clean.push(Ee.clone()));const mt={minX:j-ot*.5,maxX:j+ot*.5,minZ:K-ot*.5,maxZ:K+ot*.5};ut.push(mt),Gt.push(mt)}else{if(Jt.push({c:X,r:J}),tn.setFromEuler(new Sn(-Math.PI*.5,0,0)),Ze.set(j,0,K),Nt.push(new Te().compose(Ze,tn,Pi)),tn.setFromEuler(new Sn(Math.PI*.5,0,0)),Ze.set(j,Re,K),Tt.push(new Te().compose(Ze,tn,Pi)),X%2===1&&xt(kt.beam,j-ot*.42,Re-.11,K),Oe(X,J-1)||(xt(kt.duct,j,Re-.16,K-ot*.36),xt(kt.flangeDuct,j-ot*.47,Re-.16,K-ot*.36),X%2===0&&xt(kt.grille,j,Re-.3,K-ot*.36)),!Oe(X,J+1)){for(const Z of[-.22,-.36])xt(kt.pipe,j,Re+Z,K+ot*.38,Math.PI*.5);for(const Z of[-ot*.35,ot*.35])xt(kt.hanger,j+Z,Re-.21,K+ot*.38);xt(kt.flange,j-ot*.44,Re-.22,K+ot*.38,Math.PI*.5)}if(!Oe(X-1,J)&&!Oe(X,J-1)){const Z=new at(gt,u);Z.position.set(j-ot*.43,Re*.5,K-ot*.43),e.add(Z);for(const _t of[.85,2.25]){const tt=new at(new le(.08,.08,.06,10),it);tt.position.set(j-ot*.43,_t,K-ot*.43),e.add(tt)}}if((X+J)%3===0&&!Oe(X,J+1)){const Z=new at(new Qt(.22,.24,.08),it);Z.position.set(j-.8,1.85,K+ot*.475),e.add(Z);const _t=new at(St,it);_t.position.set(j-.8,2.6,K+ot*.475),e.add(_t)}if(Oe(X,J-1)||(xt(kt.bbNS,j,.11,K-ot*.48),xt(kt.crownNS,j,Re-.07,K-ot*.47),jn(j,K,"n",!1),jn(j,K,"n",!0)),Oe(X,J+1)||(xt(kt.bbNS,j,.11,K+ot*.48),xt(kt.crownNS,j,Re-.07,K+ot*.47),jn(j,K,"s",!1),jn(j,K,"s",!0)),Oe(X-1,J)||(xt(kt.bbEW,j-ot*.48,.11,K),xt(kt.crownEW,j-ot*.47,Re-.07,K),jn(j,K,"w",!1),jn(j,K,"w",!0)),Oe(X+1,J)||(xt(kt.bbEW,j+ot*.48,.11,K),xt(kt.crownEW,j+ot*.47,Re-.07,K),jn(j,K,"e",!1),jn(j,K,"e",!0)),(X*11+J*7)%2===0){const Z=(X*37+J*53)%100/100,_t=j+(Z-.5)*1.4,tt=K+((X*19+J*41)%100/100-.5)*1.4,mt=.65+Z*.85,ht=new Si().setFromEuler(new Sn(-Math.PI*.5,Z*Math.PI*2,0,"YXZ"));ce.push(new Te().compose(new D(_t,.005,tt),ht,new D(mt,mt*(.75+Z*.4),1)))}const Mt=[[-1,-1,!Oe(X-1,J)&&!Oe(X,J-1)],[1,-1,!Oe(X+1,J)&&!Oe(X,J-1)],[-1,1,!Oe(X-1,J)&&!Oe(X,J+1)],[1,1,!Oe(X+1,J)&&!Oe(X,J+1)]];for(const[Z,_t,tt]of Mt){if(!tt)continue;const mt=j+Z*(ot*.465),ht=K+_t*(ot*.465);xt(kt.pilaster,mt,Re*.5,ht),xt(kt.cap,mt,Re-.07,ht),xt(kt.foot,mt,.12,ht)}if((X+J)%2===1&&!Oe(X,J-1)){const Z=K-ot*.5,_t=j-1.15,tt=j+1.15,mt=2.52;for(const qt of[_t,tt]){const oe=new at(new Qt(.18,.2,.09),h);oe.position.set(qt,mt,Z+.045),e.add(oe);const ge=new at(new le(.022,.022,.06,8),$);ge.rotation.z=Math.PI*.5,ge.position.set(qt+(qt<j?.1:-.1),mt-.02,Z+.065),e.add(ge)}const ht=new md([new D(_t+.1,mt-.02,Z+.065),new D(j-.42,mt-.22,Z+.085),new D(j+.42,mt-.24,Z+.085),new D(tt-.1,mt-.02,Z+.065)]),Ht=new at(new $c(ht,18,.015,7,!1),vt);e.add(Ht);for(const[qt,oe]of[[.28,dt],[.72,Lt]]){const ge=ht.getPoint(qt),Vt=new at(new le(.02,.02,.036,8),oe);Vt.rotation.z=Math.PI*.5,Vt.position.copy(ge),e.add(Vt)}}if((X*7+J*13)%3===0){const Z=2+(X+J)%2;for(let _t=0;_t<Z;_t++){const tt=(X*17+J*29+_t*11)%100/100*Math.PI*2,mt=.85+(_t*37+X)%10*.05,ht=j+Math.cos(tt)*mt,Ht=K+Math.sin(tt)*mt,qt=.09+_t*13%6*.025,oe=.045+_t*19%4*.015,ge=.08+_t*11%5*.022,Vt=new at(new Za(Math.max(qt,ge)*.58,0),_t%3===0?h:n);Vt.scale.set(1,oe/Math.max(qt,ge),ge/qt),Vt.position.set(ht,oe*.55,Ht),Vt.rotation.set(_t*.6,_t*1.3,_t*.4),e.add(Vt),Ot.push({kind:"debris",mesh:Vt,material:_t%3===0?"metal":"concrete",mass:_t%3===0?1.8:1.3}),jt.push({type:"debris",label:_t%3===0?"Подобрать обломок":"Подобрать камень",group:Vt,hitPos:Vt.position.clone(),radius:.7,collected:!1})}}}}const Be=(J,X,j,K=!0)=>{if(!j.length)return;const Mt=new ud(J,X,j.length);for(let Z=0;Z<j.length;Z++)Mt.setMatrixAt(Z,j[Z]);Mt.instanceMatrix.needsUpdate=!0,Mt.receiveShadow=K,e.add(Mt)};Be(ee,n,At.mat,!0),Be(ee,i,At.alt,!0),Be(ee,a,At.clean,!0),Be(ee,r,At.stencil,!0),Be(De,o,Nt,!0),Be(Ue,l,Tt,!1),Be($t,F,yt,!1),Be(he,F,se,!1),Be(Ye,z,ce,!1),Be(we,l,kt.beam,!1),Be(qe,c,kt.duct,!1),Be(re,it,kt.flangeDuct,!1),Be(N,E,kt.grille,!1),Be(rt,u,kt.pipe,!1),Be(bt,it,kt.hanger,!1),Be(wt,it,kt.flange,!1),Be(Rt,it,kt.bbNS,!1),Be(Xe,it,kt.bbEW,!1),Be(R,l,kt.crownNS,!1),Be(b,l,kt.crownEW,!1),Be(k,n,kt.pilaster,!1),Be(st,it,kt.cap,!1),Be(Ft,it,kt.foot,!1),Be(ar,ir,_s,!1),Be(ui,sr,ha,!1);const _o=[[2,1,1.05],[5,2,1.15],[9,2,.95],[3,5,1.1],[6,5,1.35],[9,5,1],[2,7,1.2],[7,8,1.05],[10,9,1.15]],Mo=new An(2.2,2.2);for(const[J,X,j]of _o){const K=new at(Mo,C);K.rotation.x=-Math.PI*.5,K.position.set(J*ot+(J%2===0?.25:-.2),.012,X*ot+(X%2===0?-.2:.25)),K.scale.set(j,j*.85,1),K.rotation.z=(J*1.7+X*.9)%Math.PI,e.add(K),Wt.push({x:K.position.x,z:K.position.z,radius:.88*j})}const kn=(J,X,j,K,Mt,Z=!1)=>{const _t=J*ot,tt=X*ot,mt=new fn;mt.position.set(_t,Re,tt);const ht=new at(new Qt(.2,.06,.2),h);ht.position.y=-.03,mt.add(ht);for(const Et of[-.46,.46]){const Kt=new at(new le(.012,.012,.24,6),h);Kt.position.set(Et,-.12,0),mt.add(Kt)}const Ht=new at(new Qt(1.36,.045,.3),T);Ht.position.y=-.22,mt.add(Ht);for(const Et of[-.155,.155]){const Kt=new at(new Qt(1.36,.09,.018),T);Kt.position.set(0,-.26,Et),Kt.rotation.x=Et<0?.32:-.32,mt.add(Kt)}for(const Et of[-.62,.62]){const Kt=new at(new Qt(.06,.1,.28),h);Kt.position.set(Et,-.265,0),mt.add(Kt)}const qt=h_(j);for(const Et of[-.068,.068]){const Kt=new at(new le(.022,.022,1.18,12),qt);Kt.rotation.z=Math.PI*.5,Kt.position.set(0,-.275,Et),mt.add(Kt)}for(let Et=-2;Et<=2;Et++){const Kt=new at(new Qt(.012,.012,.31),h);Kt.position.set(Et*.26,-.322,0),mt.add(Kt)}for(const Et of[-.11,.11]){const Kt=new at(new Qt(1.22,.01,.01),h);Kt.position.set(0,-.322,Et),mt.add(Kt)}const oe=new at(new le(.01,.01,.22,6),et);oe.position.set(-.18,-.11,.05),mt.add(oe);const ge=new La({map:L,color:j,transparent:!0,opacity:.28,depthWrite:!1,blending:yi}),Vt=new Hr(ge);Vt.position.set(0,-.32,0),Vt.scale.set(2,.88,1),mt.add(Vt);const ne=new Yn({map:I,color:j,transparent:!0,opacity:.11,depthWrite:!1,side:ai,blending:yi}),Ie=new at(new le(.32,1.55,2.75,16,1,!0),ne);Ie.position.set(0,-1.68,0),mt.add(Ie),e.add(mt);const ue={color:new te(j),intensity:K,distance:Mt};Me.push({pos:new D(_t,Re-.52,tt),light:ue,bulbMat:qt,haloMat:ge,coneMat:ne,baseColor:new te(j),offColor:new te(1447444),flicker:Z,phase:Math.random()*100,baseIntensity:K,isOn:!0})};kn(1,1,9383462,2.5,11,!1),kn(6,1,9736582,2.6,12,!0),kn(11,1,8685950,2.2,10,!0),kn(2,5,9275772,2.3,11,!0),kn(6,5,9999234,2.8,12,!0),kn(10,5,8620157,2.1,10,!1),kn(1,9,8815222,2.1,10,!0),kn(6,9,9275772,2.4,11,!1),kn(11,9,9383462,2.7,11,!1);const yo=(J,X,j,K,Mt,Z,_t=!0)=>{const tt=new at(Ce(j,K,Mt,1.4),Z);return tt.position.set(J,K*.5,X),tt.castShadow=!0,tt.receiveShadow=!0,e.add(tt),_t&&ut.push({minX:J-j*.5,maxX:J+j*.5,minZ:X-Mt*.5,maxZ:X+Mt*.5}),tt},$i=(J,X,j="olive")=>{const K=new fn;K.position.set(J,.47,X);const Mt=j==="red"?v:m,Z=new at(new le(.305,.305,.92,36),Mt);Z.castShadow=!0,Z.receiveShadow=!0,K.add(Z);for(const mt of[-1,1]){const ht=new at(new Oi(.302,.016,12,36),h);ht.rotation.x=Math.PI*.5,ht.position.y=mt*.456,K.add(ht)}for(const mt of[-.16,.16]){const ht=new at(new Oi(.307,.015,10,36),Mt);ht.rotation.x=Math.PI*.5,ht.position.y=mt,K.add(ht)}const _t=new at(new le(.288,.288,.012,36),h);_t.position.y=.448,K.add(_t);for(const[mt,ht,Ht]of[[.14,.08,.036],[-.15,-.07,.02]]){const qt=new at(new le(Ht*1.25,Ht*1.35,.02,16),c);qt.position.set(mt,.458,ht),K.add(qt);const oe=new at(new le(Ht,Ht,.022,6),$);oe.position.set(mt,.468,ht),K.add(oe)}e.add(K);const tt=Q(J,X,.96,.96);Ot.push({kind:"barrel",mesh:K,shadow:tt,radius:.318,height:.94,material:"metal",mass:16})},Zi=(J,X,j,K,Mt,Z,_t=0,tt=!0,mt=0)=>{const ht=new fn;ht.position.set(J,j+Mt*.5,X),ht.rotation.y=_t;const Ht=d[mt%d.length],qt=d[(mt+1)%d.length],oe=new at(new Qt(K-.05,Mt-.05,Z-.05),Ht);oe.castShadow=!0,oe.receiveShadow=!0,ht.add(oe);const ge=.048,Vt=.068;for(const Kt of[-1,1])for(const be of[-1,1]){const ke=new at(new Qt(Vt,Mt,Vt),qt);ke.position.set(Kt*(K*.5-Vt*.45),0,be*(Z*.5-Vt*.45)),ht.add(ke);for(const xe of[-1,1]){const Ke=new at(new Qt(.082,.082,.082),it);Ke.position.set(Kt*(K*.5-.036),xe*(Mt*.5-.036),be*(Z*.5-.036)),ht.add(Ke)}}for(const Kt of[-1,1]){for(const be of[-1,1]){const ke=new at(new Qt(K,Vt,ge),qt);ke.position.set(0,Kt*(Mt*.5-Vt*.45),be*(Z*.5-ge*.45)),ht.add(ke)}for(const be of[-1,1]){const ke=new at(new Qt(ge,Vt,Z),qt);ke.position.set(be*(K*.5-ge*.45),Kt*(Mt*.5-Vt*.45),0),ht.add(ke)}}const ne=Math.hypot(K-Vt*1.4,Mt-Vt*1.4),Ie=Math.atan2(Mt-Vt*1.4,K-Vt*1.4),ue=mt%2===0?1:-1;for(const Kt of[-1,1]){const be=new at(new Qt(ne,.056,.026),qt);be.position.set(0,0,Kt*(Z*.5-.022)),be.rotation.z=(Kt>0?Ie:-Ie)*ue,ht.add(be)}e.add(ht);const Et=j===0?Q(J,X,K*1.48,Z*1.48):null;return Ot.push({kind:"crate",mesh:ht,shadow:Et,w:K,h:Mt,d:Z,material:"wood",mass:j>0?7:28}),ht};Zi(3*ot+1.1,1*ot-1.1,0,.9,.9,.9,.04,!0,0),Zi(3*ot+1.08,1*ot-1.12,.9,.72,.72,.72,-.14,!1,2),$i(1*ot-1.25,2*ot+.9,"olive"),$i(1*ot-.62,2*ot+1.22,"red"),Zi(7*ot+1.2,1*ot-1.1,0,1,.85,.8,-.06,!0,1),yo(9*ot-1.25,1*ot-.9,.65,2.2,1.4,c),$i(11*ot+1.25,2*ot+.7,"red"),Zi(1*ot-1.2,7*ot+1.1,0,.85,.85,.85,.08,!0,2),$i(3*ot+1.2,7*ot-1.1,"olive"),Zi(5*ot+1.25,9*ot+1.1,0,.85,.78,1.18,.03,!0,1),$i(7*ot+1.15,9*ot+1.2,"red");const Ii=(J,X,j="north")=>{const K=J*ot,Mt=X*ot,Z=new fn;j==="north"?Z.position.set(K,2.05,Mt-ot*.5+.008):j==="south"?(Z.position.set(K,2.05,Mt+ot*.5-.008),Z.rotation.y=Math.PI):j==="west"?(Z.position.set(K-ot*.5+.008,2.05,Mt),Z.rotation.y=Math.PI*.5):(Z.position.set(K+ot*.5-.008,2.05,Mt),Z.rotation.y=-Math.PI*.5);const _t=new at(new Qt(.3,.22,.016),it);_t.position.z=.008,Z.add(_t);const tt=new le(.008,.008,.012,6);for(const ti of[-.125,.125])for(const ua of[-.088,.088]){const Nn=new at(tt,zt);Nn.rotation.x=Math.PI*.5,Nn.position.set(ti,ua,.02),Z.add(Nn)}const mt=new at(new Qt(.256,.184,.068),it);mt.position.z=.05,Z.add(mt);const ht=new at(new An(.252,.18),S);ht.position.z=.085,Z.add(ht);for(const ti of[-.132,.132])for(const ua of[-.048,0,.048]){const Nn=new at(new Qt(.012,.012,.056),it);Nn.position.set(ti,ua,.05),Z.add(Nn)}const Ht=new at(new Qt(.272,.012,.098),it);Ht.position.set(0,.094,.062),Z.add(Ht);const qt=-.052,oe=-.004,ge=new at(new le(.052,.056,.028,20),it);ge.rotation.x=Math.PI*.5,ge.position.set(qt,oe,.094),Z.add(ge);const Vt=new at(new Oi(.045,.0055,8,22),et);Vt.position.set(qt,oe,.106),Z.add(Vt);const ne=new at(new le(.043,.043,.008,20),w);ne.rotation.x=Math.PI*.5,ne.position.set(qt,oe,.106),Z.add(ne);const Ie=new at(new Oi(.036,.003,6,20),$);Ie.position.set(qt,oe,.111),Z.add(Ie);const ue=new at(new Qt(.088,.005,.005),it);ue.position.set(qt,oe,.116),Z.add(ue);const Et=new at(new Qt(.005,.088,.005),it);Et.position.set(qt,oe,.116),Z.add(Et);const Kt=.068,be=.024,ke=new at(new le(.019,.022,.018,14),it);ke.rotation.x=Math.PI*.5,ke.position.set(Kt,be,.09),Z.add(ke);const xe=new Yn({color:5208136}),Ke=new at(new Yc(.011,12,8),xe);Ke.scale.set(1,1,.65),Ke.position.set(Kt,be,.096),Z.add(Ke);const Fn=new at(new Qt(.044,.006,.022),it);Fn.position.set(Kt,be+.019,.098),Z.add(Fn);const Hn=new at(new le(.015,.017,.032,8),$);Hn.position.set(.06,.112,.048),Z.add(Hn);const an=new at(new le(.011,.011,.52,8),vt);an.position.set(.06,.38,.048),Z.add(an);const Qn=new at(new Qt(.046,.022,.036),it);Qn.position.set(.06,.48,.038),Z.add(Qn),e.add(Z),me.push({pos:Z.position.clone(),ledMat:xe,cooldown:0,alertTimer:0})};t===1?(Ii(5,1,"north"),Ii(6,5,"north"),Ii(7,9,"south")):(Ii(5,1,"north"),Ii(6,7,"north"),Ii(7,9,"south"));const A=11*ot+ot*.49,V=9*ot,Y=new at(new Qt(.14,2.65,2.15),_);if(Y.position.set(A,1.325,V),e.add(Y),t===2){const J=new at(new An(2.15,2.65),new Yn({color:9345180}));J.rotation.y=-Math.PI*.5,J.position.set(A+.06,1.325,V),e.add(J)}const H=new at(nt,it);H.position.set(A-.03,2.76,V),e.add(H);const W=new Yn({color:9383210}),It=new at(new Qt(.08,.14,.45),W);It.position.set(A-.08,2.98,V),e.add(It);const Bt={type:"elevator",label:t===1?"Лифт закрыт":"Шлюз заблокирован",mesh:Y,open:!1,openProgress:0,baseY:1.325,hitPos:new D(A-.2,1.4,V),radius:1.45};jt.push(Bt);let Pt=null;const Xt=[],Yt=(J,X,j,K=!1,Mt=0,Z=0,_t=0)=>{const tt=J*ot+Z,mt=X*ot+_t;let ht=.82,Ht=tt,qt=mt;if(K)ht=.834,Ht=tt+.22,qt=mt-.12;else{const ge=hl(tt,mt,ft,Mt,.74,.66,.48);e.add(ge.group),ut.push({minX:tt-.33,maxX:tt+.33,minZ:mt-.24,maxZ:mt+.24}),ht=ge.topY+.006}const oe=U_(Ht,qt,ht,Mt+.15,x);e.add(oe),jt.push({type:"note",noteId:j,label:"Прочитать журнал",group:oe,hitPos:new D(Ht,ht+.04,qt),radius:.9,collected:!1})},ae=(J,X,j,K=0,Mt=0,Z=0)=>{const _t=J*ot+Mt,tt=X*ot+Z,mt=hl(_t,tt,ft,K,.72,.68,.48);e.add(mt.group),Q(_t,tt,1.02,.78),Ot.push({kind:"table",mesh:mt.group,w:.68,h:.72,d:.48,material:"metal"}),ut.push({minX:_t-.34,maxX:_t+.34,minZ:tt-.24,maxZ:tt+.24});const ht=L_(ft);ht.group.rotation.order="YXZ",ht.group.rotation.z=Math.PI*.5,ht.group.rotation.y=.42,ht.group.position.set(_t-.04,mt.topY+.045,tt+.02),e.add(ht.group);const Ht=new Hr(new La({map:L,color:ht.haloColor,transparent:!0,opacity:.42,depthWrite:!1,blending:yi}));Ht.position.set(_t-.04,mt.topY+.14,tt+.02),Ht.scale.set(.62,.42,1),e.add(Ht);const qt=new at(new le(.032,.032,.022,12),h);qt.position.set(_t+.16,mt.topY+.011,tt-.08),e.add(qt),jt.push({type:"battery",id:j,label:"Батарейка для фонаря",group:ht.group,halo:Ht,hitPos:new D(_t,mt.topY+.08,tt),radius:.85,collected:!1})};if(t===1){const J=11*ot,X=9*ot+ot*.5-.09,j=new fn;j.position.set(J,1.42,X);const K=new at(new Qt(.96,1.06,.18),it);j.add(K);const Mt=new at(new An(.94,1.04),P);Mt.rotation.y=Math.PI,Mt.position.z=-.092,j.add(Mt);for(const ht of[-.32,.32]){const Ht=new at(new le(.016,.016,.09,8),zt);Ht.position.set(.475,ht,-.09),j.add(Ht)}const Z=new at(new Qt(.04,.14,.03),zt);Z.position.set(-.42,0,-.105),j.add(Z);const _t=[];for(let ht=0;ht<3;ht++){const Ht=(ht-1)*.255,qt=new at(new Qt(.16,.34,.03),et);qt.position.set(Ht,.01,-.105),j.add(qt);for(const Vt of[-.12,.12]){const ne=new at(new Qt(.09,.036,.048),$);ne.position.set(Ht,.01+Vt,-.125),j.add(ne)}const oe=new Pe({color:1710359,emissive:9383210,emissiveIntensity:1.05,roughness:.4}),ge=new at(new le(.022,.022,.028,12),oe);ge.rotation.x=Math.PI*.5,ge.position.set(Ht,.22,-.102),j.add(ge),_t.push(oe)}for(const ht of[-.26,-.09,.22]){const Ht=new at(new le(.026,.03,.055,8),$);Ht.position.set(ht,-.555,-.01),j.add(Ht);const qt=new at(new le(.018,.018,.88,8),vt);qt.position.set(ht,-1,-.01),j.add(qt)}const tt={color:new te(9383210),intensity:1.4,distance:4.5,pos:new D(J,1.57,X-.55)};e.add(j),Pt={type:"panel",label:"Щиток",mesh:K,installed:0,slotMeshes:_t,panelLight:tt,hitPos:new D(J,1.42,X-.18),radius:1.1},jt.push(Pt);const mt=(ht,Ht,qt,oe=0,ge=0,Vt=0)=>{const ne=ht*ot+ge,Ie=Ht*ot+Vt,ue=hl(ne,Ie,ft,oe,.82,.84,.56);e.add(ue.group),Q(ne,Ie,1.24,.92),Ot.push({kind:"table",mesh:ue.group,w:.84,h:.82,d:.56,material:"metal"}),ut.push({minX:ne-.42,maxX:ne+.42,minZ:Ie-.28,maxZ:Ie+.28});const Et=new at(new Qt(.46,.012,.28),et);Et.position.set(ne,ue.topY+.006,Ie),Et.rotation.y=oe,e.add(Et);const Kt=D_(ft);Kt.group.position.set(ne,ue.topY+.068,Ie),Kt.group.rotation.y=oe+.08,e.add(Kt.group);const be=new Hr(new La({map:L,color:Kt.haloColor,transparent:!0,opacity:.48,depthWrite:!1,blending:yi}));be.position.set(ne,ue.topY+.18,Ie),be.scale.set(.75,.48,1),e.add(be),jt.push({type:"fuse",id:qt,label:"Предохранитель для щитка",group:Kt.group,halo:be,hitPos:new D(ne,ue.topY+.09,Ie),radius:.9,collected:!1})};mt(11,1,"f1",0,0,-1.18),mt(1,9,"f2",Math.PI,0,1.18),mt(6,5,"f3",0,0,-1.18),ae(6,1,"b1",0,0,-1.18),ae(1,5,"b2",Math.PI*.5,-1.18,0),Yt(11,1,"n1",!0,0,0,-1.18),Yt(1,9,"n2",!0,Math.PI,0,1.18)}else{const J=[[11,1,"v1",Math.PI],[1,9,"v2",0]];for(const[X,j,K,Mt]of J){const Z=X*ot,_t=j*ot,tt=F_(Z,_t,ft);tt.group.rotation.y=Mt,e.add(tt.group),ut.push({minX:Z-.28,maxX:Z+.28,minZ:_t-.28,maxZ:_t+.28});const mt={type:"valve",id:K,label:"Сбросить давление",wheel:tt.wheel,light:tt.light,valveRed:tt.valveRed,turned:!1,turnProgress:0,hitPos:new D(Z,1.32,_t),radius:1.15};Xt.push(mt),jt.push(mt)}ae(6,4,"b3",0,0,-1.05),ae(6,9,"b4",Math.PI,0,1.18),Yt(9,9,"n3",!1,Math.PI,0,1.18)}return{stage:t,levelGroup:e,colliders:ut,wallBoxes:Gt,physicsSpecs:Ot,puddles:Wt,lamps:Me,sensors:me,interactables:jt,patrolTiles:Jt,elevatorTarget:Bt,elevIndicatorMat:W,elevatorLamp:Me[Me.length-1],panelTarget:Pt,valves:Xt,spawnPlayer:{x:1*ot,z:1*ot,yaw:-Math.PI*.5},spawnEntity:t===1?{x:10*ot,z:5*ot}:{x:10*ot,z:3*ot}}}function Cu(s,t=4,e=!1){const n=Math.floor(s.sampleRate*t),i=s.createBuffer(1,n,s.sampleRate),a=i.getChannelData(0);let r=0,o=0,l=0,c=0,h=0,u=0,d=0;for(let f=0;f<n;f++){const g=Math.random()*2-1;e?(r=.99886*r+g*.0555179,o=.99332*o+g*.0750759,l=.969*l+g*.153852,c=.8665*c+g*.3104856,h=.55*h+g*.5329522,u=-.7616*u-g*.016898,a[f]=(r+o+l+c+h+u+d+g*.5362)*.11,d=g*.115926):a[f]=g}return i}function N_(s,t=3.2,e=2.6){const n=s.sampleRate,i=Math.floor(n*t),a=s.createBuffer(2,i,n),r=[[.011,.55],[.019,.42],[.027,.36],[.038,.3],[.049,.24],[.067,.19]];for(let o=0;o<2;o++){const l=a.getChannelData(o);let c=0;for(let u=0;u<i;u++){const d=u/i,f=(Math.random()*2-1)*Math.pow(1-d,e),g=.28+.6*d;c=c*g+f*(1-g),l[u]=c*.66}const h=o===0?0:.0024;for(const[u,d]of r){const f=Math.floor((u+h)*n);if(f+3<i){const g=(f+o)%2===0?1:-1;l[f]+=g*d*.75,l[f+1]+=g*d*.38,l[f+2]-=g*d*.18}}}return a}class B_{constructor(){this.ctx=null,this.master=null,this.dryBus=null,this.reverbSend=null,this.noiseBuf=null,this.pinkBuf=null,this.volume=.85,this.muted=!1,this.initialized=!1,this.lampNodes=[],this.entityPanner=null,this.entityOccFilter=null,this.entityOccGain=null,this.entityOccRevSend=null,this.entityBreathGain=null,this.entityBreathFilter=null,this.entityStepTimer=0,this.occTimer=0,this.precomputed=null,this.prewarmPromise=null,this.lastListenerPos={x:0,y:1.6,z:0},this.droneGain=null,this.tensionFilter=null,this.heartTimer=0,this.breathTimer=0,this.ambientEventTimer=2.5,this.powerHumOsc=null,this.powerHumGain=null,this.stepIndex=0,this.lastStepPitch=1,this.lastEntityStepPitch=1,this.brownBuf=null,this.forwardTmp={x:0,y:0,z:-1},this.upTmp={x:0,y:1,z:0}}prewarm(){return this.prewarmPromise?this.prewarmPromise:(this.prewarmPromise=new Promise(t=>{try{const e=new Worker(new URL(""+new URL("audioWorker-BuvdOZqo.js",import.meta.url).href,import.meta.url),{type:"module"});e.onmessage=n=>{this.precomputed=n.data,e.terminate(),t()},e.onerror=()=>{e.terminate(),t()},e.postMessage({sampleRate:48e3})}catch{t()}}),this.prewarmPromise)}_wrapBuffer(t,e){const n=this.ctx.createBuffer(1,t.length,e);return n.copyToChannel(t,0),n}init(){if(this.initialized){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.precomputed;e&&e.sampleRate===this.ctx.sampleRate?(this.noiseBuf=this._wrapBuffer(e.white,e.sampleRate),this.pinkBuf=this._wrapBuffer(e.pink,e.sampleRate),this.brownBuf=this._wrapBuffer(e.brown,e.sampleRate)):e?(this.noiseBuf=this._wrapBuffer(e.white,e.sampleRate),this.pinkBuf=this._wrapBuffer(e.pink,e.sampleRate),this.brownBuf=this._wrapBuffer(e.brown,e.sampleRate)):(this.noiseBuf=Cu(this.ctx,4,!1),this.pinkBuf=Cu(this.ctx,5,!0),this.brownBuf=(()=>{const r=Math.floor(this.ctx.sampleRate*4),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),l=o.getChannelData(0);let c=0;for(let h=0;h<r;h++){const u=Math.random()*2-1;c=(c+.045*u)/1.045,l[h]=c*3.4}return o})());const n=this.ctx.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=18,n.ratio.value=6,n.attack.value=.008,n.release.value=.16,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(n),n.connect(this.ctx.destination),this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=1,this.dryBus.connect(this.master);const i=this.ctx.createConvolver();if(e&&e.irL&&e.irR){const r=this.ctx.createBuffer(2,e.irL.length,e.sampleRate);r.copyToChannel(e.irL,0),r.copyToChannel(e.irR,1),i.buffer=r}else i.buffer=N_(this.ctx,3.1,2.5);this.precomputed=null;const a=this.ctx.createGain();a.gain.value=.42,this.reverbSend=this.ctx.createGain(),this.reverbSend.gain.value=1,this.reverbSend.connect(i),i.connect(a),a.connect(this.master),this._startAmbientBeds(),this._setupEntityLoop(),this.initialized=!0}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.04)}setPaused(t){if(!this.ctx||!this.master)return;const e=t?this.volume*.22:this.volume;this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.08)}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}_startAmbientBeds(){const t=this.ctx.currentTime;this.droneGain=this.ctx.createGain(),this.droneGain.gain.value=.13,this.tensionFilter=this.ctx.createBiquadFilter(),this.tensionFilter.type="lowpass",this.tensionFilter.frequency.value=110,this.tensionFilter.Q.value=2.2;const e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=38;const n=this.ctx.createOscillator();n.type="triangle",n.frequency.value=57.1;const i=this.ctx.createOscillator();i.type="sine",i.frequency.value=29;const a=this.ctx.createGain();a.gain.value=.35;const r=this.ctx.createGain();r.gain.value=.22;const o=this.ctx.createGain();o.gain.value=.55,e.connect(a),a.connect(this.tensionFilter),n.connect(r),r.connect(this.tensionFilter),i.connect(o),o.connect(this.tensionFilter),this.tensionFilter.connect(this.droneGain),this.droneGain.connect(this.dryBus);const l=this.ctx.createBufferSource();l.buffer=this.pinkBuf,l.loop=!0;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=195,c.Q.value=2.4;const h=this.ctx.createOscillator();h.frequency.value=.085;const u=this.ctx.createGain();u.gain.value=78,h.connect(u),u.connect(c.frequency);const d=this.ctx.createGain();d.gain.value=.095,l.connect(c),c.connect(d),d.connect(this.dryBus),d.connect(this.reverbSend),this.powerHumOsc=this.ctx.createOscillator(),this.powerHumOsc.type="sawtooth",this.powerHumOsc.frequency.value=50;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=180,this.powerHumGain=this.ctx.createGain(),this.powerHumGain.gain.value=0,this.powerHumOsc.connect(f),f.connect(this.powerHumGain),this.powerHumGain.connect(this.dryBus),e.start(t),n.start(t),i.start(t),l.start(t),h.start(t),this.powerHumOsc.start(t)}_makePanner(t,e,n,i=1.6,a=24,r=1.6){const o=this.ctx.createPanner();return o.panningModel="HRTF",o.distanceModel="inverse",o.refDistance=i,o.maxDistance=a,o.rolloffFactor=r,o.positionX.value=t,o.positionY.value=e,o.positionZ.value=n,o}_connectOccludedPanner(t,e=3.2,n=26,i=.9,a=.42){const r=this._makePanner(t.x,t.y,t.z,e,n,i);r.panningModel="equalpower";const o=this.lastListenerPos,l=cl(o.x,o.z,t.x,t.z),c=Math.hypot(t.x-o.x,t.z-o.z),h=[16e3,920,460,260][l],u=18e3/(1+Math.max(0,c-5)*.09),d=this.ctx.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.min(h,u),d.Q.value=.72;const f=this.ctx.createGain();f.gain.value=[1,.76,.54,.34][l];const g=this.ctx.createGain();return g.gain.value=a+l*.12,r.connect(d),d.connect(f),f.connect(this.dryBus),d.connect(g),g.connect(this.reverbSend),r}registerFlickerLamps(t){if(this.initialized){for(const e of this.lampNodes)try{e.osc.stop(),e.panner.disconnect()}catch{}this.lampNodes=[];for(const e of t){if(!e.flicker)continue;const n=this._makePanner(e.pos.x,e.pos.y,e.pos.z,1,14,1.9),i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=98+Math.random()*6;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=260,a.Q.value=3.2;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=1800;const o=this.ctx.createGain();o.gain.value=0,i.connect(a),a.connect(o),o.connect(n),n.connect(r),r.connect(this.dryBus),r.connect(this.reverbSend),i.start(),this.lampNodes.push({lamp:e,osc:i,gain:o,panner:n,occFilter:r})}}}_setupEntityLoop(){this.entityPanner=this._makePanner(0,1.5,-20,3,32,1.05),this.entityPanner.panningModel="equalpower",this.entityOccFilter=this.ctx.createBiquadFilter(),this.entityOccFilter.type="lowpass",this.entityOccFilter.frequency.value=12e3,this.entityOccFilter.Q.value=.72,this.entityOccGain=this.ctx.createGain(),this.entityOccGain.gain.value=1,this.entityOccRevSend=this.ctx.createGain(),this.entityOccRevSend.gain.value=.65,this.entityPanner.connect(this.entityOccFilter),this.entityOccFilter.connect(this.entityOccGain),this.entityOccGain.connect(this.dryBus),this.entityOccFilter.connect(this.entityOccRevSend),this.entityOccRevSend.connect(this.reverbSend);const t=this.ctx.createBufferSource();t.buffer=this.pinkBuf,t.loop=!0,this.entityBreathFilter=this.ctx.createBiquadFilter(),this.entityBreathFilter.type="bandpass",this.entityBreathFilter.frequency.value=320,this.entityBreathFilter.Q.value=5.5;const e=this.ctx.createOscillator();e.frequency.value=.55;const n=this.ctx.createGain();n.gain.value=140,e.connect(n),n.connect(this.entityBreathFilter.frequency),this.entityBreathGain=this.ctx.createGain(),this.entityBreathGain.gain.value=.08,t.connect(this.entityBreathFilter),this.entityBreathFilter.connect(this.entityBreathGain),this.entityBreathGain.connect(this.entityPanner),t.start(),e.start()}updateListener(t){if(!this.initialized||!this.ctx)return;const e=this.ctx.listener,n=t.position;this.lastListenerPos.x=n.x,this.lastListenerPos.y=n.y,this.lastListenerPos.z=n.z,t.updateMatrixWorld();const i=t.matrixWorld.elements,a=-i[8],r=-i[9],o=-i[10],l=i[4],c=i[5],h=i[6];if(e.positionX){const u=this.ctx.currentTime;e.positionX.setTargetAtTime(n.x,u,.01),e.positionY.setTargetAtTime(n.y,u,.01),e.positionZ.setTargetAtTime(n.z,u,.01),e.forwardX.setTargetAtTime(a,u,.01),e.forwardY.setTargetAtTime(r,u,.01),e.forwardZ.setTargetAtTime(o,u,.01),e.upX.setTargetAtTime(l,u,.01),e.upY.setTargetAtTime(c,u,.01),e.upZ.setTargetAtTime(h,u,.01)}else e.setPosition&&(e.setPosition(n.x,n.y,n.z),e.setOrientation(a,r,o,l,c,h))}update(t,e){if(!this.initialized||!this.ctx||e.paused||e.ended)return;const n=this.ctx.currentTime;this.occTimer-=t;const i=this.occTimer<=0;if(i&&(this.occTimer=.1),this.entityPanner&&e.entityPos){this.entityPanner.positionX.setTargetAtTime(e.entityPos.x,n,.03),this.entityPanner.positionY.setTargetAtTime(1.55,n,.03),this.entityPanner.positionZ.setTargetAtTime(e.entityPos.z,n,.03);const o=e.entityMode==="chase";if(this.entityBreathGain.gain.setTargetAtTime(o?.52:.24,n,.12),this.entityBreathFilter.frequency.setTargetAtTime(o?680:380,n,.15),i&&this.entityOccFilter&&e.playerPos){const l=cl(e.playerPos.x,e.playerPos.z,e.entityPos.x,e.entityPos.z),c=[16e3,1050,560,340][l],h=18e3/(1+Math.max(0,e.entityDist-4)*.09);this.entityOccFilter.frequency.setTargetAtTime(Math.min(c,h),n,.075),this.entityOccGain.gain.setTargetAtTime([1,.78,.56,.36][l],n,.08),this.entityOccRevSend.gain.setTargetAtTime(.55+l*.12,n,.09)}e.entityStepped&&this.playEntityStep(o?.92:.62)}const a=Math.max(0,Math.min(1,1-(e.entityDist-2.2)/16));this.droneGain&&this.tensionFilter&&(this.droneGain.gain.setTargetAtTime(.11+a*.24,n,.15),this.tensionFilter.frequency.setTargetAtTime(95+a*240,n,.18));for(const o of this.lampNodes){const l=o.lamp.isOn?.018:0;if(o.gain.gain.setTargetAtTime(l,n,.015),i&&o.occFilter&&e.playerPos){const c=cl(e.playerPos.x,e.playerPos.z,o.lamp.pos.x,o.lamp.pos.z);o.occFilter.frequency.setTargetAtTime([2800,620,280,160][c],n,.12)}}let r=0;if(a>.16||e.stamina<.35){const o=Math.max(a,(.35-e.stamina)*1.6),l=64+o*96;this.heartTimer-=t,this.heartTimer<=0&&(this.heartTimer=60/l,this.playHeartbeat(Math.min(1,o)),r=Math.min(1,o))}if(e.stamina<.72||a>.45){const o=Math.max((.72-e.stamina)/.72,(a-.35)*1.1);this.breathTimer-=t,this.breathTimer<=0&&(this.breathTimer=1.65-o*.78,this.playPlayerBreath(Math.max(.1,Math.min(.85,o))))}return this.ambientEventTimer-=t,this.ambientEventTimer<=0&&(this.ambientEventTimer=2.6+Math.random()*5.2,this._triggerAmbientEvent(e.playerPos)),r}playFootstep(t,e,n){if(!this.initialized||!this.brownBuf)return;const i=this.ctx.currentTime,a=this.stepIndex++%2===0;let r=.84+Math.random()*.34;Math.abs(r-this.lastStepPitch)<.08&&(r=r>1?r-.14:r+.14),this.lastStepPitch=r;const o=a?.96:1.05,c=(n?.15:e?.42:.27)*(.86+Math.random()*.28),h=this.ctx.createStereoPanner();h.pan.value=(a?-.13:.13)+(Math.random()-.5)*.05,h.connect(this.dryBus);const u=this.ctx.createGain();u.gain.value=t?.42:e?.36:.26,h.connect(u),u.connect(this.reverbSend);const d=e?.095:n?.065:.082,f=this.ctx.createBufferSource();f.buffer=this.brownBuf;const g=Math.random()*3.1,y=this.ctx.createBiquadFilter();y.type="bandpass",y.frequency.value=(e?118:96)*r*o,y.Q.value=1.6+Math.random()*.9;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.value=(t?290:255)*r*(.9+Math.random()*.25),p.Q.value=1.4+Math.random()*.8;const m=this.ctx.createGain();m.gain.setValueAtTime(.001,i),m.gain.linearRampToValueAtTime(c*1.15,i+.004+Math.random()*.004),m.gain.exponentialRampToValueAtTime(.001,i+d),f.connect(y),f.connect(p),y.connect(m),p.connect(m),m.connect(h),f.start(i,g,d+.02);const v=(e?.036:n?.092:.062)*(.85+Math.random()*.35),T=(e?.075:.115)*(.85+Math.random()*.3),_=this.ctx.createBufferSource();_.buffer=this.pinkBuf;const C=this.ctx.createBiquadFilter();C.type="bandpass";const S=(t?520:380)*r;C.frequency.setValueAtTime(S,i+v),C.frequency.exponentialRampToValueAtTime(S*(1.85+Math.random()*.55),i+v+T),C.Q.value=t?.9:1.5+Math.random()*.7;const w=this.ctx.createGain();w.gain.setValueAtTime(.001,i+v),w.gain.linearRampToValueAtTime(c*(t?.52:.34),i+v+.014),w.gain.exponentialRampToValueAtTime(.001,i+v+T),_.connect(C),C.connect(w),w.connect(h),_.start(i+v,Math.random()*3.8,T+.03);const x=t?1:e?3+Math.floor(Math.random()*2):2+Math.floor(Math.random()*2);for(let E=0;E<x;E++){const P=i+.008+Math.random()*(v+.075),I=.007+Math.random()*.013,L=this.ctx.createBufferSource();L.buffer=this.pinkBuf;const B=this.ctx.createBiquadFilter();B.type="bandpass",B.frequency.value=950+Math.random()*1950,B.Q.value=3.6+Math.random()*2.4;const G=this.ctx.createGain(),U=c*(.045+Math.random()*.11);G.gain.setValueAtTime(.001,P),G.gain.linearRampToValueAtTime(U,P+.002),G.gain.exponentialRampToValueAtTime(.001,P+I),L.connect(B),B.connect(G),G.connect(h),L.start(P,Math.random()*3.5,I+.01)}if(t){const E=this.ctx.createBufferSource();E.buffer=this.brownBuf;const P=this.ctx.createBiquadFilter();P.type="lowpass",P.frequency.value=(e?480:340)*r;const I=this.ctx.createGain();I.gain.setValueAtTime(.001,i+.004),I.gain.linearRampToValueAtTime(c*.92,i+.011),I.gain.exponentialRampToValueAtTime(.001,i+.085),E.connect(P),P.connect(I),I.connect(h),E.start(i+.004,Math.random()*2.5,.11);const L=[{d:.008,f0:900,f1:1850,dur:.15,q:1,a:.46},{d:.038+Math.random()*.02,f0:2100,f1:980,dur:.19,q:1.45,a:.3}];for(const q of L){const Q=this.ctx.createBufferSource();Q.buffer=this.pinkBuf;const et=this.ctx.createBiquadFilter();et.type="bandpass",et.frequency.setValueAtTime(q.f0*(.88+Math.random()*.24),i+q.d),et.frequency.exponentialRampToValueAtTime(q.f1*(.88+Math.random()*.24),i+q.d+q.dur),et.Q.value=q.q;const it=this.ctx.createGain();it.gain.setValueAtTime(.001,i+q.d),it.gain.linearRampToValueAtTime(c*q.a,i+q.d+.018),it.gain.exponentialRampToValueAtTime(.001,i+q.d+q.dur),Q.connect(et),et.connect(it),it.connect(h),Q.start(i+q.d,Math.random()*3,q.dur+.04)}const B=e?8:6;for(let q=0;q<B;q++){const Q=i+.022+Math.random()*.165,et=.009+Math.random()*.014,it=520+Math.random()*1650,vt=this.ctx.createOscillator();vt.type="sine",vt.frequency.setValueAtTime(it,Q),vt.frequency.exponentialRampToValueAtTime(it*(1.28+Math.random()*.36),Q+et);const dt=this.ctx.createGain(),Lt=c*(.045+Math.random()*.085);dt.gain.setValueAtTime(.001,Q),dt.gain.linearRampToValueAtTime(Lt,Q+.002),dt.gain.exponentialRampToValueAtTime(.001,Q+et),vt.connect(dt),dt.connect(h),vt.start(Q),vt.stop(Q+et+.005)}const G=i+(e?.075:.115)+Math.random()*.03,U=this.ctx.createBufferSource();U.buffer=this.pinkBuf;const F=this.ctx.createBiquadFilter();F.type="bandpass",F.frequency.setValueAtTime(480+Math.random()*120,G),F.frequency.exponentialRampToValueAtTime(1180+Math.random()*240,G+.085),F.Q.value=1.9;const z=this.ctx.createGain();z.gain.setValueAtTime(.001,G),z.gain.linearRampToValueAtTime(c*.24,G+.016),z.gain.exponentialRampToValueAtTime(.001,G+.095),U.connect(F),F.connect(z),z.connect(h),U.start(G,Math.random()*3,.12)}if(!n||Math.random()<.6){const E=i+.02+Math.random()*.055,P=.08+Math.random()*.07,I=this.ctx.createBufferSource();I.buffer=this.pinkBuf;const L=this.ctx.createBiquadFilter();L.type="bandpass",L.frequency.value=1400+Math.random()*1100,L.Q.value=1.6;const B=this.ctx.createGain();B.gain.setValueAtTime(.001,E),B.gain.linearRampToValueAtTime(c*(.07+Math.random()*.07),E+.024),B.gain.exponentialRampToValueAtTime(.001,E+P),I.connect(L),L.connect(B),B.connect(h),I.start(E,Math.random()*3.8,P+.02)}}playEntityStep(t=.6){if(!this.initialized||!this.entityPanner||!this.brownBuf)return;const e=this.ctx.currentTime;let n=.8+Math.random()*.4;Math.abs(n-this.lastEntityStepPitch)<.1&&(n=n>1?n-.15:n+.15),this.lastEntityStepPitch=n;const i=this.ctx.createBufferSource();i.buffer=this.brownBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=110*n,a.Q.value=1.1;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=310*n,r.Q.value=1.3;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,e),o.gain.linearRampToValueAtTime(1.15*t,e+.008),o.gain.exponentialRampToValueAtTime(.001,e+.24),i.connect(a),i.connect(r),a.connect(o),r.connect(o),o.connect(this.entityPanner),i.start(e,Math.random()*2.8,.26);const l=.045+Math.random()*.06,c=.16+Math.random()*.18,h=this.ctx.createBufferSource();h.buffer=this.pinkBuf;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(640+Math.random()*340,e+l),u.frequency.exponentialRampToValueAtTime(310+Math.random()*140,e+l+c),u.Q.value=2.6+Math.random()*1.4;const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e+l),d.gain.linearRampToValueAtTime(.42*t,e+l+.045),d.gain.exponentialRampToValueAtTime(.001,e+l+c),h.connect(u),u.connect(d),d.connect(this.entityPanner),h.start(e+l,Math.random()*2.8,c+.03);for(let f=0;f<2;f++){const g=e+.015+Math.random()*.12,y=this.ctx.createBufferSource();y.buffer=this.pinkBuf;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.value=920+Math.random()*1200,p.Q.value=2.8;const m=this.ctx.createGain();m.gain.setValueAtTime(.001,g),m.gain.linearRampToValueAtTime(.18*t,g+.004),m.gain.exponentialRampToValueAtTime(.001,g+.025+Math.random()*.02),y.connect(p),p.connect(m),m.connect(this.entityPanner),y.start(g,Math.random()*3,.05)}}playFlashlightClick(t){if(!this.initialized)return;const e=this.ctx.currentTime;(t?[2400,1450]:[1850,980]).forEach((i,a)=>{const r=e+a*.022,o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=i,l.Q.value=4;const c=this.ctx.createGain();c.gain.setValueAtTime(.26,r),c.gain.exponentialRampToValueAtTime(.001,r+.022),o.connect(l),l.connect(c),c.connect(this.dryBus),o.start(r,Math.random(),.03)})}playPickup(t="fuse"){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(t==="stone"?760:980,e),i.frequency.exponentialRampToValueAtTime(t==="stone"?420:560,e+.11),i.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.24,e+.016),a.gain.exponentialRampToValueAtTime(.001,e+.13),n.connect(i),i.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2.5,.15);const r=this.ctx.createBufferSource();r.buffer=this.brownBuf;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=t==="battery"?190:t==="stone"?280:230;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e+.018),l.gain.linearRampToValueAtTime(t==="battery"?.42:.34,e+.024),l.gain.exponentialRampToValueAtTime(.001,e+.1),r.connect(o),o.connect(l),l.connect(this.dryBus),r.start(e+.018,Math.random()*2,.12);const c=t==="fuse"?[{d:.028,f:2150,dur:.024,a:.14},{d:.062,f:3180,dur:.018,a:.1}]:t==="stone"?[{d:.022,f:420,dur:.026,a:.18},{d:.024,f:960,dur:.016,a:.12}]:[{d:.032,f:1480,dur:.02,a:.13}];for(const h of c){const u=this.ctx.createOscillator();u.type="triangle",u.frequency.setValueAtTime(h.f+(Math.random()-.5)*140,e+h.d),u.frequency.exponentialRampToValueAtTime(h.f*.9,e+h.d+h.dur);const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e+h.d),d.gain.linearRampToValueAtTime(h.a,e+h.d+.002),d.gain.exponentialRampToValueAtTime(.001,e+h.d+h.dur),u.connect(d),d.connect(this.dryBus),d.connect(this.reverbSend),u.start(e+h.d),u.stop(e+h.d+h.dur+.008)}}playInstallFuse(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(42,e+.18);const i=this.ctx.createGain();i.gain.setValueAtTime(.45,e),i.gain.exponentialRampToValueAtTime(.001,e+.24),n.connect(i),i.connect(this.dryBus),i.connect(this.reverbSend),n.start(e),n.stop(e+.26);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2800,r.Q.value=3;const o=this.ctx.createGain();o.gain.setValueAtTime(.26,e+.05),o.gain.exponentialRampToValueAtTime(.001,e+.38),a.connect(r),r.connect(o),o.connect(this.reverbSend),a.start(e+.05,Math.random(),.36),this.powerHumGain&&this.powerHumOsc&&(this.powerHumOsc.frequency.setTargetAtTime(50+t*12,e,.25),this.powerHumGain.gain.setTargetAtTime(t*.045,e,.3))}playElevatorOpen(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(340,t),n.frequency.linearRampToValueAtTime(620,t+1.1),n.frequency.linearRampToValueAtTime(220,t+2.2),n.Q.value=4;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.42,t+.2),i.gain.linearRampToValueAtTime(.32,t+1.7),i.gain.exponentialRampToValueAtTime(.001,t+2.4),e.connect(n),n.connect(i),i.connect(this.dryBus),i.connect(this.reverbSend),e.start(t,0,2.5);const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(493.8,t+.05);const r=this.ctx.createGain();r.gain.setValueAtTime(.18,t+.05),r.gain.exponentialRampToValueAtTime(.001,t+1.6),a.connect(r),r.connect(this.reverbSend),a.start(t+.05),a.stop(t+1.7)}playHeartbeat(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=[{offset:0,freq:56,amp:.36*t},{offset:.19,freq:48,amp:.24*t}];for(const i of n){const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(i.freq,e+i.offset),a.frequency.exponentialRampToValueAtTime(24,e+i.offset+.12);const r=this.ctx.createGain();r.gain.setValueAtTime(.001,e+i.offset),r.gain.linearRampToValueAtTime(i.amp,e+i.offset+.015),r.gain.exponentialRampToValueAtTime(.001,e+i.offset+.16),a.connect(r),r.connect(this.dryBus),a.start(e+i.offset),a.stop(e+i.offset+.18)}}playPlayerBreath(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(420,e),i.frequency.linearRampToValueAtTime(640,e+.28),i.frequency.linearRampToValueAtTime(320,e+.72),i.Q.value=1.9;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.11*t,e+.22),a.gain.exponentialRampToValueAtTime(.001,e+.74),n.connect(i),i.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2,.78)}playSpotStinger(){if(!this.initialized)return;const t=this.ctx.currentTime;[103.8,110,293.6,311.1].forEach((n,i)=>{const a=this.ctx.createOscillator();a.type=i%2===0?"sawtooth":"triangle",a.frequency.setValueAtTime(n,t),a.frequency.exponentialRampToValueAtTime(n*.94,t+1.4);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(n*3.2,t),r.frequency.exponentialRampToValueAtTime(n*1.4,t+1.4),r.Q.value=2.6;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.16,t+.03),o.gain.exponentialRampToValueAtTime(.001,t+1.8),a.connect(r),r.connect(o),o.connect(this.dryBus),o.connect(this.reverbSend),a.start(t),a.stop(t+1.85)})}playCaughtScare(){if(!this.initialized||!this.brownBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.setValueAtTime(18e3,t),e.frequency.setValueAtTime(15e3,t+1.25),e.frequency.exponentialRampToValueAtTime(280,t+2.45),e.Q.value=.7;const n=this.ctx.createGain();n.gain.setValueAtTime(1.25,t),n.gain.setValueAtTime(1.05,t+1.35),n.gain.exponentialRampToValueAtTime(.001,t+2.65),e.connect(n),n.connect(this.dryBus);const i=this.ctx.createBufferSource();i.buffer=this.brownBuf;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=320;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(1.35,t+.008),r.gain.exponentialRampToValueAtTime(.001,t+.42),i.connect(a),a.connect(r),r.connect(e),r.connect(this.reverbSend),i.start(t,.2,.45);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=2100,l.Q.value=1.4;const c=this.ctx.createGain();c.gain.setValueAtTime(.82,t),c.gain.exponentialRampToValueAtTime(.001,t+.14),o.connect(l),l.connect(c),c.connect(e),o.start(t,.1,.16);for(let S=0;S<5;S++){const w=t+.04+S*.052+Math.random()*.02,x=this.ctx.createBufferSource();x.buffer=this.noiseBuf;const E=this.ctx.createBiquadFilter();E.type="bandpass",E.frequency.value=1950+Math.random()*2400,E.Q.value=4;const P=this.ctx.createGain();P.gain.setValueAtTime(.001,w),P.gain.linearRampToValueAtTime(.45-S*.05,w+.003),P.gain.exponentialRampToValueAtTime(.001,w+.04+Math.random()*.025),x.connect(E),E.connect(P),P.connect(e),x.start(w,Math.random()*2.5,.08)}const h=this.ctx.createWaveShaper(),u=new Float32Array(512);for(let S=0;S<512;S++){const w=S*2/512-1;u[S]=Math.tanh(w*2.4)}h.curve=u;const d=this.ctx.createBufferSource();d.buffer=this.pinkBuf;const f=this.ctx.createGain();f.gain.value=1.15,f.connect(h),h.connect(e),h.connect(this.reverbSend);const g=[{f0:540,f1:185,q:3.1,amp:.78},{f0:1240,f1:390,q:3.8,amp:.68},{f0:2550,f1:920,q:4.5,amp:.45}];for(const S of g){const w=this.ctx.createBiquadFilter();w.type="bandpass",w.frequency.setValueAtTime(S.f0,t+.015),w.frequency.exponentialRampToValueAtTime(S.f1,t+1.45),w.Q.value=S.q;const x=this.ctx.createGain();x.gain.setValueAtTime(.001,t+.015),x.gain.linearRampToValueAtTime(S.amp,t+.06),x.gain.exponentialRampToValueAtTime(.001,t+1.6),d.connect(w),w.connect(x),x.connect(f)}d.start(t+.015,Math.random()*1.5,1.65);const y=[{f0:73.4,f1:65.4,type:"sawtooth",amp:.22,lp:460},{f0:103.8,f1:98,type:"triangle",amp:.34,lp:900},{f0:466.2,f1:440,type:"sawtooth",amp:.14,lp:1800},{f0:493.9,f1:466.2,type:"sawtooth",amp:.14,lp:1950}];for(const S of y){const w=this.ctx.createOscillator();w.type=S.type,w.frequency.setValueAtTime(S.f0,t),w.frequency.exponentialRampToValueAtTime(S.f1,t+1.8);const x=this.ctx.createBiquadFilter();x.type="lowpass",x.frequency.value=S.lp;const E=this.ctx.createGain();E.gain.setValueAtTime(.001,t),E.gain.linearRampToValueAtTime(S.amp,t+.025),E.gain.exponentialRampToValueAtTime(.001,t+2.05),w.connect(x),x.connect(E),E.connect(e),E.connect(this.reverbSend),w.start(t),w.stop(t+2.1)}const p=t+.72,m=this.ctx.createBufferSource();m.buffer=this.brownBuf;const v=this.ctx.createBiquadFilter();v.type="lowpass",v.frequency.value=210;const T=this.ctx.createGain();T.gain.setValueAtTime(.001,p),T.gain.linearRampToValueAtTime(1.15,p+.012),T.gain.exponentialRampToValueAtTime(.001,p+.45),m.connect(v),v.connect(T),T.connect(this.dryBus),T.connect(this.reverbSend),m.start(p,.7,.5),setTimeout(()=>this.playHeartbeat(.9),1180);const _=this.ctx.createOscillator();_.type="sine",_.frequency.value=2850;const C=this.ctx.createGain();C.gain.setValueAtTime(.001,t+1.05),C.gain.linearRampToValueAtTime(.04,t+1.5),C.gain.exponentialRampToValueAtTime(.001,t+4.1),_.connect(C),C.connect(this.dryBus),_.start(t+1.05),_.stop(t+4.15)}playPaper(){if(!this.initialized)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=t+e*.055,i=this.ctx.createBufferSource();i.buffer=this.pinkBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1800+e*700+Math.random()*450,a.Q.value=1.8;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(.18-e*.03,n+.02),r.gain.exponentialRampToValueAtTime(.001,n+.11),i.connect(a),a.connect(r),r.connect(this.dryBus),i.start(n,Math.random()*3,.13)}}playValveTurn(){if(!this.initialized)return;const t=this.ctx.currentTime;for(let a=0;a<2;a++){const r=t+a*.34,o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(165+a*28,r),o.frequency.linearRampToValueAtTime(220+a*32,r+.18),o.frequency.linearRampToValueAtTime(135,r+.28);const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=540,l.Q.value=9;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,r),c.gain.linearRampToValueAtTime(.24,r+.05),c.gain.exponentialRampToValueAtTime(.001,r+.3),o.connect(l),l.connect(c),c.connect(this.dryBus),c.connect(this.reverbSend),o.start(r),o.stop(r+.32)}const e=this.ctx.createBufferSource();e.buffer=this.noiseBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(2600,t+.45),n.frequency.exponentialRampToValueAtTime(980,t+2.6),n.Q.value=1.1;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t+.45),i.gain.linearRampToValueAtTime(.42,t+.62),i.gain.exponentialRampToValueAtTime(.001,t+2.75),e.connect(n),n.connect(i),i.connect(this.dryBus),i.connect(this.reverbSend),e.start(t+.45,0,2.8)}playElevatorRide(){if(!this.initialized||!this.brownBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.brownBuf;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(120,t),n.frequency.linearRampToValueAtTime(210,t+1.8),n.frequency.linearRampToValueAtTime(95,t+3.2);const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.65,t+.35),i.gain.setValueAtTime(.55,t+2.6),i.gain.exponentialRampToValueAtTime(.001,t+3.35),e.connect(n),n.connect(i),i.connect(this.dryBus),e.start(t,.2,3.4);const a=t+1.55,r=this.ctx.createBufferSource();r.buffer=this.brownBuf;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=115,o.Q.value=1.4;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(1.1,a+.01),l.gain.exponentialRampToValueAtTime(.001,a+.55),r.connect(o),o.connect(l),l.connect(this.dryBus),l.connect(this.reverbSend),r.start(a,1.1,.6);const c=this.ctx.createOscillator();c.type="triangle",c.frequency.setValueAtTime(210,a),c.frequency.exponentialRampToValueAtTime(84,a+.48);const h=this.ctx.createGain();h.gain.setValueAtTime(.28,a),h.gain.exponentialRampToValueAtTime(.001,a+.55),c.connect(h),h.connect(this.reverbSend),c.start(a),c.stop(a+.58)}playWindExit(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(360,t),n.frequency.linearRampToValueAtTime(720,t+1.4),n.frequency.linearRampToValueAtTime(280,t+3.4),n.Q.value=1.6;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.32,t+.9),i.gain.exponentialRampToValueAtTime(.001,t+3.6),e.connect(n),n.connect(i),i.connect(this.dryBus),e.start(t,0,3.7)}playSensorBeep(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this._connectOccludedPanner(t,2.8,26,1,.48);for(let i=0;i<2;i++){const a=e+i*.145,r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(i===0?1040:880,a);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=2200;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.24,a+.012),l.gain.exponentialRampToValueAtTime(.001,a+.098),r.connect(o),o.connect(l),l.connect(n),r.start(a),r.stop(a+.11)}}playCrouch(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(t?980:1240,e),i.frequency.linearRampToValueAtTime(t?620:1580,e+.24),i.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(t?.14:.16,e+.055),a.gain.exponentialRampToValueAtTime(.001,e+.28),n.connect(i),i.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2.5,.3);const r=this.ctx.createBufferSource();r.buffer=this.pinkBuf;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=t?380+Math.random()*110:510+Math.random()*130,o.Q.value=2.1;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e+.08),l.gain.linearRampToValueAtTime(.075,e+.11),l.gain.exponentialRampToValueAtTime(.001,e+.2),r.connect(o),o.connect(l),l.connect(this.dryBus),r.start(e+.08,Math.random()*3,.14);const c=this.ctx.createBufferSource();c.buffer=this.pinkBuf;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=t?390:510,h.Q.value=2.1;const u=this.ctx.createGain();u.gain.setValueAtTime(.001,e+.03),u.gain.linearRampToValueAtTime(t?.045:.058,e+.11),u.gain.exponentialRampToValueAtTime(.001,e+.29),c.connect(h),h.connect(u),u.connect(this.dryBus),c.start(e+.03,Math.random()*2.5,.28)}playThrow(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.brownBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(220,t),n.frequency.exponentialRampToValueAtTime(640,t+.08),n.frequency.exponentialRampToValueAtTime(190,t+.18),n.Q.value=1.05;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.55,t+.045),i.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n),n.connect(i),i.connect(this.dryBus),e.start(t,Math.random()*2,.22)}playPhysicsImpact(t,e,n){if(!this.initialized||!this.brownBuf)return;const i=Math.max(0,Math.min(1,(e-.25)/5));if(i<.02)return;const a=this.ctx.currentTime,r=this._connectOccludedPanner(n,3.8,28,.85,.44),o=(.42+i*.92)*(.9+Math.random()*.2);if(t==="metal")[175+Math.random()*45,298+Math.random()*65,512+Math.random()*90].forEach((c,h)=>{const u=this.ctx.createOscillator();u.type=h===0?"triangle":"sine",u.frequency.setValueAtTime(c*(1+i*.08),a),u.frequency.exponentialRampToValueAtTime(c*.92,a+.28+i*.25);const d=this.ctx.createGain();d.gain.setValueAtTime(o*(.38/(h+1)),a),d.gain.exponentialRampToValueAtTime(.001,a+.26+i*.28),u.connect(d),d.connect(r),u.start(a),u.stop(a+.6)});else if(t==="wood"){const l=this.ctx.createBufferSource();l.buffer=this.brownBuf;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=145+i*95+Math.random()*40,c.Q.value=2.4;const h=this.ctx.createGain();h.gain.setValueAtTime(.001,a),h.gain.linearRampToValueAtTime(o*1.1,a+.005),h.gain.exponentialRampToValueAtTime(.001,a+.14+i*.12),l.connect(c),c.connect(h),h.connect(r),l.start(a,Math.random()*2.5,.3);const u=this.ctx.createBufferSource();u.buffer=this.noiseBuf;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.value=780+Math.random()*420,d.Q.value=3.2;const f=this.ctx.createGain();f.gain.setValueAtTime(o*.42,a),f.gain.exponentialRampToValueAtTime(.001,a+.055),u.connect(d),d.connect(f),f.connect(r),u.start(a,Math.random()*3,.08)}else{const l=(c,h,u)=>{const d=this.ctx.createBufferSource();d.buffer=this.brownBuf;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=(380+i*240)*u;const g=this.ctx.createGain();g.gain.setValueAtTime(.001,c),g.gain.linearRampToValueAtTime(o*1.45*h,c+.003),g.gain.exponentialRampToValueAtTime(.001,c+.055+i*.03),d.connect(f),f.connect(g),g.connect(r),d.start(c,Math.random()*2.4,.1);const y=[{f:(310+Math.random()*90)*u,dur:.032,a:.42},{f:(720+Math.random()*220)*u,dur:.024,a:.36},{f:(1280+Math.random()*380)*u,dur:.017,a:.22}];for(const p of y){const m=this.ctx.createOscillator();m.type="triangle",m.frequency.setValueAtTime(p.f,c),m.frequency.exponentialRampToValueAtTime(p.f*.93,c+p.dur);const v=this.ctx.createGain();v.gain.setValueAtTime(.001,c),v.gain.linearRampToValueAtTime(o*p.a*h,c+.0015),v.gain.exponentialRampToValueAtTime(.001,c+p.dur),m.connect(v),v.connect(r),m.start(c),m.stop(c+p.dur+.008)}};l(a,1,.94+Math.random()*.14),e>1.8&&l(a+.065+Math.random()*.045,.42,1.08+Math.random()*.12)}}playPhysicsScrape(t,e,n){if(!this.initialized)return;const i=Math.max(0,Math.min(1,(e-.18)/3.2));if(i<.05)return;const a=this.ctx.currentTime,r=this._connectOccludedPanner(n,3.4,24,.9,.25),o=this.ctx.createBufferSource();o.buffer=t==="metal"?this.pinkBuf:this.brownBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=t==="metal"?320+i*280+Math.random()*90:190+i*180+Math.random()*60,l.Q.value=t==="metal"?3.2:1.6;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,a),c.gain.linearRampToValueAtTime(i*(t==="metal"?.36:.44),a+.025),c.gain.exponentialRampToValueAtTime(.001,a+.15),o.connect(l),l.connect(c),c.connect(r),o.start(a,Math.random()*2.8,.17)}_triggerAmbientEvent(t){if(!this.initialized||!t)return;const e=this.ctx.currentTime,n=Math.random()*Math.PI*2,i=5+Math.random()*11,a=t.x+Math.cos(n)*i,r=t.z+Math.sin(n)*i,o=this._makePanner(a,.4+Math.random()*2.4,r,1.5,24,1.4);o.connect(this.dryBus),o.connect(this.reverbSend);const l=Math.random();if(l<.48){const c=this.ctx.createOscillator();c.type="sine";const h=780+Math.random()*900;c.frequency.setValueAtTime(h,e),c.frequency.exponentialRampToValueAtTime(h*2.1,e+.065);const u=this.ctx.createGain();u.gain.setValueAtTime(.001,e),u.gain.linearRampToValueAtTime(.11,e+.006),u.gain.exponentialRampToValueAtTime(.001,e+.14),c.connect(u),u.connect(o),c.start(e),c.stop(e+.15)}else if(l<.78){const c=this.ctx.createOscillator();c.type="triangle";const h=185+Math.random()*110;c.frequency.setValueAtTime(h,e),c.frequency.exponentialRampToValueAtTime(h*.76,e+.65);const u=this.ctx.createGain();u.gain.setValueAtTime(.22,e),u.gain.exponentialRampToValueAtTime(.001,e+.85),c.connect(u),u.connect(o),c.start(e),c.stop(e+.9)}else{const c=this.ctx.createOscillator();c.type="sawtooth";const h=140+Math.random()*120;c.frequency.setValueAtTime(h,e),c.frequency.linearRampToValueAtTime(h*1.38,e+.45),c.frequency.linearRampToValueAtTime(h*.92,e+1.05);const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=h*3.1,u.Q.value=10;const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e),d.gain.linearRampToValueAtTime(.14,e+.18),d.gain.exponentialRampToValueAtTime(.001,e+1.1),c.connect(u),u.connect(d),d.connect(o),c.start(e),c.stop(e+1.15)}}}function z_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,"rgba(18, 16, 15, 0.88)"),n.addColorStop(.38,"rgba(42, 40, 38, 0.56)"),n.addColorStop(.68,"rgba(128, 124, 114, 0.22)"),n.addColorStop(1,"rgba(100, 98, 92, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),e.strokeStyle="rgba(165, 160, 148, 0.16)",e.lineWidth=1.5;for(let a=0;a<14;a++){const r=a/14*Math.PI*2,o=16+a%3*7,l=40+a%4*5;e.beginPath(),e.moveTo(64+Math.cos(r)*o,64+Math.sin(r)*o),e.lineTo(64+Math.cos(r+.18)*l,64+Math.sin(r+.18)*l),e.stroke()}const i=new Xi(t);return i.colorSpace=rn,i}class O_{constructor(t,e,n){this.scene=t,this.patrolTiles=n,this.pos=new D(e.x,0,e.z),this.mode="patrol",this.path=[],this.pathTimer=0,this.investigateTarget=null,this.memoryTimer=0,this.moving=!1,this.yaw=0,this.spottedPlayed=!1,this.stepTimer=0,this.lungeTimer=0,this.lungeCooldown=4,this.lungeActive=!1,this.lastCause="echo",this.sensorTimer=0,this.time=0,this.root=new fn,this.root.position.set(e.x,0,e.z);const i=z_();this.cloudSprites=[];for(let a=0;a<3;a++){const r=new La({map:i,transparent:!0,opacity:.72-a*.14,depthWrite:!1}),o=new Hr(r);o.position.set(0,.75+a*.48,0),o.scale.set(1.05+a*.28,1.35+a*.18,1),this.root.add(o),this.cloudSprites.push(o)}this.scene.add(this.root)}reset(t){this.pos.set(t.x,0,t.z),this.root.position.set(t.x,0,t.z),this.mode="patrol",this.path=[],this.pathTimer=0,this.investigateTarget=null,this.memoryTimer=0,this.spottedPlayed=!1,this.stepTimer=0,this.lungeTimer=0,this.lungeCooldown=4,this.lungeActive=!1,this.lastCause="echo",this.sensorTimer=0}hearNoise(t,e=1,n="echo"){const i=Math.hypot(t.x-this.pos.x,t.z-this.pos.z);i>17*e||(this.investigateTarget=new D(t.x,0,t.z),n==="sensor"&&(this.lastCause="sensor",this.sensorTimer=8),e>=1.45?this.mode=i<7.5?"chase":"investigate":this.mode!=="chase"&&(this.mode="investigate"),this.pathTimer=0,this.memoryTimer=Math.max(this.memoryTimer,e>=1.45?5.5:4))}_hasLineOfSight(t,e){const n=t.x-this.pos.x,i=t.z-this.pos.z,a=Math.hypot(n,i),r=Math.ceil(a/.45);for(let o=1;o<r;o++){const l=o/r;if(e(this.pos.x+n*l,this.pos.z+i*l))return!1}return!0}update(t,e,n,i){this.time+=t,this.sensorTimer>0&&(this.sensorTimer-=t,this.sensorTimer<=0&&(this.lastCause="echo"));const a=e.x-this.pos.x,r=e.z-this.pos.z,o=Math.hypot(a,r),l=(g,y)=>{const p=Fa(g,y);return!Oe(p.col,p.row)},c=n.crouching?n.flashlightOn?3.5:1.9:n.flashlightOn?8.5:4.8,h=o<c&&this._hasLineOfSight(e,l);if(h?(this.mode!=="chase"&&!this.spottedPlayed&&(i.playSpotStinger(),this.spottedPlayed=!0),this.mode="chase",this.memoryTimer=n.crouching?3.2:5.5,this.investigateTarget=new D(e.x,0,e.z)):this.mode==="chase"?(this.memoryTimer-=t,this.memoryTimer<=0&&(this.mode="patrol",this.spottedPlayed=!1,this.path=[])):this.mode==="investigate"&&(this.memoryTimer-=t,this.memoryTimer<=0&&(this.mode="patrol",this.investigateTarget=null,this.path=[])),this.pathTimer-=t,this.pathTimer<=0||this.path.length===0){const g=Fa(this.pos.x,this.pos.z);let y=null;if(this.mode==="chase"||this.mode==="investigate"&&this.investigateTarget)y=Fa(this.investigateTarget.x,this.investigateTarget.z),this.pathTimer=this.mode==="chase"?.32:.7;else{const p=this.patrolTiles[Math.floor(Math.random()*this.patrolTiles.length)];y={col:p.c,row:p.r},this.pathTimer=1.6}y&&(this.path=I_(g.col,g.row,y.col,y.row))}let u=1.4;if(this.mode==="investigate")u=2.15,this.lungeActive=!1;else if(this.mode==="chase"){this.lungeCooldown-=t,this.lungeActive?(this.lungeTimer-=t,(this.lungeTimer<=0||!h)&&(this.lungeActive=!1,this.lungeCooldown=3.5+Math.random()*2)):h&&o>2.6&&o<8&&this.lungeCooldown<=0&&(this.lungeActive=!0,this.lungeTimer=.75+Math.random()*.3,i.playSpotStinger());const g=2.85+n.fusesInstalled*.14;u=this.lungeActive?Math.min(3.85,g+.8):g}else this.lungeActive=!1;if(this.moving=!1,h&&o<5&&o>.2){const g=a/o,y=r/o,p=this.pos.x+g*u*t,m=this.pos.z+y*u*t;l(p,m)||(this.pos.x=p,this.pos.z=m),this.moving=!0,this.yaw=Math.atan2(g,y)}else if(this.path.length>0){const g=this.path[0],y=P_(g.c,g.r),p=y.x-this.pos.x,m=y.z-this.pos.z,v=Math.hypot(p,m);if(v<.25)this.path.shift();else{const T=p/v,_=m/v;this.pos.x+=T*u*t,this.pos.z+=_*u*t,this.moving=!0,this.yaw=Math.atan2(T,_)}}this.root.position.set(this.pos.x,0,this.pos.z);const d=this.mode==="chase"?1.28:1;for(let g=0;g<this.cloudSprites.length;g++){const y=this.cloudSprites[g],p=this.time*(2.6+g*.9)+g*2.1;y.position.x=Math.sin(p)*(.14+g*.06)*d,y.position.z=Math.cos(p*.8)*(.14+g*.06)*d,y.position.y=.72+g*.48+Math.sin(p*1.3)*.1;const m=(1.02+g*.26+Math.sin(p*1.7)*.12)*(o<4?1.15:1);y.scale.set(m,m*1.22,1),y.material.opacity=(this.mode==="chase"?.76:.48)-g*.12}let f=!1;if(this.moving){const g=this.lungeActive?.32:this.mode==="chase"?.45:this.mode==="investigate"?.72:1.05;this.stepTimer-=t,this.stepTimer<=0&&(this.stepTimer=g*(.9+Math.random()*.2),f=!0)}return{dist:o,canSee:h,mode:this.mode,stepped:f,lunging:this.lungeActive}}dispose(){}}const zi=10;class V_{constructor(t,e=220){this.count=e,this.boxSize=11,this.half=this.boxSize*.5,this.maxY=3.18,this.positions=new Float32Array(e*3),this.velocities=new Float32Array(e*3),this.radii=new Float32Array(e),this.seeds=new Float32Array(e);for(let r=0;r<e;r++){this.positions[r*3]=(Math.random()-.5)*this.boxSize,this.positions[r*3+1]=.2+Math.random()*(this.maxY-.2),this.positions[r*3+2]=(Math.random()-.5)*this.boxSize;const o=.65+Math.pow(Math.random(),1.8)*1;this.radii[r]=o,this.seeds[r]=Math.random()*100}this.geo=new sn,this.geo.setAttribute("position",new dn(this.positions,3)),this.geo.setAttribute("aRadius",new dn(this.radii,1)),this.geo.setAttribute("aSeed",new dn(this.seeds,1));const n=Array.from({length:zi},()=>new D(0,-100,0)),i=new Float32Array(zi),a=Array.from({length:zi},()=>new te(10131080));this.uniforms={uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uTime:{value:0},uCamPos:{value:new D},uFlashPos:{value:new D},uFlashDir:{value:new D(1,0,0)},uFlashIntensity:{value:0},uFlashCosOuter:{value:Math.cos(.68)},uFlashCosInner:{value:Math.cos(.28)},uLampPos:{value:n},uLampStr:{value:i},uLampCol:{value:a}},this.mat=new on({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:us,vertexShader:`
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
        uniform vec3 uLampPos[${zi}];
        uniform float uLampStr[${zi}];
        uniform vec3 uLampCol[${zi}];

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
          for (int i = 0; i < ${zi}; i++) {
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
      `}),this.points=new Wc(this.geo,this.mat),this.points.frustumCulled=!1,t.add(this.points),this.prevPlayerPos=new D,this.hasPrev=!1}setPixelRatio(t){this.uniforms.uPixelRatio.value=Math.min(t,2)}update(t,e,n,i,a,r,o,l,c){const h=this.positions,u=this.velocities,d=this.radii,f=this.seeds;let g=0,y=0;this.hasPrev&&t>1e-4&&(g=Math.max(-6,Math.min(6,(i.x-this.prevPlayerPos.x)/t)),y=Math.max(-6,Math.min(6,(i.z-this.prevPlayerPos.z)/t))),this.prevPlayerPos.copy(i),this.hasPrev=!0;const p=Math.hypot(g,y),m=Math.exp(-3.4*t);for(let v=0;v<this.count;v++){const T=v*3;let _=h[T],C=h[T+1],S=h[T+2],w=u[T],x=u[T+1],E=u[T+2];const P=d[v],I=f[v],L=_-i.x,B=S-i.z;L>this.half?_-=this.boxSize:L<-this.half&&(_+=this.boxSize),B>this.half?S-=this.boxSize:B<-this.half&&(S+=this.boxSize);const G=Math.sin(C*1.1+e*.22+S*.35)*.07,U=Math.cos(_*.48+e*.18+S*.42)*.045,F=Math.sin(_*.4+e*.25+C*.9)*.07,z=-.022*P*P,q=.045/Math.sqrt(P),Q=Math.sin(e*4.3+I*13.7)*Math.cos(e*2.9+I*7.1)*q,et=Math.cos(e*3.7+I*19.3)*Math.sin(e*2.1+I*5.3)*q*.7,it=Math.sin(e*3.1+I*11.1)*Math.cos(e*4.7+I*3.7)*q;if(w=w*m+(G+Q)*(1-m),x=x*m+(U+z+et)*(1-m),E=E*m+(F+it)*(1-m),p>.25){const vt=_-i.x,dt=S-i.z,Lt=C-1.15,zt=vt*vt+dt*dt+Lt*Lt*.45;if(zt<2.8&&zt>.04){const $=Math.sqrt(zt),ft=(1-$/1.67)*Math.min(1.4,p*.28)*t;w+=vt/$*ft*1.6+g*ft*.12,x+=.25*ft,E+=dt/$*ft*1.6+y*ft*.12}}_+=w*t,C+=x*t,S+=E*t,C<.12?(C=this.maxY-Math.random()*.2,x=0):C>this.maxY&&(C=this.maxY,x=-Math.abs(x)*.3),h[T]=_,h[T+1]=C,h[T+2]=S,u[T]=w,u[T+1]=x,u[T+2]=E}this.geo.attributes.position.needsUpdate=!0,this.uniforms.uTime.value=e,this.uniforms.uCamPos.value.copy(n.position),this.uniforms.uFlashPos.value.copy(o),this.uniforms.uFlashDir.value.copy(l),this.uniforms.uFlashIntensity.value=a?r:0;for(let v=0;v<zi;v++)if(v<c.length){const T=c[v];this.uniforms.uLampPos.value[v].copy(T.pos),this.uniforms.uLampStr.value[v]=T.isOn?.42:0,this.uniforms.uLampCol.value[v].copy(T.baseColor)}else this.uniforms.uLampStr.value[v]=0}}function fc(s,t,e,n,i,a,r,o){const l=2*(i*e-a*t),c=2*(a*s-n*e),h=2*(n*t-i*s);o.x=s+r*l+(i*h-a*c),o.y=t+r*c+(a*l-n*h),o.z=e+r*h+(n*c-i*l)}function G_(s,t,e,n,i,a,r,o,l,c,h){const u=s-n,d=t-i,f=e-a;fc(u,d,f,-r,-o,-l,c,h)}class k_{constructor(t,e){this.audio=t,this.onLoudNoise=e,this.worker=new Worker(new URL(""+new URL("physicsWorker-CNFifZCM.js",import.meta.url).href,import.meta.url),{type:"module"}),this.items=[],this.pendingPushes=[],this.pendingAnomaly=null,this.inFlight=!1,this.tmpA={x:0,y:0,z:0},this.tmpB={x:0,y:0,z:0},this.stageGen=0,this.worker.onmessage=n=>{const i=n.data;if(i.type==="loaded"){this.inFlight=!1;return}if(i.type!=="state")return;this.inFlight=!1;const a=i.poses,r=this.items.length;if(a&&a.length===r*7){for(let o=0;o<r;o++){const l=this.items[o];if(l.removed)continue;const c=o*7;l.x=a[c],l.y=a[c+1],l.z=a[c+2],l.qx=a[c+3],l.qy=a[c+4],l.qz=a[c+5],l.qw=a[c+6],l.mesh.position.set(l.x,l.y,l.z),l.mesh.quaternion.set(l.qx,l.qy,l.qz,l.qw),l.shadow&&(l.shadow.position.x=l.x,l.shadow.position.z=l.z)}this.worker.postMessage({type:"returnBuf",buf:a},[a.buffer])}if(i.impacts)for(const o of i.impacts)this.audio.playPhysicsImpact(o.material,o.vel,o);if(i.scrapes)for(const o of i.scrapes)this.audio.playPhysicsScrape(o.material,o.speed,o);if(i.loud&&this.onLoudNoise)for(const o of i.loud)this.onLoudNoise(o,o.loudness)}}clearStage(){this.stageGen++,this.items=[],this.pendingPushes=[],this.pendingAnomaly=null,this.inFlight=!1}loadLevelPhysics(t,e){this.clearStage();const n=[];for(const i of e){const a=i.mesh,r={kind:i.kind,material:i.material,mass:i.mass,px:a.position.x,py:a.position.y,pz:a.position.z,qx:a.quaternion.x,qy:a.quaternion.y,qz:a.quaternion.z,qw:a.quaternion.w};if(i.kind==="table"){n.push({...r,w:i.w,h:i.h,d:i.d});continue}if(i.kind==="crate")n.push({...r,w:i.w,h:i.h,d:i.d});else if(i.kind==="barrel")n.push({...r,radius:i.radius,height:i.height});else if(i.kind==="debris"){const o=a.geometry,l=o.attributes.position,c=new Float32Array(l.array),h=o.index?new Uint32Array(o.index.array):null;n.push({...r,positions:c,indices:h,sx:a.scale.x,sy:a.scale.y,sz:a.scale.z})}else continue;this.items.push({mesh:a,shadow:i.shadow||null,kind:i.kind,halfW:i.kind==="crate"?i.w*.5:i.radius||.32,halfD:i.kind==="crate"?i.d*.5:i.radius||.32,halfH:i.kind==="crate"?i.h*.5:i.height?i.height*.5:.47,x:r.px,y:r.py,z:r.pz,qx:r.qx,qy:r.qy,qz:r.qz,qw:r.qw})}this.worker.postMessage({type:"load",wallBoxes:t,bodies:n})}updatePlayer(){}applyAnomalyPush(t,e=1){this.pendingAnomaly={x:t.x,z:t.z,strength:e}}pickupDebris(t){const e=this.items.findIndex(n=>n.mesh===t&&!n.removed);return e===-1?!1:(this.items[e].removed=!0,this.worker.postMessage({type:"remove",idx:e}),!0)}throwStone(t,e,n,i=10.5){t.position.set(e.x,e.y,e.z),this.items.push({mesh:t,shadow:null,kind:"debris",halfW:.065,halfD:.065,halfH:.065,x:e.x,y:e.y,z:e.z,qx:0,qy:0,qz:0,qw:1,removed:!1}),this.worker.postMessage({type:"spawnThrow",px:e.x,py:e.y,pz:e.z,vx:n.x*i,vy:n.y*i+1.8,vz:n.z*i})}resolvePlayerAgainstBodies(t,e=.26){const n=this.tmpA,i=this.tmpB;for(let a=0;a<this.items.length;a++){const r=this.items[a];if(r.removed||r.kind==="debris"||r.y>1.25)continue;let o=0,l=0,c=0;if(r.kind==="barrel")if(fc(0,1,0,r.qx,r.qy,r.qz,r.qw,n),Math.abs(n.y)>.72){const h=t.x-r.x,u=t.z-r.z,d=Math.hypot(h,u),f=r.halfW+e;if(d>=f||d<1e-4)continue;c=f-d,o=h/d,l=u/d}else{const h=Math.hypot(n.x,n.z)||1,u=n.x/h,d=n.z/h,f=t.x-r.x,g=t.z-r.z,y=Math.max(-r.halfH,Math.min(r.halfH,f*u+g*d)),p=t.x-(r.x+u*y),m=t.z-(r.z+d*y),v=Math.hypot(p,m),T=r.halfW+e;if(v>=T||v<1e-4)continue;c=T-v,o=p/v,l=m/v}else if(r.kind==="crate"){G_(t.x,r.y,t.z,r.x,r.y,r.z,r.qx,r.qy,r.qz,r.qw,n);const h=Math.max(-r.halfW,Math.min(n.x,r.halfW)),u=Math.max(-r.halfD,Math.min(n.z,r.halfD)),d=n.x-h,f=n.z-u,g=d*d+f*f;if(g>=e*e)continue;const y=Math.sqrt(g);let p=0,m=0;if(y>1e-4)p=d/y,m=f/y,c=e-y;else{const T=r.halfW-Math.abs(n.x),_=r.halfD-Math.abs(n.z);T<_?(p=n.x>=0?1:-1,c=T+e):(m=n.z>=0?1:-1,c=_+e)}fc(p,0,m,r.qx,r.qy,r.qz,r.qw,i);const v=Math.hypot(i.x,i.z);if(v<1e-4)continue;o=i.x/v,l=i.z/v}if(!(c<=1e-4)&&(t.x+=o*c*.9,t.z+=l*c*.9,c>.01)){const h=r.kind==="barrel"?.32:.16;this.pendingPushes.push({idx:a,dvx:-o*c*h*11,dvz:-l*c*h*11})}}}step(t){if(this.inFlight)return;this.inFlight=!0;const e=this.pendingPushes.length?this.pendingPushes:null,n=this.pendingAnomaly;this.pendingPushes=[],this.pendingAnomaly=null,this.worker.postMessage({type:"step",dt:t,pushes:e,anomaly:n})}}const Vd={n1:{code:"Журнал 14-Б",date:"19.10, смена II",title:"Акустическая изоляция",body:["После прорыва в четвёртом контуре автоматику перевели в аварийный режим: настенные датчики реагируют на бег, шаги по воде и грохот металла. На присяде — не срабатывают.","Снял три предохранителя с основной ветки. Когда будешь идти к щитку — не спеши, в секции ходит что-то невидимое. Его не видно в свете, но под ним гаснут лампы и катятся бочки."]},n2:{code:"Служебная записка",date:"20.10, 03:40",title:"Как обойти «Эхо»",body:["Оно не видит тебя напрямую — только слышит. Толкни бочку или обломок в дальний угол и тихо отойди в тень: сработает датчик, и аномалия уйдёт на звук.","Лифт остановится на верхнем шлюзе в насосной. Чтобы сорвать задвижку выхода, придётся провернуть оба запорных вентиля — пар оглушит весь зал."]},n3:{code:"Протокол закрытия",date:"21.10, без подписи",title:"Причина герметизации",body:["Датчики и переборки заварили не из-за утечки газа. После запуска контура в камере осталась акустическая масса: она гасит питание в пяти метрах вокруг себя.","Если оба вентиля уже сброшены — не стой под лампами у гермозатвора. Как только створка поднимется, уходи в просвет."]}},no={1:{title:"Блок 4",subtitle:"Секция II"},2:{title:"Верхний шлюз",subtitle:"Насосная станция"}},Vn=document.getElementById("game-canvas"),ul=document.getElementById("loading-screen"),Ru=document.getElementById("loading-fill"),Pu=document.getElementById("loading-step"),Gn=document.getElementById("hud"),Iu=document.getElementById("crosshair"),dl=document.getElementById("interact-label"),io=document.getElementById("battery-fill"),Lu=Array.from(document.querySelectorAll("#fuse-slots .fuse-slot")),Du=document.getElementById("hud-counter"),Ti=document.getElementById("damage-vignette"),ja=document.getElementById("note-overlay"),H_=document.getElementById("note-code"),W_=document.getElementById("note-date"),X_=document.getElementById("note-title"),Uu=document.getElementById("note-body"),q_=document.getElementById("btn-note-close"),aa=document.getElementById("inventory-overlay"),fl=document.getElementById("inv-list"),Y_=document.getElementById("inv-count"),$_=document.getElementById("btn-inv-close"),Qa=document.getElementById("chapter-card"),Z_=document.getElementById("chapter-title"),K_=document.getElementById("chapter-subtitle"),ms=document.getElementById("menu-screen"),J_=document.getElementById("menu-title"),j_=document.getElementById("menu-subtitle"),Q_=document.getElementById("menu-main"),t1=document.getElementById("panel-controls"),e1=document.getElementById("panel-saves"),pl=document.getElementById("saves-list"),n1=document.getElementById("panel-settings"),i1=document.getElementById("btn-start"),Gd=document.getElementById("btn-start-text"),s1=document.getElementById("btn-saves"),a1=document.getElementById("btn-saves-back"),r1=document.getElementById("btn-controls"),o1=document.getElementById("btn-controls-back"),l1=document.getElementById("btn-settings"),c1=document.getElementById("btn-settings-back"),nh=document.getElementById("btn-restart"),pc=document.getElementById("opt-sensitivity"),kd=document.getElementById("val-sensitivity"),Na=document.getElementById("opt-gamma"),h1=document.getElementById("val-gamma"),mc=document.getElementById("opt-volume"),Hd=document.getElementById("val-volume"),gc=document.getElementById("opt-invert-y"),Fu=document.getElementById("opt-gfx-preset"),ra=Fu?Array.from(Fu.querySelectorAll(".seg-btn")):[],Ba=document.getElementById("opt-res-scale"),Wd=document.getElementById("val-res-scale"),za=document.getElementById("opt-shadows"),Oa=document.getElementById("opt-dust"),Va=document.getElementById("opt-bloom"),Nu=document.getElementById("row-opt-bloom"),Ga=document.getElementById("opt-fps60"),ml=document.getElementById("fade-curtain"),Ca=document.getElementById("calibration-screen"),ka=document.getElementById("opt-calib-gamma"),u1=document.getElementById("val-calib-gamma"),Bu=document.getElementById("btn-calib-done"),d1=[document.getElementById("calib-box-1"),document.getElementById("calib-box-2"),document.getElementById("calib-box-3")],ih=document.getElementById("end-screen"),Nr=document.getElementById("end-title"),zu=document.getElementById("end-subtitle"),f1=document.getElementById("btn-retry"),qs=document.getElementById("touch-joystick"),so=document.getElementById("touch-stick"),p1=document.getElementById("btn-touch-pause"),m1=document.getElementById("btn-touch-inv"),xc=document.getElementById("btn-touch-throw"),Xd=document.getElementById("btn-touch-interact"),vc=document.getElementById("btn-touch-flashlight"),qd=document.getElementById("btn-touch-crouch"),Yd=document.getElementById("btn-touch-sprint"),ao=window.matchMedia("(pointer: coarse)");let We=ao.matches,Ra=null;const $d=()=>{We=ao.matches,document.documentElement.classList.toggle("is-touch",We),Ra&&(Ra.bloomPass&&(Ra.bloomPass.enabled=!We),Ra.flashlight.castShadow=!We,nn.setPixelRatio(la()),nn.setSize(window.innerWidth,window.innerHeight))};$d();ao.addEventListener&&ao.addEventListener("change",$d);const de={joyId:null,joyOriginX:0,joyOriginY:0,joyX:0,joyY:0,lookId:null,lookLastX:0,lookLastY:0,crouch:!1,sprint:!1};function oa(){de.joyId=null,de.joyX=0,de.joyY=0,de.lookId=null,de.crouch=!1,de.sprint=!1,so&&(so.style.transform=""),tr()}const ii={flash:null,crouch:null,sprint:null,interact:null,thrw:null};function tr(){if(!vc)return;const s=!!M.flashlightOn,t=!!de.crouch,e=!!de.sprint,n=!!M.activeTarget,i=M.inventory.stones>0;ii.flash!==s&&(ii.flash=s,vc.classList.toggle("active",s)),ii.crouch!==t&&(ii.crouch=t,qd.classList.toggle("active",t)),ii.sprint!==e&&(ii.sprint=e,Yd.classList.toggle("active",e)),ii.interact!==n&&(ii.interact=n,Xd.classList.toggle("ready",n)),ii.thrw!==i&&xc&&(ii.thrw=i,xc.classList.toggle("ready",i))}const Zd="block4_settings_v1",Ut={sensitivity:1.2,volume:.85,invertY:!1,gamma:1,calibrated:!1,gfxPreset:We?"medium":"high",resScale:1,shadows:!We,dust:!0,bloom:!We,fps60:We},_c={low:s=>({resScale:.75,shadows:!1,dust:!1,bloom:!1,fps60:!0}),medium:s=>({resScale:1,shadows:!s,dust:!0,bloom:!s,fps60:s}),high:s=>({resScale:s?1.2:1.05,shadows:!0,dust:!0,bloom:!s,fps60:!1})};try{const s=JSON.parse(localStorage.getItem(Zd)||"null");s&&typeof s=="object"&&(typeof s.sensitivity=="number"&&(Ut.sensitivity=Math.max(.4,Math.min(3,s.sensitivity))),typeof s.volume=="number"&&(Ut.volume=Math.max(0,Math.min(1,s.volume))),typeof s.invertY=="boolean"&&(Ut.invertY=s.invertY),typeof s.gamma=="number"&&(Ut.gamma=Math.max(.65,Math.min(1.65,s.gamma))),typeof s.calibrated=="boolean"&&(Ut.calibrated=s.calibrated),typeof s.gfxPreset=="string"&&_c[s.gfxPreset]&&(Ut.gfxPreset=s.gfxPreset),typeof s.resScale=="number"&&(Ut.resScale=Math.max(.6,Math.min(1.4,s.resScale))),typeof s.shadows=="boolean"&&(Ut.shadows=s.shadows),typeof s.dust=="boolean"&&(Ut.dust=s.dust),typeof s.bloom=="boolean"&&(Ut.bloom=s.bloom),typeof s.fps60=="boolean"&&(Ut.fps60=s.fps60))}catch{}let gl=!1;function er(s,t=240,e=280){if(gl||!ml){s();return}gl=!0,ml.classList.add("active"),setTimeout(()=>{s(),setTimeout(()=>{ml.classList.remove("active"),setTimeout(()=>{gl=!1},e)},30)},t)}function g1(){const s=Ut.gamma,t=[13,30,58],e=5;d1.forEach((n,i)=>{if(!n)return;const a=Math.max(e,Math.min(220,Math.round(e+(t[i]-e)*Math.pow(s,1.9))));n.style.color=`rgb(${a}, ${a}, ${Math.max(e,a-1)})`})}function sh(){pc.value=String(Ut.sensitivity),kd.textContent=Ut.sensitivity.toFixed(1),Na&&(Na.value=String(Ut.gamma),h1.textContent=Ut.gamma.toFixed(2)),ka&&(ka.value=String(Ut.gamma),u1.textContent=Ut.gamma.toFixed(2)),mc.value=String(Ut.volume),Hd.textContent=`${Math.round(Ut.volume*100)}%`,gc.checked=Ut.invertY,Ba&&(Ba.value=String(Ut.resScale),Wd.textContent=`${Math.round(Ut.resScale*100)}%`),za&&(za.checked=Ut.shadows),Oa&&(Oa.checked=Ut.dust),Va&&(Va.checked=Ut.bloom),Nu&&Nu.classList.toggle("hidden",We),Ga&&(Ga.checked=Ut.fps60),ra.forEach(s=>s.classList.toggle("active",s.dataset.preset===Ut.gfxPreset)),g1()}sh();function Jn(){try{localStorage.setItem(Zd,JSON.stringify(Ut))}catch{}}const la=()=>Math.max(.5,Math.min(2,Math.min(window.devicePixelRatio||1,We?1.35:1.25)*Ut.resScale)),Mc=We,nn=new Kv({canvas:Vn,antialias:Mc,powerPreference:Mc?"high-performance":"default"});nn.setPixelRatio(la());nn.setSize(window.innerWidth,window.innerHeight);nn.shadowMap.enabled=Ut.shadows;nn.shadowMap.type=Ia;nn.toneMapping=fo;nn.toneMappingExposure=.9*Ut.gamma;nn.outputColorSpace=rn;const Ne=new ad;Ne.background=new te(1580061);Ne.fog=new Gc(1580061,.088);const Zt=new Cn(72,window.innerWidth/window.innerHeight,.08,45);Zt.rotation.order="YXZ";Ne.add(Zt);const Kd=new Yp(4475470,2237732,.42);Ne.add(Kd);const ds=new je;Ne.add(ds);const Le=new Zp(15722196,15.5,24,.76,.92,1.48);Le.castShadow=Ut.shadows;const Ou=Ut.gfxPreset==="high"&&!We?1024:512;Le.shadow.mapSize.set(Ou,Ou);Le.shadow.camera.near=.15;Le.shadow.camera.far=18;Le.shadow.bias=-4e-4;Le.shadow.normalBias=.025;Le.shadow.radius=2.2;Le.target=ds;Ne.add(Le);let Rn=null,wi=null,ro=null;const ah=()=>{if(!ro)return;const s=la();ro.material.uniforms.resolution.value.set(1/(window.innerWidth*s),1/(window.innerHeight*s))};Mc||(Rn=new e_(nn),Rn.setPixelRatio(la()),Rn.addPass(new n_(Ne,Zt)),wi=new Qs(new Ct(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),.1,.28,.95),wi.enabled=Ut.bloom,Rn.addPass(wi),Rn.addPass(new a_),ro=new Rd(s_),ah(),Rn.addPass(ro));const ls=()=>{We||!Rn?nn.render(Ne,Zt):Rn.render()};Ra={bloomPass:wi,flashlight:Le};const Ha=new Kc(14668730,.62,5.2,1.7);Ne.add(Ha);const rh=new le(.06,2.35,8.2,20,1,!0);rh.translate(0,-4.1,0);rh.rotateX(-Math.PI*.5);const Jd=new on({transparent:!0,depthWrite:!1,side:Ei,blending:yi,uniforms:{uColor:{value:new te(15721676)},uOpacity:{value:.055}},vertexShader:`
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
  `}),cs=new at(rh,Jd);cs.frustumCulled=!1;Ne.add(cs);const ta=24,vi=new Float32Array(ta*3),ts=new Float32Array(ta*3),ba=new Float32Array(ta);for(let s=0;s<ta;s++)vi[s*3+1]=-99;const oh=new sn;oh.setAttribute("position",new dn(vi,3));const jd=new Wc(oh,new Hc({color:15119464,size:.042,transparent:!0,opacity:.85,depthWrite:!1,blending:yi}));jd.frustumCulled=!1;Ne.add(jd);let xl=1.4;const ea=24,_i=new Float32Array(ea*3),Hs=new Float32Array(ea*3),Ta=new Float32Array(ea);for(let s=0;s<ea;s++)_i[s*3+1]=-99;const lh=new sn;lh.setAttribute("position",new dn(_i,3));const Qd=new Wc(lh,new Hc({color:12107450,size:.48,transparent:!0,opacity:.09,depthWrite:!1}));Qd.frustumCulled=!1;Ne.add(Qd);let vl=.25;function x1(s){if(!lt)return;let t=!1;if(xl-=s,xl<=0){xl=1.6+Math.random()*2.8;const n=lt.lamps.filter(i=>i.flicker&&i.isOn);if(n.length>0){const i=n[Math.floor(Math.random()*n.length)];let a=0;for(let r=0;r<ta&&a<5;r++)ba[r]<=0&&(ba[r]=.25+Math.random()*.35,vi[r*3]=i.pos.x+(Math.random()-.5)*.55,vi[r*3+1]=i.pos.y+.14,vi[r*3+2]=i.pos.z+(Math.random()-.5)*.18,ts[r*3]=(Math.random()-.5)*1.6,ts[r*3+1]=-.3+Math.random()*.9,ts[r*3+2]=(Math.random()-.5)*1.6,a++,t=!0)}}for(let n=0;n<ta;n++)ba[n]<=0||(ba[n]-=s,ba[n]<=0?vi[n*3+1]=-99:(ts[n*3+1]-=7.8*s,vi[n*3]+=ts[n*3]*s,vi[n*3+1]+=ts[n*3+1]*s,vi[n*3+2]+=ts[n*3+2]*s),t=!0);t&&(oh.attributes.position.needsUpdate=!0);let e=!1;if(lt.valves&&lt.valves.length>0&&(vl-=s,vl<=0)){vl=.22+Math.random()*.2;const n=lt.valves[Math.floor(Math.random()*lt.valves.length)];for(let i=0;i<ea;i++)if(Ta[i]<=0){Ta[i]=1.6+Math.random()*1.2,_i[i*3]=n.hitPos.x+(Math.random()-.5)*.18,_i[i*3+1]=n.hitPos.y+.15,_i[i*3+2]=n.hitPos.z+(Math.random()-.5)*.18,Hs[i*3]=(Math.random()-.5)*.16,Hs[i*3+1]=.42+Math.random()*.22,Hs[i*3+2]=(Math.random()-.5)*.16,e=!0;break}}for(let n=0;n<ea;n++)Ta[n]<=0||(Ta[n]-=s,Ta[n]<=0?_i[n*3+1]=-99:(_i[n*3]+=Hs[n*3]*s,_i[n*3+1]+=Hs[n*3+1]*s,_i[n*3+2]+=Hs[n*3+2]*s),e=!0);e&&(lh.attributes.position.needsUpdate=!0)}const Vu=[0,1,2].map(()=>{const s=new Kc(9736582,0,12,1.85);return Ne.add(s),s}),Gu=Array.from({length:16},()=>({pos:null,color:null,intensity:0,distance:10,dSq:0})),Br=[];let ku=Ut.shadows;function nr(){const s=la();nn.setPixelRatio(s),nn.setSize(window.innerWidth,window.innerHeight),Rn&&(Rn.setPixelRatio(s),Rn.setSize(window.innerWidth,window.innerHeight)),wi&&(wi.enabled=Ut.bloom,wi.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5)))),ah();const t=Ut.gfxPreset==="high"&&!We?1024:512;Le.shadow.mapSize.x!==t&&(Le.shadow.mapSize.set(t,t),Le.shadow.map&&(Le.shadow.map.dispose(),Le.shadow.map=null)),ku!==Ut.shadows&&(ku=Ut.shadows,nn.shadowMap.enabled=Ut.shadows,Le.castShadow=Ut.shadows,Ne.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material.forEach(n=>{n.needsUpdate=!0}):e.material.needsUpdate=!0)})),Hi&&Hi.points&&(Hi.points.visible=Ut.dust)}let tf=!1,lt=null;const pe=new B_;pe.setVolume(Ut.volume);let Ve=null,Hi=null,oo=999;function lo(s,t=6.5,e=1.9){if(!(!lt||!lt.sensors||!Ve))for(const n of lt.sensors){if(n.cooldown>0)continue;Math.hypot(n.pos.x-s.x,n.pos.z-s.z)<=t&&(n.alertTimer=3.2,n.cooldown=5.5,n.ledMat.color.setHex(12857899),pe.playSensorBeep(n.pos),Ve.hearNoise(n.pos,e,"sensor"))}}const Gi=new k_(pe,(s,t)=>{if(!Ve)return;const e=new D(s.x,0,s.z);Ve.hearNoise(e,t),lo(e,7,Math.max(1.8,t))}),M={phase:"menu",stage:1,nextStage:2,hasStarted:!1,notesRead:new Set,inventory:{batteries:0,stones:0,notes:[]},transitionTimer:0,pos:new D(3.6,1.66,3.6),yaw:-Math.PI*.5,pitch:0,targetYaw:-Math.PI*.5,targetPitch:0,eyeHeight:1.66,stamina:1,battery:1,flashlightOn:!0,fusesCarried:0,fusesInstalled:0,crouching:!1,wasCrouching:!1,crouchVel:0,crouchDipPitch:0,lastCrouchSound:0,sprinting:!1,bobTime:0,bobBlend:0,lastBobSign:1,stepSide:1,stepDip:0,stepDipVel:0,stepRoll:0,stepRollVel:0,stepPitch:0,stepPitchVel:0,stepLat:0,stepLatVel:0,strafeRoll:0,movePitch:0,camRollSway:0,camRollVel:0,camPitchLag:0,stompShake:0,stompSign:1,heartPulse:0,prevEntityMode:"patrol",threatCharge:0,spawnGrace:2.5,scareTimer:0,scareBasePos:new D,scareFwd:new D,elapsed:0,activeTarget:null,endType:null,menuOrbit:0},Je=new Set,es=new D,_l=new D,Wa=new D(1,0,0),bn=new D,zn=new D,ef=new D(0,1,0);function ch(s,t=!1){Ne.remove(lt.levelGroup),M.stage=s,lt=Od(Ne,s),s===2?(Ne.background.setHex(1317666),Ne.fog.color.setHex(1317666),Ne.fog.density=.094):(Ne.background.setHex(1580061),Ne.fog.color.setHex(1580061),Ne.fog.density=.088),M.pos.set(lt.spawnPlayer.x,1.66,lt.spawnPlayer.z),M.yaw=lt.spawnPlayer.yaw,M.pitch=0,M.targetYaw=lt.spawnPlayer.yaw,M.targetPitch=0,M.eyeHeight=1.66,M.stamina=1,M.fusesCarried=0,M.fusesInstalled=0,M.crouching=!1,M.wasCrouching=!1,M.crouchVel=0,M.crouchDipPitch=0,M.sprinting=!1,M.bobTime=0,M.bobBlend=0,M.lastBobSign=1,M.stepSide=1,M.stepDip=0,M.stepDipVel=0,M.stepRoll=0,M.stepRollVel=0,M.stepPitch=0,M.stepPitchVel=0,M.stepLat=0,M.stepLatVel=0,M.strafeRoll=0,M.movePitch=0,M.camRollSway=0,M.camRollVel=0,M.camPitchLag=0,M.stompShake=0,M.heartPulse=0,M.prevEntityMode="patrol",M.threatCharge=0,M.spawnGrace=2.5,oo=999,M.activeTarget=null,Ti.style.background="",oa(),t||(M.elapsed=0,M.battery=1,M.flashlightOn=!0,M.notesRead.clear(),M.inventory.batteries=0,M.inventory.stones=0,M.inventory.notes=[]),Ve.patrolTiles=lt.patrolTiles,Ve.reset(lt.spawnEntity),Gi.loadLevelPhysics(lt.wallBoxes,lt.physicsSpecs),pe.initialized&&(pe.registerFlickerLamps(lt.lamps),pe.powerHumGain&&(pe.powerHumGain.gain.value=0)),Ys()}function nf(){M.scareTimer=0,M.transitionTimer=0,M.endType=null,ja.classList.add("hidden"),aa.classList.add("hidden"),Qa.classList.add("hidden"),ch(1,!1)}let co=-1,yc="",Hu="";function v1(s){const t=s.toFixed(2);t!==yc&&(yc=t,Ti.style.opacity=t)}function Wu(s){s!==Hu&&(Hu=s,Ti.style.background=s)}function Ys(s=!1){const t=Math.max(0,Math.min(100,Math.round(M.battery*100)));if((s||t!==co)&&(co=t,io.style.width=`${t}%`,io.classList.toggle("low",M.battery<.22)),M.stage===1){Du.title="Предохранители";const e=M.fusesCarried+M.fusesInstalled;Lu.forEach((n,i)=>{n.classList.remove("hidden"),n.classList.toggle("filled",i<e)})}else{Du.title="Вентили";const e=lt.valves.filter(n=>n.turned).length;Lu.forEach((n,i)=>{n.classList.toggle("hidden",i>=2),n.classList.toggle("filled",i<e)})}}function sf(){const s=Math.max(0,Math.min(100,Math.round(M.battery*100)));s!==co&&(co=s,io.style.width=`${s}%`,io.classList.toggle("low",M.battery<.22))}function _1(s,t){for(const e of lt.puddles){const n=s-e.x,i=t-e.z;if(n*n+i*i<e.radius*e.radius)return!0}return!1}function Xu(s,t=.42){for(const e of lt.colliders){const n=Math.max(e.minX,Math.min(s.x,e.maxX)),i=Math.max(e.minZ,Math.min(s.z,e.maxZ)),a=s.x-n,r=s.z-i,o=a*a+r*r;if(o<t*t){const l=Math.sqrt(o);if(l>1e-4){const c=t-l;s.x+=a/l*c,s.z+=r/l*c}else{const c=Math.abs(s.x-e.minX),h=Math.abs(e.maxX-s.x),u=Math.abs(s.z-e.minZ),d=Math.abs(e.maxZ-s.z),f=Math.min(c,h,u,d);f===c?s.x=e.minX-t:f===h?s.x=e.maxX+t:f===u?s.z=e.minZ-t:s.z=e.maxZ+t}}}}function ca(){if(!We)try{const s=Vn.requestPointerLock({unadjustedMovement:!0});s&&typeof s.catch=="function"&&s.catch(()=>{try{const t=Vn.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}})}catch{try{const s=Vn.requestPointerLock();s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}}function Ri(s){Q_.classList.toggle("hidden",s!=="main"),e1.classList.toggle("hidden",s!=="saves"),t1.classList.toggle("hidden",s!=="controls"),n1.classList.toggle("hidden",s!=="settings")}const af="block4_saves_v1",M1=[{id:"autosave",title:"Автосохранение",auto:!0},{id:"manual_1",title:"Слот 1",auto:!1},{id:"manual_2",title:"Слот 2",auto:!1},{id:"manual_3",title:"Слот 3",auto:!1}];let Pa=0;function vo(){try{const s=JSON.parse(localStorage.getItem(af)||"{}");return s&&typeof s=="object"?s:{}}catch{return{}}}function rf(s){try{localStorage.setItem(af,JSON.stringify(s))}catch{}}function y1(s){if(!s)return"";const t=new Date(s),e=n=>String(n).padStart(2,"0");return`${e(t.getDate())}.${e(t.getMonth()+1)} ${e(t.getHours())}:${e(t.getMinutes())}`}function S1(){const s=[];for(const i of lt.interactables){if(!i.collected)continue;const a=i.id||i.noteId;a&&s.push(a)}const t=lt.valves?lt.valves.filter(i=>i.turned).map(i=>i.id):[],e=lt.panelTarget?lt.panelTarget.installed:0,n=M.stage===1?`Секция II · предохранителей: ${e}/3`:`Верхний шлюз · вентилей: ${t.length}/2`;return{stage:M.stage,player:{x:M.pos.x,z:M.pos.z,yaw:M.yaw,pitch:M.pitch,crouching:M.crouching},entity:{x:Ve.pos.x,z:Ve.pos.z,mode:Ve.mode},elapsed:M.elapsed,battery:M.battery,flashlightOn:M.flashlightOn,fusesCarried:M.fusesCarried,fusesInstalled:M.fusesInstalled,notesRead:Array.from(M.notesRead),inventory:{batteries:M.inventory.batteries,stones:M.inventory.stones,notes:M.inventory.notes.slice()},collectedIds:s,turnedValves:t,panelInstalled:e,savedAt:Date.now(),summary:n}}function hs(s,t=!1){if(!lt||!Ve)return!1;const e=vo();return e[s]=S1(),rf(e),t||hh(),!0}function b1(s){const t=vo();delete t[s],rf(t),hh()}function qu(){lt.elevIndicatorMat.color.setHex(M.stage===1?7309928:9345180);const s=M.stage===1?7309928:10266797;lt.elevatorLamp.baseColor.setHex(s),lt.elevatorLamp.light.color.setHex(s),lt.elevatorLamp.bulbMat.uniforms&&lt.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(s),lt.elevatorLamp.haloMat&&lt.elevatorLamp.haloMat.color.setHex(s),lt.elevatorLamp.coneMat&&lt.elevatorLamp.coneMat.color.setHex(s),lt.elevatorTarget.open=!0,lt.elevatorTarget.openProgress=1,lt.elevatorTarget.mesh.position.y=lt.elevatorTarget.baseY+2.55}function T1(s){const e=vo()[s];!e||e.stage!==1&&e.stage!==2||!e.player||(pe.init(),pe.resume(),er(()=>{ja.classList.add("hidden"),aa.classList.add("hidden"),Qa.classList.add("hidden"),ih.classList.add("hidden"),M.scareTimer=0,M.transitionTimer=0,M.endType=null,ch(e.stage,!0),M.hasStarted=!0,M.elapsed=typeof e.elapsed=="number"?e.elapsed:0,M.battery=typeof e.battery=="number"?Math.max(0,Math.min(1,e.battery)):1,M.flashlightOn=!!e.flashlightOn,M.fusesCarried=typeof e.fusesCarried=="number"?e.fusesCarried:0,M.fusesInstalled=typeof e.fusesInstalled=="number"?e.fusesInstalled:0,M.notesRead=new Set(Array.isArray(e.notesRead)?e.notesRead:[]),M.inventory.batteries=e.inventory&&typeof e.inventory.batteries=="number"?e.inventory.batteries:0,M.inventory.stones=e.inventory&&typeof e.inventory.stones=="number"?e.inventory.stones:0,M.inventory.notes=e.inventory&&Array.isArray(e.inventory.notes)?e.inventory.notes.slice():[];const n=!!e.player.crouching,i=n?1.04:1.66;M.crouching=n,M.wasCrouching=n,M.eyeHeight=i,M.pos.set(e.player.x,i,e.player.z),M.yaw=typeof e.player.yaw=="number"?e.player.yaw:lt.spawnPlayer.yaw,M.targetYaw=M.yaw,M.pitch=typeof e.player.pitch=="number"?Math.max(-1.42,Math.min(1.42,e.player.pitch)):0,M.targetPitch=M.pitch;const a=new Set(Array.isArray(e.collectedIds)?e.collectedIds:[]);for(const r of lt.interactables){const o=r.id||r.noteId;!o||!a.has(o)||(r.collected=!0,r.group&&(r.group.visible=!1),r.halo&&(r.halo.visible=!1))}if(e.stage===1&&lt.panelTarget&&e.panelInstalled>0){const r=Math.min(3,e.panelInstalled);lt.panelTarget.installed=r,M.fusesInstalled=r;for(let o=0;o<r;o++)lt.panelTarget.slotMeshes[o].emissive.setHex(7309928),lt.panelTarget.slotMeshes[o].emissiveIntensity=1.25;r>=3&&(lt.panelTarget.panelLight.color.setHex(7309928),qu())}if(e.stage===2&&Array.isArray(e.turnedValves)){const r=new Set(e.turnedValves);let o=0;for(const l of lt.valves)r.has(l.id)&&(l.turned=!0,l.turnProgress=1,l.wheel.rotation.z=Math.PI*2.5,l.valveRed.color.setHex(5400651),l.valveRed.emissive.setHex(2175005),l.light.color.setHex(7309928),o++);o>=2&&qu()}e.entity&&typeof e.entity.x=="number"&&typeof e.entity.z=="number"&&(Ve.reset({x:e.entity.x,z:e.entity.z}),Ve.mode=e.entity.mode==="chase"||e.entity.mode==="investigate"?e.entity.mode:"patrol"),M.spawnGrace=2,M.threatCharge=0,Pa=0,pe.registerFlickerLamps(lt.lamps),pe.setPaused(!1),Ys(!0),M.phase="playing",window.__block4Playing=!0,$s=performance.now(),ms.classList.add("hidden"),Gn.classList.remove("hidden"),Gd.textContent="Продолжить",nh.classList.remove("hidden"),Ri("main"),ca()},220,300))}function hh(){if(!pl)return;pl.innerHTML="";const s=vo(),t=M.phase==="paused"&&M.hasStarted;for(const e of M1){const n=s[e.id],i=document.createElement("div");i.className="save-row";const a=document.createElement("div");a.className="save-head";const r=document.createElement("div");r.className="inv-row-name",r.textContent=e.title;const o=document.createElement("div");if(o.className="inv-row-sub",o.textContent=n?y1(n.savedAt):"Пусто",a.appendChild(r),a.appendChild(o),i.appendChild(a),n&&n.summary){const c=document.createElement("div");c.className="inv-row-sub",c.textContent=n.summary,i.appendChild(c)}const l=document.createElement("div");if(l.className="save-actions",t&&!e.auto){const c=document.createElement("button");c.type="button",c.className="inv-action",c.textContent="Сохранить",c.addEventListener("click",()=>hs(e.id,!1)),l.appendChild(c)}if(n){const c=document.createElement("button");c.type="button",c.className="inv-action",c.textContent="Загрузить",c.addEventListener("click",()=>T1(e.id)),l.appendChild(c);const h=document.createElement("button");h.type="button",h.className="inv-action",h.textContent="Удалить",h.addEventListener("click",()=>b1(e.id)),l.appendChild(h)}l.children.length>0&&i.appendChild(l),pl.appendChild(i)}}function of(s){Ut.gamma=Math.max(.65,Math.min(1.65,s)),nn.toneMappingExposure=.9*Ut.gamma,sh(),Jn()}function uh(){pe.init(),pe.resume(),pe.registerFlickerLamps(lt.lamps);const s=!M.hasStarted,t=()=>{s&&(M.hasStarted=!0,Ys(!0)),M.phase="playing",window.__block4Playing=!0,$s=performance.now(),pe.setPaused(!1),ms.classList.add("hidden"),ih.classList.add("hidden"),Gn.classList.remove("hidden"),Ri("main"),ca()};s?er(t,220,300):t()}function dh(){M.phase==="playing"&&(M.phase="paused",window.__block4Playing=!1,Je.clear(),oa(),pe.setPaused(!0),Gn.classList.add("hidden"),J_.textContent="Пауза",j_.textContent=`${no[M.stage].title} · ${no[M.stage].subtitle}`,Gd.textContent="Продолжить",nh.classList.remove("hidden"),Ri("main"),ms.classList.remove("hidden"))}function lf(s){const t=Vd[s];if(t){if(M.notesRead.add(s),M.phase="note",Je.clear(),oa(),pe.playPaper(),document.pointerLockElement===Vn)try{document.exitPointerLock()}catch{}Gn.classList.add("hidden"),H_.textContent=t.code,W_.textContent=t.date,X_.textContent=t.title,Uu.innerHTML="";for(const e of t.body){const n=document.createElement("p");n.textContent=e,Uu.appendChild(n)}ja.classList.remove("hidden")}}function Sc(){M.phase==="note"&&(ja.classList.add("hidden"),M.phase="playing",Gn.classList.remove("hidden"),pe.playPaper(),ca())}function fh(){if(M.inventory.stones<=0||!lt)return;M.inventory.stones-=1,Zt.getWorldDirection(bn);const s=Zt.position.x+bn.x*.42,t=Zt.position.z+bn.z*.42,e=Fa(s,t),n=Oe(e.col,e.row),i={x:n?s:Zt.position.x,y:Math.max(.28,Zt.position.y-.12+bn.y*.35),z:n?t:Zt.position.z},{wallMat:a}=th(),r=new at(new Za(.068,0),a);lt.levelGroup.add(r),Gi.throwStone(r,i,bn,7.6),pe.playThrow(),We&&tr()}const zr={fuse:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="4" width="12" height="16"/><path d="M9 9h6M9 15h6M12 9v6"/></svg>',battery:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="12" height="14"/><path d="M10 3h4"/></svg>',stone:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 16l6-8 6 5-3 6-7-1-2-2Z"/></svg>',note:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 4h9l3 3v13H6V4Z"/><path d="M9 11h6M9 15h4"/></svg>'};function cf(){fl.innerHTML="";const s=M.fusesCarried+M.inventory.batteries+M.inventory.stones+M.inventory.notes.length;if(Y_.textContent=String(s),s===0){const e=document.createElement("div");e.className="inv-empty",e.textContent="Пусто",fl.appendChild(e);return}const t=(e,n,i,a,r)=>{const o=document.createElement("div");o.className="inv-row";const l=document.createElement("span");l.innerHTML=e,o.appendChild(l);const c=document.createElement("div");c.className="inv-row-info";const h=document.createElement("div");h.className="inv-row-name",h.textContent=n;const u=document.createElement("div");if(u.className="inv-row-sub",u.textContent=i,c.appendChild(h),c.appendChild(u),o.appendChild(c),a&&r){const d=document.createElement("button");d.type="button",d.className="inv-action",d.textContent=a,d.addEventListener("click",r),o.appendChild(d)}fl.appendChild(o)};M.fusesCarried>0&&t(zr.fuse,"Предохранитель",`${M.fusesCarried} шт. · для щитка`,null,null),M.inventory.batteries>0&&t(zr.battery,"Батарейка",`${M.inventory.batteries} шт. · +55% заряда`,"Использовать",()=>{M.inventory.batteries<=0||M.battery>=.99||(M.inventory.batteries-=1,M.battery=Math.min(1,M.battery+.55),pe.playPickup("battery"),sf(),cf())}),M.inventory.stones>0&&t(zr.stone,"Камень",`${M.inventory.stones} шт. · отвлекает по звуку`,"Бросить",()=>{ho(),fh()});for(const e of M.inventory.notes){const n=Vd[e];n&&t(zr.note,n.title,n.code,"Открыть",()=>{aa.classList.add("hidden"),lf(e)})}}function hf(){if(M.phase==="playing"){if(M.phase="inventory",Je.clear(),oa(),document.pointerLockElement===Vn)try{document.exitPointerLock()}catch{}Gn.classList.add("hidden"),cf(),aa.classList.remove("hidden")}}function ho(){M.phase==="inventory"&&(aa.classList.add("hidden"),M.phase="playing",Gn.classList.remove("hidden"),ca())}function w1(s){M.phase="transition",M.transitionTimer=0,M.nextStage=s,Je.clear(),Gn.classList.add("hidden"),Z_.textContent=no[s].title,K_.textContent=no[s].subtitle,Qa.classList.remove("hidden"),pe.playElevatorRide()}function E1(){M.phase="jumpscare",M.scareTimer=0,Je.clear(),oa(),Gn.classList.add("hidden"),M.scareBasePos.copy(Zt.position),Zt.getWorldDirection(M.scareFwd),M.scareFwd.y=0,M.scareFwd.lengthSq()<.001&&M.scareFwd.set(0,0,-1),M.scareFwd.normalize(),pe.playCaughtScare()}function uf(s){if(M.phase="ended",window.__block4Playing=!1,M.endType=s,Je.clear(),oa(),document.pointerLockElement===Vn)try{document.exitPointerLock()}catch{}if(Gn.classList.add("hidden"),ms.classList.add("hidden"),ja.classList.add("hidden"),aa.classList.add("hidden"),Qa.classList.add("hidden"),ih.classList.remove("hidden"),s==="win"){pe.playWindExit(),Nr.textContent="Снаружи",Nr.className="title ok";const t=Math.floor(M.elapsed),e=Math.floor(t/60),n=String(t%60).padStart(2,"0");zu.textContent=`Шлюз запечатан за спиной. Снаружи холодно и тихо — только из-под люка всё ещё слышен скрежет. Время: ${e}:${n} · Записок: ${M.notesRead.size}/3`}else{Nr.textContent="Связь потеряна",Nr.className="title danger";const t=M.stage===1?`Секция II · предохранителей: ${M.fusesInstalled}/3`:`Верхний шлюз · вентилей: ${lt.valves.filter(n=>n.turned).length}/2`,e=Ve&&Ve.lastCause==="sensor"?"Датчик тревоги привлёк аномалию «Эхо»":"Перехват аномалией «Эхо» — реагирует на свет и шум";zu.textContent=`${e} · ${t} · Записок: ${M.notesRead.size}/3`}}function A1(){Zt.getWorldDirection(bn);let s=null,t=-1;for(const e of lt.interactables){if(e.collected)continue;const n=e.type==="debris"?e.group.position:e.hitPos,i=n.x-Zt.position.x,a=n.y-Zt.position.y,r=n.z-Zt.position.z,o=Math.hypot(i,a,r);if(o>2.65)continue;const l=(i*bn.x+a*bn.y+r*bn.z)/Math.max(o,.001);if(l<.87)continue;const c=l-o*.08;c>t&&(t=c,s=e)}return s}function C1(s){if(!s)return"";if(s.type==="fuse")return"Предохранитель для щитка";if(s.type==="battery")return"Взять батарейку";if(s.type==="debris")return s.label||"Подобрать камень";if(s.type==="note")return"Взять и прочитать журнал";if(s.type==="valve")return s.turned?"Давление сброшено":"Сбросить давление";if(s.type==="panel"){if(s.installed>=3)return"Питание подано";if(M.fusesCarried>0){const t=Math.min(3-s.installed,M.fusesCarried);return t>1?`Вставить все предохранители (${t} шт.)`:`Вставить предохранитель (${s.installed}/3)`}return`Нужны предохранители (${s.installed}/3)`}if(s.type==="elevator"){if(M.stage===1)return!lt.panelTarget||lt.panelTarget.installed<3?"Нет питания":s.open?"Подняться на верхний шлюз":"Вызвать лифт";const t=lt.valves.filter(e=>e.turned).length;return t<2?`Шлюз под давлением (${t}/2)`:"Выйти наружу"}return s.label||""}function ph(){const s=M.activeTarget;if(s){if(s.type==="note"){s.collected=!0,s.group.visible=!1,M.inventory.notes.includes(s.noteId)||M.inventory.notes.push(s.noteId),lf(s.noteId),hs("autosave",!0);return}if(s.type==="debris"){s.collected=!0,s.group.visible=!1,Gi.pickupDebris(s.group),M.inventory.stones+=1,pe.playPickup("stone"),We&&tr();return}if(s.type==="fuse")s.collected=!0,s.group.visible=!1,s.halo&&(s.halo.visible=!1),M.fusesCarried+=1,pe.playPickup("fuse"),Ve.hearNoise(M.pos,.65),Ys(),hs("autosave",!0);else if(s.type==="battery")s.collected=!0,s.group.visible=!1,s.halo&&(s.halo.visible=!1),M.inventory.batteries+=1,pe.playPickup("battery");else if(s.type==="valve")s.turned||(s.turned=!0,s.valveRed.color.setHex(5400651),s.valveRed.emissive.setHex(2175005),s.light.color.setHex(7309928),pe.playValveTurn(),Ve.hearNoise(s.hitPos,3.6),lo(s.hitPos,9,2.4),Ys(),lt.valves.filter(e=>e.turned).length>=2&&(lt.elevIndicatorMat.color.setHex(9345180),lt.elevatorLamp.baseColor.setHex(10266797),lt.elevatorLamp.light.color.setHex(10266797),lt.elevatorLamp.bulbMat.uniforms&&lt.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(10266797),lt.elevatorLamp.haloMat&&lt.elevatorLamp.haloMat.color.setHex(10266797),lt.elevatorLamp.coneMat&&lt.elevatorLamp.coneMat.color.setHex(10266797),lt.elevatorTarget.open=!0,setTimeout(()=>pe.playElevatorOpen(),450),Ve.hearNoise(lt.elevatorTarget.hitPos,4)),hs("autosave",!0));else if(s.type==="panel"){if(s.installed<3&&M.fusesCarried>0){const t=Math.min(3-s.installed,M.fusesCarried);for(let e=0;e<t;e++){const n=s.installed;M.fusesCarried-=1,s.installed+=1,M.fusesInstalled=s.installed,s.slotMeshes[n].emissive.setHex(7309928),s.slotMeshes[n].emissiveIntensity=1.25;const i=s.installed;setTimeout(()=>pe.playInstallFuse(i),e*190)}Ve.hearNoise(s.hitPos,1.85),lo(s.hitPos,8,2.2),Ys(),s.installed>=3&&(s.panelLight.color.setHex(7309928),lt.elevIndicatorMat.color.setHex(7309928),lt.elevatorLamp.baseColor.setHex(7309928),lt.elevatorLamp.light.color.setHex(7309928),lt.elevatorLamp.bulbMat.uniforms&&lt.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(7309928),lt.elevatorLamp.haloMat&&lt.elevatorLamp.haloMat.color.setHex(7309928),lt.elevatorLamp.coneMat&&lt.elevatorLamp.coneMat.color.setHex(7309928),lt.elevatorTarget.open=!0,setTimeout(()=>pe.playElevatorOpen(),t*190+120),Ve.hearNoise(lt.elevatorTarget.hitPos,4)),hs("autosave",!0)}}else s.type==="elevator"&&(M.stage===1&&lt.panelTarget&&lt.panelTarget.installed>=3&&s.open?w1(2):M.stage===2&&s.open&&uf("win"))}}i1.addEventListener("click",uh);q_.addEventListener("click",Sc);$_.addEventListener("click",ho);s1.addEventListener("click",()=>{hh(),Ri("saves")});a1.addEventListener("click",()=>Ri("main"));r1.addEventListener("click",()=>Ri("controls"));o1.addEventListener("click",()=>Ri("main"));l1.addEventListener("click",()=>Ri("settings"));c1.addEventListener("click",()=>Ri("main"));nh.addEventListener("click",()=>{er(()=>{nf(),uh()},220,280)});f1.addEventListener("click",()=>{er(()=>{nf(),uh()},220,280)});Na&&Na.addEventListener("input",()=>of(parseFloat(Na.value)));ka&&ka.addEventListener("input",()=>of(parseFloat(ka.value)));Bu&&Bu.addEventListener("click",()=>{Ut.calibrated=!0,Jn(),er(()=>{Ca.classList.add("hidden"),ms.classList.remove("hidden")},220,300)});pc.addEventListener("input",()=>{Ut.sensitivity=parseFloat(pc.value),kd.textContent=Ut.sensitivity.toFixed(1),Jn()});mc.addEventListener("input",()=>{Ut.volume=parseFloat(mc.value),Hd.textContent=`${Math.round(Ut.volume*100)}%`,pe.setVolume(Ut.volume),Jn()});gc.addEventListener("change",()=>{Ut.invertY=gc.checked,Jn()});ra.forEach(s=>{s.addEventListener("click",()=>{const t=s.dataset.preset;_c[t]&&(Ut.gfxPreset=t,Object.assign(Ut,_c[t](We)),sh(),nr(),Jn())})});Ba&&Ba.addEventListener("input",()=>{Ut.resScale=parseFloat(Ba.value),Ut.gfxPreset="custom",Wd.textContent=`${Math.round(Ut.resScale*100)}%`,ra.forEach(s=>s.classList.remove("active")),nr(),Jn()});za&&za.addEventListener("change",()=>{Ut.shadows=za.checked,Ut.gfxPreset="custom",ra.forEach(s=>s.classList.remove("active")),nr(),Jn()});Oa&&Oa.addEventListener("change",()=>{Ut.dust=Oa.checked,Ut.gfxPreset="custom",ra.forEach(s=>s.classList.remove("active")),nr(),Jn()});Va&&Va.addEventListener("change",()=>{Ut.bloom=Va.checked,Ut.gfxPreset="custom",ra.forEach(s=>s.classList.remove("active")),nr(),Jn()});Ga&&Ga.addEventListener("change",()=>{Ut.fps60=Ga.checked,Jn()});document.addEventListener("pointerlockchange",()=>{if(We)return;!(document.pointerLockElement===Vn)&&M.phase==="playing"&&dh()});document.addEventListener("mousemove",s=>{if(We||M.phase!=="playing"||document.pointerLockElement!==Vn||Math.abs(s.movementX)>280||Math.abs(s.movementY)>280)return;const t=.00215*Ut.sensitivity,e=Ut.invertY?-1:1;M.targetYaw-=s.movementX*t,M.targetPitch-=s.movementY*t*e,M.targetPitch=Math.max(-1.42,Math.min(1.42,M.targetPitch))});Vn.addEventListener("mousedown",s=>{if(!(We||M.phase!=="playing")){if(document.pointerLockElement!==Vn){ca();return}s.button===0&&ph()}});const df=(s,t)=>{const n=s-de.joyOriginX,i=t-de.joyOriginY,a=Math.hypot(n,i),r=Math.min(36,a),o=a>.001?n/a:0,l=a>.001?i/a:0,c=r/36,h=c<.12?0:(c-.12)/.88;de.joyX=o*h,de.joyY=l*h,so.style.transform=`translate3d(${(o*r).toFixed(1)}px, ${(l*r).toFixed(1)}px, 0)`};qs.addEventListener("pointerdown",s=>{if(M.phase!=="playing"||de.joyId!==null)return;s.preventDefault(),s.stopPropagation();const t=qs.getBoundingClientRect();de.joyId=s.pointerId,de.joyOriginX=t.left+t.width*.5,de.joyOriginY=t.top+t.height*.5;try{qs.setPointerCapture(s.pointerId)}catch{}df(s.clientX,s.clientY)});qs.addEventListener("pointermove",s=>{s.pointerId===de.joyId&&(s.preventDefault(),df(s.clientX,s.clientY))});const ff=s=>{s.pointerId===de.joyId&&(de.joyId=null,de.joyX=0,de.joyY=0,so.style.transform="")};qs.addEventListener("pointerup",ff);qs.addEventListener("pointercancel",ff);Vn.addEventListener("pointerdown",s=>{!We||M.phase!=="playing"||de.lookId!==null||(s.preventDefault(),de.lookId=s.pointerId,de.lookLastX=s.clientX,de.lookLastY=s.clientY)});window.addEventListener("pointermove",s=>{if(!We||s.pointerId!==de.lookId||M.phase!=="playing")return;const t=s.clientX-de.lookLastX,e=s.clientY-de.lookLastY;if(de.lookLastX=s.clientX,de.lookLastY=s.clientY,Math.abs(t)>160||Math.abs(e)>160)return;const n=.0044*Ut.sensitivity,i=Ut.invertY?-1:1;M.targetYaw-=t*n,M.targetPitch-=e*n*i,M.targetPitch=Math.max(-1.42,Math.min(1.42,M.targetPitch))});const pf=s=>{s.pointerId===de.lookId&&(de.lookId=null)};window.addEventListener("pointerup",pf);window.addEventListener("pointercancel",pf);const vs=(s,t)=>{s.addEventListener("pointerdown",e=>{M.phase==="playing"&&(e.preventDefault(),e.stopPropagation(),t(),tr())})};vs(p1,dh);vs(m1,hf);vs(xc,fh);vs(Xd,ph);vs(vc,()=>{M.battery>.01?(M.flashlightOn=!M.flashlightOn,pe.playFlashlightClick(M.flashlightOn)):pe.playFlashlightClick(!1)});vs(qd,()=>{de.crouch=!de.crouch,de.crouch&&(de.sprint=!1)});vs(Yd,()=>{de.sprint=!de.sprint,de.sprint&&(de.crouch=!1)});window.addEventListener("keydown",s=>{if(s.code==="Escape"){M.phase==="note"?Sc():M.phase==="inventory"?ho():M.phase==="playing"&&dh();return}if((s.code==="KeyI"||s.code==="Tab")&&!s.repeat){if(M.phase==="playing"){s.preventDefault(),hf();return}if(M.phase==="inventory"){s.preventDefault(),ho();return}}if(Je.add(s.code),M.phase==="note"&&s.code==="KeyE"&&!s.repeat){Sc();return}M.phase==="playing"&&(s.code==="KeyQ"&&!s.repeat&&fh(),s.code==="KeyF"&&!s.repeat&&(M.battery>.01?(M.flashlightOn=!M.flashlightOn,pe.playFlashlightClick(M.flashlightOn)):pe.playFlashlightClick(!1)),s.code==="KeyE"&&!s.repeat&&ph())});window.addEventListener("keyup",s=>{Je.delete(s.code)});window.addEventListener("resize",()=>{const s=la();Zt.aspect=window.innerWidth/window.innerHeight,Zt.updateProjectionMatrix(),nn.setPixelRatio(s),nn.setSize(window.innerWidth,window.innerHeight),Rn&&(Rn.setPixelRatio(s),Rn.setSize(window.innerWidth,window.innerHeight)),wi&&wi.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),ah()});let $s=performance.now();function R1(s,t=null,e=!1){for(const o of lt.lamps){const l=o.bulbMat.uniforms;if(l&&(l.uTime.value=s),e){o.isOn=!1,o.light.intensity=.02,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=0),o.haloMat&&(o.haloMat.opacity=0),o.coneMat&&(o.coneMat.opacity=0);continue}let c=1,h=!1;if(t){const g=Math.hypot(o.pos.x-t.x,o.pos.z-t.z);if(g<4.8)if(g<2.9)h=!0;else{const y=Math.sin(s*47+o.phase)*Math.sin(s*19.3+o.phase*1.7),p=(g-2.9)/1.9;h=y<.35*(1-p),c=.25+.75*p}}if(h){o.isOn=!1,o.light.intensity=.04,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=0),o.haloMat&&(o.haloMat.opacity=0),o.coneMat&&(o.coneMat.opacity=0);continue}if(!o.flicker){o.light.intensity=o.baseIntensity*c,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=c),o.haloMat&&(o.haloMat.opacity=.24*c),o.coneMat&&(o.coneMat.opacity=.09*c),o.isOn=!0;continue}const d=Math.sin(s*9.5+o.phase)*Math.sin(s*23.1+o.phase*.7)*Math.sin(s*3.2+o.phase*1.9)>-.32;o.isOn=d;const f=(.75+.25*Math.sin(s*40+o.phase))*c;o.light.intensity=d?o.baseIntensity*f:.05,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=d?f:0),o.haloMat&&(o.haloMat.opacity=d?.24*f:0),o.coneMat&&(o.coneMat.opacity=d?.09*f:0)}let n=0;Br.length=0;const i=Zt.position.x,a=Zt.position.z,r=(o,l,c,h)=>{if(n>=Gu.length)return;const u=o.x-i,d=o.z-a,f=Gu[n++];f.pos=o,f.color=l,f.intensity=c,f.distance=h,f.dSq=u*u+d*d,Br.push(f)};for(let o=0;o<lt.lamps.length;o++){const l=lt.lamps[o];l.light.intensity<=.03||r(l.pos,l.light.color,l.light.intensity,l.light.distance)}if(!e&&lt.panelTarget&&lt.panelTarget.panelLight){const o=lt.panelTarget.panelLight;r(o.pos,o.color,o.intensity,o.distance)}if(!e&&lt.valves)for(let o=0;o<lt.valves.length;o++){const l=lt.valves[o].light;r(l.pos,l.color,l.intensity,l.distance)}Br.sort((o,l)=>o.dSq-l.dSq);for(let o=0;o<Vu.length;o++){const l=Vu[o],c=Br[o];if(c&&c.dSq<256){const h=Math.sqrt(c.dSq),u=h>11?Math.max(0,1-(h-11)/5):1;l.position.copy(c.pos),l.color.copy(c.color),l.distance=c.distance,l.intensity=c.intensity*u}else l.intensity=0}}function Yu(s,t){M.flashlightOn&&M.battery>0&&(M.battery=Math.max(0,M.battery-s*.0085),M.battery===0&&(M.flashlightOn=!1,pe.playFlashlightClick(!1)),sf());let e=M.flashlightOn?15.5:0;M.flashlightOn&&M.battery<.22&&(e=Math.sin(t*38)*Math.sin(t*13.7)>-.25?9.6*(.4+M.battery*2.5):.45);let n=0;if(M.flashlightOn&&oo<5.5){const a=Math.pow(1-oo/5.5,1.35);Math.sin(t*53)*Math.sin(t*17.9+.8)<-.55+a*.72?e*=.08:e*=1-a*.48*Math.abs(Math.sin(t*31)),n=a*.04}Le.intensity=e,Ha.intensity=M.flashlightOn?Math.min(.95,e*.055+.16):.26,Zt.getWorldDirection(bn);const i=1-Math.exp(-15*s);Wa.lerp(bn,i).normalize(),zn.crossVectors(bn,ef).normalize(),es.copy(Zt.position).addScaledVector(zn,.16),es.y-=.12,n>0&&(es.x+=Math.sin(t*61)*n,es.y+=Math.cos(t*47)*n*.6),Le.position.copy(es),M.flashlightOn?Ha.position.copy(Zt.position).addScaledVector(Wa,.65):Ha.position.copy(Zt.position),_l.copy(es).addScaledVector(Wa,6),ds.position.copy(_l),cs.visible=M.flashlightOn&&e>.3&&M.phase!=="jumpscare",cs.visible&&(cs.position.copy(es),cs.lookAt(_l),Jd.uniforms.uOpacity.value=Math.min(.06,e/15.5*.052))}function mf(s){if(requestAnimationFrame(mf),!tf||Ut.fps60&&s-$s<15.8)return;const t=Math.min(.05,(s-$s)*.001);$s=s;const e=s*.001;if(R1(e,M.phase==="playing"?Ve.pos:null,M.phase==="jumpscare"&&M.scareTimer>.18),M.phase==="menu"&&!M.hasStarted){M.menuOrbit+=t*.12;const n=lt.spawnPlayer;Zt.position.set(n.x+Math.sin(M.menuOrbit)*.16,1.66+Math.sin(M.menuOrbit*1.9)*.025,n.z+.15+Math.cos(M.menuOrbit*.8)*.14),Zt.rotation.set(-.02+Math.sin(M.menuOrbit*1.1)*.025,n.yaw+.18+Math.sin(M.menuOrbit*.55)*.16,0),Ti.style.opacity="0.50",yc="0.50",Yu(t,e),Ut.dust&&Hi.update(t,e,Zt,Zt.position,M.flashlightOn,Le.intensity,Le.position,Wa,lt.lamps),ls();return}if(M.phase==="transition"){M.transitionTimer+=t,M.transitionTimer>=3.4&&(ch(M.nextStage,!0),hs("autosave",!0),Pa=0,Qa.classList.add("hidden"),M.phase="playing",Gn.classList.remove("hidden"),ca());return}if(M.phase==="jumpscare"){M.scareTimer+=t;const n=1.65,i=M.scareTimer,a=Math.min(1,i/n);let r=M.scareBasePos.y,o=0,l=0,c=0,h=0;if(i<.24){const p=i/.24;l=p*.26,r=M.scareBasePos.y-p*.2,o=p*.38,c=Math.sin(e*52)*.12*(1-p*.4)+p*.35,h=p*.28,Zt.fov=72-p*8}else if(i<.85){const p=Math.min(1,(i-.24)/.38),m=Math.pow(p,2.2),v=i>.62?Math.sin((i-.62)*20)*Math.exp(-(i-.62)*8)*.075:0;l=.26+m*.46,r=M.scareBasePos.y-.2-m*(M.scareBasePos.y-.26)+v,o=.38+m*.96,c=.35-m*.12,h=.28-m*.4,Zt.fov=64+m*16}else{const p=(i-.85)/(n-.85);l=.72+p*.04,r=.26,o=1.34+Math.sin(e*2.5)*.025,c=.23,h=-.12,Zt.fov=80+p*6}zn.crossVectors(M.scareFwd,ef).normalize(),Zt.position.set(M.scareBasePos.x-M.scareFwd.x*l,r,M.scareBasePos.z-M.scareFwd.z*l);const u=M.scareBasePos.x+M.scareFwd.x*2.2+zn.x*Math.sin(c)*1.1,d=M.scareBasePos.z+M.scareFwd.z*2.2+zn.z*Math.sin(c)*1.1;Zt.lookAt(u,Math.max(.28,r+h),d),Zt.rotation.z+=o,Zt.updateProjectionMatrix(),cs.visible=!1;const f=a<.42?1:Math.max(0,1-(a-.42)/.42),g=Math.sin(e*48)*Math.sin(e*19)>-.15?1:.06;Le.position.set(Zt.position.x+zn.x*.42,.14,Zt.position.z+zn.z*.42),ds.position.set(u,.25,d),Le.intensity=3.8*f*g,Ha.intensity=.16*f;const y=i>.78?Math.min(1,(i-.78)/.8):0;Ti.style.background=`radial-gradient(circle at center, rgba(0, 0, 0, ${(y*.99).toFixed(2)}) ${Math.max(0,28-y*28)}%, rgba(28, 3, 3, 0.97) ${Math.max(12,78-y*66)}%)`,Ti.style.opacity="1",i>=n&&(Zt.fov=72,Zt.updateProjectionMatrix(),uf("caught")),ls();return}if(M.phase==="playing"){M.elapsed+=t,Pa+=t,Pa>=25&&(Pa=0,hs("autosave",!0));const n=1-Math.exp(-19*t);M.yaw+=(M.targetYaw-M.yaw)*n,M.pitch+=(M.targetPitch-M.pitch)*n;const i=(Je.has("KeyW")||Je.has("ArrowUp")?1:0)-(Je.has("KeyS")||Je.has("ArrowDown")?1:0),a=(Je.has("KeyD")||Je.has("ArrowRight")?1:0)-(Je.has("KeyA")||Je.has("ArrowLeft")?1:0),r=Math.max(-1,Math.min(1,i-de.joyY)),o=Math.max(-1,Math.min(1,a+de.joyX)),l=Math.min(1,Math.hypot(r,o)),c=l>.04;M.crouching=Je.has("KeyC")||Je.has("ControlLeft")||Je.has("ControlRight")||de.crouch,M.crouching!==M.wasCrouching&&(M.wasCrouching=M.crouching,e-M.lastCrouchSound>.28&&(M.lastCrouchSound=e,pe.playCrouch(M.crouching)));const h=M.crouching?-.018:0;M.crouchDipPitch+=(h-M.crouchDipPitch)*(1-Math.exp(-8*t));const u=(Je.has("ShiftLeft")||Je.has("ShiftRight")||de.sprint)&&!M.crouching&&c;M.sprinting=u&&M.stamina>.05,M.sprinting?M.stamina=Math.max(0,M.stamina-t*.3):M.stamina=Math.min(1,M.stamina+t*(c?.11:.24));const d=(M.crouching?1.8:M.sprinting?4.55:2.98)*l;if(bn.set(-Math.sin(M.yaw),0,-Math.cos(M.yaw)),zn.set(Math.cos(M.yaw),0,-Math.sin(M.yaw)),c){const Jt=Math.hypot(r,o),ee=(bn.x*r+zn.x*o)/Jt,De=(bn.z*r+zn.z*o)/Jt;M.pos.x+=ee*d*t,M.pos.z+=De*d*t,Xu(M.pos,.26)}const p=((M.crouching?1.04:1.66)-M.eyeHeight)*49-M.crouchVel*14;M.crouchVel+=p*t,M.eyeHeight+=M.crouchVel*t,Gi.updatePlayer(M.pos,M.crouching),Gi.step(t),Gi.resolvePlayerAgainstBodies(M.pos,.26),Xu(M.pos,.26);const m=c?l:0;if(M.bobBlend+=(m-M.bobBlend)*Math.min(1,t*7),c){const Jt=(M.crouching?4.4:M.sprinting?8.6:6.1)*(.62+.38*l);M.bobTime+=t*Jt;const ee=Math.sin(M.bobTime)>=0?1:-1;if(ee!==M.lastBobSign){M.lastBobSign=ee,M.stepSide*=-1;const De=_1(M.pos.x,M.pos.z);pe.playFootstep(De,M.sprinting,M.crouching),(M.sprinting||De)&&(Ve.hearNoise(M.pos,M.sprinting?1.25:.68),lo(M.pos,M.sprinting?6.5:4.6,M.sprinting?1.95:1.45));const Ue=.86+Math.random()*.28,Ce=(M.crouching?.42:M.sprinting?1.48:.92)*l*Ue;M.stepDipVel-=.48*Ce,M.stepPitchVel-=.16*Ce,M.stepRollVel+=M.stepSide*.145*Ce,M.stepLatVel+=M.stepSide*.19*Ce}}M.stepDipVel+=(-M.stepDip*92-M.stepDipVel*13.5)*t,M.stepDip+=M.stepDipVel*t,M.stepPitchVel+=(-M.stepPitch*78-M.stepPitchVel*12)*t,M.stepPitch+=M.stepPitchVel*t,M.stepRollVel+=(-M.stepRoll*64-M.stepRollVel*10.5)*t,M.stepRoll+=M.stepRollVel*t,M.stepLatVel+=(-M.stepLat*58-M.stepLatVel*10)*t,M.stepLat+=M.stepLatVel*t;const v=-o*(M.sprinting?.036:.024);M.strafeRoll+=(v-M.strafeRoll)*Math.min(1,t*7.5);const T=-r*(M.sprinting?.022:.01);M.movePitch+=(T-M.movePitch)*Math.min(1,t*6.5);const _=(M.crouching?.008:M.sprinting?.018:.012)*M.bobBlend,C=(Math.sin(M.bobTime*2)*.72+Math.sin(M.bobTime*4)*.18)*_+M.stepDip,S=Math.cos(M.bobTime)*.85*_*.9+M.stepLat;if(lt.elevatorTarget.open&&lt.elevatorTarget.openProgress<1&&(lt.elevatorTarget.openProgress=Math.min(1,lt.elevatorTarget.openProgress+t*.48),lt.elevatorTarget.mesh.position.y=lt.elevatorTarget.baseY+lt.elevatorTarget.openProgress*2.55),lt.valves)for(const Jt of lt.valves)Jt.turned&&Jt.turnProgress<1&&(Jt.turnProgress=Math.min(1,Jt.turnProgress+t*.72),Jt.wheel.rotation.z=Jt.turnProgress*Math.PI*2.5);if(lt.sensors)for(const Jt of lt.sensors)Jt.cooldown>0&&(Jt.cooldown=Math.max(0,Jt.cooldown-t)),Jt.alertTimer>0&&(Jt.alertTimer=Math.max(0,Jt.alertTimer-t),Jt.alertTimer===0&&Jt.ledMat.color.setHex(5208136));const w=Ve.update(t,M.pos,{flashlightOn:M.flashlightOn,crouching:M.crouching,fusesInstalled:M.stage===1?M.fusesInstalled:lt.valves.filter(Jt=>Jt.turned).length+1},pe);if(oo=w.dist,Gi.applyAnomalyPush(Ve.pos,w.mode==="chase"?1.4:.75),M.spawnGrace>0&&(M.spawnGrace=Math.max(0,M.spawnGrace-t)),M.spawnGrace<=0&&w.dist<2.2){if(M.threatCharge=Math.min(1,M.threatCharge+t*(w.dist<1.15?1.85:.95)),M.threatCharge>=1){E1(),ls();return}}else M.threatCharge>0&&(M.threatCharge=Math.max(0,M.threatCharge-t*.75));const x=Math.max(0,Math.min(1,1-(w.dist-1.8)/11)),E=Math.max(0,Math.min(1,1-(w.dist-1.5)/7.5));if(w.stepped&&w.dist<8.5){const Jt=Math.pow(1-w.dist/8.5,1.9);M.stompShake=Math.min(.7,M.stompShake+Jt*(w.lunging?.62:.36)),M.stompSign*=-1}M.stompShake*=Math.exp(-6.5*t),w.mode==="chase"&&M.prevEntityMode!=="chase"&&w.dist<10&&(M.stompShake=Math.min(.65,M.stompShake+.45),M.heartPulse=.85),M.prevEntityMode=w.mode;const P=E>0?Math.pow(E,1.5)*(w.lunging?1.45:1):0,I=P*(Math.sin(e*3.8)*.014+Math.sin(e*9.3)*.005),L=P*(Math.sin(e*5.9+1.1)*.011+Math.cos(e*10.7)*.004),B=P*Math.sin(e*2.6)*.028,G=-M.stompShake*.042,U=M.stompShake*M.stompSign*.022,F=-M.stompShake*.016;M.heartPulse*=Math.exp(-5.5*t);const z=w.mode==="chase"?-3*E:0,q=M.heartPulse*1.4*E,Q=(M.sprinting?76:M.crouching?70:72)+z+q;Math.abs(Zt.fov-Q)>.04&&(Zt.fov+=(Q-Zt.fov)*Math.min(1,t*6.5),Zt.updateProjectionMatrix());const et=M.targetYaw-M.yaw,it=M.targetPitch-M.pitch,vt=Math.max(-3,Math.min(3,et/Math.max(t,.016)*.16)),Lt=(-Math.max(-.082,Math.min(.082,vt*.032))-M.camRollSway)*48-M.camRollVel*10.5;M.camRollVel+=Lt*t,M.camRollSway+=M.camRollVel*t;const zt=Math.max(-.028,Math.min(.028,it*.25));M.camPitchLag+=(zt-M.camPitchLag)*Math.min(1,t*9.5);const $=M.sprinting?1.55:1+(1-M.stamina)*.9,ft=Math.min(1,(Math.abs(et)+Math.abs(it))*2.4),ut=(Math.sin(e*.87)*.006+Math.sin(e*1.93)*.0028)*$,Gt=(Math.sin(e*1.31+.7)*.007+Math.sin(e*2.47)*.0022)*$-ft*.014,Ot=(Math.sin(e*.69)*.0045+Math.sin(e*1.73+1.2)*.0025)*$+M.camRollSway,Wt=M.stepRoll*.34;Zt.position.set(M.pos.x+zn.x*(S+I+ut),M.eyeHeight+C+L+G+Gt,M.pos.z+zn.z*(S+I+ut)),Zt.rotation.set(M.pitch+M.crouchDipPitch+M.movePitch+M.stepPitch+M.camPitchLag+L*1.2+F,M.yaw+Wt+I*.9,M.stepRoll+M.strafeRoll+Ot+B+U);const Me=.54+x*.36+(1-M.stamina)*.12+M.heartPulse*.12+M.threatCharge*.25;if(M.threatCharge>.02||x>.45){const Jt=Math.min(.88,M.threatCharge*.78+Math.max(0,x-.45)*.35);Wu(`radial-gradient(circle at center, transparent 36%, rgba(110, 18, 16, ${Jt.toFixed(2)}) 100%)`)}else Wu("");v1(Math.min(.96,Me));const jt=A1();M.activeTarget=jt,jt?(Iu.classList.add("active"),dl.textContent=C1(jt),dl.classList.remove("hidden")):(Iu.classList.remove("active"),dl.classList.add("hidden")),We&&tr(),Yu(t,e),x1(t),Ut.dust&&Hi.update(t,e,Zt,M.pos,M.flashlightOn,Le.intensity,Le.position,Wa,lt.lamps),pe.updateListener(Zt);const me=pe.update(t,{paused:!1,ended:!1,playerPos:M.pos,entityPos:Ve.pos,entityDist:w.dist,entityMode:w.mode,entityMoving:Ve.moving,entityStepped:w.stepped,stamina:M.stamina});me>0&&(M.heartPulse=Math.max(M.heartPulse,me*.85))}ls()}const ns=()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,0))),xi=(s,t)=>{Ru&&(Ru.style.width=`${s}%`),Pu&&(Pu.textContent=t)};async function P1(){xi(6,"Звуковые буферы");const s=pe.prewarm();xi(12,"Освещение и среда"),await ns();const t=new cc(nn);Ne.environment=t.fromScene(new r_,.06).texture,Ne.environmentIntensity=.06,t.dispose(),Le.map=w_(),xi(28,"Текстуры стен"),await ns(),th(),xi(48,"Текстуры пола и потолка"),await ns(),Pd(),Id(),xi(66,"Текстуры материалов"),await ns(),Aa([70,68,63]),Xs(0),Xs(1),Xs(2),Dd(),eo("olive"),eo("red"),Ld(),Ud(),Fd(),Bd(),zd(),xi(80,"Геометрия уровня"),await ns(),lt=Od(Ne,1),xi(90,"Физика и частицы"),await ns(),Ve=new O_(Ne,lt.spawnEntity,lt.patrolTiles),Hi=new V_(Ne,We?90:220),Hi.points&&(Hi.points.visible=Ut.dust),Gi.loadLevelPhysics(lt.wallBoxes,lt.physicsSpecs),M.pos.set(lt.spawnPlayer.x,1.66,lt.spawnPlayer.z),M.yaw=lt.spawnPlayer.yaw,M.targetYaw=lt.spawnPlayer.yaw,xi(96,"Компиляция шейдеров"),await ns(),nn.compile(Ne,Zt),await s,$s=performance.now(),xi(100,"Готово"),tf=!0,ul&&(ul.classList.add("is-fading-out"),setTimeout(()=>ul.classList.add("hidden"),280));const e=new URLSearchParams(window.location.search).get("shot");e?(ms.classList.add("hidden"),Ca&&Ca.classList.add("hidden"),Gn.classList.toggle("hidden",e==="scare"),Ti.style.opacity=e==="scare"?"0.52":"0.14",Kd.intensity=1.4,Ne.environmentIntensity=.8,nn.toneMappingExposure=1.45,Ne.fog.density=.055,M.hasStarted=!0,M.phase="paused",window.__block4Playing=!1,e==="corridor"?(Zt.position.set(1.2*3.6,1.62,1*3.6),Zt.lookAt(3.6*3.6,1.4,1*3.6),Le.position.copy(Zt.position),ds.position.set(3.6*3.6,1.3,1*3.6),Le.intensity=18,ls()):e==="props"?(Zt.position.set(1*3.6+.9,1.48,2*3.6-.5),Zt.lookAt(1*3.6-.9,.58,2*3.6+1),Le.position.copy(Zt.position),ds.position.set(1*3.6-.9,.58,2*3.6+1),Le.intensity=18,ls()):e==="scare"&&(Zt.position.set(6*3.6,.28,5*3.6+2.1),Zt.lookAt(6*3.6+.6,.4,5*3.6),Zt.rotation.z+=1.28,Le.position.set(Zt.position.x+.45,.14,Zt.position.z),ds.position.set(6*3.6+.6,.35,5*3.6),Le.intensity=5.5,Ti.style.background="radial-gradient(circle at center, rgba(0,0,0,0.35) 18%, rgba(28,3,3,0.92) 85%)",Ti.style.opacity="0.9",ls())):!Ut.calibrated&&Ca?Ca.classList.remove("hidden"):ms.classList.remove("hidden"),requestAnimationFrame(mf)}P1();
