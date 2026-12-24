(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rc="184",Xd=0,Qc=1,qd=2,fa=1,Yd=2,ca=3,Mi=0,dn=1,Jn=2,ti=0,es=1,mi=2,th=3,eh=4,$d=5,Zi=100,Zd=101,Kd=102,Jd=103,jd=104,Qd=200,tf=201,ef=202,nf=203,il=204,sl=205,sf=206,af=207,rf=208,of=209,lf=210,cf=211,hf=212,uf=213,df=214,al=0,rl=1,ol=2,Ds=3,ll=4,cl=5,hl=6,ul=7,oc=0,ff=1,pf=2,ei=0,lc=1,cc=2,hc=3,jr=4,uc=5,dc=6,fc=7,Tu=300,is=301,Us=302,oo=303,lo=304,Qr=306,Ra=1e3,On=1001,dl=1002,en=1003,mf=1004,qa=1005,on=1006,co=1007,Ji=1008,En=1009,wu=1010,Eu=1011,Pa=1012,pc=1013,ni=1014,zn=1015,An=1016,mc=1017,gc=1018,La=1020,Au=35902,Cu=35899,Ru=1021,Pu=1022,Vn=1023,yi=1026,ji=1027,xc=1028,vc=1029,ss=1030,_c=1031,Mc=1033,Tr=33776,wr=33777,Er=33778,Ar=33779,fl=35840,pl=35841,ml=35842,gl=35843,xl=36196,vl=37492,_l=37496,Ml=37488,yl=37489,Ir=37490,Sl=37491,bl=37808,Tl=37809,wl=37810,El=37811,Al=37812,Cl=37813,Rl=37814,Pl=37815,Ll=37816,Il=37817,Dl=37818,Ul=37819,Fl=37820,Nl=37821,Bl=36492,Ol=36494,zl=36495,Vl=36283,Gl=36284,Dr=36285,kl=36286,gf=3200,Ur=0,xf=1,pi="",Ye="srgb",Fr="srgb-linear",Nr="linear",Te="srgb",cs=7680,nh=519,vf=512,_f=513,Mf=514,yc=515,yf=516,Sf=517,Sc=518,bf=519,Hl=35044,ih="300 es",Qn=2e3,Ia=2001;function Tf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wf(){const s=Br("canvas");return s.style.display="block",s}const sh={};function Or(...s){const t="THREE."+s.shift();console.log(t,...s)}function Lu(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Kt(...s){s=Lu(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function me(...s){s=Lu(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Wl(...s){const t=s.join(" ");t in sh||(sh[t]=!0,Kt(...s))}function Ef(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const Af={[al]:rl,[ol]:hl,[ll]:ul,[Ds]:cl,[rl]:al,[hl]:ol,[ul]:ll,[cl]:Ds};class as{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ho=Math.PI/180,zr=180/Math.PI;function Ni(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ce(s,t,e){return Math.max(t,Math.min(e,s))}function Cf(s,t){return(s%t+t)%t}function uo(s,t,e){return(1-e)*s+e*t}function jn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ae(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const $c=class $c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$c.prototype.isVector2=!0;let Et=$c;class gi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=a[r+0],f=a[r+1],g=a[r+2],M=a[r+3];if(u!==M||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*M;p<0&&(d=-d,f=-f,g=-g,M=-M,p=-p);let m=1-o;if(p<.9995){const v=Math.acos(p),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+M*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+M*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[r],d=a[r+1],f=a[r+2],g=a[r+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(a/2),d=l(n/2),f=l(i/2),g=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(a+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(a-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-i)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Zc=class Zc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ah.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-a*i),u=2*(a*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=i+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fo.copy(this).projectOnVector(t),this.sub(fo)}reflect(t){return this.sub(fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zc.prototype.isVector3=!0;let N=Zc;const fo=new N,ah=new gi,Kc=class Kc{constructor(t,e,n,i,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],M=i[0],p=i[3],m=i[6],v=i[1],b=i[4],_=i[7],C=i[2],y=i[5],w=i[8];return a[0]=r*M+o*v+l*C,a[3]=r*p+o*b+l*y,a[6]=r*m+o*_+l*w,a[1]=c*M+h*v+u*C,a[4]=c*p+h*b+u*y,a[7]=c*m+h*_+u*w,a[2]=d*M+f*v+g*C,a[5]=d*p+f*b+g*y,a[8]=d*m+f*_+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return t[0]=u*M,t[1]=(i*c-h*n)*M,t[2]=(o*n-i*r)*M,t[3]=d*M,t[4]=(h*e-i*l)*M,t[5]=(i*a-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(r*e-n*a)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(po.makeScale(t,e)),this}rotate(t){return this.premultiply(po.makeRotation(-t)),this}translate(t,e){return this.premultiply(po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Kc.prototype.isMatrix3=!0;let ie=Kc;const po=new ie,rh=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){const s={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Te&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Te&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?Nr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return Wl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return Wl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Fr]:{primaries:t,whitePoint:n,transfer:Nr,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),s}const ue=Rf();function xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ps(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let hs;class Pf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=Br("canvas")),hs.width=t.width,hs.height=t.height;const i=hs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Br("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=xi(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lf=0;class bc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(mo(i[r].image)):a.push(mo(i[r]))}else a=mo(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function mo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}let If=0;const go=new N;class ln extends as{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,n=On,i=On,a=on,r=Ji,o=Vn,l=En,c=ln.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Ni(),this.name="",this.source=new bc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(go).x}get height(){return this.source.getSize(go).y}get depth(){return this.source.getSize(go).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ra:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ra:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Tu;ln.DEFAULT_ANISOTROPY=1;const Jc=class Jc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,_=(f+1)/2,C=(m+1)/2,y=(h+d)/4,w=(u+M)/4,x=(g+p)/4;return b>_&&b>C?b<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(b),i=y/n,a=w/n):_>C?_<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(_),n=y/i,a=x/i):C<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(C),n=w/a,i=x/a),this.set(n,i,a,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-M)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jc.prototype.isVector4=!0;let ze=Jc;class Df extends as{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];const i={width:t,height:e,depth:n.depth},a=new ln(i),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new bc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mn extends Df{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Iu extends ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uf extends ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jr=class Jr{constructor(t,e,n,i,a,r,o,l,c,h,u,d,f,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,h,u,d,f,g,M,p)}set(t,e,n,i,a,r,o,l,c,h,u,d,f,g,M,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,i=1/us.setFromMatrixColumn(t,0).length(),a=1/us.setFromMatrixColumn(t,1).length(),r=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=r*h,f=r*u,g=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,M=c*u;e[0]=d+M*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=f*o-g,e[6]=M+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,M=c*u;e[0]=d-M*o,e[4]=-r*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*h,e[9]=M-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=o*h,M=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+M,e[1]=l*u,e[5]=M*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=o*l,M=o*c;e[0]=l*h,e[4]=M-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-M*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+M,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ff,t,Nf)}lookAt(t,e,n){const i=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ei.crossVectors(n,Tn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ei.crossVectors(n,Tn)),Ei.normalize(),Ya.crossVectors(Tn,Ei),i[0]=Ei.x,i[4]=Ya.x,i[8]=Tn.x,i[1]=Ei.y,i[5]=Ya.y,i[9]=Tn.y,i[2]=Ei.z,i[6]=Ya.z,i[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],M=n[6],p=n[10],m=n[14],v=n[3],b=n[7],_=n[11],C=n[15],y=i[0],w=i[4],x=i[8],E=i[12],P=i[1],L=i[5],F=i[9],G=i[13],X=i[2],O=i[6],z=i[10],k=i[14],Y=i[3],j=i[7],Q=i[11],et=i[15];return a[0]=r*y+o*P+l*X+c*Y,a[4]=r*w+o*L+l*O+c*j,a[8]=r*x+o*F+l*z+c*Q,a[12]=r*E+o*G+l*k+c*et,a[1]=h*y+u*P+d*X+f*Y,a[5]=h*w+u*L+d*O+f*j,a[9]=h*x+u*F+d*z+f*Q,a[13]=h*E+u*G+d*k+f*et,a[2]=g*y+M*P+p*X+m*Y,a[6]=g*w+M*L+p*O+m*j,a[10]=g*x+M*F+p*z+m*Q,a[14]=g*E+M*G+p*k+m*et,a[3]=v*y+b*P+_*X+C*Y,a[7]=v*w+b*L+_*O+C*j,a[11]=v*x+b*F+_*z+C*Q,a[15]=v*E+b*G+_*k+C*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],M=t[7],p=t[11],m=t[15],v=l*f-c*d,b=o*f-c*u,_=o*d-l*u,C=r*f-c*h,y=r*d-l*h,w=r*u-o*h;return e*(M*v-p*b+m*_)-n*(g*v-p*C+m*y)+i*(g*b-M*C+m*w)-a*(g*_-M*y+p*w)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],M=t[13],p=t[14],m=t[15],v=e*o-n*r,b=e*l-i*r,_=e*c-a*r,C=n*l-i*o,y=n*c-a*o,w=i*c-a*l,x=h*M-u*g,E=h*p-d*g,P=h*m-f*g,L=u*p-d*M,F=u*m-f*M,G=d*m-f*p,X=v*G-b*F+_*L+C*P-y*E+w*x;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/X;return t[0]=(o*G-l*F+c*L)*O,t[1]=(i*F-n*G-a*L)*O,t[2]=(M*w-p*y+m*C)*O,t[3]=(d*y-u*w-f*C)*O,t[4]=(l*P-r*G-c*E)*O,t[5]=(e*G-i*P+a*E)*O,t[6]=(p*_-g*w-m*b)*O,t[7]=(h*w-d*_+f*b)*O,t[8]=(r*F-o*P+c*x)*O,t[9]=(n*P-e*F-a*x)*O,t[10]=(g*y-M*_+m*v)*O,t[11]=(u*_-h*y-f*v)*O,t[12]=(o*E-r*L-l*x)*O,t[13]=(e*L-n*E+i*x)*O,t[14]=(M*b-g*C-p*v)*O,t[15]=(h*C-u*b+d*v)*O,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,g=a*u,M=r*h,p=r*u,m=o*u,v=l*c,b=l*h,_=l*u,C=n.x,y=n.y,w=n.z;return i[0]=(1-(M+m))*C,i[1]=(f+_)*C,i[2]=(g-b)*C,i[3]=0,i[4]=(f-_)*y,i[5]=(1-(d+m))*y,i[6]=(p+v)*y,i[7]=0,i[8]=(g+b)*w,i[9]=(p-v)*w,i[10]=(1-(d+M))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const a=this.determinant();if(a===0)return n.set(1,1,1),e.identity(),this;let r=us.set(i[0],i[1],i[2]).length();const o=us.set(i[4],i[5],i[6]).length(),l=us.set(i[8],i[9],i[10]).length();a<0&&(r=-r),Un.copy(this);const c=1/r,h=1/o,u=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,i,a,r,o=Qn,l=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,M;if(l)g=a/(r-a),M=r*a/(r-a);else if(o===Qn)g=-(r+a)/(r-a),M=-2*r*a/(r-a);else if(o===Ia)g=-r/(r-a),M=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=Qn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,M;if(l)g=1/(r-a),M=r/(r-a);else if(o===Qn)g=-2/(r-a),M=-(r+a)/(r-a);else if(o===Ia)g=-1/(r-a),M=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Jr.prototype.isMatrix4=!0;let ge=Jr;const us=new N,Un=new ge,Ff=new N(0,0,0),Nf=new N(1,1,1),Ei=new N,Ya=new N,Tn=new N,lh=new ge,ch=new gi;class _n{constructor(t=0,e=0,n=0,i=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class Du{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bf=0;const hh=new N,ds=new gi,ri=new ge,$a=new N,Ks=new N,Of=new N,zf=new gi,uh=new N(1,0,0),dh=new N(0,1,0),fh=new N(0,0,1),ph={type:"added"},Vf={type:"removed"},fs={type:"childadded",child:null},xo={type:"childremoved",child:null};class Ge extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new N,e=new _n,n=new gi,i=new N(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new ie}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Du,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$a.copy(t):$a.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Ks,$a,this.up):ri.lookAt($a,Ks,this.up),this.quaternion.setFromRotationMatrix(ri),i&&(ri.extractRotation(i.matrixWorld),ds.setFromRotationMatrix(ri),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),fs.child=t,this.dispatchEvent(fs),fs.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vf),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,Of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*i,a[13]+=n-a[1]*e-a[5]*n-a[9]*i,a[14]+=i-a[2]*e-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ge.DEFAULT_UP=new N(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class tn extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gf={type:"move"};class vo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const M of t.hand.values()){const p=e.getJointPose(M,n),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Za={h:0,s:0,l:0};function _o(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=Cf(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=_o(r,a,t+1/3),this.g=_o(r,a,t),this.b=_o(r,a,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=Ye){function n(a){a!==void 0&&parseFloat(a)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){const n=Uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ue.workingToColorSpace(rn.copy(this),t),Math.round(ce(rn.r*255,0,255))*65536+Math.round(ce(rn.g*255,0,255))*256+Math.round(ce(rn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(rn.copy(this),e);const n=rn.r,i=rn.g,a=rn.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Ye){ue.workingToColorSpace(rn.copy(this),t);const e=rn.r,n=rn.g,i=rn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Za);const n=uo(Ai.h,Za.h,e),i=uo(Ai.s,Za.s,e),a=uo(Ai.l,Za.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new qt;qt.NAMES=Uu;class Tc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new Tc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fu extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Fn=new N,oi=new N,Mo=new N,li=new N,ps=new N,ms=new N,mh=new N,yo=new N,So=new N,bo=new N,To=new ze,wo=new ze,Eo=new ze;class Ln{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Fn.subVectors(t,e),i.cross(Fn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){Fn.subVectors(i,e),oi.subVectors(n,e),Mo.subVectors(t,e);const r=Fn.dot(Fn),o=Fn.dot(oi),l=Fn.dot(Mo),c=oi.dot(oi),h=oi.dot(Mo),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(r*h-o*l)*d;return a.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,li.x),l.addScaledVector(r,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return To.setScalar(0),wo.setScalar(0),Eo.setScalar(0),To.fromBufferAttribute(t,e),wo.fromBufferAttribute(t,n),Eo.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(To,a.x),r.addScaledVector(wo,a.y),r.addScaledVector(Eo,a.z),r}static isFrontFacing(t,e,n,i){return Fn.subVectors(n,e),oi.subVectors(t,e),Fn.cross(oi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Fn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return Ln.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;ps.subVectors(i,n),ms.subVectors(a,n),yo.subVectors(t,n);const l=ps.dot(yo),c=ms.dot(yo);if(l<=0&&c<=0)return e.copy(n);So.subVectors(t,i);const h=ps.dot(So),u=ms.dot(So);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(ps,r);bo.subVectors(t,a);const f=ps.dot(bo),g=ms.dot(bo);if(g>=0&&f<=g)return e.copy(a);const M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ms,o);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return mh.subVectors(a,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(mh,o);const m=1/(p+M+d);return r=M*m,o=d*m,e.copy(n).addScaledVector(ps,r).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class rs{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Nn):Nn.fromBufferAttribute(a,r),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),Ja.subVectors(this.max,Js),gs.subVectors(t.a,Js),xs.subVectors(t.b,Js),vs.subVectors(t.c,Js),Ci.subVectors(xs,gs),Ri.subVectors(vs,xs),Gi.subVectors(gs,vs);let e=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Gi.z,Gi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Gi.z,0,-Gi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Gi.y,Gi.x,0];return!Ao(e,gs,xs,vs,Ja)||(e=[1,0,0,0,1,0,0,0,1],!Ao(e,gs,xs,vs,Ja))?!1:(ja.crossVectors(Ci,Ri),e=[ja.x,ja.y,ja.z],Ao(e,gs,xs,vs,Ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ci=[new N,new N,new N,new N,new N,new N,new N,new N],Nn=new N,Ka=new rs,gs=new N,xs=new N,vs=new N,Ci=new N,Ri=new N,Gi=new N,Js=new N,Ja=new N,ja=new N,ki=new N;function Ao(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){ki.fromArray(s,a);const o=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=t.dot(ki),c=e.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ke=new N,Qa=new Et;let kf=0;class nn extends as{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array),a=Ae(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hl&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class Nu extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bu extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Re extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Hf=new rs,js=new N,Co=new N;class Gs{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hf.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);const e=js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(js,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Co)),this.expandByPoint(js.copy(t.center).sub(Co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Wf=0;const Rn=new ge,Ro=new Ge,_s=new N,wn=new rs,Qs=new rs,Je=new N;class qe extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tf(t)?Bu:Nu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new ie().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return Ro.lookAt(t),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Re(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];wn.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(wn.min,Qs.min),wn.expandByPoint(Je),Je.addVectors(wn.max,Qs.max),wn.expandByPoint(Je)):(wn.expandByPoint(Qs.min),wn.expandByPoint(Qs.max))}wn.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)Je.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(Je));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Je.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(t,c),Je.add(_s)),i=Math.max(i,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new N,l[x]=new N;const c=new N,h=new N,u=new N,d=new Et,f=new Et,g=new Et,M=new N,p=new N;function m(x,E,P){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,P),d.fromBufferAttribute(a,x),f.fromBufferAttribute(a,E),g.fromBufferAttribute(a,P),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[x].add(M),o[E].add(M),o[P].add(M),l[x].add(p),l[E].add(p),l[P].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let x=0,E=v.length;x<E;++x){const P=v[x],L=P.start,F=P.count;for(let G=L,X=L+F;G<X;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const b=new N,_=new N,C=new N,y=new N;function w(x){C.fromBufferAttribute(i,x),y.copy(C);const E=o[x];b.copy(E),b.sub(C.multiplyScalar(C.dot(E))).normalize(),_.crossVectors(y,E);const L=_.dot(l[x])<0?-1:1;r.setXYZW(x,b.x,b.y,b.z,L)}for(let x=0,E=v.length;x<E;++x){const P=v[x],L=P.start,F=P.count;for(let G=L,X=L+F;G<X;G+=3)w(t.getX(G+0)),w(t.getX(G+1)),w(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new N,a=new N,r=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),M=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,M),r.fromBufferAttribute(e,p),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new nn(d,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new qe,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hl,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const cn=new N;class Vr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array),a=Ae(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){Or("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Vr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Or("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let qf=0;class Oi extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=es,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=sl,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==il&&(n.blendSrc=this.blendSrc),this.blendDst!==sl&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class pa extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ms;const ta=new N,ys=new N,Ss=new N,bs=new Et,ea=new Et,Ou=new ge,tr=new N,na=new N,er=new N,gh=new Et,Po=new Et,xh=new Et;class Cr extends Ge{constructor(t=new pa){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new qe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xf(e,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new Vr(n,3,0,!1)),Ms.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=Ms,this.material=t,this.center=new Et(.5,.5),this.count=1}raycast(t,e){t.camera===null&&me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),Ou.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-Ss.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const r=this.center;nr(tr.set(-.5,-.5,0),Ss,r,ys,i,a),nr(na.set(.5,-.5,0),Ss,r,ys,i,a),nr(er.set(.5,.5,0),Ss,r,ys,i,a),gh.set(0,0),Po.set(1,0),xh.set(1,1);let o=t.ray.intersectTriangle(tr,na,er,!1,ta);if(o===null&&(nr(na.set(-.5,.5,0),Ss,r,ys,i,a),Po.set(0,1),o=t.ray.intersectTriangle(tr,er,na,!1,ta),o===null))return;const l=t.ray.origin.distanceTo(ta);l<t.near||l>t.far||e.push({distance:l,point:ta.clone(),uv:Ln.getInterpolation(ta,tr,na,er,gh,Po,xh,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function nr(s,t,e,n,i,a){bs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ea.x=a*bs.x-i*bs.y,ea.y=i*bs.x+a*bs.y):ea.copy(bs),s.copy(t),s.x+=ea.x,s.y+=ea.y,s.applyMatrix4(Ou)}const hi=new N,Lo=new N,ir=new N,Pi=new N,Io=new N,sr=new N,Do=new N;class zu{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Lo.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(Lo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(ir),o=Pi.dot(this.direction),l=-Pi.dot(ir),c=Pi.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-o,d=r*o-l,g=a*h,u>=0)if(d>=-g)if(d<=g){const M=1/h;u*=M,d*=M,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Lo).addScaledVector(ir,d),f}intersectSphere(t,e){hi.subVectors(t.center,this.origin);const n=hi.dot(this.direction),i=hi.dot(hi)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,i,a){Io.subVectors(e,t),sr.subVectors(n,t),Do.crossVectors(Io,sr);let r=this.direction.dot(Do),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Pi.subVectors(this.origin,t);const l=o*this.direction.dot(sr.crossVectors(Pi,sr));if(l<0)return null;const c=o*this.direction.dot(Io.cross(Pi));if(c<0||l+c>r)return null;const h=-o*Pi.dot(Do);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bn extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const vh=new ge,Hi=new zu,ar=new Gs,_h=new N,rr=new N,or=new N,lr=new N,Uo=new N,cr=new N,Mh=new N,hr=new N;class st extends Ge{constructor(t=new qe,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){cr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(Uo.fromBufferAttribute(u,t),r?cr.addScaledVector(Uo,h):cr.addScaledVector(Uo.sub(e),h))}e.add(cr)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(a),Hi.copy(t.ray).recast(t.near),!(ar.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(ar,_h)===null||Hi.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(vh.copy(a).invert(),Hi.copy(t.ray).applyMatrix4(vh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,M=d.length;g<M;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,C=b;_<C;_+=3){const y=o.getX(_),w=o.getX(_+1),x=o.getX(_+2);i=ur(this,m,t,n,c,h,u,y,w,x),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){const v=o.getX(p),b=o.getX(p+1),_=o.getX(p+2);i=ur(this,r,t,n,c,h,u,v,b,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,M=d.length;g<M;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,C=b;_<C;_+=3){const y=_,w=_+1,x=_+2;i=ur(this,m,t,n,c,h,u,y,w,x),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){const v=p,b=p+1,_=p+2;i=ur(this,r,t,n,c,h,u,v,b,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Yf(s,t,e,n,i,a,r,o){let l;if(t.side===dn?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===Mi,o),l===null)return null;hr.copy(o),hr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(hr);return c<e.near||c>e.far?null:{distance:c,point:hr.clone(),object:s}}function ur(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,rr),s.getVertexPosition(l,or),s.getVertexPosition(c,lr);const h=Yf(s,t,e,n,rr,or,lr,Mh);if(h){const u=new N;Ln.getBarycoord(Mh,rr,or,lr,u),i&&(h.uv=Ln.getInterpolatedAttribute(i,o,l,c,u,new Et)),a&&(h.uv1=Ln.getInterpolatedAttribute(a,o,l,c,u,new Et)),r&&(h.normal=Ln.getInterpolatedAttribute(r,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new N,materialIndex:0};Ln.getNormal(rr,or,lr,d.normal),h.face=d,h.barycoord=u}return h}class Vu extends ln{constructor(t=null,e=1,n=1,i,a,r,o,l,c=en,h=en,u,d){super(null,r,o,l,c,h,i,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yh extends nn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ts=new ge,Sh=new ge,dr=[],bh=new rs,$f=new ge,ia=new st,sa=new Gs;class Gu extends st{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yh(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$f)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),bh.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(bh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),sa.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),t.ray.intersectsSphere(sa)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Ts),Sh.multiplyMatrices(n,Ts),ia.matrixWorld=Sh,ia.raycast(t,dr);for(let r=0,o=dr.length;r<o;r++){const l=dr[r];l.instanceId=a,l.object=this,e.push(l)}dr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vu(new Float32Array(i*this.count),i,this.count,xc,zn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fo=new N,Zf=new N,Kf=new ie;class $i{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Fo.subVectors(n,e).cross(Zf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Fo),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Kf.getNormalMatrix(t),i=this.coplanarPoint(Fo).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new Gs,Jf=new Et(.5,.5),fr=new N;class wc{constructor(t=new $i,e=new $i,n=new $i,i=new $i,a=new $i,r=new $i){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){const i=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],f=a[7],g=a[8],M=a[9],p=a[10],m=a[11],v=a[12],b=a[13],_=a[14],C=a[15];if(i[0].setComponents(c-r,f-h,m-g,C-v).normalize(),i[1].setComponents(c+r,f+h,m+g,C+v).normalize(),i[2].setComponents(c+o,f+u,m+M,C+b).normalize(),i[3].setComponents(c-o,f-u,m-M,C-b).normalize(),n)i[4].setComponents(l,d,p,_).normalize(),i[5].setComponents(c-l,f-d,m-p,C-_).normalize();else if(i[4].setComponents(c-l,f-d,m-p,C-_).normalize(),e===Qn)i[5].setComponents(c+l,f+d,m+p,C+_).normalize();else if(e===Ia)i[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);const e=Jf.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(fr.x=i.normal.x>0?t.max.x:t.min.x,fr.y=i.normal.y>0?t.max.y:t.min.y,fr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ec extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Th=new ge,Xl=new zu,pr=new Gs,mr=new N;class Ac extends Ge{constructor(t=new qe,e=new Ec){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(i),pr.radius+=a,t.ray.intersectsSphere(pr)===!1)return;Th.copy(i).invert(),Xl.copy(t.ray).applyMatrix4(Th);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,M=f;g<M;g++){const p=c.getX(g);mr.fromBufferAttribute(u,p),wh(mr,p,l,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,M=f;g<M;g++)mr.fromBufferAttribute(u,g),wh(mr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function wh(s,t,e,n,i,a,r){const o=Xl.distanceSqToPoint(s);if(o<e){const l=new N;Xl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ku extends ln{constructor(t=[],e=is,n,i,a,r,o,l,c,h){super(t,e,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zi extends ln{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fs extends ln{constructor(t,e,n=ni,i,a,r,o=en,l=en,c,h=yi,u=1){if(h!==yi&&h!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class jf extends Fs{constructor(t,e=ni,n=is,i,a,r=en,o=en,l,c=yi){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Hu extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Xt extends qe{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,a,4),g("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2));function g(M,p,m,v,b,_,C,y,w,x,E){const P=_/w,L=C/x,F=_/2,G=C/2,X=y/2,O=w+1,z=x+1;let k=0,Y=0;const j=new N;for(let Q=0;Q<z;Q++){const et=Q*L-G;for(let gt=0;gt<O;gt++){const ht=gt*P-F;j[M]=ht*v,j[p]=et*b,j[m]=X,c.push(j.x,j.y,j.z),j[M]=0,j[p]=0,j[m]=y>0?1:-1,h.push(j.x,j.y,j.z),u.push(gt/w),u.push(1-Q/x),k+=1}}for(let Q=0;Q<x;Q++)for(let et=0;et<w;et++){const gt=d+et+O*Q,ht=d+et+O*(Q+1),Ct=d+(et+1)+O*(Q+1),Ut=d+(et+1)+O*Q;l.push(gt,ht,Ut),l.push(ht,Ct,Ut),Y+=6}o.addGroup(f,Y,E),f+=Y,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ee extends qe{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],d=[],f=[];let g=0;const M=[],p=n/2;let m=0;v(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(f,2));function v(){const _=new N,C=new N;let y=0;const w=(e-t)/n;for(let x=0;x<=a;x++){const E=[],P=x/a,L=P*(e-t)+t;for(let F=0;F<=i;F++){const G=F/i,X=G*l+o,O=Math.sin(X),z=Math.cos(X);C.x=L*O,C.y=-P*n+p,C.z=L*z,u.push(C.x,C.y,C.z),_.set(O,w,z).normalize(),d.push(_.x,_.y,_.z),f.push(G,1-P),E.push(g++)}M.push(E)}for(let x=0;x<i;x++)for(let E=0;E<a;E++){const P=M[E][x],L=M[E+1][x],F=M[E+1][x+1],G=M[E][x+1];(t>0||E!==0)&&(h.push(P,L,G),y+=3),(e>0||E!==a-1)&&(h.push(L,F,G),y+=3)}c.addGroup(m,y,0),m+=y}function b(_){const C=g,y=new Et,w=new N;let x=0;const E=_===!0?t:e,P=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,p*P,0),d.push(0,P,0),f.push(.5,.5),g++;const L=g;for(let F=0;F<=i;F++){const X=F/i*l+o,O=Math.cos(X),z=Math.sin(X);w.x=E*z,w.y=p*P,w.z=E*O,u.push(w.x,w.y,w.z),d.push(0,P,0),y.x=O*.5+.5,y.y=z*.5*P+.5,f.push(y.x,y.y),g++}for(let F=0;F<i;F++){const G=C+F,X=L+F;_===!0?h.push(X,X+1,G):h.push(X+1,X,G),x+=3}c.addGroup(m,x,_===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cc extends qe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];o(i),c(n),h(),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(a.slice(),3)),this.setAttribute("uv",new Re(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const b=new N,_=new N,C=new N;for(let y=0;y<e.length;y+=3)f(e[y+0],b),f(e[y+1],_),f(e[y+2],C),l(b,_,C,v)}function l(v,b,_,C){const y=C+1,w=[];for(let x=0;x<=y;x++){w[x]=[];const E=v.clone().lerp(_,x/y),P=b.clone().lerp(_,x/y),L=y-x;for(let F=0;F<=L;F++)F===0&&x===y?w[x][F]=E:w[x][F]=E.clone().lerp(P,F/L)}for(let x=0;x<y;x++)for(let E=0;E<2*(y-x)-1;E++){const P=Math.floor(E/2);E%2===0?(d(w[x][P+1]),d(w[x+1][P]),d(w[x][P])):(d(w[x][P+1]),d(w[x+1][P+1]),d(w[x+1][P]))}}function c(v){const b=new N;for(let _=0;_<a.length;_+=3)b.x=a[_+0],b.y=a[_+1],b.z=a[_+2],b.normalize().multiplyScalar(v),a[_+0]=b.x,a[_+1]=b.y,a[_+2]=b.z}function h(){const v=new N;for(let b=0;b<a.length;b+=3){v.x=a[b+0],v.y=a[b+1],v.z=a[b+2];const _=p(v)/2/Math.PI+.5,C=m(v)/Math.PI+.5;r.push(_,1-C)}g(),u()}function u(){for(let v=0;v<r.length;v+=6){const b=r[v+0],_=r[v+2],C=r[v+4],y=Math.max(b,_,C),w=Math.min(b,_,C);y>.9&&w<.1&&(b<.2&&(r[v+0]+=1),_<.2&&(r[v+2]+=1),C<.2&&(r[v+4]+=1))}}function d(v){a.push(v.x,v.y,v.z)}function f(v,b){const _=v*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){const v=new N,b=new N,_=new N,C=new N,y=new Et,w=new Et,x=new Et;for(let E=0,P=0;E<a.length;E+=9,P+=6){v.set(a[E+0],a[E+1],a[E+2]),b.set(a[E+3],a[E+4],a[E+5]),_.set(a[E+6],a[E+7],a[E+8]),y.set(r[P+0],r[P+1]),w.set(r[P+2],r[P+3]),x.set(r[P+4],r[P+5]),C.copy(v).add(b).add(_).divideScalar(3);const L=p(C);M(y,P+0,v,L),M(w,P+2,b,L),M(x,P+4,_,L)}}function M(v,b,_,C){C<0&&v.x===1&&(r[b]=v.x-1),_.x===0&&_.z===0&&(r[b]=C/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cc(t.vertices,t.indices,t.radius,t.detail)}}class to extends Cc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new to(t.radius,t.detail)}}class Si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=e||(r.isVector2?new Et:new N);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,i=[],a=[],r=[],o=new N,l=new ge;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new N)}a[0]=new N,r[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ce(i[f-1].dot(i[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(i[f],a[f])}if(e===!0){let f=Math.acos(ce(a[0].dot(a[t]),-1,1));f/=t,i[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let g=1;g<=t;g++)a[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],a[g])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Wu extends Si{constructor(t=0,e=0,n=1,i=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){const n=e,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Qf extends Wu{constructor(t,e,n,i,a,r){super(t,e,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Rc(){let s=0,t=0,e=0,n=0;function i(a,r,o,l){s=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let d=(r-a)/c-(o-a)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,i(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return s+t*a+e*r+n*o}}}const Eh=new N,Ah=new N,No=new Rc,Bo=new Rc,Oo=new Rc;class Xu extends Si{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){const n=e,i=this.points,a=i.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%a]:(Ah.subVectors(i[0],i[1]).add(i[0]),c=Ah);const u=i[o%a],d=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:(Eh.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=Eh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),No.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,M,p),Bo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,M,p),Oo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,M,p)}else this.curveType==="catmullrom"&&(No.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Bo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Oo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(No.calc(l),Bo.calc(l),Oo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ch(s,t,e,n,i){const a=(n-t)*.5,r=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+a+r)*l+(-3*e+3*n-2*a-r)*o+a*s+e}function tp(s,t){const e=1-s;return e*e*t}function ep(s,t){return 2*(1-s)*s*t}function np(s,t){return s*s*t}function ma(s,t,e,n){return tp(s,t)+ep(s,e)+np(s,n)}function ip(s,t){const e=1-s;return e*e*e*t}function sp(s,t){const e=1-s;return 3*e*e*s*t}function ap(s,t){return 3*(1-s)*s*s*t}function rp(s,t){return s*s*s*t}function ga(s,t,e,n,i){return ip(s,t)+sp(s,e)+ap(s,n)+rp(s,i)}class op extends Si{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){const n=e,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(ga(t,i.x,a.x,r.x,o.x),ga(t,i.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lp extends Si{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){const n=e,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(ga(t,i.x,a.x,r.x,o.x),ga(t,i.y,a.y,r.y,o.y),ga(t,i.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cp extends Si{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hp extends Si{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class up extends Si{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){const n=e,i=this.v0,a=this.v1,r=this.v2;return n.set(ma(t,i.x,a.x,r.x),ma(t,i.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qu extends Si{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,i=this.v0,a=this.v1,r=this.v2;return n.set(ma(t,i.x,a.x,r.x),ma(t,i.y,a.y,r.y),ma(t,i.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dp extends Si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const n=e,i=this.points,a=(i.length-1)*t,r=Math.floor(a),o=a-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Ch(o,l.x,c.x,h.x,u.x),Ch(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Et().fromArray(i))}return this}}var fp=Object.freeze({__proto__:null,ArcCurve:Qf,CatmullRomCurve3:Xu,CubicBezierCurve:op,CubicBezierCurve3:lp,EllipseCurve:Wu,LineCurve:cp,LineCurve3:hp,QuadraticBezierCurve:up,QuadraticBezierCurve3:qu,SplineCurve:dp});class gn extends qe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],M=[],p=[];for(let m=0;m<h;m++){const v=m*d-r;for(let b=0;b<c;b++){const _=b*u-a;g.push(_,-v,0),M.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const b=v+c*m,_=v+c*(m+1),C=v+1+c*(m+1),y=v+1+c*m;f.push(b,_,y),f.push(_,C,y)}this.setIndex(f),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(M,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pc extends qe{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new N,d=new N,f=[],g=[],M=[],p=[];for(let m=0;m<=n;m++){const v=[],b=m/n;let _=0;m===0&&r===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const y=C/e;u.x=-t*Math.cos(i+y*a)*Math.sin(r+b*o),u.y=t*Math.cos(r+b*o),u.z=t*Math.sin(i+y*a)*Math.sin(r+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),p.push(y+_,1-b),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const b=h[m][v+1],_=h[m][v],C=h[m+1][v],y=h[m+1][v+1];(m!==0||r>0)&&f.push(b,_,y),(m!==n-1||l<Math.PI)&&f.push(_,C,y)}this.setIndex(f),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(M,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Di extends qe{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],d=new N,f=new N,g=new N;for(let M=0;M<=n;M++){const p=r+M/n*o;for(let m=0;m<=i;m++){const v=m/i*a;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/i),u.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=i;p++){const m=(i+1)*M+p-1,v=(i+1)*(M-1)+p-1,b=(i+1)*(M-1)+p,_=(i+1)*M+p;l.push(m,v,_),l.push(v,b,_)}this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Lc extends qe{constructor(t=new qu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new N,l=new N,c=new Et;let h=new N;const u=[],d=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(f,2));function M(){for(let b=0;b<e;b++)p(b);p(a===!1?e:0),v(),m()}function p(b){h=t.getPointAt(b/e,h);const _=r.normals[b],C=r.binormals[b];for(let y=0;y<=i;y++){const w=y/i*Math.PI*2,x=Math.sin(w),E=-Math.cos(w);l.x=E*_.x+x*C.x,l.y=E*_.y+x*C.y,l.z=E*_.z+x*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=e;b++)for(let _=1;_<=i;_++){const C=(i+1)*(b-1)+(_-1),y=(i+1)*b+(_-1),w=(i+1)*b+_,x=(i+1)*(b-1)+_;g.push(C,y,x),g.push(y,w,x)}}function v(){for(let b=0;b<=e;b++)for(let _=0;_<=i;_++)c.x=b/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Lc(new fp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Ns(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Rh(i))i.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Rh(i[0])){const a=[];for(let r=0,o=i.length;r<o;r++)a[r]=i[r].clone();t[e][n]=a}else t[e][n]=i.slice();else t[e][n]=i}}return t}function hn(s){const t={};for(let e=0;e<s.length;e++){const n=Ns(s[e]);for(const i in n)t[i]=n[i]}return t}function Rh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function pp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Yu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Da={clone:Ns,merge:hn};var mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class $u extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _e extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ur,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xp extends Oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ur,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vp extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _p extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ic extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Mp extends Ic{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const zo=new ge,Ph=new N,Lh=new N;class Zu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ph),Lh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lh),e.updateMatrixWorld(),zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zo,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Ia||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const gr=new N,xr=new gi,Yn=new N;class Ku extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gr,xr,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,xr,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(gr,xr,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,xr,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Li=new N,Ih=new Et,Dh=new Et;class xn extends Ku{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Ih,Dh),e.subVectors(Dh,Ih)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ho*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class yp extends Zu{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=zr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(n!==e.fov||i!==e.aspect||a!==e.far)&&(e.fov=n,e.aspect=i,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Sp extends Ic{constructor(t,e,n=0,i=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new yp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class bp extends Zu{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}}class Dc extends Ic{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Uc extends Ku{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ws=-90,Es=1;class Tp extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new xn(ws,Es,t,e);i.layers=this.layers,this.add(i);const a=new xn(ws,Es,t,e);a.layers=this.layers,this.add(a);const r=new xn(ws,Es,t,e);r.layers=this.layers,this.add(r);const o=new xn(ws,Es,t,e);o.layers=this.layers,this.add(o);const l=new xn(ws,Es,t,e);l.layers=this.layers,this.add(l);const c=new xn(ws,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class wp extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Ep{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ap.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Ap(){this._document.hidden===!1&&this.reset()}const jc=class jc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=i,this}};jc.prototype.isMatrix2=!0;let Uh=jc;function Fh(s,t,e,n){const i=Cp(n);switch(e){case Ru:return s*t;case xc:return s*t/i.components*i.byteLength;case vc:return s*t/i.components*i.byteLength;case ss:return s*t*2/i.components*i.byteLength;case _c:return s*t*2/i.components*i.byteLength;case Pu:return s*t*3/i.components*i.byteLength;case Vn:return s*t*4/i.components*i.byteLength;case Mc:return s*t*4/i.components*i.byteLength;case Tr:case wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Er:case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(s,16)*Math.max(t,8)/4;case fl:case ml:return Math.max(s,8)*Math.max(t,8)/2;case xl:case vl:case Ml:case yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case _l:case Ir:case Sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case wl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Al:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Bl:case Ol:case zl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Vl:case Gl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Dr:case kl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cp(s){switch(s){case En:case wu:return{byteLength:1,components:1};case Pa:case Eu:case An:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case ni:case pc:case zn:return{byteLength:4,components:1};case Au:case Cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rc}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ju(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Rp(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],M=u[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const M=u[f];s.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var Pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Np=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Op=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qp=`#define PI 3.141592653589793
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
} // validated`,t0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e0=`vec3 transformedNormal = objectNormal;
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
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",o0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A0=`PhysicalMaterial material;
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
#endif`,C0=`uniform sampler2D dfgLUT;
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
}`,R0=`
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,Y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q0=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,zm=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,jm=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,eg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,sg=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,lg=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Pp,alphahash_pars_fragment:Lp,alphamap_fragment:Ip,alphamap_pars_fragment:Dp,alphatest_fragment:Up,alphatest_pars_fragment:Fp,aomap_fragment:Np,aomap_pars_fragment:Bp,batching_pars_vertex:Op,batching_vertex:zp,begin_vertex:Vp,beginnormal_vertex:Gp,bsdfs:kp,iridescence_fragment:Hp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:$p,color_fragment:Zp,color_pars_fragment:Kp,color_pars_vertex:Jp,color_vertex:jp,common:Qp,cube_uv_reflection_fragment:t0,defaultnormal_vertex:e0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:s0,emissivemap_pars_fragment:a0,colorspace_fragment:r0,colorspace_pars_fragment:o0,envmap_fragment:l0,envmap_common_pars_fragment:c0,envmap_pars_fragment:h0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:S0,envmap_vertex:d0,fog_vertex:f0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:v0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:M0,lights_pars_begin:y0,lights_toon_fragment:b0,lights_toon_pars_fragment:T0,lights_phong_fragment:w0,lights_phong_pars_fragment:E0,lights_physical_fragment:A0,lights_physical_pars_fragment:C0,lights_fragment_begin:R0,lights_fragment_maps:P0,lights_fragment_end:L0,lightprobes_pars_fragment:I0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:N0,map_fragment:B0,map_pars_fragment:O0,map_particle_fragment:z0,map_particle_pars_fragment:V0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:k0,morphinstance_vertex:H0,morphcolor_vertex:W0,morphnormal_vertex:X0,morphtarget_pars_vertex:q0,morphtarget_vertex:Y0,normal_fragment_begin:$0,normal_fragment_maps:Z0,normal_pars_fragment:K0,normal_pars_vertex:J0,normal_vertex:j0,normalmap_pars_fragment:Q0,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:am,premultiplied_alpha_fragment:rm,project_vertex:om,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:fm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:xm,skinning_vertex:vm,skinnormal_vertex:_m,specularmap_fragment:Mm,specularmap_pars_fragment:ym,tonemapping_fragment:Sm,tonemapping_pars_fragment:bm,transmission_fragment:Tm,transmission_pars_fragment:wm,uv_pars_fragment:Em,uv_pars_vertex:Am,uv_vertex:Cm,worldpos_vertex:Rm,background_vert:Pm,background_frag:Lm,backgroundCube_vert:Im,backgroundCube_frag:Dm,cube_vert:Um,cube_frag:Fm,depth_vert:Nm,depth_frag:Bm,distance_vert:Om,distance_frag:zm,equirect_vert:Vm,equirect_frag:Gm,linedashed_vert:km,linedashed_frag:Hm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:qm,meshlambert_frag:Ym,meshmatcap_vert:$m,meshmatcap_frag:Zm,meshnormal_vert:Km,meshnormal_frag:Jm,meshphong_vert:jm,meshphong_frag:Qm,meshphysical_vert:tg,meshphysical_frag:eg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:ag,shadow_vert:rg,shadow_frag:og,sprite_vert:lg,sprite_frag:cg},Rt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Kn={basic:{uniforms:hn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:hn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:hn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:hn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:hn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new qt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:hn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:hn([Rt.points,Rt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:hn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:hn([Rt.common,Rt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:hn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:hn([Rt.sprite,Rt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:hn([Rt.common,Rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:hn([Rt.lights,Rt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Kn.physical={uniforms:hn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const vr={r:0,b:0,g:0},hg=new ge,ju=new ie;ju.set(-1,0,0,0,1,0,0,0,1);function ug(s,t,e,n,i,a){const r=new qt(0);let o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){const _=v.backgroundBlurriness>0;b=t.get(b,_)}return b}function g(v){let b=!1;const _=f(v);_===null?p(r,o):_&&_.isColor&&(p(_,1),b=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(v,b){const _=f(b);_&&(_.isCubeTexture||_.mapping===Qr)?(c===void 0&&(c=new st(new Xt(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Ns(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,y,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ju),c.material.toneMapped=ue.getTransfer(_.colorSpace)!==Te,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new st(new gn(2,2),new $e({name:"BackgroundMaterial",uniforms:Ns(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ue.getTransfer(_.colorSpace)!==Te,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(vr,Yu(s)),e.buffers.color.setClear(vr.r,vr.g,vr.b,b,a)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,b=1){r.set(v),o=b,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(r,o)},render:g,addToRenderList:M,dispose:m}}function dg(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let a=i,r=!1;function o(L,F,G,X,O){let z=!1;const k=u(L,X,G,F);a!==k&&(a=k,c(a.object)),z=f(L,X,G,O),z&&g(L,X,G,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,_(L,F,G,X),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,F,G,X){const O=X.wireframe===!0;let z=n[F.id];z===void 0&&(z={},n[F.id]=z);const k=L.isInstancedMesh===!0?L.id:0;let Y=z[k];Y===void 0&&(Y={},z[k]=Y);let j=Y[G.id];j===void 0&&(j={},Y[G.id]=j);let Q=j[O];return Q===void 0&&(Q=d(l()),j[O]=Q),Q}function d(L){const F=[],G=[],X=[];for(let O=0;O<e;O++)F[O]=0,G[O]=0,X[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:X,object:L,attributes:{},index:null}}function f(L,F,G,X){const O=a.attributes,z=F.attributes;let k=0;const Y=G.getAttributes();for(const j in Y)if(Y[j].location>=0){const et=O[j];let gt=z[j];if(gt===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(gt=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(gt=L.instanceColor)),et===void 0||et.attribute!==gt||gt&&et.data!==gt.data)return!0;k++}return a.attributesNum!==k||a.index!==X}function g(L,F,G,X){const O={},z=F.attributes;let k=0;const Y=G.getAttributes();for(const j in Y)if(Y[j].location>=0){let et=z[j];et===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(et=L.instanceColor));const gt={};gt.attribute=et,et&&et.data&&(gt.data=et.data),O[j]=gt,k++}a.attributes=O,a.attributesNum=k,a.index=X}function M(){const L=a.newAttributes;for(let F=0,G=L.length;F<G;F++)L[F]=0}function p(L){m(L,0)}function m(L,F){const G=a.newAttributes,X=a.enabledAttributes,O=a.attributeDivisors;G[L]=1,X[L]===0&&(s.enableVertexAttribArray(L),X[L]=1),O[L]!==F&&(s.vertexAttribDivisor(L,F),O[L]=F)}function v(){const L=a.newAttributes,F=a.enabledAttributes;for(let G=0,X=F.length;G<X;G++)F[G]!==L[G]&&(s.disableVertexAttribArray(G),F[G]=0)}function b(L,F,G,X,O,z,k){k===!0?s.vertexAttribIPointer(L,F,G,O,z):s.vertexAttribPointer(L,F,G,X,O,z)}function _(L,F,G,X){M();const O=X.attributes,z=G.getAttributes(),k=F.defaultAttributeValues;for(const Y in z){const j=z[Y];if(j.location>=0){let Q=O[Y];if(Q===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){const et=Q.normalized,gt=Q.itemSize,ht=t.get(Q);if(ht===void 0)continue;const Ct=ht.buffer,Ut=ht.type,$=ht.bytesPerElement,ut=Ut===s.INT||Ut===s.UNSIGNED_INT||Q.gpuType===pc;if(Q.isInterleavedBufferAttribute){const ot=Q.data,Nt=ot.stride,Ft=Q.offset;if(ot.isInstancedInterleavedBuffer){for(let Ot=0;Ot<j.locationSize;Ot++)m(j.location+Ot,ot.meshPerAttribute);L.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ot=0;Ot<j.locationSize;Ot++)p(j.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let Ot=0;Ot<j.locationSize;Ot++)b(j.location+Ot,gt/j.locationSize,Ut,et,Nt*$,(Ft+gt/j.locationSize*Ot)*$,ut)}else{if(Q.isInstancedBufferAttribute){for(let ot=0;ot<j.locationSize;ot++)m(j.location+ot,Q.meshPerAttribute);L.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ot=0;ot<j.locationSize;ot++)p(j.location+ot);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let ot=0;ot<j.locationSize;ot++)b(j.location+ot,gt/j.locationSize,Ut,et,gt*$,gt/j.locationSize*ot*$,ut)}}else if(k!==void 0){const et=k[Y];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(j.location,et);break;case 3:s.vertexAttrib3fv(j.location,et);break;case 4:s.vertexAttrib4fv(j.location,et);break;default:s.vertexAttrib1fv(j.location,et)}}}}v()}function C(){E();for(const L in n){const F=n[L];for(const G in F){const X=F[G];for(const O in X){const z=X[O];for(const k in z)h(z[k].object),delete z[k];delete X[O]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;const F=n[L.id];for(const G in F){const X=F[G];for(const O in X){const z=X[O];for(const k in z)h(z[k].object),delete z[k];delete X[O]}}delete n[L.id]}function w(L){for(const F in n){const G=n[F];for(const X in G){const O=G[X];if(O[L.id]===void 0)continue;const z=O[L.id];for(const k in z)h(z[k].object),delete z[k];delete O[L.id]}}}function x(L){for(const F in n){const G=n[F],X=L.isInstancedMesh===!0?L.id:0,O=G[X];if(O!==void 0){for(const z in O){const k=O[z];for(const Y in k)h(k[Y].object),delete k[Y];delete O[z]}delete G[X],Object.keys(G).length===0&&delete n[F]}}}function E(){P(),r=!0,a!==i&&(a=i,c(a.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:y,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:p,disableUnusedAttributes:v}}function fg(s,t,e){let n;function i(l){n=l}function a(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function pg(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){return!(w!==Vn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const x=w===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==En&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==zn&&!x)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:C,samples:y}}function mg(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new $i,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||a&&!p)a?h(null):c();else{const v=a?0:n,b=v*4;let _=m.clippingState||null;l.value=_,_=h(g,d,b,f);for(let C=0;C!==b;++C)_[C]=e[C];m.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const M=u!==null?u.length:0;let p=null;if(M!==0){if(p=l.value,g!==!0||p===null){const m=f+M*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,_=f;b!==M;++b,_+=4)r.copy(u[b]).applyMatrix4(v,o),r.normal.toArray(p,_),p[_+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}const Ui=4,Nh=[.125,.215,.35,.446,.526,.582],Ki=20,gg=256,aa=new Uc,Bh=new qt;let Vo=null,Go=0,ko=0,Ho=!1;const xg=new N;class ql{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,a={}){const{size:r=256,position:o=xg}=a;Vo=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Vo,Go,ko),this._renderer.xr.enabled=Ho,t.scissorTest=!1,As(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vo=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:An,format:Vn,colorSpace:Fr,depthBuffer:!1},i=Oh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oh(t,e,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=vg(a)),this._blurMaterial=Mg(a,t,e),this._ggxMaterial=_g(a,t,e)}return i}_compileMaterial(t){const e=new st(new qe,t);this._renderer.compile(e,aa)}_sceneToCubeUV(t,e,n,i,a){const l=new xn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Bh),u.toneMapping=ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new st(new Xt,new Bn({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,p=M.material;let m=!1;const v=t.background;v?v.isColor&&(p.color.copy(v),t.background=null,m=!0):(p.color.copy(Bh),m=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[b],a.y,a.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[b],a.z)):(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[b]));const C=this._cubeSize;As(i,_*C,b>2?C:0,C,C),u.setRenderTarget(i),m&&u.render(M,l),u.render(t,l)}u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===is||t.mapping===Us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());const a=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;As(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,aa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=n}_applyGGXFilter(t,e,n){const i=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=0+c*1.25,f=u*d,{_lodMax:g}=this,M=this._sizeLods[n],p=3*M*(n>g-Ui?n-g+Ui:0),m=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,As(a,p,m,3*M,2*M),i.setRenderTarget(a),i.render(o,aa),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-n,As(t,p,m,3*M,2*M),i.setRenderTarget(t),i.render(o,aa)}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&me("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[i];u.material=c;const d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Ki-1),M=a/g,p=isFinite(a)?1+Math.floor(h*M):Ki;p>Ki&&Kt(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ki}`);const m=[];let v=0;for(let w=0;w<Ki;++w){const x=w/M,E=Math.exp(-x*x/2);m.push(E),w===0?v+=E:w<p&&(v+=2*E)}for(let w=0;w<m.length;w++)m[w]=m[w]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const _=this._sizeLods[i],C=3*_*(i>b-Ui?i-b+Ui:0),y=4*(this._cubeSize-_);As(e,C,y,3*_,2*_),l.setRenderTarget(e),l.render(u,aa)}}function vg(s){const t=[],e=[],n=[];let i=s;const a=s-Ui+1+Nh.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);t.push(o);let l=1/o;r>s-Ui?l=Nh[r-s+Ui-1]:r===0&&(l=0),e.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,M=3,p=2,m=1,v=new Float32Array(M*g*f),b=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let y=0;y<f;y++){const w=y%3*2/3-1,x=y>2?0:-1,E=[w,x,0,w+2/3,x,0,w+2/3,x+1,0,w,x,0,w+2/3,x+1,0,w,x+1,0];v.set(E,M*g*y),b.set(d,p*g*y);const P=[y,y,y,y,y,y];_.set(P,m*g*y)}const C=new qe;C.setAttribute("position",new nn(v,M)),C.setAttribute("uv",new nn(b,p)),C.setAttribute("faceIndex",new nn(_,m)),n.push(new st(C,null)),i>Ui&&i--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Oh(s,t,e){const n=new Mn(s,t,e);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function As(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function _g(s,t,e){return new $e({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:gg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:eo(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Mg(s,t,e){const n=new Float32Array(Ki),i=new N(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:eo(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function zh(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eo(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Vh(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function eo(){return`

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
	`}class Qu extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ku(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xt(5,5,5),a=new $e({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:ti});a.uniforms.tEquirect.value=e;const r=new st(i,a),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=on),new Tp(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}function yg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===oo||f===lo)if(t.has(d)){const g=t.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const M=new Qu(g.height);return M.fromEquirectangularTexture(s,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const f=d.mapping,g=f===oo||f===lo,M=f===is||f===Us;if(g||M){let p=e.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new ql(s)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const v=d.image;return g&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new ql(s)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===oo?d.mapping=is:f===lo&&(d.mapping=Us),d}function l(d){let f=0;const g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Sg(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Wl("WebGLRenderer: "+n+" extension not supported."),i}}}function bg(s,t,e,n){const i={},a=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=a.get(d);f&&(t.remove(f),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let M=0;if(g===void 0)return;if(f!==null){const v=f.array;M=f.version;for(let b=0,_=v.length;b<_;b+=3){const C=v[b+0],y=v[b+1],w=v[b+2];d.push(C,y,y,w,w,C)}}else{const v=g.array;M=g.version;for(let b=0,_=v.length/3-1;b<_;b+=3){const C=b+0,y=b+1,w=b+2;d.push(C,y,y,w,w,C)}}const p=new(g.count>=65535?Bu:Nu)(d,1);p.version=M;const m=a.get(u);m&&t.remove(m),a.set(u,p)}function h(u){const d=a.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Tg(s,t,e){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){s.drawElements(n,d,a,u*r),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,a,u*r,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,f);let M=0;for(let p=0;p<f;p++)M+=d[p];e.update(M,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:me("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Eg(s,t,e){const n=new WeakMap,i=new ze;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let E=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),g===!0&&(b=2),M===!0&&(b=3);let _=o.attributes.position.count*b,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const y=new Float32Array(_*C*4*u),w=new Iu(y,_,C,u);w.type=zn,w.needsUpdate=!0;const x=b*4;for(let P=0;P<u;P++){const L=p[P],F=m[P],G=v[P],X=_*C*4*P;for(let O=0;O<L.count;O++){const z=O*x;f===!0&&(i.fromBufferAttribute(L,O),y[X+z+0]=i.x,y[X+z+1]=i.y,y[X+z+2]=i.z,y[X+z+3]=0),g===!0&&(i.fromBufferAttribute(F,O),y[X+z+4]=i.x,y[X+z+5]=i.y,y[X+z+6]=i.z,y[X+z+7]=0),M===!0&&(i.fromBufferAttribute(G,O),y[X+z+8]=i.x,y[X+z+9]=i.y,y[X+z+10]=i.z,y[X+z+11]=G.itemSize===4?i.w:1)}}d={count:u,texture:w,size:new Et(_,C)},n.set(o,d),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function Ag(s,t,e,n,i){let a=new WeakMap;function r(c){const h=i.render.frame,u=c.geometry,d=t.get(c,u);if(a.get(d)!==h&&(t.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const Cg={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[jr]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[fc]:"NEUTRAL_TONE_MAPPING",[uc]:"CUSTOM_TONE_MAPPING"};function Rg(s,t,e,n,i){const a=new Mn(t,e,{type:s,depthBuffer:n,stencilBuffer:i,depthTexture:n?new Fs(t,e):void 0}),r=new Mn(t,e,{type:An,depthBuffer:!1,stencilBuffer:!1}),o=new qe;o.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Re([0,2,0,0,2,0],2));const l=new $u({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new st(o,l),h=new Uc(-1,1,1,-1,0,1);let u=null,d=null,f=!1,g,M=null,p=[],m=!1;this.setSize=function(v,b){a.setSize(v,b),r.setSize(v,b);for(let _=0;_<p.length;_++){const C=p[_];C.setSize&&C.setSize(v,b)}},this.setEffects=function(v){p=v,m=p.length>0&&p[0].isRenderPass===!0;const b=a.width,_=a.height;for(let C=0;C<p.length;C++){const y=p[C];y.setSize&&y.setSize(b,_)}},this.begin=function(v,b){if(f||v.toneMapping===ei&&p.length===0)return!1;if(M=b,b!==null){const _=b.width,C=b.height;(a.width!==_||a.height!==C)&&this.setSize(_,C)}return m===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=ei,!0},this.hasRenderPass=function(){return m},this.end=function(v,b){v.toneMapping=g,f=!0;let _=a,C=r;for(let y=0;y<p.length;y++){const w=p[y];if(w.enabled!==!1&&(w.render(v,C,_,b),w.needsSwap!==!1)){const x=_;_=C,C=x}}if(u!==v.outputColorSpace||d!==v.toneMapping){u=v.outputColorSpace,d=v.toneMapping,l.defines={},ue.getTransfer(u)===Te&&(l.defines.SRGB_TRANSFER="");const y=Cg[d];y&&(l.defines[y]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(M),v.render(c,h),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),r.dispose(),o.dispose(),l.dispose()}}const td=new ln,Yl=new Fs(1,1),ed=new Iu,nd=new Uf,id=new ku,Gh=[],kh=[],Hh=new Float32Array(16),Wh=new Float32Array(9),Xh=new Float32Array(4);function ks(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=Gh[i];if(a===void 0&&(a=new Float32Array(i),Gh[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ke(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function no(s,t){let e=kh[t];e===void 0&&(e=new Int32Array(t),kh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Pg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Lg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2fv(this.addr,t),Ke(e,t)}}function Ig(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;s.uniform3fv(this.addr,t),Ke(e,t)}}function Dg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4fv(this.addr,t),Ke(e,t)}}function Ug(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;Xh.set(n),s.uniformMatrix2fv(this.addr,!1,Xh),Ke(e,n)}}function Fg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;Wh.set(n),s.uniformMatrix3fv(this.addr,!1,Wh),Ke(e,n)}}function Ng(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;Hh.set(n),s.uniformMatrix4fv(this.addr,!1,Hh),Ke(e,n)}}function Bg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Og(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2iv(this.addr,t),Ke(e,t)}}function zg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3iv(this.addr,t),Ke(e,t)}}function Vg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4iv(this.addr,t),Ke(e,t)}}function Gg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function kg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2uiv(this.addr,t),Ke(e,t)}}function Hg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3uiv(this.addr,t),Ke(e,t)}}function Wg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4uiv(this.addr,t),Ke(e,t)}}function Xg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Yl.compareFunction=e.isReversedDepthBuffer()?Sc:yc,a=Yl):a=td,e.setTexture2D(t||a,i)}function qg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||nd,i)}function Yg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||id,i)}function $g(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ed,i)}function Zg(s){switch(s){case 5126:return Pg;case 35664:return Lg;case 35665:return Ig;case 35666:return Dg;case 35674:return Ug;case 35675:return Fg;case 35676:return Ng;case 5124:case 35670:return Bg;case 35667:case 35671:return Og;case 35668:case 35672:return zg;case 35669:case 35673:return Vg;case 5125:return Gg;case 36294:return kg;case 36295:return Hg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return $g}}function Kg(s,t){s.uniform1fv(this.addr,t)}function Jg(s,t){const e=ks(t,this.size,2);s.uniform2fv(this.addr,e)}function jg(s,t){const e=ks(t,this.size,3);s.uniform3fv(this.addr,e)}function Qg(s,t){const e=ks(t,this.size,4);s.uniform4fv(this.addr,e)}function tx(s,t){const e=ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ex(s,t){const e=ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function nx(s,t){const e=ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ix(s,t){s.uniform1iv(this.addr,t)}function sx(s,t){s.uniform2iv(this.addr,t)}function ax(s,t){s.uniform3iv(this.addr,t)}function rx(s,t){s.uniform4iv(this.addr,t)}function ox(s,t){s.uniform1uiv(this.addr,t)}function lx(s,t){s.uniform2uiv(this.addr,t)}function cx(s,t){s.uniform3uiv(this.addr,t)}function hx(s,t){s.uniform4uiv(this.addr,t)}function ux(s,t,e){const n=this.cache,i=t.length,a=no(e,i);Ze(n,a)||(s.uniform1iv(this.addr,a),Ke(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=Yl:r=td;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||r,a[o])}function dx(s,t,e){const n=this.cache,i=t.length,a=no(e,i);Ze(n,a)||(s.uniform1iv(this.addr,a),Ke(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||nd,a[r])}function fx(s,t,e){const n=this.cache,i=t.length,a=no(e,i);Ze(n,a)||(s.uniform1iv(this.addr,a),Ke(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||id,a[r])}function px(s,t,e){const n=this.cache,i=t.length,a=no(e,i);Ze(n,a)||(s.uniform1iv(this.addr,a),Ke(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||ed,a[r])}function mx(s){switch(s){case 5126:return Kg;case 35664:return Jg;case 35665:return jg;case 35666:return Qg;case 35674:return tx;case 35675:return ex;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return ax;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return lx;case 36295:return cx;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return px}}class gx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zg(e.type)}}class xx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mx(e.type)}}class vx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const Wo=/(\w+)(\])?(\[|\.)?/g;function qh(s,t){s.seq.push(t),s.map[t.id]=t}function _x(s,t,e){const n=s.name,i=n.length;for(Wo.lastIndex=0;;){const a=Wo.exec(n),r=Wo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){qh(e,c===void 0?new gx(o,s,t):new xx(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new vx(o),qh(e,u)),e=u}}}class Rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);_x(o,l,this)}const i=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Yh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Mx=37297;let yx=0;function Sx(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const $h=new ie;function bx(s){ue._getMatrix($h,ue.workingColorSpace,s);const t=`mat3( ${$h.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case Nr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Zh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Sx(s.getShaderSource(t),o)}else return a}function Tx(s,t){const e=bx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const wx={[lc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[jr]:"ACESFilmic",[dc]:"AgX",[fc]:"Neutral",[uc]:"Custom"};function Ex(s,t){const e=wx[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _r=new N;function Ax(){ue.getLuminanceCoefficients(_r);const s=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Rx(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Px(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function ha(s){return s!==""}function Kh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(s){return s.replace(Lx,Dx)}const Ix=new Map;function Dx(s,t){let e=ae[t];if(e===void 0){const n=Ix.get(t);if(n!==void 0)e=ae[n],Kt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $l(e)}const Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(s){return s.replace(Ux,Fx)}function Fx(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Qh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const Nx={[fa]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function Bx(s){return Nx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ox={[is]:"ENVMAP_TYPE_CUBE",[Us]:"ENVMAP_TYPE_CUBE",[Qr]:"ENVMAP_TYPE_CUBE_UV"};function zx(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Ox[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const Vx={[Us]:"ENVMAP_MODE_REFRACTION"};function Gx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Vx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kx={[oc]:"ENVMAP_BLENDING_MULTIPLY",[ff]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function Hx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":kx[s.combine]||"ENVMAP_BLENDING_NONE"}function Wx(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xx(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Bx(e),c=zx(e),h=Gx(e),u=Hx(e),d=Wx(e),f=Cx(e),g=Rx(a),M=i.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ha).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ha).join(`
`),m.length>0&&(m+=`
`)):(p=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),m=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?ae.tonemapping_pars_fragment:"",e.toneMapping!==ei?Ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Tx("linearToOutputTexel",e.outputColorSpace),Ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),r=$l(r),r=Kh(r,e),r=Jh(r,e),o=$l(o),o=Kh(o,e),o=Jh(o,e),r=jh(r),o=jh(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=v+p+r,_=v+m+o,C=Yh(i,i.VERTEX_SHADER,b),y=Yh(i,i.FRAGMENT_SHADER,_);i.attachShader(M,C),i.attachShader(M,y),e.index0AttributeName!==void 0?i.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function w(L){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(M)||"",G=i.getShaderInfoLog(C)||"",X=i.getShaderInfoLog(y)||"",O=F.trim(),z=G.trim(),k=X.trim();let Y=!0,j=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,M,C,y);else{const Q=Zh(i,C,"vertex"),et=Zh(i,y,"fragment");me("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+Q+`
`+et)}else O!==""?Kt("WebGLProgram: Program Info Log:",O):(z===""||k==="")&&(j=!1);j&&(L.diagnostics={runnable:Y,programLog:O,vertexShader:{log:z,prefix:p},fragmentShader:{log:k,prefix:m}})}i.deleteShader(C),i.deleteShader(y),x=new Rr(i,M),E=Px(i,M)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(M,Mx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yx++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=C,this.fragmentShader=y,this}let qx=0;class Yx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new $x(t),e.set(t,n)),n}}class $x{constructor(t){this.id=qx++,this.code=t,this.usedTimes=0}}function Zx(s){return s===ss||s===Ir||s===Dr}function Kx(s,t,e,n,i,a){const r=new Du,o=new Yx,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer;let d=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function M(x,E,P,L,F,G){const X=L.fog,O=F.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=t.get(x.envMap||z,k),j=Y&&Y.mapping===Qr?Y.image.height:null,Q=f[x.type];x.precision!==null&&(d=n.getMaxPrecision(x.precision),d!==x.precision&&Kt("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const et=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,gt=et!==void 0?et.length:0;let ht=0;O.morphAttributes.position!==void 0&&(ht=1),O.morphAttributes.normal!==void 0&&(ht=2),O.morphAttributes.color!==void 0&&(ht=3);let Ct,Ut,$,ut;if(Q){const te=Kn[Q];Ct=te.vertexShader,Ut=te.fragmentShader}else Ct=x.vertexShader,Ut=x.fragmentShader,o.update(x),$=o.getVertexShaderID(x),ut=o.getFragmentShaderID(x);const ot=s.getRenderTarget(),Nt=s.state.buffers.depth.getReversed(),Ft=F.isInstancedMesh===!0,Ot=F.isBatchedMesh===!0,re=!!x.map,Wt=!!x.matcap,se=!!Y,Ht=!!x.aoMap,$t=!!x.lightMap,ye=!!x.bumpMap,Se=!!x.normalMap,xe=!!x.displacementMap,H=!!x.emissiveMap,Fe=!!x.metalnessMap,jt=!!x.roughnessMap,de=x.anisotropy>0,At=x.clearcoat>0,De=x.dispersion>0,R=x.iridescence>0,S=x.sheen>0,q=x.transmission>0,at=de&&!!x.anisotropyMap,pt=At&&!!x.clearcoatMap,_t=At&&!!x.clearcoatNormalMap,bt=At&&!!x.clearcoatRoughnessMap,tt=R&&!!x.iridescenceMap,rt=R&&!!x.iridescenceThicknessMap,Tt=S&&!!x.sheenColorMap,Dt=S&&!!x.sheenRoughnessMap,yt=!!x.specularMap,vt=!!x.specularColorMap,Jt=!!x.specularIntensityMap,Qt=q&&!!x.transmissionMap,Bt=q&&!!x.thicknessMap,V=!!x.gradientMap,Mt=!!x.alphaMap,nt=x.alphaTest>0,It=!!x.alphaHash,mt=!!x.extensions;let dt=ei;x.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(dt=s.toneMapping);const Vt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Ct,fragmentShader:Ut,defines:x.defines,customVertexShaderID:$,customFragmentShaderID:ut,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Ot,batchingColor:Ot&&F._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&F.instanceColor!==null,instancingMorph:Ft&&F.morphTexture!==null,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:re,matcap:Wt,envMap:se,envMapMode:se&&Y.mapping,envMapCubeUVHeight:j,aoMap:Ht,lightMap:$t,bumpMap:ye,normalMap:Se,displacementMap:xe,emissiveMap:H,normalMapObjectSpace:Se&&x.normalMapType===xf,normalMapTangentSpace:Se&&x.normalMapType===Ur,packedNormalMap:Se&&x.normalMapType===Ur&&Zx(x.normalMap.format),metalnessMap:Fe,roughnessMap:jt,anisotropy:de,anisotropyMap:at,clearcoat:At,clearcoatMap:pt,clearcoatNormalMap:_t,clearcoatRoughnessMap:bt,dispersion:De,iridescence:R,iridescenceMap:tt,iridescenceThicknessMap:rt,sheen:S,sheenColorMap:Tt,sheenRoughnessMap:Dt,specularMap:yt,specularColorMap:vt,specularIntensityMap:Jt,transmission:q,transmissionMap:Qt,thicknessMap:Bt,gradientMap:V,opaque:x.transparent===!1&&x.blending===es&&x.alphaToCoverage===!1,alphaMap:Mt,alphaTest:nt,alphaHash:It,combine:x.combine,mapUv:re&&g(x.map.channel),aoMapUv:Ht&&g(x.aoMap.channel),lightMapUv:$t&&g(x.lightMap.channel),bumpMapUv:ye&&g(x.bumpMap.channel),normalMapUv:Se&&g(x.normalMap.channel),displacementMapUv:xe&&g(x.displacementMap.channel),emissiveMapUv:H&&g(x.emissiveMap.channel),metalnessMapUv:Fe&&g(x.metalnessMap.channel),roughnessMapUv:jt&&g(x.roughnessMap.channel),anisotropyMapUv:at&&g(x.anisotropyMap.channel),clearcoatMapUv:pt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:_t&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&g(x.sheenRoughnessMap.channel),specularMapUv:yt&&g(x.specularMap.channel),specularColorMapUv:vt&&g(x.specularColorMap.channel),specularIntensityMapUv:Jt&&g(x.specularIntensityMap.channel),transmissionMapUv:Qt&&g(x.transmissionMap.channel),thicknessMapUv:Bt&&g(x.thicknessMap.channel),alphaMapUv:Mt&&g(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Se||de),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(re||Mt),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Nt,skinning:F.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:ht,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:dt,decodeVideoTexture:re&&x.map.isVideoTexture===!0&&ue.getTransfer(x.map.colorSpace)===Te,decodeVideoTextureEmissive:H&&x.emissiveMap.isVideoTexture===!0&&ue.getTransfer(x.emissiveMap.colorSpace)===Te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jn,flipSided:x.side===dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:mt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&x.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function p(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)E.push(P),E.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(E,x),v(E,x),E.push(s.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function v(x,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),x.push(r.mask)}function b(x){const E=f[x.type];let P;if(E){const L=Kn[E];P=Da.clone(L.uniforms)}else P=x.uniforms;return P}function _(x,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new Xx(s,E,x,i),c.push(P),h.set(E,P)),P}function C(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function y(x){o.remove(x)}function w(){o.dispose()}return{getParameters:M,getProgramCacheKey:p,getUniforms:b,acquireProgram:_,releaseProgram:C,releaseShaderCache:y,programs:c,dispose:w}}function Jx(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function jx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function tu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function eu(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,M,p,m){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:r(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:m},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=r(d),v.groupOrder=M,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function l(d,f,g,M,p,m){const v=o(d,f,g,M,p,m);g.transmission>0?n.push(v):g.transparent===!0?i.push(v):e.push(v)}function c(d,f,g,M,p,m){const v=o(d,f,g,M,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||jx),n.length>1&&n.sort(f||tu),i.length>1&&i.sort(f||tu)}function u(){for(let d=t,f=s.length;d<f;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:l,unshift:c,finish:u,sort:h}}function Qx(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new eu,s.set(n,[r])):i>=a.length?(r=new eu,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function tv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new qt};break;case"SpotLight":e={position:new N,direction:new N,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function ev(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let nv=0;function iv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function sv(s){const t=new tv,e=ev(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const i=new N,a=new ge,r=new ge;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,M=0,p=0,m=0,v=0,b=0,_=0,C=0,y=0,w=0;c.sort(iv);for(let E=0,P=c.length;E<P;E++){const L=c[E],F=L.color,G=L.intensity,X=L.distance;let O=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ss?O=L.shadow.map.texture:O=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*G,u+=F.g*G,d+=F.b*G;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],G);w++}else if(L.isDirectionalLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const k=L.shadow,Y=e.get(L);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=L.shadow.matrix,v++}n.directional[f]=z,f++}else if(L.isSpotLight){const z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(F).multiplyScalar(G),z.distance=X,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[M]=z;const k=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,k.updateMatrices(L),L.castShadow&&y++),n.spotLightMatrix[M]=k.matrix,L.castShadow){const Y=e.get(L);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=O,_++}M++}else if(L.isRectAreaLight){const z=t.get(L);z.color.copy(F).multiplyScalar(G),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=z,p++}else if(L.isPointLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){const k=L.shadow,Y=e.get(L);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,Y.shadowCameraNear=k.camera.near,Y.shadowCameraFar=k.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=z,g++}else if(L.isHemisphereLight){const z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(G),z.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[m]=z,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const x=n.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==M||x.rectAreaLength!==p||x.hemiLength!==m||x.numDirectionalShadows!==v||x.numPointShadows!==b||x.numSpotShadows!==_||x.numSpotMaps!==C||x.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=M,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+C-y,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=w,x.directionalLength=f,x.pointLength=g,x.spotLength=M,x.rectAreaLength=p,x.hemiLength=m,x.numDirectionalShadows=v,x.numPointShadows=b,x.numSpotShadows=_,x.numSpotMaps=C,x.numLightProbes=w,n.version=nv++)}function l(c,h){let u=0,d=0,f=0,g=0,M=0;const p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const b=c[m];if(b.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(b.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(b.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),r.identity(),a.copy(b.matrixWorld),a.premultiply(p),r.extractRotation(a),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(b.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){const _=n.hemi[M];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(p),M++}}}return{setup:o,setupView:l,state:n}}function nu(s){const t=new sv(s),e=[],n=[],i=[];function a(d){u.camera=d,e.length=0,n.length=0,i.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function l(d){i.push(d)}function c(){t.setup(e)}function h(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function av(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new nu(s),t.set(i,[o])):a>=r.length?(o=new nu(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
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
}`,lv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],cv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],iu=new ge,ra=new N,Xo=new N;function hv(s,t,e){let n=new wc;const i=new Et,a=new Et,r=new ze,o=new vp,l=new _p,c={},h=e.maxTextureSize,u={[Mi]:dn,[dn]:Mi,[Jn]:Jn},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:rv,fragmentShader:ov}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new qe;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new st(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let m=this.type;this.render=function(y,w,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Yd&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=fa);const E=s.getRenderTarget(),P=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ti),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const G=m!==this.type;G&&w.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(O=>O.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,O=y.length;X<O;X++){const z=y[X],k=z.shadow;if(k===void 0){Kt("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const Y=k.getFrameExtents();i.multiply(Y),a.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/Y.x),i.x=a.x*Y.x,k.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/Y.y),i.y=a.y*Y.y,k.mapSize.y=a.y));const j=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=j,k.map===null||G===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ca){if(z.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Mn(i.x,i.y,{format:ss,type:An,minFilter:on,magFilter:on,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Fs(i.x,i.y,zn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=yi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en}else z.isPointLight?(k.map=new Qu(i.x),k.map.depthTexture=new jf(i.x,ni)):(k.map=new Mn(i.x,i.y),k.map.depthTexture=new Fs(i.x,i.y,ni)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=yi,this.type===fa?(k.map.depthTexture.compareFunction=j?Sc:yc,k.map.depthTexture.minFilter=on,k.map.depthTexture.magFilter=on):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en);k.camera.updateProjectionMatrix()}const Q=k.map.isWebGLCubeRenderTarget?6:1;for(let et=0;et<Q;et++){if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,et),s.clear();else{et===0&&(s.setRenderTarget(k.map),s.clear());const gt=k.getViewport(et);r.set(a.x*gt.x,a.y*gt.y,a.x*gt.z,a.y*gt.w),F.viewport(r)}if(z.isPointLight){const gt=k.camera,ht=k.matrix,Ct=z.distance||gt.far;Ct!==gt.far&&(gt.far=Ct,gt.updateProjectionMatrix()),ra.setFromMatrixPosition(z.matrixWorld),gt.position.copy(ra),Xo.copy(gt.position),Xo.add(lv[et]),gt.up.copy(cv[et]),gt.lookAt(Xo),gt.updateMatrixWorld(),ht.makeTranslation(-ra.x,-ra.y,-ra.z),iu.multiplyMatrices(gt.projectionMatrix,gt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(iu,gt.coordinateSystem,gt.reversedDepth)}else k.updateMatrices(z);n=k.getFrustum(),_(w,x,k.camera,z,this.type)}k.isPointLightShadow!==!0&&this.type===ca&&v(k,x),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(E,P,L)};function v(y,w){const x=t.update(M);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Mn(i.x,i.y,{format:ss,type:An})),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(w,null,x,d,M,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(w,null,x,f,M,null)}function b(y,w,x,E){let P=null;const L=x.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)P=L;else if(P=x.isPointLight===!0?l:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const F=P.uuid,G=w.uuid;let X=c[F];X===void 0&&(X={},c[F]=X);let O=X[G];O===void 0&&(O=P.clone(),X[G]=O,w.addEventListener("dispose",C)),P=O}if(P.visible=w.visible,P.wireframe=w.wireframe,E===ca?P.side=w.shadowSide!==null?w.shadowSide:w.side:P.side=w.shadowSide!==null?w.shadowSide:u[w.side],P.alphaMap=w.alphaMap,P.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,P.map=w.map,P.clipShadows=w.clipShadows,P.clippingPlanes=w.clippingPlanes,P.clipIntersection=w.clipIntersection,P.displacementMap=w.displacementMap,P.displacementScale=w.displacementScale,P.displacementBias=w.displacementBias,P.wireframeLinewidth=w.wireframeLinewidth,P.linewidth=w.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const F=s.properties.get(P);F.light=x}return P}function _(y,w,x,E,P){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===ca)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,y.matrixWorld);const G=t.update(y),X=y.material;if(Array.isArray(X)){const O=G.groups;for(let z=0,k=O.length;z<k;z++){const Y=O[z],j=X[Y.materialIndex];if(j&&j.visible){const Q=b(y,j,E,P);y.onBeforeShadow(s,y,w,x,G,Q,Y),s.renderBufferDirect(x,null,G,Q,y,Y),y.onAfterShadow(s,y,w,x,G,Q,Y)}}}else if(X.visible){const O=b(y,X,E,P);y.onBeforeShadow(s,y,w,x,G,O,null),s.renderBufferDirect(x,null,G,O,y,null),y.onAfterShadow(s,y,w,x,G,O,null)}}const F=y.children;for(let G=0,X=F.length;G<X;G++)_(F[G],w,x,E,P)}function C(y){y.target.removeEventListener("dispose",C);for(const x in c){const E=c[x],P=y.target.uuid;P in E&&(E[P].dispose(),delete E[P])}}}function uv(s,t){function e(){let V=!1;const Mt=new ze;let nt=null;const It=new ze(0,0,0,0);return{setMask:function(mt){nt!==mt&&!V&&(s.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){V=mt},setClear:function(mt,dt,Vt,te,Ne){Ne===!0&&(mt*=te,dt*=te,Vt*=te),Mt.set(mt,dt,Vt,te),It.equals(Mt)===!1&&(s.clearColor(mt,dt,Vt,te),It.copy(Mt))},reset:function(){V=!1,nt=null,It.set(-1,0,0,0)}}}function n(){let V=!1,Mt=!1,nt=null,It=null,mt=null;return{setReversed:function(dt){if(Mt!==dt){const Vt=t.get("EXT_clip_control");dt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Mt=dt;const te=mt;mt=null,this.setClear(te)}},getReversed:function(){return Mt},setTest:function(dt){dt?ot(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(dt){nt!==dt&&!V&&(s.depthMask(dt),nt=dt)},setFunc:function(dt){if(Mt&&(dt=Af[dt]),It!==dt){switch(dt){case al:s.depthFunc(s.NEVER);break;case rl:s.depthFunc(s.ALWAYS);break;case ol:s.depthFunc(s.LESS);break;case Ds:s.depthFunc(s.LEQUAL);break;case ll:s.depthFunc(s.EQUAL);break;case cl:s.depthFunc(s.GEQUAL);break;case hl:s.depthFunc(s.GREATER);break;case ul:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}It=dt}},setLocked:function(dt){V=dt},setClear:function(dt){mt!==dt&&(mt=dt,Mt&&(dt=1-dt),s.clearDepth(dt))},reset:function(){V=!1,nt=null,It=null,mt=null,Mt=!1}}}function i(){let V=!1,Mt=null,nt=null,It=null,mt=null,dt=null,Vt=null,te=null,Ne=null;return{setTest:function(fe){V||(fe?ot(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(fe){Mt!==fe&&!V&&(s.stencilMask(fe),Mt=fe)},setFunc:function(fe,sn,Qe){(nt!==fe||It!==sn||mt!==Qe)&&(s.stencilFunc(fe,sn,Qe),nt=fe,It=sn,mt=Qe)},setOp:function(fe,sn,Qe){(dt!==fe||Vt!==sn||te!==Qe)&&(s.stencilOp(fe,sn,Qe),dt=fe,Vt=sn,te=Qe)},setLocked:function(fe){V=fe},setClear:function(fe){Ne!==fe&&(s.clearStencil(fe),Ne=fe)},reset:function(){V=!1,Mt=null,nt=null,It=null,mt=null,dt=null,Vt=null,te=null,Ne=null}}}const a=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,b=null,_=null,C=null,y=null,w=null,x=new qt(0,0,0),E=0,P=!1,L=null,F=null,G=null,X=null,O=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Y=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=Y>=1):j.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=Y>=2);let Q=null,et={};const gt=s.getParameter(s.SCISSOR_BOX),ht=s.getParameter(s.VIEWPORT),Ct=new ze().fromArray(gt),Ut=new ze().fromArray(ht);function $(V,Mt,nt,It){const mt=new Uint8Array(4),dt=s.createTexture();s.bindTexture(V,dt),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<nt;Vt++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(Mt,0,s.RGBA,1,1,It,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(Mt+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return dt}const ut={};ut[s.TEXTURE_2D]=$(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=$(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=$(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=$(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ot(s.DEPTH_TEST),r.setFunc(Ds),ye(!1),Se(Qc),ot(s.CULL_FACE),Ht(ti);function ot(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function Nt(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function Ft(V,Mt){return d[V]!==Mt?(s.bindFramebuffer(V,Mt),d[V]=Mt,V===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Mt),V===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Ot(V,Mt){let nt=g,It=!1;if(V){nt=f.get(Mt),nt===void 0&&(nt=[],f.set(Mt,nt));const mt=V.textures;if(nt.length!==mt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Vt=mt.length;dt<Vt;dt++)nt[dt]=s.COLOR_ATTACHMENT0+dt;nt.length=mt.length,It=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,It=!0);It&&s.drawBuffers(nt)}function re(V){return M!==V?(s.useProgram(V),M=V,!0):!1}const Wt={[Zi]:s.FUNC_ADD,[Zd]:s.FUNC_SUBTRACT,[Kd]:s.FUNC_REVERSE_SUBTRACT};Wt[Jd]=s.MIN,Wt[jd]=s.MAX;const se={[Qd]:s.ZERO,[tf]:s.ONE,[ef]:s.SRC_COLOR,[il]:s.SRC_ALPHA,[lf]:s.SRC_ALPHA_SATURATE,[rf]:s.DST_COLOR,[sf]:s.DST_ALPHA,[nf]:s.ONE_MINUS_SRC_COLOR,[sl]:s.ONE_MINUS_SRC_ALPHA,[of]:s.ONE_MINUS_DST_COLOR,[af]:s.ONE_MINUS_DST_ALPHA,[cf]:s.CONSTANT_COLOR,[hf]:s.ONE_MINUS_CONSTANT_COLOR,[uf]:s.CONSTANT_ALPHA,[df]:s.ONE_MINUS_CONSTANT_ALPHA};function Ht(V,Mt,nt,It,mt,dt,Vt,te,Ne,fe){if(V===ti){p===!0&&(Nt(s.BLEND),p=!1);return}if(p===!1&&(ot(s.BLEND),p=!0),V!==$d){if(V!==m||fe!==P){if((v!==Zi||C!==Zi)&&(s.blendEquation(s.FUNC_ADD),v=Zi,C=Zi),fe)switch(V){case es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mi:s.blendFunc(s.ONE,s.ONE);break;case th:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case eh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:me("WebGLState: Invalid blending: ",V);break}else switch(V){case es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case th:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",V);break}b=null,_=null,y=null,w=null,x.set(0,0,0),E=0,m=V,P=fe}return}mt=mt||Mt,dt=dt||nt,Vt=Vt||It,(Mt!==v||mt!==C)&&(s.blendEquationSeparate(Wt[Mt],Wt[mt]),v=Mt,C=mt),(nt!==b||It!==_||dt!==y||Vt!==w)&&(s.blendFuncSeparate(se[nt],se[It],se[dt],se[Vt]),b=nt,_=It,y=dt,w=Vt),(te.equals(x)===!1||Ne!==E)&&(s.blendColor(te.r,te.g,te.b,Ne),x.copy(te),E=Ne),m=V,P=!1}function $t(V,Mt){V.side===Jn?Nt(s.CULL_FACE):ot(s.CULL_FACE);let nt=V.side===dn;Mt&&(nt=!nt),ye(nt),V.blending===es&&V.transparent===!1?Ht(ti):Ht(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),a.setMask(V.colorWrite);const It=V.stencilWrite;o.setTest(It),It&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),H(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(V){L!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),L=V)}function Se(V){V!==Xd?(ot(s.CULL_FACE),V!==F&&(V===Qc?s.cullFace(s.BACK):V===qd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),F=V}function xe(V){V!==G&&(k&&s.lineWidth(V),G=V)}function H(V,Mt,nt){V?(ot(s.POLYGON_OFFSET_FILL),(X!==Mt||O!==nt)&&(X=Mt,O=nt,r.getReversed()&&(Mt=-Mt),s.polygonOffset(Mt,nt))):Nt(s.POLYGON_OFFSET_FILL)}function Fe(V){V?ot(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function jt(V){V===void 0&&(V=s.TEXTURE0+z-1),Q!==V&&(s.activeTexture(V),Q=V)}function de(V,Mt,nt){nt===void 0&&(Q===null?nt=s.TEXTURE0+z-1:nt=Q);let It=et[nt];It===void 0&&(It={type:void 0,texture:void 0},et[nt]=It),(It.type!==V||It.texture!==Mt)&&(Q!==nt&&(s.activeTexture(nt),Q=nt),s.bindTexture(V,Mt||ut[V]),It.type=V,It.texture=Mt)}function At(){const V=et[Q];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function De(){try{s.compressedTexImage2D(...arguments)}catch(V){me("WebGLState:",V)}}function R(){try{s.compressedTexImage3D(...arguments)}catch(V){me("WebGLState:",V)}}function S(){try{s.texSubImage2D(...arguments)}catch(V){me("WebGLState:",V)}}function q(){try{s.texSubImage3D(...arguments)}catch(V){me("WebGLState:",V)}}function at(){try{s.compressedTexSubImage2D(...arguments)}catch(V){me("WebGLState:",V)}}function pt(){try{s.compressedTexSubImage3D(...arguments)}catch(V){me("WebGLState:",V)}}function _t(){try{s.texStorage2D(...arguments)}catch(V){me("WebGLState:",V)}}function bt(){try{s.texStorage3D(...arguments)}catch(V){me("WebGLState:",V)}}function tt(){try{s.texImage2D(...arguments)}catch(V){me("WebGLState:",V)}}function rt(){try{s.texImage3D(...arguments)}catch(V){me("WebGLState:",V)}}function Tt(V){return u[V]!==void 0?u[V]:s.getParameter(V)}function Dt(V,Mt){u[V]!==Mt&&(s.pixelStorei(V,Mt),u[V]=Mt)}function yt(V){Ct.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),Ct.copy(V))}function vt(V){Ut.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),Ut.copy(V))}function Jt(V,Mt){let nt=c.get(Mt);nt===void 0&&(nt=new WeakMap,c.set(Mt,nt));let It=nt.get(V);It===void 0&&(It=s.getUniformBlockIndex(Mt,V.name),nt.set(V,It))}function Qt(V,Mt){const It=c.get(Mt).get(V);l.get(Mt)!==It&&(s.uniformBlockBinding(Mt,It,V.__bindingPointIndex),l.set(Mt,It))}function Bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,et={},d={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,b=null,_=null,C=null,y=null,w=null,x=new qt(0,0,0),E=0,P=!1,L=null,F=null,G=null,X=null,O=null,Ct.set(0,0,s.canvas.width,s.canvas.height),Ut.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ot,disable:Nt,bindFramebuffer:Ft,drawBuffers:Ot,useProgram:re,setBlending:Ht,setMaterial:$t,setFlipSided:ye,setCullFace:Se,setLineWidth:xe,setPolygonOffset:H,setScissorTest:Fe,activeTexture:jt,bindTexture:de,unbindTexture:At,compressedTexImage2D:De,compressedTexImage3D:R,texImage2D:tt,texImage3D:rt,pixelStorei:Dt,getParameter:Tt,updateUBOMapping:Jt,uniformBlockBinding:Qt,texStorage2D:_t,texStorage3D:bt,texSubImage2D:S,texSubImage3D:q,compressedTexSubImage2D:at,compressedTexSubImage3D:pt,scissor:yt,viewport:vt,reset:Bt}}function dv(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,u=new Set;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(R,S){return g?new OffscreenCanvas(R,S):Br("canvas")}function p(R,S,q){let at=1;const pt=De(R);if((pt.width>q||pt.height>q)&&(at=q/Math.max(pt.width,pt.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const _t=Math.floor(at*pt.width),bt=Math.floor(at*pt.height);d===void 0&&(d=M(_t,bt));const tt=S?M(_t,bt):d;return tt.width=_t,tt.height=bt,tt.getContext("2d").drawImage(R,0,0,_t,bt),Kt("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+_t+"x"+bt+")."),tt}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),R;return R}function m(R){return R.generateMipmaps}function v(R){s.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(R,S,q,at,pt,_t=!1){if(R!==null){if(s[R]!==void 0)return s[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let bt;at&&(bt=t.get("EXT_texture_norm16"),bt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=S;if(S===s.RED&&(q===s.FLOAT&&(tt=s.R32F),q===s.HALF_FLOAT&&(tt=s.R16F),q===s.UNSIGNED_BYTE&&(tt=s.R8),q===s.UNSIGNED_SHORT&&bt&&(tt=bt.R16_EXT),q===s.SHORT&&bt&&(tt=bt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.R8UI),q===s.UNSIGNED_SHORT&&(tt=s.R16UI),q===s.UNSIGNED_INT&&(tt=s.R32UI),q===s.BYTE&&(tt=s.R8I),q===s.SHORT&&(tt=s.R16I),q===s.INT&&(tt=s.R32I)),S===s.RG&&(q===s.FLOAT&&(tt=s.RG32F),q===s.HALF_FLOAT&&(tt=s.RG16F),q===s.UNSIGNED_BYTE&&(tt=s.RG8),q===s.UNSIGNED_SHORT&&bt&&(tt=bt.RG16_EXT),q===s.SHORT&&bt&&(tt=bt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RG8UI),q===s.UNSIGNED_SHORT&&(tt=s.RG16UI),q===s.UNSIGNED_INT&&(tt=s.RG32UI),q===s.BYTE&&(tt=s.RG8I),q===s.SHORT&&(tt=s.RG16I),q===s.INT&&(tt=s.RG32I)),S===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),q===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),q===s.UNSIGNED_INT&&(tt=s.RGB32UI),q===s.BYTE&&(tt=s.RGB8I),q===s.SHORT&&(tt=s.RGB16I),q===s.INT&&(tt=s.RGB32I)),S===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),q===s.UNSIGNED_INT&&(tt=s.RGBA32UI),q===s.BYTE&&(tt=s.RGBA8I),q===s.SHORT&&(tt=s.RGBA16I),q===s.INT&&(tt=s.RGBA32I)),S===s.RGB&&(q===s.UNSIGNED_SHORT&&bt&&(tt=bt.RGB16_EXT),q===s.SHORT&&bt&&(tt=bt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(tt=s.R11F_G11F_B10F)),S===s.RGBA){const rt=_t?Nr:ue.getTransfer(pt);q===s.FLOAT&&(tt=s.RGBA32F),q===s.HALF_FLOAT&&(tt=s.RGBA16F),q===s.UNSIGNED_BYTE&&(tt=rt===Te?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&bt&&(tt=bt.RGBA16_EXT),q===s.SHORT&&bt&&(tt=bt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function C(R,S){let q;return R?S===null||S===ni||S===La?q=s.DEPTH24_STENCIL8:S===zn?q=s.DEPTH32F_STENCIL8:S===Pa&&(q=s.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ni||S===La?q=s.DEPTH_COMPONENT24:S===zn?q=s.DEPTH_COMPONENT32F:S===Pa&&(q=s.DEPTH_COMPONENT16),q}function y(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==on?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function w(R){const S=R.target;S.removeEventListener("dispose",w),E(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function x(R){const S=R.target;S.removeEventListener("dispose",x),L(S)}function E(R){const S=n.get(R);if(S.__webglInit===void 0)return;const q=R.source,at=f.get(q);if(at){const pt=at[S.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&P(R),Object.keys(at).length===0&&f.delete(q)}n.remove(R)}function P(R){const S=n.get(R);s.deleteTexture(S.__webglTexture);const q=R.source,at=f.get(q);delete at[S.__cacheKey],r.memory.textures--}function L(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(S.__webglFramebuffer[at]))for(let pt=0;pt<S.__webglFramebuffer[at].length;pt++)s.deleteFramebuffer(S.__webglFramebuffer[at][pt]);else s.deleteFramebuffer(S.__webglFramebuffer[at]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[at])}else{if(Array.isArray(S.__webglFramebuffer))for(let at=0;at<S.__webglFramebuffer.length;at++)s.deleteFramebuffer(S.__webglFramebuffer[at]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let at=0;at<S.__webglColorRenderbuffer.length;at++)S.__webglColorRenderbuffer[at]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[at]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const q=R.textures;for(let at=0,pt=q.length;at<pt;at++){const _t=n.get(q[at]);_t.__webglTexture&&(s.deleteTexture(_t.__webglTexture),r.memory.textures--),n.remove(q[at])}n.remove(R)}let F=0;function G(){F=0}function X(){return F}function O(R){F=R}function z(){const R=F;return R>=i.maxTextures&&Kt("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),F+=1,R}function k(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Y(R,S){const q=n.get(R);if(R.isVideoTexture&&de(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){const at=R.image;if(at===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(q,R,S);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+S)}function j(R,S){const q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){Nt(q,R,S);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+S)}function Q(R,S){const q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){Nt(q,R,S);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+S)}function et(R,S){const q=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&q.__version!==R.version){Ft(q,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+S)}const gt={[Ra]:s.REPEAT,[On]:s.CLAMP_TO_EDGE,[dl]:s.MIRRORED_REPEAT},ht={[en]:s.NEAREST,[mf]:s.NEAREST_MIPMAP_NEAREST,[qa]:s.NEAREST_MIPMAP_LINEAR,[on]:s.LINEAR,[co]:s.LINEAR_MIPMAP_NEAREST,[Ji]:s.LINEAR_MIPMAP_LINEAR},Ct={[vf]:s.NEVER,[bf]:s.ALWAYS,[_f]:s.LESS,[yc]:s.LEQUAL,[Mf]:s.EQUAL,[Sc]:s.GEQUAL,[yf]:s.GREATER,[Sf]:s.NOTEQUAL};function Ut(R,S){if(S.type===zn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===on||S.magFilter===co||S.magFilter===qa||S.magFilter===Ji||S.minFilter===on||S.minFilter===co||S.minFilter===qa||S.minFilter===Ji)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,gt[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,gt[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,gt[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ht[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ht[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===en||S.minFilter!==qa&&S.minFilter!==Ji||S.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $(R,S){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",w));const at=S.source;let pt=f.get(at);pt===void 0&&(pt={},f.set(at,pt));const _t=k(S);if(_t!==R.__cacheKey){pt[_t]===void 0&&(pt[_t]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,q=!0),pt[_t].usedTimes++;const bt=pt[R.__cacheKey];bt!==void 0&&(pt[R.__cacheKey].usedTimes--,bt.usedTimes===0&&P(S)),R.__cacheKey=_t,R.__webglTexture=pt[_t].texture}return q}function ut(R,S,q){return Math.floor(Math.floor(R/q)/S)}function ot(R,S,q,at){const _t=R.updateRanges;if(_t.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,q,at,S.data);else{_t.sort((Dt,yt)=>Dt.start-yt.start);let bt=0;for(let Dt=1;Dt<_t.length;Dt++){const yt=_t[bt],vt=_t[Dt],Jt=yt.start+yt.count,Qt=ut(vt.start,S.width,4),Bt=ut(yt.start,S.width,4);vt.start<=Jt+1&&Qt===Bt&&ut(vt.start+vt.count-1,S.width,4)===Qt?yt.count=Math.max(yt.count,vt.start+vt.count-yt.start):(++bt,_t[bt]=vt)}_t.length=bt+1;const tt=e.getParameter(s.UNPACK_ROW_LENGTH),rt=e.getParameter(s.UNPACK_SKIP_PIXELS),Tt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let Dt=0,yt=_t.length;Dt<yt;Dt++){const vt=_t[Dt],Jt=Math.floor(vt.start/4),Qt=Math.ceil(vt.count/4),Bt=Jt%S.width,V=Math.floor(Jt/S.width),Mt=Qt,nt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(s.UNPACK_SKIP_ROWS,V),e.texSubImage2D(s.TEXTURE_2D,0,Bt,V,Mt,nt,q,at,S.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,tt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt)}}function Nt(R,S,q){let at=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=s.TEXTURE_3D);const pt=$(R,S),_t=S.source;e.bindTexture(at,R.__webglTexture,s.TEXTURE0+q);const bt=n.get(_t);if(_t.version!==bt.__version||pt===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const nt=ue.getPrimaries(ue.workingColorSpace),It=S.colorSpace===pi?null:ue.getPrimaries(S.colorSpace),mt=S.colorSpace===pi||nt===It?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let rt=p(S.image,!1,i.maxTextureSize);rt=At(S,rt);const Tt=a.convert(S.format,S.colorSpace),Dt=a.convert(S.type);let yt=_(S.internalFormat,Tt,Dt,S.normalized,S.colorSpace,S.isVideoTexture);Ut(at,S);let vt;const Jt=S.mipmaps,Qt=S.isVideoTexture!==!0,Bt=bt.__version===void 0||pt===!0,V=_t.dataReady,Mt=y(S,rt);if(S.isDepthTexture)yt=C(S.format===ji,S.type),Bt&&(Qt?e.texStorage2D(s.TEXTURE_2D,1,yt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,yt,rt.width,rt.height,0,Tt,Dt,null));else if(S.isDataTexture)if(Jt.length>0){Qt&&Bt&&e.texStorage2D(s.TEXTURE_2D,Mt,yt,Jt[0].width,Jt[0].height);for(let nt=0,It=Jt.length;nt<It;nt++)vt=Jt[nt],Qt?V&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,vt.width,vt.height,Tt,Dt,vt.data):e.texImage2D(s.TEXTURE_2D,nt,yt,vt.width,vt.height,0,Tt,Dt,vt.data);S.generateMipmaps=!1}else Qt?(Bt&&e.texStorage2D(s.TEXTURE_2D,Mt,yt,rt.width,rt.height),V&&ot(S,rt,Tt,Dt)):e.texImage2D(s.TEXTURE_2D,0,yt,rt.width,rt.height,0,Tt,Dt,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Qt&&Bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,yt,Jt[0].width,Jt[0].height,rt.depth);for(let nt=0,It=Jt.length;nt<It;nt++)if(vt=Jt[nt],S.format!==Vn)if(Tt!==null)if(Qt){if(V)if(S.layerUpdates.size>0){const mt=Fh(vt.width,vt.height,S.format,S.type);for(const dt of S.layerUpdates){const Vt=vt.data.subarray(dt*mt/vt.data.BYTES_PER_ELEMENT,(dt+1)*mt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,dt,vt.width,vt.height,1,Tt,Vt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,vt.width,vt.height,rt.depth,Tt,vt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,yt,vt.width,vt.height,rt.depth,0,vt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?V&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,vt.width,vt.height,rt.depth,Tt,Dt,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,yt,vt.width,vt.height,rt.depth,0,Tt,Dt,vt.data)}else{Qt&&Bt&&e.texStorage2D(s.TEXTURE_2D,Mt,yt,Jt[0].width,Jt[0].height);for(let nt=0,It=Jt.length;nt<It;nt++)vt=Jt[nt],S.format!==Vn?Tt!==null?Qt?V&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,vt.width,vt.height,Tt,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,yt,vt.width,vt.height,0,vt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?V&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,vt.width,vt.height,Tt,Dt,vt.data):e.texImage2D(s.TEXTURE_2D,nt,yt,vt.width,vt.height,0,Tt,Dt,vt.data)}else if(S.isDataArrayTexture)if(Qt){if(Bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,yt,rt.width,rt.height,rt.depth),V)if(S.layerUpdates.size>0){const nt=Fh(rt.width,rt.height,S.format,S.type);for(const It of S.layerUpdates){const mt=rt.data.subarray(It*nt/rt.data.BYTES_PER_ELEMENT,(It+1)*nt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,It,rt.width,rt.height,1,Tt,Dt,mt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Tt,Dt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,yt,rt.width,rt.height,rt.depth,0,Tt,Dt,rt.data);else if(S.isData3DTexture)Qt?(Bt&&e.texStorage3D(s.TEXTURE_3D,Mt,yt,rt.width,rt.height,rt.depth),V&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Tt,Dt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,yt,rt.width,rt.height,rt.depth,0,Tt,Dt,rt.data);else if(S.isFramebufferTexture){if(Bt)if(Qt)e.texStorage2D(s.TEXTURE_2D,Mt,yt,rt.width,rt.height);else{let nt=rt.width,It=rt.height;for(let mt=0;mt<Mt;mt++)e.texImage2D(s.TEXTURE_2D,mt,yt,nt,It,0,Tt,Dt,null),nt>>=1,It>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){const nt=s.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),rt.parentNode!==nt){nt.appendChild(rt),u.add(S),nt.onpaint=te=>{const Ne=te.changedElements;for(const fe of u)Ne.includes(fe.image)&&(fe.needsUpdate=!0)},nt.requestPaint();return}const It=0,mt=s.RGBA,dt=s.RGBA,Vt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,It,mt,dt,Vt,rt),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Jt.length>0){if(Qt&&Bt){const nt=De(Jt[0]);e.texStorage2D(s.TEXTURE_2D,Mt,yt,nt.width,nt.height)}for(let nt=0,It=Jt.length;nt<It;nt++)vt=Jt[nt],Qt?V&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Tt,Dt,vt):e.texImage2D(s.TEXTURE_2D,nt,yt,Tt,Dt,vt);S.generateMipmaps=!1}else if(Qt){if(Bt){const nt=De(rt);e.texStorage2D(s.TEXTURE_2D,Mt,yt,nt.width,nt.height)}V&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,Dt,rt)}else e.texImage2D(s.TEXTURE_2D,0,yt,Tt,Dt,rt);m(S)&&v(at),bt.__version=_t.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ft(R,S,q){if(S.image.length!==6)return;const at=$(R,S),pt=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+q);const _t=n.get(pt);if(pt.version!==_t.__version||at===!0){e.activeTexture(s.TEXTURE0+q);const bt=ue.getPrimaries(ue.workingColorSpace),tt=S.colorSpace===pi?null:ue.getPrimaries(S.colorSpace),rt=S.colorSpace===pi||bt===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);const Tt=S.isCompressedTexture||S.image[0].isCompressedTexture,Dt=S.image[0]&&S.image[0].isDataTexture,yt=[];for(let dt=0;dt<6;dt++)!Tt&&!Dt?yt[dt]=p(S.image[dt],!0,i.maxCubemapSize):yt[dt]=Dt?S.image[dt].image:S.image[dt],yt[dt]=At(S,yt[dt]);const vt=yt[0],Jt=a.convert(S.format,S.colorSpace),Qt=a.convert(S.type),Bt=_(S.internalFormat,Jt,Qt,S.normalized,S.colorSpace),V=S.isVideoTexture!==!0,Mt=_t.__version===void 0||at===!0,nt=pt.dataReady;let It=y(S,vt);Ut(s.TEXTURE_CUBE_MAP,S);let mt;if(Tt){V&&Mt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,It,Bt,vt.width,vt.height);for(let dt=0;dt<6;dt++){mt=yt[dt].mipmaps;for(let Vt=0;Vt<mt.length;Vt++){const te=mt[Vt];S.format!==Vn?Jt!==null?V?nt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,0,0,te.width,te.height,Jt,te.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,Bt,te.width,te.height,0,te.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,0,0,te.width,te.height,Jt,Qt,te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,Bt,te.width,te.height,0,Jt,Qt,te.data)}}}else{if(mt=S.mipmaps,V&&Mt){mt.length>0&&It++;const dt=De(yt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,It,Bt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(Dt){V?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,yt[dt].width,yt[dt].height,Jt,Qt,yt[dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Bt,yt[dt].width,yt[dt].height,0,Jt,Qt,yt[dt].data);for(let Vt=0;Vt<mt.length;Vt++){const Ne=mt[Vt].image[dt].image;V?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,0,0,Ne.width,Ne.height,Jt,Qt,Ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,Bt,Ne.width,Ne.height,0,Jt,Qt,Ne.data)}}else{V?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Jt,Qt,yt[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Bt,Jt,Qt,yt[dt]);for(let Vt=0;Vt<mt.length;Vt++){const te=mt[Vt];V?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,0,0,Jt,Qt,te.image[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,Bt,Jt,Qt,te.image[dt])}}}m(S)&&v(s.TEXTURE_CUBE_MAP),_t.__version=pt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ot(R,S,q,at,pt,_t){const bt=a.convert(q.format,q.colorSpace),tt=a.convert(q.type),rt=_(q.internalFormat,bt,tt,q.normalized,q.colorSpace),Tt=n.get(S),Dt=n.get(q);if(Dt.__renderTarget=S,!Tt.__hasExternalTextures){const yt=Math.max(1,S.width>>_t),vt=Math.max(1,S.height>>_t);pt===s.TEXTURE_3D||pt===s.TEXTURE_2D_ARRAY?e.texImage3D(pt,_t,rt,yt,vt,S.depth,0,bt,tt,null):e.texImage2D(pt,_t,rt,yt,vt,0,bt,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),jt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,pt,Dt.__webglTexture,0,Fe(S)):(pt===s.TEXTURE_2D||pt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,pt,Dt.__webglTexture,_t),e.bindFramebuffer(s.FRAMEBUFFER,null)}function re(R,S,q){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){const at=S.depthTexture,pt=at&&at.isDepthTexture?at.type:null,_t=C(S.stencilBuffer,pt),bt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;jt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe(S),_t,S.width,S.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe(S),_t,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,_t,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,R)}else{const at=S.textures;for(let pt=0;pt<at.length;pt++){const _t=at[pt],bt=a.convert(_t.format,_t.colorSpace),tt=a.convert(_t.type),rt=_(_t.internalFormat,bt,tt,_t.normalized,_t.colorSpace);jt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe(S),rt,S.width,S.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe(S),rt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,rt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Wt(R,S,q){const at=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=n.get(S.depthTexture);if(pt.__renderTarget=S,(!pt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),at){if(pt.__webglInit===void 0&&(pt.__webglInit=!0,S.depthTexture.addEventListener("dispose",w)),pt.__webglTexture===void 0){pt.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),Ut(s.TEXTURE_CUBE_MAP,S.depthTexture);const Tt=a.convert(S.depthTexture.format),Dt=a.convert(S.depthTexture.type);let yt;S.depthTexture.format===yi?yt=s.DEPTH_COMPONENT24:S.depthTexture.format===ji&&(yt=s.DEPTH24_STENCIL8);for(let vt=0;vt<6;vt++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,yt,S.width,S.height,0,Tt,Dt,null)}}else Y(S.depthTexture,0);const _t=pt.__webglTexture,bt=Fe(S),tt=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,rt=S.depthTexture.format===ji?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===yi)jt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,tt,_t,0,bt):s.framebufferTexture2D(s.FRAMEBUFFER,rt,tt,_t,0);else if(S.depthTexture.format===ji)jt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,tt,_t,0,bt):s.framebufferTexture2D(s.FRAMEBUFFER,rt,tt,_t,0);else throw new Error("Unknown depthTexture format")}function se(R){const S=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const at=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){const pt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",pt)};at.addEventListener("dispose",pt),S.__depthDisposeCallback=pt}S.__boundDepthTexture=at}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let at=0;at<6;at++)Wt(S.__webglFramebuffer[at],R,at);else{const at=R.texture.mipmaps;at&&at.length>0?Wt(S.__webglFramebuffer[0],R,0):Wt(S.__webglFramebuffer,R,0)}else if(q){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=s.createRenderbuffer(),re(S.__webglDepthbuffer[at],R,!1);else{const pt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=S.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,_t)}}else{const at=R.texture.mipmaps;if(at&&at.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),re(S.__webglDepthbuffer,R,!1);else{const pt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,_t)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(R,S,q){const at=n.get(R);S!==void 0&&Ot(at.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&se(R)}function $t(R){const S=R.texture,q=n.get(R),at=n.get(S);R.addEventListener("dispose",x);const pt=R.textures,_t=R.isWebGLCubeRenderTarget===!0,bt=pt.length>1;if(bt||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=S.version,r.memory.textures++),_t){q.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[tt]=[];for(let rt=0;rt<S.mipmaps.length;rt++)q.__webglFramebuffer[tt][rt]=s.createFramebuffer()}else q.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let tt=0;tt<S.mipmaps.length;tt++)q.__webglFramebuffer[tt]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(bt)for(let tt=0,rt=pt.length;tt<rt;tt++){const Tt=n.get(pt[tt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&jt(R)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let tt=0;tt<pt.length;tt++){const rt=pt[tt];q.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[tt]);const Tt=a.convert(rt.format,rt.colorSpace),Dt=a.convert(rt.type),yt=_(rt.internalFormat,Tt,Dt,rt.normalized,rt.colorSpace,R.isXRRenderTarget===!0),vt=Fe(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,yt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,q.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),re(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_t){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),Ut(s.TEXTURE_CUBE_MAP,S);for(let tt=0;tt<6;tt++)if(S.mipmaps&&S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)Ot(q.__webglFramebuffer[tt][rt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,rt);else Ot(q.__webglFramebuffer[tt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);m(S)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let tt=0,rt=pt.length;tt<rt;tt++){const Tt=pt[tt],Dt=n.get(Tt);let yt=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(yt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(yt,Dt.__webglTexture),Ut(yt,Tt),Ot(q.__webglFramebuffer,R,Tt,s.COLOR_ATTACHMENT0+tt,yt,0),m(Tt)&&v(yt)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,at.__webglTexture),Ut(tt,S),S.mipmaps&&S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)Ot(q.__webglFramebuffer[rt],R,S,s.COLOR_ATTACHMENT0,tt,rt);else Ot(q.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,tt,0);m(S)&&v(tt),e.unbindTexture()}R.depthBuffer&&se(R)}function ye(R){const S=R.textures;for(let q=0,at=S.length;q<at;q++){const pt=S[q];if(m(pt)){const _t=b(R),bt=n.get(pt).__webglTexture;e.bindTexture(_t,bt),v(_t),e.unbindTexture()}}}const Se=[],xe=[];function H(R){if(R.samples>0){if(jt(R)===!1){const S=R.textures,q=R.width,at=R.height;let pt=s.COLOR_BUFFER_BIT;const _t=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(R),tt=S.length>1;if(tt)for(let Tt=0;Tt<S.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);const rt=R.texture.mipmaps;rt&&rt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Tt=0;Tt<S.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(pt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(pt|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[Tt]);const Dt=n.get(S[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Dt,0)}s.blitFramebuffer(0,0,q,at,0,0,q,at,pt,s.NEAREST),l===!0&&(Se.length=0,xe.length=0,Se.push(s.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Se.push(_t),xe.push(_t),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,xe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let Tt=0;Tt<S.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[Tt]);const Dt=n.get(S[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,Dt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Fe(R){return Math.min(i.maxSamples,R.samples)}function jt(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function de(R){const S=r.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function At(R,S){const q=R.colorSpace,at=R.format,pt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Fr&&q!==pi&&(ue.getTransfer(q)===Te?(at!==Vn||pt!==En)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",q)),S}function De(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=G,this.getTextureUnits=X,this.setTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=et,this.rebindTextures=Ht,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=jt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function fv(s,t){function e(n,i=pi){let a;const r=ue.getTransfer(i);if(n===En)return s.UNSIGNED_BYTE;if(n===mc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Au)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===wu)return s.BYTE;if(n===Eu)return s.SHORT;if(n===Pa)return s.UNSIGNED_SHORT;if(n===pc)return s.INT;if(n===ni)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===An)return s.HALF_FLOAT;if(n===Ru)return s.ALPHA;if(n===Pu)return s.RGB;if(n===Vn)return s.RGBA;if(n===yi)return s.DEPTH_COMPONENT;if(n===ji)return s.DEPTH_STENCIL;if(n===xc)return s.RED;if(n===vc)return s.RED_INTEGER;if(n===ss)return s.RG;if(n===_c)return s.RG_INTEGER;if(n===Mc)return s.RGBA_INTEGER;if(n===Tr||n===wr||n===Er||n===Ar)if(r===Te)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Tr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Tr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===fl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===vl||n===_l||n===Ml||n===yl||n===Ir||n===Sl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===xl||n===vl)return r===Te?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===_l)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ml)return a.COMPRESSED_R11_EAC;if(n===yl)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ir)return a.COMPRESSED_RG11_EAC;if(n===Sl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bl||n===Tl||n===wl||n===El||n===Al||n===Cl||n===Rl||n===Pl||n===Ll||n===Il||n===Dl||n===Ul||n===Fl||n===Nl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===bl)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===Ol||n===zl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Bl)return r===Te?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Gl||n===Dr||n===kl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Vl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===La?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`;class gv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Hu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $e({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new st(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xv extends as{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",p=new gv,m={},v=e.getContextAttributes();let b=null,_=null;const C=[],y=[],w=new Et;let x=null;const E=new xn;E.viewport=new ze;const P=new xn;P.viewport=new ze;const L=[E,P],F=new wp;let G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ut=C[$];return ut===void 0&&(ut=new vo,C[$]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function($){let ut=C[$];return ut===void 0&&(ut=new vo,C[$]=ut),ut.getGripSpace()},this.getHand=function($){let ut=C[$];return ut===void 0&&(ut=new vo,C[$]=ut),ut.getHandSpace()};function O($){const ut=y.indexOf($.inputSource);if(ut===-1)return;const ot=C[ut];ot!==void 0&&(ot.update($.inputSource,$.frame,c||r),ot.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",k);for(let $=0;$<C.length;$++){const ut=y[$];ut!==null&&(y[$]=null,C[$].disconnect(ut))}G=null,X=null,p.reset();for(const $ in m)delete m[$];t.setRenderTarget(b),f=null,d=null,u=null,i=null,_=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",z),i.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(w),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Nt=null,Ft=null;v.depth&&(Ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?ji:yi,Nt=v.stencil?La:ni);const Ot={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Ot),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Mn(d.textureWidth,d.textureHeight,{format:Vn,type:En,depthTexture:new Fs(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Mn(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Ut.setContext(i),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k($){for(let ut=0;ut<$.removed.length;ut++){const ot=$.removed[ut],Nt=y.indexOf(ot);Nt>=0&&(y[Nt]=null,C[Nt].disconnect(ot))}for(let ut=0;ut<$.added.length;ut++){const ot=$.added[ut];let Nt=y.indexOf(ot);if(Nt===-1){for(let Ot=0;Ot<C.length;Ot++)if(Ot>=y.length){y.push(ot),Nt=Ot;break}else if(y[Ot]===null){y[Ot]=ot,Nt=Ot;break}if(Nt===-1)break}const Ft=C[Nt];Ft&&Ft.connect(ot)}}const Y=new N,j=new N;function Q($,ut,ot){Y.setFromMatrixPosition(ut.matrixWorld),j.setFromMatrixPosition(ot.matrixWorld);const Nt=Y.distanceTo(j),Ft=ut.projectionMatrix.elements,Ot=ot.projectionMatrix.elements,re=Ft[14]/(Ft[10]-1),Wt=Ft[14]/(Ft[10]+1),se=(Ft[9]+1)/Ft[5],Ht=(Ft[9]-1)/Ft[5],$t=(Ft[8]-1)/Ft[0],ye=(Ot[8]+1)/Ot[0],Se=re*$t,xe=re*ye,H=Nt/(-$t+ye),Fe=H*-$t;if(ut.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Fe),$.translateZ(H),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ft[10]===-1)$.projectionMatrix.copy(ut.projectionMatrix),$.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const jt=re+H,de=Wt+H,At=Se-Fe,De=xe+(Nt-Fe),R=se*Wt/de*jt,S=Ht*Wt/de*jt;$.projectionMatrix.makePerspective(At,De,R,S,jt,de),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function et($,ut){ut===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ut.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ut=$.near,ot=$.far;p.texture!==null&&(p.depthNear>0&&(ut=p.depthNear),p.depthFar>0&&(ot=p.depthFar)),F.near=P.near=E.near=ut,F.far=P.far=E.far=ot,(G!==F.near||X!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,X=F.far),F.layers.mask=$.layers.mask|6,E.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;const Nt=$.parent,Ft=F.cameras;et(F,Nt);for(let Ot=0;Ot<Ft.length;Ot++)et(Ft[Ot],Nt);Ft.length===2?Q(F,E,P):F.projectionMatrix.copy(E.projectionMatrix),gt($,F,Nt)};function gt($,ut,ot){ot===null?$.matrix.copy(ut.matrixWorld):($.matrix.copy(ot.matrixWorld),$.matrix.invert(),$.matrix.multiply(ut.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ut.projectionMatrix),$.projectionMatrixInverse.copy(ut.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=zr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function($){return m[$]};let ht=null;function Ct($,ut){if(h=ut.getViewerPose(c||r),g=ut,h!==null){const ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Nt=!1;ot.length!==F.cameras.length&&(F.cameras.length=0,Nt=!0);for(let Wt=0;Wt<ot.length;Wt++){const se=ot[Wt];let Ht=null;if(f!==null)Ht=f.getViewport(se);else{const ye=u.getViewSubImage(d,se);Ht=ye.viewport,Wt===0&&(t.setRenderTargetTextures(_,ye.colorTexture,ye.depthStencilTexture),t.setRenderTarget(_))}let $t=L[Wt];$t===void 0&&($t=new xn,$t.layers.enable(Wt),$t.viewport=new ze,L[Wt]=$t),$t.matrix.fromArray(se.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(se.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Wt===0&&(F.matrix.copy($t.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Nt===!0&&F.cameras.push($t)}const Ft=i.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&M){u=n.getBinding();const Wt=u.getDepthInformation(ot[0]);Wt&&Wt.isValid&&Wt.texture&&p.init(Wt,i.renderState)}if(Ft&&Ft.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let Wt=0;Wt<ot.length;Wt++){const se=ot[Wt].camera;if(se){let Ht=m[se];Ht||(Ht=new Hu,m[se]=Ht);const $t=u.getCameraImage(se);Ht.sourceTexture=$t}}}}for(let ot=0;ot<C.length;ot++){const Nt=y[ot],Ft=C[ot];Nt!==null&&Ft!==void 0&&Ft.update(Nt,ut,c||r)}ht&&ht($,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}const Ut=new Ju;Ut.setAnimationLoop(Ct),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}}const vv=new ge,sd=new ie;sd.set(-1,0,0,0,1,0,0,0,1);function _v(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Yu(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(p,m):m.isMeshLambertMaterial?(a(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(p,m),u(p,m)):m.isMeshPhongMaterial?(a(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(a(p,m),g(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),M(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===dn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===dn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),b=v.envMap,_=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(sd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Mv(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){const _=b.program;n.uniformBlockBinding(v,_)}function c(v,b){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",p));const C=b.program;n.updateUBOMapping(v,C);const y=t.render.frame;a[v.id]!==y&&(d(v),a[v.id]=y)}function h(v){const b=u();v.__bindingPointIndex=b;const _=s.createBuffer(),C=v.__size,y=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,C,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,_),_}function u(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return me("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const b=i[v.id],_=v.uniforms,C=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let y=0,w=_.length;y<w;y++){const x=Array.isArray(_[y])?_[y]:[_[y]];for(let E=0,P=x.length;E<P;E++){const L=x[E];if(f(L,y,E,C)===!0){const F=L.__offset,G=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let O=0;O<G.length;O++){const z=G[O],k=M(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,F+X,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):ArrayBuffer.isView(z)?L.__data.set(new z.constructor(z.buffer,z.byteOffset,L.__data.length)):(z.toArray(L.__data,X),X+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,b,_,C){const y=v.value,w=b+"_"+_;if(C[w]===void 0)return typeof y=="number"||typeof y=="boolean"?C[w]=y:ArrayBuffer.isView(y)?C[w]=y.slice():C[w]=y.clone(),!0;{const x=C[w];if(typeof y=="number"||typeof y=="boolean"){if(x!==y)return C[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(x.equals(y)===!1)return x.copy(y),!0}}return!1}function g(v){const b=v.uniforms;let _=0;const C=16;for(let w=0,x=b.length;w<x;w++){const E=Array.isArray(b[w])?b[w]:[b[w]];for(let P=0,L=E.length;P<L;P++){const F=E[P],G=Array.isArray(F.value)?F.value:[F.value];for(let X=0,O=G.length;X<O;X++){const z=G[X],k=M(z),Y=_%C,j=Y%k.boundary,Q=Y+j;_+=j,Q!==0&&C-Q<k.storage&&(_+=C-Q),F.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=k.storage}}}const y=_%C;return y>0&&(_+=C-y),v.__size=_,v.__cache={},this}function M(v){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),b}function p(v){const b=v.target;b.removeEventListener("dispose",p);const _=r.indexOf(b.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete a[b.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);r=[],i={},a={}}return{bind:l,update:c,dispose:m}}const yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let $n=null;function Sv(){return $n===null&&($n=new Vu(yv,16,16,ss,An),$n.name="DFG_LUT",$n.minFilter=on,$n.magFilter=on,$n.wrapS=On,$n.wrapT=On,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}class bv{constructor(t={}){const{canvas:e=wf(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=En}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const M=f,p=new Set([Mc,_c,vc]),m=new Set([En,ni,Pa,La,mc,gc]),v=new Uint32Array(4),b=new Int32Array(4),_=new N;let C=null,y=null;const w=[],x=[];let E=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let L=!1,F=null;this._outputColorSpace=Ye;let G=0,X=0,O=null,z=-1,k=null;const Y=new ze,j=new ze;let Q=null;const et=new qt(0);let gt=0,ht=e.width,Ct=e.height,Ut=1,$=null,ut=null;const ot=new ze(0,0,ht,Ct),Nt=new ze(0,0,ht,Ct);let Ft=!1;const Ot=new wc;let re=!1,Wt=!1;const se=new ge,Ht=new N,$t=new ze,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Se=!1;function xe(){return O===null?Ut:1}let H=n;function Fe(A,D){return e.getContext(A,D)}try{const A={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rc}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",te,!1),H===null){const D="webgl2";if(H=Fe(D,A),H===null)throw Fe(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw me("WebGLRenderer: "+A.message),A}let jt,de,At,De,R,S,q,at,pt,_t,bt,tt,rt,Tt,Dt,yt,vt,Jt,Qt,Bt,V,Mt,nt;function It(){jt=new Sg(H),jt.init(),V=new fv(H,jt),de=new pg(H,jt,t,V),At=new uv(H,jt),de.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),De=new wg(H),R=new Jx,S=new dv(H,jt,At,R,de,V,De),q=new yg(P),at=new Rp(H),Mt=new dg(H,at),pt=new bg(H,at,De,Mt),_t=new Ag(H,pt,at,Mt,De),Jt=new Eg(H,de,S),Dt=new mg(R),bt=new Kx(P,q,jt,de,Mt,Dt),tt=new _v(P,R),rt=new Qx,Tt=new av(jt),vt=new ug(P,q,At,_t,g,l),yt=new hv(P,_t,de),nt=new Mv(H,De,de,At),Qt=new fg(H,jt,De),Bt=new Tg(H,jt,De),De.programs=bt.programs,P.capabilities=de,P.extensions=jt,P.properties=R,P.renderLists=rt,P.shadowMap=yt,P.state=At,P.info=De}It(),M!==En&&(E=new Rg(M,e.width,e.height,i,a));const mt=new xv(P,H);this.xr=mt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const A=jt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=jt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ut},this.setPixelRatio=function(A){A!==void 0&&(Ut=A,this.setSize(ht,Ct,!1))},this.getSize=function(A){return A.set(ht,Ct)},this.setSize=function(A,D,B=!0){if(mt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=A,Ct=D,e.width=Math.floor(A*Ut),e.height=Math.floor(D*Ut),B===!0&&(e.style.width=A+"px",e.style.height=D+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,A,D)},this.getDrawingBufferSize=function(A){return A.set(ht*Ut,Ct*Ut).floor()},this.setDrawingBufferSize=function(A,D,B){ht=A,Ct=D,Ut=B,e.width=Math.floor(A*B),e.height=Math.floor(D*B),this.setViewport(0,0,A,D)},this.setEffects=function(A){if(M===En){me("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let D=0;D<A.length;D++)if(A[D].isOutputPass===!0){Kt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(ot)},this.setViewport=function(A,D,B,U){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,D,B,U),At.viewport(Y.copy(ot).multiplyScalar(Ut).round())},this.getScissor=function(A){return A.copy(Nt)},this.setScissor=function(A,D,B,U){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,D,B,U),At.scissor(j.copy(Nt).multiplyScalar(Ut).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(A){At.setScissorTest(Ft=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){ut=A},this.getClearColor=function(A){return A.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(A=!0,D=!0,B=!0){let U=0;if(A){let I=!1;if(O!==null){const J=O.texture.format;I=p.has(J)}if(I){const J=O.texture.type,W=m.has(J),Z=vt.getClearColor(),it=vt.getClearAlpha(),K=Z.r,lt=Z.g,St=Z.b;W?(v[0]=K,v[1]=lt,v[2]=St,v[3]=it,H.clearBufferuiv(H.COLOR,0,v)):(b[0]=K,b[1]=lt,b[2]=St,b[3]=it,H.clearBufferiv(H.COLOR,0,b))}else U|=H.COLOR_BUFFER_BIT}D&&(U|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),B&&(U|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&H.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",te,!1),vt.dispose(),rt.dispose(),Tt.dispose(),R.dispose(),q.dispose(),_t.dispose(),Mt.dispose(),nt.dispose(),bt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Ce),mt.removeEventListener("sessionend",za),ii.stop()};function dt(A){A.preventDefault(),Or("WebGLRenderer: Context Lost."),L=!0}function Vt(){Or("WebGLRenderer: Context Restored."),L=!1;const A=De.autoReset,D=yt.enabled,B=yt.autoUpdate,U=yt.needsUpdate,I=yt.type;It(),De.autoReset=A,yt.enabled=D,yt.autoUpdate=B,yt.needsUpdate=U,yt.type=I}function te(A){me("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ne(A){const D=A.target;D.removeEventListener("dispose",Ne),fe(D)}function fe(A){sn(A),R.remove(A)}function sn(A){const D=R.get(A).programs;D!==void 0&&(D.forEach(function(B){bt.releaseProgram(B)}),A.isShaderMaterial&&bt.releaseShaderCache(A))}this.renderBufferDirect=function(A,D,B,U,I,J){D===null&&(D=ye);const W=I.isMesh&&I.matrixWorld.determinant()<0,Z=ka(A,D,B,U,I);At.setMaterial(U,W);let it=B.index,K=1;if(U.wireframe===!0){if(it=pt.getWireframeAttribute(B),it===void 0)return;K=2}const lt=B.drawRange,St=B.attributes.position;let ft=lt.start*K,zt=(lt.start+lt.count)*K;J!==null&&(ft=Math.max(ft,J.start*K),zt=Math.min(zt,(J.start+J.count)*K)),it!==null?(ft=Math.max(ft,0),zt=Math.min(zt,it.count)):St!=null&&(ft=Math.max(ft,0),zt=Math.min(zt,St.count));const Yt=zt-ft;if(Yt<0||Yt===1/0)return;Mt.setup(I,U,Z,B,it);let kt,Zt=Qt;if(it!==null&&(kt=at.get(it),Zt=Bt,Zt.setIndex(kt)),I.isMesh)U.wireframe===!0?(At.setLineWidth(U.wireframeLinewidth*xe()),Zt.setMode(H.LINES)):Zt.setMode(H.TRIANGLES);else if(I.isLine){let pe=U.linewidth;pe===void 0&&(pe=1),At.setLineWidth(pe*xe()),I.isLineSegments?Zt.setMode(H.LINES):I.isLineLoop?Zt.setMode(H.LINE_LOOP):Zt.setMode(H.LINE_STRIP)}else I.isPoints?Zt.setMode(H.POINTS):I.isSprite&&Zt.setMode(H.TRIANGLES);if(I.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const pe=I._multiDrawStarts,wt=I._multiDrawCounts,le=I._multiDrawCount,Lt=it?at.get(it).bytesPerElement:1,ve=R.get(U).currentProgram.getUniforms();for(let Be=0;Be<le;Be++)ve.setValue(H,"_gl_DrawID",Be),Zt.render(pe[Be]/Lt,wt[Be])}else if(I.isInstancedMesh)Zt.renderInstances(ft,Yt,I.count);else if(B.isInstancedBufferGeometry){const pe=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,wt=Math.min(B.instanceCount,pe);Zt.renderInstances(ft,Yt,wt)}else Zt.render(ft,Yt)};function Qe(A,D,B){A.transparent===!0&&A.side===Jn&&A.forceSinglePass===!1?(A.side=dn,A.needsUpdate=!0,Xn(A,D,B),A.side=Mi,A.needsUpdate=!0,Xn(A,D,B),A.side=Jn):Xn(A,D,B)}this.compile=function(A,D,B=null){B===null&&(B=A),y=Tt.get(B),y.init(D),x.push(y),B.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(y.pushLight(I),I.castShadow&&y.pushShadow(I))}),A!==B&&A.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(y.pushLight(I),I.castShadow&&y.pushShadow(I))}),y.setupLights();const U=new Set;return A.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const J=I.material;if(J)if(Array.isArray(J))for(let W=0;W<J.length;W++){const Z=J[W];Qe(Z,B,I),U.add(Z)}else Qe(J,B,I),U.add(J)}),y=x.pop(),U},this.compileAsync=function(A,D,B=null){const U=this.compile(A,D,B);return new Promise(I=>{function J(){if(U.forEach(function(W){R.get(W).currentProgram.isReady()&&U.delete(W)}),U.size===0){I(A);return}setTimeout(J,10)}jt.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let bi=null;function Hn(A){bi&&bi(A)}function Ce(){ii.stop()}function za(){ii.start()}const ii=new Ju;ii.setAnimationLoop(Hn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(A){bi=A,mt.setAnimationLoop(A),A===null?ii.stop():ii.start()},mt.addEventListener("sessionstart",Ce),mt.addEventListener("sessionend",za),this.render=function(A,D){if(D!==void 0&&D.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(A,D);const B=mt.enabled===!0&&mt.isPresenting===!0,U=E!==null&&(O===null||B)&&E.begin(P,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(D),D=mt.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,D,O),y=Tt.get(A,x.length),y.init(D),y.state.textureUnits=S.getTextureUnits(),x.push(y),se.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Ot.setFromProjectionMatrix(se,Qn,D.reversedDepth),Wt=this.localClippingEnabled,re=Dt.init(this.clippingPlanes,Wt),C=rt.get(A,w.length),C.init(),w.push(C),mt.enabled===!0&&mt.isPresenting===!0){const W=P.xr.getDepthSensingMesh();W!==null&&yn(W,D,-1/0,P.sortObjects)}yn(A,D,0,P.sortObjects),C.finish(),P.sortObjects===!0&&C.sort($,ut),Se=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Se&&vt.addToRenderList(C,A),this.info.render.frame++,re===!0&&Dt.beginShadows();const I=y.state.shadowsArray;if(yt.render(I,A,D),re===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(U&&E.hasRenderPass())===!1){const W=C.opaque,Z=C.transmissive;if(y.setupLights(),D.isArrayCamera){const it=D.cameras;if(Z.length>0)for(let K=0,lt=it.length;K<lt;K++){const St=it[K];Ti(W,Z,A,St)}Se&&vt.render(A);for(let K=0,lt=it.length;K<lt;K++){const St=it[K];Va(C,A,St,St.viewport)}}else Z.length>0&&Ti(W,Z,A,D),Se&&vt.render(A),Va(C,A,D)}O!==null&&X===0&&(S.updateMultisampleRenderTarget(O),S.updateRenderTargetMipmap(O)),U&&E.end(P),A.isScene===!0&&A.onAfterRender(P,A,D),Mt.resetDefaultState(),z=-1,k=null,x.pop(),x.length>0?(y=x[x.length-1],S.setTextureUnits(y.state.textureUnits),re===!0&&Dt.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,w.pop(),w.length>0?C=w[w.length-1]:C=null,F!==null&&F.renderEnd()};function yn(A,D,B,U){if(A.visible===!1)return;if(A.layers.test(D.layers)){if(A.isGroup)B=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(D);else if(A.isLightProbeGrid)y.pushLightProbeGrid(A);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ot.intersectsSprite(A)){U&&$t.setFromMatrixPosition(A.matrixWorld).applyMatrix4(se);const W=_t.update(A),Z=A.material;Z.visible&&C.push(A,W,Z,B,$t.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ot.intersectsObject(A))){const W=_t.update(A),Z=A.material;if(U&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$t.copy(A.boundingSphere.center)):(W.boundingSphere===null&&W.computeBoundingSphere(),$t.copy(W.boundingSphere.center)),$t.applyMatrix4(A.matrixWorld).applyMatrix4(se)),Array.isArray(Z)){const it=W.groups;for(let K=0,lt=it.length;K<lt;K++){const St=it[K],ft=Z[St.materialIndex];ft&&ft.visible&&C.push(A,W,ft,B,$t.z,St)}}else Z.visible&&C.push(A,W,Z,B,$t.z,null)}}const J=A.children;for(let W=0,Z=J.length;W<Z;W++)yn(J[W],D,B,U)}function Va(A,D,B,U){const{opaque:I,transmissive:J,transparent:W}=A;y.setupLightsView(B),re===!0&&Dt.setGlobalState(P.clippingPlanes,B),U&&At.viewport(Y.copy(U)),I.length>0&&Wn(I,D,B),J.length>0&&Wn(J,D,B),W.length>0&&Wn(W,D,B),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Ti(A,D,B,U){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[U.id]===void 0){const ft=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[U.id]=new Mn(1,1,{generateMipmaps:!0,type:ft?An:En,minFilter:Ji,samples:Math.max(4,de.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace})}const J=y.state.transmissionRenderTarget[U.id],W=U.viewport||Y;J.setSize(W.z*P.transmissionResolutionScale,W.w*P.transmissionResolutionScale);const Z=P.getRenderTarget(),it=P.getActiveCubeFace(),K=P.getActiveMipmapLevel();P.setRenderTarget(J),P.getClearColor(et),gt=P.getClearAlpha(),gt<1&&P.setClearColor(16777215,.5),P.clear(),Se&&vt.render(B);const lt=P.toneMapping;P.toneMapping=ei;const St=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),y.setupLightsView(U),re===!0&&Dt.setGlobalState(P.clippingPlanes,U),Wn(A,B,U),S.updateMultisampleRenderTarget(J),S.updateRenderTargetMipmap(J),jt.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let zt=0,Yt=D.length;zt<Yt;zt++){const kt=D[zt],{object:Zt,geometry:pe,material:wt,group:le}=kt;if(wt.side===Jn&&Zt.layers.test(U.layers)){const Lt=wt.side;wt.side=dn,wt.needsUpdate=!0,si(Zt,B,U,pe,wt,le),wt.side=Lt,wt.needsUpdate=!0,ft=!0}}ft===!0&&(S.updateMultisampleRenderTarget(J),S.updateRenderTargetMipmap(J))}P.setRenderTarget(Z,it,K),P.setClearColor(et,gt),St!==void 0&&(U.viewport=St),P.toneMapping=lt}function Wn(A,D,B){const U=D.isScene===!0?D.overrideMaterial:null;for(let I=0,J=A.length;I<J;I++){const W=A[I],{object:Z,geometry:it,group:K}=W;let lt=W.material;lt.allowOverride===!0&&U!==null&&(lt=U),Z.layers.test(B.layers)&&si(Z,D,B,it,lt,K)}}function si(A,D,B,U,I,J){A.onBeforeRender(P,D,B,U,I,J),A.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),I.onBeforeRender(P,D,B,U,A,J),I.transparent===!0&&I.side===Jn&&I.forceSinglePass===!1?(I.side=dn,I.needsUpdate=!0,P.renderBufferDirect(B,D,U,I,A,J),I.side=Mi,I.needsUpdate=!0,P.renderBufferDirect(B,D,U,I,A,J),I.side=Jn):P.renderBufferDirect(B,D,U,I,A,J),A.onAfterRender(P,D,B,U,I,J)}function Xn(A,D,B){D.isScene!==!0&&(D=ye);const U=R.get(A),I=y.state.lights,J=y.state.shadowsArray,W=I.state.version,Z=bt.getParameters(A,I.state,J,D,B,y.state.lightProbeGridArray),it=bt.getProgramCacheKey(Z);let K=U.programs;U.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?D.environment:null,U.fog=D.fog;const lt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;U.envMap=q.get(A.envMap||U.environment,lt),U.envMapRotation=U.environment!==null&&A.envMap===null?D.environmentRotation:A.envMapRotation,K===void 0&&(A.addEventListener("dispose",Ne),K=new Map,U.programs=K);let St=K.get(it);if(St!==void 0){if(U.currentProgram===St&&U.lightsStateVersion===W)return ls(A,Z),St}else Z.uniforms=bt.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,B,Z),A.onBeforeCompile(Z,P),St=bt.acquireProgram(Z,it),K.set(it,St),U.uniforms=Z.uniforms;const ft=U.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ft.clippingPlanes=Dt.uniform),ls(A,Z),U.needsLights=Wa(A),U.lightsStateVersion=W,U.needsLights&&(ft.ambientLightColor.value=I.state.ambient,ft.lightProbe.value=I.state.probe,ft.directionalLights.value=I.state.directional,ft.directionalLightShadows.value=I.state.directionalShadow,ft.spotLights.value=I.state.spot,ft.spotLightShadows.value=I.state.spotShadow,ft.rectAreaLights.value=I.state.rectArea,ft.ltc_1.value=I.state.rectAreaLTC1,ft.ltc_2.value=I.state.rectAreaLTC2,ft.pointLights.value=I.state.point,ft.pointLightShadows.value=I.state.pointShadow,ft.hemisphereLights.value=I.state.hemi,ft.directionalShadowMatrix.value=I.state.directionalShadowMatrix,ft.spotLightMatrix.value=I.state.spotLightMatrix,ft.spotLightMap.value=I.state.spotLightMap,ft.pointShadowMatrix.value=I.state.pointShadowMatrix),U.lightProbeGrid=y.state.lightProbeGridArray.length>0,U.currentProgram=St,U.uniformsList=null,St}function wi(A){if(A.uniformsList===null){const D=A.currentProgram.getUniforms();A.uniformsList=Rr.seqWithValue(D.seq,A.uniforms)}return A.uniformsList}function ls(A,D){const B=R.get(A);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function Ga(A,D){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;_.setFromMatrixPosition(D.matrixWorld);for(let B=0,U=A.length;B<U;B++){const I=A[B];if(I.texture!==null&&I.boundingBox.containsPoint(_))return I}return null}function ka(A,D,B,U,I){D.isScene!==!0&&(D=ye),S.resetTextureUnits();const J=D.fog,W=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?D.environment:null,Z=O===null?P.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ue.workingColorSpace,it=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,K=q.get(U.envMap||W,it),lt=U.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,St=!!B.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),ft=!!B.morphAttributes.position,zt=!!B.morphAttributes.normal,Yt=!!B.morphAttributes.color;let kt=ei;U.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(kt=P.toneMapping);const Zt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pe=Zt!==void 0?Zt.length:0,wt=R.get(U),le=y.state.lights;if(re===!0&&(Wt===!0||A!==k)){const Ee=A===k&&U.id===z;Dt.setState(U,A,Ee)}let Lt=!1;U.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==le.state.version||wt.outputColorSpace!==Z||I.isBatchedMesh&&wt.batching===!1||!I.isBatchedMesh&&wt.batching===!0||I.isBatchedMesh&&wt.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&wt.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&wt.instancing===!1||!I.isInstancedMesh&&wt.instancing===!0||I.isSkinnedMesh&&wt.skinning===!1||!I.isSkinnedMesh&&wt.skinning===!0||I.isInstancedMesh&&wt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&wt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&wt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&wt.instancingMorph===!1&&I.morphTexture!==null||wt.envMap!==K||U.fog===!0&&wt.fog!==J||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Dt.numPlanes||wt.numIntersection!==Dt.numIntersection)||wt.vertexAlphas!==lt||wt.vertexTangents!==St||wt.morphTargets!==ft||wt.morphNormals!==zt||wt.morphColors!==Yt||wt.toneMapping!==kt||wt.morphTargetsCount!==pe||!!wt.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(Lt=!0):(Lt=!0,wt.__version=U.version);let ve=wt.currentProgram;Lt===!0&&(ve=Xn(U,D,I),F&&U.isNodeMaterial&&F.onUpdateProgram(U,ve,wt));let Be=!1,Sn=!1,bn=!1;const be=ve.getUniforms(),Ue=wt.uniforms;if(At.useProgram(ve.program)&&(Be=!0,Sn=!0,bn=!0),U.id!==z&&(z=U.id,Sn=!0),wt.needsLights){const Ee=Ga(y.state.lightProbeGridArray,I);wt.lightProbeGrid!==Ee&&(wt.lightProbeGrid=Ee,Sn=!0)}if(Be||k!==A){At.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),be.setValue(H,"projectionMatrix",A.projectionMatrix),be.setValue(H,"viewMatrix",A.matrixWorldInverse);const Cn=be.map.cameraPosition;Cn!==void 0&&Cn.setValue(H,Ht.setFromMatrixPosition(A.matrixWorld)),de.logarithmicDepthBuffer&&be.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&be.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,Sn=!0,bn=!0)}if(wt.needsLights&&(le.state.directionalShadowMap.length>0&&be.setValue(H,"directionalShadowMap",le.state.directionalShadowMap,S),le.state.spotShadowMap.length>0&&be.setValue(H,"spotShadowMap",le.state.spotShadowMap,S),le.state.pointShadowMap.length>0&&be.setValue(H,"pointShadowMap",le.state.pointShadowMap,S)),I.isSkinnedMesh){be.setOptional(H,I,"bindMatrix"),be.setOptional(H,I,"bindMatrixInverse");const Ee=I.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),be.setValue(H,"boneTexture",Ee.boneTexture,S))}I.isBatchedMesh&&(be.setOptional(H,I,"batchingTexture"),be.setValue(H,"batchingTexture",I._matricesTexture,S),be.setOptional(H,I,"batchingIdTexture"),be.setValue(H,"batchingIdTexture",I._indirectTexture,S),be.setOptional(H,I,"batchingColorTexture"),I._colorsTexture!==null&&be.setValue(H,"batchingColorTexture",I._colorsTexture,S));const Dn=B.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Jt.update(I,B,ve),(Sn||wt.receiveShadow!==I.receiveShadow)&&(wt.receiveShadow=I.receiveShadow,be.setValue(H,"receiveShadow",I.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&D.environment!==null&&(Ue.envMapIntensity.value=D.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=Sv()),Sn){if(be.setValue(H,"toneMappingExposure",P.toneMappingExposure),wt.needsLights&&Ha(Ue,bn),J&&U.fog===!0&&tt.refreshFogUniforms(Ue,J),tt.refreshMaterialUniforms(Ue,U,Ut,Ct,y.state.transmissionRenderTarget[A.id]),wt.needsLights&&wt.lightProbeGrid){const Ee=wt.lightProbeGrid;Ue.probesSH.value=Ee.texture,Ue.probesMin.value.copy(Ee.boundingBox.min),Ue.probesMax.value.copy(Ee.boundingBox.max),Ue.probesResolution.value.copy(Ee.resolution)}Rr.upload(H,wi(wt),Ue,S)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Rr.upload(H,wi(wt),Ue,S),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&be.setValue(H,"center",I.center),be.setValue(H,"modelViewMatrix",I.modelViewMatrix),be.setValue(H,"normalMatrix",I.normalMatrix),be.setValue(H,"modelMatrix",I.matrixWorld),U.uniformsGroups!==void 0){const Ee=U.uniformsGroups;for(let Cn=0,qn=Ee.length;Cn<qn;Cn++){const ai=Ee[Cn];nt.update(ai,ve),nt.bind(ai,ve)}}return ve}function Ha(A,D){A.ambientLightColor.needsUpdate=D,A.lightProbe.needsUpdate=D,A.directionalLights.needsUpdate=D,A.directionalLightShadows.needsUpdate=D,A.pointLights.needsUpdate=D,A.pointLightShadows.needsUpdate=D,A.spotLights.needsUpdate=D,A.spotLightShadows.needsUpdate=D,A.rectAreaLights.needsUpdate=D,A.hemisphereLights.needsUpdate=D}function Wa(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,D,B){const U=R.get(A);U.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),R.get(A.texture).__webglTexture=D,R.get(A.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:B,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,D){const B=R.get(A);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0};const $s=H.createFramebuffer();this.setRenderTarget=function(A,D=0,B=0){O=A,G=D,X=B;let U=null,I=!1,J=!1;if(A){const Z=R.get(A);if(Z.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(H.FRAMEBUFFER,Z.__webglFramebuffer),Y.copy(A.viewport),j.copy(A.scissor),Q=A.scissorTest,At.viewport(Y),At.scissor(j),At.setScissorTest(Q),z=-1;return}else if(Z.__webglFramebuffer===void 0)S.setupRenderTarget(A);else if(Z.__hasExternalTextures)S.rebindTextures(A,R.get(A.texture).__webglTexture,R.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const lt=A.depthTexture;if(Z.__boundDepthTexture!==lt){if(lt!==null&&R.has(lt)&&(A.width!==lt.image.width||A.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(A)}}const it=A.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(J=!0);const K=R.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(K[D])?U=K[D][B]:U=K[D],I=!0):A.samples>0&&S.useMultisampledRTT(A)===!1?U=R.get(A).__webglMultisampledFramebuffer:Array.isArray(K)?U=K[B]:U=K,Y.copy(A.viewport),j.copy(A.scissor),Q=A.scissorTest}else Y.copy(ot).multiplyScalar(Ut).floor(),j.copy(Nt).multiplyScalar(Ut).floor(),Q=Ft;if(B!==0&&(U=$s),At.bindFramebuffer(H.FRAMEBUFFER,U)&&At.drawBuffers(A,U),At.viewport(Y),At.scissor(j),At.setScissorTest(Q),I){const Z=R.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+D,Z.__webglTexture,B)}else if(J){const Z=D;for(let it=0;it<A.textures.length;it++){const K=R.get(A.textures[it]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+it,K.__webglTexture,B,Z)}}else if(A!==null&&B!==0){const Z=R.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Z.__webglTexture,B)}z=-1},this.readRenderTargetPixels=function(A,D,B,U,I,J,W,Z=0){if(!(A&&A.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=R.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&W!==void 0&&(it=it[W]),it){At.bindFramebuffer(H.FRAMEBUFFER,it);try{const K=A.textures[Z],lt=K.format,St=K.type;if(A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Z),!de.textureFormatReadable(lt)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(St)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=A.width-U&&B>=0&&B<=A.height-I&&H.readPixels(D,B,U,I,V.convert(lt),V.convert(St),J)}finally{const K=O!==null?R.get(O).__webglFramebuffer:null;At.bindFramebuffer(H.FRAMEBUFFER,K)}}},this.readRenderTargetPixelsAsync=async function(A,D,B,U,I,J,W,Z=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=R.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&W!==void 0&&(it=it[W]),it)if(D>=0&&D<=A.width-U&&B>=0&&B<=A.height-I){At.bindFramebuffer(H.FRAMEBUFFER,it);const K=A.textures[Z],lt=K.format,St=K.type;if(A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Z),!de.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ft),H.bufferData(H.PIXEL_PACK_BUFFER,J.byteLength,H.STREAM_READ),H.readPixels(D,B,U,I,V.convert(lt),V.convert(St),0);const zt=O!==null?R.get(O).__webglFramebuffer:null;At.bindFramebuffer(H.FRAMEBUFFER,zt);const Yt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ef(H,Yt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ft),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,J),H.deleteBuffer(ft),H.deleteSync(Yt),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,D=null,B=0){const U=Math.pow(2,-B),I=Math.floor(A.image.width*U),J=Math.floor(A.image.height*U),W=D!==null?D.x:0,Z=D!==null?D.y:0;S.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,B,0,0,W,Z,I,J),At.unbindTexture()};const Xa=H.createFramebuffer(),Zs=H.createFramebuffer();this.copyTextureToTexture=function(A,D,B=null,U=null,I=0,J=0){let W,Z,it,K,lt,St,ft,zt,Yt;const kt=A.isCompressedTexture?A.mipmaps[J]:A.image;if(B!==null)W=B.max.x-B.min.x,Z=B.max.y-B.min.y,it=B.isBox3?B.max.z-B.min.z:1,K=B.min.x,lt=B.min.y,St=B.isBox3?B.min.z:0;else{const Ue=Math.pow(2,-I);W=Math.floor(kt.width*Ue),Z=Math.floor(kt.height*Ue),A.isDataArrayTexture?it=kt.depth:A.isData3DTexture?it=Math.floor(kt.depth*Ue):it=1,K=0,lt=0,St=0}U!==null?(ft=U.x,zt=U.y,Yt=U.z):(ft=0,zt=0,Yt=0);const Zt=V.convert(D.format),pe=V.convert(D.type);let wt;D.isData3DTexture?(S.setTexture3D(D,0),wt=H.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(S.setTexture2DArray(D,0),wt=H.TEXTURE_2D_ARRAY):(S.setTexture2D(D,0),wt=H.TEXTURE_2D),At.activeTexture(H.TEXTURE0),At.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,D.flipY),At.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),At.pixelStorei(H.UNPACK_ALIGNMENT,D.unpackAlignment);const le=At.getParameter(H.UNPACK_ROW_LENGTH),Lt=At.getParameter(H.UNPACK_IMAGE_HEIGHT),ve=At.getParameter(H.UNPACK_SKIP_PIXELS),Be=At.getParameter(H.UNPACK_SKIP_ROWS),Sn=At.getParameter(H.UNPACK_SKIP_IMAGES);At.pixelStorei(H.UNPACK_ROW_LENGTH,kt.width),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,kt.height),At.pixelStorei(H.UNPACK_SKIP_PIXELS,K),At.pixelStorei(H.UNPACK_SKIP_ROWS,lt),At.pixelStorei(H.UNPACK_SKIP_IMAGES,St);const bn=A.isDataArrayTexture||A.isData3DTexture,be=D.isDataArrayTexture||D.isData3DTexture;if(A.isDepthTexture){const Ue=R.get(A),Dn=R.get(D),Ee=R.get(Ue.__renderTarget),Cn=R.get(Dn.__renderTarget);At.bindFramebuffer(H.READ_FRAMEBUFFER,Ee.__webglFramebuffer),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let qn=0;qn<it;qn++)bn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,R.get(A).__webglTexture,I,St+qn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,R.get(D).__webglTexture,J,Yt+qn)),H.blitFramebuffer(K,lt,W,Z,ft,zt,W,Z,H.DEPTH_BUFFER_BIT,H.NEAREST);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(I!==0||A.isRenderTargetTexture||R.has(A)){const Ue=R.get(A),Dn=R.get(D);At.bindFramebuffer(H.READ_FRAMEBUFFER,Xa),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,Zs);for(let Ee=0;Ee<it;Ee++)bn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.__webglTexture,I,St+Ee):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ue.__webglTexture,I),be?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Dn.__webglTexture,J,Yt+Ee):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Dn.__webglTexture,J),I!==0?H.blitFramebuffer(K,lt,W,Z,ft,zt,W,Z,H.COLOR_BUFFER_BIT,H.NEAREST):be?H.copyTexSubImage3D(wt,J,ft,zt,Yt+Ee,K,lt,W,Z):H.copyTexSubImage2D(wt,J,ft,zt,K,lt,W,Z);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else be?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(wt,J,ft,zt,Yt,W,Z,it,Zt,pe,kt.data):D.isCompressedArrayTexture?H.compressedTexSubImage3D(wt,J,ft,zt,Yt,W,Z,it,Zt,kt.data):H.texSubImage3D(wt,J,ft,zt,Yt,W,Z,it,Zt,pe,kt):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,J,ft,zt,W,Z,Zt,pe,kt.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,J,ft,zt,kt.width,kt.height,Zt,kt.data):H.texSubImage2D(H.TEXTURE_2D,J,ft,zt,W,Z,Zt,pe,kt);At.pixelStorei(H.UNPACK_ROW_LENGTH,le),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Lt),At.pixelStorei(H.UNPACK_SKIP_PIXELS,ve),At.pixelStorei(H.UNPACK_SKIP_ROWS,Be),At.pixelStorei(H.UNPACK_SKIP_IMAGES,Sn),J===0&&D.generateMipmaps&&H.generateMipmap(wt),At.unbindTexture()},this.initRenderTarget=function(A){R.get(A).__webglFramebuffer===void 0&&S.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?S.setTextureCube(A,0):A.isData3DTexture?S.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?S.setTexture2DArray(A,0):S.setTexture2D(A,0),At.unbindTexture()},this.resetState=function(){G=0,X=0,O=null,At.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const Pr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Hs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Tv=new Uc(-1,1,1,-1,0,1);class wv extends qe{constructor(){super(),this.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Re([0,2,0,0,2,0],2))}}const Ev=new wv;class Fc{constructor(t){this._mesh=new st(Ev,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Tv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ad extends Hs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof $e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Da.clone(t.uniforms),this.material=new $e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Fc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class su extends Hs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class Av extends Hs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Cv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Et);this._width=n.width,this._height=n.height,e=new Mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ad(Pr),this.copyPass.material.blending=ti,this.timer=new Ep}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}su!==void 0&&(r instanceof su?n=!0:r instanceof Av&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Rv extends Hs{constructor(t,e,n=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const Pv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Bs extends Hs{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new qt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Mn(a,r,{type:An}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Mn(a,r,{type:An});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Mn(a,r,{type:An});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}const o=Pv;this.highPassUniforms=Da.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $e({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Et(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Da.clone(Pr.uniforms),this.blendMaterial=new $e({uniforms:this.copyUniforms,vertexShader:Pr.vertexShader,fragmentShader:Pr.fragmentShader,premultipliedAlpha:!0,blending:mi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qt,this._oldClearAlpha=1,this._basic=new Bn,this._fsQuad=new Fc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Et(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Bs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Bs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new $e({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new $e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Bs.BlurDirectionX=new Et(1,0);Bs.BlurDirectionY=new Et(0,1);const Lv={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Et(1/1024,1/512)}},vertexShader:`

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

		}`},Mr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Iv extends Hs{constructor(){super(),this.isOutputPass=!0,this.uniforms=Da.clone(Mr.uniforms),this.material=new $u({name:Mr.name,uniforms:this.uniforms,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader}),this._fsQuad=new Fc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===Te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===jr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===uc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Dv extends Fu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new Xt;t.deleteAttribute("uv");const e=new _e({side:dn}),n=new _e,i=new Dc(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const a=new st(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new Gu(t,n,6),o=new Ge;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);const l=new st(t,Cs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new st(t,Cs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new st(t,Cs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new st(t,Cs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const d=new st(t,Cs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new st(t,Cs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Cs(s){return new xp({color:0,emissive:16777215,emissiveIntensity:s})}function mn(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function je(s,t){const e=mn(t),n=s-1,i=new Float32Array(s*s);for(let a=0;a<i.length;a++)i[a]=e();return(a,r,o=5,l=4)=>{let c=0,h=.5,u=0,d=l;for(let f=0;f<o;f++){let g=a*d,M=r*d;g-=Math.floor(g/s)*s,M-=Math.floor(M/s)*s;const p=g|0,m=M|0,v=g-p,b=M-m,_=v*v*(3-2*v),C=b*b*(3-2*b),y=p&n,w=(m&n)*s,x=p+1&n,E=(m+1&n)*s,P=i[w+y],L=i[w+x],F=i[E+y],G=i[E+x];c+=((P+(L-P)*_)*(1-C)+(F+(G-F)*_)*C)*h,u+=h,h*=.5,d*=2}return c/u}}function fn(s,t,e=5,n=4,i=1,a=1,r=0,o=0){const l=new Float32Array(s*s),c=1/s;for(let h=0;h<s;h++){const u=h*c*a+o,d=h*s;for(let f=0;f<s;f++)l[d+f]=t(f*c*i+r,u,e,n)}return l}function he(s,t=!0,e=1,n=1){const i=new zi(s);return i.wrapS=Ra,i.wrapT=Ra,i.repeat.set(e,n),i.anisotropy=8,i.colorSpace=t?Ye:pi,i.needsUpdate=!0,i}function Vi(s,t=2.6){const e=s.width,n=s.height,a=s.getContext("2d").getImageData(0,0,e,n).data,r=document.createElement("canvas");r.width=e,r.height=n;const o=r.getContext("2d"),l=o.createImageData(e,n),c=l.data,h=t/255;for(let u=0;u<n;u++){const d=(u===0?n-1:u-1)*e,f=u*e,g=(u===n-1?0:u+1)*e;for(let M=0;M<e;M++){const p=M===0?e-1:M-1,m=M===e-1?0:M+1,v=a[d+p<<2],b=a[d+M<<2],_=a[d+m<<2],C=a[f+p<<2],y=a[f+m<<2],w=a[g+p<<2],x=a[g+M<<2],E=a[g+m<<2];let P=-(_+2*y+E-(v+2*C+w))*h,L=(w+2*x+E-(v+2*b+_))*h;const F=1/Math.sqrt(P*P+L*L+1);P*=F,L*=F;const G=f+M<<2;c[G]=P*127.5+127.5|0,c[G+1]=L*127.5+127.5|0,c[G+2]=F*127.5+127.5|0,c[G+3]=255}}return o.putImageData(l,0,0),r}function Nc(s,t,e,n,i,a,r=.55){const o=(l,c,h,u,d,f,g)=>{const p=Math.max(8,Math.floor(u/2.6)),m=[];let v=l,b=c,_=h,C=(i()-.5)*.08;for(let y=0;y<=p;y++){const w=y/p;m.push({x:v,y:b,w:Math.max(.25,d*Math.pow(1-w,1.35)),t:w}),C+=(i()-.5)*.05,C*=.92;const x=i()<.045?(i()-.5)*.72:(i()-.5)*.22;_+=C+x,v+=Math.cos(_)*(2.6*(.75+i()*.55)),b+=Math.sin(_)*(2.6*(.75+i()*.55)),g===0&&w>.16&&w<.72&&i()<.018&&o(v,b,_+(i()<.5?1:-1)*(.35+i()*.55),u*(.25+i()*.3),Math.max(.45,d*(1-w)*.72),f*.78,1)}s.save(),s.lineCap="round",s.lineJoin="round";for(let y=0;y<m.length-1;y++){const w=m[y],x=m[y+1],E=Math.sin((1-w.t)*Math.PI*.5);s.strokeStyle=`rgba(18, 17, 15, ${(.22*E).toFixed(3)})`,s.lineWidth=w.w*2.2+.6,s.beginPath(),s.moveTo(w.x,w.y),s.lineTo(x.x,x.y),s.stroke()}s.restore(),s.save(),s.lineCap="round",s.lineJoin="round";for(let y=0;y<m.length-1;y++){const w=m[y],x=m[y+1],E=Math.pow(1-w.t,.7),P=.65+.35*Math.sin(y*.7+g*3);s.strokeStyle=`rgba(26, 24, 20, ${(f*E*P).toFixed(3)})`,s.lineWidth=w.w,s.beginPath(),s.moveTo(w.x,w.y),s.lineTo(x.x,x.y),s.stroke()}s.restore(),t.save(),t.lineCap="round",t.lineJoin="round";for(let y=0;y<m.length-1;y++){const w=m[y],x=m[y+1],E=1-w.t;t.strokeStyle=`rgba(18, 18, 18, ${(.72*E).toFixed(3)})`,t.lineWidth=Math.max(.5,w.w*1.05),t.beginPath(),t.moveTo(w.x,w.y),t.lineTo(x.x,x.y),t.stroke()}t.restore()};for(let l=0;l<a;l++){const c=l%3,h=c===0?i()<.5?512:8:i()*e,u=c===1?i()<.5?512:8:i()*n*.85,d=c===0?(h<e*.5?0:Math.PI)+(i()-.5)*1.1:Math.PI*.5+(i()-.5)*1.2;o(h,u,d,120+i()*210,1.35+i()*1.25,.36+i()*r,0)}}function Le(s,t,e,n,i,a,r,o,l,c=1){s.save();for(let h=0;h<i;h++){const u=n()*t,d=n()*e,f=18+n()*(t*.12),g=(24+n()*(e*.2))*c,M=Math.max(f,g),p=s.createRadialGradient(u,d,2,u,d,M);p.addColorStop(0,`rgba(${a},${r},${o},${(.14+n()*l).toFixed(3)})`),p.addColorStop(.58,`rgba(${a},${r},${o},${(n()*l*.42).toFixed(3)})`),p.addColorStop(1,`rgba(${a},${r},${o},0)`),s.fillStyle=p,s.save(),s.translate(u,d),s.scale(f/M,g/M),s.beginPath(),s.arc(0,0,M,0,Math.PI*2),s.fill(),s.restore()}s.restore()}function pn(s,t,e,n){const i=e|0,a=n|0,r=e-i,o=n-a,l=t-1,c=i+1&l,h=(a+1&l)*t,u=(a&l)*t,d=s[u+(i&l)],f=s[u+c],g=s[h+(i&l)],M=s[h+c];return d+(f-d)*r+(g+(M-g)*r-(d+(f-d)*r))*o}const qo=new Map;function Xe(s,t){return qo.has(s)||qo.set(s,t()),qo.get(s)}function Bc(){return Xe("walls",Uv)}function Uv(){const t=mn(4041),e=je(128,1337),n=je(128,9913),i=je(64,3307),a=fn(256,e,5,4),r=fn(256,n,4,16),o=fn(256,i,4,5,1,1,.17,.09),l=document.createElement("canvas"),c=document.createElement("canvas"),h=document.createElement("canvas");l.width=c.width=h.width=1024,l.height=c.height=h.height=1024;const u=l.getContext("2d"),d=c.getContext("2d"),f=h.getContext("2d"),g=u.createImageData(1024,1024),M=d.createImageData(1024,1024),p=f.createImageData(1024,1024);for(let O=0;O<1024;O++){const z=O/1024,k=z>.565,Y=z>.548&&z<=.565,j=z>.92,Q=O*.25;for(let et=0;et<1024;et++){const gt=et*.25,ht=pn(a,256,gt,Q),Ct=pn(r,256,gt,Q),Ut=pn(o,256,gt,Q),$=Math.sin(et*12.9898+O*78.233)*43758.5453%1,ut=($-Math.floor($))*2-1,ot=(O*1024+et)*4,Nt=.72+.36*ht;let Ft=(44+ht*24+Ct*14+ut*4)*Nt,Ot=(44+ht*23+Ct*13+ut*4)*Nt,re=(41+ht*20+Ct*11+ut*3)*Nt,Wt=132+ht*72+Ct*36+ut*10,se=218+ht*24-Ct*14;if(Y)Ut>.32&&(Ft=30+Ct*12+ut*3,Ot=29+Ct*11+ut*3,re=26+Ct*10+ut*2,Wt=158+Ct*22,se=165+Ct*34);else if(k&&!j){const jt=Ut,de=jt>=.34&&jt<.375;jt<.34||z>.85&&ht<.56?(Ft*=.68,Ot*=.68,re*=.7,Wt=90+Ct*42+ut*12,se=238):(Ft=(36+ht*18+Ct*10+ut*3)*Nt,Ot=(42+ht*19+Ct*11+ut*3)*Nt,re=(36+ht*15+Ct*9+ut*2)*Nt,Wt=178+Ct*22+ut*4,se=128+ht*48+(jt<.42?32:0),de&&(Ft+=13,Ot+=12,re+=10,Wt+=26))}else j&&(Ft*=.55,Ot*=.54,re*=.52,se=232);const Ht=Math.min(1,z/.2),$t=Math.min(1,(1-z)/.24),ye=.42+.58*Math.min(Ht,$t);Ft*=ye,Ot*=ye,re*=ye;const Se=Math.min(et%512,512-et%512),xe=Math.min(O%512,512-O%512);if(Se<6||z<.55&&xe<4){const jt=Math.min(Se/6,xe/4),de=.42+.58*jt;Ft*=de,Ot*=de,re*=de,Wt*=.35+.65*jt,se=244}g.data[ot]=Math.max(0,Math.min(255,Ft)),g.data[ot+1]=Math.max(0,Math.min(255,Ot)),g.data[ot+2]=Math.max(0,Math.min(255,re)),g.data[ot+3]=255;const H=Math.max(0,Math.min(255,Wt));M.data[ot]=M.data[ot+1]=M.data[ot+2]=H,M.data[ot+3]=255;const Fe=Math.max(0,Math.min(255,se));p.data[ot]=p.data[ot+1]=p.data[ot+2]=Fe,p.data[ot+3]=255}}u.putImageData(g,0,0),d.putImageData(M,0,0),f.putImageData(p,0,0);const m=[[128,190],[384,190],[640,190],[896,190],[128,440],[384,440],[640,440],[896,440],[128,720],[384,720],[640,720],[896,720],[256,315],[768,315],[256,865],[768,865]];for(let O=0;O<m.length;O++){const[z,k]=m[O],Y=t()*Math.PI,j=O%3===0,Q=u.createRadialGradient(z,k,3,z,k,19);Q.addColorStop(0,"rgba(58, 30, 16, 0.58)"),Q.addColorStop(.55,"rgba(66, 36, 18, 0.24)"),Q.addColorStop(1,"rgba(66, 36, 18, 0)"),u.fillStyle=Q,u.beginPath(),u.arc(z,k,19,0,Math.PI*2),u.fill();const et=u.createLinearGradient(0,k+4,0,k+58+t()*34);et.addColorStop(0,"rgba(62, 32, 16, 0.42)"),et.addColorStop(1,"rgba(62, 32, 16, 0)"),u.fillStyle=et,u.fillRect(z-2.5,k+4,5,58+t()*34),u.fillStyle="rgba(10, 9, 8, 0.72)",u.beginPath(),u.arc(z+1.5,k+2.2,9.5,0,Math.PI*2),u.fill();const gt=u.createLinearGradient(z-8,k-8,z+8,k+8);if(gt.addColorStop(0,"#3e3b36"),gt.addColorStop(.5,"#2b2925"),gt.addColorStop(1,"#1a1917"),u.fillStyle=gt,u.beginPath(),u.arc(z,k,8.8,0,Math.PI*2),u.fill(),f.fillStyle="rgb(188, 188, 188)",f.beginPath(),f.arc(z,k,8.8,0,Math.PI*2),f.fill(),d.fillStyle="rgb(200, 200, 200)",d.beginPath(),d.arc(z,k,9,0,Math.PI*2),d.fill(),u.save(),u.translate(z,k),u.rotate(Y),d.save(),d.translate(z,k),d.rotate(Y),j){u.fillStyle="#383530",u.beginPath();for(let ht=0;ht<6;ht++){const Ct=ht/6*Math.PI*2;ht===0?u.moveTo(Math.cos(Ct)*5.8,Math.sin(Ct)*5.8):u.lineTo(Math.cos(Ct)*5.8,Math.sin(Ct)*5.8)}u.closePath(),u.fill(),u.strokeStyle="rgba(18, 16, 14, 0.75)",u.lineWidth=1,u.stroke(),d.fillStyle="rgb(225, 225, 225)",d.beginPath();for(let ht=0;ht<6;ht++){const Ct=ht/6*Math.PI*2;ht===0?d.moveTo(Math.cos(Ct)*5.8,Math.sin(Ct)*5.8):d.lineTo(Math.cos(Ct)*5.8,Math.sin(Ct)*5.8)}d.closePath(),d.fill()}else{const ht=u.createRadialGradient(-1.5,-1.5,.5,0,0,6);ht.addColorStop(0,"#4a4741"),ht.addColorStop(1,"#201e1c"),u.fillStyle=ht,u.beginPath(),u.arc(0,0,5.8,0,Math.PI*2),u.fill(),d.fillStyle="rgb(222, 222, 222)",d.beginPath(),d.arc(0,0,5.8,0,Math.PI*2),d.fill(),u.fillStyle="rgba(14, 13, 12, 0.9)",d.fillStyle="rgb(28, 28, 28)",u.fillRect(-4.6,-1,9.2,2),d.fillRect(-4.6,-1,9.2,2),O%2===0&&(u.fillRect(-1,-4.6,2,9.2),d.fillRect(-1,-4.6,2,9.2))}u.restore(),d.restore()}Le(u,1024,1024,t,24,22,20,17,.32,1.5),Le(u,1024,1024,t,14,68,38,18,.22,1.7),Le(u,1024,1024,t,12,28,38,25,.24,1.2),Le(u,1024,1024,t,10,132,128,118,.13,1.3),Le(f,1024,1024,t,16,48,48,48,.42,1.4),Nc(u,d,1024,1024,t,3,.46);const v=Vi(c,3.1),b=new _e({map:he(l,!0,1,1),normalMap:he(v,!1,1,1),normalScale:new Et(1.05,1.05),roughnessMap:he(h,!1,1,1),roughness:.94,metalness:.04}),_=document.createElement("canvas");_.width=_.height=1024;const C=_.getContext("2d");C.drawImage(l,0,0);const y=document.createElement("canvas");y.width=y.height=1024;const w=y.getContext("2d");w.save(),w.translate(1024*.5,1024*.36),w.rotate(-.022),w.fillStyle="rgba(148, 132, 92, 0.72)",w.font='bold 112px "Courier New", Consolas, monospace',w.textAlign="center",w.textBaseline="middle",w.fillText("Б-4",0,-18),w.fillStyle="rgba(132, 122, 102, 0.65)",w.font='bold 38px "Courier New", Consolas, monospace',w.fillText("сек. II",0,56),w.fillStyle="rgba(118, 52, 42, 0.58)",w.fillRect(-130,22,260,7),w.globalCompositeOperation="destination-out",w.fillStyle="rgba(0,0,0,1)",w.fillRect(-122,-78,8,140),w.fillRect(-52,-78,7,140),w.fillRect(36,-78,8,140),w.fillRect(102,-78,6,140),w.fillRect(-170,-24,340,5);for(let O=0;O<650;O++){const z=(t()-.5)*340,k=(t()-.5)*180,Y=1+t()*5.5;w.globalAlpha=.25+t()*.65,w.beginPath(),w.arc(z,k,Y,0,Math.PI*2),w.fill()}w.restore(),w.save();for(const O of[-88,-14,62]){const z=w.createLinearGradient(0,378.88,0,491.52);z.addColorStop(0,"rgba(130, 114, 78, 0.32)"),z.addColorStop(1,"rgba(130, 114, 78, 0)"),w.fillStyle=z,w.fillRect(1024*.5+O,1024*.37,3+t()*4,1024*.11)}w.restore(),C.save(),C.globalAlpha=.54,C.drawImage(y,0,0),C.restore(),Le(C,1024,1024,t,8,22,20,17,.28,1.4);const x=new _e({map:he(_,!0,1,1),normalMap:b.normalMap,normalScale:b.normalScale,roughnessMap:b.roughnessMap,roughness:.94,metalness:.04}),E=document.createElement("canvas");E.width=E.height=1024;const P=E.getContext("2d");P.save(),P.translate(1024,0),P.scale(-1,1),P.drawImage(l,0,0),P.restore(),Le(P,1024,1024,t,18,28,30,26,.34,1.3),Le(P,1024,1024,t,10,20,18,16,.32,1.6);const L=new _e({map:he(E,!0,1,1),normalMap:b.normalMap,normalScale:b.normalScale,roughnessMap:b.roughnessMap,roughness:.94,metalness:.04}),F=document.createElement("canvas");F.width=F.height=1024;const G=F.getContext("2d");G.drawImage(l,0,0),G.fillStyle="rgba(30, 34, 29, 0.82)",G.fillRect(0,1024*.568,1024,1024*.35),Le(G,1024,1024,t,24,34,38,32,.28,1.4),Le(G,1024,1024,t,14,16,15,13,.36,1.2);const X=new _e({map:he(F,!0,1,1),normalMap:b.normalMap,normalScale:b.normalScale,roughnessMap:b.roughnessMap,roughness:.94,metalness:.04});return{wallMat:b,wallAltMat:L,wallCleanMat:X,wallStencilMat:x}}function rd(){return Xe("floor",Fv)}function Fv(){const t=mn(7719),e=je(128,2203),n=je(128,5501),i=fn(256,e,5,4),a=fn(256,n,4,18),r=fn(256,e,4,4,.85,.85,.4,.2),o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");o.width=l.width=c.width=1024,o.height=l.height=c.height=1024;const h=o.getContext("2d"),u=l.getContext("2d"),d=c.getContext("2d"),f=h.createImageData(1024,1024),g=u.createImageData(1024,1024),M=d.createImageData(1024,1024),p=256;for(let v=0;v<1024;v++){const b=v/p|0,_=v%p,C=Math.min(_,p-_),y=v*.25;for(let w=0;w<1024;w++){const x=w*.25,E=pn(i,256,x,y),P=pn(a,256,x,y),L=pn(r,256,x,y),F=Math.sin(w*19.19+v*47.73)*28411.13%1,G=(F-Math.floor(F))*2-1,O=((w/p|0)*17+b*31)%21-10,z=w%p,k=Math.min(z,p-z,C),Y=k<7,j=k>=7&&k<13,Q=(v*1024+w)*4;let et=56+E*30+P*18+O*1.15+G*4,gt=55+E*28+P*16+O*.95+G*4,ht=50+E*24+P*14+O*.75+G*3,Ct=162+E*48+P*32+G*9,Ut=152+E*64-P*22;if(L<.36){const $=(.36-L)/.36;et*=1-$*.36,gt*=1-$*.34,ht*=1-$*.32,Ut=24+(1-$)*95}if(j){const $=(k-7)/6;Ct*=.65+.35*$,et*=.82+.18*$,gt*=.82+.18*$,ht*=.82+.18*$}Y&&(et=18+P*18,gt=17+P*16,ht=15+P*14,Ct=26+P*24,Ut=242),f.data[Q]=Math.max(0,Math.min(255,et)),f.data[Q+1]=Math.max(0,Math.min(255,gt)),f.data[Q+2]=Math.max(0,Math.min(255,ht)),f.data[Q+3]=255,g.data[Q]=g.data[Q+1]=g.data[Q+2]=Math.max(0,Math.min(255,Ct)),g.data[Q+3]=255,M.data[Q]=M.data[Q+1]=M.data[Q+2]=Math.max(0,Math.min(255,Ut)),M.data[Q+3]=255}}h.putImageData(f,0,0),u.putImageData(g,0,0),d.putImageData(M,0,0);for(let v=0;v<420;v++){const b=t()*1024,_=t()*1024,C=1+t()*3.2,y=35+Math.floor(t()*55);h.fillStyle=`rgb(${y},${y-2},${y-5})`,h.beginPath(),h.arc(b,_,C,0,Math.PI*2),h.fill(),u.fillStyle="rgb(245,245,245)",u.beginPath(),u.arc(b,_,C,0,Math.PI*2),u.fill()}Le(h,1024,1024,t,22,18,16,14,.36,.9),Le(h,1024,1024,t,10,64,34,18,.24,1),Nc(h,u,1024,1024,t,4,.44);const m=Vi(l,3.3);return new _e({map:he(o,!0,1,1),normalMap:he(m,!1,1,1),normalScale:new Et(1,1),roughnessMap:he(c,!1,1,1),roughness:.88,metalness:.16})}function od(){return Xe("ceiling",Nv)}function Nv(){const t=mn(9081),e=je(128,6103),n=je(128,1117),i=fn(128,e,4,4),a=fn(128,n,4,18),r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas");r.width=o.width=l.width=512,r.height=o.height=l.height=512;const c=r.getContext("2d"),h=o.getContext("2d"),u=l.getContext("2d"),d=c.createImageData(512,512),f=h.createImageData(512,512),g=u.createImageData(512,512),M=128;for(let p=0;p<512;p++){const m=p%M,v=p*.25,b=p/M|0;for(let _=0;_<512;_++){const C=_%M,y=_*.25,w=_/M|0,x=pn(i,128,y,v),E=pn(a,128,y,v),P=Math.sin(_*17.3+p*53.7)*24113.19%1,L=(P-Math.floor(P))*2-1,F=(w*13+b*29)%15-7,G=Math.min(C,M-C,m,M-m),X=G<5,O=G>=5&&G<8,z=(p*512+_)*4,k=L>.62?-14:0;let Y=46+x*24+E*14+F+k,j=45+x*22+E*13+F+k,Q=41+x*19+E*11+F*.8+k,et=152+E*42+k*3,gt=228+x*20;O?(Y*=.72,j*=.72,Q*=.72,et=92):X&&(Y=26+E*10,j=26+E*9,Q=24+E*9,et=180,gt=212+E*18),d.data[z]=Math.max(0,Math.min(255,Y)),d.data[z+1]=Math.max(0,Math.min(255,j)),d.data[z+2]=Math.max(0,Math.min(255,Q)),d.data[z+3]=255,f.data[z]=f.data[z+1]=f.data[z+2]=Math.max(0,Math.min(255,et)),f.data[z+3]=255,g.data[z]=g.data[z+1]=g.data[z+2]=Math.max(0,Math.min(255,gt)),g.data[z+3]=255}}c.putImageData(d,0,0),h.putImageData(f,0,0),u.putImageData(g,0,0);for(let p=0;p<8;p++){const m=t()*512,v=t()*512,b=28+t()*68,_=c.createRadialGradient(m,v,6,m,v,b);_.addColorStop(0,"rgba(34, 24, 14, 0.36)"),_.addColorStop(.75,"rgba(54, 38, 22, 0.24)"),_.addColorStop(.92,"rgba(66, 48, 28, 0.38)"),_.addColorStop(1,"rgba(66, 48, 28, 0)"),c.fillStyle=_,c.beginPath(),c.arc(m,v,b,0,Math.PI*2),c.fill()}return Le(c,512,512,t,18,14,13,12,.38,1),Nc(c,h,512,512,t,2,.36),new _e({map:he(r,!0,1,1),normalMap:he(Vi(o,2.5),!1,1,1),normalScale:new Et(.95,.95),roughnessMap:he(l,!1,1,1),roughness:.94,metalness:.04,envMapIntensity:.14})}function ld(){return Xe("lampHousing",()=>{const e=mn(4813),n=je(64,4801),i=fn(128,n,4,5),a=document.createElement("canvas"),r=document.createElement("canvas"),o=document.createElement("canvas");a.width=r.width=o.width=512,a.height=r.height=o.height=256;const l=a.getContext("2d"),c=r.getContext("2d"),h=o.getContext("2d"),u=l.createImageData(512,256),d=c.createImageData(512,256),f=h.createImageData(512,256);for(let g=0;g<256;g++){const M=g/256*128,p=g/256,m=Math.max(0,1-Math.min(p,1-p)/.18);for(let v=0;v<512;v++){const b=v/512*128,_=pn(i,128,b,M),C=v/512,y=Math.max(0,1-Math.min(C,1-C)/.22),w=_+m*.4>.78;let x=64+_*24-y*26,E=65+_*23-y*28,P=60+_*20-y*28,L=160+_*35,F=110+_*48+y*65;w&&(x=66+_*28,E=34+_*16,P=20+_*10,L=120+_*30,F=215);const G=(g*512+v)*4;u.data[G]=Math.max(0,Math.min(255,x)),u.data[G+1]=Math.max(0,Math.min(255,E)),u.data[G+2]=Math.max(0,Math.min(255,P)),u.data[G+3]=255,d.data[G]=d.data[G+1]=d.data[G+2]=Math.min(255,L),d.data[G+3]=255,f.data[G]=f.data[G+1]=f.data[G+2]=Math.min(255,F),f.data[G+3]=255}}l.putImageData(u,0,0),c.putImageData(d,0,0),h.putImageData(f,0,0),l.fillStyle="rgba(12, 11, 10, 0.8)",c.fillStyle="rgb(20, 20, 20)";for(let g=0;g<6;g++)l.fillRect(60+g*22,256*.2,8,256*.22),c.fillRect(60+g*22,256*.2,8,256*.22),l.fillRect(332+g*22,256*.2,8,256*.22),c.fillRect(332+g*22,256*.2,8,256*.22);return Le(l,512,256,e,10,18,16,13,.34,1),new _e({map:he(a,!0,1,1),normalMap:he(Vi(r,2.2),!1,1,1),normalScale:new Et(.85,.85),roughnessMap:he(o,!1,1,1),roughness:.65,metalness:.72})})}function Bv(s){return new $e({uniforms:{uColor:{value:new qt(s)},uPower:{value:1},uTime:{value:0},uPhase:{value:Math.random()*50}},vertexShader:`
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
    `})}function Lr(s=[68,66,62]){const t=`metal_${s.join("_")}`;return Xe(t,()=>{const e=Xe("metal_base_textures",()=>Ov());return new _e({map:e.map,normalMap:e.normalMap,normalScale:new Et(.45,.45),roughnessMap:e.roughnessMap,metalnessMap:e.metalnessMap,roughness:.9,metalness:.62,envMapIntensity:.25,color:new qt(s[0]/72,s[1]/70,s[2]/65)})})}function Ov(){const t=mn(3191),e=je(64,4447),n=je(64,7211),i=je(64,9127),a=[62,60,56],r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");r.width=o.width=l.width=c.width=512,r.height=o.height=l.height=c.height=512;const h=r.getContext("2d"),u=o.getContext("2d"),d=l.getContext("2d"),f=c.getContext("2d"),g=h.createImageData(512,512),M=u.createImageData(512,512),p=d.createImageData(512,512),m=f.createImageData(512,512),v=fn(128,e,5,3),b=fn(128,n,4,9),_=fn(128,i,3,6);for(let C=0;C<512;C++){const y=C*.25;for(let w=0;w<512;w++){const x=w*.25,E=pn(v,128,x,y),P=pn(b,128,x,y),L=pn(_,128,x,y),F=(C*512+w)*4,G=E+(P-.5)*.14-.6,X=G>0?Math.min(1,G/.24):0,O=X>.2?Math.max(0,(L-.44)*1.1)*X:0,z=1-O*.26,k=(a[0]*(.8+E*.28+P*.08)+X*24)*z,Y=(a[1]*(.8+E*.28+P*.08)+X*6)*z,j=(a[2]*(.8+E*.28+P*.07)-X*8)*z,Q=148+(P-.5)*14-X*34-O*22,et=112+P*28+X*96,gt=186-X*124;g.data[F]=Math.max(0,Math.min(255,k)),g.data[F+1]=Math.max(0,Math.min(255,Y)),g.data[F+2]=Math.max(0,Math.min(255,j)),g.data[F+3]=255;const ht=Math.max(0,Math.min(255,Q));M.data[F]=M.data[F+1]=M.data[F+2]=ht,M.data[F+3]=255;const Ct=Math.max(0,Math.min(255,et));p.data[F]=p.data[F+1]=p.data[F+2]=Ct,p.data[F+3]=255;const Ut=Math.max(0,Math.min(255,gt));m.data[F]=m.data[F+1]=m.data[F+2]=Ut,m.data[F+3]=255}}h.putImageData(g,0,0),u.putImageData(M,0,0),d.putImageData(p,0,0),f.putImageData(m,0,0);for(let C=0;C<20;C++){const y=t()*512,w=t()*512,x=14+t()*64,E=(t()-.5)*2.2,P=y+Math.cos(E)*x,L=w+Math.sin(E)*x,F=.7+t()*.8;h.strokeStyle="rgba(118,114,106,0.18)",h.lineWidth=F,h.beginPath(),h.moveTo(y,w),h.lineTo(P,L),h.stroke(),u.strokeStyle="rgba(105,105,105,0.45)",u.lineWidth=F,u.beginPath(),u.moveTo(y,w),u.lineTo(P,L),u.stroke(),d.strokeStyle="rgba(72,72,72,0.45)",d.lineWidth=F,d.beginPath(),d.moveTo(y,w),d.lineTo(P,L),d.stroke()}return{map:he(r,!0,1,1),normalMap:he(Vi(o,1.6),!1,1,1),roughnessMap:he(l,!1,1,1),metalnessMap:he(c,!1,1,1)}}function Ls(s=0){const t=s%3;return Xe(`wood_${t}`,()=>zv(t))}function zv(s=0){const e=mn(8821+s*1337),n=je(96,8821+s*409),i=je(96,3319+s*701),a=[{base:[60,50,39],paint:null,stencil:"Б-4 / ГРУЗ",sub:"28 кг",stencilCol:"rgba(18, 16, 14, 0.52)"},{base:[50,43,35],paint:null,stencil:"ВЕРХ ↑",sub:"Сек. II",stencilCol:"rgba(116, 34, 28, 0.58)"},{base:[56,48,38],paint:[45,50,40],stencil:"С-14 / 07",sub:"ИНВ.",stencilCol:"rgba(176, 166, 138, 0.44)"}],r=a[s]||a[0],o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");o.width=l.width=c.width=512,o.height=l.height=c.height=512;const h=o.getContext("2d"),u=l.getContext("2d"),d=c.getContext("2d"),f=h.createImageData(512,512),g=u.createImageData(512,512),M=d.createImageData(512,512),p=s===1?5:4,m=512/p,v=Array.from({length:p},()=>({tint:(e()-.5)*16,offsetX:e()*3.1,offsetY:e()*3.1,freq:.22+e()*.16}));for(let C=0;C<512;C++){const y=C/512,w=.56+.44*Math.min(1,(1-y)/.34),x=.78+.22*Math.min(1,y/.14),E=Math.min(w,x);for(let P=0;P<512;P++){const L=Math.min(p-1,Math.floor(P/m)),F=v[L],G=P-L*m,X=P/512,O=n(X*1.4+F.offsetX,y*.45+F.offsetY,4,4)*10.5,z=Math.sin((G+O)*F.freq)*.5+.5,k=i(X*10+F.offsetX,y*.65+F.offsetY,3,6),Y=n(X*1.8+.4,y*1.8+.9,4,3),j=i(X*26+F.offsetY,y*1.1,2,8),Q=Math.min(G,m-G),et=Q<2.8,gt=Q>=2.8&&Q<8.5,ht=(C*512+P)*4,Ct=(.76+.3*Y)*E;let Ut=(r.base[0]+F.tint+z*13+k*12+j*5)*Ct,$=(r.base[1]+F.tint*.8+z*10+k*9+j*4)*Ct,ut=(r.base[2]+F.tint*.6+z*7+k*7+j*3)*Ct,ot=132+z*24+k*36+j*14,Nt=204+(1-z)*28+(1-k)*16-(y>.78?24:0);if(r.paint){const Ft=Math.min(X,1-X,y,1-y);Y>.3&&Ft>.04&&Q>6&&(Ut=(r.paint[0]+F.tint*.5+k*10+Y*14)*E,$=(r.paint[1]+F.tint*.5+k*11+Y*14)*E,ut=(r.paint[2]+F.tint*.4+k*8+Y*10)*E,ot+=18,Nt=166+(1-Y)*42)}if(gt){const Ft=(Q-2.8)/5.7;Ut*=.68+.32*Ft,$*=.68+.32*Ft,ut*=.68+.32*Ft,ot*=.64+.36*Ft}et&&(Ut=18,$=15,ut=12,ot=34,Nt=242),f.data[ht]=Math.max(0,Math.min(255,Ut)),f.data[ht+1]=Math.max(0,Math.min(255,$)),f.data[ht+2]=Math.max(0,Math.min(255,ut)),f.data[ht+3]=255,g.data[ht]=g.data[ht+1]=g.data[ht+2]=Math.max(0,Math.min(255,ot)),g.data[ht+3]=255,M.data[ht]=M.data[ht+1]=M.data[ht+2]=Math.max(0,Math.min(255,Nt)),M.data[ht+3]=255}}h.putImageData(f,0,0),u.putImageData(g,0,0),d.putImageData(M,0,0);for(let C=0;C<8;C++){const y=22+e()*468,w=46+e()*420,x=4+e()*5,E=9+e()*12,P=h.createRadialGradient(y,w,1,y,w,E);P.addColorStop(0,"rgba(20, 14, 10, 0.85)"),P.addColorStop(.55,"rgba(42, 30, 20, 0.45)"),P.addColorStop(1,"rgba(42, 30, 20, 0)"),h.save(),h.translate(y,w),h.scale(x/E,1),h.fillStyle=P,h.beginPath(),h.arc(0,0,E,0,Math.PI*2),h.fill(),h.restore()}Le(h,512,512,e,18,16,14,10,.42,1.45),Le(d,512,512,e,10,44,44,44,.36,1.2);const b=document.createElement("canvas");b.width=b.height=512;const _=b.getContext("2d");_.save(),_.translate(512*.5+(e()-.5)*32,512*(s===1?.34:.46)+(e()-.5)*18),_.rotate((e()-.5)*.05),_.font='bold 52px "Courier New", Consolas, monospace',_.textAlign="center",_.textBaseline="middle",_.fillStyle=r.stencilCol,_.fillText(r.stencil,0,-14),_.fillStyle=s===1?"rgba(118, 42, 34, 0.55)":"rgba(92, 82, 58, 0.48)",_.fillRect(-105,16,210,4),_.font='bold 26px "Courier New", Consolas, monospace',_.fillStyle=r.stencilCol,_.fillText(r.sub,0,42),_.globalCompositeOperation="destination-out",_.fillStyle="rgba(0,0,0,1)";for(const C of[-78,-28,22,72])_.fillRect(C,-52,4.5,118);_.fillRect(-135,-18,270,3);for(let C=0;C<340;C++){const y=(e()-.5)*290,w=(e()-.5)*130,x=1+e()*3.8;_.globalAlpha=.25+e()*.65,_.beginPath(),_.arc(y,w,x,0,Math.PI*2),_.fill()}_.restore(),h.save(),h.globalAlpha=.85,h.drawImage(b,0,0),h.restore();for(let C=0;C<p;C++){const y=C*m;for(const w of[22,490])for(const x of[y+22,y+m-22]){const E=h.createRadialGradient(x,w,2,x,w,14);E.addColorStop(0,"rgba(44, 24, 14, 0.62)"),E.addColorStop(1,"rgba(44, 24, 14, 0)"),h.fillStyle=E,h.beginPath(),h.arc(x,w,14,0,Math.PI*2),h.fill(),h.fillStyle="rgba(20, 17, 15, 0.9)",h.beginPath(),h.arc(x,w,3.6,0,Math.PI*2),h.fill(),u.fillStyle="rgb(225, 225, 225)",u.beginPath(),u.arc(x,w,3.4,0,Math.PI*2),u.fill()}}return new _e({map:he(o,!0,1,1),normalMap:he(Vi(l,1.9),!1,1,1),normalScale:new Et(.7,.7),roughnessMap:he(c,!1,1,1),roughness:.93,metalness:.03,envMapIntensity:.14})}function cd(){return Xe("tableTop",Vv)}function Vv(){const t=mn(5519),e=je(96,2293),n=document.createElement("canvas"),i=document.createElement("canvas"),a=document.createElement("canvas");n.width=i.width=a.width=512,n.height=i.height=a.height=512;const r=n.getContext("2d"),o=i.getContext("2d"),l=a.getContext("2d"),c=r.createImageData(512,512),h=o.createImageData(512,512),u=l.createImageData(512,512),d=fn(128,e,4,4);for(let f=0;f<512;f++){const g=f/512,M=f*.25;for(let p=0;p<512;p++){const m=p/512,v=pn(d,128,p*.25,M),b=Math.min(m,g,1-m,1-g),_=Math.max(0,Math.min(1,(.095-b)/.095)),C=Math.max(0,Math.min(1,(v-.3)/.28)),y=_*_*C,w=Math.max(0,Math.min(1,(v-.56)/.34)),x=(f*512+p)*4,E=46+v*22+w*28+y*42,P=52+v*22+w*22+y*12,L=45+v*18+w*18-y*8;c.data[x]=Math.min(255,E),c.data[x+1]=Math.min(255,P),c.data[x+2]=Math.min(255,L),c.data[x+3]=255;const F=152+v*26-y*32;h.data[x]=h.data[x+1]=h.data[x+2]=Math.max(0,Math.min(255,F)),h.data[x+3]=255;const G=128+v*52+y*82;u.data[x]=u.data[x+1]=u.data[x+2]=Math.max(0,Math.min(255,G)),u.data[x+3]=255}}r.putImageData(c,0,0),o.putImageData(h,0,0),l.putImageData(u,0,0),Le(r,512,512,t,14,18,16,12,.34,1),Le(l,512,512,t,8,36,36,36,.42,1),r.lineCap="round",o.lineCap="round",l.lineCap="round";for(let f=0;f<22;f++){const g=t()*512,M=t()*512,p=16+t()*78,m=t()*Math.PI*2,v=g+Math.cos(m)*p,b=M+Math.sin(m)*p,_=1.1+t()*.9;r.strokeStyle="rgba(128, 124, 114, 0.18)",r.lineWidth=_,r.beginPath(),r.moveTo(g,M),r.lineTo(v,b),r.stroke(),o.strokeStyle="rgba(98, 98, 98, 0.32)",o.lineWidth=_+.8,o.beginPath(),o.moveTo(g,M),o.lineTo(v,b),o.stroke(),l.strokeStyle="rgba(68, 68, 68, 0.38)",l.lineWidth=_+.6,l.beginPath(),l.moveTo(g,M),l.lineTo(v,b),l.stroke()}return new _e({map:he(n,!0,1,1),normalMap:he(Vi(i,1.4),!1,1,1),normalScale:new Et(.45,.45),roughnessMap:he(a,!1,1,1),roughness:.72,metalness:.42,envMapIntensity:.28})}function Gv(){return Xe("batteryLabel",kv)}function kv(){const e=mn(9904),n=document.createElement("canvas");n.width=512,n.height=256;const i=n.getContext("2d");i.fillStyle="#1f221e",i.fillRect(0,0,512,256),i.fillStyle="#73855d",i.fillRect(0,0,512,66),i.fillStyle="#9c7d42",i.fillRect(0,66,512,10),i.fillStyle="#2b2d28",i.fillRect(0,218,512,38);for(const a of[128,384])i.fillStyle="#151714",i.font="bold 28px monospace",i.textAlign="center",i.fillText("R20  1.5V",a,42),i.fillStyle="#d4cfc2",i.font="bold 34px sans-serif",i.fillText("ПИТАНИЕ",a,134),i.fillStyle="#8d967c",i.font="18px monospace",i.fillText("ТЕХ. СЕРИЯ 04",a,168),i.fillStyle="#a8874b",i.font="bold 24px monospace",i.fillText("+",a,102),i.fillStyle="#9a968c",i.fillText("−",a,244);Le(i,512,256,e,12,16,15,13,.25,1);for(let a=0;a<36;a++){i.strokeStyle=`rgba(180,175,160,${(.08+e()*.16).toFixed(2)})`,i.lineWidth=1;const r=e()*512,o=e()*256;i.beginPath(),i.moveTo(r,o),i.lineTo(r+(e()-.5)*34,o+(e()-.5)*14),i.stroke()}return new _e({map:he(n,!0,1,1),roughness:.42,metalness:.28,emissive:new qt(2042652),emissiveIntensity:.45})}function Hv(){return Xe("fuseBody",Wv)}function Wv(){const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d");return n.fillStyle="#c8be9f",n.fillRect(0,0,256,128),n.fillStyle="#8b6830",n.fillRect(0,18,256,12),n.fillRect(0,98,256,12),n.fillStyle="#2c261c",n.font="bold 28px monospace",n.textAlign="center",n.fillText("250V 16A",256*.5,74),Le(n,256,128,mn(411),8,42,34,24,.22,1),new _e({map:he(e,!0,1,1),roughness:.36,metalness:.14,emissive:new qt(7032350),emissiveIntensity:.55})}function hd(){return Xe("hazardDoor",Xv)}function Xv(){const t=mn(6012),e=document.createElement("canvas");e.width=e.height=512;const n=e.getContext("2d");n.fillStyle="#33322f",n.fillRect(0,0,512,512),n.save(),n.beginPath(),n.rect(0,512*.72,512,512*.14),n.clip(),n.fillStyle="#1b1a18",n.fillRect(0,512*.72,512,512*.14),n.fillStyle="#8b6f39";for(let i=-512;i<512*2;i+=44)n.beginPath(),n.moveTo(i,512*.72),n.lineTo(i+22,512*.72),n.lineTo(i-16,512*.86),n.lineTo(i-38,512*.86),n.closePath(),n.fill();return n.restore(),n.fillStyle="#121210",n.fillRect(512*.495,0,512*.01,512),n.fillStyle="#141716",n.fillRect(512*.18,512*.24,512*.22,512*.26),n.fillRect(512*.6,512*.24,512*.22,512*.26),n.strokeStyle="#4e4b45",n.lineWidth=4,n.strokeRect(512*.18,512*.24,512*.22,512*.26),n.strokeRect(512*.6,512*.24,512*.22,512*.26),n.fillStyle="rgba(205, 198, 180, 0.58)",n.font="bold 42px monospace",n.textAlign="center",n.fillText("ЛИФТ",512*.5,512*.14),Le(n,512,512,t,24,18,16,14,.42,1.8),Le(n,512,512,t,12,74,38,18,.25,1.5),new _e({map:he(e,!0,1,1),roughness:.6,metalness:.8})}function ud(){return Xe("puddle",qv)}function qv(){const t=je(64,5151),e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);for(let a=0;a<256;a++)for(let r=0;r<256;r++){const o=(r/256-.5)*2,l=(a/256-.5)*2,c=Math.sqrt(o*o+l*l),h=t(r/256,a/256,5,4)*.48,u=1-Math.max(0,Math.min(1,(c+h-.58)/.14)),d=(a*256+r)*4;i.data[d]=16,i.data[d+1]=18,i.data[d+2]=16,i.data[d+3]=Math.round(u*222)}return n.putImageData(i,0,0),new _e({map:he(e,!0,1,1),transparent:!0,opacity:.68,roughness:.08,metalness:.24,envMapIntensity:.85,depthWrite:!1})}function Gr(s="olive"){return Xe(`barrel_${s}`,()=>Yv(s))}function Yv(s){const e=mn(s==="olive"?5111:7333),n=je(128,s==="olive"?2213:4409),i=je(128,s==="olive"?6607:8803),a=fn(128,n,4,4),r=fn(128,i,4,18),o=s==="olive"?[52,60,48]:[68,42,36],l=document.createElement("canvas"),c=document.createElement("canvas"),h=document.createElement("canvas");l.width=c.width=h.width=512,l.height=c.height=h.height=512;const u=l.getContext("2d"),d=c.getContext("2d"),f=h.getContext("2d"),g=u.createImageData(512,512),M=d.createImageData(512,512),p=f.createImageData(512,512);for(let v=0;v<512;v++){const b=v/512,_=Math.max(0,1-Math.min(b,1-b)/.14),C=Math.max(0,1-Math.min(Math.abs(b-.33),Math.abs(b-.67))/.06),y=v*.25;for(let w=0;w<512;w++){const x=w*.25,E=pn(a,128,x,y),P=pn(r,128,x,y),L=Math.sin(w*13.7+v*41.3)*19531.17%1,F=(L-Math.floor(L))*2-1,G=E*.55+P*.45+_*.42+C*.34,X=G>.72,O=X?Math.min(1,(G-.72)/.14):0,z=G>.68&&G<=.72;let k=o[0]*(.76+P*.46)+F*4,Y=o[1]*(.76+P*.46)+F*4,j=o[2]*(.76+P*.46)+F*3,Q=165+P*32+F*8,et=112+E*48+P*22;if(z)k+=16,Y+=14,j+=12,Q+=18;else if(X){const Ct=66+P*36,Ut=32+P*18,$=18+P*10;k=k*(1-O)+Ct*O,Y=Y*(1-O)+Ut*O,j=j*(1-O)+$*O,Q=128+P*48-O*28,et=195+P*45}const gt=.62+.38*Math.min(1,(1-b)/.25);k*=gt,Y*=gt,j*=gt;const ht=(v*512+w)*4;g.data[ht]=Math.max(0,Math.min(255,k)),g.data[ht+1]=Math.max(0,Math.min(255,Y)),g.data[ht+2]=Math.max(0,Math.min(255,j)),g.data[ht+3]=255,M.data[ht]=M.data[ht+1]=M.data[ht+2]=Math.max(0,Math.min(255,Q)),M.data[ht+3]=255,p.data[ht]=p.data[ht+1]=p.data[ht+2]=Math.max(0,Math.min(255,et)),p.data[ht+3]=255}}u.putImageData(g,0,0),d.putImageData(M,0,0),f.putImageData(p,0,0),u.save(),f.save();for(let v=0;v<65;v++){const b=e()*512,_=e()*512,C=10+e()*52,y=(e()-.5)*1.4;u.strokeStyle=`rgba(148, 144, 136, ${(.18+e()*.22).toFixed(2)})`,u.lineWidth=.7+e()*.9,u.beginPath(),u.moveTo(b,_),u.lineTo(b+Math.cos(y)*C,_+Math.sin(y)*C),u.stroke(),f.strokeStyle="rgba(42, 42, 42, 0.65)",f.lineWidth=1.1,f.beginPath(),f.moveTo(b,_),f.lineTo(b+Math.cos(y)*C,_+Math.sin(y)*C),f.stroke()}u.restore(),f.restore(),u.save(),u.fillStyle="rgba(176, 168, 148, 0.42)",u.fillRect(0,512*.46,512,3),u.font='bold 26px "Courier New", monospace',u.fillStyle="rgba(182, 174, 152, 0.48)",u.textAlign="center";const m=s==="olive"?"МАСЛО  200 л":"ОГНЕОПАСНО";return u.fillText(m,512*.28,512*.54),u.fillText(m,512*.78,512*.54),u.restore(),Le(u,512,512,e,14,18,15,12,.34,1.4),new _e({map:he(l,!0,1,1),normalMap:he(Vi(c,2.5),!1,1,1),normalScale:new Et(.9,.9),roughnessMap:he(h,!1,1,1),roughness:.72,metalness:.76})}function $v(){return Xe("sensorFace",()=>{const e=mn(4417),n=document.createElement("canvas");n.width=256,n.height=184;const i=n.getContext("2d");i.fillStyle="#252421",i.fillRect(0,0,256,184);for(let a=0;a<180;a++){const r=e()*256,o=e()*184;i.fillStyle=e()>.5?"rgba(60, 58, 52, 0.14)":"rgba(14, 13, 12, 0.18)",i.fillRect(r,o,4+e()*14,2+e()*8)}i.strokeStyle="rgba(12, 11, 10, 0.85)",i.lineWidth=4,i.strokeRect(8,8,240,168),i.strokeStyle="rgba(84, 80, 72, 0.35)",i.lineWidth=1,i.strokeRect(12,12,232,160),i.fillStyle="#735a2f",i.fillRect(146,26,82,8),i.fillStyle="#1b1a18";for(let a=146;a<228;a+=14)i.beginPath(),i.moveTo(a,26),i.lineTo(a+7,26),i.lineTo(a+3,34),i.lineTo(a-4,34),i.closePath(),i.fill();i.fillStyle="rgba(162, 152, 126, 0.72)",i.font='bold 20px "Courier New", Consolas, monospace',i.textAlign="left",i.fillText("АС-4",150,128),i.font='bold 12px "Courier New", Consolas, monospace',i.fillStyle="rgba(130, 124, 110, 0.62)",i.fillText("АКУСТ.",150,146),i.fillStyle="#0e0d0c";for(let a=0;a<4;a++)i.fillRect(148+a*20,158,12,4);for(const[a,r]of[[20,20],[236,20],[20,164],[236,164]])i.fillStyle="#121110",i.beginPath(),i.arc(a,r,4.2,0,Math.PI*2),i.fill(),i.fillStyle="#48453e",i.beginPath(),i.arc(a-.5,r-.5,2.8,0,Math.PI*2),i.fill();return new _e({map:he(n,!0,1,1),roughness:.78,metalness:.36,envMapIntensity:.18})})}function Zv(){return Xe("micGrille",()=>{const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#2d2b27",e.fillRect(0,0,128,128),e.fillStyle="#0a0908";for(let n=6;n<128;n+=8){const i=n/8%2*4;for(let a=6+i;a<128;a+=8)e.beginPath(),e.arc(a,n,2.3,0,Math.PI*2),e.fill()}return new _e({map:he(t,!0,1,1),roughness:.72,metalness:.48,envMapIntensity:.22})})}function dd(){return Xe("notePaper",()=>{const e=mn(7731),n=document.createElement("canvas");n.width=256,n.height=340;const i=n.getContext("2d");i.fillStyle="#bfb498",i.fillRect(0,0,256,340);const a=i.createRadialGradient(256*.5,340*.5,256*.25,256*.5,340*.5,340*.62);a.addColorStop(0,"rgba(180, 168, 138, 0)"),a.addColorStop(1,"rgba(92, 76, 52, 0.52)"),i.fillStyle=a,i.fillRect(0,0,256,340),Le(i,256,340,e,10,62,50,34,.22,1.1);const r=i.createLinearGradient(0,340*.48,0,340*.53);r.addColorStop(0,"rgba(40, 34, 24, 0)"),r.addColorStop(.5,"rgba(40, 34, 24, 0.28)"),r.addColorStop(1,"rgba(255, 248, 224, 0.16)"),i.fillStyle=r,i.fillRect(0,340*.48,256,340*.05),i.strokeStyle="rgba(98, 36, 30, 0.55)",i.lineWidth=2,i.strokeRect(22,22,84,30),i.fillStyle="rgba(98, 36, 30, 0.62)",i.font='bold 14px "Courier New", Consolas, monospace',i.fillText("БЛОК 4",32,42),i.fillStyle="rgba(34, 30, 26, 0.72)",i.font='bold 11px "Courier New", Consolas, monospace',i.fillText("СМЕНА № 14",128,36),i.fillRect(22,66,212,1.5),i.fillStyle="rgba(32, 28, 24, 0.62)";let o=88;for(let l=0;l<14;l++){if(l===5||l===10){o+=10;continue}const c=115+e()*88;let h=22;for(;h<22+c;){const u=14+e()*34;i.fillRect(h,o,Math.min(u,22+c-h),4),h+=u+6+e()*5}o+=15}return i.strokeStyle="rgba(30, 32, 46, 0.55)",i.lineWidth=1.6,i.beginPath(),i.moveTo(148,304),i.quadraticCurveTo(176,288,194,302),i.quadraticCurveTo(208,308,224,294),i.stroke(),new _e({map:he(n,!0,1,1),roughness:.94,metalness:.01,emissive:2499097,emissiveIntensity:.24})})}function Kv(){return Xe("ventGrille",()=>{const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d");n.fillStyle="#070707",n.fillRect(0,0,256,128),n.strokeStyle="#363530",n.lineWidth=14,n.strokeRect(7,7,242,114);for(let i=18;i<114;i+=13){const a=n.createLinearGradient(0,i,0,i+8);a.addColorStop(0,"#41403b"),a.addColorStop(.45,"#252420"),a.addColorStop(1,"#090908"),n.fillStyle=a,n.fillRect(14,i,228,7)}n.fillStyle="#2d2c28",n.fillRect(256*.34,14,6,100),n.fillRect(256*.66-6,14,6,100);for(const[i,a]of[[10,10],[246,10],[10,118],[246,118]])n.fillStyle="#181715",n.beginPath(),n.arc(i,a,4,0,Math.PI*2),n.fill(),n.fillStyle="#525049",n.beginPath(),n.arc(i-.5,a-.5,2.4,0,Math.PI*2),n.fill();return new _e({map:he(e,!0,1,1),roughness:.78,metalness:.34,envMapIntensity:.16})})}function Jv(){return Xe("panelFace",()=>{const e=mn(6019),n=document.createElement("canvas");n.width=512,n.height=560;const i=n.getContext("2d");i.fillStyle="#2f322c",i.fillRect(0,0,512,560),Le(i,512,560,e,18,22,20,18,.32,1.4),i.strokeStyle="rgba(10, 10, 9, 0.9)",i.lineWidth=8,i.strokeRect(18,18,476,524),i.strokeStyle="rgba(88, 90, 80, 0.32)",i.lineWidth=2,i.strokeRect(26,26,460,508),i.fillStyle="#181816",i.fillRect(62,178,388,210),i.strokeStyle="#3d3e38",i.lineWidth=4,i.strokeRect(62,178,388,210),i.fillStyle="rgba(156, 118, 52, 0.72)",i.fillRect(66,62,176,66),i.fillStyle="#181612",i.font='bold 34px "Courier New", Consolas, monospace',i.textAlign="center",i.fillText("380 В",154,96),i.font='bold 14px "Courier New", Consolas, monospace',i.fillText("ОПАСНО",154,118),i.fillStyle="#171715",i.beginPath(),i.arc(366,98,52,0,Math.PI*2),i.fill(),i.fillStyle="#aca58f",i.beginPath(),i.arc(366,98,42,0,Math.PI*2),i.fill(),i.strokeStyle="#201e1a",i.lineWidth=2;for(let a=0;a<=8;a++){const r=Math.PI*1.15+a/8*Math.PI*.7;i.beginPath(),i.moveTo(366+Math.cos(r)*28,108+Math.sin(r)*28),i.lineTo(366+Math.cos(r)*36,108+Math.sin(r)*36),i.stroke()}i.strokeStyle="#8f2d2a",i.lineWidth=2.5,i.beginPath(),i.moveTo(366,108),i.lineTo(340,82),i.stroke(),i.fillStyle="#1b1a18",i.font='bold 14px "Courier New", Consolas, monospace',i.fillText("V",366,126),i.fillStyle="rgba(176, 168, 146, 0.74)",i.font='bold 20px "Courier New", Consolas, monospace';for(let a=0;a<3;a++)i.fillText(["I","II","III"][a],118+a*138,412);i.fillStyle="rgba(138, 130, 108, 0.56)",i.font='bold 18px "Courier New", Consolas, monospace',i.fillText("ЩИТ ЛИФТА · Б-4",512*.5,498);for(const[a,r]of[[38,38],[474,38],[38,522],[474,522],[38,560*.5],[474,560*.5]])i.fillStyle="#141412",i.beginPath(),i.arc(a,r,6,0,Math.PI*2),i.fill(),i.fillStyle="#50524a",i.beginPath(),i.arc(a-1,r-1,3.6,0,Math.PI*2),i.fill();return new _e({map:he(n,!0,1,1),roughness:.76,metalness:.32,envMapIntensity:.18})})}function jv(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),i=256*.5,a=1/i;for(let o=0;o<256;o++)for(let l=0;l<256;l++){const c=(l-i)*a,h=(o-i)*a,u=Math.hypot(c,h);if(u>=1)continue;const d=Math.exp(-u*u*14.5)*.85,f=Math.exp(-u*u*4.2)*.42,g=Math.max(0,1-u),M=Math.pow(g,1.85)*.36,p=Math.exp(-Math.pow((u-.56)/.11,2))*.045,m=Math.min(1,u*1.15),v=(Math.sin(l*12.9898+o*78.233)*43758.5453%1-.5)*1.6,b=Math.min(1,d+f+M+p),_=(o*256+l)*4;n.data[_]=Math.max(0,Math.min(255,Math.round(b*255+v))),n.data[_+1]=Math.max(0,Math.min(255,Math.round(b*(252-m*14)+v))),n.data[_+2]=Math.max(0,Math.min(255,Math.round(b*(242-m*34)+v))),n.data[_+3]=255}e.putImageData(n,0,0);const r=new zi(t);return r.colorSpace=Ye,r}function Qv(){const e=document.createElement("canvas");e.width=128,e.height=256;const n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"rgba(255, 250, 232, 0.24)"),i.addColorStop(.35,"rgba(235, 226, 200, 0.10)"),i.addColorStop(1,"rgba(220, 210, 185, 0)"),n.fillStyle=i,n.fillRect(0,0,128,256);const a=new zi(e);return a.colorSpace=Ye,a}function t_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,2,64,64,62);n.addColorStop(0,"rgba(255, 250, 232, 0.52)"),n.addColorStop(.32,"rgba(235, 222, 192, 0.18)"),n.addColorStop(1,"rgba(220, 206, 175, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const i=new zi(t);return i.colorSpace=Ye,i}function e_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,6,64,64,62);return n.addColorStop(0,"rgba(0, 0, 0, 0.72)"),n.addColorStop(.55,"rgba(0, 0, 0, 0.36)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new zi(t)}function fd(){return Xe("edgeAO",()=>{const e=document.createElement("canvas");e.width=8,e.height=128;const n=e.getContext("2d"),i=n.createImageData(8,128);for(let r=0;r<128;r++){const o=1-r/127,l=Math.round(Math.pow(o,2.15)*195);for(let c=0;c<8;c++){const h=(r*8+c)*4;i.data[h]=0,i.data[h+1]=0,i.data[h+2]=0,i.data[h+3]=l}}n.putImageData(i,0,0);const a=new zi(e);return a.wrapS=On,a.wrapT=On,a})}function pd(){return Xe("floorGrime",()=>{const t=je(64,8821),e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){const l=(o/256-.5)*2,c=(r/256-.5)*2,h=Math.hypot(l,c),u=t(o/256,r/256,4,4),d=Math.max(0,1-(h+(u-.5)*.65)/.88),f=Math.round(Math.pow(d,1.8)*165),g=(r*256+o)*4;i.data[g]=14+Math.round(u*12),i.data[g+1]=13+Math.round(u*10),i.data[g+2]=10+Math.round(u*8),i.data[g+3]=f}n.putImageData(i,0,0);const a=new zi(e);return a.colorSpace=Ye,a})}const ct=3.6,Pe=3.35,Ua={1:["#############","#...#...#...#","#...#.#...#.#","#.#...#.#...#","#.#.###.#.###","#...#...#...#","###.#.#.#.###","#...#.#.#...#","#.#...#...#.#","#...#...#...#","#############"],2:["#############","#...#...#...#","#.#.#.#.#.#.#","#.....#.....#","#.###...###.#","#...#...#...#","#.###.#.###.#","#...#...#...#","#.#...#...#.#","#...#...#...#","#############"]};let Zl=Ua[1];const Oc=Ua[1].length,io=Ua[1][0].length;function n_(s,t){return new N(s*ct,0,t*ct)}function xa(s,t){return{col:Math.max(0,Math.min(io-1,Math.round(s/ct))),row:Math.max(0,Math.min(Oc-1,Math.round(t/ct)))}}function Oe(s,t){return t<0||t>=Oc||s<0||s>=io?!1:Zl[t][s]!=="#"}function Yo(s,t,e,n){const i=e-s,a=n-t,r=Math.hypot(i,a);if(r<.6)return 0;const o=Math.min(48,Math.ceil(r/.45));let l=0,c=-1;for(let h=1;h<o;h++){const u=h/o,d=xa(s+i*u,t+a*u);if(Oe(d.col,d.row))c=-1;else{const f=d.row*io+d.col;if(f!==c&&(l++,c=f,l>=3))return 3}}return l}function i_(s,t,e,n){if(!Oe(e,n))return[];const i=(u,d)=>`${u},${d}`,a=[{c:s,r:t}],r=new Map;r.set(i(s,t),null);const o=[[1,0],[-1,0],[0,1],[0,-1]];let l=!1;for(;a.length>0;){const u=a.shift();if(u.c===e&&u.r===n){l=!0;break}for(const[d,f]of o){const g=u.c+d,M=u.r+f,p=i(g,M);Oe(g,M)&&!r.has(p)&&(r.set(p,u),a.push({c:g,r:M}))}}if(!l)return[];const c=[];let h={c:e,r:n};for(;h;)c.push(h),h=r.get(i(h.c,h.r));return c.reverse(),c.length>1&&c.shift(),c}function $o(s,t,e,n=0,i=.78,a=.86,r=.58){const o=new tn;o.position.set(s,0,t),o.rotation.y=n;const l=a*.5-.055,c=r*.5-.055,h=new Xt(.042,i-.03,.042),u=new Xt(.068,.024,.068);for(const C of[-1,1])for(const y of[-1,1]){const w=new st(h,e.darkMetalMat);w.position.set(C*l,(i-.03)*.5+.012,y*c),w.castShadow=!0,w.receiveShadow=!0,o.add(w);const x=new st(u,e.rubberMat);x.position.set(C*l,.012,y*c),o.add(x)}const d=new Xt(a-.09,.048,.022),f=new Xt(.022,.048,r-.09);for(const C of[-1,1]){const y=new st(d,e.metalMat);y.position.set(0,i-.062,C*c),o.add(y)}for(const C of[-1,1]){const y=new st(f,e.metalMat);y.position.set(C*l,i-.062,0),o.add(y)}const g=i*.28,M=new st(new Xt(a-.08,.018,r-.08),e.darkMetalMat);M.position.set(0,g,0),M.receiveShadow=!0,o.add(M);const p=new st(new Xt(a,.034,r),e.metalMat);p.position.set(0,i-.017,0),p.castShadow=!0,p.receiveShadow=!0,o.add(p);const m=new st(new Xt(a-.026,.012,r-.026),e.tableTopMat);m.position.set(0,i+.002,0),m.receiveShadow=!0,o.add(m);const v=new st(new Xt(a,.042,.018),e.metalMat);v.position.set(0,i+.021,-r*.5+.009),o.add(v);const b=new ee(.009,.009,.01,6);for(const C of[-1,1])for(const y of[-1,1]){const w=new st(b,e.brassMat);w.position.set(C*(a*.5-.035),i+.009,y*(r*.5-.035)),o.add(w)}const _=new st(new Xt(.22,.12,.16),e.woodMat);_.position.set(-a*.22,g+.068,.04),_.rotation.y=.28,o.add(_);for(let C=0;C<3;C++){const y=new st(new ee(.014,.014,.01,6),e.chromeMat);y.position.set(a*.3+(C-1)*.035,i+.013,-.1+C%2*.04),o.add(y)}return{group:o,topY:i+.008}}function s_(s){const t=new tn,e=new st(new ee(.044,.044,.168,20,1,!0),s.batteryLabelMat);t.add(e);const n=new st(new ee(.0445,.0445,.014,20),s.chromeMat);n.position.y=.086,t.add(n);const i=new st(new ee(.0445,.043,.014,20),s.chromeMat);i.position.y=-.086,t.add(i);const a=new st(new Di(.03,.0045,8,20),s.rubberMat);a.rotation.x=Math.PI*.5,a.position.y=.094,t.add(a);const r=new st(new ee(.02,.024,.008,16),s.brassMat);r.position.y=.097,t.add(r);const o=new st(new ee(.014,.015,.014,16),s.brassMat);o.position.y=.106,t.add(o);const l=new st(new ee(.026,.026,.004,16),s.darkMetalMat);return l.position.y=-.094,t.add(l),{group:t,haloColor:8955004}}function a_(s){const t=new tn,e=new st(new ee(.048,.048,.24,20),s.fuseBodyMat);e.rotation.z=Math.PI*.5,t.add(e);for(const a of[-1,1]){const r=new st(new ee(.054,.054,.068,20),s.brassMat);r.rotation.z=Math.PI*.5,r.position.x=a*.142,t.add(r);const o=new st(new ee(.062,.062,.012,20),s.brassMat);o.rotation.z=Math.PI*.5,o.position.x=a*.11,t.add(o);const l=new st(new Xt(.036,.012,.038),s.chromeMat);l.position.x=a*.19,t.add(l)}const n=new st(new Xt(.08,.022,.022),s.rubberMat);n.position.set(0,.041,0),t.add(n);const i=new st(new ee(.003,.003,.074,6),new Bn({color:15122282}));return i.rotation.z=Math.PI*.5,i.position.set(0,.046,0),t.add(i),{group:t,haloColor:12095302}}function r_(s,t,e,n=0,i=null){const a=new tn;a.position.set(s,e,t),a.rotation.y=n;const r=i||dd(),o=new st(new Xt(.22,.005,.3),r);return a.add(o),a}function o_(s,t,e){const n=new tn;n.position.set(s,0,t);const i=new ee(.14,.14,Pe,14);{const f=i.attributes.uv;for(let g=0;g<f.count;g++)f.setXY(g,f.getX(g)*.6,f.getY(g)*(Pe/1.6));f.needsUpdate=!0}const a=new st(i,e.pipeMat);a.position.y=Pe*.5,n.add(a);const r=new st(new ee(.21,.21,.36,14),e.darkMetalMat);r.position.y=1.32,n.add(r);const o=new st(new ee(.035,.035,.24,10),e.chromeMat);o.rotation.x=Math.PI*.5,o.position.set(0,1.32,.22),n.add(o);const l=new tn;l.position.set(0,1.32,.32);const c=new _e({color:8137252,roughness:.56,metalness:.45,emissive:3871246,emissiveIntensity:.45}),h=new st(new Di(.22,.028,10,22),c);l.add(h);for(let f=0;f<4;f++){const g=new st(new ee(.016,.016,.42,8),c);g.rotation.z=f*Math.PI/4,l.add(g)}const u=new st(new ee(.048,.048,.05,10),e.brassMat);u.rotation.x=Math.PI*.5,l.add(u),n.add(l);const d={color:new qt(10369838),intensity:1.4,distance:4.4,pos:new N(s,1.35,t)};return{group:n,wheel:l,light:d,valveRed:c}}function md(s,t=1){Zl=Ua[t]||Ua[1];const e=new tn;s.add(e);const{wallMat:n,wallAltMat:i,wallCleanMat:a,wallStencilMat:r}=Bc(),o=rd(),l=od(),c=Lr([70,68,63]),h=Lr([40,39,36]),u=Lr([80,60,48]),d=[Ls(0),Ls(1),Ls(2)],f=d[0],g=cd(),M=Gv(),p=Hv(),m=Gr("olive"),v=Gr("red"),b=ld(),_=hd(),C=ud(),y=$v(),w=Zv(),x=dd(),E=Kv(),P=Jv(),L=Qv(),F=t_(),G=e_(),X=fd(),O=pd(),z=new Bn({map:X,transparent:!0,depthWrite:!1,opacity:.92}),k=new Bn({map:O,transparent:!0,depthWrite:!1,opacity:.72}),Y=new Bn({map:G,transparent:!0,depthWrite:!1,opacity:.78}),j=(D,B,U,I)=>{const J=new st(new gn(U,I),Y);return J.rotation.x=-Math.PI*.5,J.position.set(D,.008,B),e.add(J),J},Q=new _e({color:1315858,roughness:.9,metalness:.05}),et=new _e({color:2105116,roughness:.78,metalness:.42}),gt=new _e({color:723722,roughness:.42,metalness:.14}),ht=new _e({color:7218464,roughness:.6}),Ct=new _e({color:9400630,roughness:.6}),Ut=new _e({color:6710108,roughness:.54,metalness:.56,envMapIntensity:.22}),$=new _e({color:7297588,roughness:.54,metalness:.56,envMapIntensity:.22}),ut={metalMat:c,darkMetalMat:h,pipeMat:u,woodMat:f,tableTopMat:g,batteryLabelMat:M,fuseBodyMat:p,rubberMat:Q,chromeMat:Ut,brassMat:$},ot=[],Nt=[],Ft=[],Ot=[],re=[],Wt=[],se=[],Ht=[],$t=new Xt(ct,Pe,ct),ye=new gn(ct,ct),Se=new gn(ct,ct),xe=(D,B,U,I=1.8)=>{const J=new Xt(D,B,U),W=J.attributes.uv,Z=[[U/I,B/I],[U/I,B/I],[D/I,U/I],[D/I,U/I],[D/I,B/I],[D/I,B/I]];for(let it=0;it<6;it++){const[K,lt]=Z[it];for(let St=0;St<4;St++){const ft=it*4+St;W.setXY(ft,W.getX(ft)*K,W.getY(ft)*lt)}}return W.needsUpdate=!0,J},H=(D,B,U=10,I=1.8)=>{const J=new ee(D,D,B,U),W=J.attributes.uv,Z=Math.max(.5,2*Math.PI*D/I),it=B/I;for(let K=0;K<W.count;K++)W.setXY(K,W.getX(K)*Z,W.getY(K)*it);return W.needsUpdate=!0,J},Fe=xe(ct,.26,.42,2.2),jt=xe(.06,.31,.48,1.2),de=xe(.28,.22,ct,2.4),At=xe(ct,.22,.08,1.8),De=xe(.08,.22,ct,1.8),R=xe(ct,.14,.11,2.4),S=xe(.11,.14,ct,2.4),q=xe(.24,Pe,.24,3.2),at=H(.065,ct,10,1.6),pt=H(.055,Pe,10,1.6),_t=H(.018,1.45,6,1.2),bt=new ee(.095,.095,.08,10),tt=xe(.24,.22,2.42,1.8),rt=new Set(["2,0","6,4","10,4","4,8","10,8"]),Tt={mat:[],alt:[],clean:[],stencil:[]},Dt=[],yt=[],vt=[],Jt=[],Qt=[],Bt={beam:[],duct:[],flangeDuct:[],grille:[],pipe:[],hanger:[],flange:[],bbNS:[],bbEW:[],crownNS:[],crownEW:[],pilaster:[],cap:[],foot:[]},V=new Xt(.62,.032,.28),Mt=new Xt(.04,.42,.04),nt=new Xt(.3,.14,.3),It=new Xt(.3,.24,.3),mt=(D,B,U,I,J=0)=>{const W=new ge;J!==0?(sn.setFromEuler(new _n(0,0,J)),Qe.set(B,U,I),W.compose(Qe,sn,bi)):W.makeTranslation(B,U,I),D.push(W)},dt=.72,Vt=new gn(ct,dt),te=new gn(ct,.56),Ne=new gn(1.5,1.5),fe=new ge,sn=new gi,Qe=new N,bi=new N(1,1,1),Hn=(D,B,U,I)=>{const J=I?.28:dt*.5,W=I?Pe-.007:.007;let Z=0,it=0,K=0;U==="n"?(it=-ct*.5+J,K=0):U==="s"?(it=ct*.5-J,K=Math.PI):U==="w"?(Z=-ct*.5+J,K=Math.PI*.5):(Z=ct*.5-J,K=-Math.PI*.5);const lt=new gi().setFromEuler(new _n(I?Math.PI*.5:-Math.PI*.5,I?K+Math.PI:K,0,"YXZ")),St=new ge().compose(new N(D+Z,W,B+it),lt,bi);I?Jt.push(St):vt.push(St)};for(let D=0;D<Oc;D++)for(let B=0;B<io;B++){const U=B*ct,I=D*ct;if(Zl[D][B]==="#"){const J=rt.has(`${B},${D}`),W=(B*7+D*13)%4;fe.makeTranslation(U,Pe*.5,I),J?Tt.stencil.push(fe.clone()):W===0?Tt.mat.push(fe.clone()):W===1?Tt.alt.push(fe.clone()):Tt.clean.push(fe.clone());const Z={minX:U-ct*.5,maxX:U+ct*.5,minZ:I-ct*.5,maxZ:I+ct*.5};ot.push(Z),Nt.push(Z)}else{if(Ht.push({c:B,r:D}),sn.setFromEuler(new _n(-Math.PI*.5,0,0)),Qe.set(U,0,I),Dt.push(new ge().compose(Qe,sn,bi)),sn.setFromEuler(new _n(Math.PI*.5,0,0)),Qe.set(U,Pe,I),yt.push(new ge().compose(Qe,sn,bi)),B%2===1&&mt(Bt.beam,U-ct*.42,Pe-.11,I),Oe(B,D-1)||(mt(Bt.duct,U,Pe-.16,I-ct*.36),mt(Bt.flangeDuct,U-ct*.47,Pe-.16,I-ct*.36),B%2===0&&mt(Bt.grille,U,Pe-.3,I-ct*.36)),!Oe(B,D+1)){for(const W of[-.22,-.36])mt(Bt.pipe,U,Pe+W,I+ct*.38,Math.PI*.5);for(const W of[-ct*.35,ct*.35])mt(Bt.hanger,U+W,Pe-.21,I+ct*.38);mt(Bt.flange,U-ct*.44,Pe-.22,I+ct*.38,Math.PI*.5)}if(!Oe(B-1,D)&&!Oe(B,D-1)){const W=new st(pt,u);W.position.set(U-ct*.43,Pe*.5,I-ct*.43),e.add(W);for(const Z of[.85,2.25]){const it=new st(new ee(.08,.08,.06,10),et);it.position.set(U-ct*.43,Z,I-ct*.43),e.add(it)}}if((B+D)%3===0&&!Oe(B,D+1)){const W=new st(new Xt(.22,.24,.08),et);W.position.set(U-.8,1.85,I+ct*.475),e.add(W);const Z=new st(_t,et);Z.position.set(U-.8,2.6,I+ct*.475),e.add(Z)}if(Oe(B,D-1)||(mt(Bt.bbNS,U,.11,I-ct*.48),mt(Bt.crownNS,U,Pe-.07,I-ct*.47),Hn(U,I,"n",!1),Hn(U,I,"n",!0)),Oe(B,D+1)||(mt(Bt.bbNS,U,.11,I+ct*.48),mt(Bt.crownNS,U,Pe-.07,I+ct*.47),Hn(U,I,"s",!1),Hn(U,I,"s",!0)),Oe(B-1,D)||(mt(Bt.bbEW,U-ct*.48,.11,I),mt(Bt.crownEW,U-ct*.47,Pe-.07,I),Hn(U,I,"w",!1),Hn(U,I,"w",!0)),Oe(B+1,D)||(mt(Bt.bbEW,U+ct*.48,.11,I),mt(Bt.crownEW,U+ct*.47,Pe-.07,I),Hn(U,I,"e",!1),Hn(U,I,"e",!0)),(B*11+D*7)%2===0){const W=(B*37+D*53)%100/100,Z=U+(W-.5)*1.4,it=I+((B*19+D*41)%100/100-.5)*1.4,K=.65+W*.85,lt=new gi().setFromEuler(new _n(-Math.PI*.5,W*Math.PI*2,0,"YXZ"));Qt.push(new ge().compose(new N(Z,.005,it),lt,new N(K,K*(.75+W*.4),1)))}const J=[[-1,-1,!Oe(B-1,D)&&!Oe(B,D-1)],[1,-1,!Oe(B+1,D)&&!Oe(B,D-1)],[-1,1,!Oe(B-1,D)&&!Oe(B,D+1)],[1,1,!Oe(B+1,D)&&!Oe(B,D+1)]];for(const[W,Z,it]of J){if(!it)continue;const K=U+W*(ct*.465),lt=I+Z*(ct*.465);mt(Bt.pilaster,K,Pe*.5,lt),mt(Bt.cap,K,Pe-.07,lt),mt(Bt.foot,K,.12,lt)}if((B+D)%2===1&&!Oe(B,D-1)){const W=I-ct*.5,Z=U-1.15,it=U+1.15,K=2.52;for(const ft of[Z,it]){const zt=new st(new Xt(.18,.2,.09),h);zt.position.set(ft,K,W+.045),e.add(zt);const Yt=new st(new ee(.022,.022,.06,8),$);Yt.rotation.z=Math.PI*.5,Yt.position.set(ft+(ft<U?.1:-.1),K-.02,W+.065),e.add(Yt)}const lt=new Xu([new N(Z+.1,K-.02,W+.065),new N(U-.42,K-.22,W+.085),new N(U+.42,K-.24,W+.085),new N(it-.1,K-.02,W+.065)]),St=new st(new Lc(lt,18,.015,7,!1),gt);e.add(St);for(const[ft,zt]of[[.28,ht],[.72,Ct]]){const Yt=lt.getPoint(ft),kt=new st(new ee(.02,.02,.036,8),zt);kt.rotation.z=Math.PI*.5,kt.position.copy(Yt),e.add(kt)}}if((B*7+D*13)%3===0){const W=2+(B+D)%2;for(let Z=0;Z<W;Z++){const it=(B*17+D*29+Z*11)%100/100*Math.PI*2,K=.85+(Z*37+B)%10*.05,lt=U+Math.cos(it)*K,St=I+Math.sin(it)*K,ft=.09+Z*13%6*.025,zt=.045+Z*19%4*.015,Yt=.08+Z*11%5*.022,kt=new st(new to(Math.max(ft,Yt)*.58,0),Z%3===0?h:n);kt.scale.set(1,zt/Math.max(ft,Yt),Yt/ft),kt.position.set(lt,zt*.55,St),kt.rotation.set(Z*.6,Z*1.3,Z*.4),e.add(kt),Ft.push({kind:"debris",mesh:kt,material:Z%3===0?"metal":"concrete",mass:Z%3===0?1.8:1.3}),Wt.push({type:"debris",label:Z%3===0?"Подобрать обломок":"Подобрать камень",group:kt,hitPos:kt.position.clone(),radius:.7,collected:!1})}}}}const Ce=(D,B,U,I=!0)=>{if(!U.length)return;const J=new Gu(D,B,U.length);for(let W=0;W<U.length;W++)J.setMatrixAt(W,U[W]);J.instanceMatrix.needsUpdate=!0,J.receiveShadow=I,e.add(J)};Ce($t,n,Tt.mat,!0),Ce($t,i,Tt.alt,!0),Ce($t,a,Tt.clean,!0),Ce($t,r,Tt.stencil,!0),Ce(ye,o,Dt,!0),Ce(Se,l,yt,!1),Ce(Vt,z,vt,!1),Ce(te,z,Jt,!1),Ce(Ne,k,Qt,!1),Ce(de,l,Bt.beam,!1),Ce(Fe,c,Bt.duct,!1),Ce(jt,et,Bt.flangeDuct,!1),Ce(V,E,Bt.grille,!1),Ce(at,u,Bt.pipe,!1),Ce(Mt,et,Bt.hanger,!1),Ce(bt,et,Bt.flange,!1),Ce(At,et,Bt.bbNS,!1),Ce(De,et,Bt.bbEW,!1),Ce(R,l,Bt.crownNS,!1),Ce(S,l,Bt.crownEW,!1),Ce(q,n,Bt.pilaster,!1),Ce(nt,et,Bt.cap,!1),Ce(It,et,Bt.foot,!1);const za=[[2,1,1.05],[5,2,1.15],[9,2,.95],[3,5,1.1],[6,5,1.35],[9,5,1],[2,7,1.2],[7,8,1.05],[10,9,1.15]],ii=new gn(2.2,2.2);for(const[D,B,U]of za){const I=new st(ii,C);I.rotation.x=-Math.PI*.5,I.position.set(D*ct+(D%2===0?.25:-.2),.012,B*ct+(B%2===0?-.2:.25)),I.scale.set(U,U*.85,1),I.rotation.z=(D*1.7+B*.9)%Math.PI,e.add(I),Ot.push({x:I.position.x,z:I.position.z,radius:.88*U})}const yn=(D,B,U,I,J,W=!1)=>{const Z=D*ct,it=B*ct,K=new tn;K.position.set(Z,Pe,it);const lt=new st(new Xt(.2,.06,.2),h);lt.position.y=-.03,K.add(lt);for(const le of[-.46,.46]){const Lt=new st(new ee(.012,.012,.24,6),h);Lt.position.set(le,-.12,0),K.add(Lt)}const St=new st(new Xt(1.36,.045,.3),b);St.position.y=-.22,K.add(St);for(const le of[-.155,.155]){const Lt=new st(new Xt(1.36,.09,.018),b);Lt.position.set(0,-.26,le),Lt.rotation.x=le<0?.32:-.32,K.add(Lt)}for(const le of[-.62,.62]){const Lt=new st(new Xt(.06,.1,.28),h);Lt.position.set(le,-.265,0),K.add(Lt)}const ft=Bv(U);for(const le of[-.068,.068]){const Lt=new st(new ee(.022,.022,1.18,12),ft);Lt.rotation.z=Math.PI*.5,Lt.position.set(0,-.275,le),K.add(Lt)}for(let le=-2;le<=2;le++){const Lt=new st(new Xt(.012,.012,.31),h);Lt.position.set(le*.26,-.322,0),K.add(Lt)}for(const le of[-.11,.11]){const Lt=new st(new Xt(1.22,.01,.01),h);Lt.position.set(0,-.322,le),K.add(Lt)}const zt=new st(new ee(.01,.01,.22,6),Q);zt.position.set(-.18,-.11,.05),K.add(zt);const Yt=new pa({map:F,color:U,transparent:!0,opacity:.28,depthWrite:!1,blending:mi}),kt=new Cr(Yt);kt.position.set(0,-.32,0),kt.scale.set(2,.88,1),K.add(kt);const Zt=new Bn({map:L,color:U,transparent:!0,opacity:.11,depthWrite:!1,side:Jn,blending:mi}),pe=new st(new ee(.32,1.55,2.75,16,1,!0),Zt);pe.position.set(0,-1.68,0),K.add(pe),e.add(K);const wt={color:new qt(U),intensity:I,distance:J};re.push({pos:new N(Z,Pe-.52,it),light:wt,bulbMat:ft,haloMat:Yt,coneMat:Zt,baseColor:new qt(U),offColor:new qt(1447444),flicker:W,phase:Math.random()*100,baseIntensity:I,isOn:!0})};yn(1,1,9383462,2.5,11,!1),yn(6,1,9736582,2.6,12,!0),yn(11,1,8685950,2.2,10,!0),yn(2,5,9275772,2.3,11,!0),yn(6,5,9999234,2.8,12,!0),yn(10,5,8620157,2.1,10,!1),yn(1,9,8815222,2.1,10,!0),yn(6,9,9275772,2.4,11,!1),yn(11,9,9383462,2.7,11,!1);const Va=(D,B,U,I,J,W,Z=!0)=>{const it=new st(xe(U,I,J,1.4),W);return it.position.set(D,I*.5,B),it.castShadow=!0,it.receiveShadow=!0,e.add(it),Z&&ot.push({minX:D-U*.5,maxX:D+U*.5,minZ:B-J*.5,maxZ:B+J*.5}),it},Ti=(D,B,U="olive")=>{const I=new tn;I.position.set(D,.47,B);const J=U==="red"?v:m,W=new st(new ee(.305,.305,.92,36),J);W.castShadow=!0,W.receiveShadow=!0,I.add(W);for(const K of[-1,1]){const lt=new st(new Di(.302,.016,12,36),h);lt.rotation.x=Math.PI*.5,lt.position.y=K*.456,I.add(lt)}for(const K of[-.16,.16]){const lt=new st(new Di(.307,.015,10,36),J);lt.rotation.x=Math.PI*.5,lt.position.y=K,I.add(lt)}const Z=new st(new ee(.288,.288,.012,36),h);Z.position.y=.448,I.add(Z);for(const[K,lt,St]of[[.14,.08,.036],[-.15,-.07,.02]]){const ft=new st(new ee(St*1.25,St*1.35,.02,16),c);ft.position.set(K,.458,lt),I.add(ft);const zt=new st(new ee(St,St,.022,6),$);zt.position.set(K,.468,lt),I.add(zt)}e.add(I);const it=j(D,B,.96,.96);Ft.push({kind:"barrel",mesh:I,shadow:it,radius:.318,height:.94,material:"metal",mass:16})},Wn=(D,B,U,I,J,W,Z=0,it=!0,K=0)=>{const lt=new tn;lt.position.set(D,U+J*.5,B),lt.rotation.y=Z;const St=d[K%d.length],ft=d[(K+1)%d.length],zt=new st(new Xt(I-.05,J-.05,W-.05),St);zt.castShadow=!0,zt.receiveShadow=!0,lt.add(zt);const Yt=.048,kt=.068;for(const Lt of[-1,1])for(const ve of[-1,1]){const Be=new st(new Xt(kt,J,kt),ft);Be.position.set(Lt*(I*.5-kt*.45),0,ve*(W*.5-kt*.45)),lt.add(Be);for(const Sn of[-1,1]){const bn=new st(new Xt(.082,.082,.082),et);bn.position.set(Lt*(I*.5-.036),Sn*(J*.5-.036),ve*(W*.5-.036)),lt.add(bn)}}for(const Lt of[-1,1]){for(const ve of[-1,1]){const Be=new st(new Xt(I,kt,Yt),ft);Be.position.set(0,Lt*(J*.5-kt*.45),ve*(W*.5-Yt*.45)),lt.add(Be)}for(const ve of[-1,1]){const Be=new st(new Xt(Yt,kt,W),ft);Be.position.set(ve*(I*.5-Yt*.45),Lt*(J*.5-kt*.45),0),lt.add(Be)}}const Zt=Math.hypot(I-kt*1.4,J-kt*1.4),pe=Math.atan2(J-kt*1.4,I-kt*1.4),wt=K%2===0?1:-1;for(const Lt of[-1,1]){const ve=new st(new Xt(Zt,.056,.026),ft);ve.position.set(0,0,Lt*(W*.5-.022)),ve.rotation.z=(Lt>0?pe:-pe)*wt,lt.add(ve)}e.add(lt);const le=U===0?j(D,B,I*1.48,W*1.48):null;return Ft.push({kind:"crate",mesh:lt,shadow:le,w:I,h:J,d:W,material:"wood",mass:U>0?7:28}),lt};Wn(3*ct+1.1,1*ct-1.1,0,.9,.9,.9,.04,!0,0),Wn(3*ct+1.08,1*ct-1.12,.9,.72,.72,.72,-.14,!1,2),Ti(1*ct-1.25,2*ct+.9,"olive"),Ti(1*ct-.62,2*ct+1.22,"red"),Wn(7*ct+1.2,1*ct-1.1,0,1,.85,.8,-.06,!0,1),Va(9*ct-1.25,1*ct-.9,.65,2.2,1.4,c),Ti(11*ct+1.25,2*ct+.7,"red"),Wn(1*ct-1.2,7*ct+1.1,0,.85,.85,.85,.08,!0,2),Ti(3*ct+1.2,7*ct-1.1,"olive"),Wn(5*ct+1.25,9*ct+1.1,0,.85,.78,1.18,.03,!0,1),Ti(7*ct+1.15,9*ct+1.2,"red");const si=(D,B,U="north")=>{const I=D*ct,J=B*ct,W=new tn;U==="north"?W.position.set(I,2.05,J-ct*.5+.008):U==="south"?(W.position.set(I,2.05,J+ct*.5-.008),W.rotation.y=Math.PI):U==="west"?(W.position.set(I-ct*.5+.008,2.05,J),W.rotation.y=Math.PI*.5):(W.position.set(I+ct*.5-.008,2.05,J),W.rotation.y=-Math.PI*.5);const Z=new st(new Xt(.3,.22,.016),et);Z.position.z=.008,W.add(Z);const it=new ee(.008,.008,.012,6);for(const Cn of[-.125,.125])for(const qn of[-.088,.088]){const ai=new st(it,Ut);ai.rotation.x=Math.PI*.5,ai.position.set(Cn,qn,.02),W.add(ai)}const K=new st(new Xt(.256,.184,.068),et);K.position.z=.05,W.add(K);const lt=new st(new gn(.252,.18),y);lt.position.z=.085,W.add(lt);for(const Cn of[-.132,.132])for(const qn of[-.048,0,.048]){const ai=new st(new Xt(.012,.012,.056),et);ai.position.set(Cn,qn,.05),W.add(ai)}const St=new st(new Xt(.272,.012,.098),et);St.position.set(0,.094,.062),W.add(St);const ft=-.052,zt=-.004,Yt=new st(new ee(.052,.056,.028,20),et);Yt.rotation.x=Math.PI*.5,Yt.position.set(ft,zt,.094),W.add(Yt);const kt=new st(new Di(.045,.0055,8,22),Q);kt.position.set(ft,zt,.106),W.add(kt);const Zt=new st(new ee(.043,.043,.008,20),w);Zt.rotation.x=Math.PI*.5,Zt.position.set(ft,zt,.106),W.add(Zt);const pe=new st(new Di(.036,.003,6,20),$);pe.position.set(ft,zt,.111),W.add(pe);const wt=new st(new Xt(.088,.005,.005),et);wt.position.set(ft,zt,.116),W.add(wt);const le=new st(new Xt(.005,.088,.005),et);le.position.set(ft,zt,.116),W.add(le);const Lt=.068,ve=.024,Be=new st(new ee(.019,.022,.018,14),et);Be.rotation.x=Math.PI*.5,Be.position.set(Lt,ve,.09),W.add(Be);const Sn=new Bn({color:5208136}),bn=new st(new Pc(.011,12,8),Sn);bn.scale.set(1,1,.65),bn.position.set(Lt,ve,.096),W.add(bn);const be=new st(new Xt(.044,.006,.022),et);be.position.set(Lt,ve+.019,.098),W.add(be);const Ue=new st(new ee(.015,.017,.032,8),$);Ue.position.set(.06,.112,.048),W.add(Ue);const Dn=new st(new ee(.011,.011,.52,8),gt);Dn.position.set(.06,.38,.048),W.add(Dn);const Ee=new st(new Xt(.046,.022,.036),et);Ee.position.set(.06,.48,.038),W.add(Ee),e.add(W),se.push({pos:W.position.clone(),ledMat:Sn,cooldown:0,alertTimer:0})};t===1?(si(5,1,"north"),si(6,5,"north"),si(7,9,"south")):(si(5,1,"north"),si(6,7,"north"),si(7,9,"south"));const Xn=11*ct+ct*.49,wi=9*ct,ls=new st(new Xt(.14,2.65,2.15),_);if(ls.position.set(Xn,1.325,wi),e.add(ls),t===2){const D=new st(new gn(2.15,2.65),new Bn({color:9345180}));D.rotation.y=-Math.PI*.5,D.position.set(Xn+.06,1.325,wi),e.add(D)}const Ga=new st(tt,et);Ga.position.set(Xn-.03,2.76,wi),e.add(Ga);const ka=new Bn({color:9383210}),Ha=new st(new Xt(.08,.14,.45),ka);Ha.position.set(Xn-.08,2.98,wi),e.add(Ha);const Wa={type:"elevator",label:t===1?"Лифт закрыт":"Шлюз заблокирован",mesh:ls,open:!1,openProgress:0,baseY:1.325,hitPos:new N(Xn-.2,1.4,wi),radius:1.45};Wt.push(Wa);let $s=null;const Xa=[],Zs=(D,B,U,I=!1,J=0,W=0,Z=0)=>{const it=D*ct+W,K=B*ct+Z;let lt=.82,St=it,ft=K;if(I)lt=.834,St=it+.22,ft=K-.12;else{const Yt=$o(it,K,ut,J,.74,.66,.48);e.add(Yt.group),ot.push({minX:it-.33,maxX:it+.33,minZ:K-.24,maxZ:K+.24}),lt=Yt.topY+.006}const zt=r_(St,ft,lt,J+.15,x);e.add(zt),Wt.push({type:"note",noteId:U,label:"Прочитать журнал",group:zt,hitPos:new N(St,lt+.04,ft),radius:.9,collected:!1})},A=(D,B,U,I=0,J=0,W=0)=>{const Z=D*ct+J,it=B*ct+W,K=$o(Z,it,ut,I,.72,.68,.48);e.add(K.group),j(Z,it,1.02,.78),Ft.push({kind:"table",mesh:K.group,w:.68,h:.72,d:.48,material:"metal"}),ot.push({minX:Z-.34,maxX:Z+.34,minZ:it-.24,maxZ:it+.24});const lt=s_(ut);lt.group.rotation.order="YXZ",lt.group.rotation.z=Math.PI*.5,lt.group.rotation.y=.42,lt.group.position.set(Z-.04,K.topY+.045,it+.02),e.add(lt.group);const St=new Cr(new pa({map:F,color:lt.haloColor,transparent:!0,opacity:.42,depthWrite:!1,blending:mi}));St.position.set(Z-.04,K.topY+.14,it+.02),St.scale.set(.62,.42,1),e.add(St);const ft=new st(new ee(.032,.032,.022,12),h);ft.position.set(Z+.16,K.topY+.011,it-.08),e.add(ft),Wt.push({type:"battery",id:U,label:"Батарейка для фонаря",group:lt.group,halo:St,hitPos:new N(Z,K.topY+.08,it),radius:.85,collected:!1})};if(t===1){const D=11*ct,B=9*ct+ct*.5-.09,U=new tn;U.position.set(D,1.42,B);const I=new st(new Xt(.96,1.06,.18),et);U.add(I);const J=new st(new gn(.94,1.04),P);J.rotation.y=Math.PI,J.position.z=-.092,U.add(J);for(const lt of[-.32,.32]){const St=new st(new ee(.016,.016,.09,8),Ut);St.position.set(.475,lt,-.09),U.add(St)}const W=new st(new Xt(.04,.14,.03),Ut);W.position.set(-.42,0,-.105),U.add(W);const Z=[];for(let lt=0;lt<3;lt++){const St=(lt-1)*.255,ft=new st(new Xt(.16,.34,.03),Q);ft.position.set(St,.01,-.105),U.add(ft);for(const kt of[-.12,.12]){const Zt=new st(new Xt(.09,.036,.048),$);Zt.position.set(St,.01+kt,-.125),U.add(Zt)}const zt=new _e({color:1710359,emissive:9383210,emissiveIntensity:1.05,roughness:.4}),Yt=new st(new ee(.022,.022,.028,12),zt);Yt.rotation.x=Math.PI*.5,Yt.position.set(St,.22,-.102),U.add(Yt),Z.push(zt)}for(const lt of[-.26,-.09,.22]){const St=new st(new ee(.026,.03,.055,8),$);St.position.set(lt,-.555,-.01),U.add(St);const ft=new st(new ee(.018,.018,.88,8),gt);ft.position.set(lt,-1,-.01),U.add(ft)}const it={color:new qt(9383210),intensity:1.4,distance:4.5,pos:new N(D,1.57,B-.55)};e.add(U),$s={type:"panel",label:"Щиток",mesh:I,installed:0,slotMeshes:Z,panelLight:it,hitPos:new N(D,1.42,B-.18),radius:1.1},Wt.push($s);const K=(lt,St,ft,zt=0,Yt=0,kt=0)=>{const Zt=lt*ct+Yt,pe=St*ct+kt,wt=$o(Zt,pe,ut,zt,.82,.84,.56);e.add(wt.group),j(Zt,pe,1.24,.92),Ft.push({kind:"table",mesh:wt.group,w:.84,h:.82,d:.56,material:"metal"}),ot.push({minX:Zt-.42,maxX:Zt+.42,minZ:pe-.28,maxZ:pe+.28});const le=new st(new Xt(.46,.012,.28),Q);le.position.set(Zt,wt.topY+.006,pe),le.rotation.y=zt,e.add(le);const Lt=a_(ut);Lt.group.position.set(Zt,wt.topY+.068,pe),Lt.group.rotation.y=zt+.08,e.add(Lt.group);const ve=new Cr(new pa({map:F,color:Lt.haloColor,transparent:!0,opacity:.48,depthWrite:!1,blending:mi}));ve.position.set(Zt,wt.topY+.18,pe),ve.scale.set(.75,.48,1),e.add(ve),Wt.push({type:"fuse",id:ft,label:"Предохранитель для щитка",group:Lt.group,halo:ve,hitPos:new N(Zt,wt.topY+.09,pe),radius:.9,collected:!1})};K(11,1,"f1",0,0,-1.18),K(1,9,"f2",Math.PI,0,1.18),K(6,5,"f3",0,0,-1.18),A(6,1,"b1",0,0,-1.18),A(1,5,"b2",Math.PI*.5,-1.18,0),Zs(11,1,"n1",!0,0,0,-1.18),Zs(1,9,"n2",!0,Math.PI,0,1.18)}else{const D=[[11,1,"v1",Math.PI],[1,9,"v2",0]];for(const[B,U,I,J]of D){const W=B*ct,Z=U*ct,it=o_(W,Z,ut);it.group.rotation.y=J,e.add(it.group),ot.push({minX:W-.28,maxX:W+.28,minZ:Z-.28,maxZ:Z+.28});const K={type:"valve",id:I,label:"Сбросить давление",wheel:it.wheel,light:it.light,valveRed:it.valveRed,turned:!1,turnProgress:0,hitPos:new N(W,1.32,Z),radius:1.15};Xa.push(K),Wt.push(K)}A(6,4,"b3",0,0,-1.05),A(6,9,"b4",Math.PI,0,1.18),Zs(9,9,"n3",!1,Math.PI,0,1.18)}return{stage:t,levelGroup:e,colliders:ot,wallBoxes:Nt,physicsSpecs:Ft,puddles:Ot,lamps:re,sensors:se,interactables:Wt,patrolTiles:Ht,elevatorTarget:Wa,elevIndicatorMat:ka,elevatorLamp:re[re.length-1],panelTarget:$s,valves:Xa,spawnPlayer:{x:1*ct,z:1*ct,yaw:-Math.PI*.5},spawnEntity:t===1?{x:10*ct,z:5*ct}:{x:10*ct,z:3*ct}}}function au(s,t=4,e=!1){const n=Math.floor(s.sampleRate*t),i=s.createBuffer(1,n,s.sampleRate),a=i.getChannelData(0);let r=0,o=0,l=0,c=0,h=0,u=0,d=0;for(let f=0;f<n;f++){const g=Math.random()*2-1;e?(r=.99886*r+g*.0555179,o=.99332*o+g*.0750759,l=.969*l+g*.153852,c=.8665*c+g*.3104856,h=.55*h+g*.5329522,u=-.7616*u-g*.016898,a[f]=(r+o+l+c+h+u+d+g*.5362)*.11,d=g*.115926):a[f]=g}return i}function l_(s,t=3.2,e=2.6){const n=s.sampleRate,i=Math.floor(n*t),a=s.createBuffer(2,i,n),r=[[.011,.55],[.019,.42],[.027,.36],[.038,.3],[.049,.24],[.067,.19]];for(let o=0;o<2;o++){const l=a.getChannelData(o);let c=0;for(let u=0;u<i;u++){const d=u/i,f=(Math.random()*2-1)*Math.pow(1-d,e),g=.28+.6*d;c=c*g+f*(1-g),l[u]=c*.66}const h=o===0?0:.0024;for(const[u,d]of r){const f=Math.floor((u+h)*n);if(f+3<i){const g=(f+o)%2===0?1:-1;l[f]+=g*d*.75,l[f+1]+=g*d*.38,l[f+2]-=g*d*.18}}}return a}class c_{constructor(){this.ctx=null,this.master=null,this.dryBus=null,this.reverbSend=null,this.noiseBuf=null,this.pinkBuf=null,this.volume=.85,this.muted=!1,this.initialized=!1,this.lampNodes=[],this.entityPanner=null,this.entityOccFilter=null,this.entityOccGain=null,this.entityOccRevSend=null,this.entityBreathGain=null,this.entityBreathFilter=null,this.entityStepTimer=0,this.occTimer=0,this.precomputed=null,this.prewarmPromise=null,this.lastListenerPos={x:0,y:1.6,z:0},this.droneGain=null,this.tensionFilter=null,this.heartTimer=0,this.breathTimer=0,this.ambientEventTimer=2.5,this.powerHumOsc=null,this.powerHumGain=null,this.stepIndex=0,this.lastStepPitch=1,this.lastEntityStepPitch=1,this.brownBuf=null,this.forwardTmp={x:0,y:0,z:-1},this.upTmp={x:0,y:1,z:0}}prewarm(){return this.prewarmPromise?this.prewarmPromise:(this.prewarmPromise=new Promise(t=>{try{const e=new Worker(new URL(""+new URL("audioWorker-BuvdOZqo.js",import.meta.url).href,import.meta.url),{type:"module"});e.onmessage=n=>{this.precomputed=n.data,e.terminate(),t()},e.onerror=()=>{e.terminate(),t()},e.postMessage({sampleRate:48e3})}catch{t()}}),this.prewarmPromise)}_wrapBuffer(t,e){const n=this.ctx.createBuffer(1,t.length,e);return n.copyToChannel(t,0),n}init(){if(this.initialized){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.precomputed;e&&e.sampleRate===this.ctx.sampleRate?(this.noiseBuf=this._wrapBuffer(e.white,e.sampleRate),this.pinkBuf=this._wrapBuffer(e.pink,e.sampleRate),this.brownBuf=this._wrapBuffer(e.brown,e.sampleRate)):e?(this.noiseBuf=this._wrapBuffer(e.white,e.sampleRate),this.pinkBuf=this._wrapBuffer(e.pink,e.sampleRate),this.brownBuf=this._wrapBuffer(e.brown,e.sampleRate)):(this.noiseBuf=au(this.ctx,4,!1),this.pinkBuf=au(this.ctx,5,!0),this.brownBuf=(()=>{const r=Math.floor(this.ctx.sampleRate*4),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),l=o.getChannelData(0);let c=0;for(let h=0;h<r;h++){const u=Math.random()*2-1;c=(c+.045*u)/1.045,l[h]=c*3.4}return o})());const n=this.ctx.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=18,n.ratio.value=6,n.attack.value=.008,n.release.value=.16,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(n),n.connect(this.ctx.destination),this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=1,this.dryBus.connect(this.master);const i=this.ctx.createConvolver();if(e&&e.irL&&e.irR){const r=this.ctx.createBuffer(2,e.irL.length,e.sampleRate);r.copyToChannel(e.irL,0),r.copyToChannel(e.irR,1),i.buffer=r}else i.buffer=l_(this.ctx,3.1,2.5);this.precomputed=null;const a=this.ctx.createGain();a.gain.value=.42,this.reverbSend=this.ctx.createGain(),this.reverbSend.gain.value=1,this.reverbSend.connect(i),i.connect(a),a.connect(this.master),this._startAmbientBeds(),this._setupEntityLoop(),this.initialized=!0}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.04)}setPaused(t){if(!this.ctx||!this.master)return;const e=t?this.volume*.22:this.volume;this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.08)}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}_startAmbientBeds(){const t=this.ctx.currentTime;this.droneGain=this.ctx.createGain(),this.droneGain.gain.value=.13,this.tensionFilter=this.ctx.createBiquadFilter(),this.tensionFilter.type="lowpass",this.tensionFilter.frequency.value=110,this.tensionFilter.Q.value=2.2;const e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=38;const n=this.ctx.createOscillator();n.type="triangle",n.frequency.value=57.1;const i=this.ctx.createOscillator();i.type="sine",i.frequency.value=29;const a=this.ctx.createGain();a.gain.value=.35;const r=this.ctx.createGain();r.gain.value=.22;const o=this.ctx.createGain();o.gain.value=.55,e.connect(a),a.connect(this.tensionFilter),n.connect(r),r.connect(this.tensionFilter),i.connect(o),o.connect(this.tensionFilter),this.tensionFilter.connect(this.droneGain),this.droneGain.connect(this.dryBus);const l=this.ctx.createBufferSource();l.buffer=this.pinkBuf,l.loop=!0;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=195,c.Q.value=2.4;const h=this.ctx.createOscillator();h.frequency.value=.085;const u=this.ctx.createGain();u.gain.value=78,h.connect(u),u.connect(c.frequency);const d=this.ctx.createGain();d.gain.value=.095,l.connect(c),c.connect(d),d.connect(this.dryBus),d.connect(this.reverbSend),this.powerHumOsc=this.ctx.createOscillator(),this.powerHumOsc.type="sawtooth",this.powerHumOsc.frequency.value=50;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=180,this.powerHumGain=this.ctx.createGain(),this.powerHumGain.gain.value=0,this.powerHumOsc.connect(f),f.connect(this.powerHumGain),this.powerHumGain.connect(this.dryBus),e.start(t),n.start(t),i.start(t),l.start(t),h.start(t),this.powerHumOsc.start(t)}_makePanner(t,e,n,i=1.6,a=24,r=1.6){const o=this.ctx.createPanner();return o.panningModel="HRTF",o.distanceModel="inverse",o.refDistance=i,o.maxDistance=a,o.rolloffFactor=r,o.positionX.value=t,o.positionY.value=e,o.positionZ.value=n,o}_connectOccludedPanner(t,e=3.2,n=26,i=.9,a=.42){const r=this._makePanner(t.x,t.y,t.z,e,n,i);r.panningModel="equalpower";const o=this.lastListenerPos,l=Yo(o.x,o.z,t.x,t.z),c=Math.hypot(t.x-o.x,t.z-o.z),h=[16e3,920,460,260][l],u=18e3/(1+Math.max(0,c-5)*.09),d=this.ctx.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.min(h,u),d.Q.value=.72;const f=this.ctx.createGain();f.gain.value=[1,.76,.54,.34][l];const g=this.ctx.createGain();return g.gain.value=a+l*.12,r.connect(d),d.connect(f),f.connect(this.dryBus),d.connect(g),g.connect(this.reverbSend),r}registerFlickerLamps(t){if(this.initialized){for(const e of this.lampNodes)try{e.osc.stop(),e.panner.disconnect()}catch{}this.lampNodes=[];for(const e of t){if(!e.flicker)continue;const n=this._makePanner(e.pos.x,e.pos.y,e.pos.z,1,14,1.9),i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=98+Math.random()*6;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=260,a.Q.value=3.2;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=1800;const o=this.ctx.createGain();o.gain.value=0,i.connect(a),a.connect(o),o.connect(n),n.connect(r),r.connect(this.dryBus),r.connect(this.reverbSend),i.start(),this.lampNodes.push({lamp:e,osc:i,gain:o,panner:n,occFilter:r})}}}_setupEntityLoop(){this.entityPanner=this._makePanner(0,1.5,-20,3,32,1.05),this.entityPanner.panningModel="equalpower",this.entityOccFilter=this.ctx.createBiquadFilter(),this.entityOccFilter.type="lowpass",this.entityOccFilter.frequency.value=12e3,this.entityOccFilter.Q.value=.72,this.entityOccGain=this.ctx.createGain(),this.entityOccGain.gain.value=1,this.entityOccRevSend=this.ctx.createGain(),this.entityOccRevSend.gain.value=.65,this.entityPanner.connect(this.entityOccFilter),this.entityOccFilter.connect(this.entityOccGain),this.entityOccGain.connect(this.dryBus),this.entityOccFilter.connect(this.entityOccRevSend),this.entityOccRevSend.connect(this.reverbSend);const t=this.ctx.createBufferSource();t.buffer=this.pinkBuf,t.loop=!0,this.entityBreathFilter=this.ctx.createBiquadFilter(),this.entityBreathFilter.type="bandpass",this.entityBreathFilter.frequency.value=320,this.entityBreathFilter.Q.value=5.5;const e=this.ctx.createOscillator();e.frequency.value=.55;const n=this.ctx.createGain();n.gain.value=140,e.connect(n),n.connect(this.entityBreathFilter.frequency),this.entityBreathGain=this.ctx.createGain(),this.entityBreathGain.gain.value=.08,t.connect(this.entityBreathFilter),this.entityBreathFilter.connect(this.entityBreathGain),this.entityBreathGain.connect(this.entityPanner),t.start(),e.start()}updateListener(t){if(!this.initialized||!this.ctx)return;const e=this.ctx.listener,n=t.position;this.lastListenerPos.x=n.x,this.lastListenerPos.y=n.y,this.lastListenerPos.z=n.z,t.updateMatrixWorld();const i=t.matrixWorld.elements,a=-i[8],r=-i[9],o=-i[10],l=i[4],c=i[5],h=i[6];if(e.positionX){const u=this.ctx.currentTime;e.positionX.setTargetAtTime(n.x,u,.01),e.positionY.setTargetAtTime(n.y,u,.01),e.positionZ.setTargetAtTime(n.z,u,.01),e.forwardX.setTargetAtTime(a,u,.01),e.forwardY.setTargetAtTime(r,u,.01),e.forwardZ.setTargetAtTime(o,u,.01),e.upX.setTargetAtTime(l,u,.01),e.upY.setTargetAtTime(c,u,.01),e.upZ.setTargetAtTime(h,u,.01)}else e.setPosition&&(e.setPosition(n.x,n.y,n.z),e.setOrientation(a,r,o,l,c,h))}update(t,e){if(!this.initialized||!this.ctx||e.paused||e.ended)return;const n=this.ctx.currentTime;this.occTimer-=t;const i=this.occTimer<=0;if(i&&(this.occTimer=.1),this.entityPanner&&e.entityPos){this.entityPanner.positionX.setTargetAtTime(e.entityPos.x,n,.03),this.entityPanner.positionY.setTargetAtTime(1.55,n,.03),this.entityPanner.positionZ.setTargetAtTime(e.entityPos.z,n,.03);const o=e.entityMode==="chase";if(this.entityBreathGain.gain.setTargetAtTime(o?.52:.24,n,.12),this.entityBreathFilter.frequency.setTargetAtTime(o?680:380,n,.15),i&&this.entityOccFilter&&e.playerPos){const l=Yo(e.playerPos.x,e.playerPos.z,e.entityPos.x,e.entityPos.z),c=[16e3,1050,560,340][l],h=18e3/(1+Math.max(0,e.entityDist-4)*.09);this.entityOccFilter.frequency.setTargetAtTime(Math.min(c,h),n,.075),this.entityOccGain.gain.setTargetAtTime([1,.78,.56,.36][l],n,.08),this.entityOccRevSend.gain.setTargetAtTime(.55+l*.12,n,.09)}e.entityStepped&&this.playEntityStep(o?.92:.62)}const a=Math.max(0,Math.min(1,1-(e.entityDist-2.2)/16));this.droneGain&&this.tensionFilter&&(this.droneGain.gain.setTargetAtTime(.11+a*.24,n,.15),this.tensionFilter.frequency.setTargetAtTime(95+a*240,n,.18));for(const o of this.lampNodes){const l=o.lamp.isOn?.018:0;if(o.gain.gain.setTargetAtTime(l,n,.015),i&&o.occFilter&&e.playerPos){const c=Yo(e.playerPos.x,e.playerPos.z,o.lamp.pos.x,o.lamp.pos.z);o.occFilter.frequency.setTargetAtTime([2800,620,280,160][c],n,.12)}}let r=0;if(a>.16||e.stamina<.35){const o=Math.max(a,(.35-e.stamina)*1.6),l=64+o*96;this.heartTimer-=t,this.heartTimer<=0&&(this.heartTimer=60/l,this.playHeartbeat(Math.min(1,o)),r=Math.min(1,o))}if(e.stamina<.72||a>.45){const o=Math.max((.72-e.stamina)/.72,(a-.35)*1.1);this.breathTimer-=t,this.breathTimer<=0&&(this.breathTimer=1.65-o*.78,this.playPlayerBreath(Math.max(.1,Math.min(.85,o))))}return this.ambientEventTimer-=t,this.ambientEventTimer<=0&&(this.ambientEventTimer=2.6+Math.random()*5.2,this._triggerAmbientEvent(e.playerPos)),r}playFootstep(t,e,n){if(!this.initialized||!this.brownBuf)return;const i=this.ctx.currentTime,a=this.stepIndex++%2===0;let r=.84+Math.random()*.34;Math.abs(r-this.lastStepPitch)<.08&&(r=r>1?r-.14:r+.14),this.lastStepPitch=r;const o=a?.96:1.05,c=(n?.15:e?.42:.27)*(.86+Math.random()*.28),h=this.ctx.createStereoPanner();h.pan.value=(a?-.13:.13)+(Math.random()-.5)*.05,h.connect(this.dryBus);const u=this.ctx.createGain();u.gain.value=t?.42:e?.36:.26,h.connect(u),u.connect(this.reverbSend);const d=e?.095:n?.065:.082,f=this.ctx.createBufferSource();f.buffer=this.brownBuf;const g=Math.random()*3.1,M=this.ctx.createBiquadFilter();M.type="bandpass",M.frequency.value=(e?118:96)*r*o,M.Q.value=1.6+Math.random()*.9;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.value=(t?290:255)*r*(.9+Math.random()*.25),p.Q.value=1.4+Math.random()*.8;const m=this.ctx.createGain();m.gain.setValueAtTime(.001,i),m.gain.linearRampToValueAtTime(c*1.15,i+.004+Math.random()*.004),m.gain.exponentialRampToValueAtTime(.001,i+d),f.connect(M),f.connect(p),M.connect(m),p.connect(m),m.connect(h),f.start(i,g,d+.02);const v=(e?.036:n?.092:.062)*(.85+Math.random()*.35),b=(e?.075:.115)*(.85+Math.random()*.3),_=this.ctx.createBufferSource();_.buffer=this.pinkBuf;const C=this.ctx.createBiquadFilter();C.type="bandpass";const y=(t?520:380)*r;C.frequency.setValueAtTime(y,i+v),C.frequency.exponentialRampToValueAtTime(y*(1.85+Math.random()*.55),i+v+b),C.Q.value=t?.9:1.5+Math.random()*.7;const w=this.ctx.createGain();w.gain.setValueAtTime(.001,i+v),w.gain.linearRampToValueAtTime(c*(t?.52:.34),i+v+.014),w.gain.exponentialRampToValueAtTime(.001,i+v+b),_.connect(C),C.connect(w),w.connect(h),_.start(i+v,Math.random()*3.8,b+.03);const x=t?1:e?3+Math.floor(Math.random()*2):2+Math.floor(Math.random()*2);for(let E=0;E<x;E++){const P=i+.008+Math.random()*(v+.075),L=.007+Math.random()*.013,F=this.ctx.createBufferSource();F.buffer=this.pinkBuf;const G=this.ctx.createBiquadFilter();G.type="bandpass",G.frequency.value=950+Math.random()*1950,G.Q.value=3.6+Math.random()*2.4;const X=this.ctx.createGain(),O=c*(.045+Math.random()*.11);X.gain.setValueAtTime(.001,P),X.gain.linearRampToValueAtTime(O,P+.002),X.gain.exponentialRampToValueAtTime(.001,P+L),F.connect(G),G.connect(X),X.connect(h),F.start(P,Math.random()*3.5,L+.01)}if(t){const E=this.ctx.createBufferSource();E.buffer=this.brownBuf;const P=this.ctx.createBiquadFilter();P.type="lowpass",P.frequency.value=(e?480:340)*r;const L=this.ctx.createGain();L.gain.setValueAtTime(.001,i+.004),L.gain.linearRampToValueAtTime(c*.92,i+.011),L.gain.exponentialRampToValueAtTime(.001,i+.085),E.connect(P),P.connect(L),L.connect(h),E.start(i+.004,Math.random()*2.5,.11);const F=[{d:.008,f0:900,f1:1850,dur:.15,q:1,a:.46},{d:.038+Math.random()*.02,f0:2100,f1:980,dur:.19,q:1.45,a:.3}];for(const Y of F){const j=this.ctx.createBufferSource();j.buffer=this.pinkBuf;const Q=this.ctx.createBiquadFilter();Q.type="bandpass",Q.frequency.setValueAtTime(Y.f0*(.88+Math.random()*.24),i+Y.d),Q.frequency.exponentialRampToValueAtTime(Y.f1*(.88+Math.random()*.24),i+Y.d+Y.dur),Q.Q.value=Y.q;const et=this.ctx.createGain();et.gain.setValueAtTime(.001,i+Y.d),et.gain.linearRampToValueAtTime(c*Y.a,i+Y.d+.018),et.gain.exponentialRampToValueAtTime(.001,i+Y.d+Y.dur),j.connect(Q),Q.connect(et),et.connect(h),j.start(i+Y.d,Math.random()*3,Y.dur+.04)}const G=e?8:6;for(let Y=0;Y<G;Y++){const j=i+.022+Math.random()*.165,Q=.009+Math.random()*.014,et=520+Math.random()*1650,gt=this.ctx.createOscillator();gt.type="sine",gt.frequency.setValueAtTime(et,j),gt.frequency.exponentialRampToValueAtTime(et*(1.28+Math.random()*.36),j+Q);const ht=this.ctx.createGain(),Ct=c*(.045+Math.random()*.085);ht.gain.setValueAtTime(.001,j),ht.gain.linearRampToValueAtTime(Ct,j+.002),ht.gain.exponentialRampToValueAtTime(.001,j+Q),gt.connect(ht),ht.connect(h),gt.start(j),gt.stop(j+Q+.005)}const X=i+(e?.075:.115)+Math.random()*.03,O=this.ctx.createBufferSource();O.buffer=this.pinkBuf;const z=this.ctx.createBiquadFilter();z.type="bandpass",z.frequency.setValueAtTime(480+Math.random()*120,X),z.frequency.exponentialRampToValueAtTime(1180+Math.random()*240,X+.085),z.Q.value=1.9;const k=this.ctx.createGain();k.gain.setValueAtTime(.001,X),k.gain.linearRampToValueAtTime(c*.24,X+.016),k.gain.exponentialRampToValueAtTime(.001,X+.095),O.connect(z),z.connect(k),k.connect(h),O.start(X,Math.random()*3,.12)}if(!n||Math.random()<.6){const E=i+.02+Math.random()*.055,P=.08+Math.random()*.07,L=this.ctx.createBufferSource();L.buffer=this.pinkBuf;const F=this.ctx.createBiquadFilter();F.type="bandpass",F.frequency.value=1400+Math.random()*1100,F.Q.value=1.6;const G=this.ctx.createGain();G.gain.setValueAtTime(.001,E),G.gain.linearRampToValueAtTime(c*(.07+Math.random()*.07),E+.024),G.gain.exponentialRampToValueAtTime(.001,E+P),L.connect(F),F.connect(G),G.connect(h),L.start(E,Math.random()*3.8,P+.02)}}playEntityStep(t=.6){if(!this.initialized||!this.entityPanner||!this.brownBuf)return;const e=this.ctx.currentTime;let n=.8+Math.random()*.4;Math.abs(n-this.lastEntityStepPitch)<.1&&(n=n>1?n-.15:n+.15),this.lastEntityStepPitch=n;const i=this.ctx.createBufferSource();i.buffer=this.brownBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=110*n,a.Q.value=1.1;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=310*n,r.Q.value=1.3;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,e),o.gain.linearRampToValueAtTime(1.15*t,e+.008),o.gain.exponentialRampToValueAtTime(.001,e+.24),i.connect(a),i.connect(r),a.connect(o),r.connect(o),o.connect(this.entityPanner),i.start(e,Math.random()*2.8,.26);const l=.045+Math.random()*.06,c=.16+Math.random()*.18,h=this.ctx.createBufferSource();h.buffer=this.pinkBuf;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(640+Math.random()*340,e+l),u.frequency.exponentialRampToValueAtTime(310+Math.random()*140,e+l+c),u.Q.value=2.6+Math.random()*1.4;const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e+l),d.gain.linearRampToValueAtTime(.42*t,e+l+.045),d.gain.exponentialRampToValueAtTime(.001,e+l+c),h.connect(u),u.connect(d),d.connect(this.entityPanner),h.start(e+l,Math.random()*2.8,c+.03);for(let f=0;f<2;f++){const g=e+.015+Math.random()*.12,M=this.ctx.createBufferSource();M.buffer=this.pinkBuf;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.value=920+Math.random()*1200,p.Q.value=2.8;const m=this.ctx.createGain();m.gain.setValueAtTime(.001,g),m.gain.linearRampToValueAtTime(.18*t,g+.004),m.gain.exponentialRampToValueAtTime(.001,g+.025+Math.random()*.02),M.connect(p),p.connect(m),m.connect(this.entityPanner),M.start(g,Math.random()*3,.05)}}playFlashlightClick(t){if(!this.initialized)return;const e=this.ctx.currentTime;(t?[2400,1450]:[1850,980]).forEach((i,a)=>{const r=e+a*.022,o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=i,l.Q.value=4;const c=this.ctx.createGain();c.gain.setValueAtTime(.26,r),c.gain.exponentialRampToValueAtTime(.001,r+.022),o.connect(l),l.connect(c),c.connect(this.dryBus),o.start(r,Math.random(),.03)})}playPickup(t="fuse"){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(t==="stone"?760:980,e),i.frequency.exponentialRampToValueAtTime(t==="stone"?420:560,e+.11),i.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.24,e+.016),a.gain.exponentialRampToValueAtTime(.001,e+.13),n.connect(i),i.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2.5,.15);const r=this.ctx.createBufferSource();r.buffer=this.brownBuf;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=t==="battery"?190:t==="stone"?280:230;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e+.018),l.gain.linearRampToValueAtTime(t==="battery"?.42:.34,e+.024),l.gain.exponentialRampToValueAtTime(.001,e+.1),r.connect(o),o.connect(l),l.connect(this.dryBus),r.start(e+.018,Math.random()*2,.12);const c=t==="fuse"?[{d:.028,f:2150,dur:.024,a:.14},{d:.062,f:3180,dur:.018,a:.1}]:t==="stone"?[{d:.022,f:420,dur:.026,a:.18},{d:.024,f:960,dur:.016,a:.12}]:[{d:.032,f:1480,dur:.02,a:.13}];for(const h of c){const u=this.ctx.createOscillator();u.type="triangle",u.frequency.setValueAtTime(h.f+(Math.random()-.5)*140,e+h.d),u.frequency.exponentialRampToValueAtTime(h.f*.9,e+h.d+h.dur);const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e+h.d),d.gain.linearRampToValueAtTime(h.a,e+h.d+.002),d.gain.exponentialRampToValueAtTime(.001,e+h.d+h.dur),u.connect(d),d.connect(this.dryBus),d.connect(this.reverbSend),u.start(e+h.d),u.stop(e+h.d+h.dur+.008)}}playInstallFuse(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(42,e+.18);const i=this.ctx.createGain();i.gain.setValueAtTime(.45,e),i.gain.exponentialRampToValueAtTime(.001,e+.24),n.connect(i),i.connect(this.dryBus),i.connect(this.reverbSend),n.start(e),n.stop(e+.26);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2800,r.Q.value=3;const o=this.ctx.createGain();o.gain.setValueAtTime(.26,e+.05),o.gain.exponentialRampToValueAtTime(.001,e+.38),a.connect(r),r.connect(o),o.connect(this.reverbSend),a.start(e+.05,Math.random(),.36),this.powerHumGain&&this.powerHumOsc&&(this.powerHumOsc.frequency.setTargetAtTime(50+t*12,e,.25),this.powerHumGain.gain.setTargetAtTime(t*.045,e,.3))}playElevatorOpen(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(340,t),n.frequency.linearRampToValueAtTime(620,t+1.1),n.frequency.linearRampToValueAtTime(220,t+2.2),n.Q.value=4;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.42,t+.2),i.gain.linearRampToValueAtTime(.32,t+1.7),i.gain.exponentialRampToValueAtTime(.001,t+2.4),e.connect(n),n.connect(i),i.connect(this.dryBus),i.connect(this.reverbSend),e.start(t,0,2.5);const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(493.8,t+.05);const r=this.ctx.createGain();r.gain.setValueAtTime(.18,t+.05),r.gain.exponentialRampToValueAtTime(.001,t+1.6),a.connect(r),r.connect(this.reverbSend),a.start(t+.05),a.stop(t+1.7)}playHeartbeat(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=[{offset:0,freq:56,amp:.36*t},{offset:.19,freq:48,amp:.24*t}];for(const i of n){const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(i.freq,e+i.offset),a.frequency.exponentialRampToValueAtTime(24,e+i.offset+.12);const r=this.ctx.createGain();r.gain.setValueAtTime(.001,e+i.offset),r.gain.linearRampToValueAtTime(i.amp,e+i.offset+.015),r.gain.exponentialRampToValueAtTime(.001,e+i.offset+.16),a.connect(r),r.connect(this.dryBus),a.start(e+i.offset),a.stop(e+i.offset+.18)}}playPlayerBreath(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(420,e),i.frequency.linearRampToValueAtTime(640,e+.28),i.frequency.linearRampToValueAtTime(320,e+.72),i.Q.value=1.9;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.11*t,e+.22),a.gain.exponentialRampToValueAtTime(.001,e+.74),n.connect(i),i.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2,.78)}playSpotStinger(){if(!this.initialized)return;const t=this.ctx.currentTime;[103.8,110,293.6,311.1].forEach((n,i)=>{const a=this.ctx.createOscillator();a.type=i%2===0?"sawtooth":"triangle",a.frequency.setValueAtTime(n,t),a.frequency.exponentialRampToValueAtTime(n*.94,t+1.4);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(n*3.2,t),r.frequency.exponentialRampToValueAtTime(n*1.4,t+1.4),r.Q.value=2.6;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.16,t+.03),o.gain.exponentialRampToValueAtTime(.001,t+1.8),a.connect(r),r.connect(o),o.connect(this.dryBus),o.connect(this.reverbSend),a.start(t),a.stop(t+1.85)})}playCaughtScare(){if(!this.initialized||!this.brownBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.setValueAtTime(18e3,t),e.frequency.setValueAtTime(15e3,t+1.25),e.frequency.exponentialRampToValueAtTime(280,t+2.45),e.Q.value=.7;const n=this.ctx.createGain();n.gain.setValueAtTime(1.25,t),n.gain.setValueAtTime(1.05,t+1.35),n.gain.exponentialRampToValueAtTime(.001,t+2.65),e.connect(n),n.connect(this.dryBus);const i=this.ctx.createBufferSource();i.buffer=this.brownBuf;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=320;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(1.35,t+.008),r.gain.exponentialRampToValueAtTime(.001,t+.42),i.connect(a),a.connect(r),r.connect(e),r.connect(this.reverbSend),i.start(t,.2,.45);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=2100,l.Q.value=1.4;const c=this.ctx.createGain();c.gain.setValueAtTime(.82,t),c.gain.exponentialRampToValueAtTime(.001,t+.14),o.connect(l),l.connect(c),c.connect(e),o.start(t,.1,.16);for(let y=0;y<5;y++){const w=t+.04+y*.052+Math.random()*.02,x=this.ctx.createBufferSource();x.buffer=this.noiseBuf;const E=this.ctx.createBiquadFilter();E.type="bandpass",E.frequency.value=1950+Math.random()*2400,E.Q.value=4;const P=this.ctx.createGain();P.gain.setValueAtTime(.001,w),P.gain.linearRampToValueAtTime(.45-y*.05,w+.003),P.gain.exponentialRampToValueAtTime(.001,w+.04+Math.random()*.025),x.connect(E),E.connect(P),P.connect(e),x.start(w,Math.random()*2.5,.08)}const h=this.ctx.createWaveShaper(),u=new Float32Array(512);for(let y=0;y<512;y++){const w=y*2/512-1;u[y]=Math.tanh(w*2.4)}h.curve=u;const d=this.ctx.createBufferSource();d.buffer=this.pinkBuf;const f=this.ctx.createGain();f.gain.value=1.15,f.connect(h),h.connect(e),h.connect(this.reverbSend);const g=[{f0:540,f1:185,q:3.1,amp:.78},{f0:1240,f1:390,q:3.8,amp:.68},{f0:2550,f1:920,q:4.5,amp:.45}];for(const y of g){const w=this.ctx.createBiquadFilter();w.type="bandpass",w.frequency.setValueAtTime(y.f0,t+.015),w.frequency.exponentialRampToValueAtTime(y.f1,t+1.45),w.Q.value=y.q;const x=this.ctx.createGain();x.gain.setValueAtTime(.001,t+.015),x.gain.linearRampToValueAtTime(y.amp,t+.06),x.gain.exponentialRampToValueAtTime(.001,t+1.6),d.connect(w),w.connect(x),x.connect(f)}d.start(t+.015,Math.random()*1.5,1.65);const M=[{f0:73.4,f1:65.4,type:"sawtooth",amp:.22,lp:460},{f0:103.8,f1:98,type:"triangle",amp:.34,lp:900},{f0:466.2,f1:440,type:"sawtooth",amp:.14,lp:1800},{f0:493.9,f1:466.2,type:"sawtooth",amp:.14,lp:1950}];for(const y of M){const w=this.ctx.createOscillator();w.type=y.type,w.frequency.setValueAtTime(y.f0,t),w.frequency.exponentialRampToValueAtTime(y.f1,t+1.8);const x=this.ctx.createBiquadFilter();x.type="lowpass",x.frequency.value=y.lp;const E=this.ctx.createGain();E.gain.setValueAtTime(.001,t),E.gain.linearRampToValueAtTime(y.amp,t+.025),E.gain.exponentialRampToValueAtTime(.001,t+2.05),w.connect(x),x.connect(E),E.connect(e),E.connect(this.reverbSend),w.start(t),w.stop(t+2.1)}const p=t+.72,m=this.ctx.createBufferSource();m.buffer=this.brownBuf;const v=this.ctx.createBiquadFilter();v.type="lowpass",v.frequency.value=210;const b=this.ctx.createGain();b.gain.setValueAtTime(.001,p),b.gain.linearRampToValueAtTime(1.15,p+.012),b.gain.exponentialRampToValueAtTime(.001,p+.45),m.connect(v),v.connect(b),b.connect(this.dryBus),b.connect(this.reverbSend),m.start(p,.7,.5),setTimeout(()=>this.playHeartbeat(.9),1180);const _=this.ctx.createOscillator();_.type="sine",_.frequency.value=2850;const C=this.ctx.createGain();C.gain.setValueAtTime(.001,t+1.05),C.gain.linearRampToValueAtTime(.04,t+1.5),C.gain.exponentialRampToValueAtTime(.001,t+4.1),_.connect(C),C.connect(this.dryBus),_.start(t+1.05),_.stop(t+4.15)}playPaper(){if(!this.initialized)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=t+e*.055,i=this.ctx.createBufferSource();i.buffer=this.pinkBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1800+e*700+Math.random()*450,a.Q.value=1.8;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(.18-e*.03,n+.02),r.gain.exponentialRampToValueAtTime(.001,n+.11),i.connect(a),a.connect(r),r.connect(this.dryBus),i.start(n,Math.random()*3,.13)}}playValveTurn(){if(!this.initialized)return;const t=this.ctx.currentTime;for(let a=0;a<2;a++){const r=t+a*.34,o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(165+a*28,r),o.frequency.linearRampToValueAtTime(220+a*32,r+.18),o.frequency.linearRampToValueAtTime(135,r+.28);const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=540,l.Q.value=9;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,r),c.gain.linearRampToValueAtTime(.24,r+.05),c.gain.exponentialRampToValueAtTime(.001,r+.3),o.connect(l),l.connect(c),c.connect(this.dryBus),c.connect(this.reverbSend),o.start(r),o.stop(r+.32)}const e=this.ctx.createBufferSource();e.buffer=this.noiseBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(2600,t+.45),n.frequency.exponentialRampToValueAtTime(980,t+2.6),n.Q.value=1.1;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t+.45),i.gain.linearRampToValueAtTime(.42,t+.62),i.gain.exponentialRampToValueAtTime(.001,t+2.75),e.connect(n),n.connect(i),i.connect(this.dryBus),i.connect(this.reverbSend),e.start(t+.45,0,2.8)}playElevatorRide(){if(!this.initialized||!this.brownBuf)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.brownBuf;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(120,t),n.frequency.linearRampToValueAtTime(210,t+1.8),n.frequency.linearRampToValueAtTime(95,t+3.2);const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.65,t+.35),i.gain.setValueAtTime(.55,t+2.6),i.gain.exponentialRampToValueAtTime(.001,t+3.35),e.connect(n),n.connect(i),i.connect(this.dryBus),e.start(t,.2,3.4);const a=t+1.55,r=this.ctx.createBufferSource();r.buffer=this.brownBuf;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=115,o.Q.value=1.4;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(1.1,a+.01),l.gain.exponentialRampToValueAtTime(.001,a+.55),r.connect(o),o.connect(l),l.connect(this.dryBus),l.connect(this.reverbSend),r.start(a,1.1,.6);const c=this.ctx.createOscillator();c.type="triangle",c.frequency.setValueAtTime(210,a),c.frequency.exponentialRampToValueAtTime(84,a+.48);const h=this.ctx.createGain();h.gain.setValueAtTime(.28,a),h.gain.exponentialRampToValueAtTime(.001,a+.55),c.connect(h),h.connect(this.reverbSend),c.start(a),c.stop(a+.58)}playWindExit(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.pinkBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(360,t),n.frequency.linearRampToValueAtTime(720,t+1.4),n.frequency.linearRampToValueAtTime(280,t+3.4),n.Q.value=1.6;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.32,t+.9),i.gain.exponentialRampToValueAtTime(.001,t+3.6),e.connect(n),n.connect(i),i.connect(this.dryBus),e.start(t,0,3.7)}playSensorBeep(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this._connectOccludedPanner(t,2.8,26,1,.48);for(let i=0;i<2;i++){const a=e+i*.145,r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(i===0?1040:880,a);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=2200;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.24,a+.012),l.gain.exponentialRampToValueAtTime(.001,a+.098),r.connect(o),o.connect(l),l.connect(n),r.start(a),r.stop(a+.11)}}playCrouch(t){if(!this.initialized)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.pinkBuf;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(t?980:1240,e),i.frequency.linearRampToValueAtTime(t?620:1580,e+.24),i.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(t?.14:.16,e+.055),a.gain.exponentialRampToValueAtTime(.001,e+.28),n.connect(i),i.connect(a),a.connect(this.dryBus),n.start(e,Math.random()*2.5,.3);const r=this.ctx.createBufferSource();r.buffer=this.pinkBuf;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=t?380+Math.random()*110:510+Math.random()*130,o.Q.value=2.1;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e+.08),l.gain.linearRampToValueAtTime(.075,e+.11),l.gain.exponentialRampToValueAtTime(.001,e+.2),r.connect(o),o.connect(l),l.connect(this.dryBus),r.start(e+.08,Math.random()*3,.14);const c=this.ctx.createBufferSource();c.buffer=this.pinkBuf;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=t?390:510,h.Q.value=2.1;const u=this.ctx.createGain();u.gain.setValueAtTime(.001,e+.03),u.gain.linearRampToValueAtTime(t?.045:.058,e+.11),u.gain.exponentialRampToValueAtTime(.001,e+.29),c.connect(h),h.connect(u),u.connect(this.dryBus),c.start(e+.03,Math.random()*2.5,.28)}playThrow(){if(!this.initialized)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.brownBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(220,t),n.frequency.exponentialRampToValueAtTime(640,t+.08),n.frequency.exponentialRampToValueAtTime(190,t+.18),n.Q.value=1.05;const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.55,t+.045),i.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n),n.connect(i),i.connect(this.dryBus),e.start(t,Math.random()*2,.22)}playPhysicsImpact(t,e,n){if(!this.initialized||!this.brownBuf)return;const i=Math.max(0,Math.min(1,(e-.25)/5));if(i<.02)return;const a=this.ctx.currentTime,r=this._connectOccludedPanner(n,3.8,28,.85,.44),o=(.42+i*.92)*(.9+Math.random()*.2);if(t==="metal")[175+Math.random()*45,298+Math.random()*65,512+Math.random()*90].forEach((c,h)=>{const u=this.ctx.createOscillator();u.type=h===0?"triangle":"sine",u.frequency.setValueAtTime(c*(1+i*.08),a),u.frequency.exponentialRampToValueAtTime(c*.92,a+.28+i*.25);const d=this.ctx.createGain();d.gain.setValueAtTime(o*(.38/(h+1)),a),d.gain.exponentialRampToValueAtTime(.001,a+.26+i*.28),u.connect(d),d.connect(r),u.start(a),u.stop(a+.6)});else if(t==="wood"){const l=this.ctx.createBufferSource();l.buffer=this.brownBuf;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=145+i*95+Math.random()*40,c.Q.value=2.4;const h=this.ctx.createGain();h.gain.setValueAtTime(.001,a),h.gain.linearRampToValueAtTime(o*1.1,a+.005),h.gain.exponentialRampToValueAtTime(.001,a+.14+i*.12),l.connect(c),c.connect(h),h.connect(r),l.start(a,Math.random()*2.5,.3);const u=this.ctx.createBufferSource();u.buffer=this.noiseBuf;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.value=780+Math.random()*420,d.Q.value=3.2;const f=this.ctx.createGain();f.gain.setValueAtTime(o*.42,a),f.gain.exponentialRampToValueAtTime(.001,a+.055),u.connect(d),d.connect(f),f.connect(r),u.start(a,Math.random()*3,.08)}else{const l=(c,h,u)=>{const d=this.ctx.createBufferSource();d.buffer=this.brownBuf;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=(380+i*240)*u;const g=this.ctx.createGain();g.gain.setValueAtTime(.001,c),g.gain.linearRampToValueAtTime(o*1.45*h,c+.003),g.gain.exponentialRampToValueAtTime(.001,c+.055+i*.03),d.connect(f),f.connect(g),g.connect(r),d.start(c,Math.random()*2.4,.1);const M=[{f:(310+Math.random()*90)*u,dur:.032,a:.42},{f:(720+Math.random()*220)*u,dur:.024,a:.36},{f:(1280+Math.random()*380)*u,dur:.017,a:.22}];for(const p of M){const m=this.ctx.createOscillator();m.type="triangle",m.frequency.setValueAtTime(p.f,c),m.frequency.exponentialRampToValueAtTime(p.f*.93,c+p.dur);const v=this.ctx.createGain();v.gain.setValueAtTime(.001,c),v.gain.linearRampToValueAtTime(o*p.a*h,c+.0015),v.gain.exponentialRampToValueAtTime(.001,c+p.dur),m.connect(v),v.connect(r),m.start(c),m.stop(c+p.dur+.008)}};l(a,1,.94+Math.random()*.14),e>1.8&&l(a+.065+Math.random()*.045,.42,1.08+Math.random()*.12)}}playPhysicsScrape(t,e,n){if(!this.initialized)return;const i=Math.max(0,Math.min(1,(e-.18)/3.2));if(i<.05)return;const a=this.ctx.currentTime,r=this._connectOccludedPanner(n,3.4,24,.9,.25),o=this.ctx.createBufferSource();o.buffer=t==="metal"?this.pinkBuf:this.brownBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=t==="metal"?320+i*280+Math.random()*90:190+i*180+Math.random()*60,l.Q.value=t==="metal"?3.2:1.6;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,a),c.gain.linearRampToValueAtTime(i*(t==="metal"?.36:.44),a+.025),c.gain.exponentialRampToValueAtTime(.001,a+.15),o.connect(l),l.connect(c),c.connect(r),o.start(a,Math.random()*2.8,.17)}_triggerAmbientEvent(t){if(!this.initialized||!t)return;const e=this.ctx.currentTime,n=Math.random()*Math.PI*2,i=5+Math.random()*11,a=t.x+Math.cos(n)*i,r=t.z+Math.sin(n)*i,o=this._makePanner(a,.4+Math.random()*2.4,r,1.5,24,1.4);o.connect(this.dryBus),o.connect(this.reverbSend);const l=Math.random();if(l<.48){const c=this.ctx.createOscillator();c.type="sine";const h=780+Math.random()*900;c.frequency.setValueAtTime(h,e),c.frequency.exponentialRampToValueAtTime(h*2.1,e+.065);const u=this.ctx.createGain();u.gain.setValueAtTime(.001,e),u.gain.linearRampToValueAtTime(.11,e+.006),u.gain.exponentialRampToValueAtTime(.001,e+.14),c.connect(u),u.connect(o),c.start(e),c.stop(e+.15)}else if(l<.78){const c=this.ctx.createOscillator();c.type="triangle";const h=185+Math.random()*110;c.frequency.setValueAtTime(h,e),c.frequency.exponentialRampToValueAtTime(h*.76,e+.65);const u=this.ctx.createGain();u.gain.setValueAtTime(.22,e),u.gain.exponentialRampToValueAtTime(.001,e+.85),c.connect(u),u.connect(o),c.start(e),c.stop(e+.9)}else{const c=this.ctx.createOscillator();c.type="sawtooth";const h=140+Math.random()*120;c.frequency.setValueAtTime(h,e),c.frequency.linearRampToValueAtTime(h*1.38,e+.45),c.frequency.linearRampToValueAtTime(h*.92,e+1.05);const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=h*3.1,u.Q.value=10;const d=this.ctx.createGain();d.gain.setValueAtTime(.001,e),d.gain.linearRampToValueAtTime(.14,e+.18),d.gain.exponentialRampToValueAtTime(.001,e+1.1),c.connect(u),u.connect(d),d.connect(o),c.start(e),c.stop(e+1.15)}}}function h_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,"rgba(18, 16, 15, 0.88)"),n.addColorStop(.38,"rgba(42, 40, 38, 0.56)"),n.addColorStop(.68,"rgba(128, 124, 114, 0.22)"),n.addColorStop(1,"rgba(100, 98, 92, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),e.strokeStyle="rgba(165, 160, 148, 0.16)",e.lineWidth=1.5;for(let a=0;a<14;a++){const r=a/14*Math.PI*2,o=16+a%3*7,l=40+a%4*5;e.beginPath(),e.moveTo(64+Math.cos(r)*o,64+Math.sin(r)*o),e.lineTo(64+Math.cos(r+.18)*l,64+Math.sin(r+.18)*l),e.stroke()}const i=new zi(t);return i.colorSpace=Ye,i}class u_{constructor(t,e,n){this.scene=t,this.patrolTiles=n,this.pos=new N(e.x,0,e.z),this.mode="patrol",this.path=[],this.pathTimer=0,this.investigateTarget=null,this.memoryTimer=0,this.moving=!1,this.yaw=0,this.spottedPlayed=!1,this.stepTimer=0,this.lungeTimer=0,this.lungeCooldown=4,this.lungeActive=!1,this.lastCause="echo",this.sensorTimer=0,this.time=0,this.root=new tn,this.root.position.set(e.x,0,e.z);const i=h_();this.cloudSprites=[];for(let a=0;a<3;a++){const r=new pa({map:i,transparent:!0,opacity:.72-a*.14,depthWrite:!1}),o=new Cr(r);o.position.set(0,.75+a*.48,0),o.scale.set(1.05+a*.28,1.35+a*.18,1),this.root.add(o),this.cloudSprites.push(o)}this.scene.add(this.root)}reset(t){this.pos.set(t.x,0,t.z),this.root.position.set(t.x,0,t.z),this.mode="patrol",this.path=[],this.pathTimer=0,this.investigateTarget=null,this.memoryTimer=0,this.spottedPlayed=!1,this.stepTimer=0,this.lungeTimer=0,this.lungeCooldown=4,this.lungeActive=!1,this.lastCause="echo",this.sensorTimer=0}hearNoise(t,e=1,n="echo"){const i=Math.hypot(t.x-this.pos.x,t.z-this.pos.z);i>17*e||(this.investigateTarget=new N(t.x,0,t.z),n==="sensor"&&(this.lastCause="sensor",this.sensorTimer=8),e>=1.45?this.mode=i<7.5?"chase":"investigate":this.mode!=="chase"&&(this.mode="investigate"),this.pathTimer=0,this.memoryTimer=Math.max(this.memoryTimer,e>=1.45?5.5:4))}_hasLineOfSight(t,e){const n=t.x-this.pos.x,i=t.z-this.pos.z,a=Math.hypot(n,i),r=Math.ceil(a/.45);for(let o=1;o<r;o++){const l=o/r;if(e(this.pos.x+n*l,this.pos.z+i*l))return!1}return!0}update(t,e,n,i){this.time+=t,this.sensorTimer>0&&(this.sensorTimer-=t,this.sensorTimer<=0&&(this.lastCause="echo"));const a=e.x-this.pos.x,r=e.z-this.pos.z,o=Math.hypot(a,r),l=(g,M)=>{const p=xa(g,M);return!Oe(p.col,p.row)},c=n.crouching?n.flashlightOn?3.5:1.9:n.flashlightOn?8.5:4.8,h=o<c&&this._hasLineOfSight(e,l);if(h?(this.mode!=="chase"&&!this.spottedPlayed&&(i.playSpotStinger(),this.spottedPlayed=!0),this.mode="chase",this.memoryTimer=n.crouching?3.2:5.5,this.investigateTarget=new N(e.x,0,e.z)):this.mode==="chase"?(this.memoryTimer-=t,this.memoryTimer<=0&&(this.mode="patrol",this.spottedPlayed=!1,this.path=[])):this.mode==="investigate"&&(this.memoryTimer-=t,this.memoryTimer<=0&&(this.mode="patrol",this.investigateTarget=null,this.path=[])),this.pathTimer-=t,this.pathTimer<=0||this.path.length===0){const g=xa(this.pos.x,this.pos.z);let M=null;if(this.mode==="chase"||this.mode==="investigate"&&this.investigateTarget)M=xa(this.investigateTarget.x,this.investigateTarget.z),this.pathTimer=this.mode==="chase"?.32:.7;else{const p=this.patrolTiles[Math.floor(Math.random()*this.patrolTiles.length)];M={col:p.c,row:p.r},this.pathTimer=1.6}M&&(this.path=i_(g.col,g.row,M.col,M.row))}let u=1.4;if(this.mode==="investigate")u=2.15,this.lungeActive=!1;else if(this.mode==="chase"){this.lungeCooldown-=t,this.lungeActive?(this.lungeTimer-=t,(this.lungeTimer<=0||!h)&&(this.lungeActive=!1,this.lungeCooldown=3.5+Math.random()*2)):h&&o>2.6&&o<8&&this.lungeCooldown<=0&&(this.lungeActive=!0,this.lungeTimer=.75+Math.random()*.3,i.playSpotStinger());const g=2.85+n.fusesInstalled*.14;u=this.lungeActive?Math.min(3.85,g+.8):g}else this.lungeActive=!1;if(this.moving=!1,h&&o<5&&o>.2){const g=a/o,M=r/o,p=this.pos.x+g*u*t,m=this.pos.z+M*u*t;l(p,m)||(this.pos.x=p,this.pos.z=m),this.moving=!0,this.yaw=Math.atan2(g,M)}else if(this.path.length>0){const g=this.path[0],M=n_(g.c,g.r),p=M.x-this.pos.x,m=M.z-this.pos.z,v=Math.hypot(p,m);if(v<.25)this.path.shift();else{const b=p/v,_=m/v;this.pos.x+=b*u*t,this.pos.z+=_*u*t,this.moving=!0,this.yaw=Math.atan2(b,_)}}this.root.position.set(this.pos.x,0,this.pos.z);const d=this.mode==="chase"?1.28:1;for(let g=0;g<this.cloudSprites.length;g++){const M=this.cloudSprites[g],p=this.time*(2.6+g*.9)+g*2.1;M.position.x=Math.sin(p)*(.14+g*.06)*d,M.position.z=Math.cos(p*.8)*(.14+g*.06)*d,M.position.y=.72+g*.48+Math.sin(p*1.3)*.1;const m=(1.02+g*.26+Math.sin(p*1.7)*.12)*(o<4?1.15:1);M.scale.set(m,m*1.22,1),M.material.opacity=(this.mode==="chase"?.76:.48)-g*.12}let f=!1;if(this.moving){const g=this.lungeActive?.32:this.mode==="chase"?.45:this.mode==="investigate"?.72:1.05;this.stepTimer-=t,this.stepTimer<=0&&(this.stepTimer=g*(.9+Math.random()*.2),f=!0)}return{dist:o,canSee:h,mode:this.mode,stepped:f,lunging:this.lungeActive}}dispose(){}}const Ii=10;class d_{constructor(t,e=220){this.count=e,this.boxSize=11,this.half=this.boxSize*.5,this.maxY=3.18,this.positions=new Float32Array(e*3),this.velocities=new Float32Array(e*3),this.radii=new Float32Array(e),this.seeds=new Float32Array(e);for(let r=0;r<e;r++){this.positions[r*3]=(Math.random()-.5)*this.boxSize,this.positions[r*3+1]=.2+Math.random()*(this.maxY-.2),this.positions[r*3+2]=(Math.random()-.5)*this.boxSize;const o=.65+Math.pow(Math.random(),1.8)*1;this.radii[r]=o,this.seeds[r]=Math.random()*100}this.geo=new qe,this.geo.setAttribute("position",new nn(this.positions,3)),this.geo.setAttribute("aRadius",new nn(this.radii,1)),this.geo.setAttribute("aSeed",new nn(this.seeds,1));const n=Array.from({length:Ii},()=>new N(0,-100,0)),i=new Float32Array(Ii),a=Array.from({length:Ii},()=>new qt(10131080));this.uniforms={uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uTime:{value:0},uCamPos:{value:new N},uFlashPos:{value:new N},uFlashDir:{value:new N(1,0,0)},uFlashIntensity:{value:0},uFlashCosOuter:{value:Math.cos(.68)},uFlashCosInner:{value:Math.cos(.28)},uLampPos:{value:n},uLampStr:{value:i},uLampCol:{value:a}},this.mat=new $e({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:es,vertexShader:`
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
        uniform vec3 uLampPos[${Ii}];
        uniform float uLampStr[${Ii}];
        uniform vec3 uLampCol[${Ii}];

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
          for (int i = 0; i < ${Ii}; i++) {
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
      `}),this.points=new Ac(this.geo,this.mat),this.points.frustumCulled=!1,t.add(this.points),this.prevPlayerPos=new N,this.hasPrev=!1}setPixelRatio(t){this.uniforms.uPixelRatio.value=Math.min(t,2)}update(t,e,n,i,a,r,o,l,c){const h=this.positions,u=this.velocities,d=this.radii,f=this.seeds;let g=0,M=0;this.hasPrev&&t>1e-4&&(g=Math.max(-6,Math.min(6,(i.x-this.prevPlayerPos.x)/t)),M=Math.max(-6,Math.min(6,(i.z-this.prevPlayerPos.z)/t))),this.prevPlayerPos.copy(i),this.hasPrev=!0;const p=Math.hypot(g,M),m=Math.exp(-3.4*t);for(let v=0;v<this.count;v++){const b=v*3;let _=h[b],C=h[b+1],y=h[b+2],w=u[b],x=u[b+1],E=u[b+2];const P=d[v],L=f[v],F=_-i.x,G=y-i.z;F>this.half?_-=this.boxSize:F<-this.half&&(_+=this.boxSize),G>this.half?y-=this.boxSize:G<-this.half&&(y+=this.boxSize);const X=Math.sin(C*1.1+e*.22+y*.35)*.07,O=Math.cos(_*.48+e*.18+y*.42)*.045,z=Math.sin(_*.4+e*.25+C*.9)*.07,k=-.022*P*P,Y=.045/Math.sqrt(P),j=Math.sin(e*4.3+L*13.7)*Math.cos(e*2.9+L*7.1)*Y,Q=Math.cos(e*3.7+L*19.3)*Math.sin(e*2.1+L*5.3)*Y*.7,et=Math.sin(e*3.1+L*11.1)*Math.cos(e*4.7+L*3.7)*Y;if(w=w*m+(X+j)*(1-m),x=x*m+(O+k+Q)*(1-m),E=E*m+(z+et)*(1-m),p>.25){const gt=_-i.x,ht=y-i.z,Ct=C-1.15,Ut=gt*gt+ht*ht+Ct*Ct*.45;if(Ut<2.8&&Ut>.04){const $=Math.sqrt(Ut),ut=(1-$/1.67)*Math.min(1.4,p*.28)*t;w+=gt/$*ut*1.6+g*ut*.12,x+=.25*ut,E+=ht/$*ut*1.6+M*ut*.12}}_+=w*t,C+=x*t,y+=E*t,C<.12?(C=this.maxY-Math.random()*.2,x=0):C>this.maxY&&(C=this.maxY,x=-Math.abs(x)*.3),h[b]=_,h[b+1]=C,h[b+2]=y,u[b]=w,u[b+1]=x,u[b+2]=E}this.geo.attributes.position.needsUpdate=!0,this.uniforms.uTime.value=e,this.uniforms.uCamPos.value.copy(n.position),this.uniforms.uFlashPos.value.copy(o),this.uniforms.uFlashDir.value.copy(l),this.uniforms.uFlashIntensity.value=a?r:0;for(let v=0;v<Ii;v++)if(v<c.length){const b=c[v];this.uniforms.uLampPos.value[v].copy(b.pos),this.uniforms.uLampStr.value[v]=b.isOn?.42:0,this.uniforms.uLampCol.value[v].copy(b.baseColor)}else this.uniforms.uLampStr.value[v]=0}}function Kl(s,t,e,n,i,a,r,o){const l=2*(i*e-a*t),c=2*(a*s-n*e),h=2*(n*t-i*s);o.x=s+r*l+(i*h-a*c),o.y=t+r*c+(a*l-n*h),o.z=e+r*h+(n*c-i*l)}function f_(s,t,e,n,i,a,r,o,l,c,h){const u=s-n,d=t-i,f=e-a;Kl(u,d,f,-r,-o,-l,c,h)}class p_{constructor(t,e){this.audio=t,this.onLoudNoise=e,this.worker=new Worker(new URL(""+new URL("physicsWorker-CNFifZCM.js",import.meta.url).href,import.meta.url),{type:"module"}),this.items=[],this.pendingPushes=[],this.pendingAnomaly=null,this.inFlight=!1,this.tmpA={x:0,y:0,z:0},this.tmpB={x:0,y:0,z:0},this.stageGen=0,this.worker.onmessage=n=>{const i=n.data;if(i.type==="loaded"){this.inFlight=!1;return}if(i.type!=="state")return;this.inFlight=!1;const a=i.poses,r=this.items.length;if(a&&a.length===r*7){for(let o=0;o<r;o++){const l=this.items[o];if(l.removed)continue;const c=o*7;l.x=a[c],l.y=a[c+1],l.z=a[c+2],l.qx=a[c+3],l.qy=a[c+4],l.qz=a[c+5],l.qw=a[c+6],l.mesh.position.set(l.x,l.y,l.z),l.mesh.quaternion.set(l.qx,l.qy,l.qz,l.qw),l.shadow&&(l.shadow.position.x=l.x,l.shadow.position.z=l.z)}this.worker.postMessage({type:"returnBuf",buf:a},[a.buffer])}if(i.impacts)for(const o of i.impacts)this.audio.playPhysicsImpact(o.material,o.vel,o);if(i.scrapes)for(const o of i.scrapes)this.audio.playPhysicsScrape(o.material,o.speed,o);if(i.loud&&this.onLoudNoise)for(const o of i.loud)this.onLoudNoise(o,o.loudness)}}clearStage(){this.stageGen++,this.items=[],this.pendingPushes=[],this.pendingAnomaly=null,this.inFlight=!1}loadLevelPhysics(t,e){this.clearStage();const n=[];for(const i of e){const a=i.mesh,r={kind:i.kind,material:i.material,mass:i.mass,px:a.position.x,py:a.position.y,pz:a.position.z,qx:a.quaternion.x,qy:a.quaternion.y,qz:a.quaternion.z,qw:a.quaternion.w};if(i.kind==="table"){n.push({...r,w:i.w,h:i.h,d:i.d});continue}if(i.kind==="crate")n.push({...r,w:i.w,h:i.h,d:i.d});else if(i.kind==="barrel")n.push({...r,radius:i.radius,height:i.height});else if(i.kind==="debris"){const o=a.geometry,l=o.attributes.position,c=new Float32Array(l.array),h=o.index?new Uint32Array(o.index.array):null;n.push({...r,positions:c,indices:h,sx:a.scale.x,sy:a.scale.y,sz:a.scale.z})}else continue;this.items.push({mesh:a,shadow:i.shadow||null,kind:i.kind,halfW:i.kind==="crate"?i.w*.5:i.radius||.32,halfD:i.kind==="crate"?i.d*.5:i.radius||.32,halfH:i.kind==="crate"?i.h*.5:i.height?i.height*.5:.47,x:r.px,y:r.py,z:r.pz,qx:r.qx,qy:r.qy,qz:r.qz,qw:r.qw})}this.worker.postMessage({type:"load",wallBoxes:t,bodies:n})}updatePlayer(){}applyAnomalyPush(t,e=1){this.pendingAnomaly={x:t.x,z:t.z,strength:e}}pickupDebris(t){const e=this.items.findIndex(n=>n.mesh===t&&!n.removed);return e===-1?!1:(this.items[e].removed=!0,this.worker.postMessage({type:"remove",idx:e}),!0)}throwStone(t,e,n,i=10.5){t.position.set(e.x,e.y,e.z),this.items.push({mesh:t,shadow:null,kind:"debris",halfW:.065,halfD:.065,halfH:.065,x:e.x,y:e.y,z:e.z,qx:0,qy:0,qz:0,qw:1,removed:!1}),this.worker.postMessage({type:"spawnThrow",px:e.x,py:e.y,pz:e.z,vx:n.x*i,vy:n.y*i+1.8,vz:n.z*i})}resolvePlayerAgainstBodies(t,e=.26){const n=this.tmpA,i=this.tmpB;for(let a=0;a<this.items.length;a++){const r=this.items[a];if(r.removed||r.kind==="debris"||r.y>1.25)continue;let o=0,l=0,c=0;if(r.kind==="barrel")if(Kl(0,1,0,r.qx,r.qy,r.qz,r.qw,n),Math.abs(n.y)>.72){const h=t.x-r.x,u=t.z-r.z,d=Math.hypot(h,u),f=r.halfW+e;if(d>=f||d<1e-4)continue;c=f-d,o=h/d,l=u/d}else{const h=Math.hypot(n.x,n.z)||1,u=n.x/h,d=n.z/h,f=t.x-r.x,g=t.z-r.z,M=Math.max(-r.halfH,Math.min(r.halfH,f*u+g*d)),p=t.x-(r.x+u*M),m=t.z-(r.z+d*M),v=Math.hypot(p,m),b=r.halfW+e;if(v>=b||v<1e-4)continue;c=b-v,o=p/v,l=m/v}else if(r.kind==="crate"){f_(t.x,r.y,t.z,r.x,r.y,r.z,r.qx,r.qy,r.qz,r.qw,n);const h=Math.max(-r.halfW,Math.min(n.x,r.halfW)),u=Math.max(-r.halfD,Math.min(n.z,r.halfD)),d=n.x-h,f=n.z-u,g=d*d+f*f;if(g>=e*e)continue;const M=Math.sqrt(g);let p=0,m=0;if(M>1e-4)p=d/M,m=f/M,c=e-M;else{const b=r.halfW-Math.abs(n.x),_=r.halfD-Math.abs(n.z);b<_?(p=n.x>=0?1:-1,c=b+e):(m=n.z>=0?1:-1,c=_+e)}Kl(p,0,m,r.qx,r.qy,r.qz,r.qw,i);const v=Math.hypot(i.x,i.z);if(v<1e-4)continue;o=i.x/v,l=i.z/v}if(!(c<=1e-4)&&(t.x+=o*c*.9,t.z+=l*c*.9,c>.01)){const h=r.kind==="barrel"?.32:.16;this.pendingPushes.push({idx:a,dvx:-o*c*h*11,dvz:-l*c*h*11})}}}step(t){if(this.inFlight)return;this.inFlight=!0;const e=this.pendingPushes.length?this.pendingPushes:null,n=this.pendingAnomaly;this.pendingPushes=[],this.pendingAnomaly=null,this.worker.postMessage({type:"step",dt:t,pushes:e,anomaly:n})}}const gd={n1:{code:"Журнал 14-Б",date:"19.10, смена II",title:"Акустическая изоляция",body:["После прорыва в четвёртом контуре автоматику перевели в аварийный режим: настенные датчики реагируют на бег, шаги по воде и грохот металла. На присяде — не срабатывают.","Снял три предохранителя с основной ветки. Когда будешь идти к щитку — не спеши, в секции ходит что-то невидимое. Его не видно в свете, но под ним гаснут лампы и катятся бочки."]},n2:{code:"Служебная записка",date:"20.10, 03:40",title:"Как обойти «Эхо»",body:["Оно не видит тебя напрямую — только слышит. Толкни бочку или обломок в дальний угол и тихо отойди в тень: сработает датчик, и аномалия уйдёт на звук.","Лифт остановится на верхнем шлюзе в насосной. Чтобы сорвать задвижку выхода, придётся провернуть оба запорных вентиля — пар оглушит весь зал."]},n3:{code:"Протокол закрытия",date:"21.10, без подписи",title:"Причина герметизации",body:["Датчики и переборки заварили не из-за утечки газа. После запуска контура в камере осталась акустическая масса: она гасит питание в пяти метрах вокруг себя.","Если оба вентиля уже сброшены — не стой под лампами у гермозатвора. Как только створка поднимется, уходи в просвет."]}},kr={1:{title:"Блок 4",subtitle:"Секция II"},2:{title:"Верхний шлюз",subtitle:"Насосная станция"}},In=document.getElementById("game-canvas"),Zo=document.getElementById("loading-screen"),ru=document.getElementById("loading-fill"),ou=document.getElementById("loading-step"),Gn=document.getElementById("hud"),lu=document.getElementById("crosshair"),Ko=document.getElementById("interact-label"),Hr=document.getElementById("battery-fill"),cu=Array.from(document.querySelectorAll("#fuse-slots .fuse-slot")),hu=document.getElementById("hud-counter"),vi=document.getElementById("damage-vignette"),so=document.getElementById("note-overlay"),m_=document.getElementById("note-code"),g_=document.getElementById("note-date"),x_=document.getElementById("note-title"),uu=document.getElementById("note-body"),v_=document.getElementById("btn-note-close"),Fa=document.getElementById("inventory-overlay"),Jo=document.getElementById("inv-list"),__=document.getElementById("inv-count"),M_=document.getElementById("btn-inv-close"),ao=document.getElementById("chapter-card"),y_=document.getElementById("chapter-title"),S_=document.getElementById("chapter-subtitle"),Os=document.getElementById("menu-screen"),b_=document.getElementById("menu-title"),T_=document.getElementById("menu-subtitle"),w_=document.getElementById("menu-main"),E_=document.getElementById("panel-controls"),A_=document.getElementById("panel-settings"),C_=document.getElementById("btn-start"),R_=document.getElementById("btn-start-text"),P_=document.getElementById("btn-controls"),L_=document.getElementById("btn-controls-back"),I_=document.getElementById("btn-settings"),D_=document.getElementById("btn-settings-back"),xd=document.getElementById("btn-restart"),Jl=document.getElementById("opt-sensitivity"),vd=document.getElementById("val-sensitivity"),va=document.getElementById("opt-gamma"),U_=document.getElementById("val-gamma"),jl=document.getElementById("opt-volume"),_d=document.getElementById("val-volume"),Ql=document.getElementById("opt-invert-y"),du=document.getElementById("opt-gfx-preset"),Ws=du?Array.from(du.querySelectorAll(".seg-btn")):[],_a=document.getElementById("opt-res-scale"),Md=document.getElementById("val-res-scale"),Ma=document.getElementById("opt-shadows"),ya=document.getElementById("opt-dust"),Sa=document.getElementById("opt-bloom"),fu=document.getElementById("row-opt-bloom"),ba=document.getElementById("opt-fps60"),jo=document.getElementById("fade-curtain"),ua=document.getElementById("calibration-screen"),Ta=document.getElementById("opt-calib-gamma"),F_=document.getElementById("val-calib-gamma"),pu=document.getElementById("btn-calib-done"),N_=[document.getElementById("calib-box-1"),document.getElementById("calib-box-2"),document.getElementById("calib-box-3")],yd=document.getElementById("end-screen"),yr=document.getElementById("end-title"),mu=document.getElementById("end-subtitle"),B_=document.getElementById("btn-retry"),Is=document.getElementById("touch-joystick"),Wr=document.getElementById("touch-stick"),O_=document.getElementById("btn-touch-pause"),z_=document.getElementById("btn-touch-inv"),tc=document.getElementById("btn-touch-throw"),Sd=document.getElementById("btn-touch-interact"),ec=document.getElementById("btn-touch-flashlight"),bd=document.getElementById("btn-touch-crouch"),Td=document.getElementById("btn-touch-sprint"),Xr=window.matchMedia("(pointer: coarse)");let Ie=Xr.matches,da=null;const wd=()=>{Ie=Xr.matches,document.documentElement.classList.toggle("is-touch",Ie),da&&(da.bloomPass&&(da.bloomPass.enabled=!Ie),da.flashlight.castShadow=!Ie,We.setPixelRatio(qs()),We.setSize(window.innerWidth,window.innerHeight))};wd();Xr.addEventListener&&Xr.addEventListener("change",wd);const ne={joyId:null,joyOriginX:0,joyOriginY:0,joyX:0,joyY:0,lookId:null,lookLastX:0,lookLastY:0,crouch:!1,sprint:!1};function Xs(){ne.joyId=null,ne.joyX=0,ne.joyY=0,ne.lookId=null,ne.crouch=!1,ne.sprint=!1,Wr&&(Wr.style.transform=""),Na()}const Zn={flash:null,crouch:null,sprint:null,interact:null,thrw:null};function Na(){if(!ec)return;const s=!!T.flashlightOn,t=!!ne.crouch,e=!!ne.sprint,n=!!T.activeTarget,i=T.inventory.stones>0;Zn.flash!==s&&(Zn.flash=s,ec.classList.toggle("active",s)),Zn.crouch!==t&&(Zn.crouch=t,bd.classList.toggle("active",t)),Zn.sprint!==e&&(Zn.sprint=e,Td.classList.toggle("active",e)),Zn.interact!==n&&(Zn.interact=n,Sd.classList.toggle("ready",n)),Zn.thrw!==i&&tc&&(Zn.thrw=i,tc.classList.toggle("ready",i))}const Ed="block4_settings_v1",Pt={sensitivity:1.2,volume:.85,invertY:!1,gamma:1,calibrated:!1,gfxPreset:Ie?"medium":"high",resScale:1,shadows:!Ie,dust:!0,bloom:!Ie,fps60:Ie},nc={low:s=>({resScale:.75,shadows:!1,dust:!1,bloom:!1,fps60:!0}),medium:s=>({resScale:1,shadows:!s,dust:!0,bloom:!s,fps60:s}),high:s=>({resScale:s?1.2:1.05,shadows:!0,dust:!0,bloom:!s,fps60:!1})};try{const s=JSON.parse(localStorage.getItem(Ed)||"null");s&&typeof s=="object"&&(typeof s.sensitivity=="number"&&(Pt.sensitivity=Math.max(.4,Math.min(3,s.sensitivity))),typeof s.volume=="number"&&(Pt.volume=Math.max(0,Math.min(1,s.volume))),typeof s.invertY=="boolean"&&(Pt.invertY=s.invertY),typeof s.gamma=="number"&&(Pt.gamma=Math.max(.65,Math.min(1.65,s.gamma))),typeof s.calibrated=="boolean"&&(Pt.calibrated=s.calibrated),typeof s.gfxPreset=="string"&&nc[s.gfxPreset]&&(Pt.gfxPreset=s.gfxPreset),typeof s.resScale=="number"&&(Pt.resScale=Math.max(.6,Math.min(1.4,s.resScale))),typeof s.shadows=="boolean"&&(Pt.shadows=s.shadows),typeof s.dust=="boolean"&&(Pt.dust=s.dust),typeof s.bloom=="boolean"&&(Pt.bloom=s.bloom),typeof s.fps60=="boolean"&&(Pt.fps60=s.fps60))}catch{}let Qo=!1;function ro(s,t=240,e=280){if(Qo||!jo){s();return}Qo=!0,jo.classList.add("active"),setTimeout(()=>{s(),setTimeout(()=>{jo.classList.remove("active"),setTimeout(()=>{Qo=!1},e)},30)},t)}function V_(){const s=Pt.gamma,t=[13,30,58],e=5;N_.forEach((n,i)=>{if(!n)return;const a=Math.max(e,Math.min(220,Math.round(e+(t[i]-e)*Math.pow(s,1.9))));n.style.color=`rgb(${a}, ${a}, ${Math.max(e,a-1)})`})}function zc(){Jl.value=String(Pt.sensitivity),vd.textContent=Pt.sensitivity.toFixed(1),va&&(va.value=String(Pt.gamma),U_.textContent=Pt.gamma.toFixed(2)),Ta&&(Ta.value=String(Pt.gamma),F_.textContent=Pt.gamma.toFixed(2)),jl.value=String(Pt.volume),_d.textContent=`${Math.round(Pt.volume*100)}%`,Ql.checked=Pt.invertY,_a&&(_a.value=String(Pt.resScale),Md.textContent=`${Math.round(Pt.resScale*100)}%`),Ma&&(Ma.checked=Pt.shadows),ya&&(ya.checked=Pt.dust),Sa&&(Sa.checked=Pt.bloom),fu&&fu.classList.toggle("hidden",Ie),ba&&(ba.checked=Pt.fps60),Ws.forEach(s=>s.classList.toggle("active",s.dataset.preset===Pt.gfxPreset)),V_()}zc();function kn(){try{localStorage.setItem(Ed,JSON.stringify(Pt))}catch{}}const qs=()=>Math.max(.5,Math.min(2,Math.min(window.devicePixelRatio||1,Ie?1.35:1.25)*Pt.resScale)),ic=Ie,We=new bv({canvas:In,antialias:ic,powerPreference:ic?"high-performance":"default"});We.setPixelRatio(qs());We.setSize(window.innerWidth,window.innerHeight);We.shadowMap.enabled=Pt.shadows;We.shadowMap.type=fa;We.toneMapping=jr;We.toneMappingExposure=.9*Pt.gamma;We.outputColorSpace=Ye;const we=new Fu;we.background=new qt(790030);we.fog=new Tc(790030,.105);const Gt=new xn(72,window.innerWidth/window.innerHeight,.08,45);Gt.rotation.order="YXZ";we.add(Gt);const Ad=new Mp(3883075,1908510,.36);we.add(Ad);const ns=new Ge;we.add(ns);const Me=new Sp(15722196,15.5,24,.76,.92,1.48);Me.castShadow=Pt.shadows;const gu=Pt.gfxPreset==="high"&&!Ie?1024:512;Me.shadow.mapSize.set(gu,gu);Me.shadow.camera.near=.15;Me.shadow.camera.far=18;Me.shadow.bias=-4e-4;Me.shadow.normalBias=.025;Me.shadow.radius=2.2;Me.target=ns;we.add(Me);let vn=null,_i=null,qr=null;const Vc=()=>{if(!qr)return;const s=qs();qr.material.uniforms.resolution.value.set(1/(window.innerWidth*s),1/(window.innerHeight*s))};ic||(vn=new Cv(We),vn.setPixelRatio(qs()),vn.addPass(new Rv(we,Gt)),_i=new Bs(new Et(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),.1,.28,.95),_i.enabled=Pt.bloom,vn.addPass(_i),vn.addPass(new Iv),qr=new ad(Lv),Vc(),vn.addPass(qr));const Qi=()=>{Ie||!vn?We.render(we,Gt):vn.render()};da={bloomPass:_i,flashlight:Me};const wa=new Dc(14668730,.62,5.2,1.7);we.add(wa);const Gc=new ee(.06,2.35,8.2,20,1,!0);Gc.translate(0,-4.1,0);Gc.rotateX(-Math.PI*.5);const Cd=new $e({transparent:!0,depthWrite:!1,side:Mi,blending:mi,uniforms:{uColor:{value:new qt(15721676)},uOpacity:{value:.055}},vertexShader:`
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
  `}),ts=new st(Gc,Cd);ts.frustumCulled=!1;we.add(ts);const zs=24,di=new Float32Array(zs*3),Xi=new Float32Array(zs*3),oa=new Float32Array(zs);for(let s=0;s<zs;s++)di[s*3+1]=-99;const kc=new qe;kc.setAttribute("position",new nn(di,3));const Rd=new Ac(kc,new Ec({color:15119464,size:.042,transparent:!0,opacity:.85,depthWrite:!1,blending:mi}));Rd.frustumCulled=!1;we.add(Rd);let tl=1.4;const Vs=24,fi=new Float32Array(Vs*3),Rs=new Float32Array(Vs*3),la=new Float32Array(Vs);for(let s=0;s<Vs;s++)fi[s*3+1]=-99;const Hc=new qe;Hc.setAttribute("position",new nn(fi,3));const Pd=new Ac(Hc,new Ec({color:12107450,size:.48,transparent:!0,opacity:.09,depthWrite:!1}));Pd.frustumCulled=!1;we.add(Pd);let el=.25;function G_(s){if(!xt)return;let t=!1;if(tl-=s,tl<=0){tl=1.6+Math.random()*2.8;const n=xt.lamps.filter(i=>i.flicker&&i.isOn);if(n.length>0){const i=n[Math.floor(Math.random()*n.length)];let a=0;for(let r=0;r<zs&&a<5;r++)oa[r]<=0&&(oa[r]=.25+Math.random()*.35,di[r*3]=i.pos.x+(Math.random()-.5)*.55,di[r*3+1]=i.pos.y+.14,di[r*3+2]=i.pos.z+(Math.random()-.5)*.18,Xi[r*3]=(Math.random()-.5)*1.6,Xi[r*3+1]=-.3+Math.random()*.9,Xi[r*3+2]=(Math.random()-.5)*1.6,a++,t=!0)}}for(let n=0;n<zs;n++)oa[n]<=0||(oa[n]-=s,oa[n]<=0?di[n*3+1]=-99:(Xi[n*3+1]-=7.8*s,di[n*3]+=Xi[n*3]*s,di[n*3+1]+=Xi[n*3+1]*s,di[n*3+2]+=Xi[n*3+2]*s),t=!0);t&&(kc.attributes.position.needsUpdate=!0);let e=!1;if(xt.valves&&xt.valves.length>0&&(el-=s,el<=0)){el=.22+Math.random()*.2;const n=xt.valves[Math.floor(Math.random()*xt.valves.length)];for(let i=0;i<Vs;i++)if(la[i]<=0){la[i]=1.6+Math.random()*1.2,fi[i*3]=n.hitPos.x+(Math.random()-.5)*.18,fi[i*3+1]=n.hitPos.y+.15,fi[i*3+2]=n.hitPos.z+(Math.random()-.5)*.18,Rs[i*3]=(Math.random()-.5)*.16,Rs[i*3+1]=.42+Math.random()*.22,Rs[i*3+2]=(Math.random()-.5)*.16,e=!0;break}}for(let n=0;n<Vs;n++)la[n]<=0||(la[n]-=s,la[n]<=0?fi[n*3+1]=-99:(fi[n*3]+=Rs[n*3]*s,fi[n*3+1]+=Rs[n*3+1]*s,fi[n*3+2]+=Rs[n*3+2]*s),e=!0);e&&(Hc.attributes.position.needsUpdate=!0)}const xu=[0,1,2].map(()=>{const s=new Dc(9736582,0,12,1.85);return we.add(s),s}),vu=Array.from({length:16},()=>({pos:null,color:null,intensity:0,distance:10,dSq:0})),Sr=[];let _u=Pt.shadows;function Ba(){const s=qs();We.setPixelRatio(s),We.setSize(window.innerWidth,window.innerHeight),vn&&(vn.setPixelRatio(s),vn.setSize(window.innerWidth,window.innerHeight)),_i&&(_i.enabled=Pt.bloom,_i.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5)))),Vc();const t=Pt.gfxPreset==="high"&&!Ie?1024:512;Me.shadow.mapSize.x!==t&&(Me.shadow.mapSize.set(t,t),Me.shadow.map&&(Me.shadow.map.dispose(),Me.shadow.map=null)),_u!==Pt.shadows&&(_u=Pt.shadows,We.shadowMap.enabled=Pt.shadows,Me.castShadow=Pt.shadows,we.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material.forEach(n=>{n.needsUpdate=!0}):e.material.needsUpdate=!0)})),Bi&&Bi.points&&(Bi.points.visible=Pt.dust)}let Ld=!1,xt=null;const oe=new c_;oe.setVolume(Pt.volume);let He=null,Bi=null,Yr=999;function $r(s,t=6.5,e=1.9){if(!(!xt||!xt.sensors||!He))for(const n of xt.sensors){if(n.cooldown>0)continue;Math.hypot(n.pos.x-s.x,n.pos.z-s.z)<=t&&(n.alertTimer=3.2,n.cooldown=5.5,n.ledMat.color.setHex(12857899),oe.playSensorBeep(n.pos),He.hearNoise(n.pos,e,"sensor"))}}const Fi=new p_(oe,(s,t)=>{if(!He)return;const e=new N(s.x,0,s.z);He.hearNoise(e,t),$r(e,7,Math.max(1.8,t))}),T={phase:"menu",stage:1,nextStage:2,hasStarted:!1,notesRead:new Set,inventory:{batteries:0,stones:0,notes:[]},transitionTimer:0,pos:new N(3.6,1.66,3.6),yaw:-Math.PI*.5,pitch:0,targetYaw:-Math.PI*.5,targetPitch:0,eyeHeight:1.66,stamina:1,battery:1,flashlightOn:!0,fusesCarried:0,fusesInstalled:0,crouching:!1,wasCrouching:!1,crouchVel:0,crouchDipPitch:0,lastCrouchSound:0,sprinting:!1,bobTime:0,bobBlend:0,lastBobSign:1,stepSide:1,stepDip:0,stepDipVel:0,stepRoll:0,stepRollVel:0,stepPitch:0,stepPitchVel:0,stepLat:0,stepLatVel:0,strafeRoll:0,movePitch:0,camRollSway:0,camRollVel:0,camPitchLag:0,stompShake:0,stompSign:1,heartPulse:0,prevEntityMode:"patrol",threatCharge:0,spawnGrace:2.5,scareTimer:0,scareBasePos:new N,scareFwd:new N,elapsed:0,activeTarget:null,endType:null,menuOrbit:0},Ve=new Set,qi=new N,nl=new N,Ea=new N(1,0,0),un=new N,Pn=new N,Id=new N(0,1,0);function Dd(s,t=!1){we.remove(xt.levelGroup),T.stage=s,xt=md(we,s),s===2?(we.background.setHex(658962),we.fog.color.setHex(658962),we.fog.density=.112):(we.background.setHex(790030),we.fog.color.setHex(790030),we.fog.density=.105),T.pos.set(xt.spawnPlayer.x,1.66,xt.spawnPlayer.z),T.yaw=xt.spawnPlayer.yaw,T.pitch=0,T.targetYaw=xt.spawnPlayer.yaw,T.targetPitch=0,T.eyeHeight=1.66,T.stamina=1,T.fusesCarried=0,T.fusesInstalled=0,T.crouching=!1,T.wasCrouching=!1,T.crouchVel=0,T.crouchDipPitch=0,T.sprinting=!1,T.bobTime=0,T.bobBlend=0,T.lastBobSign=1,T.stepSide=1,T.stepDip=0,T.stepDipVel=0,T.stepRoll=0,T.stepRollVel=0,T.stepPitch=0,T.stepPitchVel=0,T.stepLat=0,T.stepLatVel=0,T.strafeRoll=0,T.movePitch=0,T.camRollSway=0,T.camRollVel=0,T.camPitchLag=0,T.stompShake=0,T.heartPulse=0,T.prevEntityMode="patrol",T.threatCharge=0,T.spawnGrace=2.5,Yr=999,T.activeTarget=null,vi.style.background="",Xs(),t||(T.elapsed=0,T.battery=1,T.flashlightOn=!0,T.notesRead.clear(),T.inventory.batteries=0,T.inventory.stones=0,T.inventory.notes=[]),He.patrolTiles=xt.patrolTiles,He.reset(xt.spawnEntity),Fi.loadLevelPhysics(xt.wallBoxes,xt.physicsSpecs),oe.initialized&&(oe.registerFlickerLamps(xt.lamps),oe.powerHumGain&&(oe.powerHumGain.gain.value=0)),Aa()}function Ud(){T.scareTimer=0,T.transitionTimer=0,T.endType=null,so.classList.add("hidden"),Fa.classList.add("hidden"),ao.classList.add("hidden"),Dd(1,!1)}let Zr=-1,sc="",Mu="";function k_(s){const t=s.toFixed(2);t!==sc&&(sc=t,vi.style.opacity=t)}function yu(s){s!==Mu&&(Mu=s,vi.style.background=s)}function Aa(s=!1){const t=Math.max(0,Math.min(100,Math.round(T.battery*100)));if((s||t!==Zr)&&(Zr=t,Hr.style.width=`${t}%`,Hr.classList.toggle("low",T.battery<.22)),T.stage===1){hu.title="Предохранители";const e=T.fusesCarried+T.fusesInstalled;cu.forEach((n,i)=>{n.classList.remove("hidden"),n.classList.toggle("filled",i<e)})}else{hu.title="Вентили";const e=xt.valves.filter(n=>n.turned).length;cu.forEach((n,i)=>{n.classList.toggle("hidden",i>=2),n.classList.toggle("filled",i<e)})}}function Fd(){const s=Math.max(0,Math.min(100,Math.round(T.battery*100)));s!==Zr&&(Zr=s,Hr.style.width=`${s}%`,Hr.classList.toggle("low",T.battery<.22))}function H_(s,t){for(const e of xt.puddles){const n=s-e.x,i=t-e.z;if(n*n+i*i<e.radius*e.radius)return!0}return!1}function Su(s,t=.42){for(const e of xt.colliders){const n=Math.max(e.minX,Math.min(s.x,e.maxX)),i=Math.max(e.minZ,Math.min(s.z,e.maxZ)),a=s.x-n,r=s.z-i,o=a*a+r*r;if(o<t*t){const l=Math.sqrt(o);if(l>1e-4){const c=t-l;s.x+=a/l*c,s.z+=r/l*c}else{const c=Math.abs(s.x-e.minX),h=Math.abs(e.maxX-s.x),u=Math.abs(s.z-e.minZ),d=Math.abs(e.maxZ-s.z),f=Math.min(c,h,u,d);f===c?s.x=e.minX-t:f===h?s.x=e.maxX+t:f===u?s.z=e.minZ-t:s.z=e.maxZ+t}}}}function Oa(){if(!Ie)try{const s=In.requestPointerLock({unadjustedMovement:!0});s&&typeof s.catch=="function"&&s.catch(()=>{try{const t=In.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}})}catch{try{const s=In.requestPointerLock();s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}}function Ys(s){w_.classList.toggle("hidden",s!=="main"),E_.classList.toggle("hidden",s!=="controls"),A_.classList.toggle("hidden",s!=="settings")}function Nd(s){Pt.gamma=Math.max(.65,Math.min(1.65,s)),We.toneMappingExposure=.9*Pt.gamma,zc(),kn()}function Wc(){oe.init(),oe.resume(),oe.registerFlickerLamps(xt.lamps);const s=!T.hasStarted,t=()=>{s&&(T.hasStarted=!0,Aa(!0)),T.phase="playing",window.__block4Playing=!0,Ca=performance.now(),oe.setPaused(!1),Os.classList.add("hidden"),yd.classList.add("hidden"),Gn.classList.remove("hidden"),Ys("main"),Oa()};s?ro(t,220,300):t()}function Xc(){T.phase==="playing"&&(T.phase="paused",window.__block4Playing=!1,Ve.clear(),Xs(),oe.setPaused(!0),Gn.classList.add("hidden"),b_.textContent="Пауза",T_.textContent=`${kr[T.stage].title} · ${kr[T.stage].subtitle}`,R_.textContent="Продолжить",xd.classList.remove("hidden"),Ys("main"),Os.classList.remove("hidden"))}function Bd(s){const t=gd[s];if(t){if(T.notesRead.add(s),T.phase="note",Ve.clear(),Xs(),oe.playPaper(),document.pointerLockElement===In)try{document.exitPointerLock()}catch{}Gn.classList.add("hidden"),m_.textContent=t.code,g_.textContent=t.date,x_.textContent=t.title,uu.innerHTML="";for(const e of t.body){const n=document.createElement("p");n.textContent=e,uu.appendChild(n)}so.classList.remove("hidden")}}function ac(){T.phase==="note"&&(so.classList.add("hidden"),T.phase="playing",Gn.classList.remove("hidden"),oe.playPaper(),Oa())}function qc(){if(T.inventory.stones<=0||!xt)return;T.inventory.stones-=1,Gt.getWorldDirection(un);const s=Gt.position.x+un.x*.42,t=Gt.position.z+un.z*.42,e=xa(s,t),n=Oe(e.col,e.row),i={x:n?s:Gt.position.x,y:Math.max(.28,Gt.position.y-.12+un.y*.35),z:n?t:Gt.position.z},{wallMat:a}=Bc(),r=new st(new to(.068,0),a);xt.levelGroup.add(r),Fi.throwStone(r,i,un,7.6),oe.playThrow(),Ie&&Na()}const br={fuse:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="4" width="12" height="16"/><path d="M9 9h6M9 15h6M12 9v6"/></svg>',battery:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="12" height="14"/><path d="M10 3h4"/></svg>',stone:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 16l6-8 6 5-3 6-7-1-2-2Z"/></svg>',note:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 4h9l3 3v13H6V4Z"/><path d="M9 11h6M9 15h4"/></svg>'};function Od(){Jo.innerHTML="";const s=T.fusesCarried+T.inventory.batteries+T.inventory.stones+T.inventory.notes.length;if(__.textContent=String(s),s===0){const e=document.createElement("div");e.className="inv-empty",e.textContent="Пусто",Jo.appendChild(e);return}const t=(e,n,i,a,r)=>{const o=document.createElement("div");o.className="inv-row";const l=document.createElement("span");l.innerHTML=e,o.appendChild(l);const c=document.createElement("div");c.className="inv-row-info";const h=document.createElement("div");h.className="inv-row-name",h.textContent=n;const u=document.createElement("div");if(u.className="inv-row-sub",u.textContent=i,c.appendChild(h),c.appendChild(u),o.appendChild(c),a&&r){const d=document.createElement("button");d.type="button",d.className="inv-action",d.textContent=a,d.addEventListener("click",r),o.appendChild(d)}Jo.appendChild(o)};T.fusesCarried>0&&t(br.fuse,"Предохранитель",`${T.fusesCarried} шт. · для щитка`,null,null),T.inventory.batteries>0&&t(br.battery,"Батарейка",`${T.inventory.batteries} шт. · +55% заряда`,"Использовать",()=>{T.inventory.batteries<=0||T.battery>=.99||(T.inventory.batteries-=1,T.battery=Math.min(1,T.battery+.55),oe.playPickup("battery"),Fd(),Od())}),T.inventory.stones>0&&t(br.stone,"Камень",`${T.inventory.stones} шт. · отвлекает по звуку`,"Бросить",()=>{Kr(),qc()});for(const e of T.inventory.notes){const n=gd[e];n&&t(br.note,n.title,n.code,"Открыть",()=>{Fa.classList.add("hidden"),Bd(e)})}}function zd(){if(T.phase==="playing"){if(T.phase="inventory",Ve.clear(),Xs(),document.pointerLockElement===In)try{document.exitPointerLock()}catch{}Gn.classList.add("hidden"),Od(),Fa.classList.remove("hidden")}}function Kr(){T.phase==="inventory"&&(Fa.classList.add("hidden"),T.phase="playing",Gn.classList.remove("hidden"),Oa())}function W_(s){T.phase="transition",T.transitionTimer=0,T.nextStage=s,Ve.clear(),Gn.classList.add("hidden"),y_.textContent=kr[s].title,S_.textContent=kr[s].subtitle,ao.classList.remove("hidden"),oe.playElevatorRide()}function X_(){T.phase="jumpscare",T.scareTimer=0,Ve.clear(),Xs(),Gn.classList.add("hidden"),T.scareBasePos.copy(Gt.position),Gt.getWorldDirection(T.scareFwd),T.scareFwd.y=0,T.scareFwd.lengthSq()<.001&&T.scareFwd.set(0,0,-1),T.scareFwd.normalize(),oe.playCaughtScare()}function Vd(s){if(T.phase="ended",window.__block4Playing=!1,T.endType=s,Ve.clear(),Xs(),document.pointerLockElement===In)try{document.exitPointerLock()}catch{}if(Gn.classList.add("hidden"),Os.classList.add("hidden"),so.classList.add("hidden"),Fa.classList.add("hidden"),ao.classList.add("hidden"),yd.classList.remove("hidden"),s==="win"){oe.playWindExit(),yr.textContent="Снаружи",yr.className="title ok";const t=Math.floor(T.elapsed),e=Math.floor(t/60),n=String(t%60).padStart(2,"0");mu.textContent=`Шлюз запечатан за спиной. Снаружи холодно и тихо — только из-под люка всё ещё слышен скрежет. Время: ${e}:${n} · Записок: ${T.notesRead.size}/3`}else{yr.textContent="Связь потеряна",yr.className="title danger";const t=T.stage===1?`Секция II · предохранителей: ${T.fusesInstalled}/3`:`Верхний шлюз · вентилей: ${xt.valves.filter(n=>n.turned).length}/2`,e=He&&He.lastCause==="sensor"?"Датчик тревоги привлёк аномалию «Эхо»":"Перехват аномалией «Эхо» — реагирует на свет и шум";mu.textContent=`${e} · ${t} · Записок: ${T.notesRead.size}/3`}}function q_(){Gt.getWorldDirection(un);let s=null,t=-1;for(const e of xt.interactables){if(e.collected)continue;const n=e.type==="debris"?e.group.position:e.hitPos,i=n.x-Gt.position.x,a=n.y-Gt.position.y,r=n.z-Gt.position.z,o=Math.hypot(i,a,r);if(o>2.65)continue;const l=(i*un.x+a*un.y+r*un.z)/Math.max(o,.001);if(l<.87)continue;const c=l-o*.08;c>t&&(t=c,s=e)}return s}function Y_(s){if(!s)return"";if(s.type==="fuse")return"Предохранитель для щитка";if(s.type==="battery")return"Взять батарейку";if(s.type==="debris")return s.label||"Подобрать камень";if(s.type==="note")return"Взять и прочитать журнал";if(s.type==="valve")return s.turned?"Давление сброшено":"Сбросить давление";if(s.type==="panel"){if(s.installed>=3)return"Питание подано";if(T.fusesCarried>0){const t=Math.min(3-s.installed,T.fusesCarried);return t>1?`Вставить все предохранители (${t} шт.)`:`Вставить предохранитель (${s.installed}/3)`}return`Нужны предохранители (${s.installed}/3)`}if(s.type==="elevator"){if(T.stage===1)return!xt.panelTarget||xt.panelTarget.installed<3?"Нет питания":s.open?"Подняться на верхний шлюз":"Вызвать лифт";const t=xt.valves.filter(e=>e.turned).length;return t<2?`Шлюз под давлением (${t}/2)`:"Выйти наружу"}return s.label||""}function Yc(){const s=T.activeTarget;if(s){if(s.type==="note"){s.collected=!0,s.group.visible=!1,T.inventory.notes.includes(s.noteId)||T.inventory.notes.push(s.noteId),Bd(s.noteId);return}if(s.type==="debris"){s.collected=!0,s.group.visible=!1,Fi.pickupDebris(s.group),T.inventory.stones+=1,oe.playPickup("stone"),Ie&&Na();return}if(s.type==="fuse")s.collected=!0,s.group.visible=!1,s.halo&&(s.halo.visible=!1),T.fusesCarried+=1,oe.playPickup("fuse"),He.hearNoise(T.pos,.65),Aa();else if(s.type==="battery")s.collected=!0,s.group.visible=!1,s.halo&&(s.halo.visible=!1),T.inventory.batteries+=1,oe.playPickup("battery");else if(s.type==="valve")s.turned||(s.turned=!0,s.valveRed.color.setHex(5400651),s.valveRed.emissive.setHex(2175005),s.light.color.setHex(7309928),oe.playValveTurn(),He.hearNoise(s.hitPos,3.6),$r(s.hitPos,9,2.4),Aa(),xt.valves.filter(e=>e.turned).length>=2&&(xt.elevIndicatorMat.color.setHex(9345180),xt.elevatorLamp.baseColor.setHex(10266797),xt.elevatorLamp.light.color.setHex(10266797),xt.elevatorLamp.bulbMat.uniforms&&xt.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(10266797),xt.elevatorLamp.haloMat&&xt.elevatorLamp.haloMat.color.setHex(10266797),xt.elevatorLamp.coneMat&&xt.elevatorLamp.coneMat.color.setHex(10266797),xt.elevatorTarget.open=!0,setTimeout(()=>oe.playElevatorOpen(),450),He.hearNoise(xt.elevatorTarget.hitPos,4)));else if(s.type==="panel"){if(s.installed<3&&T.fusesCarried>0){const t=Math.min(3-s.installed,T.fusesCarried);for(let e=0;e<t;e++){const n=s.installed;T.fusesCarried-=1,s.installed+=1,T.fusesInstalled=s.installed,s.slotMeshes[n].emissive.setHex(7309928),s.slotMeshes[n].emissiveIntensity=1.25;const i=s.installed;setTimeout(()=>oe.playInstallFuse(i),e*190)}He.hearNoise(s.hitPos,1.85),$r(s.hitPos,8,2.2),Aa(),s.installed>=3&&(s.panelLight.color.setHex(7309928),xt.elevIndicatorMat.color.setHex(7309928),xt.elevatorLamp.baseColor.setHex(7309928),xt.elevatorLamp.light.color.setHex(7309928),xt.elevatorLamp.bulbMat.uniforms&&xt.elevatorLamp.bulbMat.uniforms.uColor.value.setHex(7309928),xt.elevatorLamp.haloMat&&xt.elevatorLamp.haloMat.color.setHex(7309928),xt.elevatorLamp.coneMat&&xt.elevatorLamp.coneMat.color.setHex(7309928),xt.elevatorTarget.open=!0,setTimeout(()=>oe.playElevatorOpen(),t*190+120),He.hearNoise(xt.elevatorTarget.hitPos,4))}}else s.type==="elevator"&&(T.stage===1&&xt.panelTarget&&xt.panelTarget.installed>=3&&s.open?W_(2):T.stage===2&&s.open&&Vd("win"))}}C_.addEventListener("click",Wc);v_.addEventListener("click",ac);M_.addEventListener("click",Kr);P_.addEventListener("click",()=>Ys("controls"));L_.addEventListener("click",()=>Ys("main"));I_.addEventListener("click",()=>Ys("settings"));D_.addEventListener("click",()=>Ys("main"));xd.addEventListener("click",()=>{ro(()=>{Ud(),Wc()},220,280)});B_.addEventListener("click",()=>{ro(()=>{Ud(),Wc()},220,280)});va&&va.addEventListener("input",()=>Nd(parseFloat(va.value)));Ta&&Ta.addEventListener("input",()=>Nd(parseFloat(Ta.value)));pu&&pu.addEventListener("click",()=>{Pt.calibrated=!0,kn(),ro(()=>{ua.classList.add("hidden"),Os.classList.remove("hidden")},220,300)});Jl.addEventListener("input",()=>{Pt.sensitivity=parseFloat(Jl.value),vd.textContent=Pt.sensitivity.toFixed(1),kn()});jl.addEventListener("input",()=>{Pt.volume=parseFloat(jl.value),_d.textContent=`${Math.round(Pt.volume*100)}%`,oe.setVolume(Pt.volume),kn()});Ql.addEventListener("change",()=>{Pt.invertY=Ql.checked,kn()});Ws.forEach(s=>{s.addEventListener("click",()=>{const t=s.dataset.preset;nc[t]&&(Pt.gfxPreset=t,Object.assign(Pt,nc[t](Ie)),zc(),Ba(),kn())})});_a&&_a.addEventListener("input",()=>{Pt.resScale=parseFloat(_a.value),Pt.gfxPreset="custom",Md.textContent=`${Math.round(Pt.resScale*100)}%`,Ws.forEach(s=>s.classList.remove("active")),Ba(),kn()});Ma&&Ma.addEventListener("change",()=>{Pt.shadows=Ma.checked,Pt.gfxPreset="custom",Ws.forEach(s=>s.classList.remove("active")),Ba(),kn()});ya&&ya.addEventListener("change",()=>{Pt.dust=ya.checked,Pt.gfxPreset="custom",Ws.forEach(s=>s.classList.remove("active")),Ba(),kn()});Sa&&Sa.addEventListener("change",()=>{Pt.bloom=Sa.checked,Pt.gfxPreset="custom",Ws.forEach(s=>s.classList.remove("active")),Ba(),kn()});ba&&ba.addEventListener("change",()=>{Pt.fps60=ba.checked,kn()});document.addEventListener("pointerlockchange",()=>{if(Ie)return;!(document.pointerLockElement===In)&&T.phase==="playing"&&Xc()});document.addEventListener("mousemove",s=>{if(Ie||T.phase!=="playing"||document.pointerLockElement!==In||Math.abs(s.movementX)>280||Math.abs(s.movementY)>280)return;const t=.00215*Pt.sensitivity,e=Pt.invertY?-1:1;T.targetYaw-=s.movementX*t,T.targetPitch-=s.movementY*t*e,T.targetPitch=Math.max(-1.42,Math.min(1.42,T.targetPitch))});In.addEventListener("mousedown",s=>{if(!(Ie||T.phase!=="playing")){if(document.pointerLockElement!==In){Oa();return}s.button===0&&Yc()}});const Gd=(s,t)=>{const n=s-ne.joyOriginX,i=t-ne.joyOriginY,a=Math.hypot(n,i),r=Math.min(36,a),o=a>.001?n/a:0,l=a>.001?i/a:0,c=r/36,h=c<.12?0:(c-.12)/.88;ne.joyX=o*h,ne.joyY=l*h,Wr.style.transform=`translate3d(${(o*r).toFixed(1)}px, ${(l*r).toFixed(1)}px, 0)`};Is.addEventListener("pointerdown",s=>{if(T.phase!=="playing"||ne.joyId!==null)return;s.preventDefault(),s.stopPropagation();const t=Is.getBoundingClientRect();ne.joyId=s.pointerId,ne.joyOriginX=t.left+t.width*.5,ne.joyOriginY=t.top+t.height*.5;try{Is.setPointerCapture(s.pointerId)}catch{}Gd(s.clientX,s.clientY)});Is.addEventListener("pointermove",s=>{s.pointerId===ne.joyId&&(s.preventDefault(),Gd(s.clientX,s.clientY))});const kd=s=>{s.pointerId===ne.joyId&&(ne.joyId=null,ne.joyX=0,ne.joyY=0,Wr.style.transform="")};Is.addEventListener("pointerup",kd);Is.addEventListener("pointercancel",kd);In.addEventListener("pointerdown",s=>{!Ie||T.phase!=="playing"||ne.lookId!==null||(s.preventDefault(),ne.lookId=s.pointerId,ne.lookLastX=s.clientX,ne.lookLastY=s.clientY)});window.addEventListener("pointermove",s=>{if(!Ie||s.pointerId!==ne.lookId||T.phase!=="playing")return;const t=s.clientX-ne.lookLastX,e=s.clientY-ne.lookLastY;if(ne.lookLastX=s.clientX,ne.lookLastY=s.clientY,Math.abs(t)>160||Math.abs(e)>160)return;const n=.0044*Pt.sensitivity,i=Pt.invertY?-1:1;T.targetYaw-=t*n,T.targetPitch-=e*n*i,T.targetPitch=Math.max(-1.42,Math.min(1.42,T.targetPitch))});const Hd=s=>{s.pointerId===ne.lookId&&(ne.lookId=null)};window.addEventListener("pointerup",Hd);window.addEventListener("pointercancel",Hd);const os=(s,t)=>{s.addEventListener("pointerdown",e=>{T.phase==="playing"&&(e.preventDefault(),e.stopPropagation(),t(),Na())})};os(O_,Xc);os(z_,zd);os(tc,qc);os(Sd,Yc);os(ec,()=>{T.battery>.01?(T.flashlightOn=!T.flashlightOn,oe.playFlashlightClick(T.flashlightOn)):oe.playFlashlightClick(!1)});os(bd,()=>{ne.crouch=!ne.crouch,ne.crouch&&(ne.sprint=!1)});os(Td,()=>{ne.sprint=!ne.sprint,ne.sprint&&(ne.crouch=!1)});window.addEventListener("keydown",s=>{if(s.code==="Escape"){T.phase==="note"?ac():T.phase==="inventory"?Kr():T.phase==="playing"&&Xc();return}if((s.code==="KeyI"||s.code==="Tab")&&!s.repeat){if(T.phase==="playing"){s.preventDefault(),zd();return}if(T.phase==="inventory"){s.preventDefault(),Kr();return}}if(Ve.add(s.code),T.phase==="note"&&s.code==="KeyE"&&!s.repeat){ac();return}T.phase==="playing"&&(s.code==="KeyQ"&&!s.repeat&&qc(),s.code==="KeyF"&&!s.repeat&&(T.battery>.01?(T.flashlightOn=!T.flashlightOn,oe.playFlashlightClick(T.flashlightOn)):oe.playFlashlightClick(!1)),s.code==="KeyE"&&!s.repeat&&Yc())});window.addEventListener("keyup",s=>{Ve.delete(s.code)});window.addEventListener("resize",()=>{const s=qs();Gt.aspect=window.innerWidth/window.innerHeight,Gt.updateProjectionMatrix(),We.setPixelRatio(s),We.setSize(window.innerWidth,window.innerHeight),vn&&(vn.setPixelRatio(s),vn.setSize(window.innerWidth,window.innerHeight)),_i&&_i.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),Vc()});let Ca=performance.now();function $_(s,t=null,e=!1){for(const o of xt.lamps){const l=o.bulbMat.uniforms;if(l&&(l.uTime.value=s),e){o.isOn=!1,o.light.intensity=.02,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=0),o.haloMat&&(o.haloMat.opacity=0),o.coneMat&&(o.coneMat.opacity=0);continue}let c=1,h=!1;if(t){const g=Math.hypot(o.pos.x-t.x,o.pos.z-t.z);if(g<4.8)if(g<2.9)h=!0;else{const M=Math.sin(s*47+o.phase)*Math.sin(s*19.3+o.phase*1.7),p=(g-2.9)/1.9;h=M<.35*(1-p),c=.25+.75*p}}if(h){o.isOn=!1,o.light.intensity=.04,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=0),o.haloMat&&(o.haloMat.opacity=0),o.coneMat&&(o.coneMat.opacity=0);continue}if(!o.flicker){o.light.intensity=o.baseIntensity*c,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=c),o.haloMat&&(o.haloMat.opacity=.24*c),o.coneMat&&(o.coneMat.opacity=.09*c),o.isOn=!0;continue}const d=Math.sin(s*9.5+o.phase)*Math.sin(s*23.1+o.phase*.7)*Math.sin(s*3.2+o.phase*1.9)>-.32;o.isOn=d;const f=(.75+.25*Math.sin(s*40+o.phase))*c;o.light.intensity=d?o.baseIntensity*f:.05,l&&(l.uColor.value.copy(o.baseColor),l.uPower.value=d?f:0),o.haloMat&&(o.haloMat.opacity=d?.24*f:0),o.coneMat&&(o.coneMat.opacity=d?.09*f:0)}let n=0;Sr.length=0;const i=Gt.position.x,a=Gt.position.z,r=(o,l,c,h)=>{if(n>=vu.length)return;const u=o.x-i,d=o.z-a,f=vu[n++];f.pos=o,f.color=l,f.intensity=c,f.distance=h,f.dSq=u*u+d*d,Sr.push(f)};for(let o=0;o<xt.lamps.length;o++){const l=xt.lamps[o];l.light.intensity<=.03||r(l.pos,l.light.color,l.light.intensity,l.light.distance)}if(!e&&xt.panelTarget&&xt.panelTarget.panelLight){const o=xt.panelTarget.panelLight;r(o.pos,o.color,o.intensity,o.distance)}if(!e&&xt.valves)for(let o=0;o<xt.valves.length;o++){const l=xt.valves[o].light;r(l.pos,l.color,l.intensity,l.distance)}Sr.sort((o,l)=>o.dSq-l.dSq);for(let o=0;o<xu.length;o++){const l=xu[o],c=Sr[o];if(c&&c.dSq<256){const h=Math.sqrt(c.dSq),u=h>11?Math.max(0,1-(h-11)/5):1;l.position.copy(c.pos),l.color.copy(c.color),l.distance=c.distance,l.intensity=c.intensity*u}else l.intensity=0}}function bu(s,t){T.flashlightOn&&T.battery>0&&(T.battery=Math.max(0,T.battery-s*.0085),T.battery===0&&(T.flashlightOn=!1,oe.playFlashlightClick(!1)),Fd());let e=T.flashlightOn?15.5:0;T.flashlightOn&&T.battery<.22&&(e=Math.sin(t*38)*Math.sin(t*13.7)>-.25?9.6*(.4+T.battery*2.5):.45);let n=0;if(T.flashlightOn&&Yr<5.5){const a=Math.pow(1-Yr/5.5,1.35);Math.sin(t*53)*Math.sin(t*17.9+.8)<-.55+a*.72?e*=.08:e*=1-a*.48*Math.abs(Math.sin(t*31)),n=a*.04}Me.intensity=e,wa.intensity=T.flashlightOn?Math.min(.95,e*.055+.16):.26,Gt.getWorldDirection(un);const i=1-Math.exp(-15*s);Ea.lerp(un,i).normalize(),Pn.crossVectors(un,Id).normalize(),qi.copy(Gt.position).addScaledVector(Pn,.16),qi.y-=.12,n>0&&(qi.x+=Math.sin(t*61)*n,qi.y+=Math.cos(t*47)*n*.6),Me.position.copy(qi),T.flashlightOn?wa.position.copy(Gt.position).addScaledVector(Ea,.65):wa.position.copy(Gt.position),nl.copy(qi).addScaledVector(Ea,6),ns.position.copy(nl),ts.visible=T.flashlightOn&&e>.3&&T.phase!=="jumpscare",ts.visible&&(ts.position.copy(qi),ts.lookAt(nl),Cd.uniforms.uOpacity.value=Math.min(.06,e/15.5*.052))}function Wd(s){if(requestAnimationFrame(Wd),!Ld||Pt.fps60&&s-Ca<15.8)return;const t=Math.min(.05,(s-Ca)*.001);Ca=s;const e=s*.001;if($_(e,T.phase==="playing"?He.pos:null,T.phase==="jumpscare"&&T.scareTimer>.18),T.phase==="menu"&&!T.hasStarted){T.menuOrbit+=t*.12;const n=xt.spawnPlayer;Gt.position.set(n.x+Math.sin(T.menuOrbit)*.16,1.66+Math.sin(T.menuOrbit*1.9)*.025,n.z+.15+Math.cos(T.menuOrbit*.8)*.14),Gt.rotation.set(-.02+Math.sin(T.menuOrbit*1.1)*.025,n.yaw+.18+Math.sin(T.menuOrbit*.55)*.16,0),vi.style.opacity="0.50",sc="0.50",bu(t,e),Pt.dust&&Bi.update(t,e,Gt,Gt.position,T.flashlightOn,Me.intensity,Me.position,Ea,xt.lamps),Qi();return}if(T.phase==="transition"){T.transitionTimer+=t,T.transitionTimer>=3.4&&(Dd(T.nextStage,!0),ao.classList.add("hidden"),T.phase="playing",Gn.classList.remove("hidden"),Oa());return}if(T.phase==="jumpscare"){T.scareTimer+=t;const n=1.65,i=T.scareTimer,a=Math.min(1,i/n);let r=T.scareBasePos.y,o=0,l=0,c=0,h=0;if(i<.24){const p=i/.24;l=p*.26,r=T.scareBasePos.y-p*.2,o=p*.38,c=Math.sin(e*52)*.12*(1-p*.4)+p*.35,h=p*.28,Gt.fov=72-p*8}else if(i<.85){const p=Math.min(1,(i-.24)/.38),m=Math.pow(p,2.2),v=i>.62?Math.sin((i-.62)*20)*Math.exp(-(i-.62)*8)*.075:0;l=.26+m*.46,r=T.scareBasePos.y-.2-m*(T.scareBasePos.y-.26)+v,o=.38+m*.96,c=.35-m*.12,h=.28-m*.4,Gt.fov=64+m*16}else{const p=(i-.85)/(n-.85);l=.72+p*.04,r=.26,o=1.34+Math.sin(e*2.5)*.025,c=.23,h=-.12,Gt.fov=80+p*6}Pn.crossVectors(T.scareFwd,Id).normalize(),Gt.position.set(T.scareBasePos.x-T.scareFwd.x*l,r,T.scareBasePos.z-T.scareFwd.z*l);const u=T.scareBasePos.x+T.scareFwd.x*2.2+Pn.x*Math.sin(c)*1.1,d=T.scareBasePos.z+T.scareFwd.z*2.2+Pn.z*Math.sin(c)*1.1;Gt.lookAt(u,Math.max(.28,r+h),d),Gt.rotation.z+=o,Gt.updateProjectionMatrix(),ts.visible=!1;const f=a<.42?1:Math.max(0,1-(a-.42)/.42),g=Math.sin(e*48)*Math.sin(e*19)>-.15?1:.06;Me.position.set(Gt.position.x+Pn.x*.42,.14,Gt.position.z+Pn.z*.42),ns.position.set(u,.25,d),Me.intensity=3.8*f*g,wa.intensity=.16*f;const M=i>.78?Math.min(1,(i-.78)/.8):0;vi.style.background=`radial-gradient(circle at center, rgba(0, 0, 0, ${(M*.99).toFixed(2)}) ${Math.max(0,28-M*28)}%, rgba(28, 3, 3, 0.97) ${Math.max(12,78-M*66)}%)`,vi.style.opacity="1",i>=n&&(Gt.fov=72,Gt.updateProjectionMatrix(),Vd("caught")),Qi();return}if(T.phase==="playing"){T.elapsed+=t;const n=1-Math.exp(-19*t);T.yaw+=(T.targetYaw-T.yaw)*n,T.pitch+=(T.targetPitch-T.pitch)*n;const i=(Ve.has("KeyW")||Ve.has("ArrowUp")?1:0)-(Ve.has("KeyS")||Ve.has("ArrowDown")?1:0),a=(Ve.has("KeyD")||Ve.has("ArrowRight")?1:0)-(Ve.has("KeyA")||Ve.has("ArrowLeft")?1:0),r=Math.max(-1,Math.min(1,i-ne.joyY)),o=Math.max(-1,Math.min(1,a+ne.joyX)),l=Math.min(1,Math.hypot(r,o)),c=l>.04;T.crouching=Ve.has("KeyC")||Ve.has("ControlLeft")||Ve.has("ControlRight")||ne.crouch,T.crouching!==T.wasCrouching&&(T.wasCrouching=T.crouching,e-T.lastCrouchSound>.28&&(T.lastCrouchSound=e,oe.playCrouch(T.crouching)));const h=T.crouching?-.018:0;T.crouchDipPitch+=(h-T.crouchDipPitch)*(1-Math.exp(-8*t));const u=(Ve.has("ShiftLeft")||Ve.has("ShiftRight")||ne.sprint)&&!T.crouching&&c;T.sprinting=u&&T.stamina>.05,T.sprinting?T.stamina=Math.max(0,T.stamina-t*.3):T.stamina=Math.min(1,T.stamina+t*(c?.11:.24));const d=(T.crouching?1.8:T.sprinting?4.55:2.98)*l;if(un.set(-Math.sin(T.yaw),0,-Math.cos(T.yaw)),Pn.set(Math.cos(T.yaw),0,-Math.sin(T.yaw)),c){const Ht=Math.hypot(r,o),$t=(un.x*r+Pn.x*o)/Ht,ye=(un.z*r+Pn.z*o)/Ht;T.pos.x+=$t*d*t,T.pos.z+=ye*d*t,Su(T.pos,.26)}const p=((T.crouching?1.04:1.66)-T.eyeHeight)*49-T.crouchVel*14;T.crouchVel+=p*t,T.eyeHeight+=T.crouchVel*t,Fi.updatePlayer(T.pos,T.crouching),Fi.step(t),Fi.resolvePlayerAgainstBodies(T.pos,.26),Su(T.pos,.26);const m=c?l:0;if(T.bobBlend+=(m-T.bobBlend)*Math.min(1,t*7),c){const Ht=(T.crouching?4.4:T.sprinting?8.6:6.1)*(.62+.38*l);T.bobTime+=t*Ht;const $t=Math.sin(T.bobTime)>=0?1:-1;if($t!==T.lastBobSign){T.lastBobSign=$t,T.stepSide*=-1;const ye=H_(T.pos.x,T.pos.z);oe.playFootstep(ye,T.sprinting,T.crouching),(T.sprinting||ye)&&(He.hearNoise(T.pos,T.sprinting?1.25:.68),$r(T.pos,T.sprinting?6.5:4.6,T.sprinting?1.95:1.45));const Se=.86+Math.random()*.28,xe=(T.crouching?.42:T.sprinting?1.48:.92)*l*Se;T.stepDipVel-=.48*xe,T.stepPitchVel-=.16*xe,T.stepRollVel+=T.stepSide*.145*xe,T.stepLatVel+=T.stepSide*.19*xe}}T.stepDipVel+=(-T.stepDip*92-T.stepDipVel*13.5)*t,T.stepDip+=T.stepDipVel*t,T.stepPitchVel+=(-T.stepPitch*78-T.stepPitchVel*12)*t,T.stepPitch+=T.stepPitchVel*t,T.stepRollVel+=(-T.stepRoll*64-T.stepRollVel*10.5)*t,T.stepRoll+=T.stepRollVel*t,T.stepLatVel+=(-T.stepLat*58-T.stepLatVel*10)*t,T.stepLat+=T.stepLatVel*t;const v=-o*(T.sprinting?.036:.024);T.strafeRoll+=(v-T.strafeRoll)*Math.min(1,t*7.5);const b=-r*(T.sprinting?.022:.01);T.movePitch+=(b-T.movePitch)*Math.min(1,t*6.5);const _=(T.crouching?.008:T.sprinting?.018:.012)*T.bobBlend,C=(Math.sin(T.bobTime*2)*.72+Math.sin(T.bobTime*4)*.18)*_+T.stepDip,y=Math.cos(T.bobTime)*.85*_*.9+T.stepLat;if(xt.elevatorTarget.open&&xt.elevatorTarget.openProgress<1&&(xt.elevatorTarget.openProgress=Math.min(1,xt.elevatorTarget.openProgress+t*.48),xt.elevatorTarget.mesh.position.y=xt.elevatorTarget.baseY+xt.elevatorTarget.openProgress*2.55),xt.valves)for(const Ht of xt.valves)Ht.turned&&Ht.turnProgress<1&&(Ht.turnProgress=Math.min(1,Ht.turnProgress+t*.72),Ht.wheel.rotation.z=Ht.turnProgress*Math.PI*2.5);if(xt.sensors)for(const Ht of xt.sensors)Ht.cooldown>0&&(Ht.cooldown=Math.max(0,Ht.cooldown-t)),Ht.alertTimer>0&&(Ht.alertTimer=Math.max(0,Ht.alertTimer-t),Ht.alertTimer===0&&Ht.ledMat.color.setHex(5208136));const w=He.update(t,T.pos,{flashlightOn:T.flashlightOn,crouching:T.crouching,fusesInstalled:T.stage===1?T.fusesInstalled:xt.valves.filter(Ht=>Ht.turned).length+1},oe);if(Yr=w.dist,Fi.applyAnomalyPush(He.pos,w.mode==="chase"?1.4:.75),T.spawnGrace>0&&(T.spawnGrace=Math.max(0,T.spawnGrace-t)),T.spawnGrace<=0&&w.dist<2.2){if(T.threatCharge=Math.min(1,T.threatCharge+t*(w.dist<1.15?1.85:.95)),T.threatCharge>=1){X_(),Qi();return}}else T.threatCharge>0&&(T.threatCharge=Math.max(0,T.threatCharge-t*.75));const x=Math.max(0,Math.min(1,1-(w.dist-1.8)/11)),E=Math.max(0,Math.min(1,1-(w.dist-1.5)/7.5));if(w.stepped&&w.dist<8.5){const Ht=Math.pow(1-w.dist/8.5,1.9);T.stompShake=Math.min(.7,T.stompShake+Ht*(w.lunging?.62:.36)),T.stompSign*=-1}T.stompShake*=Math.exp(-6.5*t),w.mode==="chase"&&T.prevEntityMode!=="chase"&&w.dist<10&&(T.stompShake=Math.min(.65,T.stompShake+.45),T.heartPulse=.85),T.prevEntityMode=w.mode;const P=E>0?Math.pow(E,1.5)*(w.lunging?1.45:1):0,L=P*(Math.sin(e*3.8)*.014+Math.sin(e*9.3)*.005),F=P*(Math.sin(e*5.9+1.1)*.011+Math.cos(e*10.7)*.004),G=P*Math.sin(e*2.6)*.028,X=-T.stompShake*.042,O=T.stompShake*T.stompSign*.022,z=-T.stompShake*.016;T.heartPulse*=Math.exp(-5.5*t);const k=w.mode==="chase"?-3*E:0,Y=T.heartPulse*1.4*E,j=(T.sprinting?76:T.crouching?70:72)+k+Y;Math.abs(Gt.fov-j)>.04&&(Gt.fov+=(j-Gt.fov)*Math.min(1,t*6.5),Gt.updateProjectionMatrix());const Q=T.targetYaw-T.yaw,et=T.targetPitch-T.pitch,gt=Math.max(-3,Math.min(3,Q/Math.max(t,.016)*.16)),Ct=(-Math.max(-.082,Math.min(.082,gt*.032))-T.camRollSway)*48-T.camRollVel*10.5;T.camRollVel+=Ct*t,T.camRollSway+=T.camRollVel*t;const Ut=Math.max(-.028,Math.min(.028,et*.25));T.camPitchLag+=(Ut-T.camPitchLag)*Math.min(1,t*9.5);const $=T.sprinting?1.55:1+(1-T.stamina)*.9,ut=Math.min(1,(Math.abs(Q)+Math.abs(et))*2.4),ot=(Math.sin(e*.87)*.006+Math.sin(e*1.93)*.0028)*$,Nt=(Math.sin(e*1.31+.7)*.007+Math.sin(e*2.47)*.0022)*$-ut*.014,Ft=(Math.sin(e*.69)*.0045+Math.sin(e*1.73+1.2)*.0025)*$+T.camRollSway,Ot=T.stepRoll*.34;Gt.position.set(T.pos.x+Pn.x*(y+L+ot),T.eyeHeight+C+F+X+Nt,T.pos.z+Pn.z*(y+L+ot)),Gt.rotation.set(T.pitch+T.crouchDipPitch+T.movePitch+T.stepPitch+T.camPitchLag+F*1.2+z,T.yaw+Ot+L*.9,T.stepRoll+T.strafeRoll+Ft+G+O);const re=.54+x*.36+(1-T.stamina)*.12+T.heartPulse*.12+T.threatCharge*.25;if(T.threatCharge>.02||x>.45){const Ht=Math.min(.88,T.threatCharge*.78+Math.max(0,x-.45)*.35);yu(`radial-gradient(circle at center, transparent 36%, rgba(110, 18, 16, ${Ht.toFixed(2)}) 100%)`)}else yu("");k_(Math.min(.96,re));const Wt=q_();T.activeTarget=Wt,Wt?(lu.classList.add("active"),Ko.textContent=Y_(Wt),Ko.classList.remove("hidden")):(lu.classList.remove("active"),Ko.classList.add("hidden")),Ie&&Na(),bu(t,e),G_(t),Pt.dust&&Bi.update(t,e,Gt,T.pos,T.flashlightOn,Me.intensity,Me.position,Ea,xt.lamps),oe.updateListener(Gt);const se=oe.update(t,{paused:!1,ended:!1,playerPos:T.pos,entityPos:He.pos,entityDist:w.dist,entityMode:w.mode,entityMoving:He.moving,entityStepped:w.stepped,stamina:T.stamina});se>0&&(T.heartPulse=Math.max(T.heartPulse,se*.85))}Qi()}const Yi=()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,0))),ui=(s,t)=>{ru&&(ru.style.width=`${s}%`),ou&&(ou.textContent=t)};async function Z_(){ui(6,"Звуковые буферы");const s=oe.prewarm();ui(12,"Освещение и среда"),await Yi();const t=new ql(We);we.environment=t.fromScene(new Dv,.06).texture,we.environmentIntensity=.06,t.dispose(),Me.map=jv(),ui(28,"Текстуры стен"),await Yi(),Bc(),ui(48,"Текстуры пола и потолка"),await Yi(),rd(),od(),ui(66,"Текстуры материалов"),await Yi(),Lr([70,68,63]),Ls(0),Ls(1),Ls(2),cd(),Gr("olive"),Gr("red"),ld(),hd(),ud(),fd(),pd(),ui(80,"Геометрия уровня"),await Yi(),xt=md(we,1),ui(90,"Физика и частицы"),await Yi(),He=new u_(we,xt.spawnEntity,xt.patrolTiles),Bi=new d_(we,Ie?90:220),Bi.points&&(Bi.points.visible=Pt.dust),Fi.loadLevelPhysics(xt.wallBoxes,xt.physicsSpecs),T.pos.set(xt.spawnPlayer.x,1.66,xt.spawnPlayer.z),T.yaw=xt.spawnPlayer.yaw,T.targetYaw=xt.spawnPlayer.yaw,ui(96,"Компиляция шейдеров"),await Yi(),We.compile(we,Gt),await s,Ca=performance.now(),ui(100,"Готово"),Ld=!0,Zo&&(Zo.classList.add("is-fading-out"),setTimeout(()=>Zo.classList.add("hidden"),280));const e=new URLSearchParams(window.location.search).get("shot");e?(Os.classList.add("hidden"),ua&&ua.classList.add("hidden"),Gn.classList.toggle("hidden",e==="scare"),vi.style.opacity=e==="scare"?"0.52":"0.14",Ad.intensity=1.4,we.environmentIntensity=.8,We.toneMappingExposure=1.45,we.fog.density=.055,T.hasStarted=!0,T.phase="paused",window.__block4Playing=!1,e==="corridor"?(Gt.position.set(1.2*3.6,1.62,1*3.6),Gt.lookAt(3.6*3.6,1.4,1*3.6),Me.position.copy(Gt.position),ns.position.set(3.6*3.6,1.3,1*3.6),Me.intensity=18,Qi()):e==="props"?(Gt.position.set(1*3.6+.9,1.48,2*3.6-.5),Gt.lookAt(1*3.6-.9,.58,2*3.6+1),Me.position.copy(Gt.position),ns.position.set(1*3.6-.9,.58,2*3.6+1),Me.intensity=18,Qi()):e==="scare"&&(Gt.position.set(6*3.6,.28,5*3.6+2.1),Gt.lookAt(6*3.6+.6,.4,5*3.6),Gt.rotation.z+=1.28,Me.position.set(Gt.position.x+.45,.14,Gt.position.z),ns.position.set(6*3.6+.6,.35,5*3.6),Me.intensity=5.5,vi.style.background="radial-gradient(circle at center, rgba(0,0,0,0.35) 18%, rgba(28,3,3,0.92) 85%)",vi.style.opacity="0.9",Qi())):!Pt.calibrated&&ua?ua.classList.remove("hidden"):Os.classList.remove("hidden"),requestAnimationFrame(Wd)}Z_();
