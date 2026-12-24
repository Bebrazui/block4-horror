(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nc="184",Pf=0,Dh=1,If=2,Ba=1,Lf=2,La=3,Ni=0,Pn=1,fi=2,gi=0,Ms=1,Ii=2,Uh=3,Fh=4,Df=5,fs=100,Uf=101,Ff=102,Nf=103,Bf=104,zf=200,Of=201,Vf=202,Gf=203,Dl=204,Ul=205,kf=206,Hf=207,Wf=208,Xf=209,qf=210,Yf=211,$f=212,Zf=213,Kf=214,Fl=0,Nl=1,Bl=2,ia=3,zl=4,Ol=5,Vl=6,Gl=7,Bc=0,Jf=1,jf=2,xi=0,zc=1,Oc=2,Vc=3,Mo=4,Gc=5,kc=6,Hc=7,ad=300,Ss=301,sa=302,Bo=303,zo=304,yo=306,ja=1e3,ii=1001,kl=1002,vn=1003,Qf=1004,dr=1005,Sn=1006,Oo=1007,ms=1008,Gn=1009,rd=1010,od=1011,Qa=1012,Wc=1013,vi=1014,si=1015,kn=1016,Xc=1017,qc=1018,tr=1020,ld=35902,cd=35899,hd=1021,ud=1022,ai=1023,Bi=1026,gs=1027,Yc=1028,$c=1029,bs=1030,Zc=1031,Kc=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Hl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,$l=37492,Zl=37496,Kl=37488,Jl=37489,Qr=37490,jl=37491,Ql=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,ac=37814,rc=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,xc=36284,to=36285,vc=36286,tp=3200,eo=0,ep=1,Ri="",ln="srgb",no="srgb-linear",io="linear",Be="srgb",Is=7680,Nh=519,np=512,ip=513,sp=514,Jc=515,ap=516,rp=517,jc=518,op=519,_c=35044,Bh="300 es",mi=2e3,er=2001;function lp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function so(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cp(){const s=so("canvas");return s.style.display="block",s}const zh={};function ao(...s){const t="THREE."+s.shift();console.log(t,...s)}function dd(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function re(...s){s=dd(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ce(...s){s=dd(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Mc(...s){const t=s.join(" ");t in zh||(zh[t]=!0,re(...s))}function hp(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const up={[Fl]:Nl,[Bl]:Vl,[zl]:Gl,[ia]:Ol,[Nl]:Fl,[Vl]:Bl,[Gl]:zl,[Ol]:ia};class ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vo=Math.PI/180,ro=180/Math.PI;function ji(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function Te(s,t,e){return Math.max(t,Math.min(e,s))}function dp(s,t){return(s%t+t)%t}function Go(s,t,e){return(1-e)*s+e*t}function pi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ve(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ah=class Ah{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ah.prototype.isVector2=!0;let At=Ah;class Li{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=a[r+0],f=a[r+1],g=a[r+2],M=a[r+3];if(u!==M||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*M;p<0&&(d=-d,f=-f,g=-g,M=-M,p=-p);let m=1-o;if(p<.9995){const v=Math.acos(p),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+M*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+M*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[r],d=a[r+1],f=a[r+2],g=a[r+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(a/2),d=l(n/2),f=l(i/2),g=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(a+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(a-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-i)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ch=class Ch{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-a*i),u=2*(a*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=i+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ch.prototype.isVector3=!0;let D=Ch;const ko=new D,Oh=new Li,Rh=class Rh{constructor(t,e,n,i,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],M=i[0],p=i[3],m=i[6],v=i[1],b=i[4],_=i[7],C=i[2],S=i[5],w=i[8];return a[0]=r*M+o*v+l*C,a[3]=r*p+o*b+l*S,a[6]=r*m+o*_+l*w,a[1]=c*M+h*v+u*C,a[4]=c*p+h*b+u*S,a[7]=c*m+h*_+u*w,a[2]=d*M+f*v+g*C,a[5]=d*p+f*b+g*S,a[8]=d*m+f*_+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return t[0]=u*M,t[1]=(i*c-h*n)*M,t[2]=(o*n-i*r)*M,t[3]=d*M,t[4]=(h*e-i*l)*M,t[5]=(i*a-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(r*e-n*a)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ho.makeScale(t,e)),this}rotate(t){return this.premultiply(Ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Rh.prototype.isMatrix3=!0;let xe=Rh;const Ho=new xe,Vh=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fp(){const s={enabled:!0,workingColorSpace:no,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Be&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Be&&(i.r=js(i.r),i.g=js(i.g),i.b=js(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?io:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return Mc("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return Mc("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[no]:{primaries:t,whitePoint:n,transfer:io,toXYZ:Vh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:Vh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),s}const we=fp();function Di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ls;class pp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ls===void 0&&(Ls=so("canvas")),Ls.width=t.width,Ls.height=t.height;const i=Ls.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=so("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Di(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mp=0;class Qc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(Wo(i[r].image)):a.push(Wo(i[r]))}else a=Wo(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function Wo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}let gp=0;const Xo=new D;class bn extends ws{constructor(t=bn.DEFAULT_IMAGE,e=bn.DEFAULT_MAPPING,n=ii,i=ii,a=Sn,r=ms,o=ai,l=Gn,c=bn.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=ji(),this.name="",this.source=new Qc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xo).x}get height(){return this.source.getSize(Xo).y}get depth(){return this.source.getSize(Xo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ja:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ja:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=ad;bn.DEFAULT_ANISOTROPY=1;const Ph=class Ph{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,_=(f+1)/2,C=(m+1)/2,S=(h+d)/4,w=(u+M)/4,x=(g+p)/4;return b>_&&b>C?b<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(b),i=S/n,a=w/n):_>C?_<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(_),n=S/i,a=x/i):C<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(C),n=w/a,i=x/a),this.set(n,i,a,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-M)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ph.prototype.isVector4=!0;let Ke=Ph;class xp extends ws{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];const i={width:t,height:e,depth:n.depth},a=new bn(i),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Qc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends xp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fd extends bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vp extends bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _o=class _o{constructor(t,e,n,i,a,r,o,l,c,h,u,d,f,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,h,u,d,f,g,M,p)}set(t,e,n,i,a,r,o,l,c,h,u,d,f,g,M,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _o().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Ds.setFromMatrixColumn(t,0).length(),a=1/Ds.setFromMatrixColumn(t,1).length(),r=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=r*h,f=r*u,g=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,M=c*u;e[0]=d+M*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=f*o-g,e[6]=M+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,M=c*u;e[0]=d-M*o,e[4]=-r*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*h,e[9]=M-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=o*h,M=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+M,e[1]=l*u,e[5]=M*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=o*l,M=o*c;e[0]=l*h,e[4]=M-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-M*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+M,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_p,t,Mp)}lookAt(t,e,n){const i=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Hi.crossVectors(n,On),Hi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Hi.crossVectors(n,On)),Hi.normalize(),fr.crossVectors(On,Hi),i[0]=Hi.x,i[4]=fr.x,i[8]=On.x,i[1]=Hi.y,i[5]=fr.y,i[9]=On.y,i[2]=Hi.z,i[6]=fr.z,i[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],M=n[6],p=n[10],m=n[14],v=n[3],b=n[7],_=n[11],C=n[15],S=i[0],w=i[4],x=i[8],E=i[12],R=i[1],I=i[5],L=i[9],N=i[13],k=i[2],F=i[6],U=i[10],z=i[14],Y=i[3],Q=i[7],tt=i[11],nt=i[15];return a[0]=r*S+o*R+l*k+c*Y,a[4]=r*w+o*I+l*F+c*Q,a[8]=r*x+o*L+l*U+c*tt,a[12]=r*E+o*N+l*z+c*nt,a[1]=h*S+u*R+d*k+f*Y,a[5]=h*w+u*I+d*F+f*Q,a[9]=h*x+u*L+d*U+f*tt,a[13]=h*E+u*N+d*z+f*nt,a[2]=g*S+M*R+p*k+m*Y,a[6]=g*w+M*I+p*F+m*Q,a[10]=g*x+M*L+p*U+m*tt,a[14]=g*E+M*N+p*z+m*nt,a[3]=v*S+b*R+_*k+C*Y,a[7]=v*w+b*I+_*F+C*Q,a[11]=v*x+b*L+_*U+C*tt,a[15]=v*E+b*N+_*z+C*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],M=t[7],p=t[11],m=t[15],v=l*f-c*d,b=o*f-c*u,_=o*d-l*u,C=r*f-c*h,S=r*d-l*h,w=r*u-o*h;return e*(M*v-p*b+m*_)-n*(g*v-p*C+m*S)+i*(g*b-M*C+m*w)-a*(g*_-M*S+p*w)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],M=t[13],p=t[14],m=t[15],v=e*o-n*r,b=e*l-i*r,_=e*c-a*r,C=n*l-i*o,S=n*c-a*o,w=i*c-a*l,x=h*M-u*g,E=h*p-d*g,R=h*m-f*g,I=u*p-d*M,L=u*m-f*M,N=d*m-f*p,k=v*N-b*L+_*I+C*R-S*E+w*x;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/k;return t[0]=(o*N-l*L+c*I)*F,t[1]=(i*L-n*N-a*I)*F,t[2]=(M*w-p*S+m*C)*F,t[3]=(d*S-u*w-f*C)*F,t[4]=(l*R-r*N-c*E)*F,t[5]=(e*N-i*R+a*E)*F,t[6]=(p*_-g*w-m*b)*F,t[7]=(h*w-d*_+f*b)*F,t[8]=(r*L-o*R+c*x)*F,t[9]=(n*R-e*L-a*x)*F,t[10]=(g*S-M*_+m*v)*F,t[11]=(u*_-h*S-f*v)*F,t[12]=(o*E-r*I-l*x)*F,t[13]=(e*I-n*E+i*x)*F,t[14]=(M*b-g*C-p*v)*F,t[15]=(h*C-u*b+d*v)*F,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,g=a*u,M=r*h,p=r*u,m=o*u,v=l*c,b=l*h,_=l*u,C=n.x,S=n.y,w=n.z;return i[0]=(1-(M+m))*C,i[1]=(f+_)*C,i[2]=(g-b)*C,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(d+m))*S,i[6]=(p+v)*S,i[7]=0,i[8]=(g+b)*w,i[9]=(p-v)*w,i[10]=(1-(d+M))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const a=this.determinant();if(a===0)return n.set(1,1,1),e.identity(),this;let r=Ds.set(i[0],i[1],i[2]).length();const o=Ds.set(i[4],i[5],i[6]).length(),l=Ds.set(i[8],i[9],i[10]).length();a<0&&(r=-r),Qn.copy(this);const c=1/r,h=1/o,u=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,i,a,r,o=mi,l=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,M;if(l)g=a/(r-a),M=r*a/(r-a);else if(o===mi)g=-(r+a)/(r-a),M=-2*r*a/(r-a);else if(o===er)g=-r/(r-a),M=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=mi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,M;if(l)g=1/(r-a),M=r/(r-a);else if(o===mi)g=-2/(r-a),M=-(r+a)/(r-a);else if(o===er)g=-1/(r-a),M=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};_o.prototype.isMatrix4=!0;let Re=_o;const Ds=new D,Qn=new Re,_p=new D(0,0,0),Mp=new D(1,1,1),Hi=new D,fr=new D,On=new D,kh=new Re,Hh=new Li;class Cn{constructor(t=0,e=0,n=0,i=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Te(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class pd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yp=0;const Wh=new D,Us=new Li,yi=new Re,pr=new D,_a=new D,Sp=new D,bp=new Li,Xh=new D(1,0,0),qh=new D(0,1,0),Yh=new D(0,0,1),$h={type:"added"},Tp={type:"removed"},Fs={type:"childadded",child:null},qo={type:"childremoved",child:null};class Qe extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qe.DEFAULT_UP.clone();const t=new D,e=new Cn,n=new Li,i=new D(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Re},normalMatrix:{value:new xe}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=Qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pr.copy(t):pr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(_a,pr,this.up):yi.lookAt(pr,_a,this.up),this.quaternion.setFromRotationMatrix(yi),i&&(yi.extractRotation(i.matrixWorld),Us.setFromRotationMatrix(yi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):Ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tp),qo.child=t,this.dispatchEvent(qo),qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,t,Sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*i,a[13]+=n-a[1]*e-a[5]*n-a[9]*i,a[14]+=i-a[2]*e-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Qe.DEFAULT_UP=new D(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class mn extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wp={type:"move"};class Yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const M of t.hand.values()){const p=e.getJointPose(M,n),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},mr={h:0,s:0,l:0};function $o(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ie{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=we.workingColorSpace){if(t=dp(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=$o(r,a,t+1/3),this.g=$o(r,a,t),this.b=$o(r,a,t-1/3)}return we.colorSpaceToWorking(this,i),this}setStyle(t,e=ln){function n(a){a!==void 0&&parseFloat(a)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){const n=md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return we.workingToColorSpace(yn.copy(this),t),Math.round(Te(yn.r*255,0,255))*65536+Math.round(Te(yn.g*255,0,255))*256+Math.round(Te(yn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(yn.copy(this),e);const n=yn.r,i=yn.g,a=yn.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=ln){we.workingToColorSpace(yn.copy(this),t);const e=yn.r,n=yn.g,i=yn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(mr);const n=Go(Wi.h,mr.h,e),i=Go(Wi.s,mr.s,e),a=Go(Wi.l,mr.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new ie;ie.NAMES=md;class th{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new th(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gd extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ti=new D,Si=new D,Zo=new D,bi=new D,Ns=new D,Bs=new D,Zh=new D,Ko=new D,Jo=new D,jo=new D,Qo=new Ke,tl=new Ke,el=new Ke;class qn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ti.subVectors(t,e),i.cross(ti);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){ti.subVectors(i,e),Si.subVectors(n,e),Zo.subVectors(t,e);const r=ti.dot(ti),o=ti.dot(Si),l=ti.dot(Zo),c=Si.dot(Si),h=Si.dot(Zo),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(r*h-o*l)*d;return a.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,bi.x),l.addScaledVector(r,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return Qo.setScalar(0),tl.setScalar(0),el.setScalar(0),Qo.fromBufferAttribute(t,e),tl.fromBufferAttribute(t,n),el.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Qo,a.x),r.addScaledVector(tl,a.y),r.addScaledVector(el,a.z),r}static isFrontFacing(t,e,n,i){return ti.subVectors(n,e),Si.subVectors(t,e),ti.cross(Si).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ti.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return qn.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;Ns.subVectors(i,n),Bs.subVectors(a,n),Ko.subVectors(t,n);const l=Ns.dot(Ko),c=Bs.dot(Ko);if(l<=0&&c<=0)return e.copy(n);Jo.subVectors(t,i);const h=Ns.dot(Jo),u=Bs.dot(Jo);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Ns,r);jo.subVectors(t,a);const f=Ns.dot(jo),g=Bs.dot(jo);if(g>=0&&f<=g)return e.copy(a);const M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Bs,o);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Zh.subVectors(a,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Zh,o);const m=1/(p+M+d);return r=M*m,o=d*m,e.copy(n).addScaledVector(Ns,r).addScaledVector(Bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Es{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ei):ei.fromBufferAttribute(a,r),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(t.matrixWorld),this.union(gr)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),xr.subVectors(this.max,Ma),zs.subVectors(t.a,Ma),Os.subVectors(t.b,Ma),Vs.subVectors(t.c,Ma),Xi.subVectors(Os,zs),qi.subVectors(Vs,Os),as.subVectors(zs,Vs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-as.z,as.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,as.z,0,-as.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-as.y,as.x,0];return!nl(e,zs,Os,Vs,xr)||(e=[1,0,0,0,1,0,0,0,1],!nl(e,zs,Os,Vs,xr))?!1:(vr.crossVectors(Xi,qi),e=[vr.x,vr.y,vr.z],nl(e,zs,Os,Vs,xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ti=[new D,new D,new D,new D,new D,new D,new D,new D],ei=new D,gr=new Es,zs=new D,Os=new D,Vs=new D,Xi=new D,qi=new D,as=new D,Ma=new D,xr=new D,vr=new D,rs=new D;function nl(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){rs.fromArray(s,a);const o=i.x*Math.abs(rs.x)+i.y*Math.abs(rs.y)+i.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const en=new D,_r=new At;let Ep=0;class gn extends ws{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_r.fromBufferAttribute(this,e),_r.applyMatrix3(t),this.setXY(e,_r.x,_r.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),i=Ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),i=Ve(i,this.array),a=Ve(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_c&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class xd extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vd extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class We extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Ap=new Es,ya=new D,il=new D;class ha{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ap.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ya.subVectors(t,this.center);const e=ya.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ya,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ya.copy(t.center).add(il)),this.expandByPoint(ya.copy(t.center).sub(il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Cp=0;const Wn=new Re,sl=new Qe,Gs=new D,Vn=new Es,Sa=new Es,pn=new D;class an extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lp(t)?vd:xd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new xe().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return sl.lookAt(t),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new We(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];Vn.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ha);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(Vn.min,Sa.min),Vn.expandByPoint(pn),pn.addVectors(Vn.max,Sa.max),Vn.expandByPoint(pn)):(Vn.expandByPoint(Sa.min),Vn.expandByPoint(Sa.max))}Vn.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)pn.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(pn));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pn.fromBufferAttribute(o,c),l&&(Gs.fromBufferAttribute(t,c),pn.add(Gs)),i=Math.max(i,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new D,l[x]=new D;const c=new D,h=new D,u=new D,d=new At,f=new At,g=new At,M=new D,p=new D;function m(x,E,R){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),d.fromBufferAttribute(a,x),f.fromBufferAttribute(a,E),g.fromBufferAttribute(a,R),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[x].add(M),o[E].add(M),o[R].add(M),l[x].add(p),l[E].add(p),l[R].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let x=0,E=v.length;x<E;++x){const R=v[x],I=R.start,L=R.count;for(let N=I,k=I+L;N<k;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const b=new D,_=new D,C=new D,S=new D;function w(x){C.fromBufferAttribute(i,x),S.copy(C);const E=o[x];b.copy(E),b.sub(C.multiplyScalar(C.dot(E))).normalize(),_.crossVectors(S,E);const I=_.dot(l[x])<0?-1:1;r.setXYZW(x,b.x,b.y,b.z,I)}for(let x=0,E=v.length;x<E;++x){const R=v[x],I=R.start,L=R.count;for(let N=I,k=I+L;N<k;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new D,a=new D,r=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),M=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,M),r.fromBufferAttribute(e,p),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new gn(d,h,u)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new an,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_c,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const En=new D;class oo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),i=Ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),i=Ve(i,this.array),a=Ve(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new gn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Pp=0;class ts extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=Ms,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Ul,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ul&&(n.blendDst=this.blendDst),this.blendEquation!==fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ia&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class za extends ts{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ks;const ba=new D,Hs=new D,Ws=new D,Xs=new At,Ta=new At,_d=new Re,Mr=new D,wa=new D,yr=new D,Kh=new At,al=new At,Jh=new At;class $r extends Qe{constructor(t=new za){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new an;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rp(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new oo(n,3,0,!1)),ks.setAttribute("uv",new oo(n,2,3,!1))}this.geometry=ks,this.material=t,this.center=new At(.5,.5),this.count=1}raycast(t,e){t.camera===null&&Ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),_d.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Ws.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const r=this.center;Sr(Mr.set(-.5,-.5,0),Ws,r,Hs,i,a),Sr(wa.set(.5,-.5,0),Ws,r,Hs,i,a),Sr(yr.set(.5,.5,0),Ws,r,Hs,i,a),Kh.set(0,0),al.set(1,0),Jh.set(1,1);let o=t.ray.intersectTriangle(Mr,wa,yr,!1,ba);if(o===null&&(Sr(wa.set(-.5,.5,0),Ws,r,Hs,i,a),al.set(0,1),o=t.ray.intersectTriangle(Mr,yr,wa,!1,ba),o===null))return;const l=t.ray.origin.distanceTo(ba);l<t.near||l>t.far||e.push({distance:l,point:ba.clone(),uv:qn.getInterpolation(ba,Mr,wa,yr,Kh,al,Jh,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Sr(s,t,e,n,i,a){Xs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ta.x=a*Xs.x-i*Xs.y,Ta.y=i*Xs.x+a*Xs.y):Ta.copy(Xs),s.copy(t),s.x+=Ta.x,s.y+=Ta.y,s.applyMatrix4(_d)}const wi=new D,rl=new D,br=new D,Yi=new D,ol=new D,Tr=new D,ll=new D;class Md{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){rl.copy(t).add(e).multiplyScalar(.5),br.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(rl);const a=t.distanceTo(e)*.5,r=-this.direction.dot(br),o=Yi.dot(this.direction),l=-Yi.dot(br),c=Yi.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-o,d=r*o-l,g=a*h,u>=0)if(d>=-g)if(d<=g){const M=1/h;u*=M,d*=M,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(rl).addScaledVector(br,d),f}intersectSphere(t,e){wi.subVectors(t.center,this.origin);const n=wi.dot(this.direction),i=wi.dot(wi)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,i,a){ol.subVectors(e,t),Tr.subVectors(n,t),ll.crossVectors(ol,Tr);let r=this.direction.dot(ll),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Yi.subVectors(this.origin,t);const l=o*this.direction.dot(Tr.crossVectors(Yi,Tr));if(l<0)return null;const c=o*this.direction.dot(ol.cross(Yi));if(c<0||l+c>r)return null;const h=-o*Yi.dot(ll);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ni extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const jh=new Re,os=new Md,wr=new ha,Qh=new D,Er=new D,Ar=new D,Cr=new D,cl=new D,Rr=new D,tu=new D,Pr=new D;class it extends Qe{constructor(t=new an,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){Rr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(cl.fromBufferAttribute(u,t),r?Rr.addScaledVector(cl,h):Rr.addScaledVector(cl.sub(e),h))}e.add(Rr)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(a),os.copy(t.ray).recast(t.near),!(wr.containsPoint(os.origin)===!1&&(os.intersectSphere(wr,Qh)===null||os.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(jh.copy(a).invert(),os.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,M=d.length;g<M;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,C=b;_<C;_+=3){const S=o.getX(_),w=o.getX(_+1),x=o.getX(_+2);i=Ir(this,m,t,n,c,h,u,S,w,x),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){const v=o.getX(p),b=o.getX(p+1),_=o.getX(p+2);i=Ir(this,r,t,n,c,h,u,v,b,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,M=d.length;g<M;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,C=b;_<C;_+=3){const S=_,w=_+1,x=_+2;i=Ir(this,m,t,n,c,h,u,S,w,x),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){const v=p,b=p+1,_=p+2;i=Ir(this,r,t,n,c,h,u,v,b,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Ip(s,t,e,n,i,a,r,o){let l;if(t.side===Pn?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===Ni,o),l===null)return null;Pr.copy(o),Pr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Pr);return c<e.near||c>e.far?null:{distance:c,point:Pr.clone(),object:s}}function Ir(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,Er),s.getVertexPosition(l,Ar),s.getVertexPosition(c,Cr);const h=Ip(s,t,e,n,Er,Ar,Cr,tu);if(h){const u=new D;qn.getBarycoord(tu,Er,Ar,Cr,u),i&&(h.uv=qn.getInterpolatedAttribute(i,o,l,c,u,new At)),a&&(h.uv1=qn.getInterpolatedAttribute(a,o,l,c,u,new At)),r&&(h.normal=qn.getInterpolatedAttribute(r,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};qn.getNormal(Er,Ar,Cr,d.normal),h.face=d,h.barycoord=u}return h}class yd extends bn{constructor(t=null,e=1,n=1,i,a,r,o,l,c=vn,h=vn,u,d){super(null,r,o,l,c,h,i,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class eu extends gn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const qs=new Re,nu=new Re,Lr=[],iu=new Es,Lp=new Re,Ea=new it,Aa=new ha;class Sd extends it{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new eu(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Lp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),iu.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(iu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ha),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Aa.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(n),t.ray.intersectsSphere(Aa)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,qs),nu.multiplyMatrices(n,qs),Ea.matrixWorld=nu,Ea.raycast(t,Lr);for(let r=0,o=Lr.length;r<o;r++){const l=Lr[r];l.instanceId=a,l.object=this,e.push(l)}Lr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new eu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new yd(new Float32Array(i*this.count),i,this.count,Yc,si));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const hl=new D,Dp=new D,Up=new xe;class ds{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=hl.subVectors(n,e).cross(Dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(hl),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Up.getNormalMatrix(t),i=this.coplanarPoint(hl).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ls=new ha,Fp=new At(.5,.5),Dr=new D;class eh{constructor(t=new ds,e=new ds,n=new ds,i=new ds,a=new ds,r=new ds){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi,n=!1){const i=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],f=a[7],g=a[8],M=a[9],p=a[10],m=a[11],v=a[12],b=a[13],_=a[14],C=a[15];if(i[0].setComponents(c-r,f-h,m-g,C-v).normalize(),i[1].setComponents(c+r,f+h,m+g,C+v).normalize(),i[2].setComponents(c+o,f+u,m+M,C+b).normalize(),i[3].setComponents(c-o,f-u,m-M,C-b).normalize(),n)i[4].setComponents(l,d,p,_).normalize(),i[5].setComponents(c-l,f-d,m-p,C-_).normalize();else if(i[4].setComponents(c-l,f-d,m-p,C-_).normalize(),e===mi)i[5].setComponents(c+l,f+d,m+p,C+_).normalize();else if(e===er)i[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);const e=Fp.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Dr.x=i.normal.x>0?t.max.x:t.min.x,Dr.y=i.normal.y>0?t.max.y:t.min.y,Dr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nh extends ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const su=new Re,yc=new Md,Ur=new ha,Fr=new D;class ih extends Qe{constructor(t=new an,e=new nh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(i),Ur.radius+=a,t.ray.intersectsSphere(Ur)===!1)return;su.copy(i).invert(),yc.copy(t.ray).applyMatrix4(su);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,M=f;g<M;g++){const p=c.getX(g);Fr.fromBufferAttribute(u,p),au(Fr,p,l,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,M=f;g<M;g++)Fr.fromBufferAttribute(u,g),au(Fr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function au(s,t,e,n,i,a,r){const o=yc.distanceSqToPoint(s);if(o<e){const l=new D;yc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class bd extends bn{constructor(t=[],e=Ss,n,i,a,r,o,l,c,h){super(t,e,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class es extends bn{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class aa extends bn{constructor(t,e,n=vi,i,a,r,o=vn,l=vn,c,h=Bi,u=1){if(h!==Bi&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Np extends aa{constructor(t,e=vi,n=Ss,i,a,r=vn,o=vn,l,c=Bi){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Td extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ee extends an{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,a,4),g("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function g(M,p,m,v,b,_,C,S,w,x,E){const R=_/w,I=C/x,L=_/2,N=C/2,k=S/2,F=w+1,U=x+1;let z=0,Y=0;const Q=new D;for(let tt=0;tt<U;tt++){const nt=tt*I-N;for(let Mt=0;Mt<F;Mt++){const ut=Mt*R-L;Q[M]=ut*v,Q[p]=nt*b,Q[m]=k,c.push(Q.x,Q.y,Q.z),Q[M]=0,Q[p]=0,Q[m]=S>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Mt/w),u.push(1-tt/x),z+=1}}for(let tt=0;tt<x;tt++)for(let nt=0;nt<w;nt++){const Mt=d+nt+F*tt,ut=d+nt+F*(tt+1),Lt=d+(nt+1)+F*(tt+1),zt=d+(nt+1)+F*tt;l.push(Mt,ut,zt),l.push(ut,Lt,zt),Y+=6}o.addGroup(f,Y,E),f+=Y,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class fe extends an{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],d=[],f=[];let g=0;const M=[],p=n/2;let m=0;v(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2));function v(){const _=new D,C=new D;let S=0;const w=(e-t)/n;for(let x=0;x<=a;x++){const E=[],R=x/a,I=R*(e-t)+t;for(let L=0;L<=i;L++){const N=L/i,k=N*l+o,F=Math.sin(k),U=Math.cos(k);C.x=I*F,C.y=-R*n+p,C.z=I*U,u.push(C.x,C.y,C.z),_.set(F,w,U).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-R),E.push(g++)}M.push(E)}for(let x=0;x<i;x++)for(let E=0;E<a;E++){const R=M[E][x],I=M[E+1][x],L=M[E+1][x+1],N=M[E][x+1];(t>0||E!==0)&&(h.push(R,I,N),S+=3),(e>0||E!==a-1)&&(h.push(I,L,N),S+=3)}c.addGroup(m,S,0),m+=S}function b(_){const C=g,S=new At,w=new D;let x=0;const E=_===!0?t:e,R=_===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;const I=g;for(let L=0;L<=i;L++){const k=L/i*l+o,F=Math.cos(k),U=Math.sin(k);w.x=E*U,w.y=p*R,w.z=E*F,u.push(w.x,w.y,w.z),d.push(0,R,0),S.x=F*.5+.5,S.y=U*.5*R+.5,f.push(S.x,S.y),g++}for(let L=0;L<i;L++){const N=C+L,k=I+L;_===!0?h.push(k,k+1,N):h.push(k+1,k,N),x+=3}c.addGroup(m,x,_===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class So extends an{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];o(i),c(n),h(),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(a.slice(),3)),this.setAttribute("uv",new We(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const b=new D,_=new D,C=new D;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],_),f(e[S+2],C),l(b,_,C,v)}function l(v,b,_,C){const S=C+1,w=[];for(let x=0;x<=S;x++){w[x]=[];const E=v.clone().lerp(_,x/S),R=b.clone().lerp(_,x/S),I=S-x;for(let L=0;L<=I;L++)L===0&&x===S?w[x][L]=E:w[x][L]=E.clone().lerp(R,L/I)}for(let x=0;x<S;x++)for(let E=0;E<2*(S-x)-1;E++){const R=Math.floor(E/2);E%2===0?(d(w[x][R+1]),d(w[x+1][R]),d(w[x][R])):(d(w[x][R+1]),d(w[x+1][R+1]),d(w[x+1][R]))}}function c(v){const b=new D;for(let _=0;_<a.length;_+=3)b.x=a[_+0],b.y=a[_+1],b.z=a[_+2],b.normalize().multiplyScalar(v),a[_+0]=b.x,a[_+1]=b.y,a[_+2]=b.z}function h(){const v=new D;for(let b=0;b<a.length;b+=3){v.x=a[b+0],v.y=a[b+1],v.z=a[b+2];const _=p(v)/2/Math.PI+.5,C=m(v)/Math.PI+.5;r.push(_,1-C)}g(),u()}function u(){for(let v=0;v<r.length;v+=6){const b=r[v+0],_=r[v+2],C=r[v+4],S=Math.max(b,_,C),w=Math.min(b,_,C);S>.9&&w<.1&&(b<.2&&(r[v+0]+=1),_<.2&&(r[v+2]+=1),C<.2&&(r[v+4]+=1))}}function d(v){a.push(v.x,v.y,v.z)}function f(v,b){const _=v*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){const v=new D,b=new D,_=new D,C=new D,S=new At,w=new At,x=new At;for(let E=0,R=0;E<a.length;E+=9,R+=6){v.set(a[E+0],a[E+1],a[E+2]),b.set(a[E+3],a[E+4],a[E+5]),_.set(a[E+6],a[E+7],a[E+8]),S.set(r[R+0],r[R+1]),w.set(r[R+2],r[R+3]),x.set(r[R+4],r[R+5]),C.copy(v).add(b).add(_).divideScalar(3);const I=p(C);M(S,R+0,v,I),M(w,R+2,b,I),M(x,R+4,_,I)}}function M(v,b,_,C){C<0&&v.x===1&&(r[b]=v.x-1),_.x===0&&_.z===0&&(r[b]=C/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new So(t.vertices,t.indices,t.radius,t.detail)}}class bo extends So{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bo(t.radius,t.detail)}}class zi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=e||(r.isVector2?new At:new D);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,i=[],a=[],r=[],o=new D,l=new Re;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new D)}a[0]=new D,r[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Te(i[f-1].dot(i[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(i[f],a[f])}if(e===!0){let f=Math.acos(Te(a[0].dot(a[t]),-1,1));f/=t,i[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let g=1;g<=t;g++)a[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],a[g])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wd extends zi{constructor(t=0,e=0,n=1,i=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new At){const n=e,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Bp extends wd{constructor(t,e,n,i,a,r){super(t,e,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function sh(){let s=0,t=0,e=0,n=0;function i(a,r,o,l){s=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let d=(r-a)/c-(o-a)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,i(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return s+t*a+e*r+n*o}}}const ru=new D,ou=new D,ul=new sh,dl=new sh,fl=new sh;class Zr extends zi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,a=i.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%a]:(ou.subVectors(i[0],i[1]).add(i[0]),c=ou);const u=i[o%a],d=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:(ru.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=ru),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),ul.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,M,p),dl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,M,p),fl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,M,p)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),dl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),fl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ul.calc(l),dl.calc(l),fl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lu(s,t,e,n,i){const a=(n-t)*.5,r=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+a+r)*l+(-3*e+3*n-2*a-r)*o+a*s+e}function zp(s,t){const e=1-s;return e*e*t}function Op(s,t){return 2*(1-s)*s*t}function Vp(s,t){return s*s*t}function Oa(s,t,e,n){return zp(s,t)+Op(s,e)+Vp(s,n)}function Gp(s,t){const e=1-s;return e*e*e*t}function kp(s,t){const e=1-s;return 3*e*e*s*t}function Hp(s,t){return 3*(1-s)*s*s*t}function Wp(s,t){return s*s*s*t}function Va(s,t,e,n,i){return Gp(s,t)+kp(s,e)+Hp(s,n)+Wp(s,i)}class Xp extends zi{constructor(t=new At,e=new At,n=new At,i=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new At){const n=e,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Va(t,i.x,a.x,r.x,o.x),Va(t,i.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qp extends zi{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Va(t,i.x,a.x,r.x,o.x),Va(t,i.y,a.y,r.y,o.y),Va(t,i.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yp extends zi{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $p extends zi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zp extends zi{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){const n=e,i=this.v0,a=this.v1,r=this.v2;return n.set(Oa(t,i.x,a.x,r.x),Oa(t,i.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ed extends zi{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,a=this.v1,r=this.v2;return n.set(Oa(t,i.x,a.x,r.x),Oa(t,i.y,a.y,r.y),Oa(t,i.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kp extends zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){const n=e,i=this.points,a=(i.length-1)*t,r=Math.floor(a),o=a-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(lu(o,l.x,c.x,h.x,u.x),lu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new At().fromArray(i))}return this}}var Jp=Object.freeze({__proto__:null,ArcCurve:Bp,CatmullRomCurve3:Zr,CubicBezierCurve:Xp,CubicBezierCurve3:qp,EllipseCurve:wd,LineCurve:Yp,LineCurve3:$p,QuadraticBezierCurve:Zp,QuadraticBezierCurve3:Ed,SplineCurve:Kp});class ah extends So{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ah(t.radius,t.detail)}}class Un extends an{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],M=[],p=[];for(let m=0;m<h;m++){const v=m*d-r;for(let b=0;b<c;b++){const _=b*u-a;g.push(_,-v,0),M.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const b=v+c*m,_=v+c*(m+1),C=v+1+c*(m+1),S=v+1+c*m;f.push(b,_,S),f.push(_,C,S)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(M,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.width,t.height,t.widthSegments,t.heightSegments)}}class rh extends an{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],g=[],M=[],p=[];for(let m=0;m<=n;m++){const v=[],b=m/n;let _=0;m===0&&r===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const S=C/e;u.x=-t*Math.cos(i+S*a)*Math.sin(r+b*o),u.y=t*Math.cos(r+b*o),u.z=t*Math.sin(i+S*a)*Math.sin(r+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),p.push(S+_,1-b),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const b=h[m][v+1],_=h[m][v],C=h[m+1][v],S=h[m+1][v+1];(m!==0||r>0)&&f.push(b,_,S),(m!==n-1||l<Math.PI)&&f.push(_,C,S)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(M,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pi extends an{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],d=new D,f=new D,g=new D;for(let M=0;M<=n;M++){const p=r+M/n*o;for(let m=0;m<=i;m++){const v=m/i*a;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/i),u.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=i;p++){const m=(i+1)*M+p-1,v=(i+1)*(M-1)+p-1,b=(i+1)*(M-1)+p,_=(i+1)*M+p;l.push(m,v,_),l.push(v,b,_)}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ga extends an{constructor(t=new Ed(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new D,l=new D,c=new At;let h=new D;const u=[],d=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2));function M(){for(let b=0;b<e;b++)p(b);p(a===!1?e:0),v(),m()}function p(b){h=t.getPointAt(b/e,h);const _=r.normals[b],C=r.binormals[b];for(let S=0;S<=i;S++){const w=S/i*Math.PI*2,x=Math.sin(w),E=-Math.cos(w);l.x=E*_.x+x*C.x,l.y=E*_.y+x*C.y,l.z=E*_.z+x*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=e;b++)for(let _=1;_<=i;_++){const C=(i+1)*(b-1)+(_-1),S=(i+1)*b+(_-1),w=(i+1)*b+_,x=(i+1)*(b-1)+_;g.push(C,S,x),g.push(S,w,x)}}function v(){for(let b=0;b<=e;b++)for(let _=0;_<=i;_++)c.x=b/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ga(new Jp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ra(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(cu(i))i.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(cu(i[0])){const a=[];for(let r=0,o=i.length;r<o;r++)a[r]=i[r].clone();t[e][n]=a}else t[e][n]=i.slice();else t[e][n]=i}}return t}function An(s){const t={};for(let e=0;e<s.length;e++){const n=ra(s[e]);for(const i in n)t[i]=n[i]}return t}function cu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function jp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ad(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const nr={clone:ra,merge:An};var Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ra(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Cd extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Le extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class e0 extends ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class n0 extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class i0 extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class oh extends Qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class s0 extends oh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const pl=new Re,hu=new D,uu=new D;class Rd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eh,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(hu),uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uu),e.updateMatrixWorld(),pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===er||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Nr=new D,Br=new Li,ci=new D;class Pd extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nr,Br,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Br,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Nr,Br,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Br,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const $i=new D,du=new At,fu=new At;class Fn extends Pd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,du,fu),e.subVectors(fu,du)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class a0 extends Rd{constructor(){super(new Fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=ro*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(n!==e.fov||i!==e.aspect||a!==e.far)&&(e.fov=n,e.aspect=i,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class r0 extends oh{constructor(t,e,n=0,i=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new a0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class o0 extends Rd{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0}}class lh extends oh{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new o0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class ch extends Pd{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ys=-90,$s=1;class l0 extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Fn(Ys,$s,t,e);i.layers=this.layers,this.add(i);const a=new Fn(Ys,$s,t,e);a.layers=this.layers,this.add(a);const r=new Fn(Ys,$s,t,e);r.layers=this.layers,this.add(r);const o=new Fn(Ys,$s,t,e);o.layers=this.layers,this.add(o);const l=new Fn(Ys,$s,t,e);l.layers=this.layers,this.add(l);const c=new Fn(Ys,$s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class c0 extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class h0{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=u0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function u0(){this._document.hidden===!1&&this.reset()}const Ih=class Ih{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=i,this}};Ih.prototype.isMatrix2=!0;let pu=Ih;function mu(s,t,e,n){const i=d0(n);switch(e){case hd:return s*t;case Yc:return s*t/i.components*i.byteLength;case $c:return s*t/i.components*i.byteLength;case bs:return s*t*2/i.components*i.byteLength;case Zc:return s*t*2/i.components*i.byteLength;case ud:return s*t*3/i.components*i.byteLength;case ai:return s*t*4/i.components*i.byteLength;case Kc:return s*t*4/i.components*i.byteLength;case Wr:case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(s,16)*Math.max(t,8)/4;case Hl:case Xl:return Math.max(s,8)*Math.max(t,8)/2;case Yl:case $l:case Kl:case Jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zl:case Qr:case jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case rc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fc:case pc:case mc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case gc:case xc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case to:case vc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function d0(s){switch(s){case Gn:case rd:return{byteLength:1,components:1};case Qa:case od:case kn:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case vi:case Wc:case si:return{byteLength:4,components:1};case ld:case cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nc}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Id(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function f0(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],M=u[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const M=u[f];s.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B0=`#define PI 3.141592653589793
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
} // validated`,z0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,dm=`uniform sampler2D dfgLUT;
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
}`,fm=`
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Pg=`#define LAMBERT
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
}`,Ig=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:x0,alphatest_fragment:v0,alphatest_pars_fragment:_0,aomap_fragment:M0,aomap_pars_fragment:y0,batching_pars_vertex:S0,batching_vertex:b0,begin_vertex:T0,beginnormal_vertex:w0,bsdfs:E0,iridescence_fragment:A0,bumpmap_pars_fragment:C0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:U0,color_pars_vertex:F0,color_vertex:N0,common:B0,cube_uv_reflection_fragment:z0,defaultnormal_vertex:O0,displacementmap_pars_vertex:V0,displacementmap_vertex:G0,emissivemap_fragment:k0,emissivemap_pars_fragment:H0,colorspace_fragment:W0,colorspace_pars_fragment:X0,envmap_fragment:q0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:$0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rm,envmap_vertex:K0,fog_vertex:J0,fog_pars_vertex:j0,fog_fragment:Q0,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:am,lights_toon_fragment:om,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:dm,lights_fragment_begin:fm,lights_fragment_maps:pm,lights_fragment_end:mm,lightprobes_pars_fragment:gm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:Mm,map_fragment:ym,map_pars_fragment:Sm,map_particle_fragment:bm,map_particle_pars_fragment:Tm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Am,morphcolor_vertex:Cm,morphnormal_vertex:Rm,morphtarget_pars_vertex:Pm,morphtarget_vertex:Im,normal_fragment_begin:Lm,normal_fragment_maps:Dm,normal_pars_fragment:Um,normal_pars_vertex:Fm,normal_vertex:Nm,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Gm,opaque_fragment:km,packing:Hm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Jm,shadowmap_vertex:jm,shadowmask_pars_fragment:Qm,skinbase_vertex:tg,skinning_pars_vertex:eg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:ag,tonemapping_fragment:rg,tonemapping_pars_fragment:og,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:hg,uv_pars_vertex:ug,uv_vertex:dg,worldpos_vertex:fg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:xg,cube_vert:vg,cube_frag:_g,depth_vert:Mg,depth_frag:yg,distance_vert:Sg,distance_frag:bg,equirect_vert:Tg,equirect_frag:wg,linedashed_vert:Eg,linedashed_frag:Ag,meshbasic_vert:Cg,meshbasic_frag:Rg,meshlambert_vert:Pg,meshlambert_frag:Ig,meshmatcap_vert:Lg,meshmatcap_frag:Dg,meshnormal_vert:Ug,meshnormal_frag:Fg,meshphong_vert:Ng,meshphong_frag:Bg,meshphysical_vert:zg,meshphysical_frag:Og,meshtoon_vert:Vg,meshtoon_frag:Gg,points_vert:kg,points_frag:Hg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:qg,sprite_frag:Yg},Dt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},di={basic:{uniforms:An([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:An([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:An([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:An([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:An([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:An([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:An([Dt.points,Dt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:An([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:An([Dt.common,Dt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:An([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:An([Dt.sprite,Dt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:An([Dt.common,Dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:An([Dt.lights,Dt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};di.physical={uniforms:An([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const zr={r:0,b:0,g:0},$g=new Re,Ld=new xe;Ld.set(-1,0,0,0,1,0,0,0,1);function Zg(s,t,e,n,i,a){const r=new ie(0);let o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){const _=v.backgroundBlurriness>0;b=t.get(b,_)}return b}function g(v){let b=!1;const _=f(v);_===null?p(r,o):_&&_.isColor&&(p(_,1),b=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(v,b){const _=f(b);_&&(_.isCubeTexture||_.mapping===yo)?(c===void 0&&(c=new it(new ee(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:ra(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ld),c.material.toneMapped=we.getTransfer(_.colorSpace)!==Be,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new it(new Un(2,2),new cn({name:"BackgroundMaterial",uniforms:ra(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=we.getTransfer(_.colorSpace)!==Be,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(zr,Ad(s)),e.buffers.color.setClear(zr.r,zr.g,zr.b,b,a)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,b=1){r.set(v),o=b,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(r,o)},render:g,addToRenderList:M,dispose:m}}function Kg(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let a=i,r=!1;function o(I,L,N,k,F){let U=!1;const z=u(I,k,N,L);a!==z&&(a=z,c(a.object)),U=f(I,k,N,F),U&&g(I,k,N,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(U||r)&&(r=!1,_(I,L,N,k),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,L,N,k){const F=k.wireframe===!0;let U=n[L.id];U===void 0&&(U={},n[L.id]=U);const z=I.isInstancedMesh===!0?I.id:0;let Y=U[z];Y===void 0&&(Y={},U[z]=Y);let Q=Y[N.id];Q===void 0&&(Q={},Y[N.id]=Q);let tt=Q[F];return tt===void 0&&(tt=d(l()),Q[F]=tt),tt}function d(I){const L=[],N=[],k=[];for(let F=0;F<e;F++)L[F]=0,N[F]=0,k[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:k,object:I,attributes:{},index:null}}function f(I,L,N,k){const F=a.attributes,U=L.attributes;let z=0;const Y=N.getAttributes();for(const Q in Y)if(Y[Q].location>=0){const nt=F[Q];let Mt=U[Q];if(Mt===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(Mt=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(Mt=I.instanceColor)),nt===void 0||nt.attribute!==Mt||Mt&&nt.data!==Mt.data)return!0;z++}return a.attributesNum!==z||a.index!==k}function g(I,L,N,k){const F={},U=L.attributes;let z=0;const Y=N.getAttributes();for(const Q in Y)if(Y[Q].location>=0){let nt=U[Q];nt===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor));const Mt={};Mt.attribute=nt,nt&&nt.data&&(Mt.data=nt.data),F[Q]=Mt,z++}a.attributes=F,a.attributesNum=z,a.index=k}function M(){const I=a.newAttributes;for(let L=0,N=I.length;L<N;L++)I[L]=0}function p(I){m(I,0)}function m(I,L){const N=a.newAttributes,k=a.enabledAttributes,F=a.attributeDivisors;N[I]=1,k[I]===0&&(s.enableVertexAttribArray(I),k[I]=1),F[I]!==L&&(s.vertexAttribDivisor(I,L),F[I]=L)}function v(){const I=a.newAttributes,L=a.enabledAttributes;for(let N=0,k=L.length;N<k;N++)L[N]!==I[N]&&(s.disableVertexAttribArray(N),L[N]=0)}function b(I,L,N,k,F,U,z){z===!0?s.vertexAttribIPointer(I,L,N,F,U):s.vertexAttribPointer(I,L,N,k,F,U)}function _(I,L,N,k){M();const F=k.attributes,U=N.getAttributes(),z=L.defaultAttributeValues;for(const Y in U){const Q=U[Y];if(Q.location>=0){let tt=F[Y];if(tt===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){const nt=tt.normalized,Mt=tt.itemSize,ut=t.get(tt);if(ut===void 0)continue;const Lt=ut.buffer,zt=ut.type,K=ut.bytesPerElement,dt=zt===s.INT||zt===s.UNSIGNED_INT||tt.gpuType===Wc;if(tt.isInterleavedBufferAttribute){const ct=tt.data,kt=ct.stride,Ot=tt.offset;if(ct.isInstancedInterleavedBuffer){for(let Wt=0;Wt<Q.locationSize;Wt++)m(Q.location+Wt,ct.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Wt=0;Wt<Q.locationSize;Wt++)p(Q.location+Wt);s.bindBuffer(s.ARRAY_BUFFER,Lt);for(let Wt=0;Wt<Q.locationSize;Wt++)b(Q.location+Wt,Mt/Q.locationSize,zt,nt,kt*K,(Ot+Mt/Q.locationSize*Wt)*K,dt)}else{if(tt.isInstancedBufferAttribute){for(let ct=0;ct<Q.locationSize;ct++)m(Q.location+ct,tt.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ct=0;ct<Q.locationSize;ct++)p(Q.location+ct);s.bindBuffer(s.ARRAY_BUFFER,Lt);for(let ct=0;ct<Q.locationSize;ct++)b(Q.location+ct,Mt/Q.locationSize,zt,nt,Mt*K,Mt/Q.locationSize*ct*K,dt)}}else if(z!==void 0){const nt=z[Y];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(Q.location,nt);break;case 3:s.vertexAttrib3fv(Q.location,nt);break;case 4:s.vertexAttrib4fv(Q.location,nt);break;default:s.vertexAttrib1fv(Q.location,nt)}}}}v()}function C(){E();for(const I in n){const L=n[I];for(const N in L){const k=L[N];for(const F in k){const U=k[F];for(const z in U)h(U[z].object),delete U[z];delete k[F]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;const L=n[I.id];for(const N in L){const k=L[N];for(const F in k){const U=k[F];for(const z in U)h(U[z].object),delete U[z];delete k[F]}}delete n[I.id]}function w(I){for(const L in n){const N=n[L];for(const k in N){const F=N[k];if(F[I.id]===void 0)continue;const U=F[I.id];for(const z in U)h(U[z].object),delete U[z];delete F[I.id]}}}function x(I){for(const L in n){const N=n[L],k=I.isInstancedMesh===!0?I.id:0,F=N[k];if(F!==void 0){for(const U in F){const z=F[U];for(const Y in z)h(z[Y].object),delete z[Y];delete F[U]}delete N[k],Object.keys(N).length===0&&delete n[L]}}}function E(){R(),r=!0,a!==i&&(a=i,c(a.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:p,disableUnusedAttributes:v}}function Jg(s,t,e){let n;function i(l){n=l}function a(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function jg(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){return!(w!==ai&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const x=w===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Gn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==si&&!x)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:C,samples:S}}function Qg(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new ds,o=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||a&&!p)a?h(null):c();else{const v=a?0:n,b=v*4;let _=m.clippingState||null;l.value=_,_=h(g,d,b,f);for(let C=0;C!==b;++C)_[C]=e[C];m.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const M=u!==null?u.length:0;let p=null;if(M!==0){if(p=l.value,g!==!0||p===null){const m=f+M*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,_=f;b!==M;++b,_+=4)r.copy(u[b]).applyMatrix4(v,o),r.normal.toArray(p,_),p[_+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}const Ki=4,gu=[.125,.215,.35,.446,.526,.582],ps=20,tx=256,Ca=new ch,xu=new ie;let ml=null,gl=0,xl=0,vl=!1;const ex=new D;class Sc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,a={}){const{size:r=256,position:o=ex}=a;ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ml,gl,xl),this._renderer.xr.enabled=vl,t.scissorTest=!1,Zs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===sa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:kn,format:ai,colorSpace:no,depthBuffer:!1},i=vu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vu(t,e,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=nx(a)),this._blurMaterial=sx(a,t,e),this._ggxMaterial=ix(a,t,e)}return i}_compileMaterial(t){const e=new it(new an,t);this._renderer.compile(e,Ca)}_sceneToCubeUV(t,e,n,i,a){const l=new Fn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(xu),u.toneMapping=xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new it(new ee,new ni({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,p=M.material;let m=!1;const v=t.background;v?v.isColor&&(p.color.copy(v),t.background=null,m=!0):(p.color.copy(xu),m=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[b],a.y,a.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[b],a.z)):(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[b]));const C=this._cubeSize;Zs(i,_*C,b>2?C:0,C,C),u.setRenderTarget(i),m&&u.render(M,l),u.render(t,l)}u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ss||t.mapping===sa;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_u());const a=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Zs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Ca)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=n}_applyGGXFilter(t,e,n){const i=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=0+c*1.25,f=u*d,{_lodMax:g}=this,M=this._sizeLods[n],p=3*M*(n>g-Ki?n-g+Ki:0),m=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Zs(a,p,m,3*M,2*M),i.setRenderTarget(a),i.render(o,Ca),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-n,Zs(t,p,m,3*M,2*M),i.setRenderTarget(t),i.render(o,Ca)}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Ce("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[i];u.material=c;const d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*ps-1),M=a/g,p=isFinite(a)?1+Math.floor(h*M):ps;p>ps&&re(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ps}`);const m=[];let v=0;for(let w=0;w<ps;++w){const x=w/M,E=Math.exp(-x*x/2);m.push(E),w===0?v+=E:w<p&&(v+=2*E)}for(let w=0;w<m.length;w++)m[w]=m[w]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const _=this._sizeLods[i],C=3*_*(i>b-Ki?i-b+Ki:0),S=4*(this._cubeSize-_);Zs(e,C,S,3*_,2*_),l.setRenderTarget(e),l.render(u,Ca)}}function nx(s){const t=[],e=[],n=[];let i=s;const a=s-Ki+1+gu.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);t.push(o);let l=1/o;r>s-Ki?l=gu[r-s+Ki-1]:r===0&&(l=0),e.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,M=3,p=2,m=1,v=new Float32Array(M*g*f),b=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let S=0;S<f;S++){const w=S%3*2/3-1,x=S>2?0:-1,E=[w,x,0,w+2/3,x,0,w+2/3,x+1,0,w,x,0,w+2/3,x+1,0,w,x+1,0];v.set(E,M*g*S),b.set(d,p*g*S);const R=[S,S,S,S,S,S];_.set(R,m*g*S)}const C=new an;C.setAttribute("position",new gn(v,M)),C.setAttribute("uv",new gn(b,p)),C.setAttribute("faceIndex",new gn(_,m)),n.push(new it(C,null)),i>Ki&&i--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function vu(s,t,e){const n=new Bn(s,t,e);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ix(s,t,e){return new cn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:tx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:To(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function sx(s,t,e){const n=new Float32Array(ps),i=new D(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:To(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function _u(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:To(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Mu(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:To(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function To(){return`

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
	`}class Dd extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new bd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ee(5,5,5),a=new cn({name:"CubemapFromEquirect",uniforms:ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:gi});a.uniforms.tEquirect.value=e;const r=new it(i,a),o=e.minFilter;return e.minFilter===ms&&(e.minFilter=Sn),new l0(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}function ax(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===Bo||f===zo)if(t.has(d)){const g=t.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const M=new Dd(g.height);return M.fromEquirectangularTexture(s,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const f=d.mapping,g=f===Bo||f===zo,M=f===Ss||f===sa;if(g||M){let p=e.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Sc(s)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const v=d.image;return g&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new Sc(s)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Bo?d.mapping=Ss:f===zo&&(d.mapping=sa),d}function l(d){let f=0;const g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function rx(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Mc("WebGLRenderer: "+n+" extension not supported."),i}}}function ox(s,t,e,n){const i={},a=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=a.get(d);f&&(t.remove(f),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let M=0;if(g===void 0)return;if(f!==null){const v=f.array;M=f.version;for(let b=0,_=v.length;b<_;b+=3){const C=v[b+0],S=v[b+1],w=v[b+2];d.push(C,S,S,w,w,C)}}else{const v=g.array;M=g.version;for(let b=0,_=v.length/3-1;b<_;b+=3){const C=b+0,S=b+1,w=b+2;d.push(C,S,S,w,w,C)}}const p=new(g.count>=65535?vd:xd)(d,1);p.version=M;const m=a.get(u);m&&t.remove(m),a.set(u,p)}function h(u){const d=a.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function lx(s,t,e){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){s.drawElements(n,d,a,u*r),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,a,u*r,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,f);let M=0;for(let p=0;p<f;p++)M+=d[p];e.update(M,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function cx(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:Ce("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function hx(s,t,e){const n=new WeakMap,i=new Ke;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let E=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),g===!0&&(b=2),M===!0&&(b=3);let _=o.attributes.position.count*b,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const S=new Float32Array(_*C*4*u),w=new fd(S,_,C,u);w.type=si,w.needsUpdate=!0;const x=b*4;for(let R=0;R<u;R++){const I=p[R],L=m[R],N=v[R],k=_*C*4*R;for(let F=0;F<I.count;F++){const U=F*x;f===!0&&(i.fromBufferAttribute(I,F),S[k+U+0]=i.x,S[k+U+1]=i.y,S[k+U+2]=i.z,S[k+U+3]=0),g===!0&&(i.fromBufferAttribute(L,F),S[k+U+4]=i.x,S[k+U+5]=i.y,S[k+U+6]=i.z,S[k+U+7]=0),M===!0&&(i.fromBufferAttribute(N,F),S[k+U+8]=i.x,S[k+U+9]=i.y,S[k+U+10]=i.z,S[k+U+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:w,size:new At(_,C)},n.set(o,d),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function ux(s,t,e,n,i){let a=new WeakMap;function r(c){const h=i.render.frame,u=c.geometry,d=t.get(c,u);if(a.get(d)!==h&&(t.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const dx={[zc]:"LINEAR_TONE_MAPPING",[Oc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Mo]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[Hc]:"NEUTRAL_TONE_MAPPING",[Gc]:"CUSTOM_TONE_MAPPING"};function fx(s,t,e,n,i){const a=new Bn(t,e,{type:s,depthBuffer:n,stencilBuffer:i,depthTexture:n?new aa(t,e):void 0}),r=new Bn(t,e,{type:kn,depthBuffer:!1,stencilBuffer:!1}),o=new an;o.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new We([0,2,0,0,2,0],2));const l=new Cd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new it(o,l),h=new ch(-1,1,1,-1,0,1);let u=null,d=null,f=!1,g,M=null,p=[],m=!1;this.setSize=function(v,b){a.setSize(v,b),r.setSize(v,b);for(let _=0;_<p.length;_++){const C=p[_];C.setSize&&C.setSize(v,b)}},this.setEffects=function(v){p=v,m=p.length>0&&p[0].isRenderPass===!0;const b=a.width,_=a.height;for(let C=0;C<p.length;C++){const S=p[C];S.setSize&&S.setSize(b,_)}},this.begin=function(v,b){if(f||v.toneMapping===xi&&p.length===0)return!1;if(M=b,b!==null){const _=b.width,C=b.height;(a.width!==_||a.height!==C)&&this.setSize(_,C)}return m===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=xi,!0},this.hasRenderPass=function(){return m},this.end=function(v,b){v.toneMapping=g,f=!0;let _=a,C=r;for(let S=0;S<p.length;S++){const w=p[S];if(w.enabled!==!1&&(w.render(v,C,_,b),w.needsSwap!==!1)){const x=_;_=C,C=x}}if(u!==v.outputColorSpace||d!==v.toneMapping){u=v.outputColorSpace,d=v.toneMapping,l.defines={},we.getTransfer(u)===Be&&(l.defines.SRGB_TRANSFER="");const S=dx[d];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(M),v.render(c,h),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),r.dispose(),o.dispose(),l.dispose()}}const Ud=new bn,bc=new aa(1,1),Fd=new fd,Nd=new vp,Bd=new bd,yu=[],Su=[],bu=new Float32Array(16),Tu=new Float32Array(9),wu=new Float32Array(4);function ua(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=yu[i];if(a===void 0&&(a=new Float32Array(i),yu[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function hn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function un(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function wo(s,t){let e=Su[t];e===void 0&&(e=new Int32Array(t),Su[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function px(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function mx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2fv(this.addr,t),un(e,t)}}function gx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;s.uniform3fv(this.addr,t),un(e,t)}}function xx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4fv(this.addr,t),un(e,t)}}function vx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;wu.set(n),s.uniformMatrix2fv(this.addr,!1,wu),un(e,n)}}function _x(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Tu.set(n),s.uniformMatrix3fv(this.addr,!1,Tu),un(e,n)}}function Mx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;bu.set(n),s.uniformMatrix4fv(this.addr,!1,bu),un(e,n)}}function yx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Sx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2iv(this.addr,t),un(e,t)}}function bx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;s.uniform3iv(this.addr,t),un(e,t)}}function Tx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4iv(this.addr,t),un(e,t)}}function wx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ex(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2uiv(this.addr,t),un(e,t)}}function Ax(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;s.uniform3uiv(this.addr,t),un(e,t)}}function Cx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4uiv(this.addr,t),un(e,t)}}function Rx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(bc.compareFunction=e.isReversedDepthBuffer()?jc:Jc,a=bc):a=Ud,e.setTexture2D(t||a,i)}function Px(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Nd,i)}function Ix(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Bd,i)}function Lx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Fd,i)}function Dx(s){switch(s){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return vx;case 35675:return _x;case 35676:return Mx;case 5124:case 35670:return yx;case 35667:case 35671:return Sx;case 35668:case 35672:return bx;case 35669:case 35673:return Tx;case 5125:return wx;case 36294:return Ex;case 36295:return Ax;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Lx}}function Ux(s,t){s.uniform1fv(this.addr,t)}function Fx(s,t){const e=ua(t,this.size,2);s.uniform2fv(this.addr,e)}function Nx(s,t){const e=ua(t,this.size,3);s.uniform3fv(this.addr,e)}function Bx(s,t){const e=ua(t,this.size,4);s.uniform4fv(this.addr,e)}function zx(s,t){const e=ua(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ox(s,t){const e=ua(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Vx(s,t){const e=ua(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Gx(s,t){s.uniform1iv(this.addr,t)}function kx(s,t){s.uniform2iv(this.addr,t)}function Hx(s,t){s.uniform3iv(this.addr,t)}function Wx(s,t){s.uniform4iv(this.addr,t)}function Xx(s,t){s.uniform1uiv(this.addr,t)}function qx(s,t){s.uniform2uiv(this.addr,t)}function Yx(s,t){s.uniform3uiv(this.addr,t)}function $x(s,t){s.uniform4uiv(this.addr,t)}function Zx(s,t,e){const n=this.cache,i=t.length,a=wo(e,i);hn(n,a)||(s.uniform1iv(this.addr,a),un(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=bc:r=Ud;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||r,a[o])}function Kx(s,t,e){const n=this.cache,i=t.length,a=wo(e,i);hn(n,a)||(s.uniform1iv(this.addr,a),un(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Nd,a[r])}function Jx(s,t,e){const n=this.cache,i=t.length,a=wo(e,i);hn(n,a)||(s.uniform1iv(this.addr,a),un(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Bd,a[r])}function jx(s,t,e){const n=this.cache,i=t.length,a=wo(e,i);hn(n,a)||(s.uniform1iv(this.addr,a),un(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Fd,a[r])}function Qx(s){switch(s){case 5126:return Ux;case 35664:return Fx;case 35665:return Nx;case 35666:return Bx;case 35674:return zx;case 35675:return Ox;case 35676:return Vx;case 5124:case 35670:return Gx;case 35667:case 35671:return kx;case 35668:case 35672:return Hx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return qx;case 36295:return Yx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return jx}}class tv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dx(e.type)}}class ev{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qx(e.type)}}class nv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const _l=/(\w+)(\])?(\[|\.)?/g;function Eu(s,t){s.seq.push(t),s.map[t.id]=t}function iv(s,t,e){const n=s.name,i=n.length;for(_l.lastIndex=0;;){const a=_l.exec(n),r=_l.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Eu(e,c===void 0?new tv(o,s,t):new ev(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new nv(o),Eu(e,u)),e=u}}}class Kr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);iv(o,l,this)}const i=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Au(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const sv=37297;let av=0;function rv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Cu=new xe;function ov(s){we._getMatrix(Cu,we.workingColorSpace,s);const t=`mat3( ${Cu.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(s)){case io:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ru(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+rv(s.getShaderSource(t),o)}else return a}function lv(s,t){const e=ov(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const cv={[zc]:"Linear",[Oc]:"Reinhard",[Vc]:"Cineon",[Mo]:"ACESFilmic",[kc]:"AgX",[Hc]:"Neutral",[Gc]:"Custom"};function hv(s,t){const e=cv[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Or=new D;function uv(){we.getLuminanceCoefficients(Or);const s=Or.x.toFixed(4),t=Or.y.toFixed(4),e=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function fv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Da(s){return s!==""}function Pu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Iu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(s){return s.replace(mv,xv)}const gv=new Map;function xv(s,t){let e=Me[t];if(e===void 0){const n=gv.get(t);if(n!==void 0)e=Me[n],re('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Tc(e)}const vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(s){return s.replace(vv,_v)}function _v(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Du(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const Mv={[Ba]:"SHADOWMAP_TYPE_PCF",[La]:"SHADOWMAP_TYPE_VSM"};function yv(s){return Mv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Sv={[Ss]:"ENVMAP_TYPE_CUBE",[sa]:"ENVMAP_TYPE_CUBE",[yo]:"ENVMAP_TYPE_CUBE_UV"};function bv(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Sv[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const Tv={[sa]:"ENVMAP_MODE_REFRACTION"};function wv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Tv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ev={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[Jf]:"ENVMAP_BLENDING_MIX",[jf]:"ENVMAP_BLENDING_ADD"};function Av(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ev[s.combine]||"ENVMAP_BLENDING_NONE"}function Cv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rv(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=yv(e),c=bv(e),h=wv(e),u=Av(e),d=Cv(e),f=dv(e),g=fv(a),M=i.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Da).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Da).join(`
`),m.length>0&&(m+=`
`)):(p=[Du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),m=[Du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Me.tonemapping_pars_fragment:"",e.toneMapping!==xi?hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,lv("linearToOutputTexel",e.outputColorSpace),uv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),r=Tc(r),r=Pu(r,e),r=Iu(r,e),o=Tc(o),o=Pu(o,e),o=Iu(o,e),r=Lu(r),o=Lu(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=v+p+r,_=v+m+o,C=Au(i,i.VERTEX_SHADER,b),S=Au(i,i.FRAGMENT_SHADER,_);i.attachShader(M,C),i.attachShader(M,S),e.index0AttributeName!==void 0?i.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function w(I){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(M)||"",N=i.getShaderInfoLog(C)||"",k=i.getShaderInfoLog(S)||"",F=L.trim(),U=N.trim(),z=k.trim();let Y=!0,Q=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,M,C,S);else{const tt=Ru(i,C,"vertex"),nt=Ru(i,S,"fragment");Ce("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+tt+`
`+nt)}else F!==""?re("WebGLProgram: Program Info Log:",F):(U===""||z==="")&&(Q=!1);Q&&(I.diagnostics={runnable:Y,programLog:F,vertexShader:{log:U,prefix:p},fragmentShader:{log:z,prefix:m}})}i.deleteShader(C),i.deleteShader(S),x=new Kr(i,M),E=pv(i,M)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(M,sv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=C,this.fragmentShader=S,this}let Pv=0;class Iv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lv(t),e.set(t,n)),n}}class Lv{constructor(t){this.id=Pv++,this.code=t,this.usedTimes=0}}function Dv(s){return s===bs||s===Qr||s===to}function Uv(s,t,e,n,i,a){const r=new pd,o=new Iv,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer;let d=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function M(x,E,R,I,L,N){const k=I.fog,F=L.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=t.get(x.envMap||U,z),Q=Y&&Y.mapping===yo?Y.image.height:null,tt=f[x.type];x.precision!==null&&(d=n.getMaxPrecision(x.precision),d!==x.precision&&re("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const nt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Mt=nt!==void 0?nt.length:0;let ut=0;F.morphAttributes.position!==void 0&&(ut=1),F.morphAttributes.normal!==void 0&&(ut=2),F.morphAttributes.color!==void 0&&(ut=3);let Lt,zt,K,dt;if(tt){const de=di[tt];Lt=de.vertexShader,zt=de.fragmentShader}else Lt=x.vertexShader,zt=x.fragmentShader,o.update(x),K=o.getVertexShaderID(x),dt=o.getFragmentShaderID(x);const ct=s.getRenderTarget(),kt=s.state.buffers.depth.getReversed(),Ot=L.isInstancedMesh===!0,Wt=L.isBatchedMesh===!0,ye=!!x.map,te=!!x.matcap,_e=!!Y,jt=!!x.aoMap,ae=!!x.lightMap,Fe=!!x.bumpMap,Ne=!!x.normalMap,De=!!x.displacementMap,V=!!x.emissiveMap,$e=!!x.metalnessMap,ce=!!x.roughnessMap,Ee=x.anisotropy>0,Rt=x.clearcoat>0,Ye=x.dispersion>0,P=x.iridescence>0,T=x.sheen>0,H=x.transmission>0,at=Ee&&!!x.anisotropyMap,mt=Rt&&!!x.clearcoatMap,bt=Rt&&!!x.clearcoatNormalMap,Et=Rt&&!!x.clearcoatRoughnessMap,et=P&&!!x.iridescenceMap,lt=P&&!!x.iridescenceThicknessMap,Ct=T&&!!x.sheenColorMap,Nt=T&&!!x.sheenRoughnessMap,wt=!!x.specularMap,St=!!x.specularColorMap,oe=!!x.specularIntensityMap,ue=H&&!!x.transmissionMap,Ht=H&&!!x.thicknessMap,B=!!x.gradientMap,Tt=!!x.alphaMap,st=x.alphaTest>0,Ft=!!x.alphaHash,gt=!!x.extensions;let pt=xi;x.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(pt=s.toneMapping);const Kt={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:Lt,fragmentShader:zt,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:dt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Wt,batchingColor:Wt&&L._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&L.instanceColor!==null,instancingMorph:Ot&&L.morphTexture!==null,outputColorSpace:ct===null?s.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ye,matcap:te,envMap:_e,envMapMode:_e&&Y.mapping,envMapCubeUVHeight:Q,aoMap:jt,lightMap:ae,bumpMap:Fe,normalMap:Ne,displacementMap:De,emissiveMap:V,normalMapObjectSpace:Ne&&x.normalMapType===ep,normalMapTangentSpace:Ne&&x.normalMapType===eo,packedNormalMap:Ne&&x.normalMapType===eo&&Dv(x.normalMap.format),metalnessMap:$e,roughnessMap:ce,anisotropy:Ee,anisotropyMap:at,clearcoat:Rt,clearcoatMap:mt,clearcoatNormalMap:bt,clearcoatRoughnessMap:Et,dispersion:Ye,iridescence:P,iridescenceMap:et,iridescenceThicknessMap:lt,sheen:T,sheenColorMap:Ct,sheenRoughnessMap:Nt,specularMap:wt,specularColorMap:St,specularIntensityMap:oe,transmission:H,transmissionMap:ue,thicknessMap:Ht,gradientMap:B,opaque:x.transparent===!1&&x.blending===Ms&&x.alphaToCoverage===!1,alphaMap:Tt,alphaTest:st,alphaHash:Ft,combine:x.combine,mapUv:ye&&g(x.map.channel),aoMapUv:jt&&g(x.aoMap.channel),lightMapUv:ae&&g(x.lightMap.channel),bumpMapUv:Fe&&g(x.bumpMap.channel),normalMapUv:Ne&&g(x.normalMap.channel),displacementMapUv:De&&g(x.displacementMap.channel),emissiveMapUv:V&&g(x.emissiveMap.channel),metalnessMapUv:$e&&g(x.metalnessMap.channel),roughnessMapUv:ce&&g(x.roughnessMap.channel),anisotropyMapUv:at&&g(x.anisotropyMap.channel),clearcoatMapUv:mt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:bt&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&g(x.sheenRoughnessMap.channel),specularMapUv:wt&&g(x.specularMap.channel),specularColorMapUv:St&&g(x.specularColorMap.channel),specularIntensityMapUv:oe&&g(x.specularIntensityMap.channel),transmissionMapUv:ue&&g(x.transmissionMap.channel),thicknessMapUv:Ht&&g(x.thicknessMap.channel),alphaMapUv:Tt&&g(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ne||Ee),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(ye||Tt),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Ne===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:kt,skinning:L.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:ut,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:pt,decodeVideoTexture:ye&&x.map.isVideoTexture===!0&&we.getTransfer(x.map.colorSpace)===Be,decodeVideoTextureEmissive:V&&x.emissiveMap.isVideoTexture===!0&&we.getTransfer(x.emissiveMap.colorSpace)===Be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fi,flipSided:x.side===Pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&x.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function p(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)E.push(R),E.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(E,x),v(E,x),E.push(s.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function v(x,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),x.push(r.mask)}function b(x){const E=f[x.type];let R;if(E){const I=di[E];R=nr.clone(I.uniforms)}else R=x.uniforms;return R}function _(x,E){let R=h.get(E);return R!==void 0?++R.usedTimes:(R=new Rv(s,E,x,i),c.push(R),h.set(E,R)),R}function C(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function w(){o.dispose()}return{getParameters:M,getProgramCacheKey:p,getUniforms:b,acquireProgram:_,releaseProgram:C,releaseShaderCache:S,programs:c,dispose:w}}function Fv(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function Nv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Uu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Fu(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,M,p,m){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:r(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:m},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=r(d),v.groupOrder=M,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function l(d,f,g,M,p,m){const v=o(d,f,g,M,p,m);g.transmission>0?n.push(v):g.transparent===!0?i.push(v):e.push(v)}function c(d,f,g,M,p,m){const v=o(d,f,g,M,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||Nv),n.length>1&&n.sort(f||Uu),i.length>1&&i.sort(f||Uu)}function u(){for(let d=t,f=s.length;d<f;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:l,unshift:c,finish:u,sort:h}}function Bv(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new Fu,s.set(n,[r])):i>=a.length?(r=new Fu,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function zv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ie};break;case"SpotLight":e={position:new D,direction:new D,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Ov(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Vv=0;function Gv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function kv(s){const t=new zv,e=Ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,a=new Re,r=new Re;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,M=0,p=0,m=0,v=0,b=0,_=0,C=0,S=0,w=0;c.sort(Gv);for(let E=0,R=c.length;E<R;E++){const I=c[E],L=I.color,N=I.intensity,k=I.distance;let F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===bs?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=L.r*N,u+=L.g*N,d+=L.b*N;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],N);w++}else if(I.isDirectionalLight){const U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const z=I.shadow,Y=e.get(I);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=U,f++}else if(I.isSpotLight){const U=t.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(L).multiplyScalar(N),U.distance=k,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[M]=U;const z=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,z.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[M]=z.matrix,I.castShadow){const Y=e.get(I);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=F,_++}M++}else if(I.isRectAreaLight){const U=t.get(I);U.color.copy(L).multiplyScalar(N),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=U,p++}else if(I.isPointLight){const U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){const z=I.shadow,Y=e.get(I);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,Y.shadowCameraNear=z.camera.near,Y.shadowCameraFar=z.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=U,g++}else if(I.isHemisphereLight){const U=t.get(I);U.skyColor.copy(I.color).multiplyScalar(N),U.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[m]=U,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const x=n.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==M||x.rectAreaLength!==p||x.hemiLength!==m||x.numDirectionalShadows!==v||x.numPointShadows!==b||x.numSpotShadows!==_||x.numSpotMaps!==C||x.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=M,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+C-S,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,x.directionalLength=f,x.pointLength=g,x.spotLength=M,x.rectAreaLength=p,x.hemiLength=m,x.numDirectionalShadows=v,x.numPointShadows=b,x.numSpotShadows=_,x.numSpotMaps=C,x.numLightProbes=w,n.version=Vv++)}function l(c,h){let u=0,d=0,f=0,g=0,M=0;const p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const b=c[m];if(b.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(b.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(b.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),r.identity(),a.copy(b.matrixWorld),a.premultiply(p),r.extractRotation(a),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(b.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){const _=n.hemi[M];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(p),M++}}}return{setup:o,setupView:l,state:n}}function Nu(s){const t=new kv(s),e=[],n=[],i=[];function a(d){u.camera=d,e.length=0,n.length=0,i.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function l(d){i.push(d)}function c(){t.setup(e)}function h(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function Hv(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new Nu(s),t.set(i,[o])):a>=r.length?(o=new Nu(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`,qv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Yv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Bu=new Re,Ra=new D,Ml=new D;function $v(s,t,e){let n=new eh;const i=new At,a=new At,r=new Ke,o=new n0,l=new i0,c={},h=e.maxTextureSize,u={[Ni]:Pn,[Pn]:Ni,[fi]:fi},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new an;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new it(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ba;let m=this.type;this.render=function(S,w,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Lf&&(re("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ba);const E=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),L=s.state;L.setBlending(gi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=m!==this.type;N&&w.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(F=>F.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,F=S.length;k<F;k++){const U=S[k],z=U.shadow;if(z===void 0){re("WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const Y=z.getFrameExtents();i.multiply(Y),a.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/Y.x),i.x=a.x*Y.x,z.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/Y.y),i.y=a.y*Y.y,z.mapSize.y=a.y));const Q=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Q,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===La){if(U.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Bn(i.x,i.y,{format:bs,type:kn,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),z.map.texture.name=U.name+".shadowMap",z.map.depthTexture=new aa(i.x,i.y,si),z.map.depthTexture.name=U.name+".shadowMapDepth",z.map.depthTexture.format=Bi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=vn,z.map.depthTexture.magFilter=vn}else U.isPointLight?(z.map=new Dd(i.x),z.map.depthTexture=new Np(i.x,vi)):(z.map=new Bn(i.x,i.y),z.map.depthTexture=new aa(i.x,i.y,vi)),z.map.depthTexture.name=U.name+".shadowMap",z.map.depthTexture.format=Bi,this.type===Ba?(z.map.depthTexture.compareFunction=Q?jc:Jc,z.map.depthTexture.minFilter=Sn,z.map.depthTexture.magFilter=Sn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=vn,z.map.depthTexture.magFilter=vn);z.camera.updateProjectionMatrix()}const tt=z.map.isWebGLCubeRenderTarget?6:1;for(let nt=0;nt<tt;nt++){if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,nt),s.clear();else{nt===0&&(s.setRenderTarget(z.map),s.clear());const Mt=z.getViewport(nt);r.set(a.x*Mt.x,a.y*Mt.y,a.x*Mt.z,a.y*Mt.w),L.viewport(r)}if(U.isPointLight){const Mt=z.camera,ut=z.matrix,Lt=U.distance||Mt.far;Lt!==Mt.far&&(Mt.far=Lt,Mt.updateProjectionMatrix()),Ra.setFromMatrixPosition(U.matrixWorld),Mt.position.copy(Ra),Ml.copy(Mt.position),Ml.add(qv[nt]),Mt.up.copy(Yv[nt]),Mt.lookAt(Ml),Mt.updateMatrixWorld(),ut.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Bu.multiplyMatrices(Mt.projectionMatrix,Mt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Bu,Mt.coordinateSystem,Mt.reversedDepth)}else z.updateMatrices(U);n=z.getFrustum(),_(w,x,z.camera,U,this.type)}z.isPointLightShadow!==!0&&this.type===La&&v(z,x),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(E,R,I)};function v(S,w){const x=t.update(M);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Bn(i.x,i.y,{format:bs,type:kn})),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(w,null,x,d,M,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(w,null,x,f,M,null)}function b(S,w,x,E){let R=null;const I=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)R=I;else if(R=x.isPointLight===!0?l:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const L=R.uuid,N=w.uuid;let k=c[L];k===void 0&&(k={},c[L]=k);let F=k[N];F===void 0&&(F=R.clone(),k[N]=F,w.addEventListener("dispose",C)),R=F}if(R.visible=w.visible,R.wireframe=w.wireframe,E===La?R.side=w.shadowSide!==null?w.shadowSide:w.side:R.side=w.shadowSide!==null?w.shadowSide:u[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const L=s.properties.get(R);L.light=x}return R}function _(S,w,x,E,R){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===La)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);const N=t.update(S),k=S.material;if(Array.isArray(k)){const F=N.groups;for(let U=0,z=F.length;U<z;U++){const Y=F[U],Q=k[Y.materialIndex];if(Q&&Q.visible){const tt=b(S,Q,E,R);S.onBeforeShadow(s,S,w,x,N,tt,Y),s.renderBufferDirect(x,null,N,tt,S,Y),S.onAfterShadow(s,S,w,x,N,tt,Y)}}}else if(k.visible){const F=b(S,k,E,R);S.onBeforeShadow(s,S,w,x,N,F,null),s.renderBufferDirect(x,null,N,F,S,null),S.onAfterShadow(s,S,w,x,N,F,null)}}const L=S.children;for(let N=0,k=L.length;N<k;N++)_(L[N],w,x,E,R)}function C(S){S.target.removeEventListener("dispose",C);for(const x in c){const E=c[x],R=S.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function Zv(s,t){function e(){let B=!1;const Tt=new Ke;let st=null;const Ft=new Ke(0,0,0,0);return{setMask:function(gt){st!==gt&&!B&&(s.colorMask(gt,gt,gt,gt),st=gt)},setLocked:function(gt){B=gt},setClear:function(gt,pt,Kt,de,Ze){Ze===!0&&(gt*=de,pt*=de,Kt*=de),Tt.set(gt,pt,Kt,de),Ft.equals(Tt)===!1&&(s.clearColor(gt,pt,Kt,de),Ft.copy(Tt))},reset:function(){B=!1,st=null,Ft.set(-1,0,0,0)}}}function n(){let B=!1,Tt=!1,st=null,Ft=null,gt=null;return{setReversed:function(pt){if(Tt!==pt){const Kt=t.get("EXT_clip_control");pt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Tt=pt;const de=gt;gt=null,this.setClear(de)}},getReversed:function(){return Tt},setTest:function(pt){pt?ct(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(pt){st!==pt&&!B&&(s.depthMask(pt),st=pt)},setFunc:function(pt){if(Tt&&(pt=up[pt]),Ft!==pt){switch(pt){case Fl:s.depthFunc(s.NEVER);break;case Nl:s.depthFunc(s.ALWAYS);break;case Bl:s.depthFunc(s.LESS);break;case ia:s.depthFunc(s.LEQUAL);break;case zl:s.depthFunc(s.EQUAL);break;case Ol:s.depthFunc(s.GEQUAL);break;case Vl:s.depthFunc(s.GREATER);break;case Gl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ft=pt}},setLocked:function(pt){B=pt},setClear:function(pt){gt!==pt&&(gt=pt,Tt&&(pt=1-pt),s.clearDepth(pt))},reset:function(){B=!1,st=null,Ft=null,gt=null,Tt=!1}}}function i(){let B=!1,Tt=null,st=null,Ft=null,gt=null,pt=null,Kt=null,de=null,Ze=null;return{setTest:function(Ae){B||(Ae?ct(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Ae){Tt!==Ae&&!B&&(s.stencilMask(Ae),Tt=Ae)},setFunc:function(Ae,dn,rn){(st!==Ae||Ft!==dn||gt!==rn)&&(s.stencilFunc(Ae,dn,rn),st=Ae,Ft=dn,gt=rn)},setOp:function(Ae,dn,rn){(pt!==Ae||Kt!==dn||de!==rn)&&(s.stencilOp(Ae,dn,rn),pt=Ae,Kt=dn,de=rn)},setLocked:function(Ae){B=Ae},setClear:function(Ae){Ze!==Ae&&(s.clearStencil(Ae),Ze=Ae)},reset:function(){B=!1,Tt=null,st=null,Ft=null,gt=null,pt=null,Kt=null,de=null,Ze=null}}}const a=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,b=null,_=null,C=null,S=null,w=null,x=new ie(0,0,0),E=0,R=!1,I=null,L=null,N=null,k=null,F=null;const U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Y=0;const Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(Q)[1]),z=Y>=1):Q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),z=Y>=2);let tt=null,nt={};const Mt=s.getParameter(s.SCISSOR_BOX),ut=s.getParameter(s.VIEWPORT),Lt=new Ke().fromArray(Mt),zt=new Ke().fromArray(ut);function K(B,Tt,st,Ft){const gt=new Uint8Array(4),pt=s.createTexture();s.bindTexture(B,pt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Kt=0;Kt<st;Kt++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(Tt,0,s.RGBA,1,1,Ft,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(Tt+Kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return pt}const dt={};dt[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),dt[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),dt[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),r.setFunc(ia),Fe(!1),Ne(Dh),ct(s.CULL_FACE),jt(gi);function ct(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function kt(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function Ot(B,Tt){return d[B]!==Tt?(s.bindFramebuffer(B,Tt),d[B]=Tt,B===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Tt),B===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Wt(B,Tt){let st=g,Ft=!1;if(B){st=f.get(Tt),st===void 0&&(st=[],f.set(Tt,st));const gt=B.textures;if(st.length!==gt.length||st[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Kt=gt.length;pt<Kt;pt++)st[pt]=s.COLOR_ATTACHMENT0+pt;st.length=gt.length,Ft=!0}}else st[0]!==s.BACK&&(st[0]=s.BACK,Ft=!0);Ft&&s.drawBuffers(st)}function ye(B){return M!==B?(s.useProgram(B),M=B,!0):!1}const te={[fs]:s.FUNC_ADD,[Uf]:s.FUNC_SUBTRACT,[Ff]:s.FUNC_REVERSE_SUBTRACT};te[Nf]=s.MIN,te[Bf]=s.MAX;const _e={[zf]:s.ZERO,[Of]:s.ONE,[Vf]:s.SRC_COLOR,[Dl]:s.SRC_ALPHA,[qf]:s.SRC_ALPHA_SATURATE,[Wf]:s.DST_COLOR,[kf]:s.DST_ALPHA,[Gf]:s.ONE_MINUS_SRC_COLOR,[Ul]:s.ONE_MINUS_SRC_ALPHA,[Xf]:s.ONE_MINUS_DST_COLOR,[Hf]:s.ONE_MINUS_DST_ALPHA,[Yf]:s.CONSTANT_COLOR,[$f]:s.ONE_MINUS_CONSTANT_COLOR,[Zf]:s.CONSTANT_ALPHA,[Kf]:s.ONE_MINUS_CONSTANT_ALPHA};function jt(B,Tt,st,Ft,gt,pt,Kt,de,Ze,Ae){if(B===gi){p===!0&&(kt(s.BLEND),p=!1);return}if(p===!1&&(ct(s.BLEND),p=!0),B!==Df){if(B!==m||Ae!==R){if((v!==fs||C!==fs)&&(s.blendEquation(s.FUNC_ADD),v=fs,C=fs),Ae)switch(B){case Ms:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ii:s.blendFunc(s.ONE,s.ONE);break;case Uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ce("WebGLState: Invalid blending: ",B);break}else switch(B){case Ms:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Uh:Ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:Ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ce("WebGLState: Invalid blending: ",B);break}b=null,_=null,S=null,w=null,x.set(0,0,0),E=0,m=B,R=Ae}return}gt=gt||Tt,pt=pt||st,Kt=Kt||Ft,(Tt!==v||gt!==C)&&(s.blendEquationSeparate(te[Tt],te[gt]),v=Tt,C=gt),(st!==b||Ft!==_||pt!==S||Kt!==w)&&(s.blendFuncSeparate(_e[st],_e[Ft],_e[pt],_e[Kt]),b=st,_=Ft,S=pt,w=Kt),(de.equals(x)===!1||Ze!==E)&&(s.blendColor(de.r,de.g,de.b,Ze),x.copy(de),E=Ze),m=B,R=!1}function ae(B,Tt){B.side===fi?kt(s.CULL_FACE):ct(s.CULL_FACE);let st=B.side===Pn;Tt&&(st=!st),Fe(st),B.blending===Ms&&B.transparent===!1?jt(gi):jt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),a.setMask(B.colorWrite);const Ft=B.stencilWrite;o.setTest(Ft),Ft&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),V(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(B){I!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),I=B)}function Ne(B){B!==Pf?(ct(s.CULL_FACE),B!==L&&(B===Dh?s.cullFace(s.BACK):B===If?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),L=B}function De(B){B!==N&&(z&&s.lineWidth(B),N=B)}function V(B,Tt,st){B?(ct(s.POLYGON_OFFSET_FILL),(k!==Tt||F!==st)&&(k=Tt,F=st,r.getReversed()&&(Tt=-Tt),s.polygonOffset(Tt,st))):kt(s.POLYGON_OFFSET_FILL)}function $e(B){B?ct(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function ce(B){B===void 0&&(B=s.TEXTURE0+U-1),tt!==B&&(s.activeTexture(B),tt=B)}function Ee(B,Tt,st){st===void 0&&(tt===null?st=s.TEXTURE0+U-1:st=tt);let Ft=nt[st];Ft===void 0&&(Ft={type:void 0,texture:void 0},nt[st]=Ft),(Ft.type!==B||Ft.texture!==Tt)&&(tt!==st&&(s.activeTexture(st),tt=st),s.bindTexture(B,Tt||dt[B]),Ft.type=B,Ft.texture=Tt)}function Rt(){const B=nt[tt];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ye(){try{s.compressedTexImage2D(...arguments)}catch(B){Ce("WebGLState:",B)}}function P(){try{s.compressedTexImage3D(...arguments)}catch(B){Ce("WebGLState:",B)}}function T(){try{s.texSubImage2D(...arguments)}catch(B){Ce("WebGLState:",B)}}function H(){try{s.texSubImage3D(...arguments)}catch(B){Ce("WebGLState:",B)}}function at(){try{s.compressedTexSubImage2D(...arguments)}catch(B){Ce("WebGLState:",B)}}function mt(){try{s.compressedTexSubImage3D(...arguments)}catch(B){Ce("WebGLState:",B)}}function bt(){try{s.texStorage2D(...arguments)}catch(B){Ce("WebGLState:",B)}}function Et(){try{s.texStorage3D(...arguments)}catch(B){Ce("WebGLState:",B)}}function et(){try{s.texImage2D(...arguments)}catch(B){Ce("WebGLState:",B)}}function lt(){try{s.texImage3D(...arguments)}catch(B){Ce("WebGLState:",B)}}function Ct(B){return u[B]!==void 0?u[B]:s.getParameter(B)}function Nt(B,Tt){u[B]!==Tt&&(s.pixelStorei(B,Tt),u[B]=Tt)}function wt(B){Lt.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Lt.copy(B))}function St(B){zt.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),zt.copy(B))}function oe(B,Tt){let st=c.get(Tt);st===void 0&&(st=new WeakMap,c.set(Tt,st));let Ft=st.get(B);Ft===void 0&&(Ft=s.getUniformBlockIndex(Tt,B.name),st.set(B,Ft))}function ue(B,Tt){const Ft=c.get(Tt).get(B);l.get(Tt)!==Ft&&(s.uniformBlockBinding(Tt,Ft,B.__bindingPointIndex),l.set(Tt,Ft))}function Ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,nt={},d={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,b=null,_=null,C=null,S=null,w=null,x=new ie(0,0,0),E=0,R=!1,I=null,L=null,N=null,k=null,F=null,Lt.set(0,0,s.canvas.width,s.canvas.height),zt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ct,disable:kt,bindFramebuffer:Ot,drawBuffers:Wt,useProgram:ye,setBlending:jt,setMaterial:ae,setFlipSided:Fe,setCullFace:Ne,setLineWidth:De,setPolygonOffset:V,setScissorTest:$e,activeTexture:ce,bindTexture:Ee,unbindTexture:Rt,compressedTexImage2D:Ye,compressedTexImage3D:P,texImage2D:et,texImage3D:lt,pixelStorei:Nt,getParameter:Ct,updateUBOMapping:oe,uniformBlockBinding:ue,texStorage2D:bt,texStorage3D:Et,texSubImage2D:T,texSubImage3D:H,compressedTexSubImage2D:at,compressedTexSubImage3D:mt,scissor:wt,viewport:St,reset:Ht}}function Kv(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u=new Set;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(P,T){return g?new OffscreenCanvas(P,T):so("canvas")}function p(P,T,H){let at=1;const mt=Ye(P);if((mt.width>H||mt.height>H)&&(at=H/Math.max(mt.width,mt.height)),at<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const bt=Math.floor(at*mt.width),Et=Math.floor(at*mt.height);d===void 0&&(d=M(bt,Et));const et=T?M(bt,Et):d;return et.width=bt,et.height=Et,et.getContext("2d").drawImage(P,0,0,bt,Et),re("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+bt+"x"+Et+")."),et}else return"data"in P&&re("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function m(P){return P.generateMipmaps}function v(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(P,T,H,at,mt,bt=!1){if(P!==null){if(s[P]!==void 0)return s[P];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Et;at&&(Et=t.get("EXT_texture_norm16"),Et||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===s.RED&&(H===s.FLOAT&&(et=s.R32F),H===s.HALF_FLOAT&&(et=s.R16F),H===s.UNSIGNED_BYTE&&(et=s.R8),H===s.UNSIGNED_SHORT&&Et&&(et=Et.R16_EXT),H===s.SHORT&&Et&&(et=Et.R16_SNORM_EXT)),T===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(et=s.R8UI),H===s.UNSIGNED_SHORT&&(et=s.R16UI),H===s.UNSIGNED_INT&&(et=s.R32UI),H===s.BYTE&&(et=s.R8I),H===s.SHORT&&(et=s.R16I),H===s.INT&&(et=s.R32I)),T===s.RG&&(H===s.FLOAT&&(et=s.RG32F),H===s.HALF_FLOAT&&(et=s.RG16F),H===s.UNSIGNED_BYTE&&(et=s.RG8),H===s.UNSIGNED_SHORT&&Et&&(et=Et.RG16_EXT),H===s.SHORT&&Et&&(et=Et.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(et=s.RG8UI),H===s.UNSIGNED_SHORT&&(et=s.RG16UI),H===s.UNSIGNED_INT&&(et=s.RG32UI),H===s.BYTE&&(et=s.RG8I),H===s.SHORT&&(et=s.RG16I),H===s.INT&&(et=s.RG32I)),T===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(et=s.RGB8UI),H===s.UNSIGNED_SHORT&&(et=s.RGB16UI),H===s.UNSIGNED_INT&&(et=s.RGB32UI),H===s.BYTE&&(et=s.RGB8I),H===s.SHORT&&(et=s.RGB16I),H===s.INT&&(et=s.RGB32I)),T===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),H===s.UNSIGNED_INT&&(et=s.RGBA32UI),H===s.BYTE&&(et=s.RGBA8I),H===s.SHORT&&(et=s.RGBA16I),H===s.INT&&(et=s.RGBA32I)),T===s.RGB&&(H===s.UNSIGNED_SHORT&&Et&&(et=Et.RGB16_EXT),H===s.SHORT&&Et&&(et=Et.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),T===s.RGBA){const lt=bt?io:we.getTransfer(mt);H===s.FLOAT&&(et=s.RGBA32F),H===s.HALF_FLOAT&&(et=s.RGBA16F),H===s.UNSIGNED_BYTE&&(et=lt===Be?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&Et&&(et=Et.RGBA16_EXT),H===s.SHORT&&Et&&(et=Et.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function C(P,T){let H;return P?T===null||T===vi||T===tr?H=s.DEPTH24_STENCIL8:T===si?H=s.DEPTH32F_STENCIL8:T===Qa&&(H=s.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vi||T===tr?H=s.DEPTH_COMPONENT24:T===si?H=s.DEPTH_COMPONENT32F:T===Qa&&(H=s.DEPTH_COMPONENT16),H}function S(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==vn&&P.minFilter!==Sn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function w(P){const T=P.target;T.removeEventListener("dispose",w),E(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function x(P){const T=P.target;T.removeEventListener("dispose",x),I(T)}function E(P){const T=n.get(P);if(T.__webglInit===void 0)return;const H=P.source,at=f.get(H);if(at){const mt=at[T.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&R(P),Object.keys(at).length===0&&f.delete(H)}n.remove(P)}function R(P){const T=n.get(P);s.deleteTexture(T.__webglTexture);const H=P.source,at=f.get(H);delete at[T.__cacheKey],r.memory.textures--}function I(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let mt=0;mt<T.__webglFramebuffer[at].length;mt++)s.deleteFramebuffer(T.__webglFramebuffer[at][mt]);else s.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)s.deleteFramebuffer(T.__webglFramebuffer[at]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const H=P.textures;for(let at=0,mt=H.length;at<mt;at++){const bt=n.get(H[at]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),r.memory.textures--),n.remove(H[at])}n.remove(P)}let L=0;function N(){L=0}function k(){return L}function F(P){L=P}function U(){const P=L;return P>=i.maxTextures&&re("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function z(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Y(P,T){const H=n.get(P);if(P.isVideoTexture&&Ee(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){const at=P.image;if(at===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(H,P,T);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+T)}function Q(P,T){const H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){kt(H,P,T);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+T)}function tt(P,T){const H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){kt(H,P,T);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+T)}function nt(P,T){const H=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&H.__version!==P.version){Ot(H,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+T)}const Mt={[ja]:s.REPEAT,[ii]:s.CLAMP_TO_EDGE,[kl]:s.MIRRORED_REPEAT},ut={[vn]:s.NEAREST,[Qf]:s.NEAREST_MIPMAP_NEAREST,[dr]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[Oo]:s.LINEAR_MIPMAP_NEAREST,[ms]:s.LINEAR_MIPMAP_LINEAR},Lt={[np]:s.NEVER,[op]:s.ALWAYS,[ip]:s.LESS,[Jc]:s.LEQUAL,[sp]:s.EQUAL,[jc]:s.GEQUAL,[ap]:s.GREATER,[rp]:s.NOTEQUAL};function zt(P,T){if(T.type===si&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Sn||T.magFilter===Oo||T.magFilter===dr||T.magFilter===ms||T.minFilter===Sn||T.minFilter===Oo||T.minFilter===dr||T.minFilter===ms)&&re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Mt[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Mt[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Mt[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ut[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ut[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==dr&&T.minFilter!==ms||T.type===si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function K(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",w));const at=T.source;let mt=f.get(at);mt===void 0&&(mt={},f.set(at,mt));const bt=z(T);if(bt!==P.__cacheKey){mt[bt]===void 0&&(mt[bt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,H=!0),mt[bt].usedTimes++;const Et=mt[P.__cacheKey];Et!==void 0&&(mt[P.__cacheKey].usedTimes--,Et.usedTimes===0&&R(T)),P.__cacheKey=bt,P.__webglTexture=mt[bt].texture}return H}function dt(P,T,H){return Math.floor(Math.floor(P/H)/T)}function ct(P,T,H,at){const bt=P.updateRanges;if(bt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,H,at,T.data);else{bt.sort((Nt,wt)=>Nt.start-wt.start);let Et=0;for(let Nt=1;Nt<bt.length;Nt++){const wt=bt[Et],St=bt[Nt],oe=wt.start+wt.count,ue=dt(St.start,T.width,4),Ht=dt(wt.start,T.width,4);St.start<=oe+1&&ue===Ht&&dt(St.start+St.count-1,T.width,4)===ue?wt.count=Math.max(wt.count,St.start+St.count-wt.start):(++Et,bt[Et]=St)}bt.length=Et+1;const et=e.getParameter(s.UNPACK_ROW_LENGTH),lt=e.getParameter(s.UNPACK_SKIP_PIXELS),Ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Nt=0,wt=bt.length;Nt<wt;Nt++){const St=bt[Nt],oe=Math.floor(St.start/4),ue=Math.ceil(St.count/4),Ht=oe%T.width,B=Math.floor(oe/T.width),Tt=ue,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,B),e.texSubImage2D(s.TEXTURE_2D,0,Ht,B,Tt,st,H,at,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct)}}function kt(P,T,H){let at=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=s.TEXTURE_3D);const mt=K(P,T),bt=T.source;e.bindTexture(at,P.__webglTexture,s.TEXTURE0+H);const Et=n.get(bt);if(bt.version!==Et.__version||mt===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const st=we.getPrimaries(we.workingColorSpace),Ft=T.colorSpace===Ri?null:we.getPrimaries(T.colorSpace),gt=T.colorSpace===Ri||st===Ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let lt=p(T.image,!1,i.maxTextureSize);lt=Rt(T,lt);const Ct=a.convert(T.format,T.colorSpace),Nt=a.convert(T.type);let wt=_(T.internalFormat,Ct,Nt,T.normalized,T.colorSpace,T.isVideoTexture);zt(at,T);let St;const oe=T.mipmaps,ue=T.isVideoTexture!==!0,Ht=Et.__version===void 0||mt===!0,B=bt.dataReady,Tt=S(T,lt);if(T.isDepthTexture)wt=C(T.format===gs,T.type),Ht&&(ue?e.texStorage2D(s.TEXTURE_2D,1,wt,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,wt,lt.width,lt.height,0,Ct,Nt,null));else if(T.isDataTexture)if(oe.length>0){ue&&Ht&&e.texStorage2D(s.TEXTURE_2D,Tt,wt,oe[0].width,oe[0].height);for(let st=0,Ft=oe.length;st<Ft;st++)St=oe[st],ue?B&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,St.width,St.height,Ct,Nt,St.data):e.texImage2D(s.TEXTURE_2D,st,wt,St.width,St.height,0,Ct,Nt,St.data);T.generateMipmaps=!1}else ue?(Ht&&e.texStorage2D(s.TEXTURE_2D,Tt,wt,lt.width,lt.height),B&&ct(T,lt,Ct,Nt)):e.texImage2D(s.TEXTURE_2D,0,wt,lt.width,lt.height,0,Ct,Nt,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ue&&Ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,wt,oe[0].width,oe[0].height,lt.depth);for(let st=0,Ft=oe.length;st<Ft;st++)if(St=oe[st],T.format!==ai)if(Ct!==null)if(ue){if(B)if(T.layerUpdates.size>0){const gt=mu(St.width,St.height,T.format,T.type);for(const pt of T.layerUpdates){const Kt=St.data.subarray(pt*gt/St.data.BYTES_PER_ELEMENT,(pt+1)*gt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,pt,St.width,St.height,1,Ct,Kt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,St.width,St.height,lt.depth,Ct,St.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,wt,St.width,St.height,lt.depth,0,St.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?B&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,St.width,St.height,lt.depth,Ct,Nt,St.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,wt,St.width,St.height,lt.depth,0,Ct,Nt,St.data)}else{ue&&Ht&&e.texStorage2D(s.TEXTURE_2D,Tt,wt,oe[0].width,oe[0].height);for(let st=0,Ft=oe.length;st<Ft;st++)St=oe[st],T.format!==ai?Ct!==null?ue?B&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,St.width,St.height,Ct,St.data):e.compressedTexImage2D(s.TEXTURE_2D,st,wt,St.width,St.height,0,St.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?B&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,St.width,St.height,Ct,Nt,St.data):e.texImage2D(s.TEXTURE_2D,st,wt,St.width,St.height,0,Ct,Nt,St.data)}else if(T.isDataArrayTexture)if(ue){if(Ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,wt,lt.width,lt.height,lt.depth),B)if(T.layerUpdates.size>0){const st=mu(lt.width,lt.height,T.format,T.type);for(const Ft of T.layerUpdates){const gt=lt.data.subarray(Ft*st/lt.data.BYTES_PER_ELEMENT,(Ft+1)*st/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ft,lt.width,lt.height,1,Ct,Nt,gt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Nt,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,wt,lt.width,lt.height,lt.depth,0,Ct,Nt,lt.data);else if(T.isData3DTexture)ue?(Ht&&e.texStorage3D(s.TEXTURE_3D,Tt,wt,lt.width,lt.height,lt.depth),B&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Nt,lt.data)):e.texImage3D(s.TEXTURE_3D,0,wt,lt.width,lt.height,lt.depth,0,Ct,Nt,lt.data);else if(T.isFramebufferTexture){if(Ht)if(ue)e.texStorage2D(s.TEXTURE_2D,Tt,wt,lt.width,lt.height);else{let st=lt.width,Ft=lt.height;for(let gt=0;gt<Tt;gt++)e.texImage2D(s.TEXTURE_2D,gt,wt,st,Ft,0,Ct,Nt,null),st>>=1,Ft>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){const st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),lt.parentNode!==st){st.appendChild(lt),u.add(T),st.onpaint=de=>{const Ze=de.changedElements;for(const Ae of u)Ze.includes(Ae.image)&&(Ae.needsUpdate=!0)},st.requestPaint();return}const Ft=0,gt=s.RGBA,pt=s.RGBA,Kt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,Ft,gt,pt,Kt,lt),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ue&&Ht){const st=Ye(oe[0]);e.texStorage2D(s.TEXTURE_2D,Tt,wt,st.width,st.height)}for(let st=0,Ft=oe.length;st<Ft;st++)St=oe[st],ue?B&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Ct,Nt,St):e.texImage2D(s.TEXTURE_2D,st,wt,Ct,Nt,St);T.generateMipmaps=!1}else if(ue){if(Ht){const st=Ye(lt);e.texStorage2D(s.TEXTURE_2D,Tt,wt,st.width,st.height)}B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,Nt,lt)}else e.texImage2D(s.TEXTURE_2D,0,wt,Ct,Nt,lt);m(T)&&v(at),Et.__version=bt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ot(P,T,H){if(T.image.length!==6)return;const at=K(P,T),mt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);const bt=n.get(mt);if(mt.version!==bt.__version||at===!0){e.activeTexture(s.TEXTURE0+H);const Et=we.getPrimaries(we.workingColorSpace),et=T.colorSpace===Ri?null:we.getPrimaries(T.colorSpace),lt=T.colorSpace===Ri||Et===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);const Ct=T.isCompressedTexture||T.image[0].isCompressedTexture,Nt=T.image[0]&&T.image[0].isDataTexture,wt=[];for(let pt=0;pt<6;pt++)!Ct&&!Nt?wt[pt]=p(T.image[pt],!0,i.maxCubemapSize):wt[pt]=Nt?T.image[pt].image:T.image[pt],wt[pt]=Rt(T,wt[pt]);const St=wt[0],oe=a.convert(T.format,T.colorSpace),ue=a.convert(T.type),Ht=_(T.internalFormat,oe,ue,T.normalized,T.colorSpace),B=T.isVideoTexture!==!0,Tt=bt.__version===void 0||at===!0,st=mt.dataReady;let Ft=S(T,St);zt(s.TEXTURE_CUBE_MAP,T);let gt;if(Ct){B&&Tt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,Ht,St.width,St.height);for(let pt=0;pt<6;pt++){gt=wt[pt].mipmaps;for(let Kt=0;Kt<gt.length;Kt++){const de=gt[Kt];T.format!==ai?oe!==null?B?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Kt,0,0,de.width,de.height,oe,de.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Kt,Ht,de.width,de.height,0,de.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Kt,0,0,de.width,de.height,oe,ue,de.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Kt,Ht,de.width,de.height,0,oe,ue,de.data)}}}else{if(gt=T.mipmaps,B&&Tt){gt.length>0&&Ft++;const pt=Ye(wt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,Ht,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(Nt){B?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,wt[pt].width,wt[pt].height,oe,ue,wt[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Ht,wt[pt].width,wt[pt].height,0,oe,ue,wt[pt].data);for(let Kt=0;Kt<gt.length;Kt++){const Ze=gt[Kt].image[pt].image;B?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Kt+1,0,0,Ze.width,Ze.height,oe,ue,Ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Kt+1,Ht,Ze.width,Ze.height,0,oe,ue,Ze.data)}}else{B?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,oe,ue,wt[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Ht,oe,ue,wt[pt]);for(let Kt=0;Kt<gt.length;Kt++){const de=gt[Kt];B?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Kt+1,0,0,oe,ue,de.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Kt+1,Ht,oe,ue,de.image[pt])}}}m(T)&&v(s.TEXTURE_CUBE_MAP),bt.__version=mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Wt(P,T,H,at,mt,bt){const Et=a.convert(H.format,H.colorSpace),et=a.convert(H.type),lt=_(H.internalFormat,Et,et,H.normalized,H.colorSpace),Ct=n.get(T),Nt=n.get(H);if(Nt.__renderTarget=T,!Ct.__hasExternalTextures){const wt=Math.max(1,T.width>>bt),St=Math.max(1,T.height>>bt);mt===s.TEXTURE_3D||mt===s.TEXTURE_2D_ARRAY?e.texImage3D(mt,bt,lt,wt,St,T.depth,0,Et,et,null):e.texImage2D(mt,bt,lt,wt,St,0,Et,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ce(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,mt,Nt.__webglTexture,0,$e(T)):(mt===s.TEXTURE_2D||mt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,mt,Nt.__webglTexture,bt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(P,T,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const at=T.depthTexture,mt=at&&at.isDepthTexture?at.type:null,bt=C(T.stencilBuffer,mt),Et=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ce(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$e(T),bt,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,$e(T),bt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,bt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Et,s.RENDERBUFFER,P)}else{const at=T.textures;for(let mt=0;mt<at.length;mt++){const bt=at[mt],Et=a.convert(bt.format,bt.colorSpace),et=a.convert(bt.type),lt=_(bt.internalFormat,Et,et,bt.normalized,bt.colorSpace);ce(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$e(T),lt,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,$e(T),lt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,lt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function te(P,T,H){const at=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=n.get(T.depthTexture);if(mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),at){if(mt.__webglInit===void 0&&(mt.__webglInit=!0,T.depthTexture.addEventListener("dispose",w)),mt.__webglTexture===void 0){mt.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,mt.__webglTexture),zt(s.TEXTURE_CUBE_MAP,T.depthTexture);const Ct=a.convert(T.depthTexture.format),Nt=a.convert(T.depthTexture.type);let wt;T.depthTexture.format===Bi?wt=s.DEPTH_COMPONENT24:T.depthTexture.format===gs&&(wt=s.DEPTH24_STENCIL8);for(let St=0;St<6;St++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,wt,T.width,T.height,0,Ct,Nt,null)}}else Y(T.depthTexture,0);const bt=mt.__webglTexture,Et=$e(T),et=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,lt=T.depthTexture.format===gs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Bi)ce(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,et,bt,0,Et):s.framebufferTexture2D(s.FRAMEBUFFER,lt,et,bt,0);else if(T.depthTexture.format===gs)ce(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,et,bt,0,Et):s.framebufferTexture2D(s.FRAMEBUFFER,lt,et,bt,0);else throw new Error("Unknown depthTexture format")}function _e(P){const T=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const at=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),at){const mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,at.removeEventListener("dispose",mt)};at.addEventListener("dispose",mt),T.__depthDisposeCallback=mt}T.__boundDepthTexture=at}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let at=0;at<6;at++)te(T.__webglFramebuffer[at],P,at);else{const at=P.texture.mipmaps;at&&at.length>0?te(T.__webglFramebuffer[0],P,0):te(T.__webglFramebuffer,P,0)}else if(H){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]===void 0)T.__webglDepthbuffer[at]=s.createRenderbuffer(),ye(T.__webglDepthbuffer[at],P,!1);else{const mt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=T.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,bt)}}else{const at=P.texture.mipmaps;if(at&&at.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ye(T.__webglDepthbuffer,P,!1);else{const mt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,bt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function jt(P,T,H){const at=n.get(P);T!==void 0&&Wt(at.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&_e(P)}function ae(P){const T=P.texture,H=n.get(P),at=n.get(T);P.addEventListener("dispose",x);const mt=P.textures,bt=P.isWebGLCubeRenderTarget===!0,Et=mt.length>1;if(Et||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=T.version,r.memory.textures++),bt){H.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[et]=[];for(let lt=0;lt<T.mipmaps.length;lt++)H.__webglFramebuffer[et][lt]=s.createFramebuffer()}else H.__webglFramebuffer[et]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)H.__webglFramebuffer[et]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Et)for(let et=0,lt=mt.length;et<lt;et++){const Ct=n.get(mt[et]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&ce(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let et=0;et<mt.length;et++){const lt=mt[et];H.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[et]);const Ct=a.convert(lt.format,lt.colorSpace),Nt=a.convert(lt.type),wt=_(lt.internalFormat,Ct,Nt,lt.normalized,lt.colorSpace,P.isXRRenderTarget===!0),St=$e(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,St,wt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,H.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ye(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(bt){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),zt(s.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps&&T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)Wt(H.__webglFramebuffer[et][lt],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt);else Wt(H.__webglFramebuffer[et],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);m(T)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let et=0,lt=mt.length;et<lt;et++){const Ct=mt[et],Nt=n.get(Ct);let wt=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(wt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(wt,Nt.__webglTexture),zt(wt,Ct),Wt(H.__webglFramebuffer,P,Ct,s.COLOR_ATTACHMENT0+et,wt,0),m(Ct)&&v(wt)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,at.__webglTexture),zt(et,T),T.mipmaps&&T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)Wt(H.__webglFramebuffer[lt],P,T,s.COLOR_ATTACHMENT0,et,lt);else Wt(H.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,et,0);m(T)&&v(et),e.unbindTexture()}P.depthBuffer&&_e(P)}function Fe(P){const T=P.textures;for(let H=0,at=T.length;H<at;H++){const mt=T[H];if(m(mt)){const bt=b(P),Et=n.get(mt).__webglTexture;e.bindTexture(bt,Et),v(bt),e.unbindTexture()}}}const Ne=[],De=[];function V(P){if(P.samples>0){if(ce(P)===!1){const T=P.textures,H=P.width,at=P.height;let mt=s.COLOR_BUFFER_BIT;const bt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=n.get(P),et=T.length>1;if(et)for(let Ct=0;Ct<T.length;Ct++)e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);const lt=P.texture.mipmaps;lt&&lt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ct=0;Ct<T.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Et.__webglColorRenderbuffer[Ct]);const Nt=n.get(T[Ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Nt,0)}s.blitFramebuffer(0,0,H,at,0,0,H,at,mt,s.NEAREST),l===!0&&(Ne.length=0,De.length=0,Ne.push(s.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ne.push(bt),De.push(bt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,De)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let Ct=0;Ct<T.length;Ct++){e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,Et.__webglColorRenderbuffer[Ct]);const Nt=n.get(T[Ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,Nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function $e(P){return Math.min(i.maxSamples,P.samples)}function ce(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ee(P){const T=r.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Rt(P,T){const H=P.colorSpace,at=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==no&&H!==Ri&&(we.getTransfer(H)===Be?(at!==ai||mt!==Gn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ce("WebGLTextures: Unsupported texture color space:",H)),T}function Ye(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.getTextureUnits=k,this.setTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=Q,this.setTexture3D=tt,this.setTextureCube=nt,this.rebindTextures=jt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=ce,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Jv(s,t){function e(n,i=Ri){let a;const r=we.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===Xc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ld)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===cd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===rd)return s.BYTE;if(n===od)return s.SHORT;if(n===Qa)return s.UNSIGNED_SHORT;if(n===Wc)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===si)return s.FLOAT;if(n===kn)return s.HALF_FLOAT;if(n===hd)return s.ALPHA;if(n===ud)return s.RGB;if(n===ai)return s.RGBA;if(n===Bi)return s.DEPTH_COMPONENT;if(n===gs)return s.DEPTH_STENCIL;if(n===Yc)return s.RED;if(n===$c)return s.RED_INTEGER;if(n===bs)return s.RG;if(n===Zc)return s.RG_INTEGER;if(n===Kc)return s.RGBA_INTEGER;if(n===Wr||n===Xr||n===qr||n===Yr)if(r===Be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Wr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Wr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Wl||n===Xl||n===ql)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Hl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===$l||n===Zl||n===Kl||n===Jl||n===Qr||n===jl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Yl||n===$l)return r===Be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Zl)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return a.COMPRESSED_R11_EAC;if(n===Jl)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Qr)return a.COMPRESSED_RG11_EAC;if(n===jl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===ac||n===rc||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Ql)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===pc||n===mc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===fc)return r===Be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===xc||n===to||n===vc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===gc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`;class t_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Td(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new cn({vertexShader:jv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e_ extends ws{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",p=new t_,m={},v=e.getContextAttributes();let b=null,_=null;const C=[],S=[],w=new At;let x=null;const E=new Fn;E.viewport=new Ke;const R=new Fn;R.viewport=new Ke;const I=[E,R],L=new c0;let N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let dt=C[K];return dt===void 0&&(dt=new Yo,C[K]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(K){let dt=C[K];return dt===void 0&&(dt=new Yo,C[K]=dt),dt.getGripSpace()},this.getHand=function(K){let dt=C[K];return dt===void 0&&(dt=new Yo,C[K]=dt),dt.getHandSpace()};function F(K){const dt=S.indexOf(K.inputSource);if(dt===-1)return;const ct=C[dt];ct!==void 0&&(ct.update(K.inputSource,K.frame,c||r),ct.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",z);for(let K=0;K<C.length;K++){const dt=S[K];dt!==null&&(S[K]=null,C[K].disconnect(dt))}N=null,k=null,p.reset();for(const K in m)delete m[K];t.setRenderTarget(b),f=null,d=null,u=null,i=null,_=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",U),i.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(w),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,kt=null,Ot=null;v.depth&&(Ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=v.stencil?gs:Bi,kt=v.stencil?tr:vi);const Wt={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Wt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Bn(d.textureWidth,d.textureHeight,{format:ai,type:Gn,depthTexture:new aa(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,e,ct),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Bn(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(K){for(let dt=0;dt<K.removed.length;dt++){const ct=K.removed[dt],kt=S.indexOf(ct);kt>=0&&(S[kt]=null,C[kt].disconnect(ct))}for(let dt=0;dt<K.added.length;dt++){const ct=K.added[dt];let kt=S.indexOf(ct);if(kt===-1){for(let Wt=0;Wt<C.length;Wt++)if(Wt>=S.length){S.push(ct),kt=Wt;break}else if(S[Wt]===null){S[Wt]=ct,kt=Wt;break}if(kt===-1)break}const Ot=C[kt];Ot&&Ot.connect(ct)}}const Y=new D,Q=new D;function tt(K,dt,ct){Y.setFromMatrixPosition(dt.matrixWorld),Q.setFromMatrixPosition(ct.matrixWorld);const kt=Y.distanceTo(Q),Ot=dt.projectionMatrix.elements,Wt=ct.projectionMatrix.elements,ye=Ot[14]/(Ot[10]-1),te=Ot[14]/(Ot[10]+1),_e=(Ot[9]+1)/Ot[5],jt=(Ot[9]-1)/Ot[5],ae=(Ot[8]-1)/Ot[0],Fe=(Wt[8]+1)/Wt[0],Ne=ye*ae,De=ye*Fe,V=kt/(-ae+Fe),$e=V*-ae;if(dt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX($e),K.translateZ(V),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ot[10]===-1)K.projectionMatrix.copy(dt.projectionMatrix),K.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{const ce=ye+V,Ee=te+V,Rt=Ne-$e,Ye=De+(kt-$e),P=_e*te/Ee*ce,T=jt*te/Ee*ce;K.projectionMatrix.makePerspective(Rt,Ye,P,T,ce,Ee),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function nt(K,dt){dt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(dt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let dt=K.near,ct=K.far;p.texture!==null&&(p.depthNear>0&&(dt=p.depthNear),p.depthFar>0&&(ct=p.depthFar)),L.near=R.near=E.near=dt,L.far=R.far=E.far=ct,(N!==L.near||k!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,k=L.far),L.layers.mask=K.layers.mask|6,E.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;const kt=K.parent,Ot=L.cameras;nt(L,kt);for(let Wt=0;Wt<Ot.length;Wt++)nt(Ot[Wt],kt);Ot.length===2?tt(L,E,R):L.projectionMatrix.copy(E.projectionMatrix),Mt(K,L,kt)};function Mt(K,dt,ct){ct===null?K.matrix.copy(dt.matrixWorld):(K.matrix.copy(ct.matrixWorld),K.matrix.invert(),K.matrix.multiply(dt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(dt.projectionMatrix),K.projectionMatrixInverse.copy(dt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ro*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(K){return m[K]};let ut=null;function Lt(K,dt){if(h=dt.getViewerPose(c||r),g=dt,h!==null){const ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let kt=!1;ct.length!==L.cameras.length&&(L.cameras.length=0,kt=!0);for(let te=0;te<ct.length;te++){const _e=ct[te];let jt=null;if(f!==null)jt=f.getViewport(_e);else{const Fe=u.getViewSubImage(d,_e);jt=Fe.viewport,te===0&&(t.setRenderTargetTextures(_,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(_))}let ae=I[te];ae===void 0&&(ae=new Fn,ae.layers.enable(te),ae.viewport=new Ke,I[te]=ae),ae.matrix.fromArray(_e.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(_e.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(jt.x,jt.y,jt.width,jt.height),te===0&&(L.matrix.copy(ae.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),kt===!0&&L.cameras.push(ae)}const Ot=i.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&M){u=n.getBinding();const te=u.getDepthInformation(ct[0]);te&&te.isValid&&te.texture&&p.init(te,i.renderState)}if(Ot&&Ot.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let te=0;te<ct.length;te++){const _e=ct[te].camera;if(_e){let jt=m[_e];jt||(jt=new Td,m[_e]=jt);const ae=u.getCameraImage(_e);jt.sourceTexture=ae}}}}for(let ct=0;ct<C.length;ct++){const kt=S[ct],Ot=C[ct];kt!==null&&Ot!==void 0&&Ot.update(kt,dt,c||r)}ut&&ut(K,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}const zt=new Id;zt.setAnimationLoop(Lt),this.setAnimationLoop=function(K){ut=K},this.dispose=function(){}}}const n_=new Re,zd=new xe;zd.set(-1,0,0,0,1,0,0,0,1);function i_(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ad(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(p,m):m.isMeshLambertMaterial?(a(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(p,m),u(p,m)):m.isMeshPhongMaterial?(a(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(a(p,m),g(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),M(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Pn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Pn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),b=v.envMap,_=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(zd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function s_(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){const _=b.program;n.uniformBlockBinding(v,_)}function c(v,b){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",p));const C=b.program;n.updateUBOMapping(v,C);const S=t.render.frame;a[v.id]!==S&&(d(v),a[v.id]=S)}function h(v){const b=u();v.__bindingPointIndex=b;const _=s.createBuffer(),C=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,C,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,_),_}function u(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return Ce("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const b=i[v.id],_=v.uniforms,C=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,w=_.length;S<w;S++){const x=Array.isArray(_[S])?_[S]:[_[S]];for(let E=0,R=x.length;E<R;E++){const I=x[E];if(f(I,S,E,C)===!0){const L=I.__offset,N=Array.isArray(I.value)?I.value:[I.value];let k=0;for(let F=0;F<N.length;F++){const U=N[F],z=M(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,L+k,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):ArrayBuffer.isView(U)?I.__data.set(new U.constructor(U.buffer,U.byteOffset,I.__data.length)):(U.toArray(I.__data,k),k+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,b,_,C){const S=v.value,w=b+"_"+_;if(C[w]===void 0)return typeof S=="number"||typeof S=="boolean"?C[w]=S:ArrayBuffer.isView(S)?C[w]=S.slice():C[w]=S.clone(),!0;{const x=C[w];if(typeof S=="number"||typeof S=="boolean"){if(x!==S)return C[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(x.equals(S)===!1)return x.copy(S),!0}}return!1}function g(v){const b=v.uniforms;let _=0;const C=16;for(let w=0,x=b.length;w<x;w++){const E=Array.isArray(b[w])?b[w]:[b[w]];for(let R=0,I=E.length;R<I;R++){const L=E[R],N=Array.isArray(L.value)?L.value:[L.value];for(let k=0,F=N.length;k<F;k++){const U=N[k],z=M(U),Y=_%C,Q=Y%z.boundary,tt=Y+Q;_+=Q,tt!==0&&C-tt<z.storage&&(_+=C-tt),L.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=z.storage}}}const S=_%C;return S>0&&(_+=C-S),v.__size=_,v.__cache={},this}function M(v){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):re("WebGLRenderer: Unsupported uniform value type.",v),b}function p(v){const b=v.target;b.removeEventListener("dispose",p);const _=r.indexOf(b.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete a[b.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);r=[],i={},a={}}return{bind:l,update:c,dispose:m}}const a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let hi=null;function r_(){return hi===null&&(hi=new yd(a_,16,16,bs,kn),hi.name="DFG_LUT",hi.minFilter=Sn,hi.magFilter=Sn,hi.wrapS=ii,hi.wrapT=ii,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}class o_{constructor(t={}){const{canvas:e=cp(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Gn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const M=f,p=new Set([Kc,Zc,$c]),m=new Set([Gn,vi,Qa,tr,Xc,qc]),v=new Uint32Array(4),b=new Int32Array(4),_=new D;let C=null,S=null;const w=[],x=[];let E=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,L=null;this._outputColorSpace=ln;let N=0,k=0,F=null,U=-1,z=null;const Y=new Ke,Q=new Ke;let tt=null;const nt=new ie(0);let Mt=0,ut=e.width,Lt=e.height,zt=1,K=null,dt=null;const ct=new Ke(0,0,ut,Lt),kt=new Ke(0,0,ut,Lt);let Ot=!1;const Wt=new eh;let ye=!1,te=!1;const _e=new Re,jt=new D,ae=new Ke,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function De(){return F===null?zt:1}let V=n;function $e(A,G){return e.getContext(A,G)}try{const A={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nc}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",de,!1),V===null){const G="webgl2";if(V=$e(G,A),V===null)throw $e(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw Ce("WebGLRenderer: "+A.message),A}let ce,Ee,Rt,Ye,P,T,H,at,mt,bt,Et,et,lt,Ct,Nt,wt,St,oe,ue,Ht,B,Tt,st;function Ft(){ce=new rx(V),ce.init(),B=new Jv(V,ce),Ee=new jg(V,ce,t,B),Rt=new Zv(V,ce),Ee.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),Ye=new cx(V),P=new Fv,T=new Kv(V,ce,Rt,P,Ee,B,Ye),H=new ax(R),at=new f0(V),Tt=new Kg(V,at),mt=new ox(V,at,Ye,Tt),bt=new ux(V,mt,at,Tt,Ye),oe=new hx(V,Ee,T),Nt=new Qg(P),Et=new Uv(R,H,ce,Ee,Tt,Nt),et=new i_(R,P),lt=new Bv,Ct=new Hv(ce),St=new Zg(R,H,Rt,bt,g,l),wt=new $v(R,bt,Ee),st=new s_(V,Ye,Ee,Rt),ue=new Jg(V,ce,Ye),Ht=new lx(V,ce,Ye),Ye.programs=Et.programs,R.capabilities=Ee,R.extensions=ce,R.properties=P,R.renderLists=lt,R.shadowMap=wt,R.state=Rt,R.info=Ye}Ft(),M!==Gn&&(E=new fx(M,e.width,e.height,i,a));const gt=new e_(R,V);this.xr=gt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const A=ce.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ce.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return zt},this.setPixelRatio=function(A){A!==void 0&&(zt=A,this.setSize(ut,Lt,!1))},this.getSize=function(A){return A.set(ut,Lt)},this.setSize=function(A,G,$=!0){if(gt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=A,Lt=G,e.width=Math.floor(A*zt),e.height=Math.floor(G*zt),$===!0&&(e.style.width=A+"px",e.style.height=G+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(ut*zt,Lt*zt).floor()},this.setDrawingBufferSize=function(A,G,$){ut=A,Lt=G,zt=$,e.width=Math.floor(A*$),e.height=Math.floor(G*$),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(M===Gn){Ce("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){re("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(ct)},this.setViewport=function(A,G,$,X){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,G,$,X),Rt.viewport(Y.copy(ct).multiplyScalar(zt).round())},this.getScissor=function(A){return A.copy(kt)},this.setScissor=function(A,G,$,X){A.isVector4?kt.set(A.x,A.y,A.z,A.w):kt.set(A,G,$,X),Rt.scissor(Q.copy(kt).multiplyScalar(zt).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(A){Rt.setScissorTest(Ot=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){dt=A},this.getClearColor=function(A){return A.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,$=!0){let X=0;if(A){let q=!1;if(F!==null){const It=F.texture.format;q=p.has(It)}if(q){const It=F.texture.type,Bt=m.has(It),Pt=St.getClearColor(),Xt=St.getClearAlpha(),$t=Pt.r,he=Pt.g,ge=Pt.b;Bt?(v[0]=$t,v[1]=he,v[2]=ge,v[3]=Xt,V.clearBufferuiv(V.COLOR,0,v)):(b[0]=$t,b[1]=he,b[2]=ge,b[3]=Xt,V.clearBufferiv(V.COLOR,0,b))}else X|=V.COLOR_BUFFER_BIT}G&&(X|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&V.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",de,!1),St.dispose(),lt.dispose(),Ct.dispose(),P.dispose(),H.dispose(),bt.dispose(),Tt.dispose(),st.dispose(),Et.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Cs),gt.removeEventListener("sessionend",cr),Zn.stop()};function pt(A){A.preventDefault(),ao("WebGLRenderer: Context Lost."),I=!0}function Kt(){ao("WebGLRenderer: Context Restored."),I=!1;const A=Ye.autoReset,G=wt.enabled,$=wt.autoUpdate,X=wt.needsUpdate,q=wt.type;Ft(),Ye.autoReset=A,wt.enabled=G,wt.autoUpdate=$,wt.needsUpdate=X,wt.type=q}function de(A){Ce("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ze(A){const G=A.target;G.removeEventListener("dispose",Ze),Ae(G)}function Ae(A){dn(A),P.remove(A)}function dn(A){const G=P.get(A).programs;G!==void 0&&(G.forEach(function($){Et.releaseProgram($)}),A.isShaderMaterial&&Et.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,$,X,q,It){G===null&&(G=Fe);const Bt=q.isMesh&&q.matrixWorld.determinant()<0,Pt=Ge(A,G,$,X,q);Rt.setMaterial(X,Bt);let Xt=$.index,$t=1;if(X.wireframe===!0){if(Xt=mt.getWireframeAttribute($),Xt===void 0)return;$t=2}const he=$.drawRange,ge=$.attributes.position;let Zt=he.start*$t,Z=(he.start+he.count)*$t;It!==null&&(Zt=Math.max(Zt,It.start*$t),Z=Math.min(Z,(It.start+It.count)*$t)),Xt!==null?(Zt=Math.max(Zt,0),Z=Math.min(Z,Xt.count)):ge!=null&&(Zt=Math.max(Zt,0),Z=Math.min(Z,ge.count));const j=Z-Zt;if(j<0||j===1/0)return;Tt.setup(q,X,Pt,$,Xt);let J,W=ue;if(Xt!==null&&(J=at.get(Xt),W=Ht,W.setIndex(J)),q.isMesh)X.wireframe===!0?(Rt.setLineWidth(X.wireframeLinewidth*De()),W.setMode(V.LINES)):W.setMode(V.TRIANGLES);else if(q.isLine){let vt=X.linewidth;vt===void 0&&(vt=1),Rt.setLineWidth(vt*De()),q.isLineSegments?W.setMode(V.LINES):q.isLineLoop?W.setMode(V.LINE_LOOP):W.setMode(V.LINE_STRIP)}else q.isPoints?W.setMode(V.POINTS):q.isSprite&&W.setMode(V.TRIANGLES);if(q.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))W.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const vt=q._multiDrawStarts,O=q._multiDrawCounts,xt=q._multiDrawCount,ft=Xt?at.get(Xt).bytesPerElement:1,ht=P.get(X).currentProgram.getUniforms();for(let _t=0;_t<xt;_t++)ht.setValue(V,"_gl_DrawID",_t),W.render(vt[_t]/ft,O[_t])}else if(q.isInstancedMesh)W.renderInstances(Zt,j,q.count);else if($.isInstancedBufferGeometry){const vt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,O=Math.min($.instanceCount,vt);W.renderInstances(Zt,j,O)}else W.render(Zt,j)};function rn(A,G,$){A.transparent===!0&&A.side===fi&&A.forceSinglePass===!1?(A.side=Pn,A.needsUpdate=!0,Gi(A,G,$),A.side=Ni,A.needsUpdate=!0,Gi(A,G,$),A.side=fi):Gi(A,G,$)}this.compile=function(A,G,$=null){$===null&&($=A),S=Ct.get($),S.init(G),x.push(S),$.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),A!==$&&A.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights();const X=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const It=q.material;if(It)if(Array.isArray(It))for(let Bt=0;Bt<It.length;Bt++){const Pt=It[Bt];rn(Pt,$,q),X.add(Pt)}else rn(It,$,q),X.add(It)}),S=x.pop(),X},this.compileAsync=function(A,G,$=null){const X=this.compile(A,G,$);return new Promise(q=>{function It(){if(X.forEach(function(Bt){P.get(Bt).currentProgram.isReady()&&X.delete(Bt)}),X.size===0){q(A);return}setTimeout(It,10)}ce.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Vi=null;function oi(A){Vi&&Vi(A)}function Cs(){Zn.stop()}function cr(){Zn.start()}const Zn=new Id;Zn.setAnimationLoop(oi),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(A){Vi=A,gt.setAnimationLoop(A),A===null?Zn.stop():Zn.start()},gt.addEventListener("sessionstart",Cs),gt.addEventListener("sessionend",cr),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,G);const $=gt.enabled===!0&&gt.isPresenting===!0,X=E!==null&&(F===null||$)&&E.begin(R,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(G),G=gt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,G,F),S=Ct.get(A,x.length),S.init(G),S.state.textureUnits=T.getTextureUnits(),x.push(S),_e.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Wt.setFromProjectionMatrix(_e,mi,G.reversedDepth),te=this.localClippingEnabled,ye=Nt.init(this.clippingPlanes,te),C=lt.get(A,w.length),C.init(),w.push(C),gt.enabled===!0&&gt.isPresenting===!0){const Bt=R.xr.getDepthSensingMesh();Bt!==null&&Rs(Bt,G,-1/0,R.sortObjects)}Rs(A,G,0,R.sortObjects),C.finish(),R.sortObjects===!0&&C.sort(K,dt),Ne=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Ne&&St.addToRenderList(C,A),this.info.render.frame++,ye===!0&&Nt.beginShadows();const q=S.state.shadowsArray;if(wt.render(q,A,G),ye===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(X&&E.hasRenderPass())===!1){const Bt=C.opaque,Pt=C.transmissive;if(S.setupLights(),G.isArrayCamera){const Xt=G.cameras;if(Pt.length>0)for(let $t=0,he=Xt.length;$t<he;$t++){const ge=Xt[$t];hr(Bt,Pt,A,ge)}Ne&&St.render(A);for(let $t=0,he=Xt.length;$t<he;$t++){const ge=Xt[$t];Ps(C,A,ge,ge.viewport)}}else Pt.length>0&&hr(Bt,Pt,A,G),Ne&&St.render(A),Ps(C,A,G)}F!==null&&k===0&&(T.updateMultisampleRenderTarget(F),T.updateRenderTargetMipmap(F)),X&&E.end(R),A.isScene===!0&&A.onAfterRender(R,A,G),Tt.resetDefaultState(),U=-1,z=null,x.pop(),x.length>0?(S=x[x.length-1],T.setTextureUnits(S.state.textureUnits),ye===!0&&Nt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?C=w[w.length-1]:C=null,L!==null&&L.renderEnd()};function Rs(A,G,$,X){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLightProbeGrid)S.pushLightProbeGrid(A);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Wt.intersectsSprite(A)){X&&ae.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_e);const Bt=bt.update(A),Pt=A.material;Pt.visible&&C.push(A,Bt,Pt,$,ae.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Wt.intersectsObject(A))){const Bt=bt.update(A),Pt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ae.copy(A.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),ae.copy(Bt.boundingSphere.center)),ae.applyMatrix4(A.matrixWorld).applyMatrix4(_e)),Array.isArray(Pt)){const Xt=Bt.groups;for(let $t=0,he=Xt.length;$t<he;$t++){const ge=Xt[$t],Zt=Pt[ge.materialIndex];Zt&&Zt.visible&&C.push(A,Bt,Zt,$,ae.z,ge)}}else Pt.visible&&C.push(A,Bt,Pt,$,ae.z,null)}}const It=A.children;for(let Bt=0,Pt=It.length;Bt<Pt;Bt++)Rs(It[Bt],G,$,X)}function Ps(A,G,$,X){const{opaque:q,transmissive:It,transparent:Bt}=A;S.setupLightsView($),ye===!0&&Nt.setGlobalState(R.clippingPlanes,$),X&&Rt.viewport(Y.copy(X)),q.length>0&&is(q,G,$),It.length>0&&is(It,G,$),Bt.length>0&&is(Bt,G,$),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function hr(A,G,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){const Zt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new Bn(1,1,{generateMipmaps:!0,type:Zt?kn:Gn,minFilter:ms,samples:Math.max(4,Ee.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace})}const It=S.state.transmissionRenderTarget[X.id],Bt=X.viewport||Y;It.setSize(Bt.z*R.transmissionResolutionScale,Bt.w*R.transmissionResolutionScale);const Pt=R.getRenderTarget(),Xt=R.getActiveCubeFace(),$t=R.getActiveMipmapLevel();R.setRenderTarget(It),R.getClearColor(nt),Mt=R.getClearAlpha(),Mt<1&&R.setClearColor(16777215,.5),R.clear(),Ne&&St.render($);const he=R.toneMapping;R.toneMapping=xi;const ge=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),ye===!0&&Nt.setGlobalState(R.clippingPlanes,X),is(A,$,X),T.updateMultisampleRenderTarget(It),T.updateRenderTargetMipmap(It),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Z=0,j=G.length;Z<j;Z++){const J=G[Z],{object:W,geometry:vt,material:O,group:xt}=J;if(O.side===fi&&W.layers.test(X.layers)){const ft=O.side;O.side=Pn,O.needsUpdate=!0,Kn(W,$,X,vt,O,xt),O.side=ft,O.needsUpdate=!0,Zt=!0}}Zt===!0&&(T.updateMultisampleRenderTarget(It),T.updateRenderTargetMipmap(It))}R.setRenderTarget(Pt,Xt,$t),R.setClearColor(nt,Mt),ge!==void 0&&(X.viewport=ge),R.toneMapping=he}function is(A,G,$){const X=G.isScene===!0?G.overrideMaterial:null;for(let q=0,It=A.length;q<It;q++){const Bt=A[q],{object:Pt,geometry:Xt,group:$t}=Bt;let he=Bt.material;he.allowOverride===!0&&X!==null&&(he=X),Pt.layers.test($.layers)&&Kn(Pt,G,$,Xt,he,$t)}}function Kn(A,G,$,X,q,It){A.onBeforeRender(R,G,$,X,q,It),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(R,G,$,X,A,It),q.transparent===!0&&q.side===fi&&q.forceSinglePass===!1?(q.side=Pn,q.needsUpdate=!0,R.renderBufferDirect($,G,X,q,A,It),q.side=Ni,q.needsUpdate=!0,R.renderBufferDirect($,G,X,q,A,It),q.side=fi):R.renderBufferDirect($,G,X,q,A,It),A.onAfterRender(R,G,$,X,q,It)}function Gi(A,G,$){G.isScene!==!0&&(G=Fe);const X=P.get(A),q=S.state.lights,It=S.state.shadowsArray,Bt=q.state.version,Pt=Et.getParameters(A,q.state,It,G,$,S.state.lightProbeGridArray),Xt=Et.getProgramCacheKey(Pt);let $t=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,X.fog=G.fog;const he=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=H.get(A.envMap||X.environment,he),X.envMapRotation=X.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,$t===void 0&&(A.addEventListener("dispose",Ze),$t=new Map,X.programs=$t);let ge=$t.get(Xt);if(ge!==void 0){if(X.currentProgram===ge&&X.lightsStateVersion===Bt)return _i(A,Pt),ge}else Pt.uniforms=Et.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,$,Pt),A.onBeforeCompile(Pt,R),ge=Et.acquireProgram(Pt,Xt),$t.set(Xt,ge),X.uniforms=Pt.uniforms;const Zt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Zt.clippingPlanes=Nt.uniform),_i(A,Pt),X.needsLights=Po(A),X.lightsStateVersion=Bt,X.needsLights&&(Zt.ambientLightColor.value=q.state.ambient,Zt.lightProbe.value=q.state.probe,Zt.directionalLights.value=q.state.directional,Zt.directionalLightShadows.value=q.state.directionalShadow,Zt.spotLights.value=q.state.spot,Zt.spotLightShadows.value=q.state.spotShadow,Zt.rectAreaLights.value=q.state.rectArea,Zt.ltc_1.value=q.state.rectAreaLTC1,Zt.ltc_2.value=q.state.rectAreaLTC2,Zt.pointLights.value=q.state.point,Zt.pointLightShadows.value=q.state.pointShadow,Zt.hemisphereLights.value=q.state.hemi,Zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Zt.spotLightMatrix.value=q.state.spotLightMatrix,Zt.spotLightMap.value=q.state.spotLightMap,Zt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.lightProbeGrid=S.state.lightProbeGridArray.length>0,X.currentProgram=ge,X.uniformsList=null,ge}function va(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=Kr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function _i(A,G){const $=P.get(A);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Co(A,G){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;_.setFromMatrixPosition(G.matrixWorld);for(let $=0,X=A.length;$<X;$++){const q=A[$];if(q.texture!==null&&q.boundingBox.containsPoint(_))return q}return null}function Ge(A,G,$,X,q){G.isScene!==!0&&(G=Fe),T.resetTextureUnits();const It=G.fog,Bt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?G.environment:null,Pt=F===null?R.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:we.workingColorSpace,Xt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,$t=H.get(X.envMap||Bt,Xt),he=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ge=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Zt=!!$.morphAttributes.position,Z=!!$.morphAttributes.normal,j=!!$.morphAttributes.color;let J=xi;X.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(J=R.toneMapping);const W=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,vt=W!==void 0?W.length:0,O=P.get(X),xt=S.state.lights;if(ye===!0&&(te===!0||A!==z)){const ne=A===z&&X.id===U;Nt.setState(X,A,ne)}let ft=!1;X.version===O.__version?(O.needsLights&&O.lightsStateVersion!==xt.state.version||O.outputColorSpace!==Pt||q.isBatchedMesh&&O.batching===!1||!q.isBatchedMesh&&O.batching===!0||q.isBatchedMesh&&O.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&O.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&O.instancing===!1||!q.isInstancedMesh&&O.instancing===!0||q.isSkinnedMesh&&O.skinning===!1||!q.isSkinnedMesh&&O.skinning===!0||q.isInstancedMesh&&O.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&O.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&O.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&O.instancingMorph===!1&&q.morphTexture!==null||O.envMap!==$t||X.fog===!0&&O.fog!==It||O.numClippingPlanes!==void 0&&(O.numClippingPlanes!==Nt.numPlanes||O.numIntersection!==Nt.numIntersection)||O.vertexAlphas!==he||O.vertexTangents!==ge||O.morphTargets!==Zt||O.morphNormals!==Z||O.morphColors!==j||O.toneMapping!==J||O.morphTargetsCount!==vt||!!O.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ft=!0):(ft=!0,O.__version=X.version);let ht=O.currentProgram;ft===!0&&(ht=Gi(X,G,q),L&&X.isNodeMaterial&&L.onUpdateProgram(X,ht,O));let _t=!1,Gt=!1,Yt=!1;const Vt=ht.getUniforms(),qt=O.uniforms;if(Rt.useProgram(ht.program)&&(_t=!0,Gt=!0,Yt=!0),X.id!==U&&(U=X.id,Gt=!0),O.needsLights){const ne=Co(S.state.lightProbeGridArray,q);O.lightProbeGrid!==ne&&(O.lightProbeGrid=ne,Gt=!0)}if(_t||z!==A){Rt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Vt.setValue(V,"projectionMatrix",A.projectionMatrix),Vt.setValue(V,"viewMatrix",A.matrixWorldInverse);const yt=Vt.map.cameraPosition;yt!==void 0&&yt.setValue(V,jt.setFromMatrixPosition(A.matrixWorld)),Ee.logarithmicDepthBuffer&&Vt.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Vt.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,Gt=!0,Yt=!0)}if(O.needsLights&&(xt.state.directionalShadowMap.length>0&&Vt.setValue(V,"directionalShadowMap",xt.state.directionalShadowMap,T),xt.state.spotShadowMap.length>0&&Vt.setValue(V,"spotShadowMap",xt.state.spotShadowMap,T),xt.state.pointShadowMap.length>0&&Vt.setValue(V,"pointShadowMap",xt.state.pointShadowMap,T)),q.isSkinnedMesh){Vt.setOptional(V,q,"bindMatrix"),Vt.setOptional(V,q,"bindMatrixInverse");const ne=q.skeleton;ne&&(ne.boneTexture===null&&ne.computeBoneTexture(),Vt.setValue(V,"boneTexture",ne.boneTexture,T))}q.isBatchedMesh&&(Vt.setOptional(V,q,"batchingTexture"),Vt.setValue(V,"batchingTexture",q._matricesTexture,T),Vt.setOptional(V,q,"batchingIdTexture"),Vt.setValue(V,"batchingIdTexture",q._indirectTexture,T),Vt.setOptional(V,q,"batchingColorTexture"),q._colorsTexture!==null&&Vt.setValue(V,"batchingColorTexture",q._colorsTexture,T));const se=$.morphAttributes;if((se.position!==void 0||se.normal!==void 0||se.color!==void 0)&&oe.update(q,$,ht),(Gt||O.receiveShadow!==q.receiveShadow)&&(O.receiveShadow=q.receiveShadow,Vt.setValue(V,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&G.environment!==null&&(qt.envMapIntensity.value=G.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=r_()),Gt){if(Vt.setValue(V,"toneMappingExposure",R.toneMappingExposure),O.needsLights&&Ro(qt,Yt),It&&X.fog===!0&&et.refreshFogUniforms(qt,It),et.refreshMaterialUniforms(qt,X,zt,Lt,S.state.transmissionRenderTarget[A.id]),O.needsLights&&O.lightProbeGrid){const ne=O.lightProbeGrid;qt.probesSH.value=ne.texture,qt.probesMin.value.copy(ne.boundingBox.min),qt.probesMax.value.copy(ne.boundingBox.max),qt.probesResolution.value.copy(ne.resolution)}Kr.upload(V,va(O),qt,T)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Kr.upload(V,va(O),qt,T),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Vt.setValue(V,"center",q.center),Vt.setValue(V,"modelViewMatrix",q.modelViewMatrix),Vt.setValue(V,"normalMatrix",q.normalMatrix),Vt.setValue(V,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){const ne=X.uniformsGroups;for(let yt=0,be=ne.length;yt<be;yt++){const le=ne[yt];st.update(le,ht),st.bind(le,ht)}}return ht}function Ro(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Po(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,G,$){const X=P.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),P.get(A.texture).__webglTexture=G,P.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const $=P.get(A);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0};const Jn=V.createFramebuffer();this.setRenderTarget=function(A,G=0,$=0){F=A,N=G,k=$;let X=null,q=!1,It=!1;if(A){const Pt=P.get(A);if(Pt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(V.FRAMEBUFFER,Pt.__webglFramebuffer),Y.copy(A.viewport),Q.copy(A.scissor),tt=A.scissorTest,Rt.viewport(Y),Rt.scissor(Q),Rt.setScissorTest(tt),U=-1;return}else if(Pt.__webglFramebuffer===void 0)T.setupRenderTarget(A);else if(Pt.__hasExternalTextures)T.rebindTextures(A,P.get(A.texture).__webglTexture,P.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const he=A.depthTexture;if(Pt.__boundDepthTexture!==he){if(he!==null&&P.has(he)&&(A.width!==he.image.width||A.height!==he.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(A)}}const Xt=A.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(It=!0);const $t=P.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($t[G])?X=$t[G][$]:X=$t[G],q=!0):A.samples>0&&T.useMultisampledRTT(A)===!1?X=P.get(A).__webglMultisampledFramebuffer:Array.isArray($t)?X=$t[$]:X=$t,Y.copy(A.viewport),Q.copy(A.scissor),tt=A.scissorTest}else Y.copy(ct).multiplyScalar(zt).floor(),Q.copy(kt).multiplyScalar(zt).floor(),tt=Ot;if($!==0&&(X=Jn),Rt.bindFramebuffer(V.FRAMEBUFFER,X)&&Rt.drawBuffers(A,X),Rt.viewport(Y),Rt.scissor(Q),Rt.setScissorTest(tt),q){const Pt=P.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pt.__webglTexture,$)}else if(It){const Pt=G;for(let Xt=0;Xt<A.textures.length;Xt++){const $t=P.get(A.textures[Xt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Xt,$t.__webglTexture,$,Pt)}}else if(A!==null&&$!==0){const Pt=P.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pt.__webglTexture,$)}U=-1},this.readRenderTargetPixels=function(A,G,$,X,q,It,Bt,Pt=0){if(!(A&&A.isWebGLRenderTarget)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=P.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Bt!==void 0&&(Xt=Xt[Bt]),Xt){Rt.bindFramebuffer(V.FRAMEBUFFER,Xt);try{const $t=A.textures[Pt],he=$t.format,ge=$t.type;if(A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pt),!Ee.textureFormatReadable(he)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(ge)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-X&&$>=0&&$<=A.height-q&&V.readPixels(G,$,X,q,B.convert(he),B.convert(ge),It)}finally{const $t=F!==null?P.get(F).__webglFramebuffer:null;Rt.bindFramebuffer(V.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(A,G,$,X,q,It,Bt,Pt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=P.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Bt!==void 0&&(Xt=Xt[Bt]),Xt)if(G>=0&&G<=A.width-X&&$>=0&&$<=A.height-q){Rt.bindFramebuffer(V.FRAMEBUFFER,Xt);const $t=A.textures[Pt],he=$t.format,ge=$t.type;if(A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pt),!Ee.textureFormatReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Zt),V.bufferData(V.PIXEL_PACK_BUFFER,It.byteLength,V.STREAM_READ),V.readPixels(G,$,X,q,B.convert(he),B.convert(ge),0);const Z=F!==null?P.get(F).__webglFramebuffer:null;Rt.bindFramebuffer(V.FRAMEBUFFER,Z);const j=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await hp(V,j,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Zt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,It),V.deleteBuffer(Zt),V.deleteSync(j),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,$=0){const X=Math.pow(2,-$),q=Math.floor(A.image.width*X),It=Math.floor(A.image.height*X),Bt=G!==null?G.x:0,Pt=G!==null?G.y:0;T.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,Bt,Pt,q,It),Rt.unbindTexture()};const Io=V.createFramebuffer(),ss=V.createFramebuffer();this.copyTextureToTexture=function(A,G,$=null,X=null,q=0,It=0){let Bt,Pt,Xt,$t,he,ge,Zt,Z,j;const J=A.isCompressedTexture?A.mipmaps[It]:A.image;if($!==null)Bt=$.max.x-$.min.x,Pt=$.max.y-$.min.y,Xt=$.isBox3?$.max.z-$.min.z:1,$t=$.min.x,he=$.min.y,ge=$.isBox3?$.min.z:0;else{const qt=Math.pow(2,-q);Bt=Math.floor(J.width*qt),Pt=Math.floor(J.height*qt),A.isDataArrayTexture?Xt=J.depth:A.isData3DTexture?Xt=Math.floor(J.depth*qt):Xt=1,$t=0,he=0,ge=0}X!==null?(Zt=X.x,Z=X.y,j=X.z):(Zt=0,Z=0,j=0);const W=B.convert(G.format),vt=B.convert(G.type);let O;G.isData3DTexture?(T.setTexture3D(G,0),O=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(T.setTexture2DArray(G,0),O=V.TEXTURE_2D_ARRAY):(T.setTexture2D(G,0),O=V.TEXTURE_2D),Rt.activeTexture(V.TEXTURE0),Rt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),Rt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Rt.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);const xt=Rt.getParameter(V.UNPACK_ROW_LENGTH),ft=Rt.getParameter(V.UNPACK_IMAGE_HEIGHT),ht=Rt.getParameter(V.UNPACK_SKIP_PIXELS),_t=Rt.getParameter(V.UNPACK_SKIP_ROWS),Gt=Rt.getParameter(V.UNPACK_SKIP_IMAGES);Rt.pixelStorei(V.UNPACK_ROW_LENGTH,J.width),Rt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,J.height),Rt.pixelStorei(V.UNPACK_SKIP_PIXELS,$t),Rt.pixelStorei(V.UNPACK_SKIP_ROWS,he),Rt.pixelStorei(V.UNPACK_SKIP_IMAGES,ge);const Yt=A.isDataArrayTexture||A.isData3DTexture,Vt=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const qt=P.get(A),se=P.get(G),ne=P.get(qt.__renderTarget),yt=P.get(se.__renderTarget);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,ne.__webglFramebuffer),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let be=0;be<Xt;be++)Yt&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,P.get(A).__webglTexture,q,ge+be),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,P.get(G).__webglTexture,It,j+be)),V.blitFramebuffer($t,he,Bt,Pt,Zt,Z,Bt,Pt,V.DEPTH_BUFFER_BIT,V.NEAREST);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||P.has(A)){const qt=P.get(A),se=P.get(G);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,Io),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ss);for(let ne=0;ne<Xt;ne++)Yt?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.__webglTexture,q,ge+ne):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,qt.__webglTexture,q),Vt?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,se.__webglTexture,It,j+ne):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,se.__webglTexture,It),q!==0?V.blitFramebuffer($t,he,Bt,Pt,Zt,Z,Bt,Pt,V.COLOR_BUFFER_BIT,V.NEAREST):Vt?V.copyTexSubImage3D(O,It,Zt,Z,j+ne,$t,he,Bt,Pt):V.copyTexSubImage2D(O,It,Zt,Z,$t,he,Bt,Pt);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Vt?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(O,It,Zt,Z,j,Bt,Pt,Xt,W,vt,J.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(O,It,Zt,Z,j,Bt,Pt,Xt,W,J.data):V.texSubImage3D(O,It,Zt,Z,j,Bt,Pt,Xt,W,vt,J):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,It,Zt,Z,Bt,Pt,W,vt,J.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,It,Zt,Z,J.width,J.height,W,J.data):V.texSubImage2D(V.TEXTURE_2D,It,Zt,Z,Bt,Pt,W,vt,J);Rt.pixelStorei(V.UNPACK_ROW_LENGTH,xt),Rt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ft),Rt.pixelStorei(V.UNPACK_SKIP_PIXELS,ht),Rt.pixelStorei(V.UNPACK_SKIP_ROWS,_t),Rt.pixelStorei(V.UNPACK_SKIP_IMAGES,Gt),It===0&&G.generateMipmaps&&V.generateMipmap(O),Rt.unbindTexture()},this.initRenderTarget=function(A){P.get(A).__webglFramebuffer===void 0&&T.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?T.setTextureCube(A,0):A.isData3DTexture?T.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?T.setTexture2DArray(A,0):T.setTexture2D(A,0),Rt.unbindTexture()},this.resetState=function(){N=0,k=0,F=null,Rt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}const Jr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class da{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const l_=new ch(-1,1,1,-1,0,1);class c_ extends an{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}}const h_=new c_;class hh{constructor(t){this._mesh=new it(h_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,l_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Od extends da{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof cn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=nr.clone(t.uniforms),this.material=new cn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new hh(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class zu extends da{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class u_ extends da{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class d_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new At);this._width=n.width,this._height=n.height,e=new Bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Od(Jr),this.copyPass.material.blending=gi,this.timer=new h0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}zu!==void 0&&(r instanceof zu?n=!0:r instanceof u_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new At);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class f_ extends da{constructor(t,e,n=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ie}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const p_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class oa extends da{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Bn(a,r,{type:kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Bn(a,r,{type:kn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Bn(a,r,{type:kn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}const o=p_;this.highPassUniforms=nr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new At(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nr.clone(Jr.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:Jr.vertexShader,fragmentShader:Jr.fragmentShader,premultipliedAlpha:!0,blending:Ii,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ie,this._oldClearAlpha=1,this._basic=new ni,this._fsQuad=new hh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new At(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=oa.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=oa.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new cn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new cn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}oa.BlurDirectionX=new At(1,0);oa.BlurDirectionY=new At(0,1);const m_={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new At(1/1024,1/512)}},vertexShader:`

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

		}`},Vr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class g_ extends da{constructor(){super(),this.isOutputPass=!0,this.uniforms=nr.clone(Vr.uniforms),this.material=new Cd({name:Vr.name,uniforms:this.uniforms,vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader}),this._fsQuad=new hh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},we.getTransfer(this._outputColorSpace)===Be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Oc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Mo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===kc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Hc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Gc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class x_ extends gd{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new ee;t.deleteAttribute("uv");const e=new Le({side:Pn}),n=new Le,i=new lh(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const a=new it(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new Sd(t,n,6),o=new Qe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);const l=new it(t,Ks(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new it(t,Ks(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new it(t,Ks(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new it(t,Ks(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const d=new it(t,Ks(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new it(t,Ks(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ks(s){return new e0({color:0,emissive:16777215,emissiveIntensity:s})}function _n(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function nn(s,t){const e=_n(t),n=s-1,i=new Float32Array(s*s);for(let a=0;a<i.length;a++)i[a]=e();return(a,r,o=5,l=4)=>{let c=0,h=.5,u=0,d=l;for(let f=0;f<o;f++){let g=a*d,M=r*d;g-=Math.floor(g/s)*s,M-=Math.floor(M/s)*s;const p=g|0,m=M|0,v=g-p,b=M-m,_=v*v*(3-2*v),C=b*b*(3-2*b),S=p&n,w=(m&n)*s,x=p+1&n,E=(m+1&n)*s,R=i[w+S],I=i[w+x],L=i[E+S],N=i[E+x];c+=((R+(I-R)*_)*(1-C)+(L+(N-L)*_)*C)*h,u+=h,h*=.5,d*=2}return c/u}}function In(s,t,e=5,n=4,i=1,a=1,r=0,o=0){const l=new Float32Array(s*s),c=1/s;for(let h=0;h<s;h++){const u=h*c*a+o,d=h*s;for(let f=0;f<s;f++)l[d+f]=t(f*c*i+r,u,e,n)}return l}function pe(s,t=!0,e=1,n=1){const i=new es(s);return i.wrapS=ja,i.wrapT=ja,i.repeat.set(e,n),i.anisotropy=8,i.colorSpace=t?ln:Ri,i.needsUpdate=!0,i}function ns(s,t=2.6){const e=s.width,n=s.height,a=s.getContext("2d").getImageData(0,0,e,n).data,r=document.createElement("canvas");r.width=e,r.height=n;const o=r.getContext("2d"),l=o.createImageData(e,n),c=l.data,h=t/255;for(let u=0;u<n;u++){const d=(u===0?n-1:u-1)*e,f=u*e,g=(u===n-1?0:u+1)*e;for(let M=0;M<e;M++){const p=M===0?e-1:M-1,m=M===e-1?0:M+1,v=a[d+p<<2],b=a[d+M<<2],_=a[d+m<<2],C=a[f+p<<2],S=a[f+m<<2],w=a[g+p<<2],x=a[g+M<<2],E=a[g+m<<2];let R=-(_+2*S+E-(v+2*C+w))*h,I=(w+2*x+E-(v+2*b+_))*h;const L=1/Math.sqrt(R*R+I*I+1);R*=L,I*=L;const N=f+M<<2;c[N]=R*127.5+127.5|0,c[N+1]=I*127.5+127.5|0,c[N+2]=L*127.5+127.5|0,c[N+3]=255}}return o.putImageData(l,0,0),r}function uh(s,t,e,n,i,a,r=.55){const o=(l,c,h,u,d,f,g)=>{const p=Math.max(8,Math.floor(u/2.6)),m=[];let v=l,b=c,_=h,C=(i()-.5)*.08;for(let S=0;S<=p;S++){const w=S/p;m.push({x:v,y:b,w:Math.max(.25,d*Math.pow(1-w,1.35)),t:w}),C+=(i()-.5)*.05,C*=.92;const x=i()<.045?(i()-.5)*.72:(i()-.5)*.22;_+=C+x,v+=Math.cos(_)*(2.6*(.75+i()*.55)),b+=Math.sin(_)*(2.6*(.75+i()*.55)),g===0&&w>.16&&w<.72&&i()<.018&&o(v,b,_+(i()<.5?1:-1)*(.35+i()*.55),u*(.25+i()*.3),Math.max(.45,d*(1-w)*.72),f*.78,1)}s.save(),s.lineCap="round",s.lineJoin="round";for(let S=0;S<m.length-1;S++){const w=m[S],x=m[S+1],E=Math.sin((1-w.t)*Math.PI*.5);s.strokeStyle=`rgba(18, 17, 15, ${(.22*E).toFixed(3)})`,s.lineWidth=w.w*2.2+.6,s.beginPath(),s.moveTo(w.x,w.y),s.lineTo(x.x,x.y),s.stroke()}s.restore(),s.save(),s.lineCap="round",s.lineJoin="round";for(let S=0;S<m.length-1;S++){const w=m[S],x=m[S+1],E=Math.pow(1-w.t,.7),R=.65+.35*Math.sin(S*.7+g*3);s.strokeStyle=`rgba(26, 24, 20, ${(f*E*R).toFixed(3)})`,s.lineWidth=w.w,s.beginPath(),s.moveTo(w.x,w.y),s.lineTo(x.x,x.y),s.stroke()}s.restore(),t.save(),t.lineCap="round",t.lineJoin="round";for(let S=0;S<m.length-1;S++){const w=m[S],x=m[S+1],E=1-w.t;t.strokeStyle=`rgba(18, 18, 18, ${(.72*E).toFixed(3)})`,t.lineWidth=Math.max(.5,w.w*1.05),t.beginPath(),t.moveTo(w.x,w.y),t.lineTo(x.x,x.y),t.stroke()}t.restore()};for(let l=0;l<a;l++){const c=l%3,h=c===0?i()<.5?512:8:i()*e,u=c===1?i()<.5?512:8:i()*n*.85,d=c===0?(h<e*.5?0:Math.PI)+(i()-.5)*1.1:Math.PI*.5+(i()-.5)*1.2;o(h,u,d,120+i()*210,1.35+i()*1.25,.36+i()*r,0)}}function Xe(s,t,e,n,i,a,r,o,l,c=1){s.save();for(let h=0;h<i;h++){const u=n()*t,d=n()*e,f=18+n()*(t*.12),g=(24+n()*(e*.2))*c,M=Math.max(f,g),p=s.createRadialGradient(u,d,2,u,d,M);p.addColorStop(0,`rgba(${a},${r},${o},${(.14+n()*l).toFixed(3)})`),p.addColorStop(.58,`rgba(${a},${r},${o},${(n()*l*.42).toFixed(3)})`),p.addColorStop(1,`rgba(${a},${r},${o},0)`),s.fillStyle=p,s.save(),s.translate(u,d),s.scale(f/M,g/M),s.beginPath(),s.arc(0,0,M,0,Math.PI*2),s.fill(),s.restore()}s.restore()}function Ln(s,t,e,n){const i=e|0,a=n|0,r=e-i,o=n-a,l=t-1,c=i+1&l,h=(a+1&l)*t,u=(a&l)*t,d=s[u+(i&l)],f=s[u+c],g=s[h+(i&l)],M=s[h+c];return d+(f-d)*r+(g+(M-g)*r-(d+(f-d)*r))*o}const yl=new Map;function Je(s,t){return yl.has(s)||yl.set(s,t()),yl.get(s)}function dh(){return Je("walls",v_)}function v_(){const t=_n(4041),e=nn(128,1337),n=nn(128,9913),i=nn(64,3307),a=In(256,e,5,4),r=In(256,n,4,16),o=In(256,i,4,5,1,1,.17,.09),l=document.createElement("canvas"),c=document.createElement("canvas"),h=document.createElement("canvas");l.width=c.width=h.width=1024,l.height=c.height=h.height=1024;const u=l.getContext("2d"),d=c.getContext("2d"),f=h.getContext("2d"),g=u.createImageData(1024,1024),M=d.createImageData(1024,1024),p=f.createImageData(1024,1024);for(let F=0;F<1024;F++){const U=F/1024,z=U>.565,Y=U>.548&&U<=.565,Q=U>.92,tt=F*.25;for(let nt=0;nt<1024;nt++){const Mt=nt*.25,ut=Ln(a,256,Mt,tt),Lt=Ln(r,256,Mt,tt),zt=Ln(o,256,Mt,tt),K=Math.sin(nt*12.9898+F*78.233)*43758.5453%1,dt=(K-Math.floor(K))*2-1,ct=(F*1024+nt)*4,kt=.72+.36*ut;let Ot=(44+ut*24+Lt*14+dt*4)*kt,Wt=(44+ut*23+Lt*13+dt*4)*kt,ye=(41+ut*20+Lt*11+dt*3)*kt,te=132+ut*72+Lt*36+dt*10,_e=218+ut*24-Lt*14;if(Y)zt>.32&&(Ot=30+Lt*12+dt*3,Wt=29+Lt*11+dt*3,ye=26+Lt*10+dt*2,te=158+Lt*22,_e=165+Lt*34);else if(z&&!Q){const ce=zt,Ee=ce>=.34&&ce<.375;ce<.34||U>.85&&ut<.56?(Ot*=.68,Wt*=.68,ye*=.7,te=90+Lt*42+dt*12,_e=238):(Ot=(36+ut*18+Lt*10+dt*3)*kt,Wt=(42+ut*19+Lt*11+dt*3)*kt,ye=(36+ut*15+Lt*9+dt*2)*kt,te=178+Lt*22+dt*4,_e=128+ut*48+(ce<.42?32:0),Ee&&(Ot+=13,Wt+=12,ye+=10,te+=26))}else Q&&(Ot*=.55,Wt*=.54,ye*=.52,_e=232);const jt=Math.min(1,U/.2),ae=Math.min(1,(1-U)/.24),Fe=.42+.58*Math.min(jt,ae);Ot*=Fe,Wt*=Fe,ye*=Fe;const Ne=Math.min(nt%512,512-nt%512),De=Math.min(F%512,512-F%512);if(Ne<6||U<.55&&De<4){const ce=Math.min(Ne/6,De/4),Ee=.42+.58*ce;Ot*=Ee,Wt*=Ee,ye*=Ee,te*=.35+.65*ce,_e=244}g.data[ct]=Math.max(0,Math.min(255,Ot)),g.data[ct+1]=Math.max(0,Math.min(255,Wt)),g.data[ct+2]=Math.max(0,Math.min(255,ye)),g.data[ct+3]=255;const V=Math.max(0,Math.min(255,te));M.data[ct]=M.data[ct+1]=M.data[ct+2]=V,M.data[ct+3]=255;const $e=Math.max(0,Math.min(255,_e));p.data[ct]=p.data[ct+1]=p.data[ct+2]=$e,p.data[ct+3]=255}}u.putImageData(g,0,0),d.putImageData(M,0,0),f.putImageData(p,0,0);const m=[[128,190],[384,190],[640,190],[896,190],[128,440],[384,440],[640,440],[896,440],[128,720],[384,720],[640,720],[896,720],[256,315],[768,315],[256,865],[768,865]];for(let F=0;F<m.length;F++){const[U,z]=m[F],Y=t()*Math.PI,Q=F%3===0,tt=u.createRadialGradient(U,z,3,U,z,19);tt.addColorStop(0,"rgba(58, 30, 16, 0.58)"),tt.addColorStop(.55,"rgba(66, 36, 18, 0.24)"),tt.addColorStop(1,"rgba(66, 36, 18, 0)"),u.fillStyle=tt,u.beginPath(),u.arc(U,z,19,0,Math.PI*2),u.fill();const nt=u.createLinearGradient(0,z+4,0,z+58+t()*34);nt.addColorStop(0,"rgba(62, 32, 16, 0.42)"),nt.addColorStop(1,"rgba(62, 32, 16, 0)"),u.fillStyle=nt,u.fillRect(U-2.5,z+4,5,58+t()*34),u.fillStyle="rgba(10, 9, 8, 0.72)",u.beginPath(),u.arc(U+1.5,z+2.2,9.5,0,Math.PI*2),u.fill();const Mt=u.createLinearGradient(U-8,z-8,U+8,z+8);if(Mt.addColorStop(0,"#3e3b36"),Mt.addColorStop(.5,"#2b2925"),Mt.addColorStop(1,"#1a1917"),u.fillStyle=Mt,u.beginPath(),u.arc(U,z,8.8,0,Math.PI*2),u.fill(),f.fillStyle="rgb(188, 188, 188)",f.beginPath(),f.arc(U,z,8.8,0,Math.PI*2),f.fill(),d.fillStyle="rgb(200, 200, 200)",d.beginPath(),d.arc(U,z,9,0,Math.PI*2),d.fill(),u.save(),u.translate(U,z),u.rotate(Y),d.save(),d.translate(U,z),d.rotate(Y),Q){u.fillStyle="#383530",u.beginPath();for(let ut=0;ut<6;ut++){const Lt=ut/6*Math.PI*2;ut===0?u.moveTo(Math.cos(Lt)*5.8,Math.sin(Lt)*5.8):u.lineTo(Math.cos(Lt)*5.8,Math.sin(Lt)*5.8)}u.closePath(),u.fill(),u.strokeStyle="rgba(18, 16, 14, 0.75)",u.lineWidth=1,u.stroke(),d.fillStyle="rgb(225, 225, 225)",d.beginPath();for(let ut=0;ut<6;ut++){const Lt=ut/6*Math.PI*2;ut===0?d.moveTo(Math.cos(Lt)*5.8,Math.sin(Lt)*5.8):d.lineTo(Math.cos(Lt)*5.8,Math.sin(Lt)*5.8)}d.closePath(),d.fill()}else{const ut=u.createRadialGradient(-1.5,-1.5,.5,0,0,6);ut.addColorStop(0,"#4a4741"),ut.addColorStop(1,"#201e1c"),u.fillStyle=ut,u.beginPath(),u.arc(0,0,5.8,0,Math.PI*2),u.fill(),d.fillStyle="rgb(222, 222, 222)",d.beginPath(),d.arc(0,0,5.8,0,Math.PI*2),d.fill(),u.fillStyle="rgba(14, 13, 12, 0.9)",d.fillStyle="rgb(28, 28, 28)",u.fillRect(-4.6,-1,9.2,2),d.fillRect(-4.6,-1,9.2,2),F%2===0&&(u.fillRect(-1,-4.6,2,9.2),d.fillRect(-1,-4.6,2,9.2))}u.restore(),d.restore()}Xe(u,1024,1024,t,24,22,20,17,.32,1.5),Xe(u,1024,1024,t,14,68,38,18,.22,1.7),Xe(u,1024,1024,t,12,28,38,25,.24,1.2),Xe(u,1024,1024,t,10,132,128,118,.13,1.3),Xe(f,1024,1024,t,16,48,48,48,.42,1.4),uh(u,d,1024,1024,t,3,.46);const v=ns(c,3.1),b=new Le({map:pe(l,!0,1,1),normalMap:pe(v,!1,1,1),normalScale:new At(1.05,1.05),roughnessMap:pe(h,!1,1,1),roughness:.94,metalness:.04}),_=document.createElement("canvas");_.width=_.height=1024;const C=_.getContext("2d");C.drawImage(l,0,0);const S=document.createElement("canvas");S.width=S.height=1024;const w=S.getContext("2d");w.save(),w.translate(1024*.5,1024*.36),w.rotate(-.022),w.fillStyle="rgba(148, 132, 92, 0.72)",w.font='bold 112px "Courier New", Consolas, monospace',w.textAlign="center",w.textBaseline="middle",w.fillText("Б-4",0,-18),w.fillStyle="rgba(132, 122, 102, 0.65)",w.font='bold 38px "Courier New", Consolas, monospace',w.fillText("сек. II",0,56),w.fillStyle="rgba(118, 52, 42, 0.58)",w.fillRect(-130,22,260,7),w.globalCompositeOperation="destination-out",w.fillStyle="rgba(0,0,0,1)",w.fillRect(-122,-78,8,140),w.fillRect(-52,-78,7,140),w.fillRect(36,-78,8,140),w.fillRect(102,-78,6,140),w.fillRect(-170,-24,340,5);for(let F=0;F<650;F++){const U=(t()-.5)*340,z=(t()-.5)*180,Y=1+t()*5.5;w.globalAlpha=.25+t()*.65,w.beginPath(),w.arc(U,z,Y,0,Math.PI*2),w.fill()}w.restore(),w.save();for(const F of[-88,-14,62]){const U=w.createLinearGradient(0,378.88,0,491.52);U.addColorStop(0,"rgba(130, 114, 78, 0.32)"),U.addColorStop(1,"rgba(130, 114, 78, 0)"),w.fillStyle=U,w.fillRect(1024*.5+F,1024*.37,3+t()*4,1024*.11)}w.restore(),C.save(),C.globalAlpha=.54,C.drawImage(S,0,0),C.restore(),Xe(C,1024,1024,t,8,22,20,17,.28,1.4);const x=new Le({map:pe(_,!0,1,1),normalMap:b.normalMap,normalScale:b.normalScale,roughnessMap:b.roughnessMap,roughness:.94,metalness:.04}),E=document.createElement("canvas");E.width=E.height=1024;const R=E.getContext("2d");R.save(),R.translate(1024,0),R.scale(-1,1),R.drawImage(l,0,0),R.restore(),Xe(R,1024,1024,t,18,28,30,26,.34,1.3),Xe(R,1024,1024,t,10,20,18,16,.32,1.6);const I=new Le({map:pe(E,!0,1,1),normalMap:b.normalMap,normalScale:b.normalScale,roughnessMap:b.roughnessMap,roughness:.94,metalness:.04}),L=document.createElement("canvas");L.width=L.height=1024;const N=L.getContext("2d");N.drawImage(l,0,0),N.fillStyle="rgba(30, 34, 29, 0.82)",N.fillRect(0,1024*.568,1024,1024*.35),Xe(N,1024,1024,t,24,34,38,32,.28,1.4),Xe(N,1024,1024,t,14,16,15,13,.36,1.2);const k=new Le({map:pe(L,!0,1,1),normalMap:b.normalMap,normalScale:b.normalScale,roughnessMap:b.roughnessMap,roughness:.94,metalness:.04});return{wallMat:b,wallAltMat:I,wallCleanMat:k,wallStencilMat:x}}function Vd(){return Je("floor",__)}function __(){const t=_n(7719),e=nn(128,2203),n=nn(128,5501),i=In(256,e,5,4),a=In(256,n,4,18),r=In(256,e,4,4,.85,.85,.4,.2),o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");o.width=l.width=c.width=1024,o.height=l.height=c.height=1024;const h=o.getContext("2d"),u=l.getContext("2d"),d=c.getContext("2d"),f=h.createImageData(1024,1024),g=u.createImageData(1024,1024),M=d.createImageData(1024,1024),p=256;for(let v=0;v<1024;v++){const b=v/p|0,_=v%p,C=Math.min(_,p-_),S=v*.25;for(let w=0;w<1024;w++){const x=w*.25,E=Ln(i,256,x,S),R=Ln(a,256,x,S),I=Ln(r,256,x,S),L=Math.sin(w*19.19+v*47.73)*28411.13%1,N=(L-Math.floor(L))*2-1,F=((w/p|0)*17+b*31)%21-10,U=w%p,z=Math.min(U,p-U,C),Y=z<7,Q=z>=7&&z<13,tt=(v*1024+w)*4;let nt=56+E*30+R*18+F*1.15+N*4,Mt=55+E*28+R*16+F*.95+N*4,ut=50+E*24+R*14+F*.75+N*3,Lt=162+E*48+R*32+N*9,zt=152+E*64-R*22;if(I<.36){const K=(.36-I)/.36;nt*=1-K*.36,Mt*=1-K*.34,ut*=1-K*.32,zt=24+(1-K)*95}if(Q){const K=(z-7)/6;Lt*=.65+.35*K,nt*=.82+.18*K,Mt*=.82+.18*K,ut*=.82+.18*K}Y&&(nt=18+R*18,Mt=17+R*16,ut=15+R*14,Lt=26+R*24,zt=242),f.data[tt]=Math.max(0,Math.min(255,nt)),f.data[tt+1]=Math.max(0,Math.min(255,Mt)),f.data[tt+2]=Math.max(0,Math.min(255,ut)),f.data[tt+3]=255,g.data[tt]=g.data[tt+1]=g.data[tt+2]=Math.max(0,Math.min(255,Lt)),g.data[tt+3]=255,M.data[tt]=M.data[tt+1]=M.data[tt+2]=Math.max(0,Math.min(255,zt)),M.data[tt+3]=255}}h.putImageData(f,0,0),u.putImageData(g,0,0),d.putImageData(M,0,0);for(let v=0;v<420;v++){const b=t()*1024,_=t()*1024,C=1+t()*3.2,S=35+Math.floor(t()*55);h.fillStyle=`rgb(${S},${S-2},${S-5})`,h.beginPath(),h.arc(b,_,C,0,Math.PI*2),h.fill(),u.fillStyle="rgb(245,245,245)",u.beginPath(),u.arc(b,_,C,0,Math.PI*2),u.fill()}Xe(h,1024,1024,t,22,18,16,14,.36,.9),Xe(h,1024,1024,t,10,64,34,18,.24,1),uh(h,u,1024,1024,t,4,.44);const m=ns(l,3.3);return new Le({map:pe(o,!0,1,1),normalMap:pe(m,!1,1,1),normalScale:new At(1,1),roughnessMap:pe(c,!1,1,1),roughness:.88,metalness:.16})}function Gd(){return Je("ceiling",M_)}function M_(){const t=_n(9081),e=nn(128,6103),n=nn(128,1117),i=In(128,e,4,4),a=In(128,n,4,18),r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas");r.width=o.width=l.width=512,r.height=o.height=l.height=512;const c=r.getContext("2d"),h=o.getContext("2d"),u=l.getContext("2d"),d=c.createImageData(512,512),f=h.createImageData(512,512),g=u.createImageData(512,512),M=128;for(let p=0;p<512;p++){const m=p%M,v=p*.25,b=p/M|0;for(let _=0;_<512;_++){const C=_%M,S=_*.25,w=_/M|0,x=Ln(i,128,S,v),E=Ln(a,128,S,v),R=Math.sin(_*17.3+p*53.7)*24113.19%1,I=(R-Math.floor(R))*2-1,L=(w*13+b*29)%15-7,N=Math.min(C,M-C,m,M-m),k=N<5,F=N>=5&&N<8,U=(p*512+_)*4,z=I>.62?-14:0;let Y=46+x*24+E*14+L+z,Q=45+x*22+E*13+L+z,tt=41+x*19+E*11+L*.8+z,nt=152+E*42+z*3,Mt=228+x*20;F?(Y*=.72,Q*=.72,tt*=.72,nt=92):k&&(Y=26+E*10,Q=26+E*9,tt=24+E*9,nt=180,Mt=212+E*18),d.data[U]=Math.max(0,Math.min(255,Y)),d.data[U+1]=Math.max(0,Math.min(255,Q)),d.data[U+2]=Math.max(0,Math.min(255,tt)),d.data[U+3]=255,f.data[U]=f.data[U+1]=f.data[U+2]=Math.max(0,Math.min(255,nt)),f.data[U+3]=255,g.data[U]=g.data[U+1]=g.data[U+2]=Math.max(0,Math.min(255,Mt)),g.data[U+3]=255}}c.putImageData(d,0,0),h.putImageData(f,0,0),u.putImageData(g,0,0);for(let p=0;p<8;p++){const m=t()*512,v=t()*512,b=28+t()*68,_=c.createRadialGradient(m,v,6,m,v,b);_.addColorStop(0,"rgba(34, 24, 14, 0.36)"),_.addColorStop(.75,"rgba(54, 38, 22, 0.24)"),_.addColorStop(.92,"rgba(66, 48, 28, 0.38)"),_.addColorStop(1,"rgba(66, 48, 28, 0)"),c.fillStyle=_,c.beginPath(),c.arc(m,v,b,0,Math.PI*2),c.fill()}return Xe(c,512,512,t,18,14,13,12,.38,1),uh(c,h,512,512,t,2,.36),new Le({map:pe(r,!0,1,1),normalMap:pe(ns(o,2.5),!1,1,1),normalScale:new At(.95,.95),roughnessMap:pe(l,!1,1,1),roughness:.94,metalness:.04,envMapIntensity:.14})}function kd(){return Je("lampHousing",()=>{const e=_n(4813),n=nn(64,4801),i=In(128,n,4,5),a=document.createElement("canvas"),r=document.createElement("canvas"),o=document.createElement("canvas");a.width=r.width=o.width=512,a.height=r.height=o.height=256;const l=a.getContext("2d"),c=r.getContext("2d"),h=o.getContext("2d"),u=l.createImageData(512,256),d=c.createImageData(512,256),f=h.createImageData(512,256);for(let g=0;g<256;g++){const M=g/256*128,p=g/256,m=Math.max(0,1-Math.min(p,1-p)/.18);for(let v=0;v<512;v++){const b=v/512*128,_=Ln(i,128,b,M),C=v/512,S=Math.max(0,1-Math.min(C,1-C)/.22),w=_+m*.4>.78;let x=64+_*24-S*26,E=65+_*23-S*28,R=60+_*20-S*28,I=160+_*35,L=110+_*48+S*65;w&&(x=66+_*28,E=34+_*16,R=20+_*10,I=120+_*30,L=215);const N=(g*512+v)*4;u.data[N]=Math.max(0,Math.min(255,x)),u.data[N+1]=Math.max(0,Math.min(255,E)),u.data[N+2]=Math.max(0,Math.min(255,R)),u.data[N+3]=255,d.data[N]=d.data[N+1]=d.data[N+2]=Math.min(255,I),d.data[N+3]=255,f.data[N]=f.data[N+1]=f.data[N+2]=Math.min(255,L),f.data[N+3]=255}}l.putImageData(u,0,0),c.putImageData(d,0,0),h.putImageData(f,0,0),l.fillStyle="rgba(12, 11, 10, 0.8)",c.fillStyle="rgb(20, 20, 20)";for(let g=0;g<6;g++)l.fillRect(60+g*22,256*.2,8,256*.22),c.fillRect(60+g*22,256*.2,8,256*.22),l.fillRect(332+g*22,256*.2,8,256*.22),c.fillRect(332+g*22,256*.2,8,256*.22);return Xe(l,512,256,e,10,18,16,13,.34,1),new Le({map:pe(a,!0,1,1),normalMap:pe(ns(r,2.2),!1,1,1),normalScale:new At(.85,.85),roughnessMap:pe(o,!1,1,1),roughness:.65,metalness:.72})})}function y_(s){return new cn({uniforms:{uColor:{value:new ie(s)},uPower:{value:1},uTime:{value:0},uPhase:{value:Math.random()*50}},vertexShader:`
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
    `})}function jr(s=[68,66,62]){const t=`metal_${s.join("_")}`;return Je(t,()=>{const e=Je("metal_base_textures",()=>S_());return new Le({map:e.map,normalMap:e.normalMap,normalScale:new At(.45,.45),roughnessMap:e.roughnessMap,metalnessMap:e.metalnessMap,roughness:.9,metalness:.62,envMapIntensity:.25,color:new ie(s[0]/72,s[1]/70,s[2]/65)})})}function S_(){const t=_n(3191),e=nn(64,4447),n=nn(64,7211),i=nn(64,9127),a=[62,60,56],r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");r.width=o.width=l.width=c.width=512,r.height=o.height=l.height=c.height=512;const h=r.getContext("2d"),u=o.getContext("2d"),d=l.getContext("2d"),f=c.getContext("2d"),g=h.createImageData(512,512),M=u.createImageData(512,512),p=d.createImageData(512,512),m=f.createImageData(512,512),v=In(128,e,5,3),b=In(128,n,4,9),_=In(128,i,3,6);for(let C=0;C<512;C++){const S=C*.25;for(let w=0;w<512;w++){const x=w*.25,E=Ln(v,128,x,S),R=Ln(b,128,x,S),I=Ln(_,128,x,S),L=(C*512+w)*4,N=E+(R-.5)*.14-.6,k=N>0?Math.min(1,N/.24):0,F=k>.2?Math.max(0,(I-.44)*1.1)*k:0,U=1-F*.26,z=(a[0]*(.8+E*.28+R*.08)+k*24)*U,Y=(a[1]*(.8+E*.28+R*.08)+k*6)*U,Q=(a[2]*(.8+E*.28+R*.07)-k*8)*U,tt=148+(R-.5)*14-k*34-F*22,nt=112+R*28+k*96,Mt=186-k*124;g.data[L]=Math.max(0,Math.min(255,z)),g.data[L+1]=Math.max(0,Math.min(255,Y)),g.data[L+2]=Math.max(0,Math.min(255,Q)),g.data[L+3]=255;const ut=Math.max(0,Math.min(255,tt));M.data[L]=M.data[L+1]=M.data[L+2]=ut,M.data[L+3]=255;const Lt=Math.max(0,Math.min(255,nt));p.data[L]=p.data[L+1]=p.data[L+2]=Lt,p.data[L+3]=255;const zt=Math.max(0,Math.min(255,Mt));m.data[L]=m.data[L+1]=m.data[L+2]=zt,m.data[L+3]=255}}h.putImageData(g,0,0),u.putImageData(M,0,0),d.putImageData(p,0,0),f.putImageData(m,0,0);for(let C=0;C<20;C++){const S=t()*512,w=t()*512,x=14+t()*64,E=(t()-.5)*2.2,R=S+Math.cos(E)*x,I=w+Math.sin(E)*x,L=.7+t()*.8;h.strokeStyle="rgba(118,114,106,0.18)",h.lineWidth=L,h.beginPath(),h.moveTo(S,w),h.lineTo(R,I),h.stroke(),u.strokeStyle="rgba(105,105,105,0.45)",u.lineWidth=L,u.beginPath(),u.moveTo(S,w),u.lineTo(R,I),u.stroke(),d.strokeStyle="rgba(72,72,72,0.45)",d.lineWidth=L,d.beginPath(),d.moveTo(S,w),d.lineTo(R,I),d.stroke()}return{map:pe(r,!0,1,1),normalMap:pe(ns(o,1.6),!1,1,1),roughnessMap:pe(l,!1,1,1),metalnessMap:pe(c,!1,1,1)}}function Qs(s=0){const t=s%3;return Je(`wood_${t}`,()=>b_(t))}function b_(s=0){const e=_n(8821+s*1337),n=nn(96,8821+s*409),i=nn(96,3319+s*701),a=[{base:[60,50,39],paint:null,stencil:"Б-4 / ГРУЗ",sub:"28 кг",stencilCol:"rgba(18, 16, 14, 0.52)"},{base:[50,43,35],paint:null,stencil:"ВЕРХ ↑",sub:"Сек. II",stencilCol:"rgba(116, 34, 28, 0.58)"},{base:[56,48,38],paint:[45,50,40],stencil:"С-14 / 07",sub:"ИНВ.",stencilCol:"rgba(176, 166, 138, 0.44)"}],r=a[s]||a[0],o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");o.width=l.width=c.width=512,o.height=l.height=c.height=512;const h=o.getContext("2d"),u=l.getContext("2d"),d=c.getContext("2d"),f=h.createImageData(512,512),g=u.createImageData(512,512),M=d.createImageData(512,512),p=s===1?5:4,m=512/p,v=Array.from({length:p},()=>({tint:(e()-.5)*16,offsetX:e()*3.1,offsetY:e()*3.1,freq:.22+e()*.16}));for(let C=0;C<512;C++){const S=C/512,w=.56+.44*Math.min(1,(1-S)/.34),x=.78+.22*Math.min(1,S/.14),E=Math.min(w,x);for(let R=0;R<512;R++){const I=Math.min(p-1,Math.floor(R/m)),L=v[I],N=R-I*m,k=R/512,F=n(k*1.4+L.offsetX,S*.45+L.offsetY,4,4)*10.5,U=Math.sin((N+F)*L.freq)*.5+.5,z=i(k*10+L.offsetX,S*.65+L.offsetY,3,6),Y=n(k*1.8+.4,S*1.8+.9,4,3),Q=i(k*26+L.offsetY,S*1.1,2,8),tt=Math.min(N,m-N),nt=tt<2.8,Mt=tt>=2.8&&tt<8.5,ut=(C*512+R)*4,Lt=(.76+.3*Y)*E;let zt=(r.base[0]+L.tint+U*13+z*12+Q*5)*Lt,K=(r.base[1]+L.tint*.8+U*10+z*9+Q*4)*Lt,dt=(r.base[2]+L.tint*.6+U*7+z*7+Q*3)*Lt,ct=132+U*24+z*36+Q*14,kt=204+(1-U)*28+(1-z)*16-(S>.78?24:0);if(r.paint){const Ot=Math.min(k,1-k,S,1-S);Y>.3&&Ot>.04&&tt>6&&(zt=(r.paint[0]+L.tint*.5+z*10+Y*14)*E,K=(r.paint[1]+L.tint*.5+z*11+Y*14)*E,dt=(r.paint[2]+L.tint*.4+z*8+Y*10)*E,ct+=18,kt=166+(1-Y)*42)}if(Mt){const Ot=(tt-2.8)/5.7;zt*=.68+.32*Ot,K*=.68+.32*Ot,dt*=.68+.32*Ot,ct*=.64+.36*Ot}nt&&(zt=18,K=15,dt=12,ct=34,kt=242),f.data[ut]=Math.max(0,Math.min(255,zt)),f.data[ut+1]=Math.max(0,Math.min(255,K)),f.data[ut+2]=Math.max(0,Math.min(255,dt)),f.data[ut+3]=255,g.data[ut]=g.data[ut+1]=g.data[ut+2]=Math.max(0,Math.min(255,ct)),g.data[ut+3]=255,M.data[ut]=M.data[ut+1]=M.data[ut+2]=Math.max(0,Math.min(255,kt)),M.data[ut+3]=255}}h.putImageData(f,0,0),u.putImageData(g,0,0),d.putImageData(M,0,0);for(let C=0;C<8;C++){const S=22+e()*468,w=46+e()*420,x=4+e()*5,E=9+e()*12,R=h.createRadialGradient(S,w,1,S,w,E);R.addColorStop(0,"rgba(20, 14, 10, 0.85)"),R.addColorStop(.55,"rgba(42, 30, 20, 0.45)"),R.addColorStop(1,"rgba(42, 30, 20, 0)"),h.save(),h.translate(S,w),h.scale(x/E,1),h.fillStyle=R,h.beginPath(),h.arc(0,0,E,0,Math.PI*2),h.fill(),h.restore()}Xe(h,512,512,e,18,16,14,10,.42,1.45),Xe(d,512,512,e,10,44,44,44,.36,1.2);const b=document.createElement("canvas");b.width=b.height=512;const _=b.getContext("2d");_.save(),_.translate(512*.5+(e()-.5)*32,512*(s===1?.34:.46)+(e()-.5)*18),_.rotate((e()-.5)*.05),_.font='bold 52px "Courier New", Consolas, monospace',_.textAlign="center",_.textBaseline="middle",_.fillStyle=r.stencilCol,_.fillText(r.stencil,0,-14),_.fillStyle=s===1?"rgba(118, 42, 34, 0.55)":"rgba(92, 82, 58, 0.48)",_.fillRect(-105,16,210,4),_.font='bold 26px "Courier New", Consolas, monospace',_.fillStyle=r.stencilCol,_.fillText(r.sub,0,42),_.globalCompositeOperation="destination-out",_.fillStyle="rgba(0,0,0,1)";for(const C of[-78,-28,22,72])_.fillRect(C,-52,4.5,118);_.fillRect(-135,-18,270,3);for(let C=0;C<340;C++){const S=(e()-.5)*290,w=(e()-.5)*130,x=1+e()*3.8;_.globalAlpha=.25+e()*.65,_.beginPath(),_.arc(S,w,x,0,Math.PI*2),_.fill()}_.restore(),h.save(),h.globalAlpha=.85,h.drawImage(b,0,0),h.restore();for(let C=0;C<p;C++){const S=C*m;for(const w of[22,490])for(const x of[S+22,S+m-22]){const E=h.createRadialGradient(x,w,2,x,w,14);E.addColorStop(0,"rgba(44, 24, 14, 0.62)"),E.addColorStop(1,"rgba(44, 24, 14, 0)"),h.fillStyle=E,h.beginPath(),h.arc(x,w,14,0,Math.PI*2),h.fill(),h.fillStyle="rgba(20, 17, 15, 0.9)",h.beginPath(),h.arc(x,w,3.6,0,Math.PI*2),h.fill(),u.fillStyle="rgb(225, 225, 225)",u.beginPath(),u.arc(x,w,3.4,0,Math.PI*2),u.fill()}}return new Le({map:pe(o,!0,1,1),normalMap:pe(ns(l,1.9),!1,1,1),normalScale:new At(.7,.7),roughnessMap:pe(c,!1,1,1),roughness:.93,metalness:.03,envMapIntensity:.14})}function Hd(){return Je("tableTop",T_)}function T_(){const t=_n(5519),e=nn(96,2293),n=document.createElement("canvas"),i=document.createElement("canvas"),a=document.createElement("canvas");n.width=i.width=a.width=512,n.height=i.height=a.height=512;const r=n.getContext("2d"),o=i.getContext("2d"),l=a.getContext("2d"),c=r.createImageData(512,512),h=o.createImageData(512,512),u=l.createImageData(512,512),d=In(128,e,4,4);for(let f=0;f<512;f++){const g=f/512,M=f*.25;for(let p=0;p<512;p++){const m=p/512,v=Ln(d,128,p*.25,M),b=Math.min(m,g,1-m,1-g),_=Math.max(0,Math.min(1,(.095-b)/.095)),C=Math.max(0,Math.min(1,(v-.3)/.28)),S=_*_*C,w=Math.max(0,Math.min(1,(v-.56)/.34)),x=(f*512+p)*4,E=46+v*22+w*28+S*42,R=52+v*22+w*22+S*12,I=45+v*18+w*18-S*8;c.data[x]=Math.min(255,E),c.data[x+1]=Math.min(255,R),c.data[x+2]=Math.min(255,I),c.data[x+3]=255;const L=152+v*26-S*32;h.data[x]=h.data[x+1]=h.data[x+2]=Math.max(0,Math.min(255,L)),h.data[x+3]=255;const N=128+v*52+S*82;u.data[x]=u.data[x+1]=u.data[x+2]=Math.max(0,Math.min(255,N)),u.data[x+3]=255}}r.putImageData(c,0,0),o.putImageData(h,0,0),l.putImageData(u,0,0),Xe(r,512,512,t,14,18,16,12,.34,1),Xe(l,512,512,t,8,36,36,36,.42,1),r.lineCap="round",o.lineCap="round",l.lineCap="round";for(let f=0;f<22;f++){const g=t()*512,M=t()*512,p=16+t()*78,m=t()*Math.PI*2,v=g+Math.cos(m)*p,b=M+Math.sin(m)*p,_=1.1+t()*.9;r.strokeStyle="rgba(128, 124, 114, 0.18)",r.lineWidth=_,r.beginPath(),r.moveTo(g,M),r.lineTo(v,b),r.stroke(),o.strokeStyle="rgba(98, 98, 98, 0.32)",o.lineWidth=_+.8,o.beginPath(),o.moveTo(g,M),o.lineTo(v,b),o.stroke(),l.strokeStyle="rgba(68, 68, 68, 0.38)",l.lineWidth=_+.6,l.beginPath(),l.moveTo(g,M),l.lineTo(v,b),l.stroke()}return new Le({map:pe(n,!0,1,1),normalMap:pe(ns(i,1.4),!1,1,1),normalScale:new At(.45,.45),roughnessMap:pe(a,!1,1,1),roughness:.72,metalness:.42,envMapIntensity:.28})}function w_(){return Je("batteryLabel",E_)}function E_(){const e=_n(9904),n=document.createElement("canvas");n.width=512,n.height=256;const i=n.getContext("2d");i.fillStyle="#1f221e",i.fillRect(0,0,512,256),i.fillStyle="#73855d",i.fillRect(0,0,512,66),i.fillStyle="#9c7d42",i.fillRect(0,66,512,10),i.fillStyle="#2b2d28",i.fillRect(0,218,512,38);for(const a of[128,384])i.fillStyle="#151714",i.font="bold 28px monospace",i.textAlign="center",i.fillText("R20  1.5V",a,42),i.fillStyle="#d4cfc2",i.font="bold 34px sans-serif",i.fillText("ПИТАНИЕ",a,134),i.fillStyle="#8d967c",i.font="18px monospace",i.fillText("ТЕХ. СЕРИЯ 04",a,168),i.fillStyle="#a8874b",i.font="bold 24px monospace",i.fillText("+",a,102),i.fillStyle="#9a968c",i.fillText("−",a,244);Xe(i,512,256,e,12,16,15,13,.25,1);for(let a=0;a<36;a++){i.strokeStyle=`rgba(180,175,160,${(.08+e()*.16).toFixed(2)})`,i.lineWidth=1;const r=e()*512,o=e()*256;i.beginPath(),i.moveTo(r,o),i.lineTo(r+(e()-.5)*34,o+(e()-.5)*14),i.stroke()}return new Le({map:pe(n,!0,1,1),roughness:.42,metalness:.28,emissive:new ie(2042652),emissiveIntensity:.45})}function A_(){return Je("fuseBody",C_)}function C_(){const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d");return n.fillStyle="#c8be9f",n.fillRect(0,0,256,128),n.fillStyle="#8b6830",n.fillRect(0,18,256,12),n.fillRect(0,98,256,12),n.fillStyle="#2c261c",n.font="bold 28px monospace",n.textAlign="center",n.fillText("250V 16A",256*.5,74),Xe(n,256,128,_n(411),8,42,34,24,.22,1),new Le({map:pe(e,!0,1,1),roughness:.36,metalness:.14,emissive:new ie(7032350),emissiveIntensity:.55})}function Wd(){return Je("hazardDoor",R_)}function R_(){const t=_n(6012),e=document.createElement("canvas");e.width=e.height=512;const n=e.getContext("2d");n.fillStyle="#33322f",n.fillRect(0,0,512,512),n.save(),n.beginPath(),n.rect(0,512*.72,512,512*.14),n.clip(),n.fillStyle="#1b1a18",n.fillRect(0,512*.72,512,512*.14),n.fillStyle="#8b6f39";for(let i=-512;i<512*2;i+=44)n.beginPath(),n.moveTo(i,512*.72),n.lineTo(i+22,512*.72),n.lineTo(i-16,512*.86),n.lineTo(i-38,512*.86),n.closePath(),n.fill();return n.restore(),n.fillStyle="#121210",n.fillRect(512*.495,0,512*.01,512),n.fillStyle="#141716",n.fillRect(512*.18,512*.24,512*.22,512*.26),n.fillRect(512*.6,512*.24,512*.22,512*.26),n.strokeStyle="#4e4b45",n.lineWidth=4,n.strokeRect(512*.18,512*.24,512*.22,512*.26),n.strokeRect(512*.6,512*.24,512*.22,512*.26),n.fillStyle="rgba(205, 198, 180, 0.58)",n.font="bold 42px monospace",n.textAlign="center",n.fillText("ЛИФТ",512*.5,512*.14),Xe(n,512,512,t,24,18,16,14,.42,1.8),Xe(n,512,512,t,12,74,38,18,.25,1.5),new Le({map:pe(e,!0,1,1),roughness:.6,metalness:.8})}function Xd(){return Je("puddle",P_)}function P_(){const t=nn(64,5151),e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);for(let a=0;a<256;a++)for(let r=0;r<256;r++){const o=(r/256-.5)*2,l=(a/256-.5)*2,c=Math.sqrt(o*o+l*l),h=t(r/256,a/256,5,4)*.48,u=1-Math.max(0,Math.min(1,(c+h-.58)/.14)),d=(a*256+r)*4;i.data[d]=16,i.data[d+1]=18,i.data[d+2]=16,i.data[d+3]=Math.round(u*222)}return n.putImageData(i,0,0),new Le({map:pe(e,!0,1,1),transparent:!0,opacity:.68,roughness:.08,metalness:.24,envMapIntensity:.85,depthWrite:!1})}function lo(s="olive"){return Je(`barrel_${s}`,()=>I_(s))}function I_(s){const e=_n(s==="olive"?5111:7333),n=nn(128,s==="olive"?2213:4409),i=nn(128,s==="olive"?6607:8803),a=In(128,n,4,4),r=In(128,i,4,18),o=s==="olive"?[52,60,48]:[68,42,36],l=document.createElement("canvas"),c=document.createElement("canvas"),h=document.createElement("canvas");l.width=c.width=h.width=512,l.height=c.height=h.height=512;const u=l.getContext("2d"),d=c.getContext("2d"),f=h.getContext("2d"),g=u.createImageData(512,512),M=d.createImageData(512,512),p=f.createImageData(512,512);for(let v=0;v<512;v++){const b=v/512,_=Math.max(0,1-Math.min(b,1-b)/.14),C=Math.max(0,1-Math.min(Math.abs(b-.33),Math.abs(b-.67))/.06),S=v*.25;for(let w=0;w<512;w++){const x=w*.25,E=Ln(a,128,x,S),R=Ln(r,128,x,S),I=Math.sin(w*13.7+v*41.3)*19531.17%1,L=(I-Math.floor(I))*2-1,N=E*.55+R*.45+_*.42+C*.34,k=N>.72,F=k?Math.min(1,(N-.72)/.14):0,U=N>.68&&N<=.72;let z=o[0]*(.76+R*.46)+L*4,Y=o[1]*(.76+R*.46)+L*4,Q=o[2]*(.76+R*.46)+L*3,tt=165+R*32+L*8,nt=112+E*48+R*22;if(U)z+=16,Y+=14,Q+=12,tt+=18;else if(k){const Lt=66+R*36,zt=32+R*18,K=18+R*10;z=z*(1-F)+Lt*F,Y=Y*(1-F)+zt*F,Q=Q*(1-F)+K*F,tt=128+R*48-F*28,nt=195+R*45}const Mt=.62+.38*Math.min(1,(1-b)/.25);z*=Mt,Y*=Mt,Q*=Mt;const ut=(v*512+w)*4;g.data[ut]=Math.max(0,Math.min(255,z)),g.data[ut+1]=Math.max(0,Math.min(255,Y)),g.data[ut+2]=Math.max(0,Math.min(255,Q)),g.data[ut+3]=255,M.data[ut]=M.data[ut+1]=M.data[ut+2]=Math.max(0,Math.min(255,tt)),M.data[ut+3]=255,p.data[ut]=p.data[ut+1]=p.data[ut+2]=Math.max(0,Math.min(255,nt)),p.data[ut+3]=255}}u.putImageData(g,0,0),d.putImageData(M,0,0),f.putImageData(p,0,0),u.save(),f.save();for(let v=0;v<65;v++){const b=e()*512,_=e()*512,C=10+e()*52,S=(e()-.5)*1.4;u.strokeStyle=`rgba(148, 144, 136, ${(.18+e()*.22).toFixed(2)})`,u.lineWidth=.7+e()*.9,u.beginPath(),u.moveTo(b,_),u.lineTo(b+Math.cos(S)*C,_+Math.sin(S)*C),u.stroke(),f.strokeStyle="rgba(42, 42, 42, 0.65)",f.lineWidth=1.1,f.beginPath(),f.moveTo(b,_),f.lineTo(b+Math.cos(S)*C,_+Math.sin(S)*C),f.stroke()}u.restore(),f.restore(),u.save(),u.fillStyle="rgba(176, 168, 148, 0.42)",u.fillRect(0,512*.46,512,3),u.font='bold 26px "Courier New", monospace',u.fillStyle="rgba(182, 174, 152, 0.48)",u.textAlign="center";const m=s==="olive"?"МАСЛО  200 л":"ОГНЕОПАСНО";return u.fillText(m,512*.28,512*.54),u.fillText(m,512*.78,512*.54),u.restore(),Xe(u,512,512,e,14,18,15,12,.34,1.4),new Le({map:pe(l,!0,1,1),normalMap:pe(ns(c,2.5),!1,1,1),normalScale:new At(.9,.9),roughnessMap:pe(h,!1,1,1),roughness:.72,metalness:.76})}function L_(){return Je("sensorFace",()=>{const e=_n(4417),n=document.createElement("canvas");n.width=256,n.height=184;const i=n.getContext("2d");i.fillStyle="#252421",i.fillRect(0,0,256,184);for(let a=0;a<180;a++){const r=e()*256,o=e()*184;i.fillStyle=e()>.5?"rgba(60, 58, 52, 0.14)":"rgba(14, 13, 12, 0.18)",i.fillRect(r,o,4+e()*14,2+e()*8)}i.strokeStyle="rgba(12, 11, 10, 0.85)",i.lineWidth=4,i.strokeRect(8,8,240,168),i.strokeStyle="rgba(84, 80, 72, 0.35)",i.lineWidth=1,i.strokeRect(12,12,232,160),i.fillStyle="#735a2f",i.fillRect(146,26,82,8),i.fillStyle="#1b1a18";for(let a=146;a<228;a+=14)i.beginPath(),i.moveTo(a,26),i.lineTo(a+7,26),i.lineTo(a+3,34),i.lineTo(a-4,34),i.closePath(),i.fill();i.fillStyle="rgba(162, 152, 126, 0.72)",i.font='bold 20px "Courier New", Consolas, monospace',i.textAlign="left",i.fillText("АС-4",150,128),i.font='bold 12px "Courier New", Consolas, monospace',i.fillStyle="rgba(130, 124, 110, 0.62)",i.fillText("АКУСТ.",150,146),i.fillStyle="#0e0d0c";for(let a=0;a<4;a++)i.fillRect(148+a*20,158,12,4);for(const[a,r]of[[20,20],[236,20],[20,164],[236,164]])i.fillStyle="#121110",i.beginPath(),i.arc(a,r,4.2,0,Math.PI*2),i.fill(),i.fillStyle="#48453e",i.beginPath(),i.arc(a-.5,r-.5,2.8,0,Math.PI*2),i.fill();return new Le({map:pe(n,!0,1,1),roughness:.78,metalness:.36,envMapIntensity:.18})})}function D_(){return Je("micGrille",()=>{const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#2d2b27",e.fillRect(0,0,128,128),e.fillStyle="#0a0908";for(let n=6;n<128;n+=8){const i=n/8%2*4;for(let a=6+i;a<128;a+=8)e.beginPath(),e.arc(a,n,2.3,0,Math.PI*2),e.fill()}return new Le({map:pe(t,!0,1,1),roughness:.72,metalness:.48,envMapIntensity:.22})})}function qd(){return Je("notePaper",()=>{const e=_n(7731),n=document.createElement("canvas");n.width=256,n.height=340;const i=n.getContext("2d");i.fillStyle="#bfb498",i.fillRect(0,0,256,340);const a=i.createRadialGradient(256*.5,340*.5,256*.25,256*.5,340*.5,340*.62);a.addColorStop(0,"rgba(180, 168, 138, 0)"),a.addColorStop(1,"rgba(92, 76, 52, 0.52)"),i.fillStyle=a,i.fillRect(0,0,256,340),Xe(i,256,340,e,10,62,50,34,.22,1.1);const r=i.createLinearGradient(0,340*.48,0,340*.53);r.addColorStop(0,"rgba(40, 34, 24, 0)"),r.addColorStop(.5,"rgba(40, 34, 24, 0.28)"),r.addColorStop(1,"rgba(255, 248, 224, 0.16)"),i.fillStyle=r,i.fillRect(0,340*.48,256,340*.05),i.strokeStyle="rgba(98, 36, 30, 0.55)",i.lineWidth=2,i.strokeRect(22,22,84,30),i.fillStyle="rgba(98, 36, 30, 0.62)",i.font='bold 14px "Courier New", Consolas, monospace',i.fillText("БЛОК 4",32,42),i.fillStyle="rgba(34, 30, 26, 0.72)",i.font='bold 11px "Courier New", Consolas, monospace',i.fillText("СМЕНА № 14",128,36),i.fillRect(22,66,212,1.5),i.fillStyle="rgba(32, 28, 24, 0.62)";let o=88;for(let l=0;l<14;l++){if(l===5||l===10){o+=10;continue}const c=115+e()*88;let h=22;for(;h<22+c;){const u=14+e()*34;i.fillRect(h,o,Math.min(u,22+c-h),4),h+=u+6+e()*5}o+=15}return i.strokeStyle="rgba(30, 32, 46, 0.55)",i.lineWidth=1.6,i.beginPath(),i.moveTo(148,304),i.quadraticCurveTo(176,288,194,302),i.quadraticCurveTo(208,308,224,294),i.stroke(),new Le({map:pe(n,!0,1,1),roughness:.94,metalness:.01,emissive:2499097,emissiveIntensity:.24})})}function U_(){return Je("ventGrille",()=>{const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d");n.fillStyle="#070707",n.fillRect(0,0,256,128),n.strokeStyle="#363530",n.lineWidth=14,n.strokeRect(7,7,242,114);for(let i=18;i<114;i+=13){const a=n.createLinearGradient(0,i,0,i+8);a.addColorStop(0,"#41403b"),a.addColorStop(.45,"#252420"),a.addColorStop(1,"#090908"),n.fillStyle=a,n.fillRect(14,i,228,7)}n.fillStyle="#2d2c28",n.fillRect(256*.34,14,6,100),n.fillRect(256*.66-6,14,6,100);for(const[i,a]of[[10,10],[246,10],[10,118],[246,118]])n.fillStyle="#181715",n.beginPath(),n.arc(i,a,4,0,Math.PI*2),n.fill(),n.fillStyle="#525049",n.beginPath(),n.arc(i-.5,a-.5,2.4,0,Math.PI*2),n.fill();return new Le({map:pe(e,!0,1,1),roughness:.78,metalness:.34,envMapIntensity:.16})})}function F_(){return Je("panelFace",()=>{const e=_n(6019),n=document.createElement("canvas");n.width=512,n.height=560;const i=n.getContext("2d");i.fillStyle="#2f322c",i.fillRect(0,0,512,560),Xe(i,512,560,e,18,22,20,18,.32,1.4),i.strokeStyle="rgba(10, 10, 9, 0.9)",i.lineWidth=8,i.strokeRect(18,18,476,524),i.strokeStyle="rgba(88, 90, 80, 0.32)",i.lineWidth=2,i.strokeRect(26,26,460,508),i.fillStyle="#181816",i.fillRect(62,178,388,210),i.strokeStyle="#3d3e38",i.lineWidth=4,i.strokeRect(62,178,388,210),i.fillStyle="rgba(156, 118, 52, 0.72)",i.fillRect(66,62,176,66),i.fillStyle="#181612",i.font='bold 34px "Courier New", Consolas, monospace',i.textAlign="center",i.fillText("380 В",154,96),i.font='bold 14px "Courier New", Consolas, monospace',i.fillText("ОПАСНО",154,118),i.fillStyle="#171715",i.beginPath(),i.arc(366,98,52,0,Math.PI*2),i.fill(),i.fillStyle="#aca58f",i.beginPath(),i.arc(366,98,42,0,Math.PI*2),i.fill(),i.strokeStyle="#201e1a",i.lineWidth=2;for(let a=0;a<=8;a++){const r=Math.PI*1.15+a/8*Math.PI*.7;i.beginPath(),i.moveTo(366+Math.cos(r)*28,108+Math.sin(r)*28),i.lineTo(366+Math.cos(r)*36,108+Math.sin(r)*36),i.stroke()}i.strokeStyle="#8f2d2a",i.lineWidth=2.5,i.beginPath(),i.moveTo(366,108),i.lineTo(340,82),i.stroke(),i.fillStyle="#1b1a18",i.font='bold 14px "Courier New", Consolas, monospace',i.fillText("V",366,126),i.fillStyle="rgba(176, 168, 146, 0.74)",i.font='bold 20px "Courier New", Consolas, monospace';for(let a=0;a<3;a++)i.fillText(["I","II","III"][a],118+a*138,412);i.fillStyle="rgba(138, 130, 108, 0.56)",i.font='bold 18px "Courier New", Consolas, monospace',i.fillText("ЩИТ ЛИФТА · Б-4",512*.5,498);for(const[a,r]of[[38,38],[474,38],[38,522],[474,522],[38,560*.5],[474,560*.5]])i.fillStyle="#141412",i.beginPath(),i.arc(a,r,6,0,Math.PI*2),i.fill(),i.fillStyle="#50524a",i.beginPath(),i.arc(a-1,r-1,3.6,0,Math.PI*2),i.fill();return new Le({map:pe(n,!0,1,1),roughness:.76,metalness:.32,envMapIntensity:.18})})}function N_(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),i=256*.5,a=1/i;for(let o=0;o<256;o++)for(let l=0;l<256;l++){const c=(l-i)*a,h=(o-i)*a,u=Math.hypot(c,h);if(u>=1)continue;const d=Math.exp(-u*u*14.5)*.85,f=Math.exp(-u*u*4.2)*.42,g=Math.max(0,1-u),M=Math.pow(g,1.85)*.36,p=Math.exp(-Math.pow((u-.56)/.11,2))*.045,m=Math.min(1,u*1.15),v=(Math.sin(l*12.9898+o*78.233)*43758.5453%1-.5)*1.6,b=Math.min(1,d+f+M+p),_=(o*256+l)*4;n.data[_]=Math.max(0,Math.min(255,Math.round(b*255+v))),n.data[_+1]=Math.max(0,Math.min(255,Math.round(b*(252-m*14)+v))),n.data[_+2]=Math.max(0,Math.min(255,Math.round(b*(242-m*34)+v))),n.data[_+3]=255}e.putImageData(n,0,0);const r=new es(t);return r.colorSpace=ln,r}function B_(){const e=document.createElement("canvas");e.width=128,e.height=256;const n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"rgba(255, 250, 232, 0.24)"),i.addColorStop(.35,"rgba(235, 226, 200, 0.10)"),i.addColorStop(1,"rgba(220, 210, 185, 0)"),n.fillStyle=i,n.fillRect(0,0,128,256);const a=new es(e);return a.colorSpace=ln,a}function z_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,2,64,64,62);n.addColorStop(0,"rgba(255, 250, 232, 0.52)"),n.addColorStop(.32,"rgba(235, 222, 192, 0.18)"),n.addColorStop(1,"rgba(220, 206, 175, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const i=new es(t);return i.colorSpace=ln,i}function O_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,6,64,64,62);return n.addColorStop(0,"rgba(0, 0, 0, 0.72)"),n.addColorStop(.55,"rgba(0, 0, 0, 0.36)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new es(t)}function Yd(){return Je("edgeAO",()=>{const e=document.createElement("canvas");e.width=8,e.height=128;const n=e.getContext("2d"),i=n.createImageData(8,128);for(let r=0;r<128;r++){const o=1-r/127,l=Math.round(Math.pow(o,2.15)*195);for(let c=0;c<8;c++){const h=(r*8+c)*4;i.data[h]=0,i.data[h+1]=0,i.data[h+2]=0,i.data[h+3]=l}}n.putImageData(i,0,0);const a=new es(e);return a.wrapS=ii,a.wrapT=ii,a})}function V_(){return Je("brokenConcrete",()=>{const t=nn(64,5179),e=_n(5179),n=document.createElement("canvas"),i=document.createElement("canvas"),a=document.createElement("canvas");n.width=i.width=a.width=256,n.height=i.height=a.height=256;const r=n.getContext("2d"),o=i.getContext("2d"),l=a.getContext("2d"),c=r.createImageData(256,256),h=o.createImageData(256,256),u=l.createImageData(256,256);for(let d=0;d<256;d++)for(let f=0;f<256;f++){const g=f/256,M=d/256,p=t(g,M,5,5),m=t(g+.31,M+.73,4,14),v=(e()-.5)*18,b=66+(p-.5)*44+(m-.5)*28+v,_=(d*256+f)*4;c.data[_]=Math.max(24,Math.min(130,b*1.02)),c.data[_+1]=Math.max(22,Math.min(126,b*.99)),c.data[_+2]=Math.max(20,Math.min(120,b*.92)),c.data[_+3]=255;const C=Math.max(0,Math.min(255,Math.round(p*150+m*95+(e()-.5)*35)));h.data[_]=h.data[_+1]=h.data[_+2]=C,h.data[_+3]=255;const S=Math.max(210,Math.min(255,Math.round(238-m*24)));u.data[_]=u.data[_+1]=u.data[_+2]=S,u.data[_+3]=255}r.putImageData(c,0,0),o.putImageData(h,0,0),l.putImageData(u,0,0);for(let d=0;d<65;d++){const f=e()*256,g=e()*256,M=1.5+e()*3.8,p=42+Math.floor(e()*58);r.fillStyle=`rgb(${p+4}, ${p+1}, ${p-3})`,r.beginPath(),r.arc(f,g,M,0,Math.PI*2),r.fill(),o.fillStyle=`rgb(${150+Math.floor(e()*80)}, ${150+Math.floor(e()*80)}, 180)`,o.beginPath(),o.arc(f,g,M,0,Math.PI*2),o.fill()}return new Le({map:pe(n,!0,1,1),bumpMap:pe(i,!1,1,1),bumpScale:.04,roughnessMap:pe(a,!1,1,1),roughness:.96,metalness:.02,envMapIntensity:.08})})}function G_(){return Je("rebarRibbed",()=>{const e=nn(64,7309),n=_n(7309),i=document.createElement("canvas"),a=document.createElement("canvas"),r=document.createElement("canvas"),o=document.createElement("canvas");i.width=a.width=r.width=o.width=128,i.height=a.height=r.height=o.height=256;const l=i.getContext("2d"),c=a.getContext("2d"),h=r.getContext("2d"),u=o.getContext("2d"),d=l.createImageData(128,256),f=h.createImageData(128,256),g=u.createImageData(128,256),M=new Float32Array(128*256);for(let m=0;m<256;m++){const v=m/256;for(let b=0;b<128;b++){const _=b/128,C=e(_,v,4,6),S=e(_+.41,v+.27,4,14),w=Math.exp(-Math.pow((Math.abs(_-.5)-.48)*28,2))+Math.exp(-Math.pow(_*28,2)),x=Math.sin((v*22+(_<.5?_:1-_)*3.4)*Math.PI*2),E=Math.max(0,x)*(1-w*.5),R=.35+E*.48+w*.22+(C-.5)*.16-S*.12;M[m*128+b]=R;const I=Math.max(0,Math.min(1,(C-.26)*1.65+(1-E)*.28+(n()-.5)*.1)),L=46+E*24+w*12,N=L*(1-I)+(112+S*46)*I,k=L*(1-I)+(56+S*28)*I,F=L*(1-I)+(30+S*16)*I,U=(m*128+b)*4;d.data[U]=Math.max(18,Math.min(175,N)),d.data[U+1]=Math.max(16,Math.min(125,k)),d.data[U+2]=Math.max(14,Math.min(95,F)),d.data[U+3]=255;const z=Math.round(145+I*102-E*24);f.data[U]=f.data[U+1]=f.data[U+2]=Math.max(95,Math.min(252,z)),f.data[U+3]=255;const Y=Math.round(195*(1-I*.85));g.data[U]=g.data[U+1]=g.data[U+2]=Math.max(18,Math.min(210,Y)),g.data[U+3]=255}}l.putImageData(d,0,0),h.putImageData(f,0,0),u.putImageData(g,0,0);const p=c.createImageData(128,256);for(let m=0;m<256;m++)for(let v=0;v<128;v++){const b=M[m*128+(v-1+128)%128],_=M[m*128+(v+1)%128],C=M[(m-1+256)%256*128+v],S=M[(m+1)%256*128+v],w=(b-_)*3.8,x=(C-S)*3.8,E=1,R=Math.hypot(w,x,E),I=(m*128+v)*4;p.data[I]=Math.round((w/R*.5+.5)*255),p.data[I+1]=Math.round((x/R*.5+.5)*255),p.data[I+2]=Math.round((E/R*.5+.5)*255),p.data[I+3]=255}return c.putImageData(p,0,0),new Le({map:pe(i,!0,1,2),normalMap:pe(a,!1,1,2),normalScale:new At(1.15,1.15),roughnessMap:pe(r,!1,1,2),metalnessMap:pe(o,!1,1,2),roughness:.92,metalness:.78,envMapIntensity:.36})})}function $d(){return Je("floorGrime",()=>{const t=nn(64,8821),e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){const l=(o/256-.5)*2,c=(r/256-.5)*2,h=Math.hypot(l,c),u=t(o/256,r/256,4,4),d=Math.max(0,1-(h+(u-.5)*.65)/.88),f=Math.round(Math.pow(d,1.8)*165),g=(r*256+o)*4;i.data[g]=14+Math.round(u*12),i.data[g+1]=13+Math.round(u*10),i.data[g+2]=10+Math.round(u*8),i.data[g+3]=f}n.putImageData(i,0,0);const a=new es(e);return a.colorSpace=ln,a})}const rt=3.6,Ie=3.35,ir={1:["#############","#...#...#...#","#...#.#...#.#","#.#...#.#...#","#.#.###.#.###","#...#...#...#","###.#.#.#.###","#...#.#.#...#","#.#...#...#.#","#...#...#...#","#############"],2:["#############","#...#...#...#","#.#.#.#.#.#.#","#.....#.....#","#.###...###.#","#...#...#...#","#.###.#.###.#","#...#...#...#","#.#...#...#.#","#...#...#...#","#############"]};let wc=ir[1];const fh=ir[1].length,Eo=ir[1][0].length;function k_(s,t){return new D(s*rt,0,t*rt)}function ka(s,t){return{col:Math.max(0,Math.min(Eo-1,Math.round(s/rt))),row:Math.max(0,Math.min(fh-1,Math.round(t/rt)))}}function ke(s,t){return t<0||t>=fh||s<0||s>=Eo?!1:wc[t][s]!=="#"}function Sl(s,t,e,n){const i=e-s,a=n-t,r=Math.hypot(i,a);if(r<.6)return 0;const o=Math.min(48,Math.ceil(r/.45));let l=0,c=-1;for(let h=1;h<o;h++){const u=h/o,d=ka(s+i*u,t+a*u);if(ke(d.col,d.row))c=-1;else{const f=d.row*Eo+d.col;if(f!==c&&(l++,c=f,l>=3))return 3}}return l}function H_(s,t,e,n){if(!ke(e,n))return[];const i=(u,d)=>`${u},${d}`,a=[{c:s,r:t}],r=new Map;r.set(i(s,t),null);const o=[[1,0],[-1,0],[0,1],[0,-1]];let l=!1;for(;a.length>0;){const u=a.shift();if(u.c===e&&u.r===n){l=!0;break}for(const[d,f]of o){const g=u.c+d,M=u.r+f,p=i(g,M);ke(g,M)&&!r.has(p)&&(r.set(p,u),a.push({c:g,r:M}))}}if(!l)return[];const c=[];let h={c:e,r:n};for(;h;)c.push(h),h=r.get(i(h.c,h.r));return c.reverse(),c.length>1&&c.shift(),c}function bl(s,t,e,n=0,i=.78,a=.86,r=.58){const o=new mn;o.position.set(s,0,t),o.rotation.y=n;const l=a*.5-.055,c=r*.5-.055,h=new ee(.042,i-.03,.042),u=new ee(.068,.024,.068);for(const C of[-1,1])for(const S of[-1,1]){const w=new it(h,e.darkMetalMat);w.position.set(C*l,(i-.03)*.5+.012,S*c),w.castShadow=!0,w.receiveShadow=!0,o.add(w);const x=new it(u,e.rubberMat);x.position.set(C*l,.012,S*c),o.add(x)}const d=new ee(a-.09,.048,.022),f=new ee(.022,.048,r-.09);for(const C of[-1,1]){const S=new it(d,e.metalMat);S.position.set(0,i-.062,C*c),o.add(S)}for(const C of[-1,1]){const S=new it(f,e.metalMat);S.position.set(C*l,i-.062,0),o.add(S)}const g=i*.28,M=new it(new ee(a-.08,.018,r-.08),e.darkMetalMat);M.position.set(0,g,0),M.receiveShadow=!0,o.add(M);const p=new it(new ee(a,.034,r),e.metalMat);p.position.set(0,i-.017,0),p.castShadow=!0,p.receiveShadow=!0,o.add(p);const m=new it(new ee(a-.026,.012,r-.026),e.tableTopMat);m.position.set(0,i+.002,0),m.receiveShadow=!0,o.add(m);const v=new it(new ee(a,.042,.018),e.metalMat);v.position.set(0,i+.021,-r*.5+.009),o.add(v);const b=new fe(.009,.009,.01,6);for(const C of[-1,1])for(const S of[-1,1]){const w=new it(b,e.brassMat);w.position.set(C*(a*.5-.035),i+.009,S*(r*.5-.035)),o.add(w)}const _=new it(new ee(.22,.12,.16),e.woodMat);_.position.set(-a*.22,g+.068,.04),_.rotation.y=.28,o.add(_);for(let C=0;C<3;C++){const S=new it(new fe(.014,.014,.01,6),e.chromeMat);S.position.set(a*.3+(C-1)*.035,i+.013,-.1+C%2*.04),o.add(S)}return{group:o,topY:i+.008}}function W_(s){const t=new mn,e=new it(new fe(.044,.044,.168,20,1,!0),s.batteryLabelMat);t.add(e);const n=new it(new fe(.0445,.0445,.014,20),s.chromeMat);n.position.y=.086,t.add(n);const i=new it(new fe(.0445,.043,.014,20),s.chromeMat);i.position.y=-.086,t.add(i);const a=new it(new Pi(.03,.0045,8,20),s.rubberMat);a.rotation.x=Math.PI*.5,a.position.y=.094,t.add(a);const r=new it(new fe(.02,.024,.008,16),s.brassMat);r.position.y=.097,t.add(r);const o=new it(new fe(.014,.015,.014,16),s.brassMat);o.position.y=.106,t.add(o);const l=new it(new fe(.026,.026,.004,16),s.darkMetalMat);return l.position.y=-.094,t.add(l),{group:t,haloColor:8955004}}function X_(s){const t=new mn,e=new it(new fe(.048,.048,.24,20),s.fuseBodyMat);e.rotation.z=Math.PI*.5,t.add(e);for(const a of[-1,1]){const r=new it(new fe(.054,.054,.068,20),s.brassMat);r.rotation.z=Math.PI*.5,r.position.x=a*.142,t.add(r);const o=new it(new fe(.062,.062,.012,20),s.brassMat);o.rotation.z=Math.PI*.5,o.position.x=a*.11,t.add(o);const l=new it(new ee(.036,.012,.038),s.chromeMat);l.position.x=a*.19,t.add(l)}const n=new it(new ee(.08,.022,.022),s.rubberMat);n.position.set(0,.041,0),t.add(n);const i=new it(new fe(.003,.003,.074,6),new ni({color:15122282}));return i.rotation.z=Math.PI*.5,i.position.set(0,.046,0),t.add(i),{group:t,haloColor:12095302}}function q_(s,t,e,n=0,i=null){const a=new mn;a.position.set(s,e,t),a.rotation.y=n;const r=i||qd(),o=new it(new ee(.22,.005,.3),r);return a.add(o),a}function Y_(s,t,e){const n=new mn;n.position.set(s,0,t);const i=new fe(.14,.14,Ie,14);{const f=i.attributes.uv;for(let g=0;g<f.count;g++)f.setXY(g,f.getX(g)*.6,f.getY(g)*(Ie/1.6));f.needsUpdate=!0}const a=new it(i,e.pipeMat);a.position.y=Ie*.5,n.add(a);const r=new it(new fe(.21,.21,.36,14),e.darkMetalMat);r.position.y=1.32,n.add(r);const o=new it(new fe(.035,.035,.24,10),e.chromeMat);o.rotation.x=Math.PI*.5,o.position.set(0,1.32,.22),n.add(o);const l=new mn;l.position.set(0,1.32,.32);const c=new Le({color:8137252,roughness:.56,metalness:.45,emissive:3871246,emissiveIntensity:.45}),h=new it(new Pi(.22,.028,10,22),c);l.add(h);for(let f=0;f<4;f++){const g=new it(new fe(.016,.016,.42,8),c);g.rotation.z=f*Math.PI/4,l.add(g)}const u=new it(new fe(.048,.048,.05,10),e.brassMat);u.rotation.x=Math.PI*.5,l.add(u),n.add(l);const d={color:new ie(10369838),intensity:1.4,distance:4.4,pos:new D(s,1.35,t)};return{group:n,wheel:l,light:d,valveRed:c}}function Zd(s,t=1){wc=ir[t]||ir[1];const e=new mn;s.add(e);const{wallMat:n,wallAltMat:i,wallCleanMat:a,wallStencilMat:r}=dh(),o=Vd(),l=Gd(),c=jr([70,68,63]),h=jr([40,39,36]),u=jr([80,60,48]),d=[Qs(0),Qs(1),Qs(2)],f=d[0],g=Hd(),M=w_(),p=A_(),m=lo("olive"),v=lo("red"),b=kd(),_=Wd(),C=Xd(),S=L_(),w=D_(),x=qd(),E=U_(),R=F_(),I=B_(),L=z_(),N=O_(),k=Yd(),F=$d(),U=new ni({map:k,transparent:!0,depthWrite:!1,opacity:.92}),z=new ni({map:F,transparent:!0,depthWrite:!1,opacity:.72}),Y=new ni({map:N,transparent:!0,depthWrite:!1,opacity:.78}),Q=(Z,j,J,W)=>{const vt=new it(new Un(J,W),Y);return vt.rotation.x=-Math.PI*.5,vt.position.set(Z,.008,j),e.add(vt),vt},tt=new Le({color:1315858,roughness:.9,metalness:.05}),nt=new Le({color:2105116,roughness:.78,metalness:.42}),Mt=new Le({color:723722,roughness:.42,metalness:.14}),ut=new Le({color:7218464,roughness:.6}),Lt=new Le({color:9400630,roughness:.6}),zt=new Le({color:6710108,roughness:.54,metalness:.56,envMapIntensity:.22}),K=new Le({color:7297588,roughness:.54,metalness:.56,envMapIntensity:.22}),dt={metalMat:c,darkMetalMat:h,pipeMat:u,woodMat:f,tableTopMat:g,batteryLabelMat:M,fuseBodyMat:p,rubberMat:tt,chromeMat:zt,brassMat:K},ct=[],kt=[],Ot=[],Wt=[],ye=[],te=[],_e=[],jt=[],ae=new ee(rt,Ie,rt),Fe=new Un(rt,rt),Ne=new Un(rt,rt),De=(Z,j,J,W=1.8)=>{const vt=new ee(Z,j,J),O=vt.attributes.uv,xt=[[J/W,j/W],[J/W,j/W],[Z/W,J/W],[Z/W,J/W],[Z/W,j/W],[Z/W,j/W]];for(let ft=0;ft<6;ft++){const[ht,_t]=xt[ft];for(let Gt=0;Gt<4;Gt++){const Yt=ft*4+Gt;O.setXY(Yt,O.getX(Yt)*ht,O.getY(Yt)*_t)}}return O.needsUpdate=!0,vt},V=(Z,j,J=10,W=1.8)=>{const vt=new fe(Z,Z,j,J),O=vt.attributes.uv,xt=Math.max(.5,2*Math.PI*Z/W),ft=j/W;for(let ht=0;ht<O.count;ht++)O.setXY(ht,O.getX(ht)*xt,O.getY(ht)*ft);return O.needsUpdate=!0,vt},$e=De(rt,.26,.42,2.2),ce=De(.06,.31,.48,1.2),Ee=De(.28,.22,rt,2.4),Rt=De(rt,.22,.08,1.8),Ye=De(.08,.22,rt,1.8),P=De(rt,.14,.11,2.4),T=De(.11,.14,rt,2.4),H=De(.24,Ie,.24,3.2),at=V(.065,rt,10,1.6),mt=V(.055,Ie,10,1.6),bt=V(.018,1.45,6,1.2),Et=new fe(.095,.095,.08,10),et=De(.24,.22,2.42,1.8),lt=new Set(["2,0","6,4","10,4","4,8","10,8"]),Ct={mat:[],alt:[],clean:[],stencil:[]},Nt=[],wt=[],St=[],oe=[],ue=[],Ht={beam:[],duct:[],flangeDuct:[],grille:[],pipe:[],hanger:[],flange:[],bbNS:[],bbEW:[],crownNS:[],crownEW:[],pilaster:[],cap:[],foot:[]},B=new ee(.62,.032,.28),Tt=new ee(.04,.42,.04),st=new ee(.3,.14,.3),Ft=new ee(.3,.24,.3),gt=(Z,j,J,W,vt=0)=>{const O=new Re;vt!==0?(dn.setFromEuler(new Cn(0,0,vt)),rn.set(j,J,W),O.compose(rn,dn,Vi)):O.makeTranslation(j,J,W),Z.push(O)},pt=.72,Kt=new Un(rt,pt),de=new Un(rt,.56),Ze=new Un(1.5,1.5),Ae=new Re,dn=new Li,rn=new D,Vi=new D(1,1,1),oi=(Z,j,J,W)=>{const vt=W?.28:pt*.5,O=W?Ie-.007:.007;let xt=0,ft=0,ht=0;J==="n"?(ft=-rt*.5+vt,ht=0):J==="s"?(ft=rt*.5-vt,ht=Math.PI):J==="w"?(xt=-rt*.5+vt,ht=Math.PI*.5):(xt=rt*.5-vt,ht=-Math.PI*.5);const _t=new Li().setFromEuler(new Cn(W?Math.PI*.5:-Math.PI*.5,W?ht+Math.PI:ht,0,"YXZ")),Gt=new Re().compose(new D(Z+xt,O,j+ft),_t,Vi);W?oe.push(Gt):St.push(Gt)},Cs=G_(),cr=V_(),Zn=new ah(.046,1);{const Z=Zn.attributes.position;for(let j=0;j<Z.count;j++){const J=Z.getX(j),W=Z.getY(j),vt=Z.getZ(j),O=.72+.44*(Math.abs(Math.sin(J*73.1+W*41.7+vt*59.3)*43758.5453)%1);Z.setXYZ(j,J*O,W*O*.78,vt*O)}Zn.computeVertexNormals()}const Rs=[],Ps=new Map,hr=Z=>{if(!Ps.has(Z)){const j=Z.clone();j.vertexColors=!0,Ps.set(Z,j)}return Ps.get(Z)},is=new Cn,Kn=(Z,j,J,W)=>{const vt=Math.sin(Z*127.1+j*311.7+J*74.7+W*19.19)*43758.5453123;return vt-Math.floor(vt)},Gi=(Z,j,J,W)=>{const vt=Math.floor(Z),O=Math.floor(j),xt=Math.floor(J),ft=Z-vt,ht=j-O,_t=J-xt,Gt=ft*ft*(3-2*ft),Yt=ht*ht*(3-2*ht),Vt=_t*_t*(3-2*_t),qt=(se,ne,yt)=>se+(ne-se)*yt;return qt(qt(qt(Kn(vt,O,xt,W),Kn(vt+1,O,xt,W),Gt),qt(Kn(vt,O+1,xt,W),Kn(vt+1,O+1,xt,W),Gt),Yt),qt(qt(Kn(vt,O,xt+1,W),Kn(vt+1,O,xt+1,W),Gt),qt(Kn(vt,O+1,xt+1,W),Kn(vt+1,O+1,xt+1,W),Gt),Yt),Vt)},va=(Z,j,J,W)=>Gi(Z,j,J,W)*.55+Gi(Z*2.13,j*2.13,J*2.13,W+11)*.3+Gi(Z*4.41,j*4.41,J*4.41,W+29)*.15,_i=(Z,j,J)=>{const W=Math.max(0,Math.min(1,(J-Z)/(j-Z)));return W*W*(3-2*W)},Co=(Z,j,J,W,vt)=>{const O=rt*.5,xt=rt*.5,ft=Ie*.5,ht=new ee(rt,Ie,rt,20,38,20),_t=ht.attributes.position,Gt=ht.attributes.normal,Yt=ht.attributes.uv,Vt=yt=>Math.sign(yt)*(1-Math.pow(1-Math.abs(yt),2.35));for(let yt=0;yt<_t.count;yt++){const be=Vt(_t.getX(yt)/O)*O,le=_t.getY(yt),Qt=Vt(_t.getZ(yt)/xt)*xt;_t.setXYZ(yt,be,le,Qt);const Se=Gt.getX(yt),Oe=Gt.getZ(yt);Se>.5?Yt.setXY(yt,.5-Qt/rt,.5+le/Ie):Se<-.5?Yt.setXY(yt,.5+Qt/rt,.5+le/Ie):Oe>.5?Yt.setXY(yt,.5+be/rt,.5+le/Ie):Oe<-.5&&Yt.setXY(yt,.5-be/rt,.5+le/Ie)}const qt=W.map(([yt,be],le)=>{const Qt=vt+le*97+yt*13+be*29,Se=Oe=>Math.abs(Math.sin(Qt*12.9898+Oe*78.233)*43758.5453)%1;return{kx:yt,kz:be,seed:Qt,h:Se,yCenter:.72+Se(1)*1.12,halfH:.34+Se(2)*.36,reachX:.16+Se(3)*.22,reachZ:.16+Se(4)*.22,maxDepth:.095+Se(5)*.065,skew:(Se(6)-.5)*.45}}),se=new Float32Array(_t.count*3);for(let yt=0;yt<_t.count;yt++){let be=_t.getX(yt),le=_t.getY(yt),Qt=_t.getZ(yt);const Se=le+ft;let Oe=1,zn=1,Tn=1;for(const tn of qt){const Hn=O-tn.kx*be,jn=xt-tn.kz*Qt,Pe=Math.max(tn.reachX,tn.reachZ);if(Se<.26||Se>Ie-.26||Hn>Pe+.12||jn>Pe+.12)continue;const fn=va(Hn*5.2,Se*3.8,jn*5.2,tn.seed),xn=va(Hn*12.5,Se*9.5,jn*12.5,tn.seed+47),on=Se-tn.yCenter+tn.skew*(Hn-jn),wn=Math.abs(on)/tn.halfH+(fn-.5)*.52;if(wn>=1.25)continue;const Dn=tn.reachX*(.62+fn*.72),Mi=tn.reachZ*(.62+fn*.72),ki=Math.hypot(Hn/Dn,jn/Mi)+(xn-.5)*.34,Lo=1-_i(.18,1.05,wn),Ef=1-_i(.08,1,ki),Lh=Lo*Ef;if(Lh>.001){const ur=.62+xn*.56,li=tn.maxDepth*Math.pow(Lh,.78)*ur;be-=tn.kx*li*.74,Qt-=tn.kz*li*.74;const Do=Math.min(.012,li*.16);le+=(xn-.5)*Do*1.4,be+=(fn-.5)*Do,Qt+=(xn-.5)*Do;const Uo=_i(.002,.032,li),Fo=Math.max(0,1-Math.hypot(Hn,jn)/.11)*Math.max(0,.9-wn)*_i(0,.05,li),No=.2+.17*(1-Math.min(1,li/tn.maxDepth))+(xn-.5)*.07,Af=No*1.05+Fo*.18,Cf=No*.99+Fo*.05,Rf=No*.91-Fo*.03;Oe=Math.min(Oe,1+(Af-1)*Uo),zn=Math.min(zn,1+(Cf-1)*Uo),Tn=Math.min(Tn,1+(Rf-1)*Uo)}else{const ur=(1-_i(.95,1.24,ki))*(1-_i(.55,1.15,wn));if(ur>.01){const li=ur*.16;Oe=Math.min(Oe,1-li*.45),zn=Math.min(zn,1-li*.52),Tn=Math.min(Tn,1-li*.72)}}}_t.setXYZ(yt,be,le,Qt),se[yt*3]=Oe,se[yt*3+1]=zn,se[yt*3+2]=Tn}ht.setAttribute("color",new gn(se,3)),ht.computeVertexNormals();const ne=new it(ht,hr(J));ne.position.set(Z,ft,j),ne.receiveShadow=!0,e.add(ne);for(const yt of qt){const be=new mn,le=yt.maxDepth*.34,Qt=Math.max(.3,yt.yCenter-yt.halfH*.88),Se=Math.min(Ie-.3,yt.yCenter+yt.halfH*.88),Oe=Se-Qt,zn=[],Tn=[],tn=2;for(let Pe=0;Pe<tn;Pe++){const fn=le+(Pe===0?.008:.044),xn=le+(Pe===0?.044:.008),on=Z+yt.kx*(O-fn),wn=j+yt.kz*(xt-xn);zn.push(on),Tn.push(wn);const Dn=(yt.h(12+Pe)-.35)*.022,Mi=(yt.h(16+Pe)-.5)*.014,ki=new Zr([new D(on-yt.kx*.018,Qt-.04,wn-yt.kz*.018),new D(on+yt.kx*Dn*.65,Qt+Oe*.32,wn+yt.kz*(Dn*.45+Mi)),new D(on+yt.kx*Dn,Qt+Oe*.56,wn+yt.kz*(Dn*.72-Mi)),new D(on+yt.kx*Dn*.4,Qt+Oe*.78,wn+yt.kz*Dn*.35),new D(on-yt.kx*.018,Se+.04,wn-yt.kz*.018)]),Lo=new it(new Ga(ki,14,.0074,8,!1),Cs);be.add(Lo)}const Hn=Oe>.62?3:2;for(let Pe=0;Pe<Hn;Pe++){const fn=Qt+Oe*((Pe+1)/(Hn+1))+(yt.h(22+Pe)-.5)*.045,xn=(yt.h(27+Pe)-.5)*.032,on=new Zr([new D(Z+yt.kx*(O-le-.14),fn-xn,j+yt.kz*(xt-le-.025)),new D(Z+yt.kx*(O-le-.01),fn,j+yt.kz*(xt-le-.01)),new D(Z+yt.kx*(O-le-.025),fn+xn,j+yt.kz*(xt-le-.14))]);be.add(new it(new Ga(on,10,.0045,7,!1),Cs));const wn=zn[Pe%2],Dn=Tn[Pe%2],Mi=new Pi(.0105,.0018,5,10),ki=new it(Mi,Cs);ki.position.set(wn,fn,Dn),ki.rotation.set(Math.PI*.35+yt.h(32+Pe)*.4,yt.h(36+Pe)*3.1,.5),be.add(ki)}e.add(be);const jn=4+Math.floor(yt.h(40)*4);for(let Pe=0;Pe<jn;Pe++){const fn=yt.h(45+Pe)*Math.PI*.5,xn=.06+yt.h(55+Pe)*.42,on=Z+yt.kx*(O+Math.cos(fn)*xn),wn=j+yt.kz*(xt+Math.sin(fn)*xn),Dn=.36+yt.h(65+Pe)*.85,Mi=Dn*(.28+yt.h(75+Pe)*.28);rn.set(on,Mi*.024,wn),is.set(yt.h(80+Pe)*3,yt.h(85+Pe)*3,yt.h(90+Pe)*3),dn.setFromEuler(is),Rs.push(new Re().compose(rn,dn,new D(Dn,Mi,Dn*(.72+yt.h(95+Pe)*.4))))}}};for(let Z=0;Z<fh;Z++)for(let j=0;j<Eo;j++){const J=j*rt,W=Z*rt;if(wc[Z][j]==="#"){const vt=lt.has(`${j},${Z}`),O=(j*7+Z*13)%4,xt=vt?r:O===0?n:O===1?i:a,ft=[];if(!vt)for(const[_t,Gt]of[[-1,-1],[1,-1],[-1,1],[1,1]])ke(j+_t,Z)&&ke(j,Z+Gt)&&ke(j+_t,Z+Gt)&&(j*19+Z*23+(_t+2)*11+(Gt+2)*13+t*7)%9<3&&ft.push([_t,Gt]);ft.length>0?Co(J,W,xt,ft,j*43+Z*29+t*17):(Ae.makeTranslation(J,Ie*.5,W),vt?Ct.stencil.push(Ae.clone()):O===0?Ct.mat.push(Ae.clone()):O===1?Ct.alt.push(Ae.clone()):Ct.clean.push(Ae.clone()));const ht={minX:J-rt*.5,maxX:J+rt*.5,minZ:W-rt*.5,maxZ:W+rt*.5};ct.push(ht),kt.push(ht)}else{if(jt.push({c:j,r:Z}),dn.setFromEuler(new Cn(-Math.PI*.5,0,0)),rn.set(J,0,W),Nt.push(new Re().compose(rn,dn,Vi)),dn.setFromEuler(new Cn(Math.PI*.5,0,0)),rn.set(J,Ie,W),wt.push(new Re().compose(rn,dn,Vi)),j%2===1&&gt(Ht.beam,J-rt*.42,Ie-.11,W),ke(j,Z-1)||(gt(Ht.duct,J,Ie-.16,W-rt*.36),gt(Ht.flangeDuct,J-rt*.47,Ie-.16,W-rt*.36),j%2===0&&gt(Ht.grille,J,Ie-.3,W-rt*.36)),!ke(j,Z+1)){for(const O of[-.22,-.36])gt(Ht.pipe,J,Ie+O,W+rt*.38,Math.PI*.5);for(const O of[-rt*.35,rt*.35])gt(Ht.hanger,J+O,Ie-.21,W+rt*.38);gt(Ht.flange,J-rt*.44,Ie-.22,W+rt*.38,Math.PI*.5)}if(!ke(j-1,Z)&&!ke(j,Z-1)){const O=new it(mt,u);O.position.set(J-rt*.43,Ie*.5,W-rt*.43),e.add(O);for(const xt of[.85,2.25]){const ft=new it(new fe(.08,.08,.06,10),nt);ft.position.set(J-rt*.43,xt,W-rt*.43),e.add(ft)}}if((j+Z)%3===0&&!ke(j,Z+1)){const O=new it(new ee(.22,.24,.08),nt);O.position.set(J-.8,1.85,W+rt*.475),e.add(O);const xt=new it(bt,nt);xt.position.set(J-.8,2.6,W+rt*.475),e.add(xt)}if(ke(j,Z-1)||(gt(Ht.bbNS,J,.11,W-rt*.48),gt(Ht.crownNS,J,Ie-.07,W-rt*.47),oi(J,W,"n",!1),oi(J,W,"n",!0)),ke(j,Z+1)||(gt(Ht.bbNS,J,.11,W+rt*.48),gt(Ht.crownNS,J,Ie-.07,W+rt*.47),oi(J,W,"s",!1),oi(J,W,"s",!0)),ke(j-1,Z)||(gt(Ht.bbEW,J-rt*.48,.11,W),gt(Ht.crownEW,J-rt*.47,Ie-.07,W),oi(J,W,"w",!1),oi(J,W,"w",!0)),ke(j+1,Z)||(gt(Ht.bbEW,J+rt*.48,.11,W),gt(Ht.crownEW,J+rt*.47,Ie-.07,W),oi(J,W,"e",!1),oi(J,W,"e",!0)),(j*11+Z*7)%2===0){const O=(j*37+Z*53)%100/100,xt=J+(O-.5)*1.4,ft=W+((j*19+Z*41)%100/100-.5)*1.4,ht=.65+O*.85,_t=new Li().setFromEuler(new Cn(-Math.PI*.5,O*Math.PI*2,0,"YXZ"));ue.push(new Re().compose(new D(xt,.005,ft),_t,new D(ht,ht*(.75+O*.4),1)))}const vt=[[-1,-1,!ke(j-1,Z)&&!ke(j,Z-1)],[1,-1,!ke(j+1,Z)&&!ke(j,Z-1)],[-1,1,!ke(j-1,Z)&&!ke(j,Z+1)],[1,1,!ke(j+1,Z)&&!ke(j,Z+1)]];for(const[O,xt,ft]of vt){if(!ft)continue;const ht=J+O*(rt*.465),_t=W+xt*(rt*.465);gt(Ht.pilaster,ht,Ie*.5,_t),gt(Ht.cap,ht,Ie-.07,_t),gt(Ht.foot,ht,.12,_t)}if((j+Z)%2===1&&!ke(j,Z-1)){const O=W-rt*.5,xt=J-1.15,ft=J+1.15,ht=2.52;for(const Yt of[xt,ft]){const Vt=new it(new ee(.18,.2,.09),h);Vt.position.set(Yt,ht,O+.045),e.add(Vt);const qt=new it(new fe(.022,.022,.06,8),K);qt.rotation.z=Math.PI*.5,qt.position.set(Yt+(Yt<J?.1:-.1),ht-.02,O+.065),e.add(qt)}const _t=new Zr([new D(xt+.1,ht-.02,O+.065),new D(J-.42,ht-.22,O+.085),new D(J+.42,ht-.24,O+.085),new D(ft-.1,ht-.02,O+.065)]),Gt=new it(new Ga(_t,18,.015,7,!1),Mt);e.add(Gt);for(const[Yt,Vt]of[[.28,ut],[.72,Lt]]){const qt=_t.getPoint(Yt),se=new it(new fe(.02,.02,.036,8),Vt);se.rotation.z=Math.PI*.5,se.position.copy(qt),e.add(se)}}if((j*7+Z*13)%3===0){const O=2+(j+Z)%2;for(let xt=0;xt<O;xt++){const ft=(j*17+Z*29+xt*11)%100/100*Math.PI*2,ht=.85+(xt*37+j)%10*.05,_t=J+Math.cos(ft)*ht,Gt=W+Math.sin(ft)*ht,Yt=.09+xt*13%6*.025,Vt=.045+xt*19%4*.015,qt=.08+xt*11%5*.022,se=new it(new bo(Math.max(Yt,qt)*.58,0),xt%3===0?h:n);se.scale.set(1,Vt/Math.max(Yt,qt),qt/Yt),se.position.set(_t,Vt*.55,Gt),se.rotation.set(xt*.6,xt*1.3,xt*.4),e.add(se),Ot.push({kind:"debris",mesh:se,material:xt%3===0?"metal":"concrete",mass:xt%3===0?1.8:1.3}),te.push({type:"debris",label:xt%3===0?"Подобрать обломок":"Подобрать камень",group:se,hitPos:se.position.clone(),radius:.7,collected:!1})}}}}const Ge=(Z,j,J,W=!0)=>{if(!J.length)return;const vt=new Sd(Z,j,J.length);for(let O=0;O<J.length;O++)vt.setMatrixAt(O,J[O]);vt.instanceMatrix.needsUpdate=!0,vt.receiveShadow=W,e.add(vt)};Ge(ae,n,Ct.mat,!0),Ge(ae,i,Ct.alt,!0),Ge(ae,a,Ct.clean,!0),Ge(ae,r,Ct.stencil,!0),Ge(Fe,o,Nt,!0),Ge(Ne,l,wt,!1),Ge(Kt,U,St,!1),Ge(de,U,oe,!1),Ge(Ze,z,ue,!1),Ge(Ee,l,Ht.beam,!1),Ge($e,c,Ht.duct,!1),Ge(ce,nt,Ht.flangeDuct,!1),Ge(B,E,Ht.grille,!1),Ge(at,u,Ht.pipe,!1),Ge(Tt,nt,Ht.hanger,!1),Ge(Et,nt,Ht.flange,!1),Ge(Rt,nt,Ht.bbNS,!1),Ge(Ye,nt,Ht.bbEW,!1),Ge(P,l,Ht.crownNS,!1),Ge(T,l,Ht.crownEW,!1),Ge(H,n,Ht.pilaster,!1),Ge(st,nt,Ht.cap,!1),Ge(Ft,nt,Ht.foot,!1),Ge(Zn,cr,Rs,!1);const Ro=[[2,1,1.05],[5,2,1.15],[9,2,.95],[3,5,1.1],[6,5,1.35],[9,5,1],[2,7,1.2],[7,8,1.05],[10,9,1.15]],Po=new Un(2.2,2.2);for(const[Z,j,J]of Ro){const W=new it(Po,C);W.rotation.x=-Math.PI*.5,W.position.set(Z*rt+(Z%2===0?.25:-.2),.012,j*rt+(j%2===0?-.2:.25)),W.scale.set(J,J*.85,1),W.rotation.z=(Z*1.7+j*.9)%Math.PI,e.add(W),Wt.push({x:W.position.x,z:W.position.z,radius:.88*J})}const Jn=(Z,j,J,W,vt,O=!1)=>{const xt=Z*rt,ft=j*rt,ht=new mn;ht.position.set(xt,Ie,ft);const _t=new it(new ee(.2,.06,.2),h);_t.position.y=-.03,ht.add(_t);for(const le of[-.46,.46]){const Qt=new it(new fe(.012,.012,.24,6),h);Qt.position.set(le,-.12,0),ht.add(Qt)}const Gt=new it(new ee(1.36,.045,.3),b);Gt.position.y=-.22,ht.add(Gt);for(const le of[-.155,.155]){const Qt=new it(new ee(1.36,.09,.018),b);Qt.position.set(0,-.26,le),Qt.rotation.x=le<0?.32:-.32,ht.add(Qt)}for(const le of[-.62,.62]){const Qt=new it(new ee(.06,.1,.28),h);Qt.position.set(le,-.265,0),ht.add(Qt)}const Yt=y_(J);for(const le of[-.068,.068]){const Qt=new it(new fe(.022,.022,1.18,12),Yt);Qt.rotation.z=Math.PI*.5,Qt.position.set(0,-.275,le),ht.add(Qt)}for(let le=-2;le<=2;le++){const Qt=new it(new ee(.012,.012,.31),h);Qt.position.set(le*.26,-.322,0),ht.add(Qt)}for(const le of[-.11,.11]){const Qt=new it(new ee(1.22,.01,.01),h);Qt.position.set(0,-.322,le),ht.add(Qt)}const Vt=new it(new fe(.01,.01,.22,6),tt);Vt.position.set(-.18,-.11,.05),ht.add(Vt);const qt=new za({map:L,color:J,transparent:!0,opacity:.28,depthWrite:!1,blending:Ii}),se=new $r(qt);se.position.set(0,-.32,0),se.scale.set(2,.88,1),ht.add(se);const ne=new ni({map:I,color:J,transparent:!0,opacity:.11,depthWrite:!1,side:fi,blending:Ii}),yt=new it(new fe(.32,1.55,2.75,16,1,!0),ne);yt.position.set(0,-1.68,0),ht.add(yt),e.add(ht);const be={color:new ie(J),intensity:W,distance:vt};ye.push({pos:new D(xt,Ie-.52,ft),light:be,bulbMat:Yt,haloMat:qt,coneMat:ne,baseColor:new ie(J),offColor:new ie(1447444),flicker:O,phase:Math.random()*100,baseIntensity:W,isOn:!0})};Jn(1,1,9383462,2.5,11,!1),Jn(6,1,9736582,2.6,12,!0),Jn(11,1,8685950,2.2,10,!0),Jn(2,5,9275772,2.3,11,!0),Jn(6,5,9999234,2.8,12,!0),Jn(10,5,8620157,2.1,10,!1),Jn(1,9,8815222,2.1,10,!0),Jn(6,9,9275772,2.4,11,!1),Jn(11,9,9383462,2.7,11,!1);const Io=(Z,j,J,W,vt,O,xt=!0)=>{const ft=new it(De(J,W,vt,1.4),O);return ft.position.set(Z,W*.5,j),ft.castShadow=!0,ft.receiveShadow=!0,e.add(ft),xt&&ct.push({minX:Z-J*.5,maxX:Z+J*.5,minZ:j-vt*.5,maxZ:j+vt*.5}),ft},ss=(Z,j,J="olive")=>{const W=new mn;W.position.set(Z,.47,j);const vt=J==="red"?v:m,O=new it(new fe(.305,.305,.92,36),vt);O.castShadow=!0,O.receiveShadow=!0,W.add(O);for(const ht of[-1,1]){const _t=new it(new Pi(.302,.016,12,36),h);_t.rotation.x=Math.PI*.5,_t.position.y=ht*.456,W.add(_t)}for(const ht of[-.16,.16]){const _t=new it(new Pi(.307,.015,10,36),vt);_t.rotation.x=Math.PI*.5,_t.position.y=ht,W.add(_t)}const xt=new it(new fe(.288,.288,.012,36),h);xt.position.y=.448,W.add(xt);for(const[ht,_t,Gt]of[[.14,.08,.036],[-.15,-.07,.02]]){const Yt=new it(new fe(Gt*1.25,Gt*1.35,.02,16),c);Yt.position.set(ht,.458,_t),W.add(Yt);const Vt=new it(new fe(Gt,Gt,.022,6),K);Vt.position.set(ht,.468,_t),W.add(Vt)}e.add(W);const ft=Q(Z,j,.96,.96);Ot.push({kind:"barrel",mesh:W,shadow:ft,radius:.318,height:.94,material:"metal",mass:16})},A=(Z,j,J,W,vt,O,xt=0,ft=!0,ht=0)=>{const _t=new mn;_t.position.set(Z,J+vt*.5,j),_t.rotation.y=xt;const Gt=d[ht%d.length],Yt=d[(ht+1)%d.length],Vt=new it(new ee(W-.05,vt-.05,O-.05),Gt);Vt.castShadow=!0,Vt.receiveShadow=!0,_t.add(Vt);const qt=.048,se=.068;for(const Qt of[-1,1])for(const Se of[-1,1]){const Oe=new it(new ee(se,vt,se),Yt);Oe.position.set(Qt*(W*.5-se*.45),0,Se*(O*.5-se*.45)),_t.add(Oe);for(const zn of[-1,1]){const Tn=new it(new ee(.082,.082,.082),nt);Tn.position.set(Qt*(W*.5-.036),zn*(vt*.5-.036),Se*(O*.5-.036)),_t.add(Tn)}}for(const Qt of[-1,1]){for(const Se of[-1,1]){const Oe=new it(new ee(W,se,qt),Yt);Oe.position.set(0,Qt*(vt*.5-se*.45),Se*(O*.5-qt*.45)),_t.add(Oe)}for(const Se of[-1,1]){const Oe=new it(new ee(qt,se,O),Yt);Oe.position.set(Se*(W*.5-qt*.45),Qt*(vt*.5-se*.45),0),_t.add(Oe)}}const ne=Math.hypot(W-se*1.4,vt-se*1.4),yt=Math.atan2(vt-se*1.4,W-se*1.4),be=ht%2===0?1:-1;for(const Qt of[-1,1]){const Se=new it(new ee(ne,.056,.026),Yt);Se.position.set(0,0,Qt*(O*.5-.022)),Se.rotation.z=(Qt>0?yt:-yt)*be,_t.add(Se)}e.add(_t);const le=J===0?Q(Z,j,W*1.48,O*1.48):null;return Ot.push({kind:"crate",mesh:_t,shadow:le,w:W,h:vt,d:O,material:"wood",mass:J>0?7:28}),_t};A(3*rt+1.1,1*rt-1.1,0,.9,.9,.9,.04,!0,0),A(3*rt+1.08,1*rt-1.12,.9,.72,.72,.72,-.14,!1,2),ss(1*rt-1.25,2*rt+.9,"olive"),ss(1*rt-.62,2*rt+1.22,"red"),A(7*rt+1.2,1*rt-1.1,0,1,.85,.8,-.06,!0,1),Io(9*rt-1.25,1*rt-.9,.65,2.2,1.4,c),ss(11*rt+1.25,2*rt+.7,"red"),A(1*rt-1.2,7*rt+1.1,0,.85,.85,.85,.08,!0,2),ss(3*rt+1.2,7*rt-1.1,"olive"),A(5*rt+1.25,9*rt+1.1,0,.85,.78,1.18,.03,!0,1),ss(7*rt+1.15,9*rt+1.2,"red");const G=(Z,j,J="north")=>{const W=Z*rt,vt=j*rt,O=new mn;J==="north"?O.position.set(W,2.05,vt-rt*.5+.008):J==="south"?(O.position.set(W,2.05,vt+rt*.5-.008),O.rotation.y=Math.PI):J==="west"?(O.position.set(W-rt*.5+.008,2.05,vt),O.rotation.y=Math.PI*.5):(O.position.set(W+rt*.5-.008,2.05,vt),O.rotation.y=-Math.PI*.5);const xt=new it(new ee(.3,.22,.016),nt);xt.position.z=.008,O.add(xt);const ft=new fe(.008,.008,.012,6);for(const fn of[-.125,.125])for(const xn of[-.088,.088]){const on=new it(ft,zt);on.rotation.x=Math.PI*.5,on.position.set(fn,xn,.02),O.add(on)}const ht=new it(new ee(.256,.184,.068),nt);ht.position.z=.05,O.add(ht);const _t=new it(new Un(.252,.18),S);_t.position.z=.085,O.add(_t);for(const fn of[-.132,.132])for(const xn of[-.048,0,.048]){const on=new it(new ee(.012,.012,.056),nt);on.position.set(fn,xn,.05),O.add(on)}const Gt=new it(new ee(.272,.012,.098),nt);Gt.position.set(0,.094,.062),O.add(Gt);const Yt=-.052,Vt=-.004,qt=new it(new fe(.052,.056,.028,20),nt);qt.rotation.x=Math.PI*.5,qt.position.set(Yt,Vt,.094),O.add(qt);const se=new it(new Pi(.045,.0055,8,22),tt);se.position.set(Yt,Vt,.106),O.add(se);const ne=new it(new fe(.043,.043,.008,20),w);ne.rotation.x=Math.PI*.5,ne.position.set(Yt,Vt,.106),O.add(ne);const yt=new it(new Pi(.036,.003,6,20),K);yt.position.set(Yt,Vt,.111),O.add(yt);const be=new it(new ee(.088,.005,.005),nt);be.position.set(Yt,Vt,.116),O.add(be);const le=new it(new ee(.005,.088,.005),nt);le.position.set(Yt,Vt,.116),O.add(le);const Qt=.068,Se=.024,Oe=new it(new fe(.019,.022,.018,14),nt);Oe.rotation.x=Math.PI*.5,Oe.position.set(Qt,Se,.09),O.add(Oe);const zn=new ni({color:5208136}),Tn=new it(new rh(.011,12,8),zn);Tn.scale.set(1,1,.65),Tn.position.set(Qt,Se,.096),O.add(Tn);const tn=new it(new ee(.044,.006,.022),nt);tn.position.set(Qt,Se+.019,.098),O.add(tn);const Hn=new it(new fe(.015,.017,.032,8),K);Hn.position.set(.06,.112,.048),O.add(Hn);const jn=new it(new fe(.011,.011,.52,8),Mt);jn.position.set(.06,.38,.048),O.add(jn);const Pe=new it(new ee(.046,.022,.036),nt);Pe.position.set(.06,.48,.038),O.add(Pe),e.add(O),_e.push({pos:O.position.clone(),ledMat:zn,cooldown:0,alertTimer:0})};t===1?(G(5,1,"north"),G(6,5,"north"),G(7,9,"south")):(G(5,1,"north"),G(6,7,"north"),G(7,9,"south"));const $=11*rt+rt*.49,X=9*rt,q=new it(new ee(.14,2.65,2.15),_);if(q.position.set($,1.325,X),e.add(q),t===2){const Z=new it(new Un(2.15,2.65),new ni({color:9345180}));Z.rotation.y=-Math.PI*.5,Z.position.set($+.06,1.325,X),e.add(Z)}const It=new it(et,nt);It.position.set($-.03,2.76,X),e.add(It);const Bt=new ni({color:9383210}),Pt=new it(new ee(.08,.14,.45),Bt);Pt.position.set($-.08,2.98,X),e.add(Pt);const Xt={type:"elevator",label:t===1?"Лифт закрыт":"Шлюз заблокирован",mesh:q,open:!1,openProgress:0,baseY:1.325,hitPos:new D($-.2,1.4,X),radius:1.45};te.push(Xt);let $t=null;const he=[],ge=(Z,j,J,W=!1,vt=0,O=0,xt=0)=>{const ft=Z*rt+O,ht=j*rt+xt;let _t=.82,Gt=ft,Yt=ht;if(W)_t=.834,Gt=ft+.22,Yt=ht-.12;else{const qt=bl(ft,ht,dt,vt,.74,.66,.48);e.add(qt.group),ct.push({minX:ft-.33,maxX:ft+.33,minZ:ht-.24,maxZ:ht+.24}),_t=qt.topY+.006}const Vt=q_(Gt,Yt,_t,vt+.15,x);e.add(Vt),te.push({type:"note",noteId:J,label:"Прочитать журнал",group:Vt,hitPos:new D(Gt,_t+.04,Yt),radius:.9,collected:!1})},Zt=(Z,j,J,W=0,vt=0,O=0)=>{const xt=Z*rt+vt,ft=j*rt+O,ht=bl(xt,ft,dt,W,.72,.68,.48);e.add(ht.group),Q(xt,ft,1.02,.78),Ot.push({kind:"table",mesh:ht.group,w:.68,h:.72,d:.48,material:"metal"}),ct.push({minX:xt-.34,maxX:xt+.34,minZ:ft-.24,maxZ:ft+.24});const _t=W_(dt);_t.group.rotation.order="YXZ",_t.group.rotation.z=Math.PI*.5,_t.group.rotation.y=.42,_t.group.position.set(xt-.04,ht.topY+.045,ft+.02),e.add(_t.group);const Gt=new $r(new za({map:L,color:_t.haloColor,transparent:!0,opacity:.42,depthWrite:!1,blending:Ii}));Gt.position.set(xt-.04,ht.topY+.14,ft+.02),Gt.scale.set(.62,.42,1),e.add(Gt);const Yt=new it(new fe(.032,.032,.022,12),h);Yt.position.set(xt+.16,ht.topY+.011,ft-.08),e.add(Yt),te.push({type:"battery",id:J,label:"Батарейка для фонаря",group:_t.group,halo:Gt,hitPos:new D(xt,ht.topY+.08,ft),radius:.85,collected:!1})};if(t===1){const Z=11*rt,j=9*rt+rt*.5-.09,J=new mn;J.position.set(Z,1.42,j);const W=new it(new ee(.96,1.06,.18),nt);J.add(W);const vt=new it(new Un(.94,1.04),R);vt.rotation.y=Math.PI,vt.position.z=-.092,J.add(vt);for(const _t of[-.32,.32]){const Gt=new it(new fe(.016,.016,.09,8),zt);Gt.position.set(.475,_t,-.09),J.add(Gt)}const O=new it(new ee(.04,.14,.03),zt);O.position.set(-.42,0,-.105),J.add(O);const xt=[];for(let _t=0;_t<3;_t++){const Gt=(_t-1)*.255,Yt=new it(new ee(.16,.34,.03),tt);Yt.position.set(Gt,.01,-.105),J.add(Yt);for(const se of[-.12,.12]){const ne=new it(new ee(.09,.036,.048),K);ne.position.set(Gt,.01+se,-.125),J.add(ne)}const Vt=new Le({color:1710359,emissive:9383210,emissiveIntensity:1.05,roughness:.4}),qt=new it(new fe(.022,.022,.028,12),Vt);qt.rotation.x=Math.PI*.5,qt.position.set(Gt,.22,-.102),J.add(qt),xt.push(Vt)}for(const _t of[-.26,-.09,.22]){const Gt=new it(new fe(.026,.03,.055,8),K);Gt.position.set(_t,-.555,-.01),J.add(Gt);const Yt=new it(new fe(.018,.018,.88,8),Mt);Yt.position.set(_t,-1,-.01),J.add(Yt)}const ft={color:new ie(9383210),intensity:1.4,distance:4.5,pos:new D(Z,1.57,j-.55)};e.add(J),$t={type:"panel",label:"Щиток",mesh:W,installed:0,slotMeshes:xt,panelLight:ft,hitPos:new D(Z,1.42,j-.18),radius:1.1},te.push($t);const ht=(_t,Gt,Yt,Vt=0,qt=0,se=0)=>{const ne=_t*rt+qt,yt=Gt*rt+se,be=bl(ne,yt,dt,Vt,.82,.84,.56);e.add(be.group),Q(ne,yt,1.24,.92),Ot.push({kind:"table",mesh:be.group,w:.84,h:.82,d:.56,material:"metal"}),ct.push({minX:ne-.42,maxX:ne+.42,minZ:yt-.28,maxZ:yt+.28});const le=new it(new ee(.46,.012,.28),tt);le.position.set(ne,be.topY+.006,yt),le.rotation.y=Vt,e.add(le);const Qt=X_(dt);Qt.group.position.set(ne,be.topY+.068,yt),Qt.group.rotation.y=Vt+.08,e.add(Qt.group);const Se=new $r(new za({map:L,color:Qt.haloColor,transparent:!0,opacity:.48,depthWrite:!1,blending:Ii}));Se.position.set(ne,be.topY+.18,yt),Se.scale.set(.75,.48,1),e.add(Se),te.push({type:"fuse",id:Yt,label:"Предохранитель для щитка",group:Qt.group,halo:Se,hitPos:new D(ne,be.topY+.09,yt),radius:.9,collected:!1})};ht(11,1,"f1",0,0,-1.18),ht(1,9,"f2",Math.PI,0,1.18),ht(6,5,"f3",0,0,-1.18),Zt(6,1,"b1",0,0,-1.18),Zt(1,5,"b2",Math.PI*.5,-1.18,0),ge(11,1,"n1",!0,0,0,-1.18),ge(1,9,"n2",!0,Math.PI,0,1.18)}else{const Z=[[11,1,"v1",Math.PI],[1,9,"v2",0]];for(const[j,J,W,vt]of Z){const O=j*rt,xt=J*rt,ft=Y_(O,xt,dt);ft.group.rotation.y=vt,e.add(ft.group),ct.push({minX:O-.28,maxX:O+.28,minZ:xt-.28,maxZ:xt+.28});const ht={type:"valve",id:W,label:"Сбросить давление",wheel:ft.wheel,light:ft.light,valveRed:ft.valveRed,turned:!1,turnProgress:0,hitPos:new D(O,1.32,xt),radius:1.15};he.push(ht),te.push(ht)}Zt(6,4,"b3",0,0,-1.05),Zt(6,9,"b4",Math.PI,0,1.18),ge(9,9,"n3",!1,Math.PI,0,1.18)}return{stage:t,levelGroup:e,colliders:ct,wallBoxes:kt,physicsSpecs:Ot,puddles:Wt,lamps:ye,sensors:_e,interactables:te,patrolTiles:jt,elevatorTarget:Xt,elevIndicatorMat:Bt,elevatorLamp:ye[ye.length-1],panelTarget:$t,valves:he,spawnPlayer:{x:1*rt,z:1*rt,yaw:-Math.PI*.5},spawnEntity:t===1?{x:10*rt,z:5*rt}:{x:10*rt,z:3*rt}}}function Ou(s,t=4,e=!1){const n=Math.floor(s.sampleRate*t),i=s.createBuffer(1,n,s.sampleRate),a=i.getChannelData(0);let r=0,o=0,l=0,c=0,h=0,u=0,d=0;for(let f=0;f<n;f++){const g=Math.random()*2-1;e?(r=.99886*r+g*.0555179,o=.99332*o+g*.0750759,l=.969*l+g*.153852,c=.8665*c+g*.3104856,h=.55*h+g*.5329522,u=-.7616*u-g*.016898,a[f]=(r+o+l+c+h+u+d+g*.5362)*.11,d=g*.115926):a[f]=g}return i}function $_(s,t=3.2,e=2.6){const n=s.sampleRate,i=Math.floor(n*t),a=s.createBuffer(2,i,n),r=[[.011,.55],[.019,.42],[.027,.36],[.038,.3],[.049,.24],[.067,.19]];for(let o=0;o<2;o++){const l=a.getChannelData(o);let c=0;for(let u=0;u<i;u++){const d=u/i,f=(Math.random()*2-1)*Math.pow(1-d,e),g=.28+.6*d;c=c*g+f*(1-g),l[u]=c*.66}const h=o===0?0:.0024;for(const[u,d]of r){const f=Math.floor((u+h)*n);if(f+3<i){const g=(f+o)%2===0?1:-1;l[f]+=g*d*.75,l[f+1]+=g*d*.38,l[f+2]-=g*d*.18}}}return a}class Z_{constructor(){this.ctx=null,this.master=null,this.dryBus=null,this.reverbSend=null,this.noiseBuf=null,this.pinkBuf=null,this.volume=.85,this.muted=!1,this.initialized=!1,this.lampNodes=[],this.entityPanner=null,this.entityOccFilter=null,this.entityOccGain=null,this.entityOccRevSend=null,this.entityBreathGain=null,this.entityBreathFilter=null,this.entityStepTimer=0,this.occTimer=0,this.precomputed=null,this.prewarmPromise=null,this.lastListenerPos={x:0,y:1.6,z:0},this.droneGain=null,this.tensionFilter=null,this.heartTimer=0,this.breathTimer=0,this.ambientEventTimer=2.5,this.powerHumOsc=null,this.powerHumGain=null,this.stepIndex=0,this.lastStepPitch=1,this.lastEntityStepPitch=1,this.brownBuf=null,this.forwardTmp={x:0,y:0,z:-1},this.upTmp={x:0,y:1,z:0}}prewarm(){return this.prewarmPromise?this.prewarmPromise:(this.prewarmPromise=new Promise(t=>{try{const e=new Worker(new URL(""+new URL("audioWorker-BuvdOZqo.js",import.meta.url).href,import.meta.url),{type:"module"});e.onmessage=n=>{this.precomputed=n.data,e.terminate(),t()},e.onerror=()=>{e.terminate(),t()},e.postMessage({sampleRate:48e3})}catch{t()}}),this.prewarmPromise)}_wrapBuffer(t,e){const n=this.ctx.createBuffer(1,t.length,e);return n.copyToChannel(t,0),n}init(){if(this.initialized){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.precomputed;e&&e.sampleRate===this.ctx.sampleRate?(this.noiseBuf=this._wrapBuffer(e.white,e.sampleRate),this.pinkBuf=this._wrapBuffer(e.pink,e.sampleRate),this.brownBuf=this._wrapBuffer(e.brown,e.sampleRate)):e?(this.noiseBuf=this._wrapBuffer(e.white,e.sampleRate),this.pinkBuf=this._wrapBuffer(e.pink,e.sampleRate),this.brownBuf=this._wrapBuffer(e.brown,e.sampleRate)):(this.noiseBuf=Ou(this.ctx,4,!1),this.pinkBuf=Ou(this.ctx,5,!0),this.brownBuf=(()=>{const r=Math.floor(this.ctx.sampleRate*4),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),l=o.getChannelData(0);let c=0;for(let h=0;h<r;h++){const u=Math.random()*2-1;c=(c+.045*u)/1.045,l[h]=c*3.4}return o})());const n=this.ctx.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=18,n.ratio.value=6,n.attack.value=.008,n.release.value=.16,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(n),n.connect(this.ctx.destination),this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=1,this.dryBus.connect(this.master);const i=this.ctx.createConvolver();if(e&&e.irL&&e.irR){const r=this.ctx.createBuffer(2,e.irL.length,e.sampleRate);r.copyToChannel(e.irL,0),r.copyToChannel(e.irR,1),i.buffer=r}else i.buffer=$_(this.ctx,3.1,2.5);this.precomputed=null;const a=this.ctx.createGain();a.gain.value=.42,this.reverbSend=this.ctx.createGain(),this.reverbSend.gain.value=1,this.reverbSend.connect(i),i.connect(a),a.connect(this.master),this._startAmbientBeds(),this._setupEntityLoop(),this.initialized=!0}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.04)}setPaused(t){if(!this.ctx||!this.master)return;const e=t?this.volume*.22:this.volume;this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.08)}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}_startAmbientBeds(){const t=this.ctx.currentTime;this.droneGain=this.ctx.createGain(),this.droneGain.gain.value=.13,this.tensionFilter=this.ctx.createBiquadFilter(),this.tensionFilter.type="lowpass",this.tensionFilter.frequency.value=110,this.tensionFilter.Q.value=2.2;const e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=38;const n=this.ctx.createOscillator();n.type="triangle",n.frequency.value=57.1;const i=this.ctx.createOscillator();i.type="sine",i.frequency.value=29;const a=this.ctx.createGain();a.gain.value=.35;const r=this.ctx.createGain();r.gain.value=.22;const o=this.ctx.createGain();o.gain.value=.55,e.connect(a),a.connect(this.tensionFilter),n.connect(r),r.connect(this.tensionFilter),i.connect(o),o.connect(this.tensionFilter),this.tensionFilter.connect(this.droneGain),this.droneGain.connect(this.dryBus);const l=this.ctx.createBufferSource();l.buffer=this.pinkBuf,l.loop=!0;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=195,c.Q.value=2.4;const h=this.ctx.createOscillator();h.frequency.value=.085;const u=this.ctx.createGain();u.gain.value=78,h.connect(u),u.connect(c.frequency);const d=this.ctx.createGain();d.gain.value=.095,l.connect(c),c.connect(d),d.connect(this.dryBus),d.connect(this.reverbSend),this.powerHumOsc=this.ctx.createOscillator(),this.powerHumOsc.type="sawtooth",this.powerHumOsc.frequency.value=50;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=180,this.powerHumGain=this.ctx.createGain(),this.powerHumGain.gain.value=0,this.powerHumOsc.connect(f),f.connect(this.powerHumGain),this.powerHumGain.connect(this.dryBus),e.start(t),n.start(t),i.start(t),l.start(t),h.start(t),this.powerHumOsc.start(t)}_makePanner(t,e,n,i=1.6,a=24,r=1.6){const o=this.ctx.createPanner();return o.panningModel="HRTF",o.distanceModel="inverse",o.refDistance=i,o.maxDistance=a,o.rolloffFactor=r,o.positionX.value=t,o.positionY.value=e,o.positionZ.value=n,o}_connectOccludedPanner(t,e=3.2,n=26,i=.9,a=.42){const r=this._makePanner(t.x,t.y,t.z,e,n,i);r.panningModel="equalpower";const o=this.lastListenerPos,l=Sl(o.x,o.z,t.x,t.z),c=Math.hypot(t.x-o.x,t.z-o.z),h=[16e3,920,460,260][l],u=18e3/(1+Math.max(0,c-5)*.09),d=this.ctx.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.min(h,u),d.Q.value=.72;const f=this.ctx.createGain();f.gain.value=[1,.76,.54,.34][l];const g=this.ctx.createGain();return g.gain.value=a+l*.12,r.connect(d),d.connect(f),f.connect(this.dryBus),d.connect(g),g.connect(this.reverbSend),r}registerFlickerLamps(t){if(this.initialized){for(const e of this.lampNodes)try{e.osc.stop(),e.panner.disconnect()}catch{}this.lampNodes=[];for(const e of t){if(!e.flicker)continue;const n=this._makePanner(e.pos.x,e.pos.y,e.pos.z,1,14,1.9),i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=98+Math.random()*6;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=260,a.Q.value=3.2;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=1800;const o=this.ctx.createGain();o.gain.value=0,i.connect(a),a.connect(o),o.connect(n),n.connect(r),r.connect(this.dryBus),r.connect(this.reverbSend),i.start(),this.lampNodes.push({lamp:e,osc:i,gain:o,panner:n,occFilter:r})}}}_setupEntityLoop(){this.entityPanner=this._makePanner(0,1.5,-20,3,32,1.05),this.entityPanner.panningModel="equalpower",this.entityOccFilter=this.ctx.createBiquadFilter(),this.entityOccFilter.type="lowpass",this.entityOccFilter.frequency.value=12e3,this.entityOccFilter.Q.value=.72,this.entityOccGain=this.ctx.createGain(),this.entityOccGain.gain.value=1,this.entityOccRevSend=this.ctx.createGain(),this.entityOccRevSend.gain.value=.65,this.entityPanner.connect(this.entityOccFilter),this.entityOccFilter.connect(this.entityOccGain),this.entityOccGain.connect(this.dryBus),this.entityOccFilter.connect(this.entityOccRevSend),this.entityOccRevSend.connect(this.reverbSend);const t=this.ctx.createBufferSource();t.buffer=this.pinkBuf,t.loop=!0,this.entityBreathFilter=this.ctx.createBiquadFilter(),this.entityBreathFilter.type="bandpass",this.entityBreathFilter.frequency.value=320,this.entityBreathFilter.Q.value=5.5;const e=this.ctx.createOscillator();e.frequency.value=.55;const n=this.ctx.createGain();n.gain.value=140,e.connect(n),n.connect(this.entityBreathFilter.frequency),this.entityBreathGain=this.ctx.createGain(),this.entityBreathGain.gain.value=.08,t.connect(this.entityBreathFilter),this.entityBreathFilter.connect(this.entityBreathGain),this.entityBreathGain.connect(this.entityPanner),t.start(),e.start()}updateListener(t){if(!this.initialized||!this.ctx)return;const e=this.ctx.listener,n=t.position;this.lastListenerPos.x=n.x,this.lastListenerPos.y=n.y,this.lastListenerPos.z=n.z,t.updateMatrixWorld();const i=t.matrixWorld.elements,a=-i[8],r=-i[9],o=-i[10],l=i[4],c=i[5],h=i[6];if(e.positionX){const u=this.ctx.currentTime;e.positionX.setTargetAtTime(n.x,u,.01),e.positionY.setTargetAtTime(n.y,u,.01),e.positionZ.setTargetAtTime(n.z,u,.01),e.forwardX.setTargetAtTime(a,u,.01),e.forwardY.setTargetAtTime(r,u,.01),e.forwardZ.setTargetAtTime(o,u,.01),e.upX.setTargetAtTime(l,u,.01),e.upY.setTargetAtTime(c,u,.01),e.upZ.setTargetAtTime(h,u,.01)}else e.setPosition&&(e.setPosition(n.x,n.y,n.z),e.setOrientation(a,r,o,l,c,h))}update(t,e){if(!this.initialized||!this.ctx||e.paused||e.ended)return;const n=this.ctx.currentTime;this.occTimer-=t;const i=this.occTimer<=0;if(i&&(this.occTimer=.1),this.entityPanner&&e.entityPos){this.entityPanner.positionX.setTargetAtTime(e.entityPos.x,n,.03),this.entityPanner.positionY.setTargetAtTime(1.55,n,.03),this.entityPanner.positionZ.setTargetAtTime(e.entityPos.z,n,.03);const o=e.entityMode==="chase";if(this.entityBreathGain.gain.setTargetAtTime(o?.52:.24,n,.12),this.entityBreathFilter.frequency.setTargetAtTime(o?680:380,n,.15),i&&this.entityOccFilter&&e.playerPos){const l=Sl(e.playerPos.x,e.playerPos.z,e.entityPos.x,e.entityPos.z),c=[16e3,1050,560,340][l],h=18e3/(1+Math.max(0,e.entityDist-4)*.09);this.entityOccFilter.frequency.setTargetAtTime(Math.min(c,h),n,.075),this.entityOccGain.gain.setTargetAtTime([1,.78,.56,.36][l],n,.08),this.entityOccRevSend.gain.setTargetAtTime(.55+l*.12,n,.09)}e.entityStepped&&this.playEntityStep(o?.92:.62)}const a=Math.max(0,Math.min(1,1-(e.entityDist-2.2)/16));this.droneGain&&this.tensionFilter&&(this.droneGain.gain.setTargetAtTime(.11+a*.24,n,.15),this.tensionFilter.frequency.setTargetAtTime(95+a*240,n,.18));for(const o of this.lampNodes){const l=o.lamp.isOn?.018:0;if(o.gain.gain.setTargetAtTime(l,n,.015),i&&o.occFilter&&e.playerPos){const c=Sl(e.playerPos.x,e.playerPos.z,o.lamp.pos.x,o.lamp.pos.z);o.occFilter.frequency.setTargetAtTime([2800,620,280,160][c],n,.12)}}let r=0;if(a>.16||e.stamina<.35){const o=Math.max(a,(.35-e.stamina)*1.6),l=64+o*96;this.heartTimer-=t,this.heartTimer<=0&&(this.heartTimer=60/l,this.playHeartbeat(Math.min(1,o)),r=Math.min(1,o))}if(e.stamina<.72||a>.45){const o=Math.max((.72-e.stamina)/.72,(a-.35)*1.1);this.breathTimer-=t,this.breathTimer<=0&&(this.breathTimer=1.65-o*.78,this.playPlayerBreath(Math.max(.1,Math.min(.85,o))))}return this.ambientEventTimer-=t,this.ambientEventTimer<=0&&(this.ambientEventTimer=2.6+Math.random()*5.2,this._triggerAmbientEvent(e.playerPos)),r}playFootstep(t,e,n){if(!this.initialized||!this.brownBuf)return;const i=this.ctx.currentTime,a=this.stepIndex++%2===0;let r=.84+Math.random()*.34;Math.abs(r-this.lastStepPitch)<.08&&(r=r>1?r-.14:r+.14),this.lastStepPitch=r;const o=a?.96:1.05,c=(n?.15:e?.42:.27)*(.86+Math.random()*.28),h=this.ctx.createStereoPanner();h.pan.value=(a?-.13:.13)+(Math.random()-.5)*.05,h.connect(this.dryBus);const u=this.ctx.createGain();u.gain.value=t?.42:e?.36:.26,h.connect(u),u.connect(this.reverbSend);const d=e?.095:n?.065:.082,f=this.ctx.createBufferSource();f.buffer=this.brownBuf;const g=Math.random()*3.1,M=this.ctx.createBiquadFilter();M.type="bandpass",M.frequency.value=(e?118:96)*r*o,M.Q.value=1.6+Math.random()*.9;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.value=(t?290:255)*r*(.9+Math.random()*.25),p.Q.value=1.4+Math.random()*.8;const m=this.ctx.createGain();m.gain.setValueAtTime(.001,i),m.gain.linearRampToValueAtTime(c*1.15,i+.004+Math.random()*.004),m.gain.exponentialRampToValueAtTime(.001,i+d),f.connect(M),f.connect(p),M.connect(m),p.connect(m),m.connect(h),f.start(i,g,d+.02);const v=(e?.036:n?.092:.062)*(.85+Math.random()*.35),b=(e?.075:.115)*(.85+Math.random()*.3),_=this.ctx.createBufferSource();_.buffer=this.pinkBuf;const C=this.ctx.createBiquadFilter();C.type="bandpass";const S=(t?520:380)*r;C.frequency.setValueAtTime(S,i+v),C.frequency.exponentialRampToValueAtTime(S*(1.85+Math.random()*.55),i+v+b),C.Q.value=t?.9:1.5+Math.random()*.7;const w=this.ctx.createGain();w.gain.setValueAtTime(.001,i+v),w.gain.linearRampToValueAtTime(c*(t?.52:.34),i+v+.014),w.gain.exponentialRampToValueAtTime(.001,i+v+b),_.connect(C),C.connect(w),w.connect(h),_.start(i+v,Math.random()*3.8,b+.03);const x=t?1:e?3+Math.floor(Math.random()*2):2+Math.floor(Math.random()*2);for(let E=0;E<x;E++){const R=i+.008+Math.random()*(v+.075),I=.007+Math.random()*.013,L=this.ctx.createBufferSource();L.buffer=this.pinkBuf;const N=this.ctx.createBiquadFilter();N.type="bandpass",N.frequency.value=950+Math.random()*1950,N.Q.value=3.6+Math.random()*2.4;const k=this.ctx.createGain(),F=c*(.045+Math.random()*.11);k.gain.setValueAtTime(.001,R),k.gain.linearRampToValueAtTime(F,R+.002),k.gain.exponentialRampToValueAtTime(.001,R+I),L.connect(N),N.connect(k),k.connect(h),L.start(R,Math.random()*3.5,I+.01)}if(t){const E=this.ctx.createBufferSource();E.buffer=this.brownBuf;const R=this.ctx.createBiquadFilter();R.type="lowpass",R.frequency.value=(e?480:340)*r;const I=this.ctx.createGain();I.gain.setValueAtTime(.001,i+.004),I.gain.linearRampToValueAtTime(c*.92,i+.011),I.gain.exponentialRampToValueAtTime(.001,i+.085),E.connect(R),R.connect(I),I.connect(h),E.start(i+.004,Math.random()*2.5,.11);const L=[{d:.008,f0:900,f1:1850,dur:.15,q:1,a:.46},{d:.038+Math.random()*.02,f0:2100,f1:980,dur:.19,q:1.45,a:.3}];for(const Y of L){const Q=this.ctx.createBufferSource();Q.buffer=this.pinkBuf;const tt=this.ctx.createBiquadFilter();tt.type="bandpass",tt.frequency.setValueAtTime(Y.f0*(.88+Math.random()*.24),i+Y.d),tt.frequency.exponentialRampToValueAtTime(Y.f1*(.88+Math.random()*.24),i+Y.d+Y.dur),tt.Q.value=Y.q;const nt=this.ctx.createGain();nt.gain.setValueAtTime(.001,i+Y.d),nt.gain.linearRampToValueAtTime(c*Y.a,i+Y.d+.018),nt.gain.exponentialRampToValueAtTime(.001,i+Y.d+Y.dur),Q.connect(tt),tt.connect(nt),nt.connect(h),Q.start(i+Y.d,Math.random()*3,Y.dur+.04)}const N=e?8:6;for(let Y=0;Y<N;Y++){const Q=i+.022+Math.random()*.165,tt=.009+Math.random()*.014,nt=520+Math.random()*1650,Mt=this.ctx.createOscillator();Mt.type="sine",Mt.frequency.setValueAtTime(nt,Q),Mt.frequency.exponentialRampToValueAtTime(nt*(1.28+Math.random()*.36),Q+tt);const ut=this.ctx.createGain(),Lt=c*(.045+Math.random()*.085);ut.gain.setValueAtTime(.001,Q),ut.gain.linearRampToValueAtTime(Lt,Q+.002),ut.gain.exponentialRampToValueAtTime(.001,Q+tt),Mt.connect(ut),ut.connect(h),Mt.start(Q),Mt.stop(Q+tt+.005)}const k=i+(e?.075:.115)+Math.random()*.03,F=this.ctx.createBufferSource();F.buffer=this.pinkBuf;const U=this.ctx.createBiquadFilter();U.type="bandpass",U.frequency.setValueAtTime(480+Math.random()*120,k),U.frequency.exponentialRampToValueAtTime(1180+Math.random()*240,k+.085),U.Q.value=1.9;const z=this.ctx.createGain();z.gain.setValueAtTime(.001,k),z.gain.linearRampToValueAtTime(c*.24,k+.016),z.gain.exponentialRampToValueAtTime(.001,k+.095),F.connect(U),U.connect(z),z.connect(h),F.start(k,Math.random()*3,.12)}if(!n||Math.random()<.6){const E=i+.02+Math.random()*.055,R=.08+Math.random()*.07,I=this.ctx.createBufferSource();I.buffer=this.pinkBuf;const L=this.ctx.createBiquadFilter();L.type="bandpass",L.frequency.value=1400+Math.random()*1100,L.Q.value=1.6;const N=this.ctx.createGain();N.gain.setValueAtTime(.001,E),N.gain.linearRampToValueAtTime(c*(.07+Math.random()*.07),E+.024),N.gain.exponentialRampToValueAtTime(.001,E+R),I.connect(L),L.connect(N),N.connect(h),I.start(E,Math.random()*3.8,R+.02)}}playEntityStep(t=.6){if(!this.initialized||!this.entityPanner||!this.brownBuf)return;const e=this.ctx.currentTime;let n=.8+Math.random()*.4;Math.abs(n-this.lastEntityStepPitch)<.1&&(n=n>1?n-.15:n+.15),this.lastEntityStepPitch=n;const i=this.ctx.createBufferSource();i.buffer=this.brownBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=110*n,a.Q.value=1.1;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=310*n,r.Q.value=1.3;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,e),o.gain.linearRampToValueAtTime(1.15*t,e+.008),o.gain.exponentialRampToValueAtTime(.001,e+.24),i.connect(a),i.connect(r),a.connect(o),r.connect(o),o.connect(this.entityPanner),i.start(e,Math.random()*2.8,.26);const l=.045+Math.random()*.06,c=.16+Math.random()*.18,h=this.ctx.createBufferSource();h.buffer=this.pinkBuf;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(640+Math.random()*340,e+l),u.frequency.exponentialRampToValueAtTime(310+Math.random()*140,e+l+c),u.Q.value=2.6+Math.random()*1.4;const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e+l),d.gain.linearRampToValueAtTime(.42*t,e+l+.045),d.gain.exponentialRampToValueAtTime(.001,e+l+c),h.connect(u),u.connect(d),d.connect(this.entityPanner),h.start(e+l,Math.random()*2.8,c+.03);for(let f=0;f<2;f++){const g=e+.015+Math.random()*.12,M=this.ctx.createBufferSource();M.buffer=this.pinkBuf;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.value=920+Math.random()*1200,p.Q.value=2.8;const m=this.ctx.createGain();m.gain.setValueAtTime(.001,g),m.gain.linearRampToValueAtTime(.18*t,g+.004),m.gain.exponentialRampToValueAtTime(.001,g+.025+Math.random()*.02),M.connect(p),p.connect(m),m.connect(this.entityPanner),M.start(g,Math.random()*3,.05)}}playFlashlightClick(t){if(!this.initialized)return;const e=this.ctx.currentTime;(t?[2400,1450]:[1850,980]).forEach((i,a)=>{const r=e+a*.022,o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=i,l.Q.value=4;const c=this.ctx.createGain();c.gain.setValueAtTime(.26,r),c.gain.exponentialRampToValueAtTime(.001,r+.022),o.connect(l),l.connect(c),c.connect(this.dryBus),o.start(r,Math.random(),.03)})}playPickup(t="fuse"){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(t==="stone"?760:980,e),i.frequency.exponentialRampToValueAtTime(t==="stone"?420:560,e+.11),i.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.24,e+.016),a.gain.exponentialRampToValueAtTime(.001,e+.13),n.connect(i),i.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2.5,.15);const r=this.ctx.createBufferSource();r.buffer=this.brownBuf;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=t==="battery"?190:t==="stone"?280:230;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e+.018),l.gain.linearRampToValueAtTime(t==="battery"?.42:.34,e+.024),l.gain.exponentialRampToValueAtTime(.001,e+.1),r.connect(o),o.connect(l),l.connect(this.dryBus),r.start(e+.018,Math.random()*2,.12);const c=t==="fuse"?[{d:.028,f:2150,dur:.024,a:.14},{d:.062,f:3180,dur:.018,a:.1}]:t==="stone"?[{d:.022,f:420,dur:.026,a:.18},{d:.024,f:960,dur:.016,a:.12}]:[{d:.032,f:1480,dur:.02,a:.13}];for(const h of c){const u=this.ctx.createOscillator();u.type="triangle",u.frequency.setValueAtTime(h.f+(Math.random()-.5)*140,e+h.d),u.frequency.exponentialRampToValueAtTime(h.f*.9,e+h.d+h.dur);const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e+h.d),d.gain.linearRampToValueAtTime(h.a,e+h.d+.002),d.gain.exponentialRampToValueAtTime(.001,e+h.d+h.dur),u.connect(d),d.connect(this.dryBus),d.connect(this.reverbSend),u.start(e+h.d),u.stop(e+h.d+h.dur+.008)}}playInstallFuse(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(42,e+.18);const i=this.ctx.createGain();i.gain.setValueAtTime(.45,e),i.gain.exponentialRampToValueAtTime(.001,e+.24),n.connect(i),i.connect(this.dryBus),i.connect(this.reverbSend),n.start(e),n.stop(e+.26);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2800,r.Q.value=3;const o=this.ctx.createGain();o.gain.setValueAtTime(.26,e+.05),o.gain.exponentialRampToValueAtTime(.001,e+.38),a.connect(r),r.connect(o),o.connect(this.reverbSend),a.start(e+.05,Math.random(),.36),this.powerHumGain&&this.powerHumOsc&&(this.powerHumOsc.frequency.setTargetAtTime(50+t*12,e,.25),this.powerHumGain.gain.setTargetAtTime(t*.045,e,.3))}playElevatorOpen(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(340,t),n.frequency.linearRampToValueAtTime(620,t+1.1),n.frequency.linearRampToValueAtTime(220,t+2.2),n.Q.value=4;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.42,t+.2),i.gain.linearRampToValueAtTime(.32,t+1.7),i.gain.exponentialRampToValueAtTime(.001,t+2.4),e.connect(n),n.connect(i),i.connect(this.dryBus),i.connect(this.reverbSend),e.start(t,0,2.5);const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(493.8,t+.05);const r=this.ctx.createGain();r.gain.setValueAtTime(.18,t+.05),r.gain.exponentialRampToValueAtTime(.001,t+1.6),a.connect(r),r.connect(this.reverbSend),a.start(t+.05),a.stop(t+1.7)}playHeartbeat(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=[{offset:0,freq:56,amp:.36*t},{offset:.19,freq:48,amp:.24*t}];for(const i of n){const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(i.freq,e+i.offset),a.frequency.exponentialRampToValueAtTime(24,e+i.offset+.12);const r=this.ctx.createGain();r.gain.setValueAtTime(.001,e+i.offset),r.gain.linearRampToValueAtTime(i.amp,e+i.offset+.015),r.gain.exponentialRampToValueAtTime(.001,e+i.offset+.16),a.connect(r),r.connect(this.dryBus),a.start(e+i.offset),a.stop(e+i.offset+.18)}}playPlayerBreath(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(420,e),i.frequency.linearRampToValueAtTime(640,e+.28),i.frequency.linearRampToValueAtTime(320,e+.72),i.Q.value=1.9;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.11*t,e+.22),a.gain.exponentialRampToValueAtTime(.001,e+.74),n.connect(i),i.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2,.78)}playSpotStinger(){if(!this.initialized)return;const t=this.ctx.currentTime;[103.8,110,293.6,311.1].forEach((n,i)=>{const a=this.ctx.createOscillator();a.type=i%2===0?"sawtooth":"triangle",a.frequency.setValueAtTime(n,t),a.frequency.exponentialRampToValueAtTime(n*.94,t+1.4);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(n*3.2,t),r.frequency.exponentialRampToValueAtTime(n*1.4,t+1.4),r.Q.value=2.6;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.16,t+.03),o.gain.exponentialRampToValueAtTime(.001,t+1.8),a.connect(r),r.connect(o),o.connect(this.dryBus),o.connect(this.reverbSend),a.start(t),a.stop(t+1.85)})}playCaughtScare(){if(!this.initialized||!this.brownBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.setValueAtTime(18e3,t),e.frequency.setValueAtTime(15e3,t+1.25),e.frequency.exponentialRampToValueAtTime(280,t+2.45),e.Q.value=.7;const n=this.ctx.createGain();n.gain.setValueAtTime(1.25,t),n.gain.setValueAtTime(1.05,t+1.35),n.gain.exponentialRampToValueAtTime(.001,t+2.65),e.connect(n),n.connect(this.dryBus);const i=this.ctx.createBufferSource();i.buffer=this.brownBuf;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=320;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(1.35,t+.008),r.gain.exponentialRampToValueAtTime(.001,t+.42),i.connect(a),a.connect(r),r.connect(e),r.connect(this.reverbSend),i.start(t,.2,.45);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=2100,l.Q.value=1.4;const c=this.ctx.createGain();c.gain.setValueAtTime(.82,t),c.gain.exponentialRampToValueAtTime(.001,t+.14),o.connect(l),l.connect(c),c.connect(e),o.start(t,.1,.16);for(let S=0;S<5;S++){const w=t+.04+S*.052+Math.random()*.02,x=this.ctx.createBufferSource();x.buffer=this.noiseBuf;const E=this.ctx.createBiquadFilter();E.type="bandpass",E.frequency.value=1950+Math.random()*2400,E.Q.value=4;const R=this.ctx.createGain();R.gain.setValueAtTime(.001,w),R.gain.linearRampToValueAtTime(.45-S*.05,w+.003),R.gain.exponentialRampToValueAtTime(.001,w+.04+Math.random()*.025),x.connect(E),E.connect(R),R.connect(e),x.start(w,Math.random()*2.5,.08)}const h=this.ctx.createWaveShaper(),u=new Float32Array(512);for(let S=0;S<512;S++){const w=S*2/512-1;u[S]=Math.tanh(w*2.4)}h.curve=u;const d=this.ctx.createBufferSource();d.buffer=this.pinkBuf;const f=this.ctx.createGain();f.gain.value=1.15,f.connect(h),h.connect(e),h.connect(this.reverbSend);const g=[{f0:540,f1:185,q:3.1,amp:.78},{f0:1240,f1:390,q:3.8,amp:.68},{f0:2550,f1:920,q:4.5,amp:.45}];for(const S of g){const w=this.ctx.createBiquadFilter();w.type="bandpass",w.frequency.setValueAtTime(S.f0,t+.015),w.frequency.exponentialRampToValueAtTime(S.f1,t+1.45),w.Q.value=S.q;const x=this.ctx.createGain();x.gain.setValueAtTime(.001,t+.015),x.gain.linearRampToValueAtTime(S.amp,t+.06),x.gain.exponentialRampToValueAtTime(.001,t+1.6),d.connect(w),w.connect(x),x.connect(f)}d.start(t+.015,Math.random()*1.5,1.65);const M=[{f0:73.4,f1:65.4,type:"sawtooth",amp:.22,lp:460},{f0:103.8,f1:98,type:"triangle",amp:.34,lp:900},{f0:466.2,f1:440,type:"sawtooth",amp:.14,lp:1800},{f0:493.9,f1:466.2,type:"sawtooth",amp:.14,lp:1950}];for(const S of M){const w=this.ctx.createOscillator();w.type=S.type,w.frequency.setValueAtTime(S.f0,t),w.frequency.exponentialRampToValueAtTime(S.f1,t+1.8);const x=this.ctx.createBiquadFilter();x.type="lowpass",x.frequency.value=S.lp;const E=this.ctx.createGain();E.gain.setValueAtTime(.001,t),E.gain.linearRampToValueAtTime(S.amp,t+.025),E.gain.exponentialRampToValueAtTime(.001,t+2.05),w.connect(x),x.connect(E),E.connect(e),E.connect(this.reverbSend),w.start(t),w.stop(t+2.1)}const p=t+.72,m=this.ctx.createBufferSource();m.buffer=this.brownBuf;const v=this.ctx.createBiquadFilter();v.type="lowpass",v.frequency.value=210;const b=this.ctx.createGain();b.gain.setValueAtTime(.001,p),b.gain.linearRampToValueAtTime(1.15,p+.012),b.gain.exponentialRampToValueAtTime(.001,p+.45),m.connect(v),v.connect(b),b.connect(this.dryBus),b.connect(this.reverbSend),m.start(p,.7,.5),setTimeout(()=>this.playHeartbeat(.9),1180);const _=this.ctx.createOscillator();_.type="sine",_.frequency.value=2850;const C=this.ctx.createGain();C.gain.setValueAtTime(.001,t+1.05),C.gain.linearRampToValueAtTime(.04,t+1.5),C.gain.exponentialRampToValueAtTime(.001,t+4.1),_.connect(C),C.connect(this.dryBus),_.start(t+1.05),_.stop(t+4.15)}playPaper(){if(!this.initialized)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=t+e*.055,i=this.ctx.createBufferSource();i.buffer=this.pinkBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1800+e*700+Math.random()*450,a.Q.value=1.8;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(.18-e*.03,n+.02),r.gain.exponentialRampToValueAtTime(.001,n+.11),i.connect(a),a.connect(r),r.connect(this.dryBus),i.start(n,Math.random()*3,.13)}}playValveTurn(){if(!this.initialized)return;const t=this.ctx.currentTime;for(let a=0;a<2;a++){const r=t+a*.34,o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(165+a*28,r),o.frequency.linearRampToValueAtTime(220+a*32,r+.18),o.frequency.linearRampToValueAtTime(135,r+.28);const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=540,l.Q.value=9;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,r),c.gain.linearRampToValueAtTime(.24,r+.05),c.gain.exponentialRampToValueAtTime(.001,r+.3),o.connect(l),l.connect(c),c.connect(this.dryBus),c.connect(this.reverbSend),o.start(r),o.stop(r+.32)}const e=this.ctx.createBufferSource();e.buffer=this.noiseBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(2600,t+.45),n.frequency.exponentialRampToValueAtTime(980,t+2.6),n.Q.value=1.1;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t+.45),i.gain.linearRampToValueAtTime(.42,t+.62),i.gain.exponentialRampToValueAtTime(.001,t+2.75),e.connect(n),n.connect(i),i.connect(this.dryBus),i.connect(this.reverbSend),e.start(t+.45,0,2.8)}playElevatorRide(){if(!this.initialized||!this.brownBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.brownBuf;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(120,t),n.frequency.linearRampToValueAtTime(210,t+1.8),n.frequency.linearRampToValueAtTime(95,t+3.2);const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.65,t+.35),i.gain.setValueAtTime(.55,t+2.6),i.gain.exponentialRampToValueAtTime(.001,t+3.35),e.connect(n),n.connect(i),i.connect(this.dryBus),e.start(t,.2,3.4);const a=t+1.55,r=this.ctx.createBufferSource();r.buffer=this.brownBuf;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=115,o.Q.value=1.4;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(1.1,a+.01),l.gain.exponentialRampToValueAtTime(.001,a+.55),r.connect(o),o.connect(l),l.connect(this.dryBus),l.connect(this.reverbSend),r.start(a,1.1,.6);const c=this.ctx.createOscillator();c.type="triangle",c.frequency.setValueAtTime(210,a),c.frequency.exponentialRampToValueAtTime(84,a+.48);const h=this.ctx.createGain();h.gain.setValueAtTime(.28,a),h.gain.exponentialRampToValueAtTime(.001,a+.55),c.connect(h),h.connect(this.reverbSend),c.start(a),c.stop(a+.58)}playWindExit(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(360,t),n.frequency.linearRampToValueAtTime(720,t+1.4),n.frequency.linearRampToValueAtTime(280,t+3.4),n.Q.value=1.6;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.32,t+.9),i.gain.exponentialRampToValueAtTime(.001,t+3.6),e.connect(n),n.connect(i),i.connect(this.dryBus),e.start(t,0,3.7)}playSensorBeep(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this._connectOccludedPanner(t,2.8,26,1,.48);for(let i=0;i<2;i++){const a=e+i*.145,r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(i===0?1040:880,a);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=2200;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.24,a+.012),l.gain.exponentialRampToValueAtTime(.001,a+.098),r.connect(o),o.connect(l),l.connect(n),r.start(a),r.stop(a+.11)}}playCrouch(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(t?980:1240,e),i.frequency.linearRampToValueAtTime(t?620:1580,e+.24),i.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(t?.14:.16,e+.055),a.gain.exponentialRampToValueAtTime(.001,e+.28),n.connect(i),i.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2.5,.3);const r=this.ctx.createBufferSource();r.buffer=this.pinkBuf;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=t?380+Math.random()*110:510+Math.random()*130,o.Q.value=2.1;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e+.08),l.gain.linearRampToValueAtTime(.075,e+.11),l.gain.exponentialRampToValueAtTime(.001,e+.2),r.connect(o),o.connect(l),l.connect(this.dryBus),r.start(e+.08,Math.random()*3,.14);const c=this.ctx.createBufferSource();c.buffer=this.pinkBuf;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=t?390:510,h.Q.value=2.1;const u=this.ctx.createGain();u.gain.setValueAtTime(.001,e+.03),u.gain.linearRampToValueAtTime(t?.045:.058,e+.11),u.gain.exponentialRampToValueAtTime(.001,e+.29),c.connect(h),h.connect(u),u.connect(this.dryBus),c.start(e+.03,Math.random()*2.5,.28)}playThrow(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.brownBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(220,t),n.frequency.exponentialRampToValueAtTime(640,t+.08),n.frequency.exponentialRampToValueAtTime(190,t+.18),n.Q.value=1.05;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.55,t+.045),i.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n),n.connect(i),i.connect(this.dryBus),e.start(t,Math.random()*2,.22)}playPhysicsImpact(t,e,n){if(!this.initialized||!this.brownBuf)return;const i=Math.max(0,Math.min(1,(e-.25)/5));if(i<.02)return;const a=this.ctx.currentTime,r=this._connectOccludedPanner(n,3.8,28,.85,.44),o=(.42+i*.92)*(.9+Math.random()*.2);if(t==="metal")[175+Math.random()*45,298+Math.random()*65,512+Math.random()*90].forEach((c,h)=>{const u=this.ctx.createOscillator();u.type=h===0?"triangle":"sine",u.frequency.setValueAtTime(c*(1+i*.08),a),u.frequency.exponentialRampToValueAtTime(c*.92,a+.28+i*.25);const d=this.ctx.createGain();d.gain.setValueAtTime(o*(.38/(h+1)),a),d.gain.exponentialRampToValueAtTime(.001,a+.26+i*.28),u.connect(d),d.connect(r),u.start(a),u.stop(a+.6)});else if(t==="wood"){const l=this.ctx.createBufferSource();l.buffer=this.brownBuf;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=145+i*95+Math.random()*40,c.Q.value=2.4;const h=this.ctx.createGain();h.gain.setValueAtTime(.001,a),h.gain.linearRampToValueAtTime(o*1.1,a+.005),h.gain.exponentialRampToValueAtTime(.001,a+.14+i*.12),l.connect(c),c.connect(h),h.connect(r),l.start(a,Math.random()*2.5,.3);const u=this.ctx.createBufferSource();u.buffer=this.noiseBuf;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.value=780+Math.random()*420,d.Q.value=3.2;const f=this.ctx.createGain();f.gain.setValueAtTime(o*.42,a),f.gain.exponentialRampToValueAtTime(.001,a+.055),u.connect(d),d.connect(f),f.connect(r),u.start(a,Math.random()*3,.08)}else{const l=(c,h,u)=>{const d=this.ctx.createBufferSource();d.buffer=this.brownBuf;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=(380+i*240)*u;const g=this.ctx.createGain();g.gain.setValueAtTime(.001,c),g.gain.linearRampToValueAtTime(o*1.45*h,c+.003),g.gain.exponentialRampToValueAtTime(.001,c+.055+i*.03),d.connect(f),f.connect(g),g.connect(r),d.start(c,Math.random()*2.4,.1);const M=[{f:(310+Math.random()*90)*u,dur:.032,a:.42},{f:(720+Math.random()*220)*u,dur:.024,a:.36},{f:(1280+Math.random()*380)*u,dur:.017,a:.22}];for(const p of M){const m=this.ctx.createOscillator();m.type="triangle",m.frequency.setValueAtTime(p.f,c),m.frequency.exponentialRampToValueAtTime(p.f*.93,c+p.dur);const v=this.ctx.createGain();v.gain.setValueAtTime(.001,c),v.gain.linearRampToValueAtTime(o*p.a*h,c+.0015),v.gain.exponentialRampToValueAtTime(.001,c+p.dur),m.connect(v),v.connect(r),m.start(c),m.stop(c+p.dur+.008)}};l(a,1,.94+Math.random()*.14),e>1.8&&l(a+.065+Math.random()*.045,.42,1.08+Math.random()*.12)}}playPhysicsScrape(t,e,n){if(!this.initialized)return;const i=Math.max(0,Math.min(1,(e-.18)/3.2));if(i<.05)return;const a=this.ctx.currentTime,r=this._connectOccludedPanner(n,3.4,24,.9,.25),o=this.ctx.createBufferSource();o.buffer=t==="metal"?this.pinkBuf:this.brownBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=t==="metal"?320+i*280+Math.random()*90:190+i*180+Math.random()*60,l.Q.value=t==="metal"?3.2:1.6;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,a),c.gain.linearRampToValueAtTime(i*(t==="metal"?.36:.44),a+.025),c.gain.exponentialRampToValueAtTime(.001,a+.15),o.connect(l),l.connect(c),c.connect(r),o.start(a,Math.random()*2.8,.17)}_triggerAmbientEvent(t){if(!this.initialized||!t)return;const e=this.ctx.currentTime,n=Math.random()*Math.PI*2,i=5+Math.random()*11,a=t.x+Math.cos(n)*i,r=t.z+Math.sin(n)*i,o=this._makePanner(a,.4+Math.random()*2.4,r,1.5,24,1.4);o.connect(this.dryBus),o.connect(this.reverbSend);const l=Math.random();if(l<.48){const c=this.ctx.createOscillator();c.type="sine";const h=780+Math.random()*900;c.frequency.setValueAtTime(h,e),c.frequency.exponentialRampToValueAtTime(h*2.1,e+.065);const u=this.ctx.createGain();u.gain.setValueAtTime(.001,e),u.gain.linearRampToValueAtTime(.11,e+.006),u.gain.exponentialRampToValueAtTime(.001,e+.14),c.connect(u),u.connect(o),c.start(e),c.stop(e+.15)}else if(l<.78){const c=this.ctx.createOscillator();c.type="triangle";const h=185+Math.random()*110;c.frequency.setValueAtTime(h,e),c.frequency.exponentialRampToValueAtTime(h*.76,e+.65);const u=this.ctx.createGain();u.gain.setValueAtTime(.22,e),u.gain.exponentialRampToValueAtTime(.001,e+.85),c.connect(u),u.connect(o),c.start(e),c.stop(e+.9)}else{const c=this.ctx.createOscillator();c.type="sawtooth";const h=140+Math.random()*120;c.frequency.setValueAtTime(h,e),c.frequency.linearRampToValueAtTime(h*1.38,e+.45),c.frequency.linearRampToValueAtTime(h*.92,e+1.05);const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=h*3.1,u.Q.value=10;const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e),d.gain.linearRampToValueAtTime(.14,e+.18),d.gain.exponentialRampToValueAtTime(.001,e+1.1),c.connect(u),u.connect(d),d.connect(o),c.start(e),c.stop(e+1.15)}}}function K_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,"rgba(18, 16, 15, 0.88)"),n.addColorStop(.38,"rgba(42, 40, 38, 0.56)"),n.addColorStop(.68,"rgba(128, 124, 114, 0.22)"),n.addColorStop(1,"rgba(100, 98, 92, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),e.strokeStyle="rgba(165, 160, 148, 0.16)",e.lineWidth=1.5;for(let a=0;a<14;a++){const r=a/14*Math.PI*2,o=16+a%3*7,l=40+a%4*5;e.beginPath(),e.moveTo(64+Math.cos(r)*o,64+Math.sin(r)*o),e.lineTo(64+Math.cos(r+.18)*l,64+Math.sin(r+.18)*l),e.stroke()}const i=new es(t);return i.colorSpace=ln,i}class J_{constructor(t,e,n){this.scene=t,this.patrolTiles=n,this.pos=new D(e.x,0,e.z),this.mode="patrol",this.path=[],this.pathTimer=0,this.investigateTarget=null,this.memoryTimer=0,this.moving=!1,this.yaw=0,this.spottedPlayed=!1,this.stepTimer=0,this.lungeTimer=0,this.lungeCooldown=4,this.lungeActive=!1,this.lastCause="echo",this.sensorTimer=0,this.time=0,this.root=new mn,this.root.position.set(e.x,0,e.z);const i=K_();this.cloudSprites=[];for(let a=0;a<3;a++){const r=new za({map:i,transparent:!0,opacity:.72-a*.14,depthWrite:!1}),o=new $r(r);o.position.set(0,.75+a*.48,0),o.scale.set(1.05+a*.28,1.35+a*.18,1),this.root.add(o),this.cloudSprites.push(o)}this.scene.add(this.root)}reset(t){this.pos.set(t.x,0,t.z),this.root.position.set(t.x,0,t.z),this.mode="patrol",this.path=[],this.pathTimer=0,this.investigateTarget=null,this.memoryTimer=0,this.spottedPlayed=!1,this.stepTimer=0,this.lungeTimer=0,this.lungeCooldown=4,this.lungeActive=!1,this.lastCause="echo",this.sensorTimer=0}hearNoise(t,e=1,n="echo"){const i=Math.hypot(t.x-this.pos.x,t.z-this.pos.z);i>17*e||(this.investigateTarget=new D(t.x,0,t.z),n==="sensor"&&(this.lastCause="sensor",this.sensorTimer=8),e>=1.45?this.mode=i<7.5?"chase":"investigate":this.mode!=="chase"&&(this.mode="investigate"),this.pathTimer=0,this.memoryTimer=Math.max(this.memoryTimer,e>=1.45?5.5:4))}_hasLineOfSight(t,e){const n=t.x-this.pos.x,i=t.z-this.pos.z,a=Math.hypot(n,i),r=Math.ceil(a/.45);for(let o=1;o<r;o++){const l=o/r;if(e(this.pos.x+n*l,this.pos.z+i*l))return!1}return!0}update(t,e,n,i){this.time+=t,this.sensorTimer>0&&(this.sensorTimer-=t,this.sensorTimer<=0&&(this.lastCause="echo"));const a=e.x-this.pos.x,r=e.z-this.pos.z,o=Math.hypot(a,r),l=(g,M)=>{const p=ka(g,M);return!ke(p.col,p.row)},c=n.crouching?n.flashlightOn?3.5:1.9:n.flashlightOn?8.5:4.8,h=o<c&&this._hasLineOfSight(e,l);if(h?(this.mode!=="chase"&&!this.spottedPlayed&&(i.playSpotStinger(),this.spottedPlayed=!0),this.mode="chase",this.memoryTimer=n.crouching?3.2:5.5,this.investigateTarget=new D(e.x,0,e.z)):this.mode==="chase"?(this.memoryTimer-=t,this.memoryTimer<=0&&(this.mode="patrol",this.spottedPlayed=!1,this.path=[])):this.mode==="investigate"&&(this.memoryTimer-=t,this.memoryTimer<=0&&(this.mode="patrol",this.investigateTarget=null,this.path=[])),this.pathTimer-=t,this.pathTimer<=0||this.path.length===0){const g=ka(this.pos.x,this.pos.z);let M=null;if(this.mode==="chase"||this.mode==="investigate"&&this.investigateTarget)M=ka(this.investigateTarget.x,this.investigateTarget.z),this.pathTimer=this.mode==="chase"?.32:.7;else{const p=this.patrolTiles[Math.floor(Math.random()*this.patrolTiles.length)];M={col:p.c,row:p.r},this.pathTimer=1.6}M&&(this.path=H_(g.col,g.row,M.col,M.row))}let u=1.4;if(this.mode==="investigate")u=2.15,this.lungeActive=!1;else if(this.mode==="chase"){this.lungeCooldown-=t,this.lungeActive?(this.lungeTimer-=t,(this.lungeTimer<=0||!h)&&(this.lungeActive=!1,this.lungeCooldown=3.5+Math.random()*2)):h&&o>2.6&&o<8&&this.lungeCooldown<=0&&(this.lungeActive=!0,this.lungeTimer=.75+Math.random()*.3,i.playSpotStinger());const g=2.85+n.fusesInstalled*.14;u=this.lungeActive?Math.min(3.85,g+.8):g}else this.lungeActive=!1;if(this.moving=!1,h&&o<5&&o>.2){const g=a/o,M=r/o,p=this.pos.x+g*u*t,m=this.pos.z+M*u*t;l(p,m)||(this.pos.x=p,this.pos.z=m),this.moving=!0,this.yaw=Math.atan2(g,M)}else if(this.path.length>0){const g=this.path[0],M=k_(g.c,g.r),p=M.x-this.pos.x,m=M.z-this.pos.z,v=Math.hypot(p,m);if(v<.25)this.path.shift();else{const b=p/v,_=m/v;this.pos.x+=b*u*t,this.pos.z+=_*u*t,this.moving=!0,this.yaw=Math.atan2(b,_)}}this.root.position.set(this.pos.x,0,this.pos.z);const d=this.mode==="chase"?1.28:1;for(let g=0;g<this.cloudSprites.length;g++){const M=this.cloudSprites[g],p=this.time*(2.6+g*.9)+g*2.1;M.position.x=Math.sin(p)*(.14+g*.06)*d,M.position.z=Math.cos(p*.8)*(.14+g*.06)*d,M.position.y=.72+g*.48+Math.sin(p*1.3)*.1;const m=(1.02+g*.26+Math.sin(p*1.7)*.12)*(o<4?1.15:1);M.scale.set(m,m*1.22,1),M.material.opacity=(this.mode==="chase"?.76:.48)-g*.12}let f=!1;if(this.moving){const g=this.lungeActive?.32:this.mode==="chase"?.45:this.mode==="investigate"?.72:1.05;this.stepTimer-=t,this.stepTimer<=0&&(this.stepTimer=g*(.9+Math.random()*.2),f=!0)}return{dist:o,canSee:h,mode:this.mode,stepped:f,lunging:this.lungeActive}}dispose(){}}const Zi=10;class j_{constructor(t,e=220){this.count=e,this.boxSize=11,this.half=this.boxSize*.5,this.maxY=3.18,this.positions=new Float32Array(e*3),this.velocities=new Float32Array(e*3),this.radii=new Float32Array(e),this.seeds=new Float32Array(e);for(let r=0;r<e;r++){this.positions[r*3]=(Math.random()-.5)*this.boxSize,this.positions[r*3+1]=.2+Math.random()*(this.maxY-.2),this.positions[r*3+2]=(Math.random()-.5)*this.boxSize;const o=.65+Math.pow(Math.random(),1.8)*1;this.radii[r]=o,this.seeds[r]=Math.random()*100}this.geo=new an,this.geo.setAttribute("position",new gn(this.positions,3)),this.geo.setAttribute("aRadius",new gn(this.radii,1)),this.geo.setAttribute("aSeed",new gn(this.seeds,1));const n=Array.from({length:Zi},()=>new D(0,-100,0)),i=new Float32Array(Zi),a=Array.from({length:Zi},()=>new ie(10131080));this.uniforms={uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uTime:{value:0},uCamPos:{value:new D},uFlashPos:{value:new D},uFlashDir:{value:new D(1,0,0)},uFlashIntensity:{value:0},uFlashCosOuter:{value:Math.cos(.68)},uFlashCosInner:{value:Math.cos(.28)},uLampPos:{value:n},uLampStr:{value:i},uLampCol:{value:a}},this.mat=new cn({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:Ms,vertexShader:`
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
        uniform vec3 uLampPos[${Zi}];
        uniform float uLampStr[${Zi}];
        uniform vec3 uLampCol[${Zi}];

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
          for (int i = 0; i < ${Zi}; i++) {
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
      `}),this.points=new ih(this.geo,this.mat),this.points.frustumCulled=!1,t.add(this.points),this.prevPlayerPos=new D,this.hasPrev=!1}setPixelRatio(t){this.uniforms.uPixelRatio.value=Math.min(t,2)}update(t,e,n,i,a,r,o,l,c){const h=this.positions,u=this.velocities,d=this.radii,f=this.seeds;let g=0,M=0;this.hasPrev&&t>1e-4&&(g=Math.max(-6,Math.min(6,(i.x-this.prevPlayerPos.x)/t)),M=Math.max(-6,Math.min(6,(i.z-this.prevPlayerPos.z)/t))),this.prevPlayerPos.copy(i),this.hasPrev=!0;const p=Math.hypot(g,M),m=Math.exp(-3.4*t);for(let v=0;v<this.count;v++){const b=v*3;let _=h[b],C=h[b+1],S=h[b+2],w=u[b],x=u[b+1],E=u[b+2];const R=d[v],I=f[v],L=_-i.x,N=S-i.z;L>this.half?_-=this.boxSize:L<-this.half&&(_+=this.boxSize),N>this.half?S-=this.boxSize:N<-this.half&&(S+=this.boxSize);const k=Math.sin(C*1.1+e*.22+S*.35)*.07,F=Math.cos(_*.48+e*.18+S*.42)*.045,U=Math.sin(_*.4+e*.25+C*.9)*.07,z=-.022*R*R,Y=.045/Math.sqrt(R),Q=Math.sin(e*4.3+I*13.7)*Math.cos(e*2.9+I*7.1)*Y,tt=Math.cos(e*3.7+I*19.3)*Math.sin(e*2.1+I*5.3)*Y*.7,nt=Math.sin(e*3.1+I*11.1)*Math.cos(e*4.7+I*3.7)*Y;if(w=w*m+(k+Q)*(1-m),x=x*m+(F+z+tt)*(1-m),E=E*m+(U+nt)*(1-m),p>.25){const Mt=_-i.x,ut=S-i.z,Lt=C-1.15,zt=Mt*Mt+ut*ut+Lt*Lt*.45;if(zt<2.8&&zt>.04){const K=Math.sqrt(zt),dt=(1-K/1.67)*Math.min(1.4,p*.28)*t;w+=Mt/K*dt*1.6+g*dt*.12,x+=.25*dt,E+=ut/K*dt*1.6+M*dt*.12}}_+=w*t,C+=x*t,S+=E*t,C<.12?(C=this.maxY-Math.random()*.2,x=0):C>this.maxY&&(C=this.maxY,x=-Math.abs(x)*.3),h[b]=_,h[b+1]=C,h[b+2]=S,u[b]=w,u[b+1]=x,u[b+2]=E}this.geo.attributes.position.needsUpdate=!0,this.uniforms.uTime.value=e,this.uniforms.uCamPos.value.copy(n.position),this.uniforms.uFlashPos.value.copy(o),this.uniforms.uFlashDir.value.copy(l),this.uniforms.uFlashIntensity.value=a?r:0;for(let v=0;v<Zi;v++)if(v<c.length){const b=c[v];this.uniforms.uLampPos.value[v].copy(b.pos),this.uniforms.uLampStr.value[v]=b.isOn?.42:0,this.uniforms.uLampCol.value[v].copy(b.baseColor)}else this.uniforms.uLampStr.value[v]=0}}function Ec(s,t,e,n,i,a,r,o){const l=2*(i*e-a*t),c=2*(a*s-n*e),h=2*(n*t-i*s);o.x=s+r*l+(i*h-a*c),o.y=t+r*c+(a*l-n*h),o.z=e+r*h+(n*c-i*l)}function Q_(s,t,e,n,i,a,r,o,l,c,h){const u=s-n,d=t-i,f=e-a;Ec(u,d,f,-r,-o,-l,c,h)}class t1{constructor(t,e){this.audio=t,this.onLoudNoise=e,this.worker=new Worker(new URL(""+new URL("physicsWorker-CNFifZCM.js",import.meta.url).href,import.meta.url),{type:"module"}),this.items=[],this.pendingPushes=[],this.pendingAnomaly=null,this.inFlight=!1,this.tmpA={x:0,y:0,z:0},this.tmpB={x:0,y:0,z:0},this.stageGen=0,this.worker.onmessage=n=>{const i=n.data;if(i.type==="loaded"){this.inFlight=!1;return}if(i.type!=="state")return;this.inFlight=!1;const a=i.poses,r=this.items.length;if(a&&a.length===r*7){for(let o=0;o<r;o++){const l=this.items[o];if(l.removed)continue;const c=o*7;l.x=a[c],l.y=a[c+1],l.z=a[c+2],l.qx=a[c+3],l.qy=a[c+4],l.qz=a[c+5],l.qw=a[c+6],l.mesh.position.set(l.x,l.y,l.z),l.mesh.quaternion.set(l.qx,l.qy,l.qz,l.qw),l.shadow&&(l.shadow.position.x=l.x,l.shadow.position.z=l.z)}this.worker.postMessage({type:"returnBuf",buf:a},[a.buffer])}if(i.impacts)for(const o of i.impacts)this.audio.playPhysicsImpact(o.material,o.vel,o);if(i.scrapes)for(const o of i.scrapes)this.audio.playPhysicsScrape(o.material,o.speed,o);if(i.loud&&this.onLoudNoise)for(const o of i.loud)this.onLoudNoise(o,o.loudness)}}clearStage(){this.stageGen++,this.items=[],this.pendingPushes=[],this.pendingAnomaly=null,this.inFlight=!1}loadLevelPhysics(t,e){this.clearStage();const n=[];for(const i of e){const a=i.mesh,r={kind:i.kind,material:i.material,mass:i.mass,px:a.position.x,py:a.position.y,pz:a.position.z,qx:a.quaternion.x,qy:a.quaternion.y,qz:a.quaternion.z,qw:a.quaternion.w};if(i.kind==="table"){n.push({...r,w:i.w,h:i.h,d:i.d});continue}if(i.kind==="crate")n.push({...r,w:i.w,h:i.h,d:i.d});else if(i.kind==="barrel")n.push({...r,radius:i.radius,height:i.height});else if(i.kind==="debris"){const o=a.geometry,l=o.attributes.position,c=new Float32Array(l.array),h=o.index?new Uint32Array(o.index.array):null;n.push({...r,positions:c,indices:h,sx:a.scale.x,sy:a.scale.y,sz:a.scale.z})}else continue;this.items.push({mesh:a,shadow:i.shadow||null,kind:i.kind,halfW:i.kind==="crate"?i.w*.5:i.radius||.32,halfD:i.kind==="crate"?i.d*.5:i.radius||.32,halfH:i.kind==="crate"?i.h*.5:i.height?i.height*.5:.47,x:r.px,y:r.py,z:r.pz,qx:r.qx,qy:r.qy,qz:r.qz,qw:r.qw})}this.worker.postMessage({type:"load",wallBoxes:t,bodies:n})}updatePlayer(){}applyAnomalyPush(t,e=1){this.pendingAnomaly={x:t.x,z:t.z,strength:e}}pickupDebris(t){const e=this.items.findIndex(n=>n.mesh===t&&!n.removed);return e===-1?!1:(this.items[e].removed=!0,this.worker.postMessage({type:"remove",idx:e}),!0)}throwStone(t,e,n,i=10.5){t.position.set(e.x,e.y,e.z),this.items.push({mesh:t,shadow:null,kind:"debris",halfW:.065,halfD:.065,halfH:.065,x:e.x,y:e.y,z:e.z,qx:0,qy:0,qz:0,qw:1,removed:!1}),this.worker.postMessage({type:"spawnThrow",px:e.x,py:e.y,pz:e.z,vx:n.x*i,vy:n.y*i+1.8,vz:n.z*i})}resolvePlayerAgainstBodies(t,e=.26){const n=this.tmpA,i=this.tmpB;for(let a=0;a<this.items.length;a++){const r=this.items[a];if(r.removed||r.kind==="debris"||r.y>1.25)continue;let o=0,l=0,c=0;if(r.kind==="barrel")if(Ec(0,1,0,r.qx,r.qy,r.qz,r.qw,n),Math.abs(n.y)>.72){const h=t.x-r.x,u=t.z-r.z,d=Math.hypot(h,u),f=r.halfW+e;if(d>=f||d<1e-4)continue;c=f-d,o=h/d,l=u/d}else{const h=Math.hypot(n.x,n.z)||1,u=n.x/h,d=n.z/h,f=t.x-r.x,g=t.z-r.z,M=Math.max(-r.halfH,Math.min(r.halfH,f*u+g*d)),p=t.x-(r.x+u*M),m=t.z-(r.z+d*M),v=Math.hypot(p,m),b=r.halfW+e;if(v>=b||v<1e-4)continue;c=b-v,o=p/v,l=m/v}else if(r.kind==="crate"){Q_(t.x,r.y,t.z,r.x,r.y,r.z,r.qx,r.qy,r.qz,r.qw,n);const h=Math.max(-r.halfW,Math.min(n.x,r.halfW)),u=Math.max(-r.halfD,Math.min(n.z,r.halfD)),d=n.x-h,f=n.z-u,g=d*d+f*f;if(g>=e*e)continue;const M=Math.sqrt(g);let p=0,m=0;if(M>1e-4)p=d/M,m=f/M,c=e-M;else{const b=r.halfW-Math.abs(n.x),_=r.halfD-Math.abs(n.z);b<_?(p=n.x>=0?1:-1,c=b+e):(m=n.z>=0?1:-1,c=_+e)}Ec(p,0,m,r.qx,r.qy,r.qz,r.qw,i);const v=Math.hypot(i.x,i.z);if(v<1e-4)continue;o=i.x/v,l=i.z/v}if(!(c<=1e-4)&&(t.x+=o*c*.9,t.z+=l*c*.9,c>.01)){const h=r.kind==="barrel"?.32:.16;this.pendingPushes.push({idx:a,dvx:-o*c*h*11,dvz:-l*c*h*11})}}}step(t){if(this.inFlight)return;this.inFlight=!0;const e=this.pendingPushes.length?this.pendingPushes:null,n=this.pendingAnomaly;this.pendingPushes=[],this.pendingAnomaly=null,this.worker.postMessage({type:"step",dt:t,pushes:e,anomaly:n})}}const Kd={n1:{code:"Журнал 14-Б",date:"19.10, смена II",title:"Акустическая изоляция",body:["После прорыва в четвёртом контуре автоматику перевели в аварийный режим: настенные датчики реагируют на бег, шаги по воде и грохот металла. На присяде — не срабатывают.","Снял три предохранителя с основной ветки. Когда будешь идти к щитку — не спеши, в секции ходит что-то невидимое. Его не видно в свете, но под ним гаснут лампы и катятся бочки."]},n2:{code:"Служебная записка",date:"20.10, 03:40",title:"Как обойти «Эхо»",body:["Оно не видит тебя напрямую — только слышит. Толкни бочку или обломок в дальний угол и тихо отойди в тень: сработает датчик, и аномалия уйдёт на звук.","Лифт остановится на верхнем шлюзе в насосной. Чтобы сорвать задвижку выхода, придётся провернуть оба запорных вентиля — пар оглушит весь зал."]},n3:{code:"Протокол закрытия",date:"21.10, без подписи",title:"Причина герметизации",body:["Датчики и переборки заварили не из-за утечки газа. После запуска контура в камере осталась акустическая масса: она гасит питание в пяти метрах вокруг себя.","Если оба вентиля уже сброшены — не стой под лампами у гермозатвора. Как только створка поднимется, уходи в просвет."]}},co={1:{title:"Блок 4",subtitle:"Секция II"},2:{title:"Верхний шлюз",subtitle:"Насосная станция"}},Yn=document.getElementById("game-canvas"),Tl=document.getElementById("loading-screen"),Vu=document.getElementById("loading-fill"),Gu=document.getElementById("loading-step"),$n=document.getElementById("hud"),ku=document.getElementById("crosshair"),wl=document.getElementById("interact-label"),ho=document.getElementById("battery-fill"),Hu=Array.from(document.querySelectorAll("#fuse-slots .fuse-slot")),Wu=document.getElementById("hud-counter"),Ui=document.getElementById("damage-vignette"),sr=document.getElementById("note-overlay"),e1=document.getElementById("note-code"),n1=document.getElementById("note-date"),i1=document.getElementById("note-title"),Xu=document.getElementById("note-body"),s1=document.getElementById("btn-note-close"),fa=document.getElementById("inventory-overlay"),El=document.getElementById("inv-list"),a1=document.getElementById("inv-count"),r1=document.getElementById("btn-inv-close"),ar=document.getElementById("chapter-card"),o1=document.getElementById("chapter-title"),l1=document.getElementById("chapter-subtitle"),Ts=document.getElementById("menu-screen"),c1=document.getElementById("menu-title"),h1=document.getElementById("menu-subtitle"),u1=document.getElementById("menu-main"),d1=document.getElementById("panel-controls"),f1=document.getElementById("panel-saves"),Al=document.getElementById("saves-list"),p1=document.getElementById("panel-settings"),m1=document.getElementById("btn-start"),Jd=document.getElementById("btn-start-text"),g1=document.getElementById("btn-saves"),x1=document.getElementById("btn-saves-back"),v1=document.getElementById("btn-controls"),_1=document.getElementById("btn-controls-back"),M1=document.getElementById("btn-settings"),y1=document.getElementById("btn-settings-back"),ph=document.getElementById("btn-restart"),Ac=document.getElementById("opt-sensitivity"),jd=document.getElementById("val-sensitivity"),Ha=document.getElementById("opt-gamma"),S1=document.getElementById("val-gamma"),Cc=document.getElementById("opt-volume"),Qd=document.getElementById("val-volume"),Rc=document.getElementById("opt-invert-y"),qu=document.getElementById("opt-gfx-preset"),pa=qu?Array.from(qu.querySelectorAll(".seg-btn")):[],Wa=document.getElementById("opt-res-scale"),tf=document.getElementById("val-res-scale"),Xa=document.getElementById("opt-shadows"),qa=document.getElementById("opt-dust"),Ya=document.getElementById("opt-bloom"),Yu=document.getElementById("row-opt-bloom"),$a=document.getElementById("opt-fps60"),Cl=document.getElementById("fade-curtain"),Ua=document.getElementById("calibration-screen"),Za=document.getElementById("opt-calib-gamma"),b1=document.getElementById("val-calib-gamma"),$u=document.getElementById("btn-calib-done"),T1=[document.getElementById("calib-box-1"),document.getElementById("calib-box-2"),document.getElementById("calib-box-3")],mh=document.getElementById("end-screen"),Gr=document.getElementById("end-title"),Zu=document.getElementById("end-subtitle"),w1=document.getElementById("btn-retry"),ta=document.getElementById("touch-joystick"),uo=document.getElementById("touch-stick"),E1=document.getElementById("btn-touch-pause"),A1=document.getElementById("btn-touch-inv"),Pc=document.getElementById("btn-touch-throw"),ef=document.getElementById("btn-touch-interact"),Ic=document.getElementById("btn-touch-flashlight"),nf=document.getElementById("btn-touch-crouch"),sf=document.getElementById("btn-touch-sprint"),fo=window.matchMedia("(pointer: coarse)");let qe=fo.matches,Fa=null;const af=()=>{qe=fo.matches,document.documentElement.classList.toggle("is-touch",qe),Fa&&(Fa.bloomPass&&(Fa.bloomPass.enabled=!qe),Fa.flashlight.castShadow=!qe,sn.setPixelRatio(ga()),sn.setSize(window.innerWidth,window.innerHeight))};af();fo.addEventListener&&fo.addEventListener("change",af);const me={joyId:null,joyOriginX:0,joyOriginY:0,joyX:0,joyY:0,lookId:null,lookLastX:0,lookLastY:0,crouch:!1,sprint:!1};function ma(){me.joyId=null,me.joyX=0,me.joyY=0,me.lookId=null,me.crouch=!1,me.sprint=!1,uo&&(uo.style.transform=""),rr()}const ui={flash:null,crouch:null,sprint:null,interact:null,thrw:null};function rr(){if(!Ic)return;const s=!!y.flashlightOn,t=!!me.crouch,e=!!me.sprint,n=!!y.activeTarget,i=y.inventory.stones>0;ui.flash!==s&&(ui.flash=s,Ic.classList.toggle("active",s)),ui.crouch!==t&&(ui.crouch=t,nf.classList.toggle("active",t)),ui.sprint!==e&&(ui.sprint=e,sf.classList.toggle("active",e)),ui.interact!==n&&(ui.interact=n,ef.classList.toggle("ready",n)),ui.thrw!==i&&Pc&&(ui.thrw=i,Pc.classList.toggle("ready",i))}const rf="block4_settings_v1",Ut={sensitivity:1.2,volume:.85,invertY:!1,gamma:1,calibrated:!1,gfxPreset:qe?"medium":"high",resScale:1,shadows:!qe,dust:!0,bloom:!qe,fps60:qe},Lc={low:s=>({resScale:.75,shadows:!1,dust:!1,bloom:!1,fps60:!0}),medium:s=>({resScale:1,shadows:!s,dust:!0,bloom:!s,fps60:s}),high:s=>({resScale:s?1.2:1.05,shadows:!0,dust:!0,bloom:!s,fps60:!1})};try{const s=JSON.parse(localStorage.getItem(rf)||"null");s&&typeof s=="object"&&(typeof s.sensitivity=="number"&&(Ut.sensitivity=Math.max(.4,Math.min(3,s.sensitivity))),typeof s.volume=="number"&&(Ut.volume=Math.max(0,Math.min(1,s.volume))),typeof s.invertY=="boolean"&&(Ut.invertY=s.invertY),typeof s.gamma=="number"&&(Ut.gamma=Math.max(.65,Math.min(1.65,s.gamma))),typeof s.calibrated=="boolean"&&(Ut.calibrated=s.calibrated),typeof s.gfxPreset=="string"&&Lc[s.gfxPreset]&&(Ut.gfxPreset=s.gfxPreset),typeof s.resScale=="number"&&(Ut.resScale=Math.max(.6,Math.min(1.4,s.resScale))),typeof s.shadows=="boolean"&&(Ut.shadows=s.shadows),typeof s.dust=="boolean"&&(Ut.dust=s.dust),typeof s.bloom=="boolean"&&(Ut.bloom=s.bloom),typeof s.fps60=="boolean"&&(Ut.fps60=s.fps60))}catch{}let Rl=!1;function or(s,t=240,e=280){if(Rl||!Cl){s();return}Rl=!0,Cl.classList.add("active"),setTimeout(()=>{s(),setTimeout(()=>{Cl.classList.remove("active"),setTimeout(()=>{Rl=!1},e)},30)},t)}function C1(){const s=Ut.gamma,t=[13,30,58],e=5;T1.forEach((n,i)=>{if(!n)return;const a=Math.max(e,Math.min(220,Math.round(e+(t[i]-e)*Math.pow(s,1.9))));n.style.color=`rgb(${a}, ${a}, ${Math.max(e,a-1)})`})}function gh(){Ac.value=String(Ut.sensitivity),jd.textContent=Ut.sensitivity.toFixed(1),Ha&&(Ha.value=String(Ut.gamma),S1.textContent=Ut.gamma.toFixed(2)),Za&&(Za.value=String(Ut.gamma),b1.textContent=Ut.gamma.toFixed(2)),Cc.value=String(Ut.volume),Qd.textContent=`${Math.round(Ut.volume*100)}%`,Rc.checked=Ut.invertY,Wa&&(Wa.value=String(Ut.resScale),tf.textContent=`${Math.round(Ut.resScale*100)}%`),Xa&&(Xa.checked=Ut.shadows),qa&&(qa.checked=Ut.dust),Ya&&(Ya.checked=Ut.bloom),Yu&&Yu.classList.toggle("hidden",qe),$a&&($a.checked=Ut.fps60),pa.forEach(s=>s.classList.toggle("active",s.dataset.preset===Ut.gfxPreset)),C1()}gh();function ri(){try{localStorage.setItem(rf,JSON.stringify(Ut))}catch{}}const ga=()=>Math.max(.5,Math.min(2,Math.min(window.devicePixelRatio||1,qe?1.35:1.25)*Ut.resScale)),Dc=qe,sn=new o_({canvas:Yn,antialias:Dc,powerPreference:Dc?"high-performance":"default"});sn.setPixelRatio(ga());sn.setSize(window.innerWidth,window.innerHeight);sn.shadowMap.enabled=Ut.shadows;sn.shadowMap.type=Ba;sn.toneMapping=Mo;sn.toneMappingExposure=.9*Ut.gamma;sn.outputColorSpace=ln;const ze=new gd;ze.background=new ie(1580061);ze.fog=new th(1580061,.088);const Jt=new Fn(72,window.innerWidth/window.innerHeight,.08,45);Jt.rotation.order="YXZ";ze.add(Jt);const of=new s0(4475470,2237732,.42);ze.add(of);const ys=new Qe;ze.add(ys);const Ue=new r0(15722196,15.5,24,.76,.92,1.48);Ue.castShadow=Ut.shadows;const Ku=Ut.gfxPreset==="high"&&!qe?1024:512;Ue.shadow.mapSize.set(Ku,Ku);Ue.shadow.camera.near=.15;Ue.shadow.camera.far=18;Ue.shadow.bias=-4e-4;Ue.shadow.normalBias=.025;Ue.shadow.radius=2.2;Ue.target=ys;ze.add(Ue);let Nn=null,Fi=null,po=null;const xh=()=>{if(!po)return;const s=ga();po.material.uniforms.resolution.value.set(1/(window.innerWidth*s),1/(window.innerHeight*s))};Dc||(Nn=new d_(sn),Nn.setPixelRatio(ga()),Nn.addPass(new f_(ze,Jt)),Fi=new oa(new At(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),.1,.28,.95),Fi.enabled=Ut.bloom,Nn.addPass(Fi),Nn.addPass(new g_),po=new Od(m_),xh(),Nn.addPass(po));const xs=()=>{qe||!Nn?sn.render(ze,Jt):Nn.render()};Fa={bloomPass:Fi,flashlight:Ue};const Ka=new lh(14668730,.62,5.2,1.7);ze.add(Ka);const vh=new fe(.06,2.35,8.2,20,1,!0);vh.translate(0,-4.1,0);vh.rotateX(-Math.PI*.5);const lf=new cn({transparent:!0,depthWrite:!1,side:Ni,blending:Ii,uniforms:{uColor:{value:new ie(15721676)},uOpacity:{value:.055}},vertexShader:`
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
  `}),vs=new it(vh,lf);vs.frustumCulled=!1;ze.add(vs);const la=24,Ai=new Float32Array(la*3),cs=new Float32Array(la*3),Pa=new Float32Array(la);for(let s=0;s<la;s++)Ai[s*3+1]=-99;const _h=new an;_h.setAttribute("position",new gn(Ai,3));const cf=new ih(_h,new nh({color:15119464,size:.042,transparent:!0,opacity:.85,depthWrite:!1,blending:Ii}));cf.frustumCulled=!1;ze.add(cf);let Pl=1.4;const ca=24,Ci=new Float32Array(ca*3),Js=new Float32Array(ca*3),Ia=new Float32Array(ca);for(let s=0;s<ca;s++)Ci[s*3+1]=-99;const Mh=new an;Mh.setAttribute("position",new gn(Ci,3));const hf=new ih(Mh,new nh({color:12107450,size:.48,transparent:!0,opacity:.09,depthWrite:!1}));hf.frustumCulled=!1;ze.add(hf);let Il=.25;function R1(s){if(!ot)return;let t=!1;if(Pl-=s,Pl<=0){Pl=1.6+Math.random()*2.8;const n=ot.lamps.filter(i=>i.flicker&&i.isOn);if(n.length>0){const i=n[Math.floor(Math.random()*n.length)];let a=0;for(let r=0;r<la&&a<5;r++)Pa[r]<=0&&(Pa[r]=.25+Math.random()*.35,Ai[r*3]=i.pos.x+(Math.random()-.5)*.55,Ai[r*3+1]=i.pos.y+.14,Ai[r*3+2]=i.pos.z+(Math.random()-.5)*.18,cs[r*3]=(Math.random()-.5)*1.6,cs[r*3+1]=-.3+Math.random()*.9,cs[r*3+2]=(Math.random()-.5)*1.6,a++,t=!0)}}for(let n=0;n<la;n++)Pa[n]<=0||(Pa[n]-=s,Pa[n]<=0?Ai[n*3+1]=-99:(cs[n*3+1]-=7.8*s,Ai[n*3]+=cs[n*3]*s,Ai[n*3+1]+=cs[n*3+1]*s,Ai[n*3+2]+=cs[n*3+2]*s),t=!0);t&&(_h.attributes.position.needsUpdate=!0);let e=!1;if(ot.valves&&ot.valves.length>0&&(Il-=s,Il<=0)){Il=.22+Math.random()*.2;const n=ot.valves[Math.floor(Math.random()*ot.valves.length)];for(let i=0;i<ca;i++)if(Ia[i]<=0){Ia[i]=1.6+Math.random()*1.2,Ci[i*3]=n.hitPos.x+(Math.random()-.5)*.18,Ci[i*3+1]=n.hitPos.y+.15,Ci[i*3+2]=n.hitPos.z+(Math.random()-.5)*.18,Js[i*3]=(Math.random()-.5)*.16,Js[i*3+1]=.42+Math.random()*.22,Js[i*3+2]=(Math.random()-.5)*.16,e=!0;break}}for(let n=0;n<ca;n++)Ia[n]<=0||(Ia[n]-=s,Ia[n]<=0?Ci[n*3+1]=-99:(Ci[n*3]+=Js[n*3]*s,Ci[n*3+1]+=Js[n*3+1]*s,Ci[n*3+2]+=Js[n*3+2]*s),e=!0);e&&(Mh.attributes.position.needsUpdate=!0)}const Ju=[0,1,2].map(()=>{const s=new lh(9736582,0,12,1.85);return ze.add(s),s}),ju=Array.from({length:16},()=>({pos:null,color:null,intensity:0,distance:10,dSq:0})),kr=[];let Qu=Ut.shadows;function lr(){const s=ga();sn.setPixelRatio(s),sn.setSize(window.innerWidth,window.innerHeight),Nn&&(Nn.setPixelRatio(s),Nn.setSize(window.innerWidth,window.innerHeight)),Fi&&(Fi.enabled=Ut.bloom,Fi.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5)))),xh();const t=Ut.gfxPreset==="high"&&!qe?1024:512;Ue.shadow.mapSize.x!==t&&(Ue.shadow.mapSize.set(t,t),Ue.shadow.map&&(Ue.shadow.map.dispose(),Ue.shadow.map=null)),Qu!==Ut.shadows&&(Qu=Ut.shadows,sn.shadowMap.enabled=Ut.shadows,Ue.castShadow=Ut.shadows,ze.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material.forEach(n=>{n.needsUpdate=!0}):e.material.needsUpdate=!0)})),Qi&&Qi.points&&(Qi.points.visible=Ut.dust)}let uf=!1,ot=null;const ve=new Z_;ve.setVolume(Ut.volume);let He=null,Qi=null,mo=999;function go(s,t=6.5,e=1.9){if(!(!ot||!ot.sensors||!He))for(const n of ot.sensors){if(n.cooldown>0)continue;Math.hypot(n.pos.x-s.x,n.pos.z-s.z)<=t&&(n.alertTimer=3.2,n.cooldown=5.5,n.ledMat.color.setHex(12857899),ve.playSensorBeep(n.pos),He.hearNoise(n.pos,e,"sensor"))}}const Ji=new t1(ve,(s,t)=>{if(!He)return;const e=new D(s.x,0,s.z);He.hearNoise(e,t),go(e,7,Math.max(1.8,t))}),y={phase:"menu",stage:1,nextStage:2,hasStarted:!1,notesRead:new Set,inventory:{batteries:0,stones:0,notes:[]},transitionTimer:0,pos:new D(3.6,1.66,3.6),yaw:-Math.PI*.5,pitch:0,targetYaw:-Math.PI*.5,targetPitch:0,eyeHeight:1.66,stamina:1,battery:1,flashlightOn:!0,fusesCarried:0,fusesInstalled:0,crouching:!1,wasCrouching:!1,crouchVel:0,crouchDipPitch:0,lastCrouchSound:0,sprinting:!1,bobTime:0,bobBlend:0,lastBobSign:1,stepSide:1,stepDip:0,stepDipVel:0,stepRoll:0,stepRollVel:0,stepPitch:0,stepPitchVel:0,stepLat:0,stepLatVel:0,strafeRoll:0,movePitch:0,camRollSway:0,camRollVel:0,camPitchLag:0,stompShake:0,stompSign:1,heartPulse:0,prevEntityMode:"patrol",threatCharge:0,spawnGrace:2.5,scareTimer:0,scareBasePos:new D,scareFwd:new D,elapsed:0,activeTarget:null,endType:null,menuOrbit:0},je=new Set,hs=new D,Ll=new D,Ja=new D(1,0,0),Rn=new D,Xn=new D,df=new D(0,1,0);function yh(s,t=!1){ze.remove(ot.levelGroup),y.stage=s,ot=Zd(ze,s),s===2?(ze.background.setHex(1317666),ze.fog.color.setHex(1317666),ze.fog.density=.094):(ze.background.setHex(1580061),ze.fog.color.setHex(1580061),ze.fog.density=.088),y.pos.set(ot.spawnPlayer.x,1.66,ot.spawnPlayer.z),y.yaw=ot.spawnPlayer.yaw,y.pitch=0,y.targetYaw=ot.spawnPlayer.yaw,y.targetPitch=0,y.eyeHeight=1.66,y.stamina=1,y.fusesCarried=0,y.fusesInstalled=0,y.crouching=!1,y.wasCrouching=!1,y.crouchVel=0,y.crouchDipPitch=0,y.sprinting=!1,y.bobTime=0,y.bobBlend=0,y.lastBobSign=1,y.stepSide=1,y.stepDip=0,y.stepDipVel=0,y.stepRoll=0,y.stepRollVel=0,y.stepPitch=0,y.stepPitchVel=0,y.stepLat=0,y.stepLatVel=0,y.strafeRoll=0,y.movePitch=0,y.camRollSway=0,y.camRollVel=0,y.camPitchLag=0,y.stompShake=0,y.heartPulse=0,y.prevEntityMode="patrol",y.threatCharge=0,y.spawnGrace=2.5,mo=999,y.activeTarget=null,Ui.style.background="",ma(),t||(y.elapsed=0,y.battery=1,y.flashlightOn=!0,y.notesRead.clear(),y.inventory.batteries=0,y.inventory.stones=0,y.inventory.notes=[]),He.patrolTiles=ot.patrolTiles,He.reset(ot.spawnEntity),Ji.loadLevelPhysics(ot.wallBoxes,ot.physicsSpecs),ve.initialized&&(ve.registerFlickerLamps(ot.lamps),ve.powerHumGain&&(ve.powerHumGain.gain.value=0)),ea()}function ff(){y.scareTimer=0,y.transitionTimer=0,y.endType=null,sr.classList.add("hidden"),fa.classList.add("hidden"),ar.classList.add("hidden"),yh(1,!1)}let xo=-1,Uc="",td="";function P1(s){const t=s.toFixed(2);t!==Uc&&(Uc=t,Ui.style.opacity=t)}function ed(s){s!==td&&(td=s,Ui.style.background=s)}function ea(s=!1){const t=Math.max(0,Math.min(100,Math.round(y.battery*100)));if((s||t!==xo)&&(xo=t,ho.style.width=`${t}%`,ho.classList.toggle("low",y.battery<.22)),y.stage===1){Wu.title="Предохранители";const e=y.fusesCarried+y.fusesInstalled;Hu.forEach((n,i)=>{n.classList.remove("hidden"),n.classList.toggle("filled",i<e)})}else{Wu.title="Вентили";const e=ot.valves.filter(n=>n.turned).length;Hu.forEach((n,i)=>{n.classList.toggle("hidden",i>=2),n.classList.toggle("filled",i<e)})}}function pf(){const s=Math.max(0,Math.min(100,Math.round(y.battery*100)));s!==xo&&(xo=s,ho.style.width=`${s}%`,ho.classList.toggle("low",y.battery<.22))}function I1(s,t){for(const e of ot.puddles){const n=s-e.x,i=t-e.z;if(n*n+i*i<e.radius*e.radius)return!0}return!1}function nd(s,t=.42){for(const e of ot.colliders){const n=Math.max(e.minX,Math.min(s.x,e.maxX)),i=Math.max(e.minZ,Math.min(s.z,e.maxZ)),a=s.x-n,r=s.z-i,o=a*a+r*r;if(o<t*t){const l=Math.sqrt(o);if(l>1e-4){const c=t-l;s.x+=a/l*c,s.z+=r/l*c}else{const c=Math.abs(s.x-e.minX),h=Math.abs(e.maxX-s.x),u=Math.abs(s.z-e.minZ),d=Math.abs(e.maxZ-s.z),f=Math.min(c,h,u,d);f===c?s.x=e.minX-t:f===h?s.x=e.maxX+t:f===u?s.z=e.minZ-t:s.z=e.maxZ+t}}}}function xa(){if(!qe)try{const s=Yn.requestPointerLock({unadjustedMovement:!0});s&&typeof s.catch=="function"&&s.catch(()=>{try{const t=Yn.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}})}catch{try{const s=Yn.requestPointerLock();s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}}function Oi(s){u1.classList.toggle("hidden",s!=="main"),f1.classList.toggle("hidden",s!=="saves"),d1.classList.toggle("hidden",s!=="controls"),p1.classList.toggle("hidden",s!=="settings")}const mf="block4_saves_v1",L1=[{id:"autosave",title:"Автосохранение",auto:!0},{id:"manual_1",title:"Слот 1",auto:!1},{id:"manual_2",title:"Слот 2",auto:!1},{id:"manual_3",title:"Слот 3",auto:!1}];let Na=0;function Ao(){try{const s=JSON.parse(localStorage.getItem(mf)||"{}");return s&&typeof s=="object"?s:{}}catch{return{}}}function gf(s){try{localStorage.setItem(mf,JSON.stringify(s))}catch{}}function D1(s){if(!s)return"";const t=new Date(s),e=n=>String(n).padStart(2,"0");return`${e(t.getDate())}.${e(t.getMonth()+1)} ${e(t.getHours())}:${e(t.getMinutes())}`}function U1(){const s=[];for(const i of ot.interactables){if(!i.collected)continue;const a=i.id||i.noteId;a&&s.push(a)}const t=ot.valves?ot.valves.filter(i=>i.turned).map(i=>i.id):[],e=ot.panelTarget?ot.panelTarget.installed:0,n=y.stage===1?`Секция II · предохранителей: ${e}/3`:`Верхний шлюз · вентилей: ${t.length}/2`;return{stage:y.stage,player:{x:y.pos.x,z:y.pos.z,yaw:y.yaw,pitch:y.pitch,crouching:y.crouching},entity:{x:He.pos.x,z:He.pos.z,mode:He.mode},elapsed:y.elapsed,battery:y.battery,flashlightOn:y.flashlightOn,fusesCarried:y.fusesCarried,fusesInstalled:y.fusesInstalled,notesRead:Array.from(y.notesRead),inventory:{batteries:y.inventory.batteries,stones:y.inventory.stones,notes:y.inventory.notes.slice()},collectedIds:s,turnedValves:t,panelInstalled:e,savedAt:Date.now(),summary:n}}function _s(s,t=!1){if(!ot||!He)return!1;const e=Ao();return e[s]=U1(),gf(e),t||Sh(),!0}function F1(s){const t=Ao();delete t[s],gf(t),Sh()}function id(){ot.elevIndicatorMat.color.setHex(y.stage===1?7309928:9345180);const s=y.stage===1?7309928:10266797;ot.elevatorLamp.baseColor.setHex(s),ot.elevatorLamp.light.color.setHex(s),ot.elevatorLamp.bulbMat.uniforms&&ot.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(s),ot.elevatorLamp.haloMat&&ot.elevatorLamp.haloMat.color.setHex(s),ot.elevatorLamp.coneMat&&ot.elevatorLamp.coneMat.color.setHex(s),ot.elevatorTarget.open=!0,ot.elevatorTarget.openProgress=1,ot.elevatorTarget.mesh.position.y=ot.elevatorTarget.baseY+2.55}function N1(s){const e=Ao()[s];!e||e.stage!==1&&e.stage!==2||!e.player||(ve.init(),ve.resume(),or(()=>{sr.classList.add("hidden"),fa.classList.add("hidden"),ar.classList.add("hidden"),mh.classList.add("hidden"),y.scareTimer=0,y.transitionTimer=0,y.endType=null,yh(e.stage,!0),y.hasStarted=!0,y.elapsed=typeof e.elapsed=="number"?e.elapsed:0,y.battery=typeof e.battery=="number"?Math.max(0,Math.min(1,e.battery)):1,y.flashlightOn=!!e.flashlightOn,y.fusesCarried=typeof e.fusesCarried=="number"?e.fusesCarried:0,y.fusesInstalled=typeof e.fusesInstalled=="number"?e.fusesInstalled:0,y.notesRead=new Set(Array.isArray(e.notesRead)?e.notesRead:[]),y.inventory.batteries=e.inventory&&typeof e.inventory.batteries=="number"?e.inventory.batteries:0,y.inventory.stones=e.inventory&&typeof e.inventory.stones=="number"?e.inventory.stones:0,y.inventory.notes=e.inventory&&Array.isArray(e.inventory.notes)?e.inventory.notes.slice():[];const n=!!e.player.crouching,i=n?1.04:1.66;y.crouching=n,y.wasCrouching=n,y.eyeHeight=i,y.pos.set(e.player.x,i,e.player.z),y.yaw=typeof e.player.yaw=="number"?e.player.yaw:ot.spawnPlayer.yaw,y.targetYaw=y.yaw,y.pitch=typeof e.player.pitch=="number"?Math.max(-1.42,Math.min(1.42,e.player.pitch)):0,y.targetPitch=y.pitch;const a=new Set(Array.isArray(e.collectedIds)?e.collectedIds:[]);for(const r of ot.interactables){const o=r.id||r.noteId;!o||!a.has(o)||(r.collected=!0,r.group&&(r.group.visible=!1),r.halo&&(r.halo.visible=!1))}if(e.stage===1&&ot.panelTarget&&e.panelInstalled>0){const r=Math.min(3,e.panelInstalled);ot.panelTarget.installed=r,y.fusesInstalled=r;for(let o=0;o<r;o++)ot.panelTarget.slotMeshes[o].emissive.setHex(7309928),ot.panelTarget.slotMeshes[o].emissiveIntensity=1.25;r>=3&&(ot.panelTarget.panelLight.color.setHex(7309928),id())}if(e.stage===2&&Array.isArray(e.turnedValves)){const r=new Set(e.turnedValves);let o=0;for(const l of ot.valves)r.has(l.id)&&(l.turned=!0,l.turnProgress=1,l.wheel.rotation.z=Math.PI*2.5,l.valveRed.color.setHex(5400651),l.valveRed.emissive.setHex(2175005),l.light.color.setHex(7309928),o++);o>=2&&id()}e.entity&&typeof e.entity.x=="number"&&typeof e.entity.z=="number"&&(He.reset({x:e.entity.x,z:e.entity.z}),He.mode=e.entity.mode==="chase"||e.entity.mode==="investigate"?e.entity.mode:"patrol"),y.spawnGrace=2,y.threatCharge=0,Na=0,ve.registerFlickerLamps(ot.lamps),ve.setPaused(!1),ea(!0),y.phase="playing",window.__block4Playing=!0,na=performance.now(),Ts.classList.add("hidden"),$n.classList.remove("hidden"),Jd.textContent="Продолжить",ph.classList.remove("hidden"),Oi("main"),xa()},220,300))}function Sh(){if(!Al)return;Al.innerHTML="";const s=Ao(),t=y.phase==="paused"&&y.hasStarted;for(const e of L1){const n=s[e.id],i=document.createElement("div");i.className="save-row";const a=document.createElement("div");a.className="save-head";const r=document.createElement("div");r.className="inv-row-name",r.textContent=e.title;const o=document.createElement("div");if(o.className="inv-row-sub",o.textContent=n?D1(n.savedAt):"Пусто",a.appendChild(r),a.appendChild(o),i.appendChild(a),n&&n.summary){const c=document.createElement("div");c.className="inv-row-sub",c.textContent=n.summary,i.appendChild(c)}const l=document.createElement("div");if(l.className="save-actions",t&&!e.auto){const c=document.createElement("button");c.type="button",c.className="inv-action",c.textContent="Сохранить",c.addEventListener("click",()=>_s(e.id,!1)),l.appendChild(c)}if(n){const c=document.createElement("button");c.type="button",c.className="inv-action",c.textContent="Загрузить",c.addEventListener("click",()=>N1(e.id)),l.appendChild(c);const h=document.createElement("button");h.type="button",h.className="inv-action",h.textContent="Удалить",h.addEventListener("click",()=>F1(e.id)),l.appendChild(h)}l.children.length>0&&i.appendChild(l),Al.appendChild(i)}}function xf(s){Ut.gamma=Math.max(.65,Math.min(1.65,s)),sn.toneMappingExposure=.9*Ut.gamma,gh(),ri()}function bh(){ve.init(),ve.resume(),ve.registerFlickerLamps(ot.lamps);const s=!y.hasStarted,t=()=>{s&&(y.hasStarted=!0,ea(!0)),y.phase="playing",window.__block4Playing=!0,na=performance.now(),ve.setPaused(!1),Ts.classList.add("hidden"),mh.classList.add("hidden"),$n.classList.remove("hidden"),Oi("main"),xa()};s?or(t,220,300):t()}function Th(){y.phase==="playing"&&(y.phase="paused",window.__block4Playing=!1,je.clear(),ma(),ve.setPaused(!0),$n.classList.add("hidden"),c1.textContent="Пауза",h1.textContent=`${co[y.stage].title} · ${co[y.stage].subtitle}`,Jd.textContent="Продолжить",ph.classList.remove("hidden"),Oi("main"),Ts.classList.remove("hidden"))}function vf(s){const t=Kd[s];if(t){if(y.notesRead.add(s),y.phase="note",je.clear(),ma(),ve.playPaper(),document.pointerLockElement===Yn)try{document.exitPointerLock()}catch{}$n.classList.add("hidden"),e1.textContent=t.code,n1.textContent=t.date,i1.textContent=t.title,Xu.innerHTML="";for(const e of t.body){const n=document.createElement("p");n.textContent=e,Xu.appendChild(n)}sr.classList.remove("hidden")}}function Fc(){y.phase==="note"&&(sr.classList.add("hidden"),y.phase="playing",$n.classList.remove("hidden"),ve.playPaper(),xa())}function wh(){if(y.inventory.stones<=0||!ot)return;y.inventory.stones-=1,Jt.getWorldDirection(Rn);const s=Jt.position.x+Rn.x*.42,t=Jt.position.z+Rn.z*.42,e=ka(s,t),n=ke(e.col,e.row),i={x:n?s:Jt.position.x,y:Math.max(.28,Jt.position.y-.12+Rn.y*.35),z:n?t:Jt.position.z},{wallMat:a}=dh(),r=new it(new bo(.068,0),a);ot.levelGroup.add(r),Ji.throwStone(r,i,Rn,7.6),ve.playThrow(),qe&&rr()}const Hr={fuse:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="4" width="12" height="16"/><path d="M9 9h6M9 15h6M12 9v6"/></svg>',battery:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="12" height="14"/><path d="M10 3h4"/></svg>',stone:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 16l6-8 6 5-3 6-7-1-2-2Z"/></svg>',note:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 4h9l3 3v13H6V4Z"/><path d="M9 11h6M9 15h4"/></svg>'};function _f(){El.innerHTML="";const s=y.fusesCarried+y.inventory.batteries+y.inventory.stones+y.inventory.notes.length;if(a1.textContent=String(s),s===0){const e=document.createElement("div");e.className="inv-empty",e.textContent="Пусто",El.appendChild(e);return}const t=(e,n,i,a,r)=>{const o=document.createElement("div");o.className="inv-row";const l=document.createElement("span");l.innerHTML=e,o.appendChild(l);const c=document.createElement("div");c.className="inv-row-info";const h=document.createElement("div");h.className="inv-row-name",h.textContent=n;const u=document.createElement("div");if(u.className="inv-row-sub",u.textContent=i,c.appendChild(h),c.appendChild(u),o.appendChild(c),a&&r){const d=document.createElement("button");d.type="button",d.className="inv-action",d.textContent=a,d.addEventListener("click",r),o.appendChild(d)}El.appendChild(o)};y.fusesCarried>0&&t(Hr.fuse,"Предохранитель",`${y.fusesCarried} шт. · для щитка`,null,null),y.inventory.batteries>0&&t(Hr.battery,"Батарейка",`${y.inventory.batteries} шт. · +55% заряда`,"Использовать",()=>{y.inventory.batteries<=0||y.battery>=.99||(y.inventory.batteries-=1,y.battery=Math.min(1,y.battery+.55),ve.playPickup("battery"),pf(),_f())}),y.inventory.stones>0&&t(Hr.stone,"Камень",`${y.inventory.stones} шт. · отвлекает по звуку`,"Бросить",()=>{vo(),wh()});for(const e of y.inventory.notes){const n=Kd[e];n&&t(Hr.note,n.title,n.code,"Открыть",()=>{fa.classList.add("hidden"),vf(e)})}}function Mf(){if(y.phase==="playing"){if(y.phase="inventory",je.clear(),ma(),document.pointerLockElement===Yn)try{document.exitPointerLock()}catch{}$n.classList.add("hidden"),_f(),fa.classList.remove("hidden")}}function vo(){y.phase==="inventory"&&(fa.classList.add("hidden"),y.phase="playing",$n.classList.remove("hidden"),xa())}function B1(s){y.phase="transition",y.transitionTimer=0,y.nextStage=s,je.clear(),$n.classList.add("hidden"),o1.textContent=co[s].title,l1.textContent=co[s].subtitle,ar.classList.remove("hidden"),ve.playElevatorRide()}function z1(){y.phase="jumpscare",y.scareTimer=0,je.clear(),ma(),$n.classList.add("hidden"),y.scareBasePos.copy(Jt.position),Jt.getWorldDirection(y.scareFwd),y.scareFwd.y=0,y.scareFwd.lengthSq()<.001&&y.scareFwd.set(0,0,-1),y.scareFwd.normalize(),ve.playCaughtScare()}function yf(s){if(y.phase="ended",window.__block4Playing=!1,y.endType=s,je.clear(),ma(),document.pointerLockElement===Yn)try{document.exitPointerLock()}catch{}if($n.classList.add("hidden"),Ts.classList.add("hidden"),sr.classList.add("hidden"),fa.classList.add("hidden"),ar.classList.add("hidden"),mh.classList.remove("hidden"),s==="win"){ve.playWindExit(),Gr.textContent="Снаружи",Gr.className="title ok";const t=Math.floor(y.elapsed),e=Math.floor(t/60),n=String(t%60).padStart(2,"0");Zu.textContent=`Шлюз запечатан за спиной. Снаружи холодно и тихо — только из-под люка всё ещё слышен скрежет. Время: ${e}:${n} · Записок: ${y.notesRead.size}/3`}else{Gr.textContent="Связь потеряна",Gr.className="title danger";const t=y.stage===1?`Секция II · предохранителей: ${y.fusesInstalled}/3`:`Верхний шлюз · вентилей: ${ot.valves.filter(n=>n.turned).length}/2`,e=He&&He.lastCause==="sensor"?"Датчик тревоги привлёк аномалию «Эхо»":"Перехват аномалией «Эхо» — реагирует на свет и шум";Zu.textContent=`${e} · ${t} · Записок: ${y.notesRead.size}/3`}}function O1(){Jt.getWorldDirection(Rn);let s=null,t=-1;for(const e of ot.interactables){if(e.collected)continue;const n=e.type==="debris"?e.group.position:e.hitPos,i=n.x-Jt.position.x,a=n.y-Jt.position.y,r=n.z-Jt.position.z,o=Math.hypot(i,a,r);if(o>2.65)continue;const l=(i*Rn.x+a*Rn.y+r*Rn.z)/Math.max(o,.001);if(l<.87)continue;const c=l-o*.08;c>t&&(t=c,s=e)}return s}function V1(s){if(!s)return"";if(s.type==="fuse")return"Предохранитель для щитка";if(s.type==="battery")return"Взять батарейку";if(s.type==="debris")return s.label||"Подобрать камень";if(s.type==="note")return"Взять и прочитать журнал";if(s.type==="valve")return s.turned?"Давление сброшено":"Сбросить давление";if(s.type==="panel"){if(s.installed>=3)return"Питание подано";if(y.fusesCarried>0){const t=Math.min(3-s.installed,y.fusesCarried);return t>1?`Вставить все предохранители (${t} шт.)`:`Вставить предохранитель (${s.installed}/3)`}return`Нужны предохранители (${s.installed}/3)`}if(s.type==="elevator"){if(y.stage===1)return!ot.panelTarget||ot.panelTarget.installed<3?"Нет питания":s.open?"Подняться на верхний шлюз":"Вызвать лифт";const t=ot.valves.filter(e=>e.turned).length;return t<2?`Шлюз под давлением (${t}/2)`:"Выйти наружу"}return s.label||""}function Eh(){const s=y.activeTarget;if(s){if(s.type==="note"){s.collected=!0,s.group.visible=!1,y.inventory.notes.includes(s.noteId)||y.inventory.notes.push(s.noteId),vf(s.noteId),_s("autosave",!0);return}if(s.type==="debris"){s.collected=!0,s.group.visible=!1,Ji.pickupDebris(s.group),y.inventory.stones+=1,ve.playPickup("stone"),qe&&rr();return}if(s.type==="fuse")s.collected=!0,s.group.visible=!1,s.halo&&(s.halo.visible=!1),y.fusesCarried+=1,ve.playPickup("fuse"),He.hearNoise(y.pos,.65),ea(),_s("autosave",!0);else if(s.type==="battery")s.collected=!0,s.group.visible=!1,s.halo&&(s.halo.visible=!1),y.inventory.batteries+=1,ve.playPickup("battery");else if(s.type==="valve")s.turned||(s.turned=!0,s.valveRed.color.setHex(5400651),s.valveRed.emissive.setHex(2175005),s.light.color.setHex(7309928),ve.playValveTurn(),He.hearNoise(s.hitPos,3.6),go(s.hitPos,9,2.4),ea(),ot.valves.filter(e=>e.turned).length>=2&&(ot.elevIndicatorMat.color.setHex(9345180),ot.elevatorLamp.baseColor.setHex(10266797),ot.elevatorLamp.light.color.setHex(10266797),ot.elevatorLamp.bulbMat.uniforms&&ot.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(10266797),ot.elevatorLamp.haloMat&&ot.elevatorLamp.haloMat.color.setHex(10266797),ot.elevatorLamp.coneMat&&ot.elevatorLamp.coneMat.color.setHex(10266797),ot.elevatorTarget.open=!0,setTimeout(()=>ve.playElevatorOpen(),450),He.hearNoise(ot.elevatorTarget.hitPos,4)),_s("autosave",!0));else if(s.type==="panel"){if(s.installed<3&&y.fusesCarried>0){const t=Math.min(3-s.installed,y.fusesCarried);for(let e=0;e<t;e++){const n=s.installed;y.fusesCarried-=1,s.installed+=1,y.fusesInstalled=s.installed,s.slotMeshes[n].emissive.setHex(7309928),s.slotMeshes[n].emissiveIntensity=1.25;const i=s.installed;setTimeout(()=>ve.playInstallFuse(i),e*190)}He.hearNoise(s.hitPos,1.85),go(s.hitPos,8,2.2),ea(),s.installed>=3&&(s.panelLight.color.setHex(7309928),ot.elevIndicatorMat.color.setHex(7309928),ot.elevatorLamp.baseColor.setHex(7309928),ot.elevatorLamp.light.color.setHex(7309928),ot.elevatorLamp.bulbMat.uniforms&&ot.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(7309928),ot.elevatorLamp.haloMat&&ot.elevatorLamp.haloMat.color.setHex(7309928),ot.elevatorLamp.coneMat&&ot.elevatorLamp.coneMat.color.setHex(7309928),ot.elevatorTarget.open=!0,setTimeout(()=>ve.playElevatorOpen(),t*190+120),He.hearNoise(ot.elevatorTarget.hitPos,4)),_s("autosave",!0)}}else s.type==="elevator"&&(y.stage===1&&ot.panelTarget&&ot.panelTarget.installed>=3&&s.open?B1(2):y.stage===2&&s.open&&yf("win"))}}m1.addEventListener("click",bh);s1.addEventListener("click",Fc);r1.addEventListener("click",vo);g1.addEventListener("click",()=>{Sh(),Oi("saves")});x1.addEventListener("click",()=>Oi("main"));v1.addEventListener("click",()=>Oi("controls"));_1.addEventListener("click",()=>Oi("main"));M1.addEventListener("click",()=>Oi("settings"));y1.addEventListener("click",()=>Oi("main"));ph.addEventListener("click",()=>{or(()=>{ff(),bh()},220,280)});w1.addEventListener("click",()=>{or(()=>{ff(),bh()},220,280)});Ha&&Ha.addEventListener("input",()=>xf(parseFloat(Ha.value)));Za&&Za.addEventListener("input",()=>xf(parseFloat(Za.value)));$u&&$u.addEventListener("click",()=>{Ut.calibrated=!0,ri(),or(()=>{Ua.classList.add("hidden"),Ts.classList.remove("hidden")},220,300)});Ac.addEventListener("input",()=>{Ut.sensitivity=parseFloat(Ac.value),jd.textContent=Ut.sensitivity.toFixed(1),ri()});Cc.addEventListener("input",()=>{Ut.volume=parseFloat(Cc.value),Qd.textContent=`${Math.round(Ut.volume*100)}%`,ve.setVolume(Ut.volume),ri()});Rc.addEventListener("change",()=>{Ut.invertY=Rc.checked,ri()});pa.forEach(s=>{s.addEventListener("click",()=>{const t=s.dataset.preset;Lc[t]&&(Ut.gfxPreset=t,Object.assign(Ut,Lc[t](qe)),gh(),lr(),ri())})});Wa&&Wa.addEventListener("input",()=>{Ut.resScale=parseFloat(Wa.value),Ut.gfxPreset="custom",tf.textContent=`${Math.round(Ut.resScale*100)}%`,pa.forEach(s=>s.classList.remove("active")),lr(),ri()});Xa&&Xa.addEventListener("change",()=>{Ut.shadows=Xa.checked,Ut.gfxPreset="custom",pa.forEach(s=>s.classList.remove("active")),lr(),ri()});qa&&qa.addEventListener("change",()=>{Ut.dust=qa.checked,Ut.gfxPreset="custom",pa.forEach(s=>s.classList.remove("active")),lr(),ri()});Ya&&Ya.addEventListener("change",()=>{Ut.bloom=Ya.checked,Ut.gfxPreset="custom",pa.forEach(s=>s.classList.remove("active")),lr(),ri()});$a&&$a.addEventListener("change",()=>{Ut.fps60=$a.checked,ri()});document.addEventListener("pointerlockchange",()=>{if(qe)return;!(document.pointerLockElement===Yn)&&y.phase==="playing"&&Th()});document.addEventListener("mousemove",s=>{if(qe||y.phase!=="playing"||document.pointerLockElement!==Yn||Math.abs(s.movementX)>280||Math.abs(s.movementY)>280)return;const t=.00215*Ut.sensitivity,e=Ut.invertY?-1:1;y.targetYaw-=s.movementX*t,y.targetPitch-=s.movementY*t*e,y.targetPitch=Math.max(-1.42,Math.min(1.42,y.targetPitch))});Yn.addEventListener("mousedown",s=>{if(!(qe||y.phase!=="playing")){if(document.pointerLockElement!==Yn){xa();return}s.button===0&&Eh()}});const Sf=(s,t)=>{const n=s-me.joyOriginX,i=t-me.joyOriginY,a=Math.hypot(n,i),r=Math.min(36,a),o=a>.001?n/a:0,l=a>.001?i/a:0,c=r/36,h=c<.12?0:(c-.12)/.88;me.joyX=o*h,me.joyY=l*h,uo.style.transform=`translate3d(${(o*r).toFixed(1)}px, ${(l*r).toFixed(1)}px, 0)`};ta.addEventListener("pointerdown",s=>{if(y.phase!=="playing"||me.joyId!==null)return;s.preventDefault(),s.stopPropagation();const t=ta.getBoundingClientRect();me.joyId=s.pointerId,me.joyOriginX=t.left+t.width*.5,me.joyOriginY=t.top+t.height*.5;try{ta.setPointerCapture(s.pointerId)}catch{}Sf(s.clientX,s.clientY)});ta.addEventListener("pointermove",s=>{s.pointerId===me.joyId&&(s.preventDefault(),Sf(s.clientX,s.clientY))});const bf=s=>{s.pointerId===me.joyId&&(me.joyId=null,me.joyX=0,me.joyY=0,uo.style.transform="")};ta.addEventListener("pointerup",bf);ta.addEventListener("pointercancel",bf);Yn.addEventListener("pointerdown",s=>{!qe||y.phase!=="playing"||me.lookId!==null||(s.preventDefault(),me.lookId=s.pointerId,me.lookLastX=s.clientX,me.lookLastY=s.clientY)});window.addEventListener("pointermove",s=>{if(!qe||s.pointerId!==me.lookId||y.phase!=="playing")return;const t=s.clientX-me.lookLastX,e=s.clientY-me.lookLastY;if(me.lookLastX=s.clientX,me.lookLastY=s.clientY,Math.abs(t)>160||Math.abs(e)>160)return;const n=.0044*Ut.sensitivity,i=Ut.invertY?-1:1;y.targetYaw-=t*n,y.targetPitch-=e*n*i,y.targetPitch=Math.max(-1.42,Math.min(1.42,y.targetPitch))});const Tf=s=>{s.pointerId===me.lookId&&(me.lookId=null)};window.addEventListener("pointerup",Tf);window.addEventListener("pointercancel",Tf);const As=(s,t)=>{s.addEventListener("pointerdown",e=>{y.phase==="playing"&&(e.preventDefault(),e.stopPropagation(),t(),rr())})};As(E1,Th);As(A1,Mf);As(Pc,wh);As(ef,Eh);As(Ic,()=>{y.battery>.01?(y.flashlightOn=!y.flashlightOn,ve.playFlashlightClick(y.flashlightOn)):ve.playFlashlightClick(!1)});As(nf,()=>{me.crouch=!me.crouch,me.crouch&&(me.sprint=!1)});As(sf,()=>{me.sprint=!me.sprint,me.sprint&&(me.crouch=!1)});window.addEventListener("keydown",s=>{if(s.code==="Escape"){y.phase==="note"?Fc():y.phase==="inventory"?vo():y.phase==="playing"&&Th();return}if((s.code==="KeyI"||s.code==="Tab")&&!s.repeat){if(y.phase==="playing"){s.preventDefault(),Mf();return}if(y.phase==="inventory"){s.preventDefault(),vo();return}}if(je.add(s.code),y.phase==="note"&&s.code==="KeyE"&&!s.repeat){Fc();return}y.phase==="playing"&&(s.code==="KeyQ"&&!s.repeat&&wh(),s.code==="KeyF"&&!s.repeat&&(y.battery>.01?(y.flashlightOn=!y.flashlightOn,ve.playFlashlightClick(y.flashlightOn)):ve.playFlashlightClick(!1)),s.code==="KeyE"&&!s.repeat&&Eh())});window.addEventListener("keyup",s=>{je.delete(s.code)});window.addEventListener("resize",()=>{const s=ga();Jt.aspect=window.innerWidth/window.innerHeight,Jt.updateProjectionMatrix(),sn.setPixelRatio(s),sn.setSize(window.innerWidth,window.innerHeight),Nn&&(Nn.setPixelRatio(s),Nn.setSize(window.innerWidth,window.innerHeight)),Fi&&Fi.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),xh()});let na=performance.now();function G1(s,t=null,e=!1){for(const o of ot.lamps){const l=o.bulbMat.uniforms;if(l&&(l.uTime.value=s),e){o.isOn=!1,o.light.intensity=.02,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=0),o.haloMat&&(o.haloMat.opacity=0),o.coneMat&&(o.coneMat.opacity=0);continue}let c=1,h=!1;if(t){const g=Math.hypot(o.pos.x-t.x,o.pos.z-t.z);if(g<4.8)if(g<2.9)h=!0;else{const M=Math.sin(s*47+o.phase)*Math.sin(s*19.3+o.phase*1.7),p=(g-2.9)/1.9;h=M<.35*(1-p),c=.25+.75*p}}if(h){o.isOn=!1,o.light.intensity=.04,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=0),o.haloMat&&(o.haloMat.opacity=0),o.coneMat&&(o.coneMat.opacity=0);continue}if(!o.flicker){o.light.intensity=o.baseIntensity*c,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=c),o.haloMat&&(o.haloMat.opacity=.24*c),o.coneMat&&(o.coneMat.opacity=.09*c),o.isOn=!0;continue}const d=Math.sin(s*9.5+o.phase)*Math.sin(s*23.1+o.phase*.7)*Math.sin(s*3.2+o.phase*1.9)>-.32;o.isOn=d;const f=(.75+.25*Math.sin(s*40+o.phase))*c;o.light.intensity=d?o.baseIntensity*f:.05,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=d?f:0),o.haloMat&&(o.haloMat.opacity=d?.24*f:0),o.coneMat&&(o.coneMat.opacity=d?.09*f:0)}let n=0;kr.length=0;const i=Jt.position.x,a=Jt.position.z,r=(o,l,c,h)=>{if(n>=ju.length)return;const u=o.x-i,d=o.z-a,f=ju[n++];f.pos=o,f.color=l,f.intensity=c,f.distance=h,f.dSq=u*u+d*d,kr.push(f)};for(let o=0;o<ot.lamps.length;o++){const l=ot.lamps[o];l.light.intensity<=.03||r(l.pos,l.light.color,l.light.intensity,l.light.distance)}if(!e&&ot.panelTarget&&ot.panelTarget.panelLight){const o=ot.panelTarget.panelLight;r(o.pos,o.color,o.intensity,o.distance)}if(!e&&ot.valves)for(let o=0;o<ot.valves.length;o++){const l=ot.valves[o].light;r(l.pos,l.color,l.intensity,l.distance)}kr.sort((o,l)=>o.dSq-l.dSq);for(let o=0;o<Ju.length;o++){const l=Ju[o],c=kr[o];if(c&&c.dSq<256){const h=Math.sqrt(c.dSq),u=h>11?Math.max(0,1-(h-11)/5):1;l.position.copy(c.pos),l.color.copy(c.color),l.distance=c.distance,l.intensity=c.intensity*u}else l.intensity=0}}function sd(s,t){y.flashlightOn&&y.battery>0&&(y.battery=Math.max(0,y.battery-s*.0085),y.battery===0&&(y.flashlightOn=!1,ve.playFlashlightClick(!1)),pf());let e=y.flashlightOn?15.5:0;y.flashlightOn&&y.battery<.22&&(e=Math.sin(t*38)*Math.sin(t*13.7)>-.25?9.6*(.4+y.battery*2.5):.45);let n=0;if(y.flashlightOn&&mo<5.5){const a=Math.pow(1-mo/5.5,1.35);Math.sin(t*53)*Math.sin(t*17.9+.8)<-.55+a*.72?e*=.08:e*=1-a*.48*Math.abs(Math.sin(t*31)),n=a*.04}Ue.intensity=e,Ka.intensity=y.flashlightOn?Math.min(.95,e*.055+.16):.26,Jt.getWorldDirection(Rn);const i=1-Math.exp(-15*s);Ja.lerp(Rn,i).normalize(),Xn.crossVectors(Rn,df).normalize(),hs.copy(Jt.position).addScaledVector(Xn,.16),hs.y-=.12,n>0&&(hs.x+=Math.sin(t*61)*n,hs.y+=Math.cos(t*47)*n*.6),Ue.position.copy(hs),y.flashlightOn?Ka.position.copy(Jt.position).addScaledVector(Ja,.65):Ka.position.copy(Jt.position),Ll.copy(hs).addScaledVector(Ja,6),ys.position.copy(Ll),vs.visible=y.flashlightOn&&e>.3&&y.phase!=="jumpscare",vs.visible&&(vs.position.copy(hs),vs.lookAt(Ll),lf.uniforms.uOpacity.value=Math.min(.06,e/15.5*.052))}function wf(s){if(requestAnimationFrame(wf),!uf||Ut.fps60&&s-na<15.8)return;const t=Math.min(.05,(s-na)*.001);na=s;const e=s*.001;if(G1(e,y.phase==="playing"?He.pos:null,y.phase==="jumpscare"&&y.scareTimer>.18),y.phase==="menu"&&!y.hasStarted){y.menuOrbit+=t*.12;const n=ot.spawnPlayer;Jt.position.set(n.x+Math.sin(y.menuOrbit)*.16,1.66+Math.sin(y.menuOrbit*1.9)*.025,n.z+.15+Math.cos(y.menuOrbit*.8)*.14),Jt.rotation.set(-.02+Math.sin(y.menuOrbit*1.1)*.025,n.yaw+.18+Math.sin(y.menuOrbit*.55)*.16,0),Ui.style.opacity="0.50",Uc="0.50",sd(t,e),Ut.dust&&Qi.update(t,e,Jt,Jt.position,y.flashlightOn,Ue.intensity,Ue.position,Ja,ot.lamps),xs();return}if(y.phase==="transition"){y.transitionTimer+=t,y.transitionTimer>=3.4&&(yh(y.nextStage,!0),_s("autosave",!0),Na=0,ar.classList.add("hidden"),y.phase="playing",$n.classList.remove("hidden"),xa());return}if(y.phase==="jumpscare"){y.scareTimer+=t;const n=1.65,i=y.scareTimer,a=Math.min(1,i/n);let r=y.scareBasePos.y,o=0,l=0,c=0,h=0;if(i<.24){const p=i/.24;l=p*.26,r=y.scareBasePos.y-p*.2,o=p*.38,c=Math.sin(e*52)*.12*(1-p*.4)+p*.35,h=p*.28,Jt.fov=72-p*8}else if(i<.85){const p=Math.min(1,(i-.24)/.38),m=Math.pow(p,2.2),v=i>.62?Math.sin((i-.62)*20)*Math.exp(-(i-.62)*8)*.075:0;l=.26+m*.46,r=y.scareBasePos.y-.2-m*(y.scareBasePos.y-.26)+v,o=.38+m*.96,c=.35-m*.12,h=.28-m*.4,Jt.fov=64+m*16}else{const p=(i-.85)/(n-.85);l=.72+p*.04,r=.26,o=1.34+Math.sin(e*2.5)*.025,c=.23,h=-.12,Jt.fov=80+p*6}Xn.crossVectors(y.scareFwd,df).normalize(),Jt.position.set(y.scareBasePos.x-y.scareFwd.x*l,r,y.scareBasePos.z-y.scareFwd.z*l);const u=y.scareBasePos.x+y.scareFwd.x*2.2+Xn.x*Math.sin(c)*1.1,d=y.scareBasePos.z+y.scareFwd.z*2.2+Xn.z*Math.sin(c)*1.1;Jt.lookAt(u,Math.max(.28,r+h),d),Jt.rotation.z+=o,Jt.updateProjectionMatrix(),vs.visible=!1;const f=a<.42?1:Math.max(0,1-(a-.42)/.42),g=Math.sin(e*48)*Math.sin(e*19)>-.15?1:.06;Ue.position.set(Jt.position.x+Xn.x*.42,.14,Jt.position.z+Xn.z*.42),ys.position.set(u,.25,d),Ue.intensity=3.8*f*g,Ka.intensity=.16*f;const M=i>.78?Math.min(1,(i-.78)/.8):0;Ui.style.background=`radial-gradient(circle at center, rgba(0, 0, 0, ${(M*.99).toFixed(2)}) ${Math.max(0,28-M*28)}%, rgba(28, 3, 3, 0.97) ${Math.max(12,78-M*66)}%)`,Ui.style.opacity="1",i>=n&&(Jt.fov=72,Jt.updateProjectionMatrix(),yf("caught")),xs();return}if(y.phase==="playing"){y.elapsed+=t,Na+=t,Na>=25&&(Na=0,_s("autosave",!0));const n=1-Math.exp(-19*t);y.yaw+=(y.targetYaw-y.yaw)*n,y.pitch+=(y.targetPitch-y.pitch)*n;const i=(je.has("KeyW")||je.has("ArrowUp")?1:0)-(je.has("KeyS")||je.has("ArrowDown")?1:0),a=(je.has("KeyD")||je.has("ArrowRight")?1:0)-(je.has("KeyA")||je.has("ArrowLeft")?1:0),r=Math.max(-1,Math.min(1,i-me.joyY)),o=Math.max(-1,Math.min(1,a+me.joyX)),l=Math.min(1,Math.hypot(r,o)),c=l>.04;y.crouching=je.has("KeyC")||je.has("ControlLeft")||je.has("ControlRight")||me.crouch,y.crouching!==y.wasCrouching&&(y.wasCrouching=y.crouching,e-y.lastCrouchSound>.28&&(y.lastCrouchSound=e,ve.playCrouch(y.crouching)));const h=y.crouching?-.018:0;y.crouchDipPitch+=(h-y.crouchDipPitch)*(1-Math.exp(-8*t));const u=(je.has("ShiftLeft")||je.has("ShiftRight")||me.sprint)&&!y.crouching&&c;y.sprinting=u&&y.stamina>.05,y.sprinting?y.stamina=Math.max(0,y.stamina-t*.3):y.stamina=Math.min(1,y.stamina+t*(c?.11:.24));const d=(y.crouching?1.8:y.sprinting?4.55:2.98)*l;if(Rn.set(-Math.sin(y.yaw),0,-Math.cos(y.yaw)),Xn.set(Math.cos(y.yaw),0,-Math.sin(y.yaw)),c){const jt=Math.hypot(r,o),ae=(Rn.x*r+Xn.x*o)/jt,Fe=(Rn.z*r+Xn.z*o)/jt;y.pos.x+=ae*d*t,y.pos.z+=Fe*d*t,nd(y.pos,.26)}const p=((y.crouching?1.04:1.66)-y.eyeHeight)*49-y.crouchVel*14;y.crouchVel+=p*t,y.eyeHeight+=y.crouchVel*t,Ji.updatePlayer(y.pos,y.crouching),Ji.step(t),Ji.resolvePlayerAgainstBodies(y.pos,.26),nd(y.pos,.26);const m=c?l:0;if(y.bobBlend+=(m-y.bobBlend)*Math.min(1,t*7),c){const jt=(y.crouching?4.4:y.sprinting?8.6:6.1)*(.62+.38*l);y.bobTime+=t*jt;const ae=Math.sin(y.bobTime)>=0?1:-1;if(ae!==y.lastBobSign){y.lastBobSign=ae,y.stepSide*=-1;const Fe=I1(y.pos.x,y.pos.z);ve.playFootstep(Fe,y.sprinting,y.crouching),(y.sprinting||Fe)&&(He.hearNoise(y.pos,y.sprinting?1.25:.68),go(y.pos,y.sprinting?6.5:4.6,y.sprinting?1.95:1.45));const Ne=.86+Math.random()*.28,De=(y.crouching?.42:y.sprinting?1.48:.92)*l*Ne;y.stepDipVel-=.48*De,y.stepPitchVel-=.16*De,y.stepRollVel+=y.stepSide*.145*De,y.stepLatVel+=y.stepSide*.19*De}}y.stepDipVel+=(-y.stepDip*92-y.stepDipVel*13.5)*t,y.stepDip+=y.stepDipVel*t,y.stepPitchVel+=(-y.stepPitch*78-y.stepPitchVel*12)*t,y.stepPitch+=y.stepPitchVel*t,y.stepRollVel+=(-y.stepRoll*64-y.stepRollVel*10.5)*t,y.stepRoll+=y.stepRollVel*t,y.stepLatVel+=(-y.stepLat*58-y.stepLatVel*10)*t,y.stepLat+=y.stepLatVel*t;const v=-o*(y.sprinting?.036:.024);y.strafeRoll+=(v-y.strafeRoll)*Math.min(1,t*7.5);const b=-r*(y.sprinting?.022:.01);y.movePitch+=(b-y.movePitch)*Math.min(1,t*6.5);const _=(y.crouching?.008:y.sprinting?.018:.012)*y.bobBlend,C=(Math.sin(y.bobTime*2)*.72+Math.sin(y.bobTime*4)*.18)*_+y.stepDip,S=Math.cos(y.bobTime)*.85*_*.9+y.stepLat;if(ot.elevatorTarget.open&&ot.elevatorTarget.openProgress<1&&(ot.elevatorTarget.openProgress=Math.min(1,ot.elevatorTarget.openProgress+t*.48),ot.elevatorTarget.mesh.position.y=ot.elevatorTarget.baseY+ot.elevatorTarget.openProgress*2.55),ot.valves)for(const jt of ot.valves)jt.turned&&jt.turnProgress<1&&(jt.turnProgress=Math.min(1,jt.turnProgress+t*.72),jt.wheel.rotation.z=jt.turnProgress*Math.PI*2.5);if(ot.sensors)for(const jt of ot.sensors)jt.cooldown>0&&(jt.cooldown=Math.max(0,jt.cooldown-t)),jt.alertTimer>0&&(jt.alertTimer=Math.max(0,jt.alertTimer-t),jt.alertTimer===0&&jt.ledMat.color.setHex(5208136));const w=He.update(t,y.pos,{flashlightOn:y.flashlightOn,crouching:y.crouching,fusesInstalled:y.stage===1?y.fusesInstalled:ot.valves.filter(jt=>jt.turned).length+1},ve);if(mo=w.dist,Ji.applyAnomalyPush(He.pos,w.mode==="chase"?1.4:.75),y.spawnGrace>0&&(y.spawnGrace=Math.max(0,y.spawnGrace-t)),y.spawnGrace<=0&&w.dist<2.2){if(y.threatCharge=Math.min(1,y.threatCharge+t*(w.dist<1.15?1.85:.95)),y.threatCharge>=1){z1(),xs();return}}else y.threatCharge>0&&(y.threatCharge=Math.max(0,y.threatCharge-t*.75));const x=Math.max(0,Math.min(1,1-(w.dist-1.8)/11)),E=Math.max(0,Math.min(1,1-(w.dist-1.5)/7.5));if(w.stepped&&w.dist<8.5){const jt=Math.pow(1-w.dist/8.5,1.9);y.stompShake=Math.min(.7,y.stompShake+jt*(w.lunging?.62:.36)),y.stompSign*=-1}y.stompShake*=Math.exp(-6.5*t),w.mode==="chase"&&y.prevEntityMode!=="chase"&&w.dist<10&&(y.stompShake=Math.min(.65,y.stompShake+.45),y.heartPulse=.85),y.prevEntityMode=w.mode;const R=E>0?Math.pow(E,1.5)*(w.lunging?1.45:1):0,I=R*(Math.sin(e*3.8)*.014+Math.sin(e*9.3)*.005),L=R*(Math.sin(e*5.9+1.1)*.011+Math.cos(e*10.7)*.004),N=R*Math.sin(e*2.6)*.028,k=-y.stompShake*.042,F=y.stompShake*y.stompSign*.022,U=-y.stompShake*.016;y.heartPulse*=Math.exp(-5.5*t);const z=w.mode==="chase"?-3*E:0,Y=y.heartPulse*1.4*E,Q=(y.sprinting?76:y.crouching?70:72)+z+Y;Math.abs(Jt.fov-Q)>.04&&(Jt.fov+=(Q-Jt.fov)*Math.min(1,t*6.5),Jt.updateProjectionMatrix());const tt=y.targetYaw-y.yaw,nt=y.targetPitch-y.pitch,Mt=Math.max(-3,Math.min(3,tt/Math.max(t,.016)*.16)),Lt=(-Math.max(-.082,Math.min(.082,Mt*.032))-y.camRollSway)*48-y.camRollVel*10.5;y.camRollVel+=Lt*t,y.camRollSway+=y.camRollVel*t;const zt=Math.max(-.028,Math.min(.028,nt*.25));y.camPitchLag+=(zt-y.camPitchLag)*Math.min(1,t*9.5);const K=y.sprinting?1.55:1+(1-y.stamina)*.9,dt=Math.min(1,(Math.abs(tt)+Math.abs(nt))*2.4),ct=(Math.sin(e*.87)*.006+Math.sin(e*1.93)*.0028)*K,kt=(Math.sin(e*1.31+.7)*.007+Math.sin(e*2.47)*.0022)*K-dt*.014,Ot=(Math.sin(e*.69)*.0045+Math.sin(e*1.73+1.2)*.0025)*K+y.camRollSway,Wt=y.stepRoll*.34;Jt.position.set(y.pos.x+Xn.x*(S+I+ct),y.eyeHeight+C+L+k+kt,y.pos.z+Xn.z*(S+I+ct)),Jt.rotation.set(y.pitch+y.crouchDipPitch+y.movePitch+y.stepPitch+y.camPitchLag+L*1.2+U,y.yaw+Wt+I*.9,y.stepRoll+y.strafeRoll+Ot+N+F);const ye=.54+x*.36+(1-y.stamina)*.12+y.heartPulse*.12+y.threatCharge*.25;if(y.threatCharge>.02||x>.45){const jt=Math.min(.88,y.threatCharge*.78+Math.max(0,x-.45)*.35);ed(`radial-gradient(circle at center, transparent 36%, rgba(110, 18, 16, ${jt.toFixed(2)}) 100%)`)}else ed("");P1(Math.min(.96,ye));const te=O1();y.activeTarget=te,te?(ku.classList.add("active"),wl.textContent=V1(te),wl.classList.remove("hidden")):(ku.classList.remove("active"),wl.classList.add("hidden")),qe&&rr(),sd(t,e),R1(t),Ut.dust&&Qi.update(t,e,Jt,y.pos,y.flashlightOn,Ue.intensity,Ue.position,Ja,ot.lamps),ve.updateListener(Jt);const _e=ve.update(t,{paused:!1,ended:!1,playerPos:y.pos,entityPos:He.pos,entityDist:w.dist,entityMode:w.mode,entityMoving:He.moving,entityStepped:w.stepped,stamina:y.stamina});_e>0&&(y.heartPulse=Math.max(y.heartPulse,_e*.85))}xs()}const us=()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,0))),Ei=(s,t)=>{Vu&&(Vu.style.width=`${s}%`),Gu&&(Gu.textContent=t)};async function k1(){Ei(6,"Звуковые буферы");const s=ve.prewarm();Ei(12,"Освещение и среда"),await us();const t=new Sc(sn);ze.environment=t.fromScene(new x_,.06).texture,ze.environmentIntensity=.06,t.dispose(),Ue.map=N_(),Ei(28,"Текстуры стен"),await us(),dh(),Ei(48,"Текстуры пола и потолка"),await us(),Vd(),Gd(),Ei(66,"Текстуры материалов"),await us(),jr([70,68,63]),Qs(0),Qs(1),Qs(2),Hd(),lo("olive"),lo("red"),kd(),Wd(),Xd(),Yd(),$d(),Ei(80,"Геометрия уровня"),await us(),ot=Zd(ze,1),Ei(90,"Физика и частицы"),await us(),He=new J_(ze,ot.spawnEntity,ot.patrolTiles),Qi=new j_(ze,qe?90:220),Qi.points&&(Qi.points.visible=Ut.dust),Ji.loadLevelPhysics(ot.wallBoxes,ot.physicsSpecs),y.pos.set(ot.spawnPlayer.x,1.66,ot.spawnPlayer.z),y.yaw=ot.spawnPlayer.yaw,y.targetYaw=ot.spawnPlayer.yaw,Ei(96,"Компиляция шейдеров"),await us(),sn.compile(ze,Jt),await s,na=performance.now(),Ei(100,"Готово"),uf=!0,Tl&&(Tl.classList.add("is-fading-out"),setTimeout(()=>Tl.classList.add("hidden"),280));const e=new URLSearchParams(window.location.search).get("shot");e?(Ts.classList.add("hidden"),Ua&&Ua.classList.add("hidden"),$n.classList.toggle("hidden",e==="scare"),Ui.style.opacity=e==="scare"?"0.52":"0.14",of.intensity=1.4,ze.environmentIntensity=.8,sn.toneMappingExposure=1.45,ze.fog.density=.055,y.hasStarted=!0,y.phase="paused",window.__block4Playing=!1,e==="corridor"?(Jt.position.set(1.2*3.6,1.62,1*3.6),Jt.lookAt(3.6*3.6,1.4,1*3.6),Ue.position.copy(Jt.position),ys.position.set(3.6*3.6,1.3,1*3.6),Ue.intensity=18,xs()):e==="props"?(Jt.position.set(1*3.6+.9,1.48,2*3.6-.5),Jt.lookAt(1*3.6-.9,.58,2*3.6+1),Ue.position.copy(Jt.position),ys.position.set(1*3.6-.9,.58,2*3.6+1),Ue.intensity=18,xs()):e==="scare"&&(Jt.position.set(6*3.6,.28,5*3.6+2.1),Jt.lookAt(6*3.6+.6,.4,5*3.6),Jt.rotation.z+=1.28,Ue.position.set(Jt.position.x+.45,.14,Jt.position.z),ys.position.set(6*3.6+.6,.35,5*3.6),Ue.intensity=5.5,Ui.style.background="radial-gradient(circle at center, rgba(0,0,0,0.35) 18%, rgba(28,3,3,0.92) 85%)",Ui.style.opacity="0.9",xs())):!Ut.calibrated&&Ua?Ua.classList.remove("hidden"):Ts.classList.remove("hidden"),requestAnimationFrame(wf)}k1();
