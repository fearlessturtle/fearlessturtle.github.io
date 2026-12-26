(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var _l=1e3,vl=1001,nu=1002,iu=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,F=33779,I=35840,L=35841,R=35842,ee=35843,z=36196,te=37492,ne=37496,re=37488,ie=37489,ae=37490,B=37491,oe=37808,se=37809,ce=37810,le=37811,ue=37812,de=37813,fe=37814,pe=37815,me=37816,he=37817,ge=37818,_e=37819,ve=37820,ye=37821,be=36492,xe=36494,Se=36495,Ce=36283,we=36284,Te=36285,Ee=36286,et=2300,tt=2301,nt=2302,rt=2303,V=2400,it=2401,at=2402,ot=3200,st=`srgb`,H=`srgb-linear`,ct=`linear`,lt=`srgb`,ut=7680,dt=35044,ft=2e3;function pt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var mt={};function ht(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function U(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=U(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=U(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function gt(...e){let t=e.join(` `);t in mt||(mt[t]=!0,W(...e))}var K={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},_t=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},vt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),yt=1234567,bt=Math.PI/180,xt=180/Math.PI;function St(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(vt[e&255]+vt[e>>8&255]+vt[e>>16&255]+vt[e>>24&255]+`-`+vt[t&255]+vt[t>>8&255]+`-`+vt[t>>16&15|64]+vt[t>>24&255]+`-`+vt[n&63|128]+vt[n>>8&255]+`-`+vt[n>>16&255]+vt[n>>24&255]+vt[r&255]+vt[r>>8&255]+vt[r>>16&255]+vt[r>>24&255]).toLowerCase()}function Ct(e,t,n){return Math.max(t,Math.min(n,e))}function wt(e,t){return(e%t+t)%t}function Tt(e,t,n){return(1-n)*e+n*t}function Et(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function en(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function tn(e,t){if(t.constructor===Float32Array)return e;let n=en(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function nn(e,t){if(t.constructor===Float32Array)return e;let n=en(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var rn={DEG2RAD:bt,RAD2DEG:xt,generateUUID:St,clamp:Ct,euclideanModulo:wt,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Tt,damp:function(e,t,n,r){return Tt(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(wt(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(yt=e);let t=yt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*bt},radToDeg:function(e){return e*xt},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:Et,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:nn,denormalize:tn},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return on.copy(this).projectOnVector(e),this.sub(on)}reflect(e){return this.sub(on.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},on=new J,sn=new an,cn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return gt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ln.makeScale(e,t)),this}rotate(e){return gt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ln.makeRotation(-e)),this}translate(e,t){return gt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ln.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ln=new cn,un=new cn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dn=new cn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Y=function(){let e={enabled:!0,workingColorSpace:H,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fn(e.r),e.g=fn(e.g),e.b=fn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pn(e.r),e.g=pn(e.g),e.b=pn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ct:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[H]:{primaries:t,whitePoint:r,transfer:ct,toXYZ:un,fromXYZ:dn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:st},outputColorSpaceConfig:{drawingBufferColorSpace:st}},[st]:{primaries:t,whitePoint:r,transfer:lt,toXYZ:un,fromXYZ:dn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:st}}}),e}();function fn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mn,hn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mn===void 0&&(mn=pt(`canvas`)),mn.width=e.width,mn.height=e.height;let t=mn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=pt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fn(t[e]/255)*255):t[e]=fn(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gn=0,_n=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=St(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vn(r[t].image)):e.push(vn(r[t]))}else e=vn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var yn=0,bn=new J,xn=class e extends _t{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=vl,i=vl,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=St(),this.name=``,this.source=new _n(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new cn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bn).x}get height(){return this.source.getSize(bn).y}get depth(){return this.source.getSize(bn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _l:e.x-=Math.floor(e.x);break;case vl:e.x=e.x<0?0:1;break;case nu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case _l:e.y-=Math.floor(e.y);break;case vl:e.y=e.y<0?0:1;break;case nu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null,xn.DEFAULT_MAPPING=300,xn.DEFAULT_ANISOTROPY=1;var Sn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cn=class extends _t{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Sn(0,0,e,t),this.scissorTest=!1,this.viewport=new Sn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _n(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wn=class extends Cn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tn=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=iu,this.minFilter=iu,this.wrapR=vl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},En=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=iu,this.minFilter=iu,this.wrapR=vl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},er=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),i=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rr,e,ir)}lookAt(e,t,n){let r=this.elements;return sr.subVectors(e,t),sr.lengthSq()===0&&(sr.z=1),sr.normalize(),ar.crossVectors(n,sr),ar.lengthSq()===0&&(Math.abs(n.z)===1?sr.x+=1e-4:sr.z+=1e-4,sr.normalize(),ar.crossVectors(n,sr)),ar.normalize(),or.crossVectors(sr,ar),r[0]=ar.x,r[4]=or.x,r[8]=sr.x,r[1]=ar.y,r[5]=or.y,r[9]=sr.y,r[2]=ar.z,r[6]=or.z,r[10]=sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(r[0],r[1],r[2]).length(),o=tr.set(r[4],r[5],r[6]).length(),s=tr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nr.copy(this);let c=1/a,l=1/o,u=1/s;return nr.elements[0]*=c,nr.elements[1]*=c,nr.elements[2]*=c,nr.elements[4]*=l,nr.elements[5]*=l,nr.elements[6]*=l,nr.elements[8]*=u,nr.elements[9]*=u,nr.elements[10]*=u,t.setFromRotationMatrix(nr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ft,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ft,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new J,nr=new er,rr=new J(0,0,0),ir=new J(1,1,1),ar=new J,or=new J,sr=new J,cr=new er,lr=new an,ur=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ct(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lr.setFromEuler(this),this.setFromQuaternion(lr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ur.DEFAULT_ORDER=`XYZ`;var dr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fr=0,pr=new J,mr=new an,hr=new er,gr=new J,_r=new J,vr=new J,yr=new an,br=new J(1,0,0),xr=new J(0,1,0),Sr=new J(0,0,1),Cr={type:`added`},wr={type:`removed`},Tr={type:`childadded`,child:null},Er={type:`childremoved`,child:null},ei=class e extends _t{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=St(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new ur,r=new an,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new er},normalMatrix:{value:new cn}}),this.matrix=new er,this.matrixWorld=new er,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(br,e)}rotateY(e){return this.rotateOnAxis(xr,e)}rotateZ(e){return this.rotateOnAxis(Sr,e)}translateOnAxis(e,t){return pr.copy(e).applyQuaternion(this.quaternion),this.position.add(pr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(br,e)}translateY(e){return this.translateOnAxis(xr,e)}translateZ(e){return this.translateOnAxis(Sr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(_r,gr,this.up):hr.lookAt(gr,_r,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(hr),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?G(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,vr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,yr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ei.DEFAULT_UP=new J(0,1,0),ei.DEFAULT_MATRIX_AUTO_UPDATE=!0,ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=class extends ei{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ni={type:`move`},ri=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ni)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ii={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ai={h:0,s:0,l:0},oi={h:0,s:0,l:0};function si(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=st){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Y.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Y.workingColorSpace){return this.r=e,this.g=t,this.b=n,Y.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Y.workingColorSpace){if(e=wt(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=si(i,r,e+1/3),this.g=si(i,r,e),this.b=si(i,r,e-1/3)}return Y.colorSpaceToWorking(this,r),this}setStyle(e,t=st){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=st){let n=ii[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}copyLinearToSRGB(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=st){return Y.workingToColorSpace(ci.copy(this),e),Math.round(Ct(ci.r*255,0,255))*65536+Math.round(Ct(ci.g*255,0,255))*256+Math.round(Ct(ci.b*255,0,255))}getHexString(e=st){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Y.workingColorSpace){Y.workingToColorSpace(ci.copy(this),t);let n=ci.r,r=ci.g,i=ci.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Y.workingColorSpace){return Y.workingToColorSpace(ci.copy(this),t),e.r=ci.r,e.g=ci.g,e.b=ci.b,e}getStyle(e=st){Y.workingToColorSpace(ci.copy(this),e);let t=ci.r,n=ci.g,r=ci.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(oi);let n=Tt(ai.h,oi.h,t),r=Tt(ai.s,oi.s,t),i=Tt(ai.l,oi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new X;X.NAMES=ii;var li=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new X(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ui=class extends ei{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ur,this.environmentIntensity=1,this.environmentRotation=new ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new J,fi=new J,pi=new J,mi=new J,hi=new J,gi=new J,_i=new J,vi=new J,yi=new J,bi=new J,xi=new Sn,Si=new Sn,Ci=new Sn,wi=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),di.subVectors(e,t),r.cross(di);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){di.subVectors(r,t),fi.subVectors(n,t),pi.subVectors(e,t);let a=di.dot(di),o=di.dot(fi),s=di.dot(pi),c=fi.dot(fi),l=fi.dot(pi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mi)!==null&&mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,mi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,mi.x),s.addScaledVector(a,mi.y),s.addScaledVector(o,mi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xi.setScalar(0),Si.setScalar(0),Ci.setScalar(0),xi.fromBufferAttribute(e,t),Si.fromBufferAttribute(e,n),Ci.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xi,i.x),a.addScaledVector(Si,i.y),a.addScaledVector(Ci,i.z),a}static isFrontFacing(e,t,n,r){return di.subVectors(n,t),fi.subVectors(e,t),di.cross(fi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),di.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;hi.subVectors(r,n),gi.subVectors(i,n),vi.subVectors(e,n);let s=hi.dot(vi),c=gi.dot(vi);if(s<=0&&c<=0)return t.copy(n);yi.subVectors(e,r);let l=hi.dot(yi),u=gi.dot(yi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(hi,a);bi.subVectors(e,i);let f=hi.dot(bi),p=gi.dot(bi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _i.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_i,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(hi,a).addScaledVector(gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ea.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ea.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ea.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ea):ea.fromBufferAttribute(r,t),ea.applyMatrix4(e.matrixWorld),this.expandByPoint(ea);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ea),ea.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),la.subVectors(this.max,ca),na.subVectors(e.a,ca),ra.subVectors(e.b,ca),ia.subVectors(e.c,ca),aa.subVectors(ra,na),oa.subVectors(ia,ra),sa.subVectors(na,ia);let t=[0,-aa.z,aa.y,0,-oa.z,oa.y,0,-sa.z,sa.y,aa.z,0,-aa.x,oa.z,0,-oa.x,sa.z,0,-sa.x,-aa.y,aa.x,0,-oa.y,oa.x,0,-sa.y,sa.x,0];return!fa(t,na,ra,ia,la)||(t=[1,0,0,0,1,0,0,0,1],!fa(t,na,ra,ia,la))?!1:(ua.crossVectors(aa,oa),t=[ua.x,ua.y,ua.z],fa(t,na,ra,ia,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ea).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ea).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new J,new J,new J,new J,new J,new J,new J,new J],ea=new J,ta=new Ti,na=new J,ra=new J,ia=new J,aa=new J,oa=new J,sa=new J,ca=new J,la=new J,ua=new J,da=new J;function fa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){da.fromArray(e,a);let o=i.x*Math.abs(da.x)+i.y*Math.abs(da.y)+i.z*Math.abs(da.z),s=t.dot(da),c=n.dot(da),l=r.dot(da);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pa=new J,ma=new q,ha=0,ga=class extends _t{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ha++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=dt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:en(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix4(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyNormalMatrix(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.transformDirection(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?tn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?nn(e,this.array):Math.round(e*t)}},_a=class extends ga{constructor(e,t,n){super(new Uint16Array(e),t,n)}},va=class extends ga{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Z=class extends ga{constructor(e,t,n){super(new Float32Array(e),t,n)}},ya=new Ti,ba=new J,xa=new J,Sa=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ya.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);let t=ba.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ba,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(xa)),this.expandByPoint(ba.copy(e.center).sub(xa)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ca=0,wa=new er,Ta=new ei,Ea=new J,eo=new Ti,to=new Ti,no=new J,ro=class e extends _t{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ca++}),this.uuid=St(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?va:_a)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new cn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wa.makeRotationFromQuaternion(e),this.applyMatrix4(wa),this}rotateX(e){return wa.makeRotationX(e),this.applyMatrix4(wa),this}rotateY(e){return wa.makeRotationY(e),this.applyMatrix4(wa),this}rotateZ(e){return wa.makeRotationZ(e),this.applyMatrix4(wa),this}translate(e,t,n){return wa.makeTranslation(e,t,n),this.applyMatrix4(wa),this}scale(e,t,n){return wa.makeScale(e,t,n),this.applyMatrix4(wa),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Z(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];eo.setFromBufferAttribute(n),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,eo.min),this.boundingBox.expandByPoint(no),no.addVectors(this.boundingBox.max,eo.max),this.boundingBox.expandByPoint(no)):(this.boundingBox.expandByPoint(eo.min),this.boundingBox.expandByPoint(eo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(eo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];to.setFromBufferAttribute(n),this.morphTargetsRelative?(no.addVectors(eo.min,to.min),eo.expandByPoint(no),no.addVectors(eo.max,to.max),eo.expandByPoint(no)):(eo.expandByPoint(to.min),eo.expandByPoint(to.max))}eo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)no.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(no));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)no.fromBufferAttribute(a,t),o&&(Ea.fromBufferAttribute(e,t),no.add(Ea)),r=Math.max(r,n.distanceToSquared(no))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ga(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ga(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)no.fromBufferAttribute(e,t),no.normalize(),e.setXYZ(t,no.x,no.y,no.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ga(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},io=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=dt,this.updateRanges=[],this.version=0,this.uuid=St()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ao(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ao(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ao(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=St()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var oo=new J,so=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:en(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix4(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyNormalMatrix(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.transformDirection(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ht(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ga(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ht(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?tn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?nn(e,this.data.array):Math.round(e*t)}},co=new J,lo=new J,uo=new cn,fo=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=co.subVectors(n,t).cross(lo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(co),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uo.getNormalMatrix(e),r=this.coplanarPoint(co).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},po=0,mo=class extends _t{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=St(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ut,this.stencilZFail=ut,this.stencilZPass=ut,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new fo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ho=class extends mo{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new X(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},go,_o=new J,vo=new J,yo=new J,bo=new q,xo=new q,So=new er,Co=new J,wo=new J,To=new J,Eo=new q,es=new q,ts=new q,ns=class extends ei{constructor(e=new ho){if(super(),this.isSprite=!0,this.type=`Sprite`,go===void 0){go=new ro;let e=new io(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);go.setIndex([0,1,2,0,2,3]),go.setAttribute(`position`,new so(e,3,0,!1)),go.setAttribute(`uv`,new so(e,2,3,!1))}this.geometry=go,this.material=e,this.center=new q(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&G(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),vo.setFromMatrixScale(this.matrixWorld),So.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vo.multiplyScalar(-yo.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;rs(Co.set(-.5,-.5,0),yo,a,vo,r,i),rs(wo.set(.5,-.5,0),yo,a,vo,r,i),rs(To.set(.5,.5,0),yo,a,vo,r,i),Eo.set(0,0),es.set(1,0),ts.set(1,1);let o=e.ray.intersectTriangle(Co,wo,To,!1,_o);if(o===null&&(rs(wo.set(-.5,.5,0),yo,a,vo,r,i),es.set(0,1),(o=e.ray.intersectTriangle(Co,To,wo,!1,_o))===null))return;let s=e.ray.origin.distanceTo(_o);s<e.near||s>e.far||t.push({distance:s,point:_o.clone(),uv:wi.getInterpolation(_o,Co,wo,To,Eo,es,ts,new q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function rs(e,t,n,r,i,a){bo.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?xo.copy(bo):(xo.x=a*bo.x-i*bo.y,xo.y=i*bo.x+a*bo.y),e.copy(t),e.x+=xo.x,e.y+=xo.y,e.applyMatrix4(So)}var is=new J,as=new J,os=new J,ss=new J,cs=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){as.copy(e).add(t).multiplyScalar(.5),os.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(as);let i=e.distanceTo(t)*.5,a=-this.direction.dot(os),o=ss.dot(this.direction),s=-ss.dot(os),c=ss.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(as).addScaledVector(os,d),f}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let n=is.dot(this.direction),r=is.dot(is)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,z=k-F*A,te=j-P*N,ne=M-F*N,re=te*z-ne*ee,ie=L*ne-R*te,ae=ee*R-z*L;if(r){if(re<0||ie<0||ae<0)return null}else if((re<0||ie<0||ae<0)&&(re>0||ie>0||ae>0))return null;let B=re+ie+ae;if(B===0)return null;let oe=I*(re*D+ie*A+ae*N);return(B>0?oe<0:oe>0)?null:this.at(oe/B,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends mo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},us=new er,ds=new cs,fs=new Sa,ps=new J,ms=new J,hs=new J,gs=new J,_s=new J,vs=new J,ys=new J,bs=new J,Q=class extends ei{constructor(e=new ro,t=new ls){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){vs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(_s.fromBufferAttribute(s,e),a?vs.addScaledVector(_s,r):vs.addScaledVector(_s.sub(t),r))}t.add(vs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(i),ds.copy(e.ray).recast(e.near),fs.containsPoint(ds.origin)===!1&&(ds.intersectSphere(fs,ps)===null||ds.origin.distanceToSquared(ps)>(e.far-e.near)**2)||(us.copy(i).invert(),ds.copy(e.ray).applyMatrix4(us),(n.boundingBox===null||ds.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ms),e.getVertexPosition(c,hs),e.getVertexPosition(l,gs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bs.copy(s),bs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bs);return c<n.near||c>n.far?null:{distance:c,point:bs.clone(),object:e}}(e,t,n,r,ms,hs,gs,ys);if(u){let e=new J;wi.getBarycoord(ys,ms,hs,gs,e),i&&(u.uv=wi.getInterpolatedAttribute(i,s,c,l,e,new q)),a&&(u.uv1=wi.getInterpolatedAttribute(a,s,c,l,e,new q)),o&&(u.normal=wi.getInterpolatedAttribute(o,s,c,l,e,new J),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new J,materialIndex:0};wi.getNormal(ms,hs,gs,t.normal),u.face=t,u.barycoord=e}return u}var Ss=class extends xn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=iu,l=iu,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cs=class extends ga{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new er,Ts=new er,Es=[],ec=new Ti,tc=new er,nc=new Q,rc=new Sa,ic=class extends Q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ec.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(ec)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),rc.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(rc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nc.geometry=this.geometry,nc.material=this.material,nc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(n),e.ray.intersectsSphere(rc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ws),Ts.multiplyMatrices(n,ws),nc.matrixWorld=Ts,nc.raycast(e,Es);for(let e=0,n=Es.length;e<n;e++){let n=Es[e];n.instanceId=i,n.object=this,t.push(n)}Es.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ac=new Sa,oc=new q(.5,.5),sc=new J,cc=class{constructor(e=new fo,t=new fo,n=new fo,r=new fo,i=new fo,a=new fo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ft,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ac.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ac.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ac)}intersectsSprite(e){return ac.center.set(0,0,0),ac.radius=.7071067811865476+oc.distanceTo(e.center),ac.applyMatrix4(e.matrixWorld),this.intersectsSphere(ac)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sc.x=r.normal.x>0?e.max.x:e.min.x,sc.y=r.normal.y>0?e.max.y:e.min.y,sc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lc=new er,uc=class e{constructor(){this.coordinateSystem=ft,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];lc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cc),n[e].setFromProjectionMatrix(lc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},dc=class extends mo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new J,pc=new J,mc=new er,hc=new cs,gc=new Sa,_c=new J,vc=new J,yc=class extends ei{constructor(e=new ro,t=new dc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)fc.fromBufferAttribute(t,e-1),pc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=fc.distanceTo(pc);e.setAttribute(`lineDistance`,new Z(n,1))}else W(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),gc.radius+=i,e.ray.intersectsSphere(gc)===!1)return;mc.copy(r).invert(),hc.copy(e.ray).applyMatrix4(mc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=bc(this,e,hc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=bc(this,e,hc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=bc(this,e,hc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=bc(this,e,hc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(fc.fromBufferAttribute(s,i),pc.fromBufferAttribute(s,a),n.distanceSqToSegment(fc,pc,_c,vc)>r)return;_c.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(_c);if(!(c<t.near||c>t.far))return{distance:c,point:vc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var xc=new J,Sc=new J,Cc=class extends yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)xc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+xc.distanceTo(Sc);e.setAttribute(`lineDistance`,new Z(n,1))}else W(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},wc=class extends mo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tc=new er,Ec=new cs,el=new Sa,tl=new J,nl=class extends ei{constructor(e=new ro,t=new wc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),el.radius+=i,e.ray.intersectsSphere(el)===!1)return;Tc.copy(r).invert(),Ec.copy(e.ray).applyMatrix4(Tc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);tl.fromBufferAttribute(l,n),rl(tl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)tl.fromBufferAttribute(l,a),rl(tl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function rl(e,t,n,r,i,a,o){let s=Ec.distanceSqToPoint(e);if(s<n){let n=new J;Ec.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var il=class extends xn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},al=class extends xn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ol=class extends xn{constructor(e,t,n=m,r,i,a,o=iu,s=iu,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _n(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sl=class extends ol{constructor(e,t=m,n=301,r,i,a=iu,o=iu,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cl=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ll=class e extends ro{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ul=class e extends ro{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new J,l=new q;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Z(a,3)),this.setAttribute(`normal`,new Z(o,3)),this.setAttribute(`uv`,new Z(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},dl=class e extends ro{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function _(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fl=class e extends dl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pl=class e extends ro{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new J,r=new J,i=new J;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new J;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new J;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new J,t=new J,n=new J,r=new J,o=new q,s=new q,c=new q;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Z(i,3)),this.setAttribute(`normal`,new Z(i.slice(),3)),this.setAttribute(`uv`,new Z(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ml=class e extends pl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new q:new J);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],i=[],a=[],o=new J,s=new er;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new J)}i[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Ct(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Ct(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gl=class extends hl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new q){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},e=class extends gl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function t(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var yl=new J,bl=new J,xl=new t,Sl=new t,Cl=new t,wl=class extends hl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(bl.subVectors(n[0],n[1]).add(n[0]),s=bl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(yl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=yl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),xl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Sl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),Cl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(xl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Sl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),Cl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(xl.calc(o),Sl.calc(o),Cl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function El(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function eu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var tu=class extends hl{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(eu(e,n.x,r.x,i.x,a.x),eu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},n=class extends hl{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(eu(e,n.x,r.x,i.x,a.x),eu(e,n.y,r.y,i.y,a.y),eu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ru=class extends hl{constructor(e=new q,t=new q){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},r=class extends hl{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new J){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends hl{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2;return t.set(El(e,n.x,r.x,i.x),El(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ou=class extends hl{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2;return t.set(El(e,n.x,r.x,i.x),El(e,n.y,r.y,i.y),El(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},su=class extends hl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new q){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Tl(a,o.x,s.x,c.x,l.x),Tl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this}},cu=Object.freeze({__proto__:null,ArcCurve:e,CatmullRomCurve3:wl,CubicBezierCurve:tu,CubicBezierCurve3:n,EllipseCurve:gl,LineCurve:ru,LineCurve3:r,QuadraticBezierCurve:au,QuadraticBezierCurve3:ou,SplineCurve:su}),lu=class extends hl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new cu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new cu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},uu=class extends lu{constructor(e){super(),this.type=`Path`,this.currentPoint=new q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ru(this.currentPoint.clone(),new q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new au(this.currentPoint.clone(),new q(e,t),new q(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new tu(this.currentPoint.clone(),new q(e,t),new q(n,r),new q(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new su([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new gl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},du=class extends uu{constructor(e){super(e),this.uuid=St(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new uu().fromJSON(n))}return this}};function fu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=pu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=pu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(wu(o))}i.sort(bu);for(let e=0;e<i.length;e++)n=xu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return hu(a,o,n,s,c,l,0),o}function pu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=cd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=cd(i/r|0,e[i],e[i+1],a);return a&&nd(a,a.next)&&(ld(a),a=a.next),a}function mu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(nd(n,n.next)||td(n.prev,n,n.next)===0)){if(ld(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function hu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=Cu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?_u(e,r,i,a):gu(e))t.push(c.i,e.i,l.i),ld(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=vu(mu(e),t),hu(e,t,n,r,i,a,2)):o===2&&yu(e,t,n,r,i,a):hu(mu(e),t,n,r,i,a,1);break}}}function gu(e){let t=e.prev,n=e.next;if(td(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Eu(r,o,i,s,a,c,p.x,p.y)&&td(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _u(e,t,n,r){let i=e.prev,a=e.next;if(td(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=Cu(f,p,t,n,r),_=Cu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Eu(o,l,s,u,c,d,v.x,v.y)&&td(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Eu(o,l,s,u,c,d,y.x,y.y)&&td(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Eu(o,l,s,u,c,d,v.x,v.y)&&td(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Eu(o,l,s,u,c,d,y.x,y.y)&&td(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!nd(r,i)&&rd(r,n,n.next,i)&&od(r,i)&&od(i,r)&&(t.push(r.i,n.i,i.i),ld(n),ld(n.next),n=e=i),n=n.next}while(n!==e);return mu(n)}function yu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ed(o,e)){let s=sd(o,e);o=mu(o,o.next),s=mu(s,s.next),hu(o,t,n,r,i,a,0),hu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function bu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function xu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(nd(e,n))return n;do{if(nd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Tu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);od(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Su(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=sd(n,e);return mu(r,r.next),mu(n,n.next)}function Su(e,t){return td(e.prev,e,t.prev)<0&&td(t.next,e,e.next)<0}function Cu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function wu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Tu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Eu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Tu(e,t,n,r,i,a,o,s)}function ed(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&rd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(od(e,t)&&od(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(td(e.prev,e,t.prev)||td(e,t.prev,t))||nd(e,t)&&td(e.prev,e,e.next)>0&&td(t.prev,t,t.next)>0)}function td(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function nd(e,t){return e.x===t.x&&e.y===t.y}function rd(e,t,n,r){let i=ad(td(e,t,n)),a=ad(td(e,t,r)),o=ad(td(n,r,e)),s=ad(td(n,r,t));return!!(i!==a&&o!==s||i===0&&id(e,n,t)||a===0&&id(e,r,t)||o===0&&id(n,e,r)||s===0&&id(n,t,r))}function id(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ad(e){return e>0?1:e<0?-1:0}function od(e,t){return td(e.prev,e,e.next)<0?td(e,t,e.next)>=0&&td(e,e.prev,t)>=0:td(e,t,e.prev)<0||td(e,e.next,t)<0}function sd(e,t){let n=ud(e.i,e.x,e.y),r=ud(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function cd(e,t,n,r){let i=ud(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ld(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ud(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var dd=class{static triangulate(e,t,n=2){return fu(e,t,n)}},fd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];pd(e),md(n,e);let a=e.length;t.forEach(pd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,md(n,t[e]);let o=dd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function pd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function md(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var hd=class e extends ro{constructor(e=new du([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Z(r,3)),this.setAttribute(`uv`,new Z(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?gd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new J,b=new J,x=new J}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!fd.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];fd.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||G(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new q(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new q(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=fd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ee(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ee(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=fd.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ee(x.x,x.y,x.z)):ee(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ee(x.x,x.y,x.z)):ee(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ee(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ee(i.x,i.y+g[s-1].y,g[s-1].x+n):ee(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];z(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];z(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];z(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];z(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;R(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];R(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function R(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);te(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ee(e,t,n){a.push(e),a.push(t),a.push(n)}function z(e,t,i){ne(e),ne(t),ne(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);re(o[0]),re(o[1]),re(o[2])}function te(e,t,i,a){ne(e),ne(t),ne(a),ne(t),ne(i),ne(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);re(s[0]),re(s[1]),re(s[3]),re(s[1]),re(s[2]),re(s[3])}function ne(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function re(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new cu[i.type]().fromJSON(i)),new e(r,t.options)}},gd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new q(a,o),new q(s,c),new q(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new q(o,1-c),new q(l,1-d),new q(f,1-m),new q(h,1-_)]:[new q(s,1-c),new q(u,1-d),new q(p,1-m),new q(g,1-_)]}},_d=class e extends ro{constructor(e=[new q(0,-.5),new q(.5,0),new q(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ct(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new J,d=new q,f=new J,p=new J,m=new J,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Z(a,3)),this.setAttribute(`uv`,new Z(o,2)),this.setAttribute(`normal`,new Z(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},vd=class e extends pl{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},yd=class e extends ro{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},bd=class e extends ro{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new J,p=new q;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new Z(s,3)),this.setAttribute(`normal`,new Z(c,3)),this.setAttribute(`uv`,new Z(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xd=class e extends ro{constructor(e=new du([new q(0,.5),new q(-.5,-.5),new q(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Z(r,3)),this.setAttribute(`normal`,new Z(i,3)),this.setAttribute(`uv`,new Z(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;fd.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];fd.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=fd.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},Sd=class e extends ro{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cd=class e extends ro{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new J,f=new J,p=new J;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},wd=class e extends ro{constructor(e=new ou(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,s=new J,c=new q,l=new J,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new cu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Td(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ef(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ef(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ed(e){let t={};for(let n=0;n<e.length;n++){let r=Td(e[n]);for(let e in r)t[e]=r[e]}return t}function ef(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function tf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Y.workingColorSpace}var nf={clone:Td,merge:Ed},rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,of=class extends mo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Td(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Sn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new cn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new er().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sf=class extends of{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},cf=class extends mo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lf=class extends mo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uf=class extends mo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ot,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},df=class extends mo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ff(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function pf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var mf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},hf=class extends mf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:V,endingEnd:V}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case it:i=e,o=2*t-n;break;case at:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case it:a=e,s=2*n-t;break;case at:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},gf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},_f=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vf=class extends mf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=xf(n,t,g,y,r);i[p]=yf(x,o,_,b,m)}return i}};function yf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function bf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function xf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=yf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=bf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Sf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ff(t,this.TimeBufferType),this.values=ff(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ff(e.times,Array),values:ff(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),pf(e.settings)&&(n.settings={inTangents:ff(e.settings.inTangents,Array),outTangents:ff(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case et:t=this.InterpolantFactoryMethodDiscrete;break;case tt:t=this.InterpolantFactoryMethodLinear;break;case nt:t=this.InterpolantFactoryMethodSmooth;break;case rt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return et;case this.InterpolantFactoryMethodLinear:return tt;case this.InterpolantFactoryMethodSmooth:return nt;case this.InterpolantFactoryMethodBezier:return rt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;pf(this.settings)&&(Cf(this.settings.inTangents,e),Cf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;pf(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===nt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,pf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Cf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function wf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Sf.prototype.ValueTypeName=``,Sf.prototype.TimeBufferType=Float32Array,Sf.prototype.ValueBufferType=Float32Array,Sf.prototype.DefaultInterpolation=tt;var Tf=class extends Sf{constructor(e,t,n){super(e,t,n)}};Tf.prototype.ValueTypeName=`bool`,Tf.prototype.ValueBufferType=Array,Tf.prototype.DefaultInterpolation=et,Tf.prototype.InterpolantFactoryMethodLinear=void 0,Tf.prototype.InterpolantFactoryMethodSmooth=void 0;var Ef=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}};Ef.prototype.ValueTypeName=`color`;var ep=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}};ep.prototype.ValueTypeName=`number`;var tp=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)an.slerpFlat(i,0,a,c-o,a,c,s);return i}},np=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new tp(this.times,this.values,this.getValueSize(),e)}};np.prototype.ValueTypeName=`quaternion`,np.prototype.InterpolantFactoryMethodSmooth=void 0;var rp=class extends Sf{constructor(e,t,n){super(e,t,n)}};rp.prototype.ValueTypeName=`string`,rp.prototype.ValueBufferType=Array,rp.prototype.DefaultInterpolation=et,rp.prototype.InterpolantFactoryMethodLinear=void 0,rp.prototype.InterpolantFactoryMethodSmooth=void 0;var ip=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}};ip.prototype.ValueTypeName=`vector`;var ap={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(op(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!op(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function op(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var sp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},cp=class{constructor(e){this.manager=e===void 0?sp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var lp={},up=class extends Error{constructor(e,t){super(e),this.response=t}},dp=class extends cp{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=ap.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(lp[e]!==void 0){lp[e].push({onLoad:t,onProgress:n,onError:r});return}lp[e]=[],lp[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&W(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=lp[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new up(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{ap.add(`file:${e}`,t);let n=lp[e];delete lp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=lp[e];if(n===void 0)throw this.manager.itemError(e),t;delete lp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},fp=new WeakMap,pp=class extends cp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ap.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=fp.get(a);e===void 0&&(e=[],fp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=pt(`img`);function s(){l(),t&&t(this);let n=fp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}fp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ap.remove(`image:${e}`);let n=fp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}fp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ap.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},mp=class extends cp{constructor(e){super(e)}load(e,t,n,r){let i=new xn,a=new pp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},hp=class extends ei{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},gp=class extends hp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_p=new er,vp=new J,yp=new J,bp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new er,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(vp),yp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){_p.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_p,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_p)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xp=new J,Sp=new an,Cp=new J,wp=class extends ei{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new er,this.projectionMatrix=new er,this.projectionMatrixInverse=new er,this.coordinateSystem=ft,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xp,Sp,Cp),Cp.x===1&&Cp.y===1&&Cp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xp,Sp,Cp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xp,Sp,Cp),Cp.x===1&&Cp.y===1&&Cp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xp,Sp,Cp.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tp=new J,Ep=new q,em=new q,tm=class extends wp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xt*2*Math.atan(Math.tan(bt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tp.x,Tp.y).multiplyScalar(-e/Tp.z),Tp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tp.x,Tp.y).multiplyScalar(-e/Tp.z)}getViewSize(e,t){return this.getViewBounds(e,Ep,em),t.subVectors(em,Ep)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nm=class extends bp{constructor(){super(new tm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},rm=class extends hp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new nm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},im=class extends bp{constructor(){super(new tm(90,1,.5,500)),this.isPointLightShadow=!0}},am=class extends hp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new im}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},om=class extends wp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sm=class extends bp{constructor(){super(new om(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cm=class extends hp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new sm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},lm=class extends hp{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},um=class extends ro{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},dm=-90,fm=1,pm=class extends ei{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new tm(dm,fm,e,t);r.layers=this.layers,this.add(r);let i=new tm(dm,fm,e,t);i.layers=this.layers,this.add(i);let a=new tm(dm,fm,e,t);a.layers=this.layers,this.add(a);let o=new tm(dm,fm,e,t);o.layers=this.layers,this.add(o);let s=new tm(dm,fm,e,t);s.layers=this.layers,this.add(s);let c=new tm(dm,fm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mm=class extends tm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hm=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=gm.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function gm(){this._document.hidden===!1&&this.reset()}var _m=RegExp(`[\\[\\]\\.:\\/]`,`g`),vm=`[^\\[\\]\\.:\\/]`,ym=`((?:WC+[\\/:])*)`.replace(`WC`,vm),bm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vm),xm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vm),Sm=RegExp(`^`+ym+`([^\\[\\]:\\/]+)?`+bm+xm+`$`),Cm=[`material`,`materials`,`bones`,`map`],wm=class{constructor(e,t,n){let r=n||Tm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_m,``)}static parseTrackName(e){let t=Sm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Cm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tm.Composite=wm,Tm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tm.prototype.GetterByBindingType=[Tm.prototype._getValue_direct,Tm.prototype._getValue_array,Tm.prototype._getValue_arrayElement,Tm.prototype._getValue_toArray],Tm.prototype.SetterByBindingTypeAndVersioning=[[Tm.prototype._setValue_direct,Tm.prototype._setValue_direct_setNeedsUpdate,Tm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tm.prototype._setValue_array,Tm.prototype._setValue_array_setNeedsUpdate,Tm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tm.prototype._setValue_arrayElement,Tm.prototype._setValue_arrayElement_setNeedsUpdate,Tm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tm.prototype._setValue_fromArray,Tm.prototype._setValue_fromArray_setNeedsUpdate,Tm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Em=new er,eh=class{constructor(e,t,n=0,r=1/0){this.ray=new cs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):G(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Em.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Em),this}intersectObject(e,t=!0,n=[]){return nh(e,this,n,t),n.sort(th),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)nh(e[r],this,n,t);return n.sort(th),n}};function th(e,t){return e.distance-t.distance}function nh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)nh(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var rh=new q,ih=class{constructor(e=new q(1/0,1/0),t=new q(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ah=class{constructor(){this.type=`ShapePath`,this.color=new X,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new uu,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,i,a){return this.currentPath.bezierCurveTo(e,t,n,r,i,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(e,t){let n=!1,r=t.length;for(let i=0,a=r-1;i<r;a=i++){let r=t[i],o=t[a];r.y>e.y!=o.y>e.y&&e.x<(o.x-r.x)*(e.y-r.y)/(o.y-r.y)+r.x&&(n=!n)}return n}function t(t,n){let r=n.getCenter(new q);if(e(r,t))return r;let i=r.y,a=[],o=t.length;for(let e=0;e<o;e++){let n=t[e],r=t[(e+1)%o];if(n.y>i!=r.y>i){let e=n.x+(i-n.y)*(r.x-n.x)/(r.y-n.y);a.push(e)}}return a.length>1&&(a.sort((e,t)=>e-t),r.x=(a[0]+a[1])/2),r}let n=this.userData.style&&this.userData.style.fillRule||`nonzero`;n!==`nonzero`&&n!==`evenodd`&&(W(`Fill-rule "`+n+`" is not supported, falling back to "nonzero".`),n=`nonzero`);let r=n===`nonzero`?(e=>e!==0):(e=>!!(e&1)),i=[];for(let e of this.subPaths){let n=e.getPoints();if(n.length<3)continue;let r=fd.area(n);if(r===0)continue;let a=new ih;for(let e=0;e<n.length;e++)a.expandByPoint(n[e]);i.push({subPath:e,points:n,boundingBox:a,interiorPoint:t(n,a),absArea:Math.abs(r),winding:r<0?-1:1,container:null,exclude:!1,role:null})}i.sort((e,t)=>t.absArea-e.absArea);for(let t=0;t<i.length;t++){let n=i[t],a=0;for(let r=t-1;r>=0;r--){let t=i[r];if(t.boundingBox.containsBox(n.boundingBox)&&e(n.interiorPoint,t.points)){n.container=t.exclude?t.container:t,a=t.winding,n.winding+=a;break}}r(n.winding)===r(a)&&(n.exclude=!0)}for(let e of i)e.exclude||(e.role=e.container===null||e.container.role===`hole`?`outer`:`hole`);let a=[],o=new Map;for(let e of i){if(e.exclude||e.role!==`outer`)continue;let t=new du;t.curves=e.subPath.curves,a.push(t),o.set(e,t)}for(let e of i){if(e.exclude||e.role!==`hole`)continue;let t=o.get(e.container);if(!t)continue;let n=new uu;n.curves=e.subPath.curves,t.holes.push(n)}return a}};function oh(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:case ee:return Math.max(e,16)*Math.max(t,8)/4;case I:case R:return Math.max(e,8)*Math.max(t,8)/2;case z:case te:case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case ae:case B:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case le:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case de:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case me:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ve:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ye:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case be:case xe:case Se:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function sh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ch(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var lh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},$={common:{diffuse:{value:new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new cn}},envmap:{envMap:{value:null},envMapRotation:{value:new cn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new cn},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0},uvTransform:{value:new cn}},sprite:{diffuse:{value:new X(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}}},uh={basic:{uniforms:Ed([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:lh.meshbasic_vert,fragmentShader:lh.meshbasic_frag},lambert:{uniforms:Ed([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:lh.meshlambert_vert,fragmentShader:lh.meshlambert_frag},phong:{uniforms:Ed([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lh.meshphong_vert,fragmentShader:lh.meshphong_frag},standard:{uniforms:Ed([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lh.meshphysical_vert,fragmentShader:lh.meshphysical_frag},toon:{uniforms:Ed([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new X(0)}}]),vertexShader:lh.meshtoon_vert,fragmentShader:lh.meshtoon_frag},matcap:{uniforms:Ed([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:lh.meshmatcap_vert,fragmentShader:lh.meshmatcap_frag},points:{uniforms:Ed([$.points,$.fog]),vertexShader:lh.points_vert,fragmentShader:lh.points_frag},dashed:{uniforms:Ed([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lh.linedashed_vert,fragmentShader:lh.linedashed_frag},depth:{uniforms:Ed([$.common,$.displacementmap]),vertexShader:lh.depth_vert,fragmentShader:lh.depth_frag},normal:{uniforms:Ed([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:lh.meshnormal_vert,fragmentShader:lh.meshnormal_frag},sprite:{uniforms:Ed([$.sprite,$.fog]),vertexShader:lh.sprite_vert,fragmentShader:lh.sprite_frag},background:{uniforms:{uvTransform:{value:new cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lh.background_vert,fragmentShader:lh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new cn}},vertexShader:lh.backgroundCube_vert,fragmentShader:lh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lh.cube_vert,fragmentShader:lh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lh.equirect_vert,fragmentShader:lh.equirect_frag},distance:{uniforms:Ed([$.common,$.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lh.distance_vert,fragmentShader:lh.distance_frag},shadow:{uniforms:Ed([$.lights,$.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:lh.shadow_vert,fragmentShader:lh.shadow_frag}};uh.physical={uniforms:Ed([uh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new cn},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new cn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new cn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new cn},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new cn},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new cn},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new cn},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new cn}}]),vertexShader:lh.meshphysical_vert,fragmentShader:lh.meshphysical_frag};var dh={r:0,b:0,g:0},fh=new er,ph=new cn;ph.set(-1,0,0,0,1,0,0,0,1);function mh(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(dh,tf(e)),n.buffers.color.setClear(dh.r,dh.g,dh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Q(new ll(1,1,1),new of({name:`BackgroundCubeMaterial`,uniforms:Td(uh.backgroundCube.uniforms),vertexShader:uh.backgroundCube.vertexShader,fragmentShader:uh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ph),l.material.toneMapped=Y.getTransfer(i.colorSpace)!==lt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Q(new yd(2,2),new of({name:`BackgroundMaterial`,uniforms:Td(uh.background.uniforms),vertexShader:uh.background.vertexShader,fragmentShader:uh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Y.getTransfer(i.colorSpace)!==lt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function hh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function gh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _h(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function vh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fo,s=new cn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var yh=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new il(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ll(5,5,5),i=new of({name:`CubemapFromEquirect`,uniforms:Td(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Q(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new pm(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bh=256,xh=3,Sh=20,Ch=256,wh=16,Th=3,Eh=new J,eg=new X,tg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pm(1,10,null),this._boxMesh=new Q(new ll(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Eh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(eg));let h=new pm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ag(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ig(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bh,Et(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ng(e,!1,!1),n=Math.log2(e)-xh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ng(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ag()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ig()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ch}u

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
	`),this._integrationMaterial=rg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wh}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Th)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ch*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sh}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ng(e,t,n){return new yh(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:H,depthBuffer:n})}function rg(e,t,n){return new of({name:e,uniforms:t,vertexShader:lh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ig(){return rg(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ag(){return rg(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function og(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new tg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new tg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new yh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function sg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&gt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?va:_a)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function lg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ug(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function dg(e,t,n){let r=new WeakMap,i=new Sn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Tn(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new q(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function fg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var pg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mg(e,t,n,r,i,a){let o=new wn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ro;u.setAttribute(`position`,new Z([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Z([0,2,0,0,2,0],2));let d=new sf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Q(u,d),p=new om(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new wn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new wn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ol(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Y.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var hg=new xn,gg=new ol(1,1),_g=new sl(1),vg=new Tn,yg=new En,bg=new il,xg=[],Sg=[],Cg=new Float32Array(16),wg=new Float32Array(9),Tg=new Float32Array(4);function Eg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xg[i];if(a===void 0&&(a=new Float32Array(i),xg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function e_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function t_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function n_(e,t){let n=Sg[t];n===void 0&&(n=new Int32Array(t),Sg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function r_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function i_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e_(n,t))return;e.uniform2fv(this.addr,t),t_(n,t)}}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(e_(n,t))return;e.uniform3fv(this.addr,t),t_(n,t)}}function o_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e_(n,t))return;e.uniform4fv(this.addr,t),t_(n,t)}}function s_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),t_(n,t)}else{if(e_(n,r))return;Tg.set(r),e.uniformMatrix2fv(this.addr,!1,Tg),t_(n,r)}}function c_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),t_(n,t)}else{if(e_(n,r))return;wg.set(r),e.uniformMatrix3fv(this.addr,!1,wg),t_(n,r)}}function l_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),t_(n,t)}else{if(e_(n,r))return;Cg.set(r),e.uniformMatrix4fv(this.addr,!1,Cg),t_(n,r)}}function u_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e_(n,t))return;e.uniform2iv(this.addr,t),t_(n,t)}}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e_(n,t))return;e.uniform3iv(this.addr,t),t_(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e_(n,t))return;e.uniform4iv(this.addr,t),t_(n,t)}}function m_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function h_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e_(n,t))return;e.uniform2uiv(this.addr,t),t_(n,t)}}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e_(n,t))return;e.uniform3uiv(this.addr,t),t_(n,t)}}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e_(n,t))return;e.uniform4uiv(this.addr,t),t_(n,t)}}function v_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function y_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?v_(gg):hg,n.setTexture2D(t||a,i)}function b_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yg,i)}function x_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?v_(_g):bg,n.setTextureCube(t||a,i)}function S_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vg,i)}function C_(e,t){e.uniform1fv(this.addr,t)}function w_(e,t){let n=Eg(t,this.size,2);e.uniform2fv(this.addr,n)}function T_(e,t){let n=Eg(t,this.size,3);e.uniform3fv(this.addr,n)}function E_(e,t){let n=Eg(t,this.size,4);e.uniform4fv(this.addr,n)}function e1(e,t){let n=Eg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function t1(e,t){let n=Eg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function n1(e,t){let n=Eg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function r1(e,t){e.uniform1iv(this.addr,t)}function i1(e,t){e.uniform2iv(this.addr,t)}function a1(e,t){e.uniform3iv(this.addr,t)}function o1(e,t){e.uniform4iv(this.addr,t)}function s1(e,t){e.uniform1uiv(this.addr,t)}function c1(e,t){e.uniform2uiv(this.addr,t)}function l1(e,t){e.uniform3uiv(this.addr,t)}function u1(e,t){e.uniform4uiv(this.addr,t)}function d1(e,t,n){let r=this.cache,i=t.length,a=n_(n,i),o;e_(r,a)||(e.uniform1iv(this.addr,a),t_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?v_(gg):hg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function f1(e,t,n){let r=this.cache,i=t.length,a=n_(n,i);e_(r,a)||(e.uniform1iv(this.addr,a),t_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yg,a[e])}function p1(e,t,n){let r=this.cache,i=t.length,a=n_(n,i),o;e_(r,a)||(e.uniform1iv(this.addr,a),t_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?v_(_g):bg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function m1(e,t,n){let r=this.cache,i=t.length,a=n_(n,i);e_(r,a)||(e.uniform1iv(this.addr,a),t_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vg,a[e])}var h1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return r_;case 35664:return i_;case 35665:return a_;case 35666:return o_;case 35674:return s_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return u_;case 35667:case 35671:return d_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return h_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return S_}}(t.type)}},g1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return C_;case 35664:return w_;case 35665:return T_;case 35666:return E_;case 35674:return e1;case 35675:return t1;case 35676:return n1;case 5124:case 35670:return r1;case 35667:case 35671:return i1;case 35668:case 35672:return a1;case 35669:case 35673:return o1;case 5125:return s1;case 36294:return c1;case 36295:return l1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}(t.type)}},_1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},v1=/(\w+)(\])?(\[|\.)?/g;function y1(e,t){e.seq.push(t),e.map[t.id]=t}function b1(e,t,n){let r=e.name,i=r.length;for(v1.lastIndex=0;;){let a=v1.exec(r),o=v1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){y1(n,l===void 0?new h1(s,e,t):new g1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _1(s),y1(n,e)),n=e}}}var x1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);b1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function S1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var C1=37297,w1=0,T1=new cn;function E1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var e0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t0=new J;function n0(e){return e!==``}function r0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a0=/^[ \t]*#include +<([\w\d./]+)>/gm;function o0(e){return e.replace(a0,s0)}function s0(e,t){let n=lh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return o0(n)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(e){return e.replace(c0,u0)}function u0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function d0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var f0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},p0={302:`ENVMAP_MODE_REFRACTION`},m0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function h0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return f0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:p0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:m0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(n0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n0).join(`
`)).length>0&&(g+=`
`)):(h=[d0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(n0).join(`
`),g=[d0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:lh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e0[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,lh.colorspace_pars_fragment,function(e,t){let n=function(e){Y._getMatrix(T1,Y.workingColorSpace,e);let t=`mat3( ${T1.elements.map(e=>e.toFixed(4))} )`;switch(Y.getTransfer(e)){case ct:return[t,`LinearTransferOETF`];case lt:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Y.getLuminanceCoefficients(t0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t0.x.toFixed(4)}, ${t0.y.toFixed(4)}, ${t0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(n0).join(`
`)),o=o0(o),o=r0(o,n),o=i0(o,n),s=o0(s),s=r0(s,n),s=i0(s,n),o=l0(o),s=l0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=S1(i,i.VERTEX_SHADER,v),x=S1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=E1(i,b,`vertex`),n=E1(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new x1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,C1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=w1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var g0=0,_0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new v0(e),t.set(e,n)),n}},v0=class{constructor(e){this.id=g0++,this.code=e,this.usedTimes=0}};function y0(e,t,n,r,i,a){let o=new dr,s=new _0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=uh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,ee=!!i.aoMap,z=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,ae=!!i.metalnessMap,B=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,Se=fe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=pe&&!!i.transmissionMap,et=pe&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,V=!!i.alphaHash,it=!!i.extensions,at=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(at=e.toneMapping);let ot=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,st={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Y.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?ot.length-1:null,envMapSize:R?ot[0].width:null,aoMap:ee,lightMap:z,bumpMap:te,normalMap:ne,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ae,roughnessMap:B,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:pe,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:V,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:z&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:B&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ne||oe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&Y.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&Y.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:it&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(it&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=uh[t];n=nf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new h0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function b0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function x0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||x0),r.length>1&&r.sort(t||S0),i.length>1&&i.sort(t||S0)}}}function w0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new C0,e.set(t,[i])):n>=r.length?(i=new C0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function T0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new X};break;case`SpotLight`:n={position:new J,direction:new J,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}var E0=0;function ev(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function tv(e){let t=new T0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new er,o=new er;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ev);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=E0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function nv(e){let t=new tv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function rv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new nv(e),t.set(n,[a])):r>=i.length?(a=new nv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
}`,ov=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],sv=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],cv=new er,lv=new J,uv=new J;function dv(e,t,n){let r=new cc,i=new q,a=new q,s=new Sn,c=new uf,l=new df,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new of({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:iv,fragmentShader:av}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new ro;v.setAttribute(`position`,new ga(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Q(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){W(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new wn(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new ol(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=iu,f.map.depthTexture.magFilter=iu}else u.isPointLight?(f.map=new yh(i.x),f.map.depthTexture=new sl(i.x,m)):(f.map=new wn(i.x,i.y),f.map.depthTexture=new ol(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=iu,f.map.depthTexture.magFilter=iu);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),lv.setFromMatrixPosition(u.matrixWorld),e.position.copy(lv),uv.copy(e.position),uv.add(ov[t]),e.up.copy(sv[t]),e.lookAt(uv),e.updateMatrixWorld(),n.makeTranslation(-lv.x,-lv.y,-lv.z),cv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(cv,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new wn(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function fv(e,t){let n=new function(){let t=!1,n=new Sn,r=null,i=new Sn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?te(e.DEPTH_TEST):ne(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=K[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?te(e.STENCIL_TEST):ne(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new Sn().fromArray(F),R=new Sn().fromArray(I);function ee(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let z={};z[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),te(e.DEPTH_TEST),r.setFunc(3),B(!1),oe(1),te(e.CULL_FACE),ae(0);function te(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ne(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let re={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};re[103]=e.MIN,re[104]=e.MAX;let ie={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ae(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ne(e.BLEND),p=!1);else if(p===!1&&(te(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(re[n],re[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ie[r],ie[i],ie[o],ie[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function B(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function oe(t){t===0?ne(e.CULL_FACE):(te(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function se(t,n,i){t?(te(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ne(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:te,disable:ne,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ae,setMaterial:function(t,a){t.side===2?ne(e.CULL_FACE):te(e.CULL_FACE);let o=t.side===1;a&&(o=!o),B(o),t.blending===1&&t.transparent===!1?ae(0):ae(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?te(e.SAMPLE_ALPHA_TO_COVERAGE):ne(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:B,setCullFace:oe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:se,setScissorTest:function(t){t?te(e.SCISSOR_TEST):ne(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||z[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function pv(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new q,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):pt(`canvas`)}function C(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ct:Y.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function N(e){F(e.target)}function P(e){I(e.target)}function F(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&L(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function I(t){t.removeEventListener(`dispose`,P),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&F(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function L(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let R=0;function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function z(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ae(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Y.getPrimaries(Y.workingColorSpace),r=i.colorSpace===``?null:Y.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=me(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(ie(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=he(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[_l]:e.REPEAT,[vl]:e.CLAMP_TO_EDGE,[nu]:e.MIRRORED_REPEAT},ne={[iu]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,l.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&L(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function B(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ae(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Y.getPrimaries(Y.workingColorSpace),r=i.colorSpace===``?null:Y.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=C(i.image,!1,l.maxTextureSize);t=me(i,t);let r=u.convert(i.format,i.colorSpace),f=u.convert(i.type),p=O(i.internalFormat,r,f,i.normalized,i.colorSpace,i.isVideoTexture);ie(o,i);let m,h=i.mipmaps,_=i.isVideoTexture!==!0,v=d.__version===void 0||s===!0,y=c.dataReady,b=A(i,t);if(i.isDepthTexture)p=k(i.format===E,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(i.isDataTexture){if(h.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=B(n.start,r.width,4),c=B(t.start,r.width,4);n.start<=i+1&&a===c&&B(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(_){if(y){if(i.layerUpdates.size>0){let t=oh(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,f,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=oh(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),g.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(_&&v){let t=he(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);i.generateMipmaps=!1}else if(_){if(v){let r=he(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function se(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,fe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);pe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?z(i.depthTexture,0):ee(i.depthTexture,0);let l=s.__webglTexture,u=fe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)pe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)pe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function fe(e){return Math.min(l.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Y.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=R;return e>=l.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),R+=1,e},this.resetTextureUnits=function(){R=0},this.getTextureUnits=function(){return R},this.setTextureUnits=function(e){R=e},this.setTexture2D=ee,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=z,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,P),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&pe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ie(l,o),se(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pe,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?I(t):F(t))}y.clear(),g.clear()}}function mv(e,t){return{convert:function(n,r=``){let i,a=Y.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,_v=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new of({vertexShader:hv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Q(new yd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vv=class extends _t{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new _v,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new q,k=null,A=null,j=new tm;j.viewport=new Sn;let M=new tm;M.viewport=new Sn;let N=[j,M],P=new mm,F=null,I=null;function L(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function z(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,ee),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new wn(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new ol(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wn(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;z(P,i);for(let e=0;e<a.length;e++)z(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let te=null,ne=new sh;ne.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new tm,o.layers.enable(n),o.viewport=new Sn,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new cl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},yv=new er,bv=new cn;bv.set(-1,0,0,0,1,0,0,0,1);function xv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(bv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,tf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Sv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wv=null,Tv=class{constructor(e={}){let{canvas:t=function(){let e=pt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},N=null,P=null,F=[],I=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,ee=!1,z=null,te=null,ne=null,re=null;this._outputColorSpace=st;let ie=0,ae=0,B=null,oe=-1,se=null,ce=new Sn,le=new Sn,ue=null,de=new X(0),fe=0,pe=t.width,me=t.height,he=1,ge=null,_e=null,ve=new Sn(0,0,pe,me),ye=new Sn(0,0,pe,me),be=!1,xe=new cc,Se=new uc,Ce=!1,we=!1,Te=new er,Ee=new J,et=new Sn,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function rt(){return B===null?he:1}let V=n;function it(e,n){return t.getContext(e,n)}let at,ot,H,ct,lt,ut,dt,mt,U,gt,K,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,q,!1),t.addEventListener(`webglcontextrestored`,an,!1),t.addEventListener(`webglcontextcreationerror`,on,!1),V===null){let t=`webgl2`;if((V=it(t,e))===null)throw it(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nn()}catch(e){throw t.removeEventListener(`webglcontextlost`,q,!1),t.removeEventListener(`webglcontextrestored`,an,!1),t.removeEventListener(`webglcontextcreationerror`,on,!1),G(`WebGLRenderer: `+e.message),e}function nn(){at=new sg(V),at.init(),Et=new mv(V,at),ot=new _h(V,at,e,Et),H=new fv(V,at),ot.reversedDepthBuffer&&b&&H.buffers.depth.setReversed(!0),te=V.createFramebuffer(),ne=V.createFramebuffer(),re=V.createFramebuffer(),ct=new ug(V),lt=new b0,ut=new pv(V,at,H,lt,ot,Et,ct),dt=new og(R),mt=new ch(V),en=new hh(V,mt),U=new cg(V,mt,ct,en),gt=new fg(V,U,mt,en,ct),Ct=new dg(V,ot,ut),bt=new vh(lt),K=new y0(R,dt,at,ot,en,bt),_t=new xv(R,lt),vt=new w0,yt=new rv(at),St=new mh(R,dt,H,gt,S,u),xt=new dv(R,gt,ot),tn=new Sv(V,ct,ot,H),wt=new gh(V,at,ct),Tt=new lg(V,at,ct),ct.programs=K.programs,R.capabilities=ot,R.extensions=at,R.properties=lt,R.renderLists=vt,R.shadowMap=xt,R.state=H,R.info=ct}C!==1009&&(L=new mg(C,t.width,t.height,s,r,i));let rn=new vv(R,V);function q(e){e.preventDefault(),ht(`WebGLRenderer: Context Lost.`),ee=!0}function an(){ht(`WebGLRenderer: Context Restored.`),ee=!1;let e=ct.autoReset,t=xt.enabled,n=xt.autoUpdate,r=xt.needsUpdate,i=xt.type;nn(),ct.autoReset=e,xt.enabled=t,xt.autoUpdate=n,xt.needsUpdate=r,xt.type=i}function on(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function sn(e){let t=e.target;t.removeEventListener(`dispose`,sn),function(e){(function(e){let t=lt.get(e).programs;t!==void 0&&(t.forEach(function(e){K.releaseProgram(e)}),e.isShaderMaterial&&K.releaseShaderCache(e))})(e),lt.remove(e)}(t)}function cn(e,t,n,r){z!==null&&e.isNodeMaterial&&z.setObject(r,e),Ce===!0&&bt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.xr=rn,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=at.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=at.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&(he=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){rn.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}L.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),H.viewport(ce.copy(ve).multiplyScalar(rt()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),H.scissor(le.copy(ye).multiplyScalar(rt()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){H.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(B!==null){let t=B.texture.format;e=w.has(t)}if(e){let e=B.texture.type,t=T.has(e),n=St.getClearColor(),r=St.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,V.clearBufferuiv(V.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,V.clearBufferiv(V.COLOR,0,D))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),z=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,q,!1),t.removeEventListener(`webglcontextrestored`,an,!1),t.removeEventListener(`webglcontextcreationerror`,on,!1),St.dispose(),vt.dispose(),yt.dispose(),ut.dispose(),lt.dispose(),dt.dispose(),gt.dispose(),U.dispose(),en.dispose(),tn.dispose(),K.dispose(),rn.dispose(),rn.removeEventListener(`sessionstart`,un),rn.removeEventListener(`sessionend`,dn),fn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=tt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=tt),ut.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Y.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=dt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(_=R.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=lt.get(r),x=P.state.lights;if(Ce===!0&&(we===!0||e!==se)){let t=e===se&&r.id===oe;bt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==bt.numPlanes||b.numIntersection!==bt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===vn(P.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=lt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):yn(r,t,i),z&&r.isNodeMaterial&&z.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(H.useProgram(w.program)&&(D=E=T=!0),r.id!==oe&&(oe=r.id,E=!0),T||se!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(V,`projectionMatrix`,e.projectionMatrix),O.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(V,Ee.setFromMatrixPosition(e.matrixWorld)),ot.logarithmicDepthBuffer&&O.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(V,`sunShadowMap`,x.state.sunShadowMap,ut),x.state.directionalShadowMap.length>0&&O.setValue(V,`directionalShadowMap`,x.state.directionalShadowMap,ut),x.state.spotShadowMap.length>0&&O.setValue(V,`spotShadowMap`,x.state.spotShadowMap,ut),x.state.pointShadowMap.length>0&&O.setValue(V,`pointShadowMap`,x.state.pointShadowMap,ut)),i.isSkinnedMesh){O.setOptional(V,i,`bindMatrix`),O.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(V,`boneTexture`,e.boneTexture,ut))}i.isBatchedMesh&&(O.setOptional(V,i,`batchingTexture`),O.setValue(V,`batchingTexture`,i._matricesTexture,ut),O.setOptional(V,i,`batchingIdTexture`),O.setValue(V,`batchingIdTexture`,i._indirectTexture,ut),O.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(V,`batchingColorTexture`,i._colorsTexture,ut));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Ct.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(wv===null&&(wv=new Ss(Cv,16,16,k,g),wv.name=`DFG_LUT`,wv.minFilter=o,wv.magFilter=o,wv.wrapS=vl,wv.wrapT=vl,wv.generateMipmaps=!1,wv.needsUpdate=!0),wv)),E){if(O.setValue(V,`toneMappingExposure`,R.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&_t.refreshFogUniforms(A,a),_t.refreshMaterialUniforms(A,r,he,me,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=M,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}x1.upload(V,bn(b),A,ut)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(x1.upload(V,bn(b),A,ut),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(V,`center`,i.center),O.setValue(V,`modelViewMatrix`,i.modelViewMatrix),O.setValue(V,`normalMatrix`,i.normalMatrix),O.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tn.update(n,w),tn.bind(n,w)}}return w}(e,t,n,r,i);H.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=U.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;en.setup(i,r,c,n,l);let _,v=wt;if(l!==null&&(_=mt.get(l),(v=Tt).setIndex(_)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*rt()),v.setMode(V.LINES)):v.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*rt()),i.isLineSegments?v.setMode(V.LINES):i.isLineLoop?v.setMode(V.LINE_LOOP):v.setMode(V.LINE_STRIP)}else i.isPoints?v.setMode(V.POINTS):i.isSprite&&v.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(at.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?mt.get(l).bytesPerElement:1,o=lt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),z!==null&&z.renderStart(e,t,n),P=yt.get(n),P.init(t),I.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),z!==null&&z.updateLights(P.state.lightsArray),we=this.localClippingEnabled,(Ce=bt.init(this.clippingPlanes,we))===!0&&bt.setGlobalState(this.clippingPlanes,t),z!==null&&xt.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];cn(o,n,t,e),r.add(o)}else cn(i,n,t,e),r.add(i)}}),P=I.pop(),z!==null&&z.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=lt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}at.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ln=null;function un(){fn.stop()}function dn(){fn.start()}let fn=new sh;function pn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&et.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=gt.update(e),a=e.material;a.visible&&N.push(e,i,a,n,et.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),et.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),et.copy(e.boundingSphere.center)),et.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&N.push(e,i,c,n,et.z,s,t)}}else a.visible&&N.push(e,i,a,n,et.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pn(i[e],t,n,r)}function mn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),Ce===!0&&bt.setGlobalState(R.clippingPlanes,n),r&&H.viewport(ce.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function hn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=at.has(`EXT_color_buffer_half_float`)||at.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new wn(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ot.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Y.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*R.transmissionResolutionScale,o.w*R.transmissionResolutionScale);let s=R.getRenderTarget(),u=R.getActiveCubeFace(),d=R.getActiveMipmapLevel();R.setRenderTarget(a),R.getClearColor(de),(fe=R.getClearAlpha())<1&&R.setClearColor(0xffffff,.5),R.clear(),nt&&St.render(n);let f=R.toneMapping;R.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),Ce===!0&&bt.setGlobalState(R.clippingPlanes,r),gn(e,n,r),ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a),at.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a))}R.setRenderTarget(s,u,d),R.setClearColor(de,fe),p!==void 0&&(r.viewport=p),R.toneMapping=f}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){z!==null&&i.isNodeMaterial&&z.setObject(e,i),e.onBeforeRender(R,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(R,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=2):R.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(R,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=tt);let r=lt.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=K.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=K.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,sn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=K.getUniforms(e),z!==null&&e.isNodeMaterial&&z.build(e,n,s),e.onBeforeCompile(s,R),d=K.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=bt.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=x1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=lt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Cn(e){let t=lt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ot.textureFormatReadable(e.format),t.__typeReadable=ot.textureTypeReadable(e.type)),t}fn.setAnimationLoop(function(e){ln&&ln(e)}),typeof self<`u`&&fn.setContext(self),this.setAnimationLoop=function(e){ln=e,rn.setAnimationLoop(e),e===null?fn.stop():fn.start()},rn.addEventListener(`sessionstart`,un),rn.addEventListener(`sessionend`,dn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;z!==null&&z.renderStart(e,t);let n=rn.enabled===!0&&rn.isPresenting===!0,r=L!==null&&(B===null||n)&&L.begin(R,B);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rn.enabled===!0&&rn.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(rn.cameraAutoUpdate===!0&&rn.updateCamera(t),t=rn.getCamera()),e.isScene===!0&&e.onBeforeRender(R,e,t,B),P=yt.get(e,I.length),P.init(t),P.state.textureUnits=ut.getTextureUnits(),I.push(P),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,ft,t.reversedDepth),we=this.localClippingEnabled,Ce=bt.init(this.clippingPlanes,we),N=vt.get(e,F.length),N.init(),F.push(N),this.info.render.frame++,rn.enabled===!0&&rn.isPresenting===!0){let e=R.xr.getDepthSensingMesh();e!==null&&pn(e,t,-1/0,R.sortObjects)}pn(e,t,0,R.sortObjects),N.finish(),z!==null&&z.updateLights(P.state.lightsArray),R.sortObjects===!0&&N.sort(ge,_e),(nt=rn.enabled===!1||rn.isPresenting===!1||rn.hasDepthSensing()===!1)&&St.addToRenderList(N,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&bt.beginShadows();let i=P.state.shadowsArray;if(xt.render(i,e,t),Ce===!0&&bt.endShadows(),(r&&L.hasRenderPass())===!1){let n=N.opaque,r=N.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)hn(n,r,e,i[t]);nt&&St.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mn(N,e,n,n.viewport)}}else r.length>0&&hn(n,r,e,t),nt&&St.render(e),mn(N,e,t)}B!==null&&ae===0&&(ut.updateMultisampleRenderTarget(B),ut.updateRenderTargetMipmap(B)),r&&L.end(R),e.isScene===!0&&e.onAfterRender(R,e,t),en.resetDefaultState(),oe=-1,se=null,I.pop(),I.length>0?(P=I[I.length-1],ut.setTextureUnits(P.state.textureUnits),Ce===!0&&bt.setGlobalState(R.clippingPlanes,P.state.camera)):P=null,F.pop(),N=F.length>0?F[F.length-1]:null,z!==null&&z.renderEnd()},this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(e,t,n){let r=lt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),lt.get(e.texture).__webglTexture=t,lt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=lt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){B=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=lt.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,H.viewport(ce),H.scissor(le),H.setScissorTest(ue),oe=-1;return}if(o.__webglFramebuffer===void 0)ut.setupRenderTarget(e);else if(o.__hasExternalTextures)ut.rebindTextures(e,lt.get(e.texture).__webglTexture,lt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&lt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ut.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=lt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ut.useMultisampledRTT(e)===!1?lt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(ve).multiplyScalar(he).floor(),le.copy(ye).multiplyScalar(he).floor(),ue=be;if(n!==0&&(r=te),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(ce),H.scissor(le),H.setScissorTest(ue),i){let r=lt.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=lt.get(e.textures[r]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=lt.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}oe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=lt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){H.bindFramebuffer(V.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=Cn(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,Et.convert(c),Et.convert(l),a)}finally{let e=B===null?null:lt.get(B).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=lt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(V.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let d=Cn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,Et.convert(l),Et.convert(u),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let p=B===null?null:lt.get(B).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,p);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(f),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ut.setTexture2D(e,0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Et.convert(t.format),_=Et.convert(t.type),v;t.isData3DTexture?(ut.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ut.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(ut.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=lt.get(e),r=lt.get(t),h=lt.get(n.__renderTarget),g=lt.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,lt.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,lt.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||lt.has(e)){let n=lt.get(e),r=lt.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,ne),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){lt.get(e).__webglFramebuffer===void 0&&ut.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ut.setTextureCube(e,0):e.isData3DTexture?ut.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ut.setTexture2DArray(e,0):ut.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){ie=0,ae=0,B=null,H.reset(),en.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ft}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Y._getDrawingBufferColorSpace(e),t.unpackColorSpace=Y._getUnpackColorSpace()}},Ev=class extends cp{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new dp(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(e){let n=i.parse(JSON.parse(e));t&&t(n)},n,r)}parse(e){return new ey(e)}},ey=class{constructor(e){this.isFont=!0,this.type=`Font`,this.data=e}generateShapes(e,t=100,n=`ltr`){let r=[],i=function(e,t,n,r){let i=Array.from(e),a=t/n.resolution,o=(n.boundingBox.yMax-n.boundingBox.yMin+n.underlineThickness)*a,s=[],c=0,l=0;(r==`rtl`||r==`tb`)&&i.reverse();for(let e=0;e<i.length;e++){let t=i[e];if(t===`
`)c=0,l-=o;else{let e=ty(t,a,c,l,n);r==`tb`?(c=0,l+=n.ascender*a):c+=e.offsetX,s.push(e.path)}}return s}(e,t,this.data,n);for(let e=0,t=i.length;e<t;e++)r.push(...i[e].toShapes());return r}};function ty(e,t,n,r,i){let a=i.glyphs[e]||i.glyphs[`?`];if(!a){console.error(`THREE.Font: character "`+e+`" does not exists in font family `+i.familyName+`.`);return}let o=new ah,s,c,l,u,d,f,p,m;if(a.o){let e=a._cachedOutline||=a.o.split(` `);for(let i=0,a=e.length;i<a;)switch(e[i++]){case`m`:s=e[i++]*t+n,c=e[i++]*t+r,o.moveTo(s,c);break;case`l`:s=e[i++]*t+n,c=e[i++]*t+r,o.lineTo(s,c);break;case`q`:l=e[i++]*t+n,u=e[i++]*t+r,d=e[i++]*t+n,f=e[i++]*t+r,o.quadraticCurveTo(d,f,l,u);break;case`b`:l=e[i++]*t+n,u=e[i++]*t+r,d=e[i++]*t+n,f=e[i++]*t+r,p=e[i++]*t+n,m=e[i++]*t+r,o.bezierCurveTo(d,f,p,m,l,u)}}return{offsetX:a.ha*t,path:o}}var ny={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},ry=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},iy=new om(-1,1,1,-1,0,1),ay=new class extends ro{constructor(){super(),this.setAttribute(`position`,new Z([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Z([0,2,0,0,2,0],2))}},oy=class{constructor(e){this._mesh=new Q(ay,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},sy=class extends ry{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof of?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nf.clone(e.uniforms),this.material=new of({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new oy(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},cy=class extends ry{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},ly=class extends ry{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},uy=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new q);this._width=n.width,this._height=n.height,t=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sy(ny),this.copyPass.material.blending=0,this.timer=new hm}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}cy!==void 0&&(r instanceof cy?n=!0:r instanceof ly&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},dy=class extends ry{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new X}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},fy={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new X(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},py=class e extends ry{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new q(256,256):new q(e.x,e.y),this.clearColor=new X(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new wn(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new wn(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=fy;this.highPassUniforms=nf.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new of({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nf.clone(ny.uniforms),this.blendMaterial=new of({uniforms:this.copyUniforms,vertexShader:ny.vertexShader,fragmentShader:ny.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new X,this._oldClearAlpha=1,this._basic=new ls,this._fsQuad=new oy(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new of({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new q(.5,.5)},direction:{value:new q(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new of({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};py.BlurDirectionX=new q(1,0),py.BlurDirectionY=new q(0,1);var my={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},hy=class extends ry{constructor(){super(),this.isOutputPass=!0,this.uniforms=nf.clone(my.uniforms),this.material=new sf({name:my.name,uniforms:this.uniforms,vertexShader:my.vertexShader,fragmentShader:my.fragmentShader}),this._fsQuad=new oy(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Y.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},gy={glyphs:JSON.parse(`{"A":{"ha":600,"o":"m 25 0 l 204 730 l 394 730 l 575 0 l 422 0 l 387 165 l 213 165 l 178 0 m 238 285 l 361 285 l 326 461 q 312 536 319 499 q 300 595 304 574 q 290 537 296 574 q 275 462 283 500"},"B":{"ha":600,"o":"m 66 0 l 66 730 l 301 730 q 478 680 412 730 q 544 543 544 629 q 522 459 544 495 q 462 403 499 423 q 380 383 424 383 l 380 380 q 470 362 429 381 q 535 305 510 343 q 560 211 560 267 q 530 99 560 147 q 443 26 499 52 q 310 0 387 0 m 211 121 l 304 121 q 381 147 353 121 q 409 219 409 173 q 381 292 409 265 q 304 318 353 318 l 211 318 m 211 436 l 299 436 q 368 459 343 436 q 393 523 393 483 q 368 586 393 564 q 299 609 343 609 l 211 609"},"C":{"ha":600,"o":"m 304 -10 q 176 18 231 -10 q 90 94 121 45 q 60 210 60 144 l 60 520 q 90 636 60 587 q 176 712 121 685 q 304 740 231 740 q 432 712 378 740 q 518 636 487 685 q 548 520 548 587 l 398 520 q 373 587 398 564 q 304 610 349 610 q 234 587 259 610 q 210 520 210 564 l 210 210 q 234 143 210 167 q 304 120 259 120 q 373 143 349 120 q 398 210 398 167 l 548 210 q 518 94 548 144 q 432 18 487 45 q 304 -10 378 -10"},"D":{"ha":600,"o":"m 63 0 l 63 730 l 300 730 q 432 701 376 730 q 520 620 489 672 q 552 496 552 567 l 552 235 q 520 112 552 165 q 432 30 489 59 q 300 0 376 0 m 213 140 l 300 140 q 374 166 346 140 q 402 235 402 192 l 402 496 q 374 564 402 538 q 300 590 346 590 l 213 590"},"E":{"ha":600,"o":"m 80 0 l 80 730 l 530 730 l 530 602 l 227 602 l 227 438 l 495 438 l 495 310 l 227 310 l 227 128 l 530 128 l 530 0"},"F":{"ha":600,"o":"m 70 0 l 70 730 l 540 730 l 540 590 l 218 590 l 218 428 l 514 428 l 514 288 l 220 288 l 220 0"},"G":{"ha":600,"o":"m 304 -10 q 176 18 231 -10 q 90 94 121 45 q 60 210 60 144 l 60 520 q 90 636 60 587 q 176 712 121 685 q 304 740 231 740 q 432 712 378 740 q 518 636 487 685 q 548 520 548 587 l 398 520 q 373 587 398 564 q 304 610 349 610 q 234 587 259 610 q 210 520 210 564 l 210 210 q 234 144 210 167 q 304 120 259 120 q 373 144 349 120 q 398 210 398 167 l 398 273 l 290 273 l 290 400 l 548 400 l 548 210 q 518 94 548 144 q 432 18 487 45 q 304 -10 378 -10"},"H":{"ha":600,"o":"m 66 0 l 66 730 l 216 730 l 216 450 l 384 450 l 384 730 l 534 730 l 534 0 l 384 0 l 384 310 l 216 310 l 216 0"},"I":{"ha":600,"o":"m 80 0 l 80 130 l 225 130 l 225 600 l 80 600 l 80 730 l 520 730 l 520 600 l 375 600 l 375 130 l 520 130 l 520 0"},"J":{"ha":600,"o":"m 270 -11 q 88 52 155 -11 q 20 220 20 114 l 170 220 q 197 146 170 174 q 270 119 224 119 q 343 146 316 119 q 370 218 370 172 l 370 590 l 205 590 l 205 730 l 520 730 l 520 218 q 453 50 520 112 q 270 -11 386 -11"},"K":{"ha":600,"o":"m 65 0 l 65 730 l 215 730 l 215 447 l 286 447 l 406 730 l 569 730 l 419 381 l 575 0 l 410 0 l 286 309 l 215 309 l 215 0"},"L":{"ha":600,"o":"m 95 0 l 95 730 l 245 730 l 245 140 l 540 140 l 540 0"},"M":{"ha":600,"o":"m 42 0 l 42 730 l 211 730 l 278 500 q 294 437 289 464 q 301 399 300 410 q 308 437 302 410 q 323 500 313 464 l 389 730 l 558 730 l 558 0 l 421 0 l 421 200 q 424 316 421 255 q 430 436 426 376 q 439 548 434 496 q 448 640 444 601 l 364 310 l 237 310 l 149 640 q 159 552 154 603 q 168 440 164 500 q 176 319 173 381 q 179 200 179 257 l 179 0"},"N":{"ha":600,"o":"m 60 0 l 60 730 l 235 730 l 424 165 q 417 250 421 202 q 410 348 413 299 q 408 430 408 396 l 408 730 l 540 730 l 540 0 l 365 0 l 178 565 q 184 489 181 533 q 190 400 187 445 q 192 320 192 355 l 192 0"},"O":{"ha":600,"o":"m 300 -10 q 173 18 227 -10 q 90 94 119 45 q 60 210 60 144 l 60 520 q 90 636 60 586 q 173 712 119 685 q 300 740 227 740 q 428 712 374 740 q 510 636 481 685 q 540 520 540 586 l 540 210 q 510 94 540 144 q 428 18 481 45 q 300 -10 374 -10 m 300 120 q 368 144 345 120 q 390 210 390 167 l 390 520 q 368 587 390 564 q 300 610 346 610 q 232 587 254 610 q 210 520 210 564 l 210 210 q 232 144 210 167 q 300 120 255 120"},"P":{"ha":600,"o":"m 66 0 l 66 730 l 315 730 q 449 701 392 730 q 538 620 507 672 q 570 498 570 568 q 538 376 570 429 q 449 295 506 324 q 315 266 392 266 l 216 266 l 216 0 m 216 401 l 315 401 q 391 427 363 401 q 420 498 420 454 q 391 568 420 542 q 315 595 363 595 l 216 595"},"Q":{"ha":600,"o":"m 400 -180 l 288 4 l 319 -9 q 310 -10 315 -9 q 300 -10 305 -10 q 174 18 228 -10 q 90 95 120 45 q 60 210 60 145 l 60 520 q 90 636 60 587 q 174 712 120 685 q 300 740 228 740 q 426 712 372 740 q 510 636 480 685 q 540 520 540 586 l 540 210 q 512 96 540 145 q 433 20 485 46 l 556 -180 m 300 121 q 368 144 347 121 q 390 210 390 167 l 390 520 q 367 587 390 564 q 300 610 344 610 q 234 587 257 610 q 210 520 210 564 l 210 210 q 232 144 210 167 q 300 121 254 121"},"R":{"ha":600,"o":"m 65 0 l 65 730 l 300 730 q 435 703 378 730 q 524 626 492 676 q 555 508 555 576 q 520 381 555 437 q 427 300 486 325 l 565 0 l 402 0 l 284 276 l 214 276 l 214 0 m 214 406 l 300 406 q 378 431 350 406 q 405 501 405 456 q 378 574 405 548 q 300 600 350 600 l 214 600"},"S":{"ha":600,"o":"m 300 -10 q 166 16 223 -10 q 78 89 109 42 q 47 200 47 136 l 197 200 q 226 142 197 163 q 303 120 254 120 q 376 141 350 120 q 403 199 403 162 q 383 254 403 231 q 327 285 363 277 l 253 302 q 108 384 160 324 q 57 529 57 443 q 86 640 57 593 q 170 714 116 688 q 298 740 224 740 q 476 684 410 740 q 541 535 541 629 l 391 535 q 366 590 391 570 q 296 610 342 610 q 230 590 253 610 q 207 535 207 571 q 226 480 207 503 q 278 450 244 458 l 356 432 q 503 352 453 410 q 553 206 553 295 q 522 93 553 142 q 434 17 490 44 q 300 -10 377 -10"},"T":{"ha":600,"o":"m 225 0 l 225 590 l 40 590 l 40 730 l 560 730 l 560 590 l 375 590 l 375 0"},"U":{"ha":600,"o":"m 300 -10 q 124 50 189 -10 q 60 214 60 110 l 60 730 l 210 730 l 210 215 q 234 144 210 169 q 300 120 257 120 q 366 144 342 120 q 390 215 390 169 l 390 730 l 540 730 l 540 214 q 476 50 540 111 q 300 -10 411 -10"},"V":{"ha":600,"o":"m 206 0 l 25 730 l 180 730 l 281 269 q 294 208 286 245 q 305 145 301 171 q 315 208 309 171 q 326 270 321 245 l 424 730 l 575 730 l 396 0"},"W":{"ha":600,"o":"m 78 0 l 10 730 l 133 730 l 170 242 q 172 202 171 228 q 174 150 173 177 q 176 100 176 122 q 180 150 178 122 q 186 202 183 177 q 190 242 189 228 l 244 730 l 358 730 l 410 242 q 414 202 412 228 q 420 150 417 177 q 426 100 424 122 q 428 150 427 122 q 430 202 429 177 q 432 242 431 228 l 466 730 l 590 730 l 517 0 l 361 0 l 312 485 q 308 530 310 502 q 304 587 306 557 q 300 640 302 617 q 297 587 299 617 q 293 530 295 557 q 289 485 291 502 l 235 0"},"X":{"ha":600,"o":"m 20 0 l 216 377 l 33 730 l 198 730 l 274 570 q 292 530 285 548 q 302 504 300 512 q 311 530 304 512 q 328 570 318 548 l 406 730 l 567 730 l 384 377 l 580 0 l 415 0 l 327 180 q 309 221 317 202 q 297 250 301 240 q 287 221 294 240 q 269 180 280 202 l 181 0"},"Y":{"ha":600,"o":"m 225 0 l 225 260 l 15 730 l 172 730 l 264 510 q 288 440 278 477 q 303 380 299 403 q 318 440 308 403 q 340 510 327 477 l 429 730 l 585 730 l 375 260 l 375 0"},"Z":{"ha":600,"o":"m 75 0 l 75 140 l 343 590 l 83 590 l 83 730 l 514 730 l 514 590 l 245 140 l 525 140 l 525 0"},"0":{"ha":600,"o":"m 300 -10 q 173 18 227 -10 q 90 94 119 45 q 60 210 60 144 l 60 520 q 89 636 60 586 q 173 713 119 685 q 300 740 227 740 q 428 713 374 740 q 511 636 481 685 q 540 520 540 586 l 540 210 q 510 94 540 144 q 428 18 481 45 q 300 -10 374 -10 m 300 120 q 374 144 347 120 q 400 210 400 168 l 400 520 q 374 586 400 562 q 300 610 347 610 q 226 586 253 610 q 200 520 200 562 l 200 210 q 227 144 200 168 q 300 120 254 120 m 300 296 q 250 316 269 296 q 230 368 230 336 q 249 419 230 400 q 300 438 269 438 q 351 419 332 438 q 370 368 370 400 q 351 316 370 336 q 300 296 332 296"},"1":{"ha":600,"o":"m 80 0 l 80 130 l 264 130 l 264 593 l 78 455 l 78 610 l 249 730 l 414 730 l 414 130 l 560 130 l 560 0"},"2":{"ha":600,"o":"m 70 0 l 70 141 l 302 365 q 364 439 343 405 q 384 513 384 473 q 360 581 384 557 q 296 605 337 605 q 226 578 251 605 q 200 505 200 552 l 50 505 q 80 630 50 577 q 167 711 111 682 q 299 740 223 740 q 422 714 370 740 q 504 640 475 687 q 534 529 534 593 q 499 393 534 458 q 387 257 464 328 l 255 135 l 542 135 l 542 0"},"3":{"ha":600,"o":"m 296 -10 q 166 16 221 -10 q 82 88 112 41 q 52 200 52 136 l 202 200 q 226 138 202 160 q 296 115 251 115 q 366 137 342 115 q 390 200 390 159 l 390 260 q 366 324 390 301 q 296 346 341 346 l 210 346 l 210 475 l 357 605 l 87 605 l 87 730 l 510 730 l 510 601 l 296 412 l 296 473 q 474 416 409 473 q 540 261 540 359 l 540 200 q 510 88 540 136 q 426 16 481 41 q 296 -10 371 -10"},"4":{"ha":600,"o":"m 375 0 l 375 134 l 55 134 l 55 343 l 329 730 l 499 730 l 195 301 l 195 264 l 375 264 l 375 420 l 525 420 l 525 0"},"5":{"ha":600,"o":"m 299 -10 q 126 44 190 -10 q 60 190 62 98 l 210 190 q 235 138 212 157 q 299 120 258 120 q 366 142 343 120 q 390 205 390 165 l 390 276 q 367 338 390 317 q 299 360 344 360 q 252 352 272 360 q 222 330 233 345 l 77 330 l 82 730 l 513 730 l 513 595 l 223 595 l 221 405 l 252 405 l 220 380 q 256 452 220 426 q 352 479 291 479 q 490 426 441 479 q 540 276 540 372 l 540 205 q 476 48 540 105 q 299 -10 412 -10"},"6":{"ha":600,"o":"m 300 -10 q 166 22 224 -10 q 77 110 109 53 q 45 242 45 167 q 64 352 45 292 q 114 462 83 411 l 278 730 l 445 730 l 223 384 l 230 380 q 287 429 252 412 q 364 446 321 446 q 464 418 421 446 q 531 342 507 391 q 555 226 555 292 q 523 102 555 155 q 434 20 491 49 q 300 -10 377 -10 m 300 115 q 379 145 349 115 q 409 224 409 175 q 379 305 409 274 q 300 335 349 335 q 221 305 251 335 q 191 224 191 274 q 221 145 191 175 q 300 115 251 115"},"7":{"ha":600,"o":"m 134 0 l 399 590 l 195 590 l 195 485 l 45 485 l 45 730 l 550 730 l 550 590 l 294 0"},"8":{"ha":600,"o":"m 300 -10 q 168 16 224 -10 q 82 86 113 41 q 52 192 52 132 q 90 307 52 260 q 199 384 129 354 l 321 437 q 370 476 352 451 q 388 534 388 502 q 364 592 388 570 q 300 614 341 614 q 234 592 259 614 q 210 534 210 570 q 229 478 210 503 q 279 438 248 452 l 401 384 q 513 302 478 350 q 548 192 548 255 q 481 44 548 99 q 300 -10 414 -10 m 300 116 q 372 141 345 116 q 400 204 400 166 q 380 263 400 234 q 328 306 360 292 l 192 367 q 97 438 132 394 q 62 544 62 483 q 91 644 62 599 q 174 714 120 688 q 300 740 227 740 q 426 714 373 740 q 507 644 478 688 q 536 544 536 599 q 502 436 536 480 q 409 367 468 393 l 272 306 q 220 264 240 292 q 200 205 200 235 q 228 141 200 166 q 300 116 255 116"},"9":{"ha":600,"o":"m 155 0 l 377 346 l 370 350 q 313 301 348 318 q 236 284 279 284 q 136 312 179 284 q 69 388 93 339 q 45 504 45 438 q 77 628 45 575 q 166 710 109 681 q 300 740 224 740 q 434 708 377 740 q 523 621 491 677 q 555 488 555 564 q 536 379 555 439 q 486 268 518 319 l 322 0 m 300 395 q 379 425 349 395 q 409 506 409 456 q 379 585 409 555 q 300 615 349 615 q 221 585 251 615 q 191 506 191 555 q 221 425 191 456 q 300 395 251 395"},"&":{"ha":600,"o":"m 235 -10 q 86 44 139 -10 q 34 195 34 98 l 34 265 q 72 389 34 342 q 179 443 110 436 l 162 390 q 113 478 131 434 q 95 565 95 522 q 120 656 95 617 q 190 718 145 695 q 295 740 235 740 q 403 716 357 740 q 474 650 449 692 q 500 550 500 607 l 365 550 q 356 586 365 571 q 332 611 348 602 q 295 620 316 620 q 258 611 274 620 q 234 586 242 602 q 225 550 225 571 q 239 498 225 526 q 276 436 253 469 l 391 271 l 434 360 l 574 360 l 472 155 l 580 0 l 437 0 l 401 51 q 235 -10 334 -10 m 249 110 q 294 121 274 110 q 330 151 315 132 l 200 335 q 180 308 187 325 q 174 265 174 290 l 174 195 q 194 132 174 154 q 249 110 215 110"},".":{"ha":600,"o":"m 300 -10 q 226 18 254 -10 q 199 91 199 45 q 226 165 199 138 q 300 192 254 192 q 374 165 347 192 q 401 91 401 138 q 374 18 401 45 q 300 -10 347 -10"},"!":{"ha":600,"o":"m 244 245 l 221 580 l 221 730 l 379 730 l 379 580 l 356 245 m 285 -5 q 230 14 251 -5 q 210 65 210 34 q 230 116 210 97 q 285 135 251 135 l 315 135 q 370 116 349 135 q 390 65 390 97 q 370 14 390 33 q 314 -5 349 -5"},"-":{"ha":600,"o":"m 140 260 l 140 400 l 460 400 l 460 260"},"'":{"ha":600,"o":"m 240 430 l 226 570 l 226 730 l 374 730 l 374 570 l 361 430"}," ":{"ha":600,"o":""},"Ç":{"ha":600,"o":"m 200 -225 l 200 -155 l 280 -155 q 320 -143 305 -155 q 335 -119 335 -131 q 304 -82 335 -96 q 219 -69 274 -69 l 254 16 l 327 16 l 308 -39 q 372 -52 339 -41 q 427 -82 404 -62 q 450 -133 450 -102 q 412 -198 450 -170 q 310 -225 373 -225 m 304 -10 q 176 18 231 -10 q 90 94 121 45 q 60 210 60 144 l 60 520 q 90 636 60 587 q 176 712 121 685 q 304 740 231 740 q 432 712 378 740 q 518 636 487 685 q 548 520 548 587 l 398 520 q 374 587 398 564 q 304 610 349 610 q 234 587 259 610 q 210 520 210 564 l 210 210 q 234 144 210 167 q 304 120 259 120 q 374 144 349 120 q 398 210 398 167 l 548 210 q 518 94 548 144 q 432 18 487 45 q 304 -10 378 -10"},"Ö":{"ha":600,"o":"m 300 -10 q 173 18 227 -10 q 90 94 119 45 q 60 210 60 144 l 60 520 q 90 636 60 586 q 173 712 119 685 q 300 740 227 740 q 428 712 374 740 q 510 636 481 685 q 540 520 540 586 l 540 210 q 510 94 540 144 q 428 18 481 45 q 300 -10 374 -10 m 300 120 q 368 144 345 120 q 390 210 390 167 l 390 520 q 368 587 390 564 q 300 610 346 610 q 232 587 254 610 q 210 520 210 564 l 210 210 q 232 144 210 167 q 300 120 255 120 m 422 802 q 364 823 385 802 q 342 880 342 844 q 364 937 342 916 q 422 958 385 958 q 480 937 459 958 q 502 880 502 916 q 480 823 502 844 q 422 802 459 802 m 178 802 q 120 823 141 802 q 98 880 98 844 q 120 937 98 916 q 178 958 141 958 q 236 937 215 958 q 258 880 258 916 q 236 823 258 844 q 178 802 215 802"},"Ü":{"ha":600,"o":"m 300 -10 q 124 50 189 -10 q 60 214 60 110 l 60 730 l 210 730 l 210 215 q 234 144 210 169 q 300 120 257 120 q 366 144 342 120 q 390 215 390 169 l 390 730 l 540 730 l 540 214 q 476 50 540 111 q 300 -10 411 -10 m 422 802 q 364 823 385 802 q 342 880 342 844 q 364 937 342 916 q 422 958 385 958 q 480 937 459 958 q 502 880 502 916 q 480 823 502 844 q 422 802 459 802 m 178 802 q 120 823 141 802 q 98 880 98 844 q 120 937 98 916 q 178 958 141 958 q 236 937 215 958 q 258 880 258 916 q 236 823 258 844 q 178 802 215 802"},"Ä":{"ha":600,"o":"m 25 0 l 204 730 l 394 730 l 575 0 l 422 0 l 387 165 l 213 165 l 178 0 m 238 285 l 361 285 l 326 461 q 312 536 319 499 q 300 595 304 574 q 290 537 296 574 q 275 462 283 500 m 422 802 q 364 823 385 802 q 342 880 342 844 q 364 937 342 916 q 422 958 385 958 q 480 937 459 958 q 502 880 502 916 q 480 823 502 844 q 422 802 459 802 m 178 802 q 120 823 141 802 q 98 880 98 844 q 120 937 98 916 q 178 958 141 958 q 236 937 215 958 q 258 880 258 916 q 236 823 258 844 q 178 802 215 802"},"Å":{"ha":600,"o":"m 25 0 l 204 730 l 394 730 l 575 0 l 422 0 l 387 165 l 213 165 l 178 0 m 238 285 l 361 285 l 326 461 q 312 536 319 499 q 300 595 304 574 q 290 537 296 574 q 275 462 283 500 m 300 753 q 198 788 237 753 q 160 880 160 823 q 198 972 160 937 q 300 1007 237 1007 q 402 972 363 1007 q 440 880 440 937 q 402 788 440 823 q 300 753 363 753 m 300 823 q 344 839 327 823 q 360 880 360 855 q 344 922 360 906 q 300 937 327 937 q 256 921 273 937 q 240 880 240 906 q 256 839 240 855 q 300 823 273 823"},"É":{"ha":600,"o":"m 80 0 l 80 730 l 530 730 l 530 602 l 227 602 l 227 438 l 495 438 l 495 310 l 227 310 l 227 128 l 530 128 l 530 0 m 232 810 l 337 950 l 498 950 l 381 810"},"È":{"ha":600,"o":"m 80 0 l 80 730 l 530 730 l 530 602 l 227 602 l 227 438 l 495 438 l 495 310 l 227 310 l 227 128 l 530 128 l 530 0 m 257 810 l 140 950 l 305 950 l 410 810"},"Ê":{"ha":600,"o":"m 80 0 l 80 730 l 530 730 l 530 602 l 227 602 l 227 438 l 495 438 l 495 310 l 227 310 l 227 128 l 530 128 l 530 0 m 115 810 l 250 950 l 390 950 l 525 810 l 390 810 l 318 880 l 251 810"},"Á":{"ha":600,"o":"m 25 0 l 204 730 l 394 730 l 575 0 l 422 0 l 387 165 l 213 165 l 178 0 m 238 285 l 361 285 l 326 461 q 312 536 319 499 q 300 595 304 574 q 290 537 296 574 q 275 462 283 500 m 212 810 l 317 950 l 478 950 l 361 810"},"À":{"ha":600,"o":"m 25 0 l 204 730 l 394 730 l 575 0 l 422 0 l 387 165 l 213 165 l 178 0 m 238 285 l 361 285 l 326 461 q 312 536 319 499 q 300 595 304 574 q 290 537 296 574 q 275 462 283 500 m 237 810 l 120 950 l 285 950 l 390 810"},"Â":{"ha":600,"o":"m 25 0 l 204 730 l 394 730 l 575 0 l 422 0 l 387 165 l 213 165 l 178 0 m 238 285 l 361 285 l 326 461 q 312 536 319 499 q 300 595 304 574 q 290 537 296 574 q 275 462 283 500 m 95 810 l 230 950 l 370 950 l 505 810 l 370 810 l 298 880 l 231 810"},"Í":{"ha":600,"o":"m 80 0 l 80 130 l 225 130 l 225 600 l 80 600 l 80 730 l 520 730 l 520 600 l 375 600 l 375 130 l 520 130 l 520 0 m 212 810 l 317 950 l 478 950 l 361 810"},"Ó":{"ha":600,"o":"m 300 -10 q 173 18 227 -10 q 90 94 119 45 q 60 210 60 144 l 60 520 q 90 636 60 586 q 173 712 119 685 q 300 740 227 740 q 428 712 374 740 q 510 636 481 685 q 540 520 540 586 l 540 210 q 510 94 540 144 q 428 18 481 45 q 300 -10 374 -10 m 300 120 q 368 144 345 120 q 390 210 390 167 l 390 520 q 368 587 390 564 q 300 610 346 610 q 232 587 254 610 q 210 520 210 564 l 210 210 q 232 144 210 167 q 300 120 255 120 m 212 810 l 317 950 l 478 950 l 361 810"},"Ô":{"ha":600,"o":"m 300 -10 q 173 18 227 -10 q 90 94 119 45 q 60 210 60 144 l 60 520 q 90 636 60 586 q 173 712 119 685 q 300 740 227 740 q 428 712 374 740 q 510 636 481 685 q 540 520 540 586 l 540 210 q 510 94 540 144 q 428 18 481 45 q 300 -10 374 -10 m 300 120 q 368 144 345 120 q 390 210 390 167 l 390 520 q 368 587 390 564 q 300 610 346 610 q 232 587 254 610 q 210 520 210 564 l 210 210 q 232 144 210 167 q 300 120 255 120 m 95 810 l 230 950 l 370 950 l 505 810 l 370 810 l 298 880 l 231 810"},"Ú":{"ha":600,"o":"m 300 -10 q 124 50 189 -10 q 60 214 60 110 l 60 730 l 210 730 l 210 215 q 234 144 210 169 q 300 120 257 120 q 366 144 342 120 q 390 215 390 169 l 390 730 l 540 730 l 540 214 q 476 50 540 111 q 300 -10 411 -10 m 212 810 l 317 950 l 478 950 l 361 810"},"Ñ":{"ha":600,"o":"m 60 0 l 60 730 l 235 730 l 424 165 q 417 250 421 202 q 410 348 413 299 q 408 430 408 396 l 408 730 l 540 730 l 540 0 l 365 0 l 178 565 q 184 489 181 533 q 190 400 187 445 q 192 320 192 355 l 192 0 m 370 800 q 318 809 338 800 q 286 830 299 818 q 262 851 273 842 q 235 860 250 860 q 214 851 222 860 q 205 827 205 842 l 205 805 l 120 805 l 120 840 q 150 926 120 892 q 230 960 181 960 q 282 951 262 960 q 314 930 301 942 q 338 909 327 918 q 365 900 350 900 q 387 908 379 900 q 395 928 395 915 l 395 955 l 480 955 l 480 920 q 450 834 480 868 q 370 800 420 800"},"Ğ":{"ha":600,"o":"m 304 -10 q 176 18 231 -10 q 90 94 121 45 q 60 210 60 144 l 60 520 q 90 636 60 587 q 176 712 121 685 q 304 740 231 740 q 432 712 378 740 q 518 636 487 685 q 548 520 548 587 l 398 520 q 373 587 398 564 q 304 610 349 610 q 234 587 259 610 q 210 520 210 564 l 210 210 q 234 144 210 167 q 304 120 259 120 q 373 144 349 120 q 398 210 398 167 l 398 273 l 290 273 l 290 400 l 548 400 l 548 210 q 518 94 548 144 q 432 18 487 45 q 304 -10 378 -10 m 300 800 q 167 841 218 800 q 116 950 116 883 l 231 950 q 250 904 231 922 q 300 887 269 887 q 351 904 332 887 q 370 950 370 922 l 485 950 q 434 842 485 883 q 300 800 383 800"},"İ":{"ha":600,"o":"m 80 0 l 80 130 l 225 130 l 225 600 l 80 600 l 80 730 l 520 730 l 520 600 l 375 600 l 375 130 l 520 130 l 520 0 m 300 802 q 234 823 259 802 q 210 880 210 844 q 234 937 210 916 q 300 958 259 958 q 366 937 341 958 q 390 880 390 916 q 366 823 390 844 q 300 802 341 802"},"Ş":{"ha":600,"o":"m 195 -225 l 195 -155 l 275 -155 q 315 -143 300 -155 q 330 -119 330 -131 q 300 -82 330 -96 q 214 -69 269 -69 l 249 16 l 322 16 l 303 -39 q 366 -52 334 -41 q 422 -82 399 -62 q 445 -133 445 -102 q 406 -198 445 -170 q 305 -225 368 -225 m 300 -10 q 166 16 223 -10 q 78 89 109 42 q 47 200 47 136 l 197 200 q 226 142 197 163 q 303 120 254 120 q 376 141 350 120 q 403 199 403 162 q 383 254 403 231 q 327 285 363 277 l 253 302 q 108 384 160 324 q 57 529 57 443 q 86 640 57 593 q 170 714 116 688 q 298 740 224 740 q 476 684 410 740 q 541 535 541 629 l 391 535 q 366 590 391 570 q 296 610 342 610 q 230 590 253 610 q 207 535 207 571 q 226 480 207 503 q 278 450 244 458 l 356 432 q 503 352 453 410 q 553 206 553 295 q 522 93 553 142 q 434 17 490 44 q 300 -10 377 -10"},"Ł":{"ha":600,"o":"m 20 230 l 20 370 l 400 560 l 400 420 m 105 0 l 105 730 l 255 730 l 255 140 l 550 140 l 550 0"},"Ś":{"ha":600,"o":"m 300 -10 q 166 16 223 -10 q 78 89 109 42 q 47 200 47 136 l 197 200 q 226 142 197 163 q 303 120 254 120 q 376 141 350 120 q 403 199 403 162 q 383 254 403 231 q 327 285 363 277 l 253 302 q 108 384 160 324 q 57 529 57 443 q 86 640 57 593 q 170 714 116 688 q 298 740 224 740 q 476 684 410 740 q 541 535 541 629 l 391 535 q 366 590 391 570 q 296 610 342 610 q 230 590 253 610 q 207 535 207 571 q 226 480 207 503 q 278 450 244 458 l 356 432 q 503 352 453 410 q 553 206 553 295 q 522 93 553 142 q 434 17 490 44 q 300 -10 377 -10 m 212 810 l 317 950 l 478 950 l 361 810"},"Ż":{"ha":600,"o":"m 75 0 l 75 140 l 343 590 l 83 590 l 83 730 l 514 730 l 514 590 l 245 140 l 525 140 l 525 0 m 300 802 q 234 823 259 802 q 210 880 210 844 q 234 937 210 916 q 300 958 259 958 q 366 937 341 958 q 390 880 390 916 q 366 823 390 844 q 300 802 341 802"},"?":{"ha":600,"o":"m 140 260 l 140 400 l 460 400 l 460 260"}}`),familyName:`JetBrains Mono`,ascender:880,descender:-120,underlinePosition:-100,underlineThickness:50,boundingBox:{xMin:0,xMax:1e3,yMin:-120,yMax:880},resolution:1e3,original_font_information:{license:`SIL Open Font License 1.1`}},_y={shortName:[`MILENA`,`LARISSA`],name:`Milena Larissa Ünal`,intro:`I build software, from neural signal analysis to sports games. Each floating island inside my computer is one of my projects.`,cvUrl:`./cv.pdf`,links:[{label:`GitHub`,url:`https://github.com/fearlessturtle`},{label:`LinkedIn`,url:`https://www.linkedin.com/in/milena-larissa-%C3%BCnal-876092424`},{label:`Email`,url:`mailto:milenalarissaunal@gmail.com`}]},vy={artist:`sombr`,title:`undressed`,youtube:`CtRn6eqVnvY`,start:124},yy=[{artist:`Britney Spears`,title:`Gimme More`,file:`gimme_more.mp4`,youtube:`elueA2rofoo`},{artist:`Britney Spears`,title:`Criminal`,file:`criminal.mp4`,youtube:`s6b33PTbGxk`},{artist:`Britney Spears`,title:`Oops!... I Did It Again`,file:`oops_i_did_it_again.mp4`,youtube:`CduA0TULnow`},{artist:`Britney Spears`,title:`...Baby One More Time`,file:`baby_one_more_time.mp4`,youtube:`C-u5WLJ9Yk4`}],by=[{src:`./photos/1.jpg`,text:`first flight`},{src:`./photos/2.jpg`,text:`full moon`},{src:`./photos/3.jpg`,text:`me, before the party`},{src:`./photos/4.jpg`,text:`home, sweet home`},{src:`./photos/5.jpg`,text:`the lab, 9 am`},{src:`./photos/6.jpg`,text:`plushie sleepover`},{src:`./photos/7.jpg`,text:`so close to 200`},{src:`./photos/8.jpg`,text:`3 am, still coding`}],xy=[{id:`neuroscope`,title:`NeuroScope`,kind:`Research software`,building:`lab`,color:`#2f6bff`,app:`./neuroscope/index.html`,summary:`Records, analyses and visualizes neural signals.`,text:[`NeuroScope opens recordings from the Cortical Labs CL1, Open Ephys, Mentalab Explore, EDF, CSV and NumPy, and treats them all the same way: signal cleaning, spectra, spikes, bursts, connectivity and interactive 3D views.`,`You can explore the results inside a 3D laboratory, with Pixel the cat as your guide.`],points:[`A case study on public EEG from 30 people found the expected rise in alpha power with closed eyes in all 30, by a median of 8.8 dB.`,`Six learning experiments on simulated networks, each with a control group.`,`Every recording is marked as synthetic, simulated, recorded or of unknown origin.`],tech:[`Python`,`Streamlit`,`3D`,`Signal processing`],images:[{src:`./images/neuroscope-world.webp`,alt:`The NeuroScope 3D laboratory, with Pixel the cat over an electrode array`},{src:`./images/neuroscope-teach.webp`,alt:`A simulated network plays the double-slit game`},{src:`./images/neuroscope-dashboard.webp`,alt:`The NeuroScope dashboard with a synthetic recording`}],links:[{label:`See the code`,url:`https://github.com/fearlessturtle/NeuroScope`}]},{id:`sports-manager`,app:`./sports-manager/index.html`,title:`Sports Manager`,kind:`Team project`,building:`stadium`,color:`#b9ecdc`,summary:`A manager game for football and basketball teams.`,text:[`Pick a team, train it, choose the tactics and play through a league. The fixtures, the matches and the standings are all simulated.`],points:[`Football and basketball run on the same core, so another sport can be added beside them.`,`Save a season and come back to it later.`],tech:[`Java`,`JavaFX`,`JUnit`],images:[],links:[{label:`See the code`,url:`https://github.com/fearlessturtle/216project`}]},{id:`exam-scheduler`,app:`./exam-scheduler/index.html`,title:`Exam Scheduler`,kind:`Team project`,building:`clocktower`,color:`#c9bbf7`,summary:`Finds an exam timetable in which nobody has two exams at once.`,text:[`A desktop app that imports students, courses and classrooms, then searches for a timetable that respects every rule. It treats the timetable as a constraint satisfaction problem and solves it by backtracking.`],points:[`No student sits two exams at the same time.`,`No classroom hosts two exams at once, or more students than it has seats.`,`Shows the result by calendar, classroom, course or student.`],tech:[`Java`,`JavaFX`,`SQLite`,`Constraint solving`],images:[],links:[{label:`See the code`,url:`https://github.com/haxala1r/se302`}]},{id:`conscious-machine`,app:`https://fearlessturtle.github.io/player-piano/`,title:`The Conscious Machine`,kind:`Interdisciplinary research and creative technology`,building:`stage`,color:`#5b1220`,summary:`Can a machine dream? A clockwork girl plays the piano in the dark.`,text:[`An interactive piece about artificial intelligence, consciousness and music. Listen to her, ask her something, or sit down and play yourself.`,`It asks whether a machine can ever feel what it does, or only behave as if it did. It is a question, not an answer.`],points:[`Reads theories of mind side by side, the disputed ones too, and lists its sources.`,`Punch your name into a paper roll and hear how it sounds.`,`In English and Turkish.`],tech:[`JavaScript`,`three.js`,`Blender`,`Web Audio`,`MIDI`],images:[{src:`./images/conscious-machine.webp`,alt:`A clockwork girl in a white lace gown plays an old piano by candlelight`}],links:[{label:`See the code`,url:`https://github.com/fearlessturtle/player-piano`}]}];function Sy(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ro;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Cy(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Cy(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Cy(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ga(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var wy=new J;function Ty(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;wy.copy(t),wy[r]=0,wy.normalize();let l=.5*o/(o+s),u=1-wy.angleTo(e)/c;return Math.sign(wy[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Ey=class e extends ll{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new J,c=new J,l=new J(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new J,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Ty(m,c,`z`,`y`,i,n),f[a+1]=1-Ty(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Ty(m,c,`z`,`y`,i,n),f[a+1]=1-Ty(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Ty(m,c,`x`,`z`,i,e),f[a+1]=Ty(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Ty(m,c,`x`,`z`,i,e),f[a+1]=1-Ty(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Ty(m,c,`x`,`y`,i,e),f[a+1]=1-Ty(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Ty(m,c,`x`,`y`,i,e),f[a+1]=1-Ty(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},e2={value:0},t2={value:0},n2={value:(()=>{let e=y2(21),t=t=>{let n=new Float32Array(t**3).map(()=>e());return(e,r,i)=>{let a=Math.floor(e),o=Math.floor(r),s=Math.floor(i),c=e=>e*e*(3-2*e),l=c(e-a),u=c(r-o),d=c(i-s),f=(e,r,i)=>n[(a+e)%t+t*((o+r)%t+t*((s+i)%t))],p=(e,t,n)=>e+(t-e)*n;return p(p(p(f(0,0,0),f(1,0,0),l),p(f(0,1,0),f(1,1,0),l),u),p(p(f(0,0,1),f(1,0,1),l),p(f(0,1,1),f(1,1,1),l),u),d)}},n=t(16),r=t(32),i=t(64),a=new Float32Array(64**3),c=new Uint8Array(64**3*4);for(let e=0,t=0;e<64;e++)for(let o=0;o<64;o++)for(let s=0;s<64;s++){let l=n(s/4,o/4,e/4);c[t*4]=l*255,a[t++]=l*.5+r(s/2,o/2,e/2)*.28+i(s,o,e)*.22}for(let e=0;e<64**3;e++){let t=e%64==63?e-64+1:e+1,n=e%4096>=4032?e-4032:e+64;c[e*4+1]=a[e]*255,c[e*4+2]=127.5+(a[t]-a[e])*255,c[e*4+3]=127.5+(a[n]-a[e])*255}let l=new En(c,64,64,64);return l.format=w,l.wrapS=l.wrapT=l.wrapR=_l,l.minFilter=s,l.magFilter=o,l.generateMipmaps=!0,l.unpackAlignment=1,l.needsUpdate=!0,l})()},r2=`
  uniform highp sampler3D uNoise;
  float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
  float n3(vec3 p){ return texture(uNoise,p/16.).r; }
  float fbm(vec3 p){ return texture(uNoise,p/16.).g; }
  // the colours that shine in the dark: deep blue, leaf green, violet and sky blue, around a circle
  vec3 shine(float h){ h=fract(h)*4.; vec3 a=vec3(.04,.26,1.), b=vec3(.06,.85,.34), c=vec3(.40,.16,1.), d=vec3(.06,.46,1.); return h<1.?mix(a,b,smoothstep(.2,.8,h)):h<2.?mix(b,c,smoothstep(1.2,1.8,h)):h<3.?mix(c,d,smoothstep(2.2,2.8,h)):mix(d,a,smoothstep(3.2,3.8,h)); }`;function i2(e,{height:t=`0.`,paint:n=``,key:r}){return e.onBeforeCompile=e=>{e.uniforms.uNoise=n2,e.uniforms.uNight=e2,e.uniforms.uTime=t2,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP,vWN;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      vec4 wq=vec4(transformed,1.); vec3 wnn=objectNormal;
      #ifdef USE_INSTANCING
        wq=instanceMatrix*wq; wnn=mat3(instanceMatrix)*wnn;
      #endif
      vP=(modelMatrix*wq).xyz; vWN=mat3(modelMatrix)*wnn;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP,vWN; uniform float uNight,uTime; ${r2}
 float relief(vec3 p, vec3 wn){ return ${t}; }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        { float H=relief(vP,normalize(vWN)); vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 g=sign(dt)*(dFdx(H)*r1+dFdy(H)*r2); normal=normalize(max(abs(dt),1e-9)*normal-g); }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 { vec3 p=vP, wn=normalize(vWN); ${n} }`)},e.customProgramCacheKey=()=>r,e}var a2=e=>new cf({vertexColors:!0,...e}),o2={key:`sheen`,paint:`roughnessFactor*=.75+.5*fbm(p*3.);`},s2={solid:i2(a2({roughness:.46,metalness:.08}),o2),metal:i2(a2({roughness:.3,metalness:.92}),o2),gloss:i2(a2({roughness:.16,metalness:.15}),o2),matte:new lf({vertexColors:!0}),glow:i2(a2({roughness:.35}),{key:`glow`,paint:`totalEmissiveRadiance+=vColor.rgb*mix(.3,1.5,uNight);`}),leaf:a2({roughness:.45,side:2}),lamp:new ls({vertexColors:!0,color:new X(2.2,2.2,2.2)}),soft:new ls({vertexColors:!0}),glass:new cf({color:`#dfe9ff`,transparent:!0,opacity:.16,roughness:.04,metalness:.2,depthWrite:!1}),cloth:i2(new lf({vertexColors:!0}),{key:`cloth`,height:`fbm(p*1.1)*.22+fbm(p*14.)*.012`,paint:`diffuseColor.rgb*=.8+.4*fbm(p*9.);`})},c2=new er,l2=new an,u2=new ur,d2={value:1},f2=(e,t)=>Math.min(e,Math.max(t,Math.round(e*d2.value)));function p2(e,t,n,r=14,i=8,a=1){r=f2(r,4),i=f2(i,4);let o=new wl(e.map(e=>e.isVector3?e:new J(...e))),s=new wd(o,r,1,i),c=s.attributes.position,l=new J;for(let e=0;e<=r;e++){o.getPointAt(e/r,l);let s=t+(n-t)*(e/r)**a;for(let t=0;t<=i;t++){let n=e*(i+1)+t;c.setXYZ(n,l.x+(c.getX(n)-l.x)*s,l.y+(c.getY(n)-l.y)*s,l.z+(c.getZ(n)-l.z)*s)}}return s}var m2={map:null},h2=class{constructor(){this.lists={}}add(e,t,{p:n=[0,0,0],r=[0,0,0],s:i=[1,1,1],mat:a=`solid`,flat:o=!1,top:s}={}){let c=e.index?e.toNonIndexed():e.clone();for(let e of Object.keys(c.attributes))[`position`,`normal`].includes(e)||c.deleteAttribute(e);typeof i==`number`&&(i=[i,i,i]),c2.compose(new J(...n),l2.setFromEuler(u2.set(...r)),new J(...i)),s&&c.computeBoundingBox();let l=c.attributes.position.count,u=e=>{let t=new X(e);return m2.map?m2.map(t,a):t},d=u(t),f=s&&u(s),p=new Float32Array(l*3),m=new X;for(let e=0;e<l;e++){if(m.copy(d),s){let t=c.boundingBox;m.lerp(f,(c.attributes.position.getY(e)-t.min.y)/(t.max.y-t.min.y))}p.set([m.r,m.g,m.b],e*3)}return c.setAttribute(`color`,new ga(p,3)),c.applyMatrix4(c2),o&&c.computeVertexNormals(),(this.lists[a]??=[]).push(c),this}box(e,t,n,r,i,a,o,s={}){let c=s.round??Math.min(.09,e/4,t/4,n/4),l=c>.012&&d2.value>.6?new Ey(e,t,n,2,c):new ll(e,t,n);return this.add(l,r,{...s,p:[i,a+t/2,o]})}cyl(e,t,n,r,i,a,o,s={}){return this.add(new dl(e,t,n,f2(s.seg??32,6)),r,{...s,p:[i,a+n/2,o]})}ball(e,t,n,r,i,a={}){return this.add(new Sd(e,f2(a.seg??24,6),f2(a.seg?Math.ceil(a.seg/1.5):16,4)),t,{...a,p:[n,r,i]})}torus(e,t,n,r,i,a,o={}){return this.add(new Cd(e,t,f2(o.sides??8,4),f2(o.seg??40,10),o.arc??Math.PI*2),n,{...o,p:[r,i,a]})}tube(e,t,n,r={}){return this.add(p2(e,t,r.end??t,r.seg??18,r.sides??7),n,r)}gable(e,t,n,r,i,a,o,s={}){let c=new hd(new du([new q(-n/2,0),new q(n/2,0),new q(0,t)]),{depth:e,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});return c.translate(0,0,-e/2),c.rotateY(Math.PI/2),this.add(c,r,{...s,p:[i,a,o]})}awning(e,t,n,r,i,a,o,s=7){for(let c=0;c<s;c++){let l=i-e/2+e/s*(c+.5),u=c%2?r:n;this.box(e/s,.1,t,u,l,a,o+t/2,{r:[.42,0,0],round:0}),this.cyl(e/s/2,e/s/2,.08,u,l,a-t*.2-.12,o+t*.955,{r:[Math.PI/2,0,0],seg:16})}return this}window(e,t,n,r,i,{frame:a=`#0d1018`,light:o=`#cfe3ff`,bars:s=!0}={}){return this.box(e+.2,t+.2,.14,a,n,r-.1,i,{mat:`metal`}),this.box(e,t,.12,o,n,r,i+.05,{mat:`glow`,round:0}),s&&(this.box(.06,t,.1,a,n,r,i+.1,{round:0}),this.box(e,.06,.1,a,n,r+t/2,i+.1,{round:0})),this}lantern(e,t,n,r=`#bcd4ff`,i=1){return this.cyl(.09*i,.09*i,.7*i,r,e,t-.35*i,n,{mat:`glow`,seg:14}),this.cyl(.13*i,.13*i,.07*i,`#0d1018`,e,t+.35*i,n,{seg:14}),this.cyl(.13*i,.13*i,.07*i,`#0d1018`,e,t-.42*i,n,{seg:14})}build({cast:e=!0,receive:t=!0}={}){let n=new ti;for(let[r,i]of Object.entries(this.lists)){let a=new Q(Sy(i),s2[r]),o=r===`glass`||r===`lamp`||r===`soft`;a.castShadow=e&&!o,a.receiveShadow=t&&!o,r===`glass`&&(a.renderOrder=2),n.add(a)}return n}};function g2(e,{w:t=5,h:n=1.1,fg:r=`#e3f8ff`,size:i=.56}={}){let a=document.createElement(`canvas`);a.width=Math.round(t*160),a.height=Math.round(n*160);let o=a.getContext(`2d`);o.fillStyle=`#06121f`,o.fillRect(0,0,a.width,a.height),o.fillStyle=`#4f8dff`,o.fillRect(0,a.height-9,a.width,9);let s=n*160*i;o.textAlign=`center`;do o.font=`600 ${s}px Consolas, "Cascadia Code Variable", "Helvetica Neue", sans-serif`,s*=.96;while(o.measureText(e).width>a.width*.88);let c=o.measureText(`H`);o.fillStyle=r,o.fillText(e,a.width/2,a.height/2+c.actualBoundingBoxAscent/2-3);let l=new al(a);return l.colorSpace=st,l.anisotropy=8,_2(l,t,n,.55)}function _2(e,t,n,r=.25){let i=new cf({map:e,roughness:.3,emissive:`#ffffff`,emissiveMap:e,emissiveIntensity:r});return i.userData.base=r,v2.push(i),new Q(new yd(t,n),i)}var v2=[];function y2(e=7){return()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}var b2=`#eceffa`,x2=`#0d1018`,S2=`#2a3046`,C2=`#20242f`,w2=new mp;function T2(e,t,n,r,i=0,a=0){return e.position.set(t,n,r),e.rotation.set(a,i,0),e}function E2(e){let t=document.createElement(`canvas`);t.width=128,t.height=168;let n=t.getContext(`2d`);n.fillStyle=`#fffdf6`,n.fillRect(0,0,128,168),n.fillStyle=`#9aa3bd`;for(let e=0;e<8;e++)n.fillRect(14,18+e*17,40+e*37%58,6);e&&(n.strokeStyle=`#2f6bff`,n.lineWidth=17,n.lineCap=n.lineJoin=`round`,n.beginPath(),n.moveTo(30,88),n.lineTo(56,118),n.lineTo(102,46),n.stroke());let r=new al(t);return r.colorSpace=st,r}function e4(e){let t=new h2,n=e.color??`#2f6bff`,r=`#`+new X(n).multiplyScalar(.45).getHexString();t.box(9,.3,8,C2,0,0,0),t.box(7,3.9,4.4,b2,0,.3,-1.5,{round:.12}),t.box(7.15,.9,4.55,S2,0,.3,-1.5),t.gable(7.8,2.4,5.4,r,0,4.2,-1.5),t.window(3.4,1.5,-1.1,1.55,.72),t.box(1.5,2.6,.2,r,2.2,.3,.72),t.box(.9,1,.1,`#cfe3ff`,2.2,1.6,.84,{mat:`glow`}),t.awning(7,1.6,n,`#eceffa`,0,3.5,.65,9),t.box(4,.95,.9,S2,-1.1,.3,2),t.box(4.3,.12,1.1,`#3a4260`,-1.1,1.25,2);for(let e of[-2.4,-1.1,.2])t.cyl(.36,.36,.14,n,e,.95,3.1),t.cyl(.06,.06,.65,x2,e,.3,3.1,{seg:8});for(let e of[-3.7,3.7])t.lantern(e,2.9,1.7,`#bcd4ff`,1.15);t.box(.9,1.6,.9,`#20242f`,2.4,5.2,-2.4);let i=t.build();i.add(T2(g2(e.title,{w:5.8,h:1.1}),0,5,1.32));let a=new h2().box(6,1.3,.14,b2,0,-.65,0).build();return i.add(T2(a,0,5,1.22)),{group:i,height:3.4,colliders:[{x:0,z:-.4,hx:4.4,hz:3.9}]}}var t4={lab:function(e){let t=new h2,n=e.color;t.box(10.4,.35,8.6,C2,0,0,.2),t.box(8,3.7,4.2,`#f7f4ee`,-.2,.35,-1.6,{round:.35}),t.box(8.3,.4,4.5,n,-.2,3.9,-1.6,{round:.18}),t.box(8.1,.28,4.3,x2,-.2,.35,-1.6),t.box(1.7,2.3,.2,x2,2.2,.35,.5),t.box(1.35,2,.12,`#8fd8ff`,2.2,.4,.6,{mat:`glow`,round:0}),t.box(.08,2,.2,x2,2.2,.4,.62,{round:0}),t.cyl(2.35,2.5,.5,`#e3e6ee`,-.2,4.3,-1.6,{seg:36}),t.torus(2.3,.1,n,-.2,4.82,-1.6,{r:[Math.PI/2,0,0],seg:48}),t.add(new Sd(2.25,36,18,0,Math.PI*2,0,Math.PI/2),`#fff`,{p:[-.2,4.8,-1.6],mat:`glass`});for(let e=0;e<4;e++)t.torus(2.26,.035,`#ffffff`,-.2,4.8,-1.6,{r:[0,e*Math.PI/4,0],arc:Math.PI,seg:32});t.box(1.1,.9,1.2,`#c9cfdc`,3,4.3,-2.2),t.cyl(.05,.05,2.4,x2,3.3,5.1,-2.2,{seg:6}),t.ball(.14,`#5c8dff`,3.3,7.6,-2.2,{mat:`glow`}),t.box(7.4,.35,2.7,`#20264a`,-.9,.35,2.6,{round:.1});let r=[];for(let e=0;e<9;e++)for(let n=0;n<3;n++){let i=-4.1+e*.8,a=1.8+n*.8;t.cyl(.27,.27,.05,`#8fb0ff`,i,.7,a,{seg:16}),r.push([i,a,(e*7+n*5)%11])}let i=t.build(),a=new ic(new dl(.1,.16,1,8).translate(0,.5,0),new ls({color:`#7fb4ff`}),r.length);a.frustumCulled=!1,i.add(a);let o=new h2,s=`#4d8bff`;o.ball(.62,s,0,0,0,{mat:`glow`,s:[1,1.1,1]}),[[1.5,.9,.3],[-1.4,.7,.5],[.4,1.35,-.9],[-.6,1.3,-.6],[1.2,-.5,1],[-1.2,-.55,.8],[.1,-.6,-1.5]].forEach(([e,t,n],r)=>{let i=r%2?.25:-.25;o.tube([[0,0,0],[e*.4+i,t*.45,n*.4],[e*.75,t*.7-i,n*.8],[e,t,n]],.085,s,{mat:`glow`}),o.ball(.15,`#cfe3ff`,e,t,n,{mat:`glow`,seg:10}),o.tube([[e*.6,t*.6,n*.6],[e*.8-i,t*.95,n*.7],[e*.85-i*2,t*1.15,n*.75]],.05,s,{mat:`glow`})});let c=o.build({cast:!1});if(c.position.set(-.2,5.55,-1.6),i.add(c),e.images?.[0]){let t=_2(w2.load(e.images[0].src,e=>{e.colorSpace=st}),4.1,2.3),n=new h2().box(4.4,2.6,.2,x2,0,-1.3,0).build();i.add(T2(n,-2,2.45,.56),T2(t,-2,2.45,.68))}i.add(T2(g2(e.title,{w:6.4,h:1.25}),-.2,0,0)),i.children.at(-1).position.set(-.2,4.72,.95);let l=new h2().box(6.6,1.45,.16,b2,0,-.72,0).build();l.position.set(-.2,4.72,.85),i.add(l);let u=new er,d=new J,f=new an,p=new J;return{group:i,height:4.2,colliders:[{x:0,z:.2,hx:5.2,hz:4.3}],update(e){c.rotation.y=e*.25;let t=1+.06*Math.max(0,Math.sin(e*3))**8;c.scale.setScalar(t),r.forEach(([t,n,r],i)=>{let o=.12+1.5*Math.max(0,Math.sin(e*1.7-t*.9+r*.5))**10;u.compose(d.set(t,.74,n),f,p.set(1,o,1)),a.setMatrixAt(i,u)}),a.instanceMatrix.needsUpdate=!0}}},grader:function(e){let t=new h2,n=e.color;t.box(10.2,.3,8.4,C2,0,0,0),t.box(8,3.8,4,n,0,.3,-1.9,{round:.12}),t.box(8.2,.5,4.2,`#151924`,0,.3,-1.9);for(let e=0;e<3;e++){let n=-2.7+e*2.7,r=new hd(new du([new q(-1.35,0),new q(1.35,0),new q(1.35,1.7)]),{depth:4.2,bevelEnabled:!1});r.translate(0,0,-2.1),t.add(r,b2,{p:[n,4.1,-1.9]}),t.box(.1,1.2,3.6,`#cfe3ff`,n+1.36,4.3,-1.9,{mat:`glow`,round:0})}t.cyl(.42,.55,4,`#151924`,3,4.1,-3.2),t.cyl(.55,.55,.3,b2,3,8,-3.2);for(let e of[-2.9,2.9])t.window(1.3,1.5,e,1.4,.12);t.box(9.6,.7,1.5,x2,0,.3,2.5),t.box(9.7,.14,1.3,`#1a1e2c`,0,1,2.5);for(let e=0;e<12;e++)t.cyl(.14,.14,1.56,`#8fb0ff`,-4.4+e*.8,-.13,2.5,{r:[Math.PI/2,0,0],seg:10});t.box(2.7,.6,2.1,b2,0,1.75,2.5,{round:.2}),t.box(.5,1.7,2.1,b2,-1.1,.3,2.5),t.box(.5,1.7,2.1,b2,1.1,.3,2.5),t.cyl(.26,.26,.16,x2,.8,2.33,2.5),t.ball(.22,`#a9c6ff`,.8,2.55,2.5,{mat:`glow`}),t.box(1.5,.3,.08,`#a9f0dc`,0,1.9,3.56,{mat:`glow`,round:0});for(let e=0;e<5;e++)t.box(.9,.09,1.15,e%2?`#fffdf6`:`#e9e2d2`,-4.35+e%2*.06,1.14+e*.09,2.5,{round:0});let r=t.build();r.add(T2(g2(e.title,{w:6.6,h:1.15}),0,3.35,.2));let i=new cf({map:E2(!1),side:2}),a=new cf({map:E2(!0),side:2}),o=Array.from({length:6},()=>{let e=new Q(new yd(1.05,1.35),i);return e.rotation.x=-Math.PI/2+.12,e.castShadow=!0,r.add(e),e});return{group:r,height:3.6,colliders:[{x:0,z:0,hx:5.1,hz:4.2}],update(e){o.forEach((t,n)=>{let r=(e*.11+n/o.length)%1,s=-4.4+r*9.2;t.position.set(s,1.24+(r>.95?-(r-.95)*8:0),2.5),t.material=s>0?a:i,t.visible=r>.02})}}},clocktower:function(e){let t=new h2,n=e.color;t.box(10.2,.3,8,C2,0,0,0),t.box(3.5,9.2,3.5,b2,-2.6,.3,-1.6,{round:.15});for(let e of[3.4,6.1,9.3])t.box(3.8,.28,3.8,`#a9b6dc`,-2.6,e,-1.6);t.cyl(.05,2.85,2.9,`#131722`,-2.6,9.58,-1.6,{seg:4,r:[0,Math.PI/4,0]}),t.cyl(.05,.05,1,`#8fb0ff`,-2.6,12.3,-1.6,{seg:6}),t.ball(.2,`#8fb0ff`,-2.6,13.2,-1.6),t.window(.9,1.4,-2.6,4.2,.18),t.box(1.4,2.2,.2,`#131722`,-2.6,.3,.2),t.cyl(.7,.7,.2,`#131722`,-2.6,2.4,.2,{r:[Math.PI/2,0,0]}),t.box(5.6,5,3.2,n,1.9,.3,-1.7,{round:.15}),t.gable(6,1.7,3.9,`#131722`,1.9,5.3,-1.7),t.box(5,3,.2,x2,1.95,.95,0);for(let[e,n,r]of[[-2.6,.2,0],[-.8,-1.6,Math.PI/2],[-4.4,-1.6,-Math.PI/2]])t.cyl(1.35,1.35,.16,`#a9b6dc`,e,7.72,n,{r:[Math.PI/2,0,-r],seg:36}),t.cyl(1.15,1.15,.2,`#e8f0ff`,e,7.7,n,{r:[Math.PI/2,0,-r],seg:36,mat:`glow`});for(let e=0;e<12;e++){let n=e*Math.PI/6;t.box(.07,e%3?.14:.26,.05,x2,-2.6+Math.sin(n)*.95,7.8+Math.cos(n)*.95-(e%3?.07:.13),.32,{r:[0,0,-n],round:0})}for(let e of[.2,2,3.8])t.box(1.2,.1,.8,S2,e,1,2.4),t.box(1,.7,.1,S2,e,.3,2.4),t.box(.7,.12,.6,`#131722`,e,.75,3.3),t.box(.5,.45,.4,`#131722`,e,.3,3.3),t.box(.5,.03,.4,`#fffdf6`,e,1.1,2.4,{round:0});let r=t.build();r.add(T2(g2(e.title,{w:5,h:.95}),1.95,4.4,.02));let i=(e,t)=>{let n=new Q(new ll(e,t,.05).translate(0,t/2-.08,0),new cf({color:x2}));return n.position.set(-2.6,7.8,.36),r.add(n),n},a=i(.13,.65),o=i(.09,.95);o.position.z=.4;let s=new ic(new ll(.68,.56,.08),new ls,24),c=[`#f3bfd6`,`#f3c6da`,`#b9ecdc`,`#8fb0ff`].map(e=>new X(e)),l=new X(`#1c2236`),u=new er,d=[...Array(24).keys()].map(e=>(e*7+3)%24);for(let e=0;e<24;e++)s.setMatrixAt(e,u.makeTranslation(-0+e%6*.78,1.42+Math.floor(e/6)*.69,.13)),s.setColorAt(e,l);r.add(s);let f=-1;return{group:r,height:5,colliders:[{x:0,z:-.8,hx:5.1,hz:3},{x:2,z:2.8,hx:2.8,hz:1}],update(e){let t=new Date,n=t.getMinutes()+t.getSeconds()/60;o.rotation.z=-(n/60)*Math.PI*2,a.rotation.z=-((t.getHours()%12+n/60)/12)*Math.PI*2;let r=Math.min(24,Math.floor(e*2.5%32));if(r!==f){f=r;for(let e=0;e<24;e++)s.setColorAt(d[e],e<r?c[(d[e]*5+(d[e]>>2))%4]:l);s.instanceColor.needsUpdate=!0}}}},stadium:function(e){let t=new h2,n=e.color;t.box(12,.25,9,C2,0,0,0);let r=[n,`#f3c6da`,`#f7f4ee`];for(let e=0;e<4;e++){t.box(11.4,.75*(e+1),.72,`#2a2f3e`,0,.25,-2.5-e*.7,{round:.04});for(let n=0;n<17;n++)t.box(.46,.34,.4,r[(n*3+e*5+n*e%4)%3],-5.2+n*.65,.25+.75*(e+1),-2.45-e*.7,{round:.06})}t.box(11.8,.25,3.4,`#f7f4ee`,0,6,-3.7,{r:[-.16,0,0]});for(let e of[-5.5,-1.8,1.8,5.5])t.cyl(.1,.1,5.8,x2,e,.25,-4.9,{seg:8});for(let e of[-1,1]){let n=e*4.6;for(let e of[-.2,1.9])t.cyl(.07,.07,1.4,`#ffffff`,n,.3,e,{seg:8});t.box(.14,.14,2.24,`#ffffff`,n,1.65,.85,{round:.05});for(let r=0;r<6;r++)t.tube([[n,1.7,-.2+r*.42],[n+e*.55,1.1,-.2+r*.42],[n+e*.7,.3,-.2+r*.42]],.018,`#ffffff`,{seg:5})}for(let e of[-5.6,5.6]){t.cyl(.1,.16,7.4,`#11141d`,e,.25,3.9,{seg:10}),t.box(1.7,1,.25,x2,e,7.2,3.8,{r:[.35,e>0?-.5:.5,0]});for(let n=0;n<6;n++)t.ball(.2,`#f2f6ff`,e-.5+n%3*.5,7.45+(n>2?.45:0),3.62,{mat:`glow`,seg:10})}let i=t.build(),a=document.createElement(`canvas`);a.width=1024,a.height=560;let o=a.getContext(`2d`);for(let e=0;e<8;e++)o.fillStyle=e%2?`#8ccbb8`:`#9ad8c5`,o.fillRect(e*128,0,128,560);o.strokeStyle=`#fff`,o.lineWidth=8,o.strokeRect(24,24,976,512),o.beginPath(),o.moveTo(512,24),o.lineTo(512,536),o.moveTo(602,280),o.arc(512,280,90,0,7),o.stroke(),o.strokeRect(24,130,140,300),o.strokeRect(860,130,140,300);let s=new al(a);s.colorSpace=st,s.anisotropy=8;let c=new Q(new yd(10,5.5),new cf({map:s,roughness:.95}));c.receiveShadow=!0,i.add(T2(c,0,.27,.85,0,-Math.PI/2)),i.add(T2(g2(e.title,{w:7,h:1.2}),0,6.1,-1.9));let l=[];for(let e=0;e<8;e++){let t=new h2;e%2,t.cyl(.2,.26,.62,`#2f6bff`,0,.12,0,{seg:12}),t.ball(.19,`#e9ecf8`,0,.92,0,{seg:12}),t.cyl(.3,.3,.1,x2,0,0,0,{seg:12});let n=t.build();n.userData.home=[-3.2+e*.92,.85+(e%4-1.5)*1.05],i.add(n),l.push(n)}let u=new h2().ball(.2,`#ffffff`,0,0,0,{seg:12}).build();return i.add(u),{group:i,height:3.4,colliders:[{x:0,z:-.1,hx:6,hz:4.3}],update(e){let t=Math.sin(e*.7)*3.9,n=.85+Math.sin(e*1.13)*1.7;u.position.set(t,.48+Math.abs(Math.sin(e*4))*.25,n),l.forEach((r,i)=>{let[a,o]=r.userData.home;r.position.set(a+(t-a)*.22+Math.sin(e+i)*.2,.28+Math.abs(Math.sin(e*6+i))*.07,o+(n-o)*.3)})}}},stage:function(e){let t=new h2,n=`#4a2230`,r=`#1a1220`,i=`#c98a4a`,a=`#f3ead9`,o=`#5aa8ff`;t.cyl(5,5.2,.45,r,0,0,0,{seg:48,mat:`gloss`}),t.torus(5.05,.08,i,0,.42,0,{r:[Math.PI/2,0,0],seg:64,mat:`metal`}),t.box(4.6,1.9,1.3,n,0,.45,-1.2),t.box(4.8,.22,2.2,n,0,2.2,-.7),t.box(4.6,1.7,1,n,0,2.4,-1.3499999999999999),t.box(4.9,.18,1.3,r,0,4.1,-1.3);for(let e of[-2.15,2.15])t.cyl(.13,.19,1.75,n,e,.45,.19999999999999996,{seg:14}),t.box(.3,.42,1.1,n,e,2.4,-.25);t.box(4,1.1,.06,`#0b1a33`,0,2.8,-.84,{round:0}),t.box(3.2,1,.06,`#0b1a33`,0,.85,-.5399999999999999,{round:0});for(let e=0;e<24;e++)t.box(.05,.45+.3*Math.sin(e*.26),.05,e%4?`#cfe3ff`:o,-1.8+e*.157,2.9,-.78,{mat:`glow`,round:0});t.box(4.1,.1,.75,`#fdf6e6`,0,2.42,-.07999999999999985,{round:0});for(let e=1;e<28;e++)t.box(.015,.11,.75,x2,-2.05+e*.1464,2.42,-.07999999999999985,{round:0}),[0,3].includes(e%7)||t.box(.085,.1,.45,x2,-2.05+e*.1464,2.5,-.22999999999999998,{round:0});for(let e of[-1,1])t.box(.4,4.4,.4,r,e*3,.45,-2.3),t.tube([[e*3,4.8,-2.3],[e*2.75,6.1,-2.3],[e*1.7,7.4,-2.3],[0,8.6,-2.3]],.19,r,{seg:24}),t.cyl(.02,.3,1.3,r,e*3.55,4.7,-2.3,{seg:6}),t.box(.42,4.3,.42,r,e*3.55,.45,-2.3),[[2.95,5.2],[2.65,6.3],[1.75,7.35],[3.2,3.9],[3.05,2.6]].forEach(([n,r],i)=>{t.ball(.24,a,e*n,r,-2.02,{seg:9}),t.ball(.13,i%2?`#ffd9e4`:`#ffffff`,e*n,r,-1.83,{seg:8})});t.torus(.72,.09,r,0,6.7,-2.3,{seg:36}),t.torus(.3,.06,i,0,6.7,-2.3,{seg:24,mat:`metal`});let s=[],c=(e,n,r,i)=>{t.cyl(.09,.1,i,`#fff4dc`,e,n,r,{seg:10}),s.push([e,n+i+.16,r])};for(let e of[-1,1]){t.cyl(.05,.22,.6,i,e*1.75,4.28,-1.3,{mat:`metal`,seg:12}),t.box(.95,.06,.08,i,e*1.75,4.86,-1.3,{mat:`metal`});for(let t of[-.42,0,.42])c(e*1.75+t,4.92,-1.3,t?.42:.62);c(e*3.7,.45,1.5,.7),c(e*4.05,.45,1,.45),c(e*3.35,.45,1.95,.35)}let l=t.build(),u=new h2;u.cyl(.45,1.35,1.35,a,0,.45,1.35,{seg:28}),u.torus(1.33,.09,`#ffffff`,0,.52,1.35,{r:[Math.PI/2,0,0],seg:36}),u.torus(1.02,.06,`#ffffff`,0,1,1.35,{r:[Math.PI/2,0,0],seg:36}),u.cyl(.42,.34,1.05,a,0,1.75,1.3,{seg:20}),u.cyl(.2,.62,.5,`#ffffff`,0,2.4,1.3,{seg:20}),u.ball(.4,`#dfe3ea`,0,3.25,1.25),u.cyl(.38,.62,1.15,`#ffffff`,0,2.4,1.4700000000000002,{seg:20,mat:`glass`}),u.ball(.45,`#fffaf0`,0,3.33,1.33,{s:[1,.95,1]});for(let e of[-1,1])u.tube([[e*.42,2.6,1.25],[e*.72,2.2,.8],[e*.6,2.6300000000000003,0]],.12,`#cdd3de`,{end:.08,mat:`metal`});let d=u.build();l.add(d);let f=s.map(([e,t,n])=>{let r=new h2().ball(.1,`#ffb45c`,0,0,0,{mat:`lamp`,seg:8,s:[.75,1.7,.75]}).build({cast:!1});return r.position.set(e,t,n),l.add(r),r}),p=new h2().torus(.36,.07,o,0,0,0,{mat:`glow`,seg:28});for(let e=0;e<4;e++)p.box(.7,.05,.05,`#cfe3ff`,0,-.025,0,{mat:`glow`,round:0,r:[0,0,e*Math.PI/4]});let m=p.build({cast:!1});return m.position.set(0,1.35,-.45999999999999996),l.add(m),l.add(T2(g2(e.title,{w:5.2,h:.8}),0,.95,4.72,0,-.18)),l.add(new h2().box(5.4,.98,.14,i,0,.46,4.62,{r:[-.18,0,0],mat:`metal`}).build()),{group:l,height:3.8,colliders:[{x:0,z:0,hx:4.6,hz:4.4}],update(e){m.rotation.z=-e*.6,d.rotation.z=Math.sin(e*.9)*.02,f.forEach((t,n)=>t.scale.setScalar(1+Math.sin(e*9+n*2.1)*.1+Math.sin(e*14.3+n)*.06))}}},shop:e4,cv:function(e){let t=new h2;t.box(9.4,.3,7.8,C2,0,0,0),t.box(4.2,3.4,3.8,`#efc6da`,2.4,.3,-1.6,{round:.12}),t.gable(4.8,1.8,4.6,`#131722`,2.4,3.7,-1.6),t.window(1.7,1.3,1.7,1.5,.32),t.box(1.1,2.3,.18,`#131722`,3.6,.3,.3),t.awning(4.2,1.2,`#131722`,`#eceffa`,2.4,3.2,.25,7);for(let e of[-4,-.4])t.box(.22,7.2,.22,S2,e,.2,-.55,{r:[-.1,0,0]});t.box(4.4,.24,.6,S2,-2.2,.95,.12),t.box(4.1,5.5,.14,`#e9dcc3`,-2.2,1.15,-.2,{r:[-.1,0,0],round:.03});let n=[-.12,0,.3],r=new dl(.34,.34,5.2,6);t.add(r,`#2f6bff`,{p:[.65,3.4,.75],r:n});let i=e=>new J(0,e,0).applyEuler(new ur(...n)).add(new J(.65,3.4,.75)).toArray();t.add(new dl(.34,.06,.8,6),`#e8e2f6`,{p:i(-3),r:n}),t.add(new dl(.1,.02,.26,6),x2,{p:i(-3.28),r:n}),t.add(new dl(.36,.36,.4,12),`#b9c0d0`,{p:i(2.8),r:n}),t.add(new dl(.34,.34,.4,12),`#efc6da`,{p:i(3.2),r:n});let a=t.build(),o=document.createElement(`canvas`);o.width=620,o.height=840;let s=o.getContext(`2d`);s.fillStyle=`#fffdf6`,s.fillRect(0,0,620,840),s.fillStyle=`#2f6bff`,s.fillRect(0,0,620,210),s.fillStyle=`#eceffa`,s.font=`700 150px Consolas, "Cascadia Code Variable", sans-serif`,s.fillText(`CV`,250,160),s.fillStyle=`#cfe3ff`,s.beginPath(),s.arc(130,110,74,0,7),s.fill(),s.fillStyle=x2,s.beginPath(),s.arc(130,96,26,0,7),s.fill(),s.beginPath(),s.arc(130,168,46,Math.PI,0),s.fill();for(let e=0;e<13;e++)s.fillStyle=e%4?`#c3c8d6`:x2,s.fillRect(50,262+e*42,e%4?330+e*97%180:200,e%4?14:22);let c=new al(o);return c.colorSpace=st,c.anisotropy=8,a.add(T2(_2(c,3.8,5.15),-2.2,3.9,-.1,0,-.1)),{group:a,height:3.6,colliders:[{x:0,z:-.8,hx:4.7,hz:3}]}},lighthouse:function(e){let t=new h2;t.cyl(4.2,4.8,.7,`#2a2f3e`,0,0,-.8,{seg:14,flat:!0});for(let e=0;e<9;e++){let n=e*.75;t.add(new ml(.8+e%3*.25),`#343a4c`,{p:[Math.cos(n)*4.3,.4,-.8-Math.abs(Math.sin(n))*3.8],r:[e,e*2,0],flat:!0})}let n=e=>2-e/9*.75;for(let e=0;e<6;e++)t.cyl(n((e+1)*1.5),n(e*1.5),1.5,e%2?`#2f6bff`:`#eceffa`,0,.7+e*1.5,-.8,{seg:32});t.cyl(1.9,1.6,.35,x2,0,9.7,-.8,{seg:28}),t.torus(1.8,.05,x2,0,10.7,-.8,{r:[Math.PI/2,0,0]});for(let e=0;e<12;e++)t.cyl(.035,.035,.7,x2,Math.cos(e*.5236)*1.8,10,-.8+Math.sin(e*.5236)*1.8,{seg:6});t.cyl(.55,.55,1.1,`#e8f0ff`,0,10.15,-.8,{mat:`glow`}),t.cyl(.95,.95,1.5,`#fff`,0,10.05,-.8,{mat:`glass`,seg:24}),t.cyl(.1,1.35,1.1,`#2f6bff`,0,11.55,-.8,{seg:24}),t.ball(.17,x2,0,12.75,-.8),t.box(1.1,1.9,.5,`#131722`,0,.7,1.05),t.window(.55,.8,0,4.1,.98,{bars:!1}),t.cyl(.12,.12,1.3,x2,3.1,0,2.6,{seg:10}),t.box(1.1,.75,1.5,`#2f6bff`,3.1,1.25,2.6,{round:.1}),t.cyl(.55,.55,1.5,`#2f6bff`,3.1,1.25,2.6,{r:[Math.PI/2,0,0],seg:20}),t.box(.7,.1,.06,x2,3.1,1.7,3.36),t.box(.06,.7,.3,`#2f6bff`,3.7,1.9,2.4);let r=t.build();r.add(T2(g2(e.title,{w:3.6,h:.95}),-2.9,2.4,2.75,.15));let i=new h2;for(let e of[-1.4,1.4])i.box(.18,2.4,.18,S2,e,0,0);let a=i.build();r.add(T2(a,-2.9,0,2.62,.15));let o=new of({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uNight:e2},vertexShader:`varying float v; void main(){ v = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying float v; uniform float uNight; void main(){ gl_FragColor = vec4(1.,.76,.33, pow(v,2.) * .3 * uNight);
      #include <colorspace_fragment>
    }`}),s=new dl(.3,3,24,24,1,!0).translate(0,-12,0).rotateZ(Math.PI/2),c=new ti;for(let e of[0,Math.PI]){let t=new Q(s,o);t.rotation.y=e,t.renderOrder=3,c.add(t)}return c.position.set(0,10.7,-.8),r.add(c),{group:r,height:5.4,colliders:[{x:0,z:-.8,hx:4,hz:4},{x:-2.9,z:2.6,hx:1.8,hz:.4},{x:3.1,z:2.6,hx:.6,hz:.8}],update(e){c.rotation.y=e*.55,c.visible=e2.value>.02}}}},n4=e=>(t4[e.building]??e4)(e),r4=(e,t,n)=>new J(e,t,n),i4=Math.PI*2,a4=(e,t,n)=>e*(1+Math.sin(t*2+n)*.05+Math.sin(t*5+n*3)*.035+Math.sin(t*13+n)*.012),o4=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function s4(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e=>e*e*(3-2*e),s=o(e-r),c=o(t-i),l=o(n-a),u=(e,t,n)=>e+(t-e)*n;return u(u(u(o4(r,i,a),o4(r+1,i,a),s),u(o4(r,i+1,a),o4(r+1,i+1,a),s),c),u(u(o4(r,i,a+1),o4(r+1,i,a+1),s),u(o4(r,i+1,a+1),o4(r+1,i+1,a+1),s),c),l)}var c4=(e,t,n)=>1-Math.abs(s4(e,t,n)*2-1),l4=e=>new X(e),u4=[l4(`#1f8246`),l4(`#46b05c`),l4(`#2f63b8`)],d4=[l4(`#3b4256`),l4(`#2a3042`),l4(`#4a5169`)],f4=l4(`#171b29`),p4=l4(`#5a9a5c`),m4=i2(new lf({vertexColors:!0}),{key:`rock`,height:`mix((fbm(p*vec3(.9,1.7,.9))*.55+fbm(p*3.6)*.16)*1.25, fbm(p*2.6)*.1, smoothstep(.55,.85,wn.y))`,paint:`float g=smoothstep(.55,.85,wn.y); float a=fbm(p*vec3(.7,1.6,.7)); diffuseColor.rgb*=mix(.55+.95*a, .6+.8*a, g);
    float cr=abs(n3(p*vec3(.32,.22,.32)+n3(p*.9)*.7)-.5); float area=smoothstep(.5,.68,n3(p*.13+9.)); float vein=(1.-smoothstep(.0,.013,cr))*(1.-g)*area; float run=.55+.45*sin(p.y*.35+uTime*1.3+p.x*.4);
    vec3 hue=shine(n3(p*vec3(.09,.05,.09))*2.2+.1); totalEmissiveRadiance+=mix(vec3(.16,.38,1.),hue,uNight)*(vein+(1.-smoothstep(0.,.05,cr))*.12*(1.-g)*area)*run*mix(1.1,7.5,uNight);
    float spot=smoothstep(.56,.78,n3(p*.55+3.)); totalEmissiveRadiance+=uNight*g*hue*(.08+.85*spot*(.7+.3*sin(uTime*.8+p.x*.3+p.z*.2)));`});function h4(e,t,n,r=1){let i=Math.round(96*r),a=[.3,.6,.82,.93,.985],o=Math.round(32*r),s=[0,0,0],c=[u4[0].r,u4[0].g,u4[0].b],l=[],u=new X,d=(e,t,n)=>{s.push(e,t,n),c.push(u.r,u.g,u.b)};for(let t of a)for(let r=0;r<i;r++){let a=r/i*i4,o=a4(e,a,n)*t,s=Math.cos(a)*o,c=-Math.sin(a)*o,l=s4(s*.16+n,3,c*.16);u.copy(u4[0]).lerp(u4[1],l).lerp(u4[2],rn.smoothstep(s4(s*.1,n,c*.1),.5,.8)*.8),d(s,t>.9?-((t-.9)**2)*60:0,c)}for(let r=1;r<=o;r++)for(let a=0;a<i;a++){let s=r/o,c=a/i*i4,l=Math.cos(c),f=-Math.sin(c),p=(1-s)**.7*(1-.26*Math.sin(s*3.1))+.012,m=2.6/Math.sqrt(e),h=-.55-s*t*(.86+.28*s4(l*2.2+n,f*2.2,1)),g=c4(l*e*.2*m+n,h*.05,f*e*.2*m),_=s4(l*e*.13*m+n*3,h*.11,f*e*.13*m),v=s4(n,h*.75,l)-.5,y=s4(l*e*.5*m,h*.4,f*e*.5*m)-.5,b=a4(e,c,n)*p*(.8+g*.24+_*.2+v*.12+y*.12*Math.min(1,s*8)),x=s*s*e*.22;u.copy(d4[0]).lerp(d4[_>.5?1:2],Math.abs(_-.5)*1.8).lerp(f4,s*.6),s<.05+s4(l*4+n,0,f*4)*.24&&u.lerp(p4,.75),s<.06&&u.multiplyScalar(.75),d(l*b+Math.cos(n*5)*x,h,f*b+Math.sin(n*5)*x)}for(let e=0;e<i;e++)l.push(0,1+e,1+(e+1)%i);for(let e=1;e<a.length+o;e++)for(let t=0;t<i;t++){let n=1+e*i+t,r=1+e*i+(t+1)%i,a=n-i,o=r-i;l.push(a,n,o,n,r,o)}let f=new ro;return f.setAttribute(`position`,new Z(s,3)),f.setAttribute(`color`,new Z(c,3)),f.setIndex(l),f.computeVertexNormals(),f}var g4=e=>{let t=new Q(e,m4);return t.castShadow=t.receiveShadow=!0,t},_4=new lf({vertexColors:!0,side:2});_4.onBeforeCompile=e=>{e.uniforms.uTime=t2,e.uniforms.uNight=e2,e.uniforms.uNoise=n2,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime; varying vec4 vG; varying vec3 vHue;`+r2).replace(`#include <begin_vertex>`,`#include <begin_vertex>
    vG=vec4(position,position.y);
    float wv=position.x*.7+position.z*.5;
    #ifdef USE_INSTANCING
      vG.xyz=(instanceMatrix*vec4(position,1.)).xyz; wv+=instanceMatrix[3].x*.35+instanceMatrix[3].z*.3;
    #endif
    vHue=shine(textureLod(uNoise,vG.xyz*vec3(.09,.05,.09)/16.,0.).r*2.2+.1); float am=clamp(position.y*.5,0.,1.); transformed.x+=(sin(uTime*1.5+wv)+.5*sin(uTime*3.7+wv*2.3))*.07*am; transformed.y+=sin(uTime*2.3+wv*1.7)*.03*am;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uNight,uTime; varying vec4 vG; varying vec3 vHue;`).replace(`#include <normal_fragment_begin>`,lh.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`)).replace(`#include <emissivemap_fragment>`,`{ float tip=smoothstep(.05,.75,vG.w), tree=step(1.2,vG.w); vec3 hue=vHue; float wave=.65+.35*sin(uTime*.9-length(vG.xz)*.22); vec3 e=mix(hue*tip*tip*1.15, diffuseColor.rgb*1.45, tree); totalEmissiveRadiance+=mix(diffuseColor.rgb*.1, e*wave, uNight); }`)};function v4(e,t,n,r,i,a,o=0){let s=[],c=[],l=[],u=l4(r),d=l4(i),f=new X,p=r4(),m=r4(),h=r4(),g=e.reduce((e,t)=>e+t[3]**2,0);for(let[r,i,_,v]of e)for(let e=0;e<t*v*v/g;e++){p.set(a()-.5,a()-.5,a()-.5).normalize();let e=v*(.62+.42*a()**.5),t=r+p.x*e,g=i+p.y*e*.68,y=_+p.z*e;m.set(a()-.5,a()-.5-o,a()-.5).normalize(),h.crossVectors(m,p).normalize();let b=n*(.6+a()*.8),x=b*.42,S=[[0,0],[.45,1],[1,0],[.45,-1]].map(([e,n])=>[t+m.x*b*e+h.x*x*n,g+m.y*b*e+h.y*x*n,y+m.z*b*e+h.z*x*n]),C=rn.clamp((p.y*.6+.5)*.75+a()*.35,0,1);f.copy(u).lerp(d,C).multiplyScalar(.55+e/v*.5);let w=p.x,T=p.y+.35,E=p.z,D=Math.hypot(w,T,E);for(let e of[0,1,2,0,2,3])s.push(...S[e]),c.push(w/D,T/D,E/D),l.push(f.r,f.g,f.b)}let _=new ro;return _.setAttribute(`position`,new Z(s,3)),_.setAttribute(`normal`,new Z(c,3)),_.setAttribute(`color`,new Z(l,3)),_}var y4=(e,t)=>{let n=e.index?e.toNonIndexed():e;n.deleteAttribute(`uv`);let r=l4(t),i=n.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a.set([r.r,r.g,r.b],e*3);return n.setAttribute(`color`,new ga(a,3)),n},b4=i2(new lf({vertexColors:!0}),{key:`bark`,height:`fbm(p*vec3(5.,1.2,5.))*.14`,paint:`diffuseColor.rgb*=.5+fbm(p*vec3(6.,1.5,6.));`}),x4=`uniform vec3 uFog; uniform float uNight,uT; ${r2}`;async function S4(e,t,n=async()=>{}){let r=new ti,i=y2(11),a=[],o=[],s={value:new X},c={uT:t,uNight:e2,uFog:s,uNoise:n2},l=`
#include <colorspace_fragment>
`,u=new Q(new Sd(1,48,32),new of({side:1,depthWrite:!1,uniforms:{...c,uP:{value:r4(.42,.235,-.88).normalize()}},vertexShader:`varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*50.,1.); gl_Position=p.xyww; }`,fragmentShader:`varying vec3 d; ${x4} uniform vec3 uP; 
  vec3 skyAt(vec3 v, vec3 uP, float t, float night){ float y=v.y; vec3 sunD=normalize(vec3(-.46,.5,.58));
    vec3 a=mix(vec3(.50,.70,.94), vec3(.62,.80,.97), smoothstep(-.02,.09,y)); a=mix(a, vec3(.28,.53,.93), smoothstep(.05,.27,y)); a=mix(a, vec3(.10,.32,.84), smoothstep(.2,.62,y)); a=mix(a, vec3(.10,.22,.66), smoothstep(.55,1.,y)); a+=vec3(1.,.9,.85)*pow(max(dot(v,sunD),0.),60.)*.5;
    vec3 b=mix(vec3(.05,.13,.42), vec3(.09,.22,.60), smoothstep(-.01,.10,y)); b=mix(b, vec3(.025,.055,.28), smoothstep(.08,.42,y)); b=mix(b, vec3(.008,.014,.09), smoothstep(.4,.95,y));
    if(night>.01&&y>.02){ vec2 q=v.xz/(y+.35); float w=n3(vec3(q*1.5+vec2(t*.02,0.),t*.03)); float c1=1.-abs(n3(vec3(q.x*2.2+w*2.5,q.y*1.1,3.+t*.02))*2.-1.); float ray=.55+.45*n3(vec3(q.x*16.+w*8.,q.y*5.,t*.15)); float au=pow(clamp(c1,0.,1.),5.)*ray*smoothstep(.04,.2,y)*smoothstep(.85,.35,y); b+=mix(mix(vec3(.04,.62,.55),vec3(.06,.30,1.),smoothstep(.12,.34,y+.15*w)),vec3(.36,.20,1.),smoothstep(.36,.62,y+.1*w))*au*1.05; }
    vec2 cp=v.xz/(max(y,0.)+.16); float ci=fbm(vec3(cp*vec2(1.1,3.2)+t*.01,2.)); float cl=smoothstep(.5,.82,ci)*smoothstep(.03,.25,y); a=mix(a, vec3(1.,.95,.98), cl*.42); b+=vec3(.12,.16,.36)*cl*.5;
    float mw=fbm(v*3.+4.); b+=vec3(.10,.12,.32)*smoothstep(.45,.8,mw)*smoothstep(.55,.1,abs(dot(v,normalize(vec3(.6,.5,.3)))))*.9;
    vec3 c=mix(a,b,night); vec3 r=normalize(cross(uP,vec3(.25,1.,0.))), u=cross(r,uP); vec2 q=vec2(dot(v,r),dot(v,u))/.25; float l=length(q);
    if(dot(v,uP)>0.){ float z=sqrt(max(0.,1.-l*l)); vec3 sn=vec3(q,z); float dl=dot(sn,normalize(vec3(-.75,.45,.5))); float lit=smoothstep(-.15,.9,dl); float w=fbm(vec3(q.x*1.6,q.y*7.,z*1.6)); float band=fbm(vec3(q.x*.9+w*.5,q.y*9.+w*1.6,1.));
      vec3 pc=mix(vec3(.62,.60,.90),vec3(.98,.86,.93),smoothstep(.3,.7,band)); vec3 pn=mix(vec3(.10,.20,.62),vec3(.62,.70,1.),smoothstep(.3,.7,band)); vec3 pd=mix(c, pc, .22+.62*lit); vec3 pk=pn*(.42+1.1*lit); float in_=smoothstep(1.,.99,l);
      c=mix(c, mix(pd,pk,night), in_); c+=mix(vec3(.25,.25,.3),vec3(.12,.25,.8),night)*exp(-max(0.,l-1.)*9.)*(1.-in_)*.35*smoothstep(-1.,1.,dot(q,vec2(-.75,.45)));
      vec2 e=vec2(q.x*.94+q.y*.34,(q.y*.94-q.x*.34)*4.4); float rr=length(e); float ring=smoothstep(1.3,1.36,rr)*smoothstep(2.05,1.96,rr)*(.35+.65*n3(vec3(rr*26.,1.,1.))); if(l<1.&&e.y>0.) ring=0.; c=mix(c, mix(vec3(1.,.95,1.),vec3(.55,.66,1.),night), ring*.6); }
    return c; } void main(){ gl_FragColor=vec4(pow(skyAt(normalize(d),uP,uT,uNight),vec3(2.2)),1.);${l}}`})),d=new Q(new Sd(1,24,16),new of({side:1,depthWrite:!1,uniforms:{...c,uDay:{value:null},uDark:{value:null}},vertexShader:u.material.vertexShader,fragmentShader:`varying vec3 d; uniform samplerCube uDay,uDark; uniform float uNight; void main(){ vec3 v=d; vec3 c=uNight>=1.?textureCube(uDark,v).rgb:uNight<=0.?textureCube(uDay,v).rgb:mix(textureCube(uDay,v).rgb,textureCube(uDark,v).rgb,uNight); gl_FragColor=vec4(c,1.);${l}}`}));u.frustumCulled=!1,d.frustumCulled=!1,d.renderOrder=-1,r.add(d);let f=[{c:e.hub.centre,r:e.hub.r},...e.plots.map(e=>({c:e.centre,r:e.r}))],p=new Q(new ul(1500,64).rotateX(-Math.PI/2),new of({defines:{POOLS:f.length},uniforms:{...c,uPool:{value:f.map(e=>r4(e.c.x,e.c.z,e.r))}},vertexShader:`varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:`varying vec3 w; ${x4} uniform vec3 uPool[POOLS]; void main(){ vec3 V=cameraPosition-w; float d=length(V); V/=d; float far=smoothstep(60.,420.,d); vec2 p=w.xz; float t=uT;
      vec3 q1=vec3(p*.075+vec2(t*.05,t*.03),t*.07), q2=vec3(p*.23-vec2(t*.09,-t*.05),t*.12); vec4 s1=texture(uNoise,q1/16.), s2=texture(uNoise,q2/16.); float h=s1.g*1.2+s2.g*.45; vec2 sl=(s1.ba-.5)*2.6+(s2.ba-.5)*1.2;
      vec3 n=normalize(vec3(-sl.x,1.,-sl.y)); n=normalize(mix(n,vec3(0.,1.,0.),far*.8)); float fr=.03+.97*pow(1.-clamp(dot(n,V),0.,1.),5.); vec3 R=reflect(-V,n);
      vec3 day=vec3(0.), nt=vec3(0.); if(uNight<1.){ day=mix(vec3(.02,.20,.55),vec3(.12,.46,.82),smoothstep(.7,1.1,h)); day=mix(day,mix(vec3(.72,.86,.97),vec3(.32,.56,.94),smoothstep(0.,.5,R.y)),fr*.85); day+=vec3(1.,.9,.85)*pow(max(dot(R,normalize(vec3(-.46,.5,.58))),0.),180.)*1.2; }
      if(uNight>0.){ nt=mix(vec3(.003,.016,.095),vec3(.01,.065,.24),smoothstep(.6,1.1,h)); nt+=mix(vec3(.08,.21,.60),vec3(.03,.08,.33),smoothstep(0.,.4,R.y))*fr*.8;
      float big=n3(vec3(p*.021,t*.012)); vec3 hue=shine(big*2.4+.05); float w1=n3(vec3(p*.10+vec2(big*3.,t*.05),t*.06)); float line=pow(clamp(1.-abs(w1*2.-1.),0.,1.),9.); float line2=pow(1.-abs(n3(vec3(p*.27+w1*2.,t*.09))*2.-1.),10.); float patches=smoothstep(.36,.66,n3(vec3(p*.033+5.,t*.02)));
      nt+=hue*(line*.8+line2*.45)*patches*(1.-far*.75); vec2 g=p*1.1+n.xz*2.; vec2 id=floor(g); float s=h31(vec3(id,2.)); nt+=shine(s*7.)*step(.93,s)*smoothstep(.34,.0,length(fract(g)-.5))*(.5+.5*sin(t*2.+s*90.))*2.6*smoothstep(110.,25.,d);
      for(int i=0;i<POOLS;i++){ float k=length(p-uPool[i].xy)/uPool[i].z; float ring=pow(.5+.5*sin(k*13.-t*1.4+w1*5.),6.)*smoothstep(3.,.8,k); nt+=shine(float(i)*.37+.33)*(exp(-k*k*.9)*(.16+.5*line2+.35*smoothstep(.8,1.2,h))+ring*.16); } }
      vec3 c=mix(day,nt,uNight); c=mix(pow(max(c,0.),vec3(mix(2.2,1.25,uNight))),uFog,smoothstep(150.,820.,d)); gl_FragColor=vec4(c,1.);${l}}`}));p.position.y=-44,r.add(p);let m=document.createElement(`canvas`);m.width=m.height=256;{let e=m.getContext(`2d`),t=y2(5);for(let n=0;n<150;n++){let n=t()*i4,r=t()**.8*78,i=16+t()*34,a=128+Math.cos(n)*r,o=128+Math.sin(n)*r*.85,s=e.createRadialGradient(a,o,0,a,o,i),c=.16*(1-r/120);s.addColorStop(0,`rgba(255,255,255,${c})`),s.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=s,e.fillRect(0,0,256,256)}}let h=[],g=(e,t,n,r,a,o,s)=>{for(let c=0;c<o;c++){let o=i()*2-1;h.push([e+o*r,t+i()*a*(1-o*o),n+(i()-.5)*r*.7,s*(.6+i()*.8),i()])}};for(let e=0;e<8;e++){let t=e*.79+.4,n=95+e*41%100;g(Math.cos(t)*n,e%3==2?46:-24-e%3*5,-Math.sin(t)*n,17+e%3*6,6,5,20)}for(let e=0;e<14;e++){let t=e*.45,n=430+e%3*60;g(Math.cos(t)*n,-34,-Math.sin(t)*n,60,40+e%4*22,2,120)}let _=new um;_.index=new yd(1,1).index,_.setAttribute(`position`,new yd(1,1).attributes.position),_.setAttribute(`uv`,new yd(1,1).attributes.uv),_.setAttribute(`at`,new Cs(new Float32Array(h.flatMap(e=>e.slice(0,3))),3)),_.setAttribute(`k`,new Cs(new Float32Array(h.flatMap(e=>e.slice(3))),2)),_.instanceCount=h.length;let v=new Q(_,new of({transparent:!0,depthWrite:!1,uniforms:{...c,uMap:{value:new al(m)}},vertexShader:`attribute vec3 at; attribute vec2 k; uniform float uT; varying vec2 v; varying float vD,vK; void main(){ v=uv; vK=k.y; vec3 c=at; c.x+=sin(uT*.02+k.y*6.)*6.; vec4 m=viewMatrix*vec4(c,1.); float a=k.y*6.28; vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy; m.xy+=q*k.x*vec2(1.25,.9); vD=-m.z; gl_Position=projectionMatrix*m; }`,fragmentShader:`varying vec2 v; varying float vD,vK; uniform sampler2D uMap; ${x4} void main(){ float ang=vK*6.28; vec2 q=v-.5; float up=dot(q,vec2(sin(ang),cos(ang)))+.5; float a=texture2D(uMap,v).a; float s=smoothstep(.1,.85,up*.75+a*.25); vec3 c=mix(vec3(.52,.72,.90),vec3(.97,.99,1.),s); c=mix(c, mix(vec3(.03,.05,.20),vec3(.12,.20,.58),s), uNight); c=mix(pow(max(c,0.),vec3(2.2)),uFog,smoothstep(130.,900.,vD)); gl_FragColor=vec4(c,a*.85*smoothstep(4.,34.,vD));${l}}`}));v.frustumCulled=!1,v.renderOrder=3,r.add(v);let y=new of({uniforms:c,transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec2 v; varying vec3 w; void main(){ v=uv; w=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; varying vec3 w; ${x4} void main(){ float y=v.x; float f=fbm(vec3(v.y*11.,y*7.-uT*1.15,1.)), g=fbm(vec3(v.y*34.,y*12.-uT*1.9,5.)); float s=smoothstep(.25,.8,f*.6+g*.5); vec3 c=mix(vec3(.55,.68,.92),vec3(1.),s); c=mix(c,mix(vec3(.02,.12,.55),vec3(.35,.68,1.),s),uNight);
      float edge=smoothstep(0.,.3,v.y-.12*fbm(vec3(y*9.-uT,2.,2.)))*smoothstep(1.,.7,v.y+.12*fbm(vec3(y*9.-uT,7.,2.))); float a=edge*mix(.85,smoothstep(.3,.8,f*.55+g*.55),smoothstep(.2,.7,y))*(1.-smoothstep(.8,1.,y)); gl_FragColor=vec4(pow(max(c,0.),vec3(2.2))*mix(1.,2.4,uNight),a);${l}}`});function b(e,t,n,r,i,a){let o=a4(t,r,n),s=Math.cos(r),c=-Math.sin(r),l=[],u=[],d=[],f=new wl([[-5.5,.08],[-1.5,.08],[.2,-.1],[1.2,-.9],[1.9,-3],[2.4,-a*.3],[2.7,-a*.65],[2.9,-a]].map(([e,t])=>r4(e,t,0)));for(let e=0;e<=30;e++){let t=f.getPoint(e/30);for(let n=0;n<=4;n++){let r=n/2-1,a=i*(.8+e/30*.7),f=(1-r*r)*.25;if(l.push(s*(o+t.x+f)-c*a*r,t.y,c*(o+t.x+f)+s*a*r),u.push(e/30,n/4),e<30&&n<4){let t=e*5+n;d.push(t,t+1,t+5,t+1,t+6,t+5)}}}let p=new ro;p.setAttribute(`position`,new Z(l,3)),p.setAttribute(`uv`,new Z(u,2)),p.setIndex(d);let m=new Q(p,y);m.renderOrder=1,e.add(m)}let x=[[],[],[],[]],S=[],C=[],w=[],T=[],E=new h2,D=new h2;new er;let O=new an,k=r4(0,1,0),A=(e,t,n,r)=>r4(t,n,r).applyAxisAngle(k,e.yaw??0).add(e.c),j=[],M=(e,t,n,r,a)=>{let o=A(e,t,0,n);j.push(o),x[a].push(new er().compose(o,O.setFromAxisAngle(k,i()*6),r4(r,r*(.9+i()*.3),r)))};function N(e,t,n,r){let a=[`#2f6bff`,`#8a5cff`,`#2fd07a`,`#4f9dff`][Math.floor(i()*4)];for(let o=0;o<5;o++){let s=o*1.35+i(),c=o?.35+i()*.3:.06,l=r*(o?.8+i()*.7:2),u=r*(o?.16:.26),d=A(e,t+Math.cos(s)*(o?r*.35:0),l*.42,n+Math.sin(s)*(o?r*.35:0)),f=[Math.sin(s)*c,0,-Math.cos(s)*c];D.add(new dl(u*.92,u,l,6),a,{p:d.toArray(),r:f,mat:`glow`,flat:!0});let p=r4(0,l/2+u*.75,0).applyEuler(new ur(...f)).add(d);D.add(new fl(u*.92,u*1.5,6),a,{p:p.toArray(),r:f,mat:`glow`,flat:!0})}}function P(e,t,n,r,a){let o=t>10?[]:S;t>10&&C.push({c:e.c,blades:o});for(let s=0;s<r;s++){let r=i()*i4,s=Math.sqrt(i())*.95,c=a4(t,r,n)*s,l=Math.cos(r)*c,u=-Math.sin(r)*c;if(a?.(l,u))continue;let d=A(e,l,s>.9?-.12:-.02,u),f=.5+i()*.9*(.4+s4(l*.3+n,1,u*.3));o.push(new er().compose(d,O.setFromEuler(new ur((i()-.5)*.7,i()*6,(i()-.5)*.7)),r4(f,f,f)))}}function F(e,t,n,r,a){for(let o=0;o<r;o++){let r=i()*i4,o=a4(t,r,n)*(.35+i()*.57),s=Math.cos(r)*o,c=-Math.sin(r)*o;if(a?.(s,c))continue;let l=Math.floor(i()*4);for(let t=0;t<4;t++){let n=t*1.9+i(),r=t?.35+i()*.5:0,a=(t?.35:.8)+i()*.5;w.push([new er().compose(A(e,s+Math.cos(n)*r,-.06,c+Math.sin(n)*r),O.setFromEuler(new ur((i()-.5)*.35,i()*6,(i()-.5)*.35)),r4(a,a*(.8+i()*.7),a)),l])}}}function I(e,t,n,r,a){for(let o=0;o<r;o++){let r=i()*i4,s=a4(t,r,n)*.985,c=a*(.3+i()),l=Math.cos(r)*s,u=-Math.sin(r)*s,d=1.02+i()*.05,f=i()*.8-.4,p=[A(e,l*.95,-.05,u*.95),A(e,l*d,-.8,u*d),A(e,l*d+f*.4,-c*.5,u*d),A(e,l*d+f,-c,u*d)];E.add(p2(p,.05,.012,9,4),`#3f6f46`);let m=new wl(p),h=Math.round(c*4);for(let e=2;e<h;e++){let t=m.getPoint(e/h),n=.22+i()*.26;T.push(new er().compose(t,O.setFromEuler(new ur(i()*6,i()*6,i()*6)),r4(n,n,n)))}o%3==0&&D.ball(.1,o%2?`#2f8bff`:`#9a7dff`,p[3].x,p[3].y,p[3].z,{mat:`glow`,seg:8,s:[1,1.7,1]})}}let L=e.hub,R=new ti;R.position.copy(L.centre),R.add(g4(h4(L.r,L.depth,2.4)),function(e){let t=new ti,n=[p2([[0,-1,0],[.7,3.6,.3],[-.5,7.6,.1],[.3,12.5,0]],1.7,.55,40,18,.7)],r=[[0,15.6,0,4.6]],i=[];for(let e=0;e<9;e++){let t=e*.7+.2,r=Math.cos(t),i=Math.sin(t),a=5+e%3*1.2;n.push(p2([[r*.6,2.6,i*.6],[r*1.7,1,i*1.7],[r*3.6,.35,i*3.6],[r*a,-.35,i*a]],.62,.1,18,10))}for(let e=0;e<8;e++){let t=e*.785+.3,a=Math.cos(t),o=Math.sin(t),s=5.4+e%3*1.4,c=7+e%4*1.2;n.push(p2([[0,c,0],[a*s*.4,c+1.4,o*s*.4],[a*s*.75,c+2.9,o*s*.75],[a*s,c+4,o*s]],.52,.12,18,9)),r.push([a*s,c+4.6,o*s,3.1+e%2*.6]);for(let t=0;t<4;t++)i.push([a*s+Math.cos(t*1.7)*2.1,c+3.4,o*s+Math.sin(t*1.7)*2.1,2.2+(e+t)%4*1.1])}let a=new Q(y4(Sy(n),`#3c4a60`),b4),o=new Q(v4(r,9e3,.6,`#2f2ab4`,`#a3a8ff`,e),_4);a.castShadow=a.receiveShadow=o.castShadow=o.receiveShadow=!0,t.add(a,o);let s=new h2;for(let[e,t,n,r]of i)s.tube([[e,t,n],[e+.1,t-r/2,n],[e,t-r,n]],.02,`#7fa6b8`,{seg:5,sides:4}),s.ball(.13,r>4?`#2f8bff`:`#a98bff`,e,t-r,n,{mat:`glow`,seg:10,s:[1,1.5,1]});return t.add(s.build({cast:!1})),t}(i)),b(R,L.r,2.4,-1.15,1.9,L.centre.y- -44),b(R,L.r,2.4,2.4,1.3,L.centre.y- -44),r.add(R);let ee={c:L.centre};P(ee,L.r,2.4,3e3),F(ee,L.r,2.4,22),I(ee,L.r,2.4,26,12);for(let e=0;e<9;e++){let t=e*.72+.4,n=10.5+e%3*1.4;e%3==2?N(ee,Math.cos(t)*n,Math.sin(t)*n,1.1):M(ee,Math.cos(t)*n,Math.sin(t)*n,.8+i()*.5,e%4)}a.push({c:L.centre,r:L.r,depth:L.depth});for(let e=1;e<12;e+=2.5)o.push({p:L.centre.clone().add(r4(0,e,0)),r:1.9});o.push({p:L.centre.clone().add(r4(0,13,0)),r:8}),await n();for(let[t,o]of e.plots.entries()){await n();let e=t*1.7+.6,s={c:o.centre,yaw:o.yaw},c=new ti;c.position.copy(o.centre),c.rotation.y=o.yaw,c.add(g4(h4(o.r,o.depth,e)));let l=[];for(let e=0;e<80&&l.length<8;e++){let e=i()*i4,n=(.55+i()*.34)*o.r,r=Math.cos(e)*n,a=Math.sin(e)*n;(Math.abs(r)>7.4||a<-9)&&l.every(([e,t])=>Math.hypot(e-r,t-a)>2.6)&&(l.push([r,a]),l.length%3==0?N(s,r,a,.7+i()*.5):M(s,r,a,.8+i()*.6,(t+l.length)%4))}let u=(e,t)=>Math.abs(e)<6.6&&t<2&&t>-8.2||Math.hypot(e,t-8.2)<3.6;P(s,o.r,e,2100,u),F(s,o.r,e,20,u),I(s,o.r,e,20,9);let d=new h2;d.cyl(3.4,3.5,.18,`#11141d`,0,0,8.2,{seg:64,mat:`metal`}),d.torus(3.05,.045,o.color??`#2f6bff`,0,.2,8.2,{r:[Math.PI/2,0,0],seg:72,mat:`glow`}),d.torus(1.5,.025,`#7fa6ff`,0,.2,8.2,{r:[Math.PI/2,0,0],seg:48,mat:`glow`});for(let e=0;e<12;e++){let t=e*.5236;d.box(.05,.03,.8,`#7fa6ff`,Math.cos(t)*2.3,.18,8.2+Math.sin(t)*2.3,{r:[0,-t+Math.PI/2,0],mat:`glow`,round:0})}d.box(1.8,.06,3.2,`#1b1f2b`,0,.02,3.5),c.add(d.build()),t%3!=1&&b(c,o.r,e,t%2?-.35:3.5,1.3,o.centre.y- -44),r.add(c),a.push({c:o.centre,r:o.r,depth:o.depth})}await n();let z=[];e.plots.forEach((e,t)=>{for(let n of[-1,0,1]){let r=r4(-e.out.z,0,e.out.x),i=L.centre.clone().addScaledVector(e.out,L.r*.86).addScaledVector(r,n*1.2).add(r4(0,-2.2,0)),a=e.centre.clone().addScaledVector(e.out,-e.r*.86).addScaledVector(r,-n*1.2).add(r4(0,-2.2,0)),o=i.clone().lerp(a,.33).add(r4(0,-6-t%3-n,0)).addScaledVector(r,-n*1.7),s=i.clone().lerp(a,.7).add(r4(0,-6+n,0)).addScaledVector(r,n*1.7);z.push(new wd(new wl([i,o,s,a]),70,.1+(n?0:.06),7))}}),r.add(new Q(Sy(z),new of({uniforms:c,vertexShader:`varying vec2 v; varying vec3 n; varying float d; void main(){ v=uv; n=normalize(mat3(modelMatrix)*normal); vec4 m=modelViewMatrix*vec4(position,1.); d=-m.z; gl_Position=projectionMatrix*m; }`,fragmentShader:`varying vec2 v; varying vec3 n; varying float d; ${x4} void main(){ float g=pow(fract(v.x*2.-uT*.28),18.); vec3 c=vec3(.012,.015,.026)*(1.+3.*max(0.,n.y))*(.7+.5*step(.12,fract(v.x*60.))); c=mix(c,uFog,smoothstep(95.,430.,d)*.8); c+=mix(vec3(.12,.32,1.1),shine(v.x*1.3)*3.,uNight)*g*1.6; gl_FragColor=vec4(c,1.);${l}}`})));let te=[],ne=(e,t)=>a.some(n=>Math.hypot(e.x-n.c.x,e.z-n.c.z)<n.r+t+7)||Math.abs(e.x)<17+t&&e.z>10&&e.z<92&&e.y>-11&&e.y<26;for(let t=0,n=0;t<400&&n<32;t++){let t=i()*i4,r=28+i()*(e.far-18),o=1.6+i()**2*6,s=r4(Math.cos(t)*r,-24+i()*52,-Math.sin(t)*r);if(ne(s,o))continue;n++;let c=i()*6,l=o*(1.8+i()*1.4),u={c:s};te.push(h4(o,l,c,.32).translate(s.x,s.y,s.z)),a.push({c:s,r:o,depth:l}),P(u,o,c,Math.round(o*o*11)),I(u,o,c,3+Math.round(o),o*1.5),o>2.2?(M(u,o*.2,0,.7+o*.09,n%4),n%2&&N(u,-o*.45,o*.3,.7)):N(u,0,0,.55)}r.add(g4(Sy(te)));let re=[];for(let t=0;t<13;t++){let n=-.5+t*.36,r=e.far+130+t%3*80,i=22+t%4*8;re.push(h4(i,i*2.7,t+.3,.6).translate(Math.cos(n)*r,4+t*7%5*13,-Math.sin(n)*r))}r.add(new Q(Sy(re),m4)),await n();let ie=(e,t,n,i)=>{let a=new ic(e,t,n.length);return n.forEach((e,t)=>a.setMatrixAt(t,e)),a.castShadow=i,a.receiveShadow=!0,a.frustumCulled=!1,r.add(a),a};x.forEach((e,t)=>{let n=function(e,t){let n=[p2([[0,-.3,0],[.18,1,.05],[-.08,2,.1],[.1,3,0]],.24,.07,14,9),...[[1,.3],[-.9,.5],[.2,-1]].map(([e,t],n)=>p2([[.05,1.5+n*.25,.05],[e*.5,2.2+n*.2,t*.5],[e*.95,2.8+n*.15,t*.95]],.1,.03,8,6))],r=[[.1,3.3,0,1.15],[1,2.9,.35,.8],[-.95,2.95,.5,.85],[.25,2.85,-1,.8]],i=[[`#3a24a8`,`#8f78ff`],[`#1238b0`,`#4f86f0`],[`#0f6a3a`,`#58cc6c`],[`#0c7048`,`#3fc488`]][e];return{wood:y4(Sy(n),`#384659`),leaf:v4(r,760,.25,i[0],i[1],t)}}(t,i);ie(n.wood,b4,e,!0),ie(n.leaf,_4,e,!0)});let ae=new ro;ae.setAttribute(`position`,new Z([-.05,0,0,.05,0,0,.035,.35,.03,-.05,0,0,.035,.35,.03,-.035,.35,.03,-.035,.35,.03,.035,.35,.03,.02,.72,.13],3)),ae.setAttribute(`normal`,new Z(Array.from({length:9},()=>[0,1,0]).flat(),3));{let e=l4(`#14582c`),t=l4(`#35a050`),n=l4(`#9af0b0`);ae.setAttribute(`color`,new Z([e,e,t,e,t,t,t,t,n].flatMap(e=>[e.r,e.g,e.b]),3))}ie(ae,_4,S,!1);for(let e of C)e.mesh=ie(ae,_4,e.blades,!1),e.mesh.frustumCulled=!0;let B=new ro;B.setAttribute(`position`,new Z([0,0,0,.45,.42,.1,1,0,0,0,0,0,1,0,0,.45,-.42,.1],3)),B.setAttribute(`normal`,new Z(Array.from({length:6},()=>[0,.5,.87]).flat(),3));{let e=l4(`#1c7038`),t=l4(`#6ad47c`);B.setAttribute(`color`,new Z([e,t,t,e,t,t].flatMap(e=>[e.r,e.g,e.b]),3))}ie(B,_4,T,!1);let oe=[new _d([[0,.62],[.16,.6],[.3,.5],[.36,.36],[.3,.34],[.04,.4]].map(([e,t])=>new q(e,t)),9),p2([[0,0,0],[.04,.2,0],[0,.42,0]],.05,.035,4,4)],se=[`#2f6bff`,`#2fd873`,`#8a4dff`,`#3f9dff`].map(l4),ce=new ic(Sy([y4(oe[0],`#ffffff`),y4(oe[1],`#6f7fb0`)]),i2(new lf({vertexColors:!0}),{key:`shroom`,paint:`float up=smoothstep(.2,1.,wn.y); totalEmissiveRadiance+=vColor.rgb*mix(.15,1.5,uNight)*(.45+.9*(1.-up))*(.8+.2*sin(uTime*1.2+p.x+p.z));`}),w.length);w.forEach(([e,t],n)=>{ce.setMatrixAt(n,e),ce.setColorAt(n,se[t])}),ce.frustumCulled=!1,r.add(ce),r.add(E.build(),D.build());let le=[],ue=new yd(8.4,8.4).rotateX(-Math.PI/2),de=new dl(2.7,2.9,15,32,1,!0);e.plots.forEach((e,t)=>{for(let[n,r,i]of[[ue,.24,0],[de,7.6,1]]){let a=n.index?n.toNonIndexed():n.clone(),o=e.at(0,r,8.2);a.translate(o.x,o.y,o.z);let s=a.attributes.position.count,c=new Float32Array(s*2);for(let e=0;e<s;e++)c.set([i,t],e*2);a.setAttribute(`k`,new ga(c,2)),le.push(a)}});let fe=new Q(Sy(le),new of({uniforms:c,transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`attribute vec2 k; varying vec2 v,vK; varying float vFar; void main(){ v=uv; vK=k; float d=length(cameraPosition.xz-position.xz); vFar=mix(mix(.4,1.,smoothstep(12.,34.,d)),smoothstep(16.,42.,d),k.x); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v,vK; varying float vFar; ${x4} float ln(float d,float w){ return 1.-smoothstep(w*.4,w,abs(d)); }
      void main(){ vec3 c=shine(vK.y*.29+.68); float a; if(vK.x>.5){ a=pow(clamp(1.-v.y,0.,1.),2.2)*(.16+.22*n3(vec3(v.x*30.,v.y*3.-uT*.9,vK.y))); }
      else { vec2 p=(v-.5)*2.; float r=length(p), an=atan(p.y,p.x), t=uT*.35; vec2 q=mat2(cos(t),-sin(t),sin(t),cos(t))*p, o=mat2(cos(-t*.7),-sin(-t*.7),sin(-t*.7),cos(-t*.7))*p; a=ln(r-.93,.022)+ln(r-.80,.012)+ln(length(q-vec2(.4,0.))-.40,.018)+ln(length(q+vec2(.4,0.))-.40,.018)+ln(r-.40,.014)+ln(length(o-vec2(0.,.2))-.2,.014);
        float ru=an/6.28318*22.+t*2.; vec2 g=vec2(fract(ru),(r-.80)/.13); if(g.y>0.&&g.y<1.){ float id=floor(ru); a+=step(.45,h31(vec3(id,floor(g.y*4.),floor(g.x*3.))))*step(.15,g.x)*step(g.x,.85); } a+=exp(-r*r*5.)*.25; a*=smoothstep(1.,.95,r)*(.8+.2*sin(uT*2.)); }
      gl_FragColor=vec4(c*a*vFar*mix(.6,1.9,uNight),1.);${l}}`}));return fe.renderOrder=4,fe.frustumCulled=!1,r.add(fe),{group:r,sky:d,painter:u,trunks:j,solids:a,spheres:o,uFog:s,clouds:v,update(e,t){for(let e of C)e.mesh.visible=e.c.distanceTo(t)<105}}}var C4=`#0c0f17`,w4=`#1a1f2d`,T4=`#8d9ac0`,E4=`#3f7dff`,e3=e=>{let t=[[-9,.03],[-6.5,.12],[-4,.25],[-2,.46],[-.4,.62],[.9,.68],[2,.42],[3,.27],[4.2,.25]];for(let n=1;n<t.length;n++)if(e<=t[n][0]){let r=(e-t[n-1][0])/(t[n][0]-t[n-1][0]),i=r*r*(3-2*r);return t[n-1][1]+(t[n][1]-t[n-1][1])*i}return .24},t3=e=>e>1?.13*(e-1)**1.7:e<-3?-.012*(e+3)**2:0;function n3(e){let t=(t,n,r)=>new J(t*e,n,r);return{shoulder:t(.45,.32,1.15),elbow:t(2.1,.75,1.95),wrist:t(3.7,.95,2.2),tips:[t(8.3,.15,.5),t(7.3,0,-2),t(5.6,-.05,-3.3),t(3.7,0,-3.5),t(1.9,.05,-2.9),t(.35,.1,-1.7)]}}function r3(e){let{shoulder:t,elbow:n,wrist:r,tips:i}=n3(e),a=[],o=[],s=[],c=[],l=new X,u=[`#6f9cff`,`#7fb0ff`,`#a08cff`,`#b89cff`,`#8ca4ff`,`#6fb4ff`,`#6f9cff`].map(e=>new X(e)),d=new J,f=new J,p=[...i,t,n];for(let e=0;e<p.length-1;e++){let t=a.length/3;for(let n=0;n<=12;n++)for(let m=0;m<=10;m++){let h=n/12,g=m/10,_=e<i.length-1?.2*Math.sin(Math.PI*g)*h:0;if(f.copy(p[e]).lerp(p[e+1],g),d.copy(r).lerp(f,h*(1-_)),d.y+=Math.sin(Math.PI*g)*h*.16+Math.sin(Math.PI*h)*.12,a.push(d.x,d.y,d.z),o.push(e+g,h),l.copy(u[e%7]).lerp(u[(e+1)%7],g),l.lerp(new X(`#1a2a66`),(1-h)*.55),s.push(l.r,l.g,l.b),n<12&&m<10){let e=t+n*11+m;c.push(e,e+1,e+10+1,e+1,e+10+2,e+10+1)}}}let m=new ro;return m.setAttribute(`position`,new Z(a,3)),m.setAttribute(`uv`,new Z(o,2)),m.setAttribute(`color`,new Z(s,3)),m.setIndex(c),m.computeVertexNormals(),m}var i3=.055,a3=`#241640`,o3=`#33205a`,s3=`#ffdccb`,c3=[`#b78cff`,`#c79bf6`,`#dd8fe6`,`#ff86cf`],l3=`#ff6fc0`,u3=`#6fe6ff`,d3=`#fff2fa`,f3=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(e=>{let t=[e[1],e[2],e[0]],n=[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];return{n:e,q:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].map(([r,i])=>e.map((e,a)=>(e+r*t[a]+i*n[a])/2))}}),p3=[6,5,6,5,6,4,0],m3=(()=>{let e=document.createElement(`canvas`);e.width=40,e.height=40;let t=e.getContext(`2d`),n=new al(e);n.colorSpace=st,n.magFilter=n.minFilter=iu,n.generateMipmaps=!1;let r=(e,t)=>{let n=Math.floor(e/4)-5,r=9-Math.floor(t/4),i=n<0?-1-n:n;return e>=0&&t>=0&&e<40&&t<40&&i<5&&r<p3[i]+3&&!(r===0&&i>3)},i=(e,t,n,r)=>{let i=[];for(let a=0;a<40;a++)for(let o=0;o<40;o++){let s=Math.hypot((o+.5-e)/n,(a+.5-t)/r);s<1&&i.push([o,a,.85*(1-s*s*.75)])}return i},a=(e,t,n,r,i)=>{let a=[];for(let o=t;o<=r;o++)for(let t=e;t<=n;t++)a.push([t,o,i]);return a},o={blush:{at:[34,29.5],near:8,px:i(34.2,29.6,5.6,3.2)},shadow:{at:[33.5,13],near:11,px:[...a(27,5,39,7,.75),...a(27,8,39,9,.95),...a(26,9,27,13,.55)]},liner:{at:[33.5,16],near:11,px:[...a(28,10,39,11,1),...a(28,24,38,24,1),...a(26,11,27,11,1),...a(39,22,39,23,1)]},glitter:{at:[33.5,20],near:14,px:[[30,26],[33,28],[36,26],[38,29],[35,30],[28,28],[31,30],[29,7],[37,6],[26,12]].map(([e,t],n)=>[e,t,1,n])}},s=[{kind:`lipstick`,at:[20,34],near:8,px:a(16,32,23,35,1)}];for(let[e,t]of Object.entries(o))s.push({kind:e,...t},{kind:e,near:t.near,at:[40-t.at[0],t.at[1]],px:t.px.map(([e,t,...n])=>[39-e,t,...n])});for(let e of s)e.px=e.px.filter(([e,t])=>r(e,t)),e.c=null,e.k=0;let c=[`blush`,`shadow`,`liner`,`lipstick`,`glitter`].flatMap(e=>s.filter(t=>t.kind===e));function l(){t.clearRect(0,0,40,40);for(let e of c)if(e.k>0)for(let[n,r,i,a]of e.px)e.kind===`glitter`&&a/e.px.length>e.k||(t.globalAlpha=i*(e.kind===`glitter`?1:e.k),t.fillStyle=e.kind===`glitter`?[`#fff6c8`,`#ffe08a`,`#ffffff`][a%3]:e.c,t.fillRect(n,r,1,1));s[0].k>.6&&(t.globalAlpha=.5,t.fillStyle=`#ffffff`,t.fillRect(21,34,2,1),t.globalAlpha=.25,t.fillStyle=`#3a0a28`,t.fillRect(16,33,8,1)),t.globalAlpha=1,n.needsUpdate=!0}try{localStorage.removeItem(`makeup`);let e=JSON.parse(localStorage.getItem(`makeup2`));Array.isArray(e)&&e.forEach(([e,t],n)=>{s[n]&&/^#[0-9a-f]{6}$/i.test(e)&&t>0&&(s[n].c=e,s[n].k=Math.min(1,+t))}),l()}catch{}let u=(e,t)=>Math.hypot(e.at[0]-t.x,e.at[1]-t.y)-e.near;return{w:40,h:40,canvas:e,texture:n,places:s,touch(e,t){if(e.kind===`wipe`){let e=s.filter(e=>e.k>0&&u(e,t)<0).sort((e,n)=>u(e,t)-u(n,t));if(!e.length)return!1;for(let t of e)t.k=Math.max(0,t.k-.25);return l(),!0}let n=s.filter(n=>n.kind===e.kind&&u(n,t)<0).sort((e,n)=>u(e,t)-u(n,t))[0];return!n||(n.c!==e.c&&(n.c=e.c,n.k=0),n.k>=1)?!1:(n.k=Math.min(1,n.k+(n.k?.12:.5)),l(),!0)},save(){try{localStorage.setItem(`makeup2`,JSON.stringify(s.map(e=>[e.c,e.k])))}catch{}}}})();function h3(e){let t={solid:new of({uniforms:{uNight:e},vertexColors:!0,vertexShader:`varying vec3 vC,vN,vV; void main(){ vC=color; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vV=cameraPosition-w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vC,vN,vV; uniform float uNight; void main(){ vec3 n=normalize(vN); float l=dot(n,normalize(vec3(-.45,.75,.5))); vec3 o=vC*mix(mix(vec3(.66,.58,.82),vec3(.50,.42,.82),uNight),vec3(1.04,1.,1.04),smoothstep(-.5,.75,l)); float rim=1.-clamp(dot(n,normalize(vV)),0.,1.); o+=mix(vec3(1.,.3,.8),vec3(.25,.8,1.),step(0.,n.x))*rim*rim*rim*uNight*.4; gl_FragColor=vec4(o,1.);
#include <colorspace_fragment>
}`}),glow:new ls({vertexColors:!0,color:new X(1.3,1.3,1.3)}),sheer:new ls({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1,blending:2})},n=(e,n,r,i,[a,o,s,c,l,u],d)=>{let f=new ti;f.position.set(n,r,i),e.add(f);let p=new Map,m={},h=new X;for(let e=a;e<c;e++)for(let t=o;t<l;t++)for(let n=s;n<u;n++){let r=d(e,t,n);r&&p.set(e+`,`+t+`,`+n,r)}for(let[e,t]of p){let[n,r,i]=e.split(`,`).map(Number),a=t[0]===`!`?`glow`:t[0]===`~`?`sheer`:`solid`,o=m[a]??={p:[],n:[],c:[]};h.set(a===`solid`?t:t.slice(1)),a===`solid`&&h.multiplyScalar(1-((n*73^r*151^i*283)&7)*.011);for(let e of f3){let t=p.get(n+e.n[0]+`,`+(r+e.n[1])+`,`+(i+e.n[2]));if(!(t&&t[0]!==`~`))for(let t of e.q)o.p.push((n+.5+t[0])*i3,(r+.5+t[1])*i3,(i+.5+t[2])*i3),o.n.push(...e.n),o.c.push(h.r,h.g,h.b)}}for(let e in m){let n=new ro;for(let[t,r]of[[`position`,`p`],[`normal`,`n`],[`color`,`c`]])n.setAttribute(t,new Z(m[e][r],3));let r=new Q(n,t[e]);r.frustumCulled=!1,e===`sheer`&&(r.renderOrder=4),f.add(r)}return f},r=e=>e+.5,i=e=>e<0?-1-e:e,a=new ti,o=n(a,0,.98,0,[-9,-5,-8,9,3,8],(e,t,n)=>{let a=Math.max(Math.abs(r(e)),Math.abs(r(n))*1.12),o=3.6+(2-t)*.55;if(!(a>o||t<0&&a<o-1.7))return t===2?d3:t===-5?`!`+u3:(i(e)+i(n))%3?`#ff9ed6`:`#ff78c4`}),s=n(o,0,.13,0,[-14,0,-6,14,10,5],(e,t,n)=>{let r=i(e);if(n<-3){let e=[`...000...`,`..00000..`,`.0000000.`,`00000000.`,`.00000...`,`..000....`,`...0.....`][8-t];return n===-5&&r>1&&r<11&&e?.[r-2]===`0`?r%3?`~#ff8fd6`:`~#8fdcff`:void 0}if(!(r>=(t<2?3:4)||n<-3||n>2||t>7&&r>2)){if(t>8)return r<2&&n>-2&&n<2?s3:void 0;if(t===8)return d3;if(n===2){if(t===7&&r===0)return`!`+u3;if(t===7&&r<3||t===6&&r>0&&r<3)return l3;if(r===0)return`!`+l3}return t===0?`!`+l3:t%3?a3:o3}}),c=n(s,0,.56,0,[-9,0,-7,9,18,7],(e,t,n)=>{let r=i(e);if(r===7&&t>3&&t<9&&n>-3&&n<3)return n===0&&t===6?`!`+u3:d3;if(r===8&&t>4&&t<8&&n>-2&&n<2)return`!`+u3;if(n===-1||n===0){if(r===7&&t<12&&t>3||t===13&&r<6||t===12&&r===6)return d3;let e=t-13;if(e>0&&e<5&&r>=2+Math.floor(e/2)&&r<=6-Math.ceil(e/2))return n===0&&r===4&&e<4?`!`+l3:d3}if(r>6||t>12||n<-6||n>5||(r>5)+(t>11||t<1)+(n>4||n<-5)>1||t===0&&(r>3||n<-2))return;let a=c3[t>9||(e*7+t*3)%5?0:1];return n===5?t>=p3[r]+3?t===11&&r<3?`#d9bcff`:a:r===5?a:s3:r>4||t>9||n<1?a:s3}),l={open:[`.AAA`,`.WPA`,`.WPP`,`.PPP`,`.QQ.`],shut:[`....`,`....`,`....`,`A..A`,`.AA.`]},u={A:`#2a1140`,W:`#ffffff`,P:`#7a35e8`,Q:`#ff86d8`},d=(e,t)=>n(c,0,0,.004,[-7,0,5,7,9,6],(n,r)=>{let a=i(n),o=e[7-r];if(a>0&&a<5&&o){let e=u[o[a-1]];if(e)return e}if(r===2&&a>2&&a<5)return`#ffa3b8`;if(t&&r===1&&a<1)return`#d0527c`}),f=d(l.open,!0),p=d(l.shut,!0);p.visible=!1;let m=new Q(new yd(10*i3,10*i3),new of({uniforms:{uNight:e,uMap:{value:m3.texture}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D uMap; uniform float uNight; void main(){ vec4 c=texture2D(uMap,v); if(c.a<.02) discard; gl_FragColor=vec4(c.rgb*mix(1.,.86,uNight),c.a);
#include <colorspace_fragment>
}`}));m.position.set(0,5*i3,.34400000000000003),m.frustumCulled=!1,c.add(m);let h=(e,t)=>{let n=9,r=0;for(let i=0;i<e.length-1;i++){let[a,o]=[e[i],e[i+1]],s=o.map((e,t)=>e-a[t]),c=rn.clamp(t.reduce((e,t,n)=>e+(t-a[n])*s[n],0)/s.reduce((e,t)=>e+t*t,0),0,1),l=Math.hypot(...t.map((e,t)=>e-a[t]-s[t]*c));l<n&&(n=l,r=(i+c)/(e.length-1))}return[n,r]},g=[-1,1].map(e=>n(c,e*.33,.52,-.1,[-12,-25,-7,12,4,5],(t,n,i)=>{let a=[r(t)*e,r(n),r(i)];if(Math.abs(a[0]-1)<2&&Math.abs(a[1])<1&&Math.abs(a[2])<2)return`!`+u3;let[o,s]=h([[1,0,0],[4.5,-1,-1],[6.5,-7,-2],[6,-14,-2],[8,-22,-3]],a);if(o>2.7*(1-s*s*.8))return;let c=(t+n+i&1)*.12;return c3[Math.min(3,Math.floor((s+c)*4))]})),_=[-1,1].map(e=>{let t=n(s,e*.275,.39,0,[-2,-5,-2,2,2,2],(e,t,n)=>t===-3?`!`+l3:t>0&&(e===-2||e===1)&&(n===-2||n===1)?void 0:a3);return{up:t,low:n(t,0,-.28,0,[-2,-7,-2,2,0,2],(e,t,n)=>t>-5?t===-4?`!`+u3:o3:e>-2&&n>-2?s3:void 0)}}),v=[-1,1].map(e=>{let t=n(o,e*.12,-.04,0,[-2,-8,-2,2,0,2],(e,t)=>t>-5?s3:t===-5?`!`+l3:a3);return{up:t,low:n(t,0,-.43,0,[-2,-10,-2,2,0,4],(e,t,n)=>{if(t===-10)return`!`+l3;if(t<-7)return`#f3e4f6`;if(!(n>1))return t<-4?d3:t===-4?`!`+u3:a3})}});a.scale.setScalar(1.18);let y=0,b=2,x={},S={x:0,z:0,vx:0,vz:0},C=new J,w=new J,T=new an;return{root:a,face:m,pose(e,t,n,r=0,i=0){y+=e*(5+r*8.5);let l=Math.sin(y),u=Math.cos(y),d=n===`walk`?r:0,m=Math.sin(t*1.9)*.03,h=n===`ride`?{hy:0,lean:.2+i*.25,head:-.14,ll:-1.18,rl:-1.18,lz:-.5,rz:.5,lk:1.35,rk:1.35,la:-.95-m,ra:-.95-m,az:.16,le:-.35,re:-.35}:n===`jump`?{hy:0,lean:.1,head:-.1,ll:-1,rl:.35,lz:-.05,rz:.05,lk:1.4,rk:.7,la:-2.4,ra:-2.1,az:.65,le:-.3,re:-.3}:{hy:Math.abs(u)*.075*d-.02*d,lean:.17*d+m*.5,head:-.1*d+m,ll:l*.95*d,rl:-l*.95*d,lz:-.03,rz:.03,lk:.12+Math.max(0,-u)*1.35*d,rk:.12+Math.max(0,u)*1.35*d,la:-l*.95*d+.05,ra:l*.95*d+.05,az:.16+.06*d+m,le:-.25-1.05*d,re:-.25-1.05*d},E=1-Math.exp(-e*(n===`walk`&&d>.2?26:11));for(let e in h)x[e]=(x[e]??h[e])+(h[e]-(x[e]??h[e]))*E;o.position.y=.98+x.hy,s.rotation.x=x.lean,s.rotation.y=l*.12*d,o.rotation.y=-l*.1*d,c.rotation.x=x.head-x.lean*.6,c.rotation.y=n===`walk`&&!d?Math.sin(t*.6)*.22:0,c.rotation.z=n===`still`?0:Math.sin(t*.8)*.035,v[0].up.rotation.set(x.ll,0,x.lz),v[1].up.rotation.set(x.rl,0,x.rz),v[0].low.rotation.x=x.lk,v[1].low.rotation.x=x.rk,_[0].up.rotation.set(x.la,0,-x.az),_[1].up.rotation.set(x.ra,0,x.az),_[0].low.rotation.x=x.le,_[1].low.rotation.x=x.re,a.getWorldPosition(w);let D=w.clone().sub(C).divideScalar(Math.max(e,.008));C.copy(w),D.length()>80&&D.set(0,0,0),D.applyQuaternion(a.getWorldQuaternion(T).invert());let O=rn.clamp(D.z*.055,-.4,1.15)-D.y*.02,k=rn.clamp(-D.x*.05,-.6,.6);S.vx+=((O-S.x)*60-S.vx*7)*e,S.vz+=((k-S.z)*60-S.vz*7)*e,S.x+=S.vx*e,S.z+=S.vz*e,g.forEach((e,n)=>e.rotation.set(S.x+Math.sin(t*2.2+n)*.05+(d?l*.08:0),0,S.z+(n?1:-1)*(.05+Math.max(0,S.x)*.25))),b-=e,p.visible=b<.12,f.visible=!p.visible,b<0&&(b=1.8+t*7.3%3)}}}var g3=e=>440*2**((e-69)/12),_3=[{title:`pastel_rain.mp4`,bpm:74,chords:[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],scale:[72,74,76,79,81,84],lead:`triangle`,drums:1,seed:3},{title:`sofa_cloud.mp4`,bpm:86,chords:[[57,61,64,68],[54,57,61,64],[50,54,57,61],[52,56,59,62]],scale:[73,76,78,81,83,85],lead:`sine`,drums:1,seed:8},{title:`moon_box.mp4`,bpm:62,chords:[[50,57,61,66],[47,54,57,62],[55,59,62,66],[57,61,64,67]],scale:[74,76,78,81,83,86],lead:`sine`,drums:0,seed:21},{title:`pixel_candy.mp4`,bpm:118,chords:[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]],scale:[72,76,79,81,84,88],lead:`square`,drums:1,seed:33,busy:.4},{title:`neon_sea.mp4`,bpm:98,chords:[[57,60,64,71],[53,57,60,67],[48,55,60,64],[55,59,62,69]],scale:[69,72,74,76,79,81],lead:`sawtooth`,drums:1,seed:47,busy:.55}],v3=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},y3,b3,x3,S3,C3,w3={get music(){return C3},playMusic(){this.on||this.toggle(),(C3??=function(e,t){let n=function(e,t){let n=e.createGain(),r=e.createBiquadFilter(),i=e.createAnalyser();n.gain.value=0,r.type=`lowpass`,r.frequency.value=2600,n.connect(r).connect(i).connect(t),i.fftSize=64;let a=new Uint8Array(i.frequencyBinCount),o=e.createBuffer(1,e.sampleRate,e.sampleRate),s=o.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=Math.random()*2-1;let c=0,l=0,u=0,d=0,f=(t,r,i,a,o,s=.012)=>{let c=e.createOscillator(),l=e.createGain();c.type=t,c.frequency.value=g3(r),c.detune.value=Math.sin(i*2)*6,l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(o,i+s),l.gain.exponentialRampToValueAtTime(1e-4,i+a),c.connect(l).connect(n),c.start(i),c.stop(i+a+.05)},p=(t,r,i,a,s=`highpass`)=>{let c=e.createBufferSource(),l=e.createBiquadFilter(),u=e.createGain();c.buffer=o,l.type=s,l.frequency.value=a,u.gain.setValueAtTime(i,t),u.gain.exponentialRampToValueAtTime(1e-4,t+r),c.connect(l).connect(u).connect(n),c.start(t,Math.random()*.8),c.stop(t+r+.02)},m=t=>{let r=e.createOscillator(),i=e.createGain();r.frequency.setValueAtTime(120,t),r.frequency.exponentialRampToValueAtTime(42,t+.12),i.gain.setValueAtTime(.5,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.24),r.connect(i).connect(n),r.start(t),r.stop(t+.3)};function h(e){let t=_3[c],n=l%16,r=Math.floor(l/16),i=t.chords[r%4],a=60/t.bpm;n===0&&(i.forEach((t,n)=>f(`triangle`,t,e+n*.02,a*3.6,.09,.03)),f(`sine`,i[0]-12,e,a*1.8,.24,.02)),n===10&&(i.slice(1).forEach(t=>f(`sine`,t+12,e,a*1.4,.05)),f(`sine`,i[0]-12,e,a,.16,.02));let o=r%2*16+n+Math.floor(r/4)%3*64;n%2==0&&v3(o+t.seed)>(t.busy??(t.drums?.62:.45))&&f(t.lead,t.scale[Math.floor(v3(o*3+t.seed)*t.scale.length)],e,a*(t.drums?.9:1.9),t.lead===`square`||t.lead===`sawtooth`?.035:.085),t.drums&&((n===0||n===7||n===10)&&m(e),(n===4||n===12)&&p(e,.16,.13,1500,`bandpass`),n%2==0&&p(e,.05,n%4?.05:.028,7e3)),Math.random()<.25&&p(e+Math.random()*.1,.012,.035,3e3)}function g(){let t=60/_3[c].bpm/4;for(u<e.currentTime&&(u=e.currentTime+.05);u<e.currentTime+.35;)h(u+(l%2?t*.22:0)),u+=t,++l>=512&&(l=0,c=(c+1)%_3.length)}return{get playing(){return!!d},get song(){return c},get count(){return _3.length},get title(){return _3[c].title},get at(){return l%512/512},start(){d||=(l=0,u=0,n.gain.setTargetAtTime(.9,e.currentTime,.25),g(),setInterval(g,90))},stop(){clearInterval(d),d=0,n.gain.setTargetAtTime(0,e.currentTime,.25)},skip(e){c=(c+e+_3.length)%_3.length,l=0},levels(){return i.getByteFrequencyData(a),a}}}(e,t),r=yy.length+n.count,i=new Uint8Array(32),a=0,o=!1,s=!1,c=null,l=!1,u=0,d=0,f=0,p=document.createElement(`div`);p.id=`tube`,p.className=`song`,p.hidden=!0,p.innerHTML=`<section aria-label="Now playing"><header><span></span><button class="pill icon" aria-label="Stop the music"><svg viewBox="0 0 24 24"><path class="wave" d="M6 6l12 12M18 6L6 18"/></svg></button></header><div></div></section>`,document.body.append(p);let m=p.querySelector(`section > div`),h=()=>yy[a],g=e=>c?.contentWindow?.postMessage(JSON.stringify({id:1,channel:`widget`,...e}),`https://www.youtube-nocookie.com`),_=e=>g({event:`command`,func:e,args:[]});function v(){clearInterval(f),m.replaceChildren(),c=null,l=!1,u=d=0,p.hidden=!0}function y(){let e=h();v(),p.hidden=!1,p.querySelector(`span`).textContent=`${e.artist} - ${e.title}`,c=document.createElement(`iframe`),c.title=`${e.artist} - ${e.title}`,c.allow=`autoplay; encrypted-media; picture-in-picture`,c.referrerPolicy=`strict-origin-when-cross-origin`,c.src=`https://www.youtube-nocookie.com/embed/${e.youtube}?${new URLSearchParams({autoplay:1,start:e.start??0,playsinline:1,rel:0,enablejsapi:1,origin:location.origin})}`,m.replaceChildren(c),f=setInterval(()=>l?clearInterval(f):g({event:`listening`}),400)}addEventListener(`message`,e=>{if(!c||e.source!==c.contentWindow||e.origin!==`https://www.youtube-nocookie.com`)return;let t;try{t=JSON.parse(e.data)}catch{return}l=!0;let n=t.info;n&&typeof n==`object`&&(n.currentTime!==void 0&&(u=n.currentTime),n.duration&&(d=n.duration),n.playerState===1?o=!0:n.playerState===2&&!s?o=!1:n.playerState===0&&(a=(a+1)%r,b()))});function b(){o=!0,s=!1,h()?(n.stop(),y()):(v(),n.skip(a-yy.length-n.song),n.start())}let x={get playing(){return h()?o:n.playing},get song(){return h()?a:yy.length+n.song},count:r,get title(){return h()?h().file:n.title},get artist(){return h()?.artist??``},get at(){return h()?d?u/d:0:n.at},start(){(!this.playing||s)&&(h()&&c&&l?(o=!0,s=!1,p.hidden=!1,_(`playVideo`)):b())},stop(){o=s=!1,n.stop(),c&&l?(_(`pauseVideo`),p.hidden=!0):v()},skip(e){let t=this.playing;n.stop(),a=(this.song+e+r)%r,v(),t?b():h()||n.skip(a-yy.length-n.song)},hush(e){h()&&o&&e!==s&&(s=e,l?_(e?`pauseVideo`:`playVideo`):e?v():y(),p.hidden=e)},levels(){if(!h())return n.levels();let e=performance.now()/1e3,t=Math.exp(-(e*2%1)*3.2);for(let n=0;n<32;n++)i[n]=255*Math.min(1,Math.max(.06,(.25+t*.65*(1-n/22)+Math.sin(e*(3.1+n*.73)+n*2.1)*.2)*(1-n/30)));return i},closed:()=>{}};return p.querySelector(`button`).onclick=()=>{x.stop(),x.closed()},x}(y3,b3)).start()},musicKey(e){if(e===`play`&&C3?.playing&&this.on)return C3.stop();C3&&e!==`play`&&C3.skip(e===`next`?1:-1),this.playMusic()},on:!1,toggle(){if(!y3){y3=new AudioContext,(b3=y3.createGain()).connect(y3.destination),x3=y3.createOscillator(),x3.type=`triangle`,S3=y3.createGain(),S3.gain.value=0;let e=y3.createBiquadFilter();e.type=`lowpass`,e.frequency.value=340,x3.connect(e).connect(S3).connect(b3),x3.start()}return y3.resume(),this.on=!this.on,b3.gain.setTargetAtTime(this.on?.5:0,y3.currentTime,.05),C3?.hush(!this.on),this.on&&this.chime(),this.on},drive(e){this.on&&(x3.frequency.setTargetAtTime(46+Math.abs(e)*6,y3.currentTime,.08),S3.gain.setTargetAtTime(.05+Math.min(.13,Math.abs(e)*.012),y3.currentTime,.1))},tone(e,t,n,r,i,a=0){if(!this.on)return;let o=y3.currentTime+a,s=y3.createOscillator(),c=y3.createGain();s.type=e,s.frequency.setValueAtTime(t,o),s.frequency.exponentialRampToValueAtTime(n,o+r),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+r),s.connect(c).connect(b3),s.start(o),s.stop(o+r+.05)},roar(){if(!this.on)return;let e=y3.currentTime,t=y3.createGain(),n=y3.createBiquadFilter();n.type=`lowpass`,n.Q.value=5,n.frequency.setValueAtTime(300,e),n.frequency.linearRampToValueAtTime(1500,e+.25),n.frequency.linearRampToValueAtTime(220,e+1.1),t.gain.setValueAtTime(1e-4,e),t.gain.linearRampToValueAtTime(.3,e+.12),t.gain.exponentialRampToValueAtTime(1e-4,e+1.15),n.connect(t).connect(b3);for(let t of[92,95,188]){let r=y3.createOscillator();r.type=`sawtooth`,r.frequency.setValueAtTime(t,e),r.frequency.linearRampToValueAtTime(t*1.6,e+.25),r.frequency.linearRampToValueAtTime(t*.7,e+1.1),r.connect(n),r.start(e),r.stop(e+1.2)}},hop(){this.tone(`triangle`,420,980,.28,.2),this.tone(`sine`,840,1700,.3,.08,.05)},star(){[784,988,1175,1568].forEach((e,t)=>this.tone(`sine`,e,e,.45,.14,t*.06))},bump(e){this.tone(`sine`,150,48,.18,Math.min(.5,e*.05))},chime(){[523,659,784].forEach((e,t)=>this.tone(`sine`,e,e,.5,.14,t*.08))},splash(){this.tone(`sine`,420,70,.5,.35),this.tone(`triangle`,900,160,.35,.12,.05)}},T3=Math.PI/2,E3=[...[`#e8457c`,`#ff7d8e`,`#b04a9a`,`#ff9d7a`].map(e=>({kind:`lipstick`,c:e})),...[`#ff7da6`,`#ff9d72`].map(e=>({kind:`blush`,c:e})),...[`#a98bff`,`#5fb4ff`,`#5fd6a8`,`#ff86cc`].map(e=>({kind:`shadow`,c:e})),{kind:`liner`,c:`#33205a`},{kind:`glitter`,c:`#ffe08a`},{kind:`wipe`,c:`#ffffff`}],e6=[2.3,1.98,1.66,1.34,.85,.27,-.3,-.66,-1.02,-1.38,-1.75,-2.1,-2.5];function t6(e,t,{x:n,y:r,z:i,mirror:a}){let o=0,s=E3.map((a,o)=>{let s=new h2;if(a.kind===`lipstick`&&(s.cyl(.095,.095,.24,[`#cfe0ff`,`#fff0c4`,`#d9ccff`,`#c6efdc`][o],0,0,0,{mat:`gloss`,seg:18}),s.cyl(.075,.075,.1,`#ffe6b0`,0,.24,0,{mat:`metal`,seg:18}),s.cyl(.03,.062,.2,a.c,0,.34,0,{mat:`gloss`,seg:18})),a.kind===`blush`&&(s.cyl(.27,.27,.09,o%2?`#d9ccff`:`#c6efdc`,0,0,0,{mat:`gloss`}),s.cyl(.21,.21,.02,a.c,0,.085,0,{mat:`matte`})),a.kind===`shadow`&&(s.box(.5,.07,.36,`#fff8ef`,0,0,0,{round:.02}),s.box(.36,.03,.27,a.c,0,.06,0,{mat:`matte`,round:.01})),a.kind===`liner`&&(s.cyl(.13,.13,.12,`#ffd9c8`,0,0,0,{seg:18}),s.cyl(.04,.04,.5,`#6b4fa8`,0,.1,0,{seg:10}),s.cyl(.004,.04,.12,a.c,0,.6,0,{seg:10})),a.kind===`glitter`&&(s.cyl(.15,.15,.26,`#ffe9a8`,0,0,0,{mat:`soft`,seg:20}),s.cyl(.16,.16,.09,`#cfe0ff`,0,.26,0,{mat:`gloss`,seg:20})),a.kind===`wipe`)for(let e=0;e<4;e++)s.cyl(.19,.19,.05,`#ffffff`,0,e*.055,0,{mat:`cloth`,seg:24});let c=s.build();return c.position.set(n,r,i+e6[o]),c.add(Object.assign(new Q(new ll(.62,.8,.33)),{visible:!1})),e.add(t(c,`tool:`+o)),c}),c=new Q(new Cd(.2,.03,8,28).rotateX(T3),new ls({color:`#ff8fc4`}));e.add(c);let l=new wn(512,512,{type:g,samples:4}),u=new ui,d=new tm(25,1,.1,20),f=document.createElement(`canvas`);f.width=f.height=64;{let e=f.getContext(`2d`),t=e.createLinearGradient(0,0,64,64);t.addColorStop(0,`#d3f0e2`),t.addColorStop(.5,`#e6dcfb`),t.addColorStop(1,`#cfe4fb`),e.fillStyle=t,e.fillRect(0,0,64,64),u.background=new al(f),u.background.colorSpace=st}let p=h3({value:0});u.add(p.root);let m=document.createElement(`canvas`);m.width=m3.w*4,m.height=m3.h*4;let h=m.getContext(`2d`),_=new al(m);_.colorSpace=st;let v=new Q(p.face.geometry,new ls({map:_,transparent:!0,depthWrite:!1}));v.position.copy(p.face.position),v.position.z+=.01,v.renderOrder=5,p.face.parent.add(v);let y=()=>{h.clearRect(0,0,m.width,m.height),h.fillStyle=`#7d5cf0`;for(let e of m3.places){if(e.kind!==E3[o].kind||e.k>=1)continue;let t=e.px.map(([e])=>e),n=e.px.map(([,e])=>e),r=Math.min(...t)-.7,i=Math.max(...t)+1.7,a=Math.min(...n)-.7,s=Math.max(...n)+1.7,c=(i-r)/2,l=(s-a)/2;for(let e=0;e<22;e++){let t=e/22*Math.PI*2,n=e=>Math.sign(e)*Math.abs(e)**.55;h.fillRect((r+c+n(Math.cos(t))*c)*4-1.5,(a+l+n(Math.sin(t))*l)*4-1.5,3,3)}}_.needsUpdate=!0};d.position.set(0,2.36,3.35),d.lookAt(0,2.36,0),d.updateMatrixWorld();let b=new Q(new ul(1.5,56),new ls({map:l.texture}));l.texture.wrapS=_l,l.texture.repeat.x=-1,l.texture.offset.x=1,b.position.copy(a),b.rotation.y=T3,b.updateMatrixWorld(),e.add(t(b,`mirror`));let x=new h2;x.cyl(.035,.05,.8,`#d9ccff`,0,.2,0,{mat:`gloss`,seg:12}),x.cyl(.055,.055,.12,`#ffe6b0`,0,.1,0,{mat:`metal`,seg:12});let S=x.build(),C=new Q(new Sd(.075,14,10).scale(1,1.4,1),new ls);S.add(C),S.rotation.set(.5,0,-.75),S.visible=!1,e.add(S);let w=new eh,T=new q,E=!1,D=0;return C.material.color.set(E3[0].c),y(),{choose:e=>{o=e,y(),C.material.color.set(E3[e].c),w3.tone(`sine`,660+e*30,900+e*30,.12,.08)},get tool(){return o},face(e){T.set(1-e.x*2,e.y*2-1),p.root.updateMatrixWorld(!0),w.setFromCamera(T,d);let t=w.intersectObject(p.face)[0];return t?{x:t.uv.x*m3.w,y:(1-t.uv.y)*m3.h}:null},hover(e){S.visible=!!e,e&&(S.position.copy(e).x+=.12)},stroke(e){let t=this.face(e);t&&m3.touch(E3[o],t)&&(E=!0,y(),D<=0&&(D=.1,w3.tone(`sine`,1200+Math.random()*300,900,.06,.03)))},lift(){E&&m3.save(),E=!1},step(e,t,a,f){D-=t,v.visible=f,v.material.opacity=.55+Math.sin(a*4)*.3,s.forEach((e,t)=>{e.position.y+=(r+(f&&t===o?.16:0)-e.position.y)*.2}),c.visible=f,c.position.set(n,r+.03,i+e6[o]),f||(S.visible=!1),p.pose(t,a,`still`),e.setRenderTarget(l),e.render(u,d),e.setRenderTarget(null)}}}var n6=`Consolas, "Cascadia Code Variable", monospace`,r6=[`#ffb3d6`,`#cdb8ff`,`#a8dcff`,`#b8f0d4`],i6=[[`00100100`,`01111110`,`11011011`,`11111111`,`01011010`,`10000001`],[`00100100`,`01111110`,`11011011`,`11111111`,`01011010`,`01000010`]],a6=[`0001000`,`0011100`,`1111111`,`1101011`],o6=[`01010`,`11111`,`01110`,`00100`],s6={p:`#ff8fc4`,q:`#ffc6e0`,y:`#ffd76e`,w:`#ffffff`,l:`#b79bff`,d:`#6b4fa8`,g:`#8fd9b0`,b:`#8fc9ff`,r:`#ff6f91`,k:`#3a2358`},c6={heart:[`.pp..pp.`,`pqqppppp`,`pqpppppp`,`pppppppp`,`.pppppp.`,`..pppp..`,`...pp...`,`........`],cat:[`l......l`,`ll....ll`,`llllllll`,`lkllllkl`,`llllllll`,`lqlkklql`,`.llllll.`,`........`],cherry:[`....gg..`,`...g.g..`,`..g...g.`,`.rr..rr.`,`rwrrrwrr`,`rrrrrrrr`,`.rr..rr.`,`........`],moon:[`..yyy...`,`.yyy....`,`yyy.....`,`yyy.....`,`yyyy...y`,`.yyyyyy.`,`..yyyy..`,`........`],gem:[`.bbbbbb.`,`bwwbbbbb`,`bwbbbbdb`,`.bbbbdb.`,`..bbdb..`,`...bb...`,`........`,`........`],bow:[`p......p`,`ppp..ppp`,`pqpyypqp`,`ppppyppp`,`ppp..ppp`,`p......p`,`........`,`........`]},l6=Object.keys(c6),u6={heart:200,cat:120,gem:90,bow:70,moon:60,cherry:50},d6=1280,f6=`Consolas, "Cascadia Code Variable", monospace`,p6=innerWidth<innerHeight*.9?{x:335,y:60,w:610,h:570}:{x:190,y:60,w:1010,h:570},m6=[[0,[`Escape`,`Digit1`,`Digit2`,`Digit3`,`Digit4`,`Digit5`,`Digit6`,`Digit7`,`Digit8`,`Digit9`,`Digit0`,`Minus`,`Equal`,`Backquote`,`Backspace`],`esc 1 2 3 4 5 6 7 8 9 0 - = ? del`],[.08,[`Tab`,`KeyQ`,`KeyW`,`KeyE`,`KeyR`,`KeyT`,`KeyY`,`KeyU`,`KeyI`,`KeyO`,`KeyP`,`BracketLeft`,`BracketRight`,`Backslash`],`tab q w e r t y u i o p ( ) !`],[.12,[`CapsLock`,`KeyA`,`KeyS`,`KeyD`,`KeyF`,`KeyG`,`KeyH`,`KeyJ`,`KeyK`,`KeyL`,`Semicolon`,`Quote`,`Enter`],`caps a s d f g h j k l ; " enter`],[.18,[`ShiftLeft`,`KeyZ`,`KeyX`,`KeyC`,`KeyV`,`KeyB`,`KeyN`,`KeyM`,`Comma`,`Period`,`Slash`,`ShiftRight`],`shift z x c v b n m , . / shift`]],h6=[[`#c9dcff`,`#e3d6ff`,`#ffe0ea`],[`#ffc9a8`,`#ff9fc4`,`#8f7be0`],[`#1c2a6a`,`#3f4fb0`,`#8f7be0`],[`#c4f5dc`,`#a9e2f5`,`#b8c4ff`],[`#ffe9a8`,`#ffc4d8`,`#ffd9f0`]],g6=[`#ffd3e6`,`#cfe4ff`,`#e0d4ff`,`#d2f3e2`],_6=[`#ff9dc4`,`#8fb8ff`,`#b594ff`,`#7fd8b0`],v6=e=>e*e*(3-2*e),y6=`14px Consolas, "Cascadia Code Variable", monospace`,b6={wuthering:{file:`wuthering-heights`,title:`Wuthering Heights`,by:`Emily Brontë`,year:1847,cover:`#6f86d8`,ink:`#5a70c4`,line:`he is more myself than i am`,mark:`he’s more myself than I am`,from:`Catherine, chapter IX`},frankenstein:{file:`frankenstein`,title:`Frankenstein`,by:`Mary Shelley`,year:1818,cover:`#a994d6`,ink:`#6a4f9a`,line:`Beware, for I am fearless and therefore powerful.`,mark:`Beware, for I am fearless and therefore powerful`,from:`the creature, chapter 20`},pride:{file:`pride-and-prejudice`,title:`Pride and Prejudice`,by:`Jane Austen`,year:1813,cover:`#7fc4a8`,ink:`#2f6a55`,line:`You must allow me to tell you how ardently I admire and love you.`,mark:`You must allow me to tell you how ardently I admire and love you`,from:`Mr. Darcy, chapter 34`},eyre:{file:`jane-eyre`,title:`Jane Eyre`,by:`Charlotte Brontë`,year:1847,cover:`#e889b4`,ink:`#a03a6e`,line:`I am no bird; and no net ensnares me.`,mark:`I am no bird; and no net ensnares me`,from:`Jane, chapter XXIII`}},x6=`Consolas, "Cascadia Code Variable", monospace`,S6=Math.PI/2,C6=e=>e*e*(3-2*e),w6=(e,t)=>e+Math.random()*(t-e),T6=e=>e[Math.floor(Math.random()*e.length)],E6=[`#ff8fc4`,`#ffb4d8`,`#c6a6ff`],eb=[`#e8709f`,`#cf7fb4`,`#f09cc0`,`#f3b4cf`,`#e48aae`],tb=[[`frankenstein`,`#fffaf4`,[`Frankenstein`]],[`pride`,`#d2f0e4`,[`Pride and`,`Prejudice`]],[`eyre`,`#f8bad6`,[`Jane Eyre`]]].map(([e,t,n])=>({...b6[e],id:e,c:t,title:n})),nb=(e,t,n)=>{let r=[``];for(let i of t.split(` `)){let t=(r[r.length-1]+` `+i).trim();e.measureText(t).width>n?r.push(i):r[r.length-1]=t}return r},rb=`Consolas, "Cascadia Code Variable", monospace`,ib=`#4f68c8`,ab=`#ffe9b4`,ob=e=>e*e*(3-2*e),sb={w:5.6,h:3.15,at:new J(0,5.35,-.9)},cb=`#fff4f9`,lb=`#fff8fb`,ub=`#e6cbe6`,db=[`#ffb4d8`,`#c6b6ff`,`#a9dcff`,`#b4efd4`],fb={h:0,s:0,l:0},pb=e=>e>90&&e<180?0:e>=180&&e<238?1:e>=238&&e<308?2:e>18&&e<=90?3:4,mb=[`#dc86ac`,`#e58fb3`,`#cf7ba6`,`#f0b3ca`,`#e96fa3`],hb=[`#5fdcc4`,`#4aa6f2`,`#9a80f2`,`#ffd9c2`,`#f6a5cb`],gb=[`#4dffd2`,`#4ec3ff`,`#a98bff`,`#ffe08a`,`#ff7fc0`],_b=new Set([`fff4f9`,`fff8fb`]);function vb(e,t){e.getHSL(fb,st);let{s:n,l:r}=fb,i=fb.h*360;return r<.74||i>30&&i<90&&r<.8?e:r>.955||n<.12?e.set(`#f6d3e0`):e.set(t===`lamp`?`#ff8fbd`:mb[pb(i)])}function yb(e,t){if(_b.has(e.getHexString()))return e.set(`#151b30`);e.getHSL(fb,st);let{s:n,l:r}=fb,i=fb.h*360;return r<.7||i>30&&i<90&&r<.8?e:t===`lamp`?e.set(gb[pb(i)]):r>.955||n<.12?e.set(t===`cloth`?`#efeaff`:`#1a2140`):n<.45&&r<.9?e.set(`#39456e`):e.set(hb[pb(i)])}function bb(e,t,n,r=!0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new al(i);return r&&(a.colorSpace=st),a.anisotropy=8,a}function xb(e,t,n,r){let i=y2(4),a=e.createLinearGradient(0,0,0,n);if((r?[`#4fb0f5`,`#8fd2fb`,`#c4ecff`,`#eefaff`]:[`#8f94e0`,`#cda6ec`,`#ffc0dc`,`#ffe6cf`]).forEach((e,t)=>a.addColorStop([0,.45,.75,1][t],e)),e.fillStyle=a,e.fillRect(0,0,t,n),r){e.fillStyle=`#fff6cf`,e.beginPath(),e.arc(t*.72,n*.2,46,0,7),e.fill();for(let[r,i,a]of[[.28,.24,1],[.62,.4,.8],[.2,.48,.6]])for(let[o,s,c]of[[-58,8,28],[-22,-8,40],[24,-2,34],[58,10,24]])e.fillStyle=`rgba(255,255,255,.92)`,e.beginPath(),e.arc(t*r+o*a,n*i+s*a,c*a,0,7),e.fill()}else for(let r=0;r<90;r++)e.fillStyle=`rgba(220,230,255,${i()*.7})`,e.fillRect(i()*t,i()*n*.5,1.5,1.5);for(let[a,o,s,c]of r?[[16,.62,`#b9dcf0`,.9],[11,.72,`#9cc8e4`,.9],[8,.84,`#84b2d8`,.9]]:[[16,.62,`#d9a9de`,.45],[11,.72,`#b48cd2`,.8],[8,.84,`#8a6fbd`,1]])for(let l=0;l<a;l++){let u=t/a+i()*26,d=l/a*t-8,f=n*(o-i()*.24);e.fillStyle=s,e.fillRect(d,f,u,n);for(let t=d+5;t<d+u-6;t+=8)for(let a=f+8;a<n;a+=11)i()<.36&&(e.fillStyle=r?`rgba(240,250,255,${c*i()})`:[`rgba(255,226,190,${c*i()})`,`rgba(170,200,255,${c*i()})`,`rgba(244,196,220,${c*i()})`][Math.floor(i()*3)],e.fillRect(t,a,4,5))}}var Sb=bb(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);for(let e=0;e<=8;e++)t.addColorStop(e/8,`rgba(255,255,255,${(1-e/8)**2.2})`);e.fillStyle=t,e.fillRect(0,0,128,128)}),Cb=[];function wb(e,t,n,r,[i,a,o],s=0,c=.5,l=0){let u=new Q(new yd(n,r),new ls({map:Sb,color:yb(new X(t),`lamp`).multiplyScalar(c*.4),blending:2,transparent:!0,depthWrite:!1}));return u.position.set(i,a,o),u.rotation.set(l,s,0,`YXZ`),e.add(u),Cb.push([u.material,u.material.color.clone()]),u}var Tb=e=>bb(512,640,(t,n,r)=>{let i=y2(e*7+3),a=t.createLinearGradient(0,0,n*.4,r);if([[`#d3c4ff`,`#f3cdf0`,`#ffdfe4`],[`#fdf0d2`,`#d2f2e2`,`#b2dcf5`],[`#ffdbe8`,`#e6d0ff`,`#bcd8ff`]][e].forEach((e,t)=>a.addColorStop(t/2,e)),t.fillStyle=a,t.fillRect(0,0,n,r),e===0){for(let e=0;e<160;e++)t.fillStyle=`rgba(220,235,255,${i()})`,t.fillRect(i()*n,i()*r,2,2);let e=t.createLinearGradient(120,180,380,420);e.addColorStop(0,`#fff3c4`),e.addColorStop(1,`#ff9fc8`),t.fillStyle=e,t.beginPath(),t.arc(256,300,120,0,7),t.fill(),t.strokeStyle=`#ffffff`,t.lineWidth=9,t.beginPath(),t.ellipse(256,300,215,46,-.35,-.25,Math.PI+.25),t.stroke()}if(e===1)for(let e=0;e<26;e++){t.strokeStyle=`hsla(${160+e*4},70%,${62+e*.6}%,.75)`,t.lineWidth=3,t.beginPath();for(let r=0;r<=n;r+=6)t.lineTo(r,190+e*15+Math.sin(r*.013+e*.22)*46*Math.sin(e*.12+.4));t.stroke()}if(e===2){let e=Array.from({length:34},()=>[40+i()*(n-80),50+i()*(r-100)]);t.lineWidth=2,e.forEach(([n,r],i)=>e.forEach(([e,a],o)=>{o>i&&Math.hypot(n-e,r-a)<125&&(t.strokeStyle=`rgba(150,120,220,.55)`,t.beginPath(),t.moveTo(n,r),t.lineTo(e,a),t.stroke())})),e.forEach(([e,n],r)=>{t.fillStyle=[`#ff9fc8`,`#8fb8ff`,`#b594ff`][r%3],t.beginPath(),t.arc(e,n,5+r%4*2.5,0,7),t.fill()})}});function Eb(e,t,n){let r=new h2,i={mat:`cloth`,seg:20};r.ball(.5,e,0,.48,0,{...i,s:[1,1,.9]}),r.ball(.3,t,0,.45,.27,{...i,s:[1,1.05,.7]}),r.ball(.47,e,0,1.22,.05,{...i,s:[1.1,.95,.95]}),r.ball(.2,t,0,1.12,.42,{...i,s:[1.15,.8,.7]});for(let a of[-1,1])r.ball(.2,e,a*.3,.16,.42,{...i,s:[.9,.8,1.3]}),r.ball(.11,t,a*.3,.16,.65,{...i,s:[1,1,.5]}),r.ball(.15,e,a*.5,.62,.16,{...i,s:[.8,1.35,.8],r:[0,0,a*.5]}),r.ball(.055,`#3a1530`,a*.21,1.27,.46,{mat:`gloss`,seg:10}),r.ball(.07,`#ff8fb8`,a*.33,1.12,.4,{...i,s:[1.2,.7,.5]}),n===`bunny`?(r.ball(.15,e,a*.2,1.95,0,{...i,s:[.85,2.7,.6],r:[0,0,-a*.14]}),r.ball(.09,t,a*.2,1.95,.07,{...i,s:[.8,3,.4],r:[0,0,-a*.14]})):r.add(new fl(.17,n===`cat`?.34:.42,12),n===`cat`?e:t,{p:[a*.28,1.7,.02],r:[n===`cat`?0:-.4,0,-a*.3],mat:`cloth`}),n===`dragon`&&r.add(new ul(.42,5),t,{p:[a*.62,.95,-.25],r:[0,a*-.4,a*.4],mat:`leaf`});r.ball(.045,`#ff8fb8`,0,1.18,.57,{mat:`gloss`,seg:8});for(let e of[-1,1])r.ball(.11,`#ffb4d8`,e*.13,.86,.42,{mat:`gloss`,seg:12,s:[1.2,.75,.5],r:[0,0,e*.35]});return r.build()}function e8(e,t){let n=new ui;n.background=new X(`#8fb8e8`);let r=[],i=(e,t)=>(e.traverse(e=>{e.userData.act=t}),r.push(e),e),a=new h2,o=sb,s=e=>bb(1024,1024,t=>{let n=y2(9);for(let r=0;r<8;r++){let i=-n()*500;for(;i<1024;){let a=380+n()*300,o=e?120+n()*60:96+n()*26;t.fillStyle=e?`rgb(${o},${o},${o})`:`rgb(${o*2.08},${o*1.98},${o*1.86})`,t.fillRect(i,r*128,a,128);for(let o=0;o<70;o++)t.fillStyle=`rgba(${e?`255,255,255`:`255,225,190`},${n()*(e?.12:.05)})`,t.fillRect(i+n()*a*.7,r*128+n()*126,60+n()*220,1);t.fillStyle=`rgba(176,156,150,.5)`,t.fillRect(i,r*128,3,128),i+=a}t.fillStyle=`rgba(176,156,150,.5)`,t.fillRect(0,r*128,1024,3)}},!e),c=s(!1),l=s(!0);for(let e of[c,l])e.wrapS=e.wrapT=_l,e.repeat.set(3,2);let u=new Q(new yd(33,29),new cf({map:c,color:`#8f97c8`,roughnessMap:l,roughness:.75,metalness:.1,bumpMap:l,bumpScale:.6}));u.rotation.x=-Math.PI/2,u.position.set(.75,0,10.7),u.receiveShadow=!0,n.add(u),m2.map=null,a.box(24,14,.4,`#f0a3c4`,6.5,0,-3.6,{round:0,mat:`matte`}),a.box(6,3.1,.4,`#f0a3c4`,-8.5,0,-3.6,{round:0,mat:`matte`}),a.box(6,2.6,.4,`#f0a3c4`,-8.5,11.5,-3.6,{round:0,mat:`matte`}),a.box(4.6,14,.4,`#f0a3c4`,-13.7,0,-3.6,{round:0,mat:`matte`});for(let e=0;e<46;e++)a.box(.2,14,.2,[`#f2a9c8`,`#e06a9f`,`#ff8fbe`][e%3],-5.05+e*.3,0,-3.2,{round:0,mat:`matte`});a.box(14.2,14,.06,`#c9588d`,1.6,0,-3.36,{round:0,mat:`matte`}),m2.map=yb,a.box(13.8,.05,.05,`#ffb0d4`,1.6,3.2,-3.05,{mat:`lamp`,round:0}),a.box(33,.5,.1,cb,.75,0,-3.02);let d=-8.4;for(let e of[-11.35,-5.5])a.box(.26,8.6,.5,cb,e,3.05,-3.35,{mat:`metal`});for(let e of[3,11.5])a.box(6.1,.22,.6,cb,d,e,-3.3,{mat:`metal`});a.box(.1,8.4,.2,cb,d,3.1,-3.45,{mat:`metal`}),a.box(6.2,.14,.9,lb,d,2.95,-3.1);let f=new Q(new yd(8.6,10),new ls({map:bb(700,820,xb),color:new X(.95,.95,1.05)}));f.position.set(d,7.2,-5.6),n.add(f);let p=new Q(f.geometry,new ls({map:bb(700,820,(e,t,n)=>xb(e,t,n,!0)),transparent:!0,opacity:0}));p.position.set(d,7.2,-5.55),n.add(p);let m=new Q(f.geometry,new ls({transparent:!0,depthWrite:!1,map:bb(700,820,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n*.8);r.addColorStop(0,`rgba(12,16,58,1)`),r.addColorStop(.6,`rgba(30,34,96,.85)`),r.addColorStop(1,`rgba(40,40,110,0)`),e.fillStyle=r,e.fillRect(0,0,t,n);let i=y2(8);for(let r=0;r<130;r++){e.fillStyle=`rgba(235,240,255,${.3+i()*.7})`;let r=1+i()*2.4;e.fillRect(i()*t,i()*n*.42,r,r)}e.fillStyle=`#fff6d8`,e.beginPath(),e.arc(t*.7,n*.17,40,0,7),e.fill(),e.fillStyle=`rgba(14,18,62,1)`,e.beginPath(),e.arc(t*.7+18,n*.17-10,35,0,7),e.fill()})}));m.position.set(d,7.2,-5.5),n.add(m);let h=new Q(new yd(5.7,8.4),new ls({color:`#9fc4ff`,transparent:!0,opacity:.05,depthWrite:!1}));h.position.set(d,7.3,-3.5),n.add(h),m2.map=vb,a.box(13,.2,4.3,`#fffaf4`,.4,2.98,-.75,{round:.06,mat:`gloss`}),a.box(12.8,.05,.05,`#ffb0d4`,.4,2.92,1.34,{mat:`lamp`,round:0});for(let e of[-5.6,6.4])a.box(.18,2.9,.5,cb,e,.08,-.75,{mat:`metal`}),a.box(.2,.12,3.4,cb,e,0,-.75,{mat:`metal`}),a.box(.2,.14,3.6,cb,e,2.84,-.75,{mat:`metal`});a.box(11.8,.4,.08,cb,.4,2.2,-2,{mat:`metal`}),a.box(o.w+.12,o.h+.16,.12,cb,0,o.at.y-o.h/2-.1,o.at.z-.08,{round:.04}),a.box(o.w-1.2,o.h-1,.3,lb,0,o.at.y-o.h/2+.4,o.at.z-.28,{round:.12}),a.box(.34,1.5,.16,ub,0,3.18,-1.32,{mat:`metal`}),a.box(2.5,.06,1.35,ub,0,3.18,-1.1,{mat:`metal`,round:.025}),a.ball(.022,`#ffb4d8`,o.w/2-.14,o.at.y-o.h/2-.06,o.at.z-.01,{mat:`lamp`,seg:8}),a.cyl(.07,.07,3,cb,0,o.at.y+o.h/2-1.32,o.at.z+.12,{r:[0,0,Math.PI/2],mat:`metal`}),a.box(7,.025,2.05,`#fffaf4`,.5,3.18,.28,{round:.01,mat:`matte`}),a.box(6.96,.012,.018,`#ffb0d4`,.5,3.19,1.3,{mat:`lamp`,round:0});let g=new h2;g.box(3.3,.12,1.2,`#fffaf4`,0,0,0,{round:.04,mat:`metal`}),g.box(3.24,.02,1.14,`#f8bad6`,0,.115,0,{mat:`soft`,round:0});let _=function(){let e=[];m6.forEach(([t,n,r],i)=>{let a=r.split(` `);n.forEach((r,o)=>e.push({code:r,name:a[o],x:-1.51+t+o*.215,z:-.44+i*.215,w:.19,c:o===0||o===n.length-1?`#fffaf4`:(o+i)%9==4?`#bfecd9`:(o*2+i)%11==3?`#b9c6ff`:`#f8cadf`}))});for(let[t,n,r,i,a]of[[`ControlLeft`,`ctrl`,-1.44,.33,`#fffaf4`],[`AltLeft`,`alt`,-1.05,.33,`#fffaf4`],[`Space`,``,.05,1.7,`#d2f0e4`],[`AltRight`,`alt`,1.12,.33,`#fffaf4`],[`Heart`,`♥`,1.5,.24,`#ffb0d4`]])e.push({code:t,name:n,x:r,z:.42,w:i,c:a});let t=new ti,n=e.length,r=new ic(new Ey(1,.13,.185,2,.035),new cf({roughness:.45}),n),i=document.createElement(`canvas`);i.width=i.height=1024,r.castShadow=!0,r.receiveShadow=!0;let a=i.getContext(`2d`);a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#fff`,e.forEach((t,n)=>{a.font=`700 ${t.name.length>1?t.name.length>3?38:48:78}px ${f6}`,a.fillText(t.name.length===1?t.name.toUpperCase():t.name,n%8*128+64,Math.floor(n/8)*128+66,118),e[n].t=0,e[n].down=0,r.setColorAt(n,vb(new X(t.c)))});let o=new al(i);o.anisotropy=4;let s=new Float32Array(n*2);e.forEach((e,t)=>s.set([t%8,7-Math.floor(t/8)],t*2));let c=new yd(.15,.15).rotateX(-Math.PI/2);c.setAttribute(`cell`,new Cs(s,2));let l=new ic(c,new of({transparent:!0,depthWrite:!1,uniforms:{m:{value:o}},vertexShader:`attribute vec2 cell; varying vec2 v; void main(){ v=(uv+cell)/8.; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D m; void main(){ float a=texture2D(m,v).a; if(a<.05) discard; gl_FragColor=vec4(.11,.05,.26,a); }`}),n);r.frustumCulled=l.frustumCulled=!1,t.add(r,l);let u=new er,d=new an,f=new J,p=new J,m=new J(1,1,1),h=t=>{let n=e[t],i=.195-n.down*.06;r.setMatrixAt(t,u.compose(f.set(n.x,i,n.z),d,p.set(n.w,1,1))),l.setMatrixAt(t,u.compose(f.set(n.x,i+.067,n.z),d,m))};return e.forEach((e,t)=>h(t)),r.computeBoundingSphere(),{group:t,caps:r,list:e,press(t,n=!1){let r=e[t];r&&(r.t=n?9:.12,w3.tone(`square`,r.w>1?190:300+t%7*24,120,.035,.035))},find:t=>e.findIndex(e=>e.code===t),release(t){e[t]&&(e[t].t=Math.min(e[t].t,.04))},up(){for(let t of e)t.t=Math.min(t.t,.04)},step(t){let n=!1;e.forEach((e,r)=>{e.t=Math.max(0,e.t-t);let i=+(e.t>0);Math.abs(i-e.down)<.01?e.down!==i&&(e.down=i,h(r),n=!0):(e.down+=(i-e.down)*Math.min(1,t*34),h(r),n=!0)}),n&&(r.instanceMatrix.needsUpdate=l.instanceMatrix.needsUpdate=!0)}}}(),v=g.build();v.position.set(-.35,3.21,.4),v.rotation.x=.06,v.add(_.group),_.group.traverse(e=>{e.userData.act=`key`}),r.push(_.caps),n.add(v),a.tube([[2.45,3.23,.1],[2.5,3.21,-.5],[2.9,3.21,-1.4],[3,3.21,-2.3]],.018,cb,{seg:24});let y=4.95,b=-.95;a.box(1.75,.08,2.5,cb,y,3.24,b,{mat:`metal`}),a.box(1.75,.08,2.5,cb,y,6.23,b,{mat:`metal`}),a.box(.06,3,2.5,cb,5.8100000000000005,3.2600000000000002,b,{mat:`metal`}),a.box(1.75,3,.06,cb,y,3.2600000000000002,-2.17,{mat:`metal`});for(let e of[-.84,.84])a.box(.07,3,.07,cb,y+e,3.2600000000000002,.25,{mat:`metal`});a.box(1.5,2.6,.05,`#fffaf4`,y,3.48,-2.05);for(let e=0;e<26;e++){let t=y2(e+30);a.box(.06+t()*.22,.05+t()*.2,.06,[`#cbbdf2`,`#cbbdf2`,`#fffaf4`][e%3],4.3+t()*1.3,3.58+t()*2.3,-2.01,{round:.01})}a.box(1.5,.34,1.5,`#fffaf4`,y,4.13,-1.15,{mat:`metal`}),a.box(1.42,.05,.03,`#f4c4dc`,y,4.3100000000000005,-.38,{mat:`lamp`,round:0});for(let e=0;e<4;e++)a.box(.05,.75,.3,`#fbd7ea`,5.15+e*.12,4.93,-1.87,{round:.01}),a.box(.05,.05,.3,db[e],5.15+e*.12,5.68,-1.87,{mat:`lamp`,round:0});let x=[],S=(e,t,r,i,o,s)=>{a.torus(i,.035,o,e,t,r,{mat:`lamp`,r:[s,0,0],seg:48}),a.torus(i+.07,.05,cb,e,t,r,{r:[s,0,0],seg:40});let c=new h2;c.cyl(i*.28,i*.28,.07,cb,0,-.035,0,{r:[Math.PI/2,0,0],seg:20});for(let e=0;e<9;e++){let t=e*.698;c.box(i*.62,i*.4,.02,`#cbbdf2`,Math.cos(t)*i*.58,Math.sin(t)*i*.58-i*.2,0,{r:[.5,0,t],round:0})}let l=c.build();l.position.set(e,t,r),l.rotation.x=s,n.add(l),x.push(l)};S(4.63,5.33,-1.93,.3,`#ffc6e0`,0),[.58,1.55,2.52].forEach((e,t)=>S(5.3,3.18+e,.17000000000000015,.38,db[t],0)),a.tube([[4.8,5.380000000000001,-1.85],[4.75,5.68,-1.15],[4.45,6.03,-.6499999999999999],[4.3500000000000005,6.130000000000001,-.1499999999999999]],.045,`#ffb4d8`,{mat:`soft`,seg:30}),a.tube([[4.5,5.380000000000001,-1.85],[4.4,5.73,-1.35],[4.3,5.98,b],[4.25,6.130000000000001,-.44999999999999996]],.045,`#f4c4dc`,{mat:`soft`,seg:30}),a.box(.02,2.96,2.4,`#fff`,4.08,3.2800000000000002,b,{mat:`glass`,round:0}),a.box(1.62,2.94,.02,`#fff`,y,3.2800000000000002,.27,{mat:`glass`,round:0}),a.cyl(.42,.45,.05,cb,-3.1,3.18,.5,{mat:`metal`}),a.cyl(.035,.035,1.4,ub,-3.1,3.2,.5,{mat:`metal`});let C=function(e,t,n,r,i){let a=new h2;a.torus(.42,.05,`#fce0ee`,0,.28,0,{arc:Math.PI}),a.torus(.42,.028,`#d2f0e4`,0,.34,0,{arc:Math.PI});for(let e of[-1,1])a.cyl(.26,.26,.15,`#fce0ee`,e*.45,0,0,{r:[0,0,Math.PI/2],s:[1.2,1,1]}),a.torus(.2,.075,`#fffaf4`,e*.34,.075,0,{r:[0,Math.PI/2,0],s:[1,1.2,1]}),a.torus(.17,.014,`#ffb0d8`,e*.535,.075,0,{r:[0,Math.PI/2,0],s:[1,1.2,1],mat:`lamp`}),a.add(new fl(.2,.36,4),`#fff8fb`,{p:[e*.27,.86,0],r:[0,.785,-e*.35],s:[1,1,.5]}),a.add(new fl(.11,.22,4),`#ffb4d8`,{p:[e*.27,.84,.07],r:[0,.785,-e*.35],s:[1,1,.5],mat:`lamp`});let o=new ti,s=new J(n,r,i),c=new J;o.add(a.build()),o.position.copy(s),e.add(t(o,`headphones`));let l=document.createElement(`div`);l.id=`song`,l.className=`song`,l.hidden=!0,l.innerHTML=`<i class="cup l"></i><i class="cup r"></i><section aria-label="Now playing"><header><span></span><button class="pill icon" aria-label="Take the headphones off"><svg viewBox="0 0 24 24"><path class="wave" d="M6 6l12 12M18 6L6 18"/></svg></button></header><div></div></section>`,l.querySelector(`span`).textContent=`${vy.artist} - ${vy.title}`,document.body.append(l);let u=l.querySelector(`section > div`),d=!1,f=0;return{group:o,get on(){return d},closeButton:l.querySelector(`button`),wear(e){d!==e&&(d=e,l.hidden=!d,d?function(){let e=document.createElement(`iframe`),t=new URLSearchParams({autoplay:1,start:vy.start,playsinline:1,rel:0,loop:1,playlist:vy.youtube});e.title=`${vy.artist} - ${vy.title}`,e.allow=`autoplay; encrypted-media; picture-in-picture`,e.referrerPolicy=`strict-origin-when-cross-origin`,e.src=`https://www.youtube-nocookie.com/embed/${vy.youtube}?${t}`,u.replaceChildren(e)}():u.replaceChildren())},step(e,t,n){let r=+!!d;if(f===r)return;f=n?r:Math.min(1,Math.max(0,f+Math.sign(r-f)*e/.9));let i=v6(f);c.copy(t.position),c.y+=.35,o.position.lerpVectors(s,c,i),o.position.y+=Math.sin(i*Math.PI)*.5,o.rotation.y=i*.3,o.scale.setScalar(1+i*.5),o.visible=f<.97}}}(n,i,-3.1,4,.5);[[0,0],[1,0],[2,0],[.5,1],[1.5,1],[2.5,1],[1,2],[2,-1],[3,0]].forEach(([e,t])=>{let n=-4.15+e*.98,r=9.05+t*.85;a.cyl(.55,.55,.07,`#fce0ee`,n,r-.035,-3.03,{r:[Math.PI/2,0,0],seg:6})}),d2.value=.45;let w=t.filter(e=>![`cv`,`contact`].includes(e.id)).slice(0,5),T=Math.max(5,w.length*1.78+.3),E=7.07-T/2;a.box(T,.12,1.7,cb,E,8.35,-2.3,{mat:`gloss`}),a.box(T-.2,.03,.03,`#ffc6e0`,E,8.32,-1.5,{mat:`lamp`,round:0}),m2.map=null,w.forEach((e,t)=>{let r=n4(e);r.update?.(3),r.group.scale.setScalar(.143),r.group.position.set(E+(t-(w.length-1)/2)*1.78,8.47,-2.2),r.group.rotation.y=-.14,n.add(i(r.group,e.id))}),d2.value=1,m2.map=vb;let D=function(e,t,n){let r=y2(21),i=by.slice(0,8),a=Math.ceil(i.length/2),o=[],s=new ll(1.5,1.8,.03),c=new J,l=(e,t)=>t-.32*Math.sin((e-8.8)/6.6*Math.PI);for(let e of[10,7.4])n.tube(Array.from({length:13},(t,n)=>{let r=8.8+n/12*6.6;return[r,l(r,e),-3.2]}),.022,`#ffe3f1`,{seg:40,sides:5});i.forEach((c,u)=>{let d=u<a?0:1,f=d?i.length-a:a,p=12.1+((d?u-a:u)-(f-1)/2)*1.6+(r()-.5)*.14,m=l(p,d?7.4:10),h=e=>(t,n,r)=>{if(t.fillStyle=`#fffdf8`,t.fillRect(0,0,n,r),t.fillStyle=g6[u%4],t.fillRect(26,26,n-52,n-52),e){let r=Math.min(e.width,e.height);t.drawImage(e,(e.width-r)/2,(e.height-r)/2,r,r,26,26,n-52,n-52)}t.fillStyle=`#4b3f72`,t.textAlign=`center`,t.font=`30px Consolas, "Cascadia Code Variable", monospace`,t.fillText(c.text,n/2,r-42,n-50)},g=bb(480,576,h()),_=new Image;_.onload=()=>{h(_)(g.image.getContext(`2d`),480,576),g.needsUpdate=!0},_.src=c.src;let v=new ls({color:`#efe6f2`}),y=new Q(s,[v,v,v,v,new ls({map:g,color:`#f4f0f4`}),v]);y.position.set(p,m-.94,-3.14),y.rotation.z=(r()-.5)*.16,n.box(.1,.3,.09,_6[u%4],p,m-.18,-3.1,{round:.02}),e.add(t(y,`photo:`+u)),o.push({m:y,at:y.position.clone(),q:y.quaternion.clone(),u:0})});let u=-1;return{take(e){u=u===e?-1:e},back(){u=-1},get held(){return u},dim(e){for(let{m:t}of o)t.material[4].color.setScalar(.96-e*.3)},step(e,t,n){o.forEach((r,i)=>{let a=+(u===i);if(!r.u&&!a)return;r.u=n||Math.abs(a-r.u)<.002?a:r.u+(a-r.u)*Math.min(1,e*7);let o=Math.max(3.1,2.5/t.aspect);t.getWorldDirection(c),c.multiplyScalar(o).add(t.position),r.m.position.lerpVectors(r.at,c,r.u),r.m.quaternion.slerpQuaternions(r.q,t.quaternion,r.u)})}}}(n,i,a),O=new h2;O.box(2.3,.34,2.2,`#fffaf4`,0,2,0,{round:.16}),O.box(.36,.42,2,`#d2f0e4`,1.05,2,0,{round:.16}),O.box(.36,.42,2,`#d2f0e4`,-1.05,2,0,{round:.16}),O.box(1.9,3.1,.34,`#fffaf4`,0,2.5,1.1,{round:.17,r:[.12,0,0]});for(let e of[-1,1])O.box(.36,2.2,.5,`#fffaf4`,e*.92,2.5,1.02,{round:.16,r:[.12,0,0]}),O.box(.24,.12,1.1,cb,e*1.35,3.15,.1,{round:.06}),O.cyl(.06,.06,.95,ub,e*1.35,2.2,.2,{mat:`metal`});O.box(1.1,.5,.26,`#ffb0d4`,0,4.85,1.3,{round:.13,r:[.12,0,0]}),O.cyl(.1,.13,1.5,ub,0,.5,0,{mat:`metal`});for(let e=0;e<5;e++){let t=e*1.257;O.tube([[0,.55,0],[Math.cos(t)*.6,.48,Math.sin(t)*.6],[Math.cos(t)*1.25,.3,Math.sin(t)*1.25]],.1,ub,{mat:`metal`,end:.06}),O.ball(.15,cb,Math.cos(t)*1.25,.15,Math.sin(t)*1.25)}let k=O.build();k.position.set(6.9,0,3.4),k.rotation.y=.85,n.add(i(k,`desk`));let A=0;m2.map=yb;let j=function(e,t,n){let r=y2(77),i=Math.PI/2;m2.map=null,t.box(.4,14,29,`#a5e3dc`,-15.799999999999999,0,10.7,{round:0,mat:`matte`}),t.box(.4,14,29,`#a6d2fa`,17.3,0,10.7,{round:0,mat:`matte`}),t.box(33.4,14,.4,`#c3b2f7`,.75,0,25.2,{round:0,mat:`matte`}),t.box(33.4,.3,29.4,`#d9dcff`,.75,14,10.7,{round:0,mat:`matte`}),m2.map=yb;for(let[e,n]of[[-15.1,`#b4efd4`],[16.6,`#a9dcff`]])t.box(.6,.2,28,`#fffaf4`,e-Math.sign(e)*.1,13.1,10.7,{round:0}),t.box(.08,.08,27.6,n,e,13.34,10.7,{mat:`lamp`,round:0});t.box(31.5,.2,.6,`#fffaf4`,.75,13.1,24.6,{round:0}),t.box(31,.08,.08,`#b4c0ff`,.75,13.34,24.55,{mat:`lamp`,round:0});for(let[e,n,r,i]of[[-15.549999999999999,10.7,.1,29],[17.05,10.7,.1,29],[.75,24.95,33,.1]])t.box(r,.5,i,cb,e,0,n,{round:0});wb(e,`#b4efd4`,30,7,[-15.54,12.6,10.7],i,.5),wb(e,`#a9dcff`,30,7,[17.040000000000003,12.6,10.7],-i,.5),wb(e,`#ffe9b0`,34,7,[.75,12.6,24.94],Math.PI,.4),wb(e,`#cbb5ff`,20,9,[1.6,4.2,-2.98],0,.4),t.box(8.8,.7,7,`#fffaf4`,-11,.55,9.8,{round:.12}),t.box(8.3,.06,6.5,`#dcb4ff`,-11,.46,9.8,{mat:`lamp`,round:0}),t.box(8.5,1,6.6,`#fffaf4`,-11,1.2,9.8,{round:.3,mat:`cloth`}),t.box(6,1.15,7,`#bcd9f8`,-9.6,1.28,9.8,{round:.32,mat:`cloth`}),t.box(1.2,1.22,7.04,`#d8c6f8`,-12.3,1.3,9.8,{round:.34,mat:`cloth`}),t.box(2.3,1.24,7.1,`#fff0c8`,-8.3,1.3,9.8,{round:.32,mat:`cloth`});for(let[e,n]of[[-1.65,`#fdeaf2`],[1.65,`#fdeaf2`]])t.box(1.7,.75,2.7,n,-14.25,2.05,9.8+e,{round:.35,mat:`cloth`,r:[0,0,.35]});t.box(1.1,.6,1.5,`#ffb0d4`,-13.2,2.25,10.100000000000001,{round:.28,mat:`cloth`,r:[0,.3,.6]}),t.box(.5,4.4,7.6,`#fffaf4`,-15.299999999999999,.6,9.8,{round:.2});for(let e=0;e<6;e++)t.box(.14,3,1.1,`#cbbdf2`,-15.02,1.7,6.750000000000001+e*1.22,{round:.06,mat:`cloth`});let a=(e,n,r,i)=>{let a=Array.from({length:41},(t,n)=>{let r=n/40*Math.PI*2;return[-15.6+i,8.6+(13*Math.cos(r)-5*Math.cos(2*r)-2*Math.cos(3*r)-Math.cos(4*r))*e,9.8+16*Math.sin(r)**3*e]});t.tube(a,n,r,{mat:`lamp`,seg:90})};a(.145,.065,`#ff94c8`,.22),a(.095,.045,`#ffb3e0`,.22);for(let[e,n]of[[10.6,-2.9],[6.9,2.9],[10.2,2.9],[7,-3]])for(let r of[0,1.571])t.box(.04,.5,.07,`#ffd0ee`,-15.4,e-.25,9.8+n,{r:[r,0,0],mat:`lamp`,round:0});wb(e,`#ffb0d4`,11,9,[-15.52,8.6,9.8],i,.55),wb(e,`#dcb4ff`,13,10,[-10.6,.03,9.8],0,.6,-i);let o=new Q(new ll(9,3.2,7.4));o.position.set(-11,1.8,9.8),o.updateMatrixWorld(),n(o,`bed`);let s=new du;for(let e=0;e<10;e++){let t=e/10*Math.PI*2,n=e%2?.42:1;s[e?`lineTo`:`moveTo`](Math.cos(t)*n,Math.sin(t)*n)}let c=new xd(s);for(let e=0;e<46;e++){let n=.1+r()*.26;t.add(c,[`#fff0b8`,`#ffc6e0`,`#bfe3ff`,`#d6c4ff`][e%4],{p:[-13.6+r()*17,13.93,.8000000000000007+r()*20],r:[i,0,r()*6],s:[n,n,1],mat:`lamp`})}t.add(new bd(.01,1.3,40),`#fff3cf`,{p:[-6.6,13.94,11.3],r:[i,0,0],mat:`lamp`}),t.add(new ul(1.15,40),`#fffaf4`,{p:[-6.049999999999999,13.92,10.9],r:[i,0,0],mat:`matte`}),t.box(2,1.9,2,`#fffaf4`,-14.299999999999999,.2,4.6,{round:.08}),t.box(.04,.05,1.7,`#ffb0d4`,-13.28,1.2,4.6,{mat:`lamp`,round:0}),t.ball(.45,`#ffe6b8`,-14.7,2.65,4,{mat:`soft`}),t.cyl(.25,.3,.2,cb,-14.7,2.1,4),t.cyl(.24,.2,.42,`#ffd9ec`,-13.9,2.1,5.1,{mat:`gloss`}),t.cyl(.2,.2,.02,`#c99a86`,-13.9,2.51,5.1),t.torus(.13,.03,`#ffd9ec`,-13.9,2.32,5.38,{r:[0,i,0]}),wb(e,`#dcb4ff`,5,5,[-15.53,3.2,4.6],i,.6);let l=-12.7;for(let e=0;e<3;e++){let n=e*2.094+.4;t.tube([[l,4.1,.9],[l+Math.cos(n)*.8,2,.9+Math.sin(n)*.8],[l+Math.cos(n)*1.5,.05,.9+Math.sin(n)*1.5]],.075,ub,{mat:`metal`})}t.cyl(.2,.26,.6,cb,l,4,.9),t.tube([[-13.2,4.2,2.5],[-12.6,4.9,.9],[-11.799999999999999,5.8,-1.2000000000000002]],.3,`#fdeaf2`,{end:.42,sides:20}),t.tube([[-11.84,5.75,-1.1],[-11.7,5.92,-1.5]],.5,`#ffb0d4`,{sides:24}),t.tube([[-13.2,4.2,2.5],[-13.36,4.03,2.9]],.17,cb,{sides:14});{let e=new Q(new ll(2.4,6.4,5));e.position.set(-12.6,3.2,.9),e.updateMatrixWorld(),n(e,`telescope`)}let u={x:15.940000000000001,y:4.34,z:5.4};for(let n=0;n<6;n++)t.box(1.9,.14,9.6,`#fffaf4`,16.1,.3+n*1.95,5.6,{round:.02}),n<5&&t.box(.05,.06,9.299999999999999,db[(n+1)%4],16.85,.3+n*1.95+1.82,5.6,{mat:`lamp`,round:0}),n<5&&wb(e,db[(n+1)%4],10.6,2.6,[17,1.6+n*1.95,5.6],-i,.55);for(let e=0;e<4;e++)t.box(1.9,10,.14,`#fffaf4`,16.1,.15,5.6-4.8+e*9.6/3,{round:.02});let d=[`#f8bad6`,`#fffaf4`,`#d8c6f8`,`#b9dbf5`,`#fdeec4`,`#cbbdf2`,`#f8bad6`,`#cbbdf2`];for(let e=0;e<5;e++)for(let n=0;n<3;n++){let i=.44+e*1.95,a=5.6-4.8+n*9.6/3+.14,o=9.6/3-.2,s=(e*3+n*5)%7;if(s===1)t.ball(.55,`#ffb0d4`,16,i+.62,a+o/2,{mat:`soft`}),t.torus(.82,.04,`#b4c0ff`,16,i+.62,a+o/2,{r:[1.2,.3,0],mat:`lamp`}),t.cyl(.3,.4,.1,cb,16,i,a+o/2);else if(s===3){t.cyl(.42,.32,.6,`#fdeaf2`,16,i,a+.8);for(let e=0;e<9;e++)t.tube([[16,i+.55,a+.8],[16+Math.cos(e*2.4)*.35,i+1.1,a+.8+Math.sin(e*2.4)*.35],[16+Math.cos(e*2.4)*.75,i+.9-e%3*.3,a+.8+Math.sin(e*2.4)*.6]],.05,e%2?`#b9dbf5`:`#b4c0ff`,{end:.02,seg:8,sides:5});t.box(1.1,.85,.9,`#fffaf4`,16,i,a+2.2),t.box(.02,.5,.65,`#dcb4ff`,15.430000000000001,i+.18,a+2.2,{mat:`soft`,round:0})}else{let s=a+.05,c=a+o*(.62+r()*.36);for(;s<c-.3;){if(e===2&&n===1&&s>u.z-.5&&s<u.z+.2){s=u.z+.22;continue}let a=.12+r()*.2,o=1+r()*.55;t.box(1.05+r()*.25,o,a,d[Math.floor(r()*8)],16.05,i,s+a/2,{round:.012}),s+=a+.012}}}let f=function(e){let t=new h2,n=1.52;for(let e of[-1,1])t.box(1.12,n,.04,ib,0,0,e*.16,{round:.015});t.box(.05,n,.36,ib,-.54,0,0,{round:.015}),t.box(1.04,1.44,.27999999999999997,`#fff6e4`,.01,.04,0,{round:.01});let r=t.build(),i=(e,t,n)=>new Q(new yd(e,t),new cf({roughness:.8,map:n})),a=i(.36,n,bb(106,448,(e,t,n)=>{e.fillStyle=ib,e.fillRect(0,0,t,n),e.fillStyle=ab;for(let r of[16,28,n-34,n-22])e.fillRect(0,r,t,6);e.translate(t/2,n/2),e.rotate(Math.PI/2),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 44px ${rb}`,e.fillText(`Wuthering`,0,-21,340),e.fillText(`Heights`,0,25,340)}));a.position.set(-.56-.012,n/2,0),a.rotation.y=-Math.PI/2;let o=i(1.12,n,bb(440,598,(e,t,n)=>{e.fillStyle=ib,e.fillRect(0,0,t,n),e.strokeStyle=ab,e.lineWidth=7,e.strokeRect(24,24,t-48,n-48),e.lineWidth=2,e.strokeRect(38,38,t-76,n-76),e.fillStyle=ab,e.textAlign=`center`,e.font=`700 62px ${rb}`,e.fillText(`Wuthering`,t/2,180,350),e.fillText(`Heights`,t/2,254,350),e.font=`84px sans-serif`,e.fillText(`♥`,t/2,390),e.font=`32px ${rb}`,e.fillText(`Emily Brontë`,t/2,510,340)}));o.position.set(0,n/2,.192),r.add(a,o),r.position.set(e.x,e.y,e.z);let s=0;return{group:r,step(t,n,i){let a=+!!n;if(s===a)return;s=i?a:Math.min(1,Math.max(0,s+Math.sign(a-s)*t/1.3));let o=ob(Math.min(1,s/.45)),c=ob(Math.max(0,(s-.35)/.65));r.position.set(e.x-o*1.5-c*.7,e.y+c*.12,e.z),r.rotation.y=-c*Math.PI/2}}}(u);e.add(n(f.group,`book`));{let e=new Q(new ll(2,10,9.6));e.position.set(16.1,5,5.6),e.updateMatrixWorld(),n(e,`book`)}let p=(e,n,r,i)=>{let a=Array.from({length:r+1},(t,a)=>{let o=a/r;return[e[0]+(n[0]-e[0])*o,e[1]+(n[1]-e[1])*o-Math.abs(Math.sin(o*Math.PI*4))*-i-i,e[2]+(n[2]-e[2])*o]});t.tube(a,.018,`#ffe3f1`,{seg:r*2,sides:4}),a.forEach(([e,n,r],i)=>t.ball(.085,[`#ffefc4`,`#b8e2ff`,`#ddc6ff`][i%3],e,n-.09,r,{mat:`lamp`,seg:8}))};p([-15.35,12.4,-2.6],[-15.35,12.4,24],34,.9),p([16.85,12.4,24],[16.85,12.4,0],30,.9),p([-14,12.4,24.75],[16,12.4,24.75],36,.9);for(let e of[-1,1])for(let n=0;n<9;n++){let r=n/8;t.tube([[-14,12.6,9.8],[-14.4+r*3,9.5,9.8+e*(2.2+r*.8)],[-14.9+r*3.6,5,9.8+e*3.75],[-15+r*3.7,.4,9.8+e*3.9]],.24,[`#ffffff`,`#dff0ff`,`#eee6ff`][n%3],{seg:14,sides:6,mat:`cloth`})}t.torus(1,.1,`#fff8fb`,-14,12.6,9.8,{r:[i,0,0]});let m=18.6;t.box(1.9,.18,5.6,`#fff0f7`,-14.549999999999999,3.1,m,{mat:`gloss`}),t.box(1.7,1,5.2,`#ffd9ec`,-14.549999999999999,2.1,m);for(let e of[-1,1])t.box(.2,2.1,.2,`#fff0f7`,-13.9,0,m+e*2.4),t.ball(.09,`#ffb4d8`,-13.65,2.6,m+e*1.2,{seg:12,mat:`gloss`});t.cyl(1.75,1.75,.14,`#ffe3f1`,-15.35,5.6,m,{r:[0,0,i],seg:56}),t.cyl(1.5,1.5,.16,`#e9b8dc`,-15.33,5.6,m,{r:[0,0,i],seg:56,mat:`metal`});for(let e=0;e<14;e++){let n=e*.4488;t.ball(.13,`#fff0dc`,-15.2,5.67+Math.cos(n)*1.64,m+Math.sin(n)*1.64,{mat:`lamp`,seg:10})}[[`#cfe0ff`,.7,.2],[`#ffe0cc`,.95,.15],[`#d9ccff`,.6,.22]].forEach(([e,n,r],i)=>{let a=16.150000000000002+i*.42;t.cyl(r,r,n,e,-15.1,3.28,a,{mat:`gloss`,seg:20}),t.cyl(r*.5,r*.5,.16,`#ffe6b0`,-15.1,3.28+n,a,{mat:`metal`,seg:16})}),t.cyl(.24,.2,.55,`#c4ecd9`,-15.049999999999999,3.28,20.900000000000002,{mat:`gloss`,seg:20});for(let e=0;e<5;e++){let n=e*1.26,r=[-15.049999999999999+Math.cos(n)*.2,4.35+e%2*.14,20.900000000000002+Math.sin(n)*.2];t.tube([[-15.049999999999999,3.5,20.900000000000002],r],.03,[`#ffd9c2`,`#d9ccff`,`#cfe0ff`][e%3],{seg:4,sides:6}),t.ball(.09,[`#ff9dbb`,`#a98bff`,`#ffb493`][e%3],...r,{s:[1,1.5,1],mat:`cloth`,seg:10})}let h=new Q(new ll(2.2,9,5.8));h.position.set(-14.6,4.2,m),h.updateMatrixWorld(),t.cyl(1.05,1.05,.5,`#d9ccff`,-12.3,1.6,m,{mat:`cloth`}),t.cyl(.12,.7,1.6,`#e6cbe6`,-12.3,0,m,{mat:`metal`}),n(h,`vanity`);for(let[t,n,r,i,a,o,s,c]of[[`#fff0f7`,`#ffc6e0`,`bunny`,-12.7,2.35,11.700000000000001,1.3,1.3],[`#ffc6e0`,`#fff0f7`,`cat`,-12.6,2.35,8.4,1.75,1.15],[`#d9b8ff`,`#fff0f7`,`bunny`,2.2,2.25,22.3,3.3,1.15]]){let l=Eb(t,n,r);l.position.set(i,a,o),l.rotation.y=s,l.scale.setScalar(c),e.add(l)}let g=new h2;g.box(3,1.1,2.6,`#c4ecd9`,0,0,0),g.box(3,2.3,2.6,`#c4ecd9`,0,1.1,0),g.box(3,.4,3.2,`#c4ecd9`,0,3.4,.35,{r:[.12,0,0]}),g.box(3,3.4,1.7,`#c4ecd9`,0,3.6,-.45),g.box(3,1.1,2.4,`#c4ecd9`,0,7,-.1);for(let e of[-1.55,1.55])g.box(.12,8.2,2.7,`#d9ccff`,e,0,-.05),g.box(.05,7.9,.05,e<0?`#b4c0ff`:`#dcb4ff`,e,.15,1.33,{mat:`lamp`,round:0});let _=new h2;_.cyl(.04,.04,.5,ub,0,0,0,{mat:`metal`}),_.ball(.16,`#dcb4ff`,0,.57,0,{mat:`soft`});let v=_.build();v.position.set(-.8,3.85,1.1),[`#ffb0d4`,`#b4c0ff`,`#dcb4ff`,`#ffb0d4`].forEach((e,t)=>g.cyl(.13,.13,.12,e,.2+t%2*.42+(t>1?.12:0),3.78,.9+(t>1?.42:0),{mat:`soft`}));let y=function(){let e=document.createElement(`canvas`);e.width=324,e.height=306;let t=e.getContext(`2d`),n=new al(e);n.colorSpace=st;let r=0;try{r=+localStorage.getItem(`arcade`)||0}catch{}let i={state:`ready`,score:0,lives:3,wave:0,ship:162,goal:null,bugs:[],shots:[],bombs:[],bits:[],ox:0,oy:0,dir:1,cool:0,hurt:0,t:0,tilt:0},a=(e,n,r,i,a)=>{t.fillStyle=a,e.forEach((e,a)=>[...e].forEach((e,o)=>{e===`1`&&t.fillRect(Math.round(n+o*i),Math.round(r+a*i),i,i)}))},o=(e,n,r,i,a,o=`left`)=>{t.font=`700 ${i}px Consolas, "Cascadia Code Variable", monospace`,t.textAlign=o,t.fillStyle=a,t.fillText(e,n,r)},s=()=>{i.bugs=[];for(let e=0;e<4;e++)for(let t=0;t<7;t++)i.bugs.push({x:24+t*36,y:44+e*27,r:e});i.ox=0,i.oy=Math.min(48,i.wave*9),i.dir=1,i.shots=[],i.bombs=[]},c=()=>{Object.assign(i,{state:`play`,score:0,lives:3,wave:0,ship:162,goal:null,hurt:0}),s(),w3.chime()},l=()=>{if(i.state=`over`,i.t=0,i.score>r){r=i.score;try{localStorage.setItem(`arcade`,r)}catch{}}},u=(e,t,n)=>{for(let r=0;r<10;r++)i.bits.push({x:e,y:t,a:Math.cos(r*.63)*70,b:Math.sin(r*.63)*70,l:.5,c:n})};function d(){t.fillStyle=`#17102e`,t.fillRect(0,0,324,306);for(let e=0;e<40;e++)t.fillStyle=`rgba(255,235,250,${.25+.3*Math.sin(i.t*2+e)})`,t.fillRect(e*83%324,(e*47+i.t*(6+e%3*5))%306,2,2);o(String(i.score).padStart(4,`0`),12,22,16,`#fff0f9`),o(`HI `+String(Math.max(r,i.score)).padStart(4,`0`),162,22,13,`#cdb8ff`,`center`);for(let e=0;e<i.lives;e++)a(o6,296-e*22,10,3,`#ff9ccc`);let e=i6[Math.floor(i.t*2.4)%2];for(let t of i.bugs)a(e,t.x+i.ox,t.y+i.oy,3,r6[t.r]);i.state!==`over`&&(i.hurt<=0||Math.floor(i.t*12)%2)&&a(a6,i.ship-14,274,4,`#ffd9ee`),t.fillStyle=`#fff3b8`;for(let e of i.shots)t.fillRect(e.x-1.5,e.y,3,11);t.fillStyle=`#ff9ccc`;for(let e of i.bombs)t.fillRect(e.x-2,e.y,4,9);for(let e of i.bits)t.globalAlpha=e.l*2,t.fillStyle=e.c,t.fillRect(e.x,e.y,4,4);t.globalAlpha=1,i.state!==`play`&&(t.fillStyle=`rgba(23,16,46,.72)`,t.fillRect(0,176,324,70),o(i.state===`over`?`GAME OVER`:`PLAY`,162,208,26,`#ffb3d6`,`center`),Math.sin(i.t*5)>-.4&&o(`< SPACE >`,162,234,15,`#fff0f9`,`center`)),n.needsUpdate=!0}return s(),d(),document.fonts?.ready.then(d),{texture:n,step:function(e,t,n){i.t+=e,i.tilt+=(t-i.tilt)*Math.min(1,e*14);for(let t of i.bits)t.x+=t.a*e,t.y+=t.b*e,t.l-=e;if(i.bits=i.bits.filter(e=>e.l>0),i.state===`play`){t?(i.goal=null,i.ship+=t*190*e):i.goal!==null&&(i.ship+=Math.max(-260*e,Math.min(260*e,i.goal-i.ship))),i.ship=Math.max(16,Math.min(308,i.ship)),i.cool-=e,i.hurt-=e,n&&i.cool<=0&&(i.cool=.3,i.shots.push({x:i.ship,y:262}),w3.tone(`square`,880,420,.1,.05));let r=16+i.wave*7+(1-i.bugs.length/28)*70,a=i.bugs.map(e=>e.x+i.ox);if(i.ox+=i.dir*r*e,(i.dir>0?Math.max(...a)>292:Math.min(...a)<8)&&(i.dir=-i.dir,i.oy+=9),i.bugs.length&&Math.random()<e*(.7+i.wave*.25)){let e=i.bugs[Math.floor(Math.random()*i.bugs.length)];i.bombs.push({x:e.x+i.ox+12,y:e.y+i.oy+18})}for(let t of i.shots){t.y-=300*e;let n=i.bugs.findIndex(e=>t.x>e.x+i.ox-2&&t.x<e.x+i.ox+26&&t.y>e.y+i.oy-8&&t.y<e.y+i.oy+20);if(n>=0){let[e]=i.bugs.splice(n,1);t.y=-99,i.score+=(4-e.r)*10,u(e.x+i.ox+12,e.y+i.oy+9,r6[e.r]),w3.tone(`square`,300,90,.14,.07)}}for(let t of i.bombs)t.y+=(105+i.wave*12)*e,i.hurt<=0&&Math.abs(t.x-i.ship)<16&&t.y>266&&t.y<292&&(t.y=405,i.lives--,i.hurt=1.5,u(i.ship,280,`#ff9ccc`),w3.tone(`sawtooth`,220,60,.4,.1));i.shots=i.shots.filter(e=>e.y>-20),i.bombs=i.bombs.filter(e=>e.y<315),i.bugs.length||(i.wave++,i.score+=50,s(),w3.star()),(i.lives<=0||i.bugs.some(e=>e.y+i.oy>248))&&l()}d()},state:i,press(){(i.state===`ready`||i.state===`over`&&i.t>.6)&&c()},aim(e){i.goal=e*324},rest(){i.state===`play`&&(i.state=`ready`,i.bits=[],i.lives=3,i.wave=0,s(),d())}}}(),b=g.build();b.add(v);let x=new Q(new yd(2.7,2.55),new ls({map:y.texture}));x.position.set(0,5.45,.55),x.rotation.x=-.14,b.add(x);let S=new Q(new yd(2.8,.85),new ls({map:bb(330,100,e=>{let t=e.createLinearGradient(0,0,330,0);t.addColorStop(0,`#b4c0ff`),t.addColorStop(.5,`#ffb0d4`),t.addColorStop(1,`#dcb4ff`),e.fillStyle=t,e.fillRect(0,0,330,100),e.strokeStyle=`#fff`,e.lineWidth=7,e.lineJoin=`round`;for(let t=0;t<5;t++)e.beginPath(),e.moveTo(48+t*52,30),e.lineTo(72+t*52,50),e.lineTo(48+t*52,70),e.stroke()})}));S.position.set(0,7.55,1.115),b.add(S),b.position.set(15.3,0,14.6),b.rotation.y=-i,e.add(n(b,`arcade`)),b.updateMatrixWorld(!0);let C=x.getWorldPosition(new J);wb(e,`#ffb0d4`,7,7,[13.100000000000001,.03,14.6],0,.6,-i);let w=new h2;w.box(3.4,3.1,2.4,`#fffaf4`,0,0,0,{round:.2}),w.box(3.5,.3,2.7,`#ffd9c2`,0,3.05,.1,{round:.12}),w.box(3.4,3.2,2,`#ffe6ad`,0,3.3,-.2,{round:.25}),w.box(3.1,1.75,.16,`#fff8fb`,0,4.1,.78,{round:.06}),w.cyl(1.7,1.7,1.8,`#b9d8fa`,0,5.6,-.2,{r:[i,0,0],seg:48}),w.torus(1.55,.07,`#fff0c4`,0,6.5,.72,{arc:Math.PI,mat:`lamp`}),w.box(2.6,.5,.7,`#ffc6e0`,0,2.2,1.3,{round:.1}),w.box(2.2,.12,.45,`#e6cbe6`,0,2.66,1.32,{mat:`metal`});for(let e=0;e<9;e++){let t=Math.PI*(e+.5)/9;w.ball(.085,[`#ffd9ec`,`#fff0c4`,`#cfeaff`][e%3],Math.cos(t)*1.3,6.5+Math.sin(t)*1.3,.74,{mat:`lamp`,seg:8})}for(let e=0;e<7;e++)w.cyl(.15,.15,.05,`#ffe08a`,-.8+e*.27,2.76+e%2*.05,1.32+e%3*.05,{mat:`gloss`,seg:14});{let e=Array.from({length:33},(e,t)=>{let n=t/32*Math.PI*2;return[Math.sin(n)**3*.62,7+(13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n))*.036,.76]});w.tube(e,.05,`#ff8fc4`,{mat:`lamp`,seg:64})}for(let e of[-1.4,1.4])w.box(.05,2.5,.05,`#ffc6e0`,e,.3,1.21,{mat:`lamp`,round:0});w.cyl(.32,.32,.35,`#e6cbe6`,1.8,4.05,0,{r:[0,0,i],mat:`metal`,seg:24});let T=new h2;T.cyl(.24,.24,.5,`#ffd9c2`,0,-.05,0,{r:[0,0,i],mat:`gloss`,seg:24}),T.cyl(.075,.075,1.75,`#fff4f9`,0,0,0,{mat:`metal`}),T.ball(.27,`#ff7fbb`,0,1.85,0,{mat:`gloss`});let E=T.build();E.position.set(2.12,4.22,.75),E.rotation.x=-.3,E.scale.setScalar(1.25);let D=w.build(),O=function(e){let t=document.createElement(`canvas`);t.width=420,t.height=220;let n=t.getContext(`2d`),r=new al(t);r.colorSpace=st;let i=Object.fromEntries(l6.map(e=>{let t=document.createElement(`canvas`);t.width=t.height=8;let n=t.getContext(`2d`);return c6[e].forEach((e,t)=>[...e].forEach((e,r)=>{s6[e]&&(n.fillStyle=s6[e],n.fillRect(r,t,1,1))})),[e,t]})),a=[0,1,2].map(e=>l6.map((t,n)=>l6[(n*(e===1?5:1)+e*2)%l6.length])),o=[0,1,2].map(e=>({at:e,from:0,to:e,t:1,len:1})),s={coins:100,spinning:!1,win:0,note:``,pull:0,held:!1,auto:0,t:0,last:0},c=(e,t)=>(e%t+t)%t,l=()=>o.map((e,t)=>a[t][c(Math.round(e.at),l6.length)]);function u(){let e=s.win>0&&Math.floor(s.t*8)%2;n.fillStyle=e?`#ffd9ee`:`#e9dcff`,n.fillRect(0,0,420,220),o.forEach((e,t)=>{let r=18+t*132;n.save(),n.beginPath(),n.rect(r,14,120,150),n.clip(),n.fillStyle=`#fffafd`,n.fillRect(r,14,120,150),n.imageSmoothingEnabled=!1;let o=Math.floor(e.at),s=e.at-o;for(let e=-1;e<3;e++)n.drawImage(i[a[t][c(o+e,l6.length)]],r+20,53+(s-e)*104,80,80);let l=n.createLinearGradient(0,14,0,164);l.addColorStop(0,`rgba(90,60,150,.4)`),l.addColorStop(.28,`rgba(90,60,150,0)`),l.addColorStop(.72,`rgba(90,60,150,0)`),l.addColorStop(1,`rgba(90,60,150,.4)`),n.fillStyle=l,n.fillRect(r,14,120,150),n.restore()}),n.fillStyle=`#ff8fc4`;for(let[e,t]of[[4,1],[416,-1]])n.beginPath(),n.moveTo(e,80),n.lineTo(e+12*t,89),n.lineTo(e,98),n.fill();n.font=`700 26px Consolas, "Cascadia Code Variable", monospace`,n.fillStyle=`#4a2f86`,n.textAlign=`left`,n.fillText(`$ `+s.coins,20,202),n.textAlign=`right`,n.fillStyle=`#d6458f`,n.fillText(s.note,400,202),r.needsUpdate=!0}function d(){if(s.spinning)return;if(s.note=``,s.coins<5){let e=f?.(50)||0;s.coins+=e||100,s.note=e?`wallet -`+e:`gift +100`}s.coins-=5,s.spinning=!0,s.win=0;let e=Math.random()<.22?l6[Math.floor(Math.random()*l6.length)]:null;o.forEach((t,n)=>{let r=e?a[n].indexOf(e):Math.floor(Math.random()*l6.length);t.from=Math.round(t.at)%l6.length,t.to=l6.length*(4+n*2)+r,t.t=0,t.len=1.3+n*.55})}let f=null;return u(),document.fonts?.ready.then(u),{texture:r,state:s,shown:l,set refill(e){f=e},empty(){if(s.spinning||!s.coins)return 0;let e=s.coins;return s.coins=0,s.note=`-`+e,u(),e},add(e){s.coins+=e,s.note=`+`+e,u()},drag(e){s.held=!0,s.pull=Math.max(0,Math.min(1,e)),e<.5&&(s.fired=!1),s.pull>.8&&!s.fired&&(s.fired=!0,d(),w3.tone(`triangle`,180,90,.18,.2))},drop(){s.held&&(s.held=!1,s.pull>.4&&!s.fired&&d(),s.fired=!1)},press(){!s.auto&&!s.spinning&&(s.auto=1)},step(t){if(s.t+=t,s.win=Math.max(0,s.win-t),s.auto?(s.pull+=t*4.5,s.pull>=1&&(s.pull=1,s.auto=0,d(),w3.tone(`triangle`,180,90,.18,.2))):s.held||(s.pull+=(0-s.pull)*(1-Math.exp(-t*9))),e.rotation.x=-.3+s.pull*1.75,!s.spinning&&!s.win&&Math.floor(s.t)===s.last)return;s.last=Math.floor(s.t);let n=!1;for(let e of o)if(e.t<1){e.t=Math.min(1,e.t+t/e.len);let r=1-(1-e.t)**3,i=Math.floor(e.at);e.at=e.from+(e.to-e.from)*r,e.t===1?w3.tone(`square`,240,120,.09,.08):Math.floor(e.at)!==i&&w3.tone(`square`,700,650,.02,.02),e.t<1&&(n=!0)}s.spinning&&!n&&function(){s.spinning=!1;let e=l(),t=e[0]===e[1]&&e[1]===e[2],n=e[0]===e[1]||e[1]===e[2]||e[0]===e[2],r=t?u6[e[0]]:n?10:0;s.coins+=r,s.win=r?t?3:.9:0,s.note=r?`+`+r:``,t?(w3.star(),w3.chime()):n?w3.chime():w3.tone(`sine`,260,180,.25,.1)}(),u()}}}(E),k=new Q(new yd(2.9,1.52),new ls({map:O.texture,color:`#f2f2f2`}));k.position.set(0,4.98,.875),D.add(E,k);{let e=new Q(new yd(2.2,.5),new ls({map:bb(440,100,e=>{e.fillStyle=`#b4efd0`,e.beginPath(),e.roundRect(4,4,432,92,26),e.fill(),e.strokeStyle=`#6fcf9c`,e.lineWidth=6,e.stroke(),e.fillStyle=`#1f5a3c`,e.textAlign=`center`,e.font=`700 48px Consolas, "Cascadia Code Variable", monospace`,e.fillText(`$ cash_out()`,220,66,400)})}));e.material.transparent=!0,e.position.set(0,3.72,.83),D.add(e);let t=Object.assign(new Q(new ll(2.6,.8,.9)),{visible:!1});t.position.set(0,2.6,1.4),D.add(t),D.userData.cash=[e,t]}D.position.set(15.400000000000002,0,18.9),D.rotation.y=-i,e.add(n(D,`slots`)),E.add(Object.assign(new Q(new ll(1.1,2.7,1.1).translate(0,1.2,0)),{visible:!1})),E.traverse(e=>{e.userData.act=`lever`});for(let e of D.userData.cash)e.userData.act=`cash`;D.updateMatrixWorld(!0);let A=new h2;A.cyl(2.5,2.5,.16,`#fff4f9`,0,1.45,0,{seg:56,mat:`gloss`});for(let e=0;e<3;e++)A.cyl(.1,.07,1.45,`#e6cbe6`,Math.cos(e*2.094)*1.8,0,Math.sin(e*2.094)*1.8,{mat:`metal`});A.box(2.3,.36,1.8,`#ffc6e0`,0,1.61,.1,{round:.1}),A.cyl(.8,.8,.05,`#fff8fb`,.25,1.97,.1,{seg:48}),A.tube([[-.85,2.02,-.45],[-.85,2.22,-.4],[-.75,2.2,.35],[-.35,2.1,.45]],.035,`#e6cbe6`,{mat:`metal`}),A.cyl(.09,.09,.05,`#b4efd4`,-.85,1.97,.75,{mat:`lamp`,seg:14});let j=A.build();j.position.set(.5,0,17.2);let M=new Q(new ul(.76,48),new ls({map:bb(256,256,e=>{e.fillStyle=`#5a4488`,e.fillRect(0,0,256,256);for(let t=0;t<12;t++)e.strokeStyle=t%2?`#6d56a0`:`#4c3876`,e.lineWidth=3,e.beginPath(),e.arc(128,128,56+t*6,0,7),e.stroke();e.fillStyle=`#ffb4d8`,e.beginPath(),e.arc(128,128,46,0,7),e.fill(),e.fillStyle=`#fff`,e.fillRect(120,88,16,26),e.fillStyle=`#5a4488`,e.beginPath(),e.arc(128,128,6,0,7),e.fill()})}));M.rotation.x=-i,M.position.set(.25,2.03,.1),j.add(M),e.add(n(j,`record`));let N=Array.from({length:11},(e,t)=>{let n=new Q(new ll(.17,1,.12).translate(0,.5,0),new ls({color:[`#ffb4d8`,`#cbb5ff`,`#a9dcff`,`#b4efd4`][t%4]})),r=(t-5)*.17;return n.position.set(Math.sin(r)*2.2,1.62,-Math.cos(r)*2.2),n.rotation.y=-r,n.scale.y=.08,j.add(n),n}),P=bb(64,64,e=>{e.fillStyle=`#fff`;for(let[t,n,r,i]of[[24,8,8,40],[24,8,28,8],[48,8,8,32],[12,42,20,14],[36,34,20,14]])e.fillRect(t,n,r,i)}),F=Array.from({length:9},(t,n)=>{let r=new ns(new ho({map:P,color:[`#ff8fc4`,`#a78bff`,`#6fbfff`,`#63d3a0`][n%4],transparent:!0,depthWrite:!1}));return r.visible=!1,e.add(r),r}),I=0,L=(e,t)=>{let n=t?.levels();I+=(+!!t-I)*.05,M.rotation.z=-e*3*(I>.5),N.forEach((e,t)=>{let r=n?.08+n[1+t]/255*1.5:.08;e.scale.y+=(r-e.scale.y)*.3}),F.forEach((t,n)=>{if(t.visible=I>.04,!t.visible)return;let r=(e*.16+n/9)%1;t.position.set(.6+Math.sin(n*2.4+r*3)*(.6+r*2.6),2.4+r*5,17.2+Math.cos(n*2.4+r*2)*(.4+r*1.4)),t.scale.setScalar(.42),t.material.opacity=Math.sin(r*Math.PI)*I})};t.box(11.5,1.1,4.2,`#b9e6d3`,0,.45,22.4,{round:.3,mat:`cloth`}),t.box(11.5,3.6,1.2,`#b9e6d3`,0,.6,24.099999999999998,{round:.45,mat:`cloth`});for(let e of[-1,1])t.box(1.2,2.5,4.3,`#b9e6d3`,0+e*5.6,.45,22.4,{round:.45,mat:`cloth`});for(let e=0;e<3;e++)t.box(3.3,.8,3.1,[`#ffe0cc`,`#fff0c8`,`#d9ccff`][e],-3.35+e*3.35,1.45,21.849999999999998,{round:.3,mat:`cloth`}),t.box(3.25,1.9,.9,[`#ffe0cc`,`#fff0c8`,`#d9ccff`][e],-3.35+e*3.35,2.1,23.4,{round:.4,mat:`cloth`,r:[.16,0,0]});t.box(11,.05,.05,`#b4c0ff`,0,.36,20.349999999999998,{mat:`lamp`,round:0}),[[`#ffb0d4`,-4.1,.3],[`#b9dbf5`,-2.9,-.35],[`#dcb4ff`,4,-.25]].forEach(([e,n,r])=>t.box(1.7,1.6,.65,e,0+n,2.2,22.599999999999998,{round:.3,mat:`cloth`,r:[.3,0,r]})),wb(e,`#b4c0ff`,15,8,[0,.035,20.4],0,.5,-i),t.cyl(5.6,5.6,.05,`#fffaf4`,.5,0,14.5,{seg:72,mat:`cloth`});for(let[e,n]of[[5.3,`#f8bad6`],[4.2,`#b9dbf5`],[3.1,`#d8c6f8`]])t.torus(e,.09,n,.5,.05,14.5,{r:[i,0,0],s:[1,1,.3],seg:72,mat:`cloth`});for(let n=0;n<3;n++){let r=4.4-n*4.4;t.box(3.3,4.1,.16,cb,r,6.2,24.88,{mat:`metal`,round:.02});let i=new Q(new yd(3,3.75),new ls({map:Tb(n),color:`#ffc0e0`}));i.position.set(r,8.25,24.78),i.rotation.y=Math.PI,e.add(i)}t.cyl(.7,.8,.14,cb,-8,0,22.8,{mat:`metal`}),t.cyl(.06,.06,7.4,ub,-8,.1,22.8,{mat:`metal`}),t.cyl(.18,.18,5,`#e2c0ff`,-8,2.3,22.8,{mat:`lamp`}),wb(e,`#dcb4ff`,9,12,[-8,5,24.93],Math.PI,.7),t.box(4.6,9.6,.2,`#fffaf4`,-12.4,0,24.9,{round:.02}),t.box(3.9,9.1,.16,`#a9cdf2`,-12.4,.05,24.8,{round:.04}),t.ball(.16,`#f6cde0`,-10.85,4.4,24.58,{mat:`metal`});let R=12.3,ee=22.9;t.box(6.6,2.9,2.6,`#fffaf4`,R,.1,ee,{round:.08}),t.box(.06,2.3,.05,`#cbbdf2`,R,.4,21.59),t.box(6.4,.2,2.5,cb,R,3,ee),t.box(6.4,.3,2.5,cb,R,6.6,ee),t.box(6.1,.05,2.2,`#ffc0de`,R,6.55,ee,{mat:`lamp`,round:0}),t.box(6.3,.25,2.4,`#b9dbf5`,R,3.2,ee,{mat:`matte`});let z=new Q(new yd(6.3,3.4),new ls({map:bb(256,140,e=>{let t=e.createLinearGradient(0,0,0,140);t.addColorStop(0,`#a9dcf2`),t.addColorStop(.6,`#b9dbf5`),t.addColorStop(1,`#b9dbf5`),e.fillStyle=t,e.fillRect(0,0,256,140)})}));z.position.set(R,4.95,24.049999999999997),z.rotation.y=Math.PI,e.add(z),t.box(6.3,3.4,.03,`#fff`,R,3.2,21.7,{mat:`glass`,round:0});for(let e=0;e<9;e++){let n=9.600000000000001+e*.68,i=.9+r()*1.5;t.tube([[n,3.35,ee+.4*Math.sin(e*2)],[n+.15,3.35+i/2,ee],[n-.1,3.35+i,23.099999999999998]],.07,[`#b4c0ff`,`#dcb4ff`,`#b4c0ff`][e%3],{mat:`soft`,end:.02,sides:5,seg:8})}wb(e,`#a9dcf2`,13,10,[R,5.5,24.92],Math.PI,.7),wb(e,`#a9dcf2`,9,6,[R,.035,19.9],0,.5,-i);let te=Array.from({length:7},(t,n)=>{let r=new h2,a=[`#d9b8ff`,`#ffd08a`,`#ffc4ea`,`#ffb0d0`][n%4];r.ball(.17,a,0,0,0,{s:[1.5,.8,.45],mat:`soft`,seg:12}),r.add(new fl(.15,.25,4),a,{p:[-.32,0,0],r:[0,0,-i],s:[1,1,.3],mat:`soft`});let o=r.build();return e.add(o),o}),ne=new du;for(let e=0;e<=30;e++){let t=e/30*Math.PI*2;ne[e?`lineTo`:`moveTo`](Math.sin(t)**3*.32,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*.02)}let re=new hd(ne,{depth:.1,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),ie=[[14.500000000000002,9.1,14.6],[-9.2,4.4,9.8],[14.500000000000002,9.2,18.9],[2.2,5.4,21.2],[-13.6,8.6,m],[-12.1,7.3,.30000000000000004]].map(([t,n,r])=>{let i=new Q(re,new ls({color:`#ff8fc4`}));return i.position.set(t,n,r),i.userData.y=n,e.add(i),i}),ae=new Q(new ll(12.4,4.4,4.6));ae.position.set(0,2.2,22.7),ae.updateMatrixWorld(),n(ae,`sofa`);let B={book:{stand:[11.6,5.4],from:new J(10.700000000000001,5.5,5.4),to:new J(16.1,5.1,5.4)},photos:{stand:[11.6,4.6],from:new J(12.1,7.3,4.6),to:new J(12.1,7.3,-3.3),w:7.6},telescope:{stand:[-9.6,4],from:new J(-13.42,4.12,3.5),to:new J(-11.6,5.9,-1.5)},vanity:{at:new J(-15,5.15,m),stand:[-6.4,18.4],face:[1,0],w:5.6,h:4.5},sofa:{stand:[0,18.6],from:new J(-.4,4.9,22.1),to:new J(.1,3.5,12)},slots:{at:k.getWorldPosition(new J).add(new J(0,-.3,.5)),stand:[6.6,18.4],face:[-1,0],w:5.6,h:5.3},arcade:{at:C,stand:[6.6,14.6],face:[-1,0],w:3.2,h:3.4},bed:{stand:[-4.6,9.8],from:new J(-13,3.5,9.8),to:new J(-7.4,8.6,10.200000000000001)}},oe={x:-13.98,y:3.29,z:m,mirror:new J(-15.23,5.67,m)};return{novel:f,tray:new J(14.000000000000002,2.9,18.9),game:y,slots:O,spots:B,vanity:oe,tick(e,t,n){(e=>te.forEach((t,n)=>{let r=e*(.22+n%3*.06)+n*1.9;t.position.set(R+Math.sin(r)*2.6,4.1+n%4*.62+Math.sin(r*2.3)*.12,22.349999999999998+n%3*.4),t.rotation.y=Math.cos(r)>0?0:Math.PI}))(e),L(e,n),v.rotation.z=-y.state.tilt*.35,ie.forEach((n,r)=>{n.visible=t!==!0&&t!==r,n.position.y=n.userData.y+Math.sin(e*2+r)*.18,n.rotation.y=[-i,i,-i,Math.PI,i,.6][r]+Math.sin(e*1.3+r)*.5})}}}(n,a,i);m2.map=vb,n.add(a.build());let M=new Q(new yd(o.w,o.h),new ls({map:e}));M.position.copy(o.at),n.add(i(M,`enter`));let N=function(e,t,n,r){let i=document.createElement(`canvas`);i.width=d6,i.height=720;let a=i.getContext(`2d`),o=new al(i);o.colorSpace=st,o.anisotropy=8;let s=new Q(new yd(r.w,r.h),new ls({map:o,color:new X(.9,.9,.9)}));s.position.copy(r.at),s.position.z-=.009,e.add(t(s,`desktop`));let c=document.createElement(`canvas`);c.width=d6,c.height=44;let l=new al(c);l.colorSpace=st;let u=r.w*44/d6,d=new Q(new yd(r.w,u),new ls({map:l}));d.position.set(0,r.h/2-u/2,.004),n.add(t(d,`enter`));let f=Object.assign(new Q(new yd(.42,u*1.25)),{visible:!1});f.position.set(r.w/2-.36,r.h/2-u/2,.012),n.add(t(f,`minimise`));{let e=c.getContext(`2d`);e.fillStyle=`#e4dcff`,e.fillRect(0,0,d6,44),e.fillStyle=`#3a2a66`,e.font=`600 22px ${f6}`,e.fillText(`pandora.exe`,18,30),e.fillStyle=`#ffffff`,e.beginPath(),e.roundRect(1164,5,68,34,8),e.fill(),e.fillStyle=`#3a2a66`,e.fillRect(1187,24,22,4)}let p=document.createElement(`textarea`);p.id=`typing`,p.setAttribute(`aria-label`,`Notepad`),p.spellcheck=!1,p.autocapitalize=`off`,p.maxLength=9e3,p.value=`It hangs above the rooftops as though it owns every secret ever whispered beneath it. I opened my curtains just to look at it, and somehow twenty minutes disappeared. I wonder if the moon gets bored of watching us. Imagine seeing thousands of generations fall in love, betray one another, write poems, make promises and die, only to rise again every evening and find us doing precisely the same foolish things.

I sometimes think I belong to the night more than I belong to the day.

In daylight, I am expected to be reasonable. To answer messages, remember appointments, eat properly and participate in conversations about ordinary things. But at night, I am allowed to be peculiar. I can stand by the window in my nightdress and wonder whether the stars are actually holes in the ceiling of another universe.

`;try{let e=localStorage.getItem(`diary2`);e!==null&&(p.value=e.slice(0,9e3))}catch{}document.body.append(p),p.selectionStart=p.selectionEnd=p.value.length;let m=0,h=0,g=0,_=!0,v=0,y=!0,b=0,x=60,S=!1,C=[[1,0,0,0,1],[1,1,0,1,1],[1,1,1,1,1],[1,2,1,2,1],[1,1,3,1,1],[0,1,1,1,0]],w={x:380,y:52,w:520,h:560},T={o:`#3a2a66`,b:`#b79bff`,l:`#efe6ff`,e:`#2a1d4d`,w:`#ffffff`,p:`#ff9fcb`},E=[`..oo......`,`.obbo.....`,`.obpbo....`,`.obppboooo`,`.obbbbbbbb`,`.obbbbbbbb`,`.obbbbbbbb`,`obbbewbbbb`,`obbbeebbbb`,`obbbeebbbp`,`obppbbbolo`,`.obbbbbboo`,`..oobbbbbb`,`...obbblll`,`..obbbblll`,`..obbbblll`,`..obbobbll`,`..obbobbbb`,`...ooooooo`],D=!1,O=0,k=()=>{try{localStorage.setItem(`diary2`,p.value)}catch{}};function A(){let e=[],t=0;for(let n of p.value.split(`
`)){let r=0;do{let i=Math.min(n.length,r+x);if(i<n.length){let e=n.lastIndexOf(` `,i);e>r+8&&(i=e+1)}e.push({t:n.slice(r,i),at:t+r,first:r===0}),r=i}while(r<n.length);t+=n.length+1}return e}let j=e=>{let t=p.selectionEnd,n=0;return e.forEach((e,r)=>{e.at<=t&&(n=r)}),n},M=Math.floor((p6.h-74)/33);function N(){let e=a.createLinearGradient(0,0,d6,720);h6[m].forEach((t,n)=>e.addColorStop(n/2,t)),a.fillStyle=e,a.fillRect(0,0,d6,720),a.fillStyle=`rgba(255,255,255,.35)`;for(let[e,t,n]of[[980,170,120],[1090,190,90],[870,200,80],[260,560,110],[380,590,80]])a.beginPath(),a.arc(e,t,n,0,7),a.fill();a.textAlign=`center`;let t=(e,t,n,r)=>{a.fillStyle=`rgba(255,255,255,.75)`,a.beginPath(),a.roundRect(e,t,84,84,18),a.fill(),r(e,t),a.fillStyle=`#3a2a66`,a.font=`600 20px ${f6}`,a.fillText(n,e+42,t+110)};if(t(50,66,`pandora.exe`,(e,t)=>{a.fillStyle=`#2f55c8`,a.fillRect(e+14,t+14,56,56),a.fillStyle=`#58cc6c`,a.fillRect(e+26,t+36,32,8),a.fillStyle=`#4a3a6a`,a.fillRect(e+32,t+44,20,8),a.fillRect(e+38,t+52,8,8)}),t(50,210,`diary.txt`,(e,t)=>{a.fillStyle=`#fff3c4`,a.fillRect(e+20,t+12,44,60),a.fillStyle=`#b79bff`;for(let n=0;n<4;n++)a.fillRect(e+27,t+24+n*11,n===3?18:30,4)}),t(50,354,`cat.png`,(e,t)=>C.forEach((n,r)=>n.forEach((n,i)=>{n&&(a.fillStyle=[``,`#b79bff`,`#3a2a66`,`#ff8fc4`][n],a.fillRect(e+17+i*10,t+13+r*10,10,10))}))),_){let{x:e,y:t,w:n,h:r}=p6;a.fillStyle=`rgba(60,40,110,.22)`,a.fillRect(e+8,t+10,n,r),a.fillStyle=`#fffdf8`,a.fillRect(e,t,n,r),a.fillStyle=`#d6efe2`,a.fillRect(e,t,n,40),a.fillStyle=`#2f5a48`,a.textAlign=`left`,a.font=`600 22px ${f6}`,a.fillText(`diary.txt - Notepad`,e+16,t+28),a.textAlign=`center`,a.font=`600 28px ${f6}`,a.fillText(`×`,e+n-26,t+29),a.fillStyle=`#f3efff`,a.fillRect(e,t+40,62,r-40),a.save(),a.beginPath(),a.rect(e,t+40,n,r-40),a.clip(),a.font=`25px ${f6}`;let i=a.measureText(`m`).width;x=Math.floor((n-92)/i);let o=A(),s=j(o);S&&(s<v&&(v=s),s>=v+M&&(v=s-M+1)),v=Math.max(0,Math.min(v,Math.max(0,o.length-M)));let c=o.slice(0,v+1).filter(e=>e.first).length-+!!o[v]?.first,l=p.selectionStart,u=p.selectionEnd;if(o.slice(v,v+M+1).forEach((n,r)=>{let o=t+40+32+r*33;if(n.first&&(c++,a.fillStyle=`#a89cc8`,a.textAlign=`right`,a.fillText(c,e+50,o)),a.textAlign=`left`,u>l&&u>n.at&&l<n.at+n.t.length){let t=Math.max(0,l-n.at),r=Math.min(n.t.length,u-n.at);a.fillStyle=`#cfe0ff`,a.fillRect(e+76+t*i,o-23,(r-t)*i,31)}let d=n.t;a.fillStyle=/^\s*\/\//.test(d)?`#4f9a5c`:/^\s*\[x\]/.test(d)?`#8a80a8`:/^\s*["“]/.test(d)?`#c8407f`:/^[a-z ]+:\s*$/i.test(d)?`#3f62d0`:`#33294d`,a.fillText(d,e+76,o),r+v===s&&b<.55&&l===u&&(a.fillStyle=`#d6458f`,a.fillRect(e+76+(p.selectionEnd-n.at)*i,o-23,3,29))}),o.length>M){let i=r-40-16,s=i*M/o.length;a.fillStyle=`#d9cffa`,a.beginPath(),a.roundRect(e+n-13,t+40+8+(i-s)*v/(o.length-M),7,s,4),a.fill()}a.restore()}D&&function(){let{x:e,y:t,w:n,h:r}=w,i=e+(n-360)/2,o=t+138,s=(e,t,n,r=1,s=1)=>{a.fillStyle=n,a.fillRect(i+e*18,o+t*18,r*18,s*18)};a.fillStyle=`rgba(60,40,110,.25)`,a.fillRect(e+8,t+10,n,r),a.fillStyle=`#ffd9ec`,a.fillRect(e,t,n,40),a.fillStyle=`#7a2f5c`,a.textAlign=`left`,a.font=`600 22px ${f6}`,a.fillText(`cat.png - Pictures`,e+16,t+28),a.textAlign=`center`,a.font=`600 28px ${f6}`,a.fillText(`×`,e+n-26,t+29),a.save(),a.beginPath(),a.rect(e,t+40,n,r-40),a.clip();let c=a.createLinearGradient(0,t,0,t+r);c.addColorStop(0,`#26357f`),c.addColorStop(.6,`#7f6fd6`),c.addColorStop(1,`#ffb9d6`),a.fillStyle=c,a.fillRect(e,t+40,n,r-40),a.fillStyle=`#fff3c4`,a.beginPath(),a.arc(e+400,t+122,52,0,7),a.fill(),a.fillStyle=`#ffffff`;for(let[n,r]of[[60,80],[130,120],[220,76],[300,110],[40,200],[480,230],[470,70],[90,270]])a.fillRect(e+n,t+r,6,6);a.fillStyle=`#8fd8b8`,a.fillRect(e,t+r-90,n,90),a.fillStyle=`#73c4a2`;for(let n=0;n<13;n++)a.fillRect(e+n*42+n%3*7,t+r-90+n%4*18,18,6);for(let[e,t,n,r]of[[17,15,4,3],[20,10,2,7]])s(e,t,T.o,n,r);s(17,16,T.b,4,1),s(20.5,10.5,T.b,1,6),E.forEach((e,t)=>[...e].forEach((e,n)=>{if(e===`.`)return;let r=T[e];O>0&&(e===`e`||e===`w`)&&(r=t===8?T.e:T.b),s(n,t,r),s(19-n,t,r)})),O>0&&(a.fillStyle=`#fffdf8`,a.beginPath(),a.roundRect(e+30,t+66,150,54,14),a.fill(),a.fillStyle=`#c8407f`,a.font=`700 26px ${f6}`,a.fillText(`meow ♥`,e+105,t+102)),a.restore()}(),a.fillStyle=`rgba(255,255,255,.82)`,a.fillRect(0,664,d6,56),a.textAlign=`left`,a.font=`600 20px ${f6}`;for(let[e,t,n]of[[16,`pandora.exe`,g===0],[212,`diary.txt`,_],...D?[[408,`cat.png`,!0]]:[]])a.fillStyle=n?`#dcd2ff`:`#f1edff`,a.beginPath(),a.roundRect(e,672,182,40,10),a.fill(),a.fillStyle=`#3a2a66`,a.fillText(t,e+22,699);let n=new Date;a.textAlign=`right`,a.fillStyle=`#3a2a66`,a.fillText(`${String(n.getHours()).padStart(2,`0`)}:${String(n.getMinutes()).padStart(2,`0`)}`,1258,699),o.needsUpdate=!0}let P=()=>{y=!0,b=0},F=()=>{S=!0,P()};p.addEventListener(`input`,()=>{F(),k()}),p.addEventListener(`select`,P),N(),document.fonts?.ready.then(()=>{y=!0});let I={area:p,wallpaper(){m=(m+1)%h6.length,P()},get minimised(){return g===1},get noteOpen(){return _},minimise(){g=1,P()},restore(e){g=0,e&&(h=0),P()},focus(){g===1&&_&&(p.focus({preventScroll:!0}),P())},blur(){p.blur()},get text(){return p.value},type(e,t){if(g===0||!_)return;let n=p.selectionStart,r=p.selectionEnd;if(e.code===`Backspace`)p.setRangeText(``,n===r?Math.max(0,n-1):n,r,`end`);else{let i=e.code===`Enter`?`
`:e.code===`Space`?` `:e.code===`Tab`?`  `:e.name.length===1?t?e.name.toUpperCase():e.name:``;if(!i||p.value.length>=9e3)return;p.setRangeText(i,n,r,`end`)}F(),k()},click(e){let t=e.x*d6,n=(1-e.y)*720,r=(e,r,i,a)=>t>=e&&t<e+i&&n>=r&&n<r+a;if(D&&r(w.x,w.y,w.w,w.h))return n<w.y+40?t>w.x+w.w-60&&(D=!1):(O=1.6,w3.tone(`sine`,760,1250,.16,.12),w3.tone(`sine`,1250,620,.34,.12,.16)),P(),`desk`;if(D&&r(408,664,182,56))return D=!1,P(),`desk`;if(r(16,664,182,56)||!(_&&r(p6.x,p6.y,p6.w,p6.h))&&r(30,50,130,135))return`game`;if(r(212,664,182,56))return _=!_,D=!1,P(),_?`note`:`desk`;if(_&&r(p6.x,p6.y,p6.w,p6.h)){if(n<p6.y+40)return t>p6.x+p6.w-60?(_=!1,P(),`desk`):`note`;a.font=`25px ${f6}`;let e=a.measureText(`m`).width,r=A(),i=r[Math.min(r.length-1,v+Math.max(0,Math.floor((n-p6.y-40-6)/33)))],o=i.at+Math.max(0,Math.min(i.t.length,Math.round((t-p6.x-76)/e)));return p.selectionStart=p.selectionEnd=o,F(),`note`}return r(30,200,130,135)?(_=!0,D=!1,P(),`note`):(r(30,344,130,135)&&(D=!0,P()),`desk`)},scroll(e){S=!1,v=Math.max(0,Math.min(A().length-M,v+e)),y=!0},key(e){let t={ArrowUp:-1,ArrowDown:1,PageUp:-M,PageDown:M}[e];if(!t)return void setTimeout(F);let n=A(),r=j(n);if(r<v||r>=v+M)return I.scroll(t);let i=n[Math.max(0,Math.min(n.length-1,r+t))];p.selectionStart=p.selectionEnd=i.at+Math.min(i.t.length,p.selectionEnd-n[r].at),F()},step(e,t,i){h+=(g-h)*Math.min(1,e*9),Math.abs(g-h)<.004&&(h=g);let a=h*h*(3-2*h);if(n.scale.setScalar(Math.max(.001,1-a)),n.position.set(r.at.x-a*r.w*.42,r.at.y-a*r.h*.46,r.at.z),n.visible=a<.99,d.visible=t===0,g===0&&h===0)return;O>0&&(O-=e)<=0&&(y=!0);let o=b<.55;b=(b+e)%1.1,(y||i&&_&&o!==b<.55)&&(y=!1,N())}};return I}(n,i,M,o);j.spots.desk={stand:[1.5,7.5],from:new J(0,6.05,5.7),to:new J(0,4.72,-.9)};let P=function(e,t){let n=new Map,r={},i=new J,a=new J,o=new J,s=new an,c=new ur,l=new J,u=null,d=0,f=0,p=new du;for(let e=0;e<=30;e++){let t=e/30*Math.PI*2;p[e?`lineTo`:`moveTo`](Math.sin(t)**3,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16)}let m={heart:new xd(p),ball:new Sd(1,10,8),note:new xd([new du([[-.1,-.6],[.1,-.6],[.1,.5],[.7,.2],[.7,.5],[.1,.9],[-.1,.9]].map(e=>new q(...e))),new du(Array.from({length:14},(e,t)=>new q(-.3+Math.cos(t*.449)*.4,-.65+Math.sin(t*.449)*.28)))])},h=Array.from({length:48},()=>{let t=new Q(m.ball,new ls({transparent:!0,side:2,depthWrite:!1}));return t.visible=!1,e.add(t),{m:t,v:new J,life:0,len:1,g:0,s:1}}),g=0;function _(e,t,n,r,{size:i=.05,len:a=1.2,g:o=0,alpha:s=1}={}){let c=h[g=(g+1)%h.length];c.m.geometry=m[e],c.m.material.color.set(t),c.m.position.copy(n),c.v.copy(r),c.life=c.len=a,c.g=o,c.s=i,c.a=s,c.m.visible=!0}let v=(e,t,n,r,i={})=>{for(let s=0;s<e;s++)_(t,T6(n),l.copy(r).addScaledVector(a,w6(-.12,.12)),new J().addScaledVector(a,w6(-.7,.7)).addScaledVector(o,w6(.3,1)),{size:w6(.03,.07),len:w6(.9,1.6),...i})},y=(...e)=>r.audio.tone(...e),b=()=>{r.audio.on||(r.audio.toggle(),r.pressed())},x=(e,t,n,r)=>e.group.localToWorld(new J(t,n,r));function S(r,i,a,o){let s=new ti;s.add(i),s.position.set(...a),s.rotation.y=o.turn??0,e.add(t(s,`thing:`+r));let c={id:r,group:s,inner:i,home:s.position.clone(),rest:s.quaternion.clone(),base:s.scale.x,size:1,tilt:[.12,0,0],shift:[0,0],wait:.75,u:0,squash:0,...o};return n.set(r,c),c}let C=e=>{e.squash=1},w=(e,t,n,r,i,a,o)=>{let s=Eb(...t);s.scale.setScalar(i),s.position.y=-.95*i;let c=new ti;return c.add(s),S(e,c,[n[0],n[1]+.95*i,n[2]],{turn:r,size:a,act:o})};w(`cat`,[`#fff0f7`,`#ffb4d8`,`cat`],[-4.55,3.18,1],.5,.55,1.1,e=>{C(e),y(`sine`,980,1500,.09,.16),y(`sine`,1500,900,.14,.14,.1),v(9,`heart`,E6,x(e,0,.35,.3))}),w(`dragon`,[`#c9b4ff`,`#ffd6ee`,`dragon`],[4.95,6.31,-.75],-.35,.95,.62,e=>{C(e),r.audio.roar(),e.fire=.9});{let e=new h2,t=[[0,0],[.2,0],[.23,.04],[.24,.5],[.225,.51],[.21,.48],[.2,.06],[0,.05]].map(([e,t])=>new q(e,t));e.add(new _d(t,40),`#f4d3e2`,{p:[0,-.25,0]}),e.torus(.14,.032,`#f4d3e2`,.232,.01,0,{arc:Math.PI,r:[0,0,-S6]});let n=e.build(),r=new Q(new ul(.205,32).rotateX(-S6),new cf({color:`#8f5f4c`,roughness:.3}));r.position.y=.16,n.add(r),S(`cup`,n,[3.35,3.43,.75],{size:1.3,tilt:[.66,.5,0],level:4,act(e){if(e.level>0){e.level--,e.sip=1;for(let e=0;e<3;e++)y(`sine`,260+e*60,180,.09,.16,.2+e*.14)}else e.level=4,y(`sine`,300,900,.7,.12),v(8,`heart`,E6,x(e,0,.3,0))},step(e,t,n){let i=-.19+e.level*.0875;r.position.y+=(i-r.position.y)*Math.min(1,t*4),r.scale.setScalar(.9+(r.position.y+.2)*.25),e.sip=Math.max(0,(e.sip??0)-t/1.1),e.lean=Math.sin(C6(e.sip)*Math.PI)*.75,e.steam=(e.steam??0)-t,e.level&&e.steam<0&&(e.steam=n?.22:.7,_(`ball`,`#ffffff`,x(e,w6(-.1,.1),.26,w6(-.1,.1)),new J(w6(-.06,.06),.35,0),{size:.045,len:1.3,alpha:.16}))}})}let T=tb.map((e,t)=>{let n=new h2,i=1.05;n.box(i,.025,1.5,e.c,0,-.075,0,{round:.01}),n.box(.03,.15,1.5,e.c,-.51,-.075,0,{round:.01}),n.box(.99,.09999999999999999,1.44,`#fffdf6`,.01,-.075+.025,0,{round:.008});let a=n.build(),o=e=>new Q(new yd(1,1).rotateX(-S6),new cf({roughness:.85,map:bb(420,600,e)})),s=o((t,n,r)=>{t.fillStyle=`#fffdf6`,t.fillRect(0,0,n,r),t.fillStyle=`#33294d`,t.textAlign=`center`,t.font=`34px ${x6}`;let i=nb(t,e.line,340);i.forEach((e,a)=>t.fillText(e,n/2,r/2-(i.length-1)*24+a*48-20)),t.fillStyle=e.ink,t.font=`24px ${x6}`,t.fillText(e.by,n/2,r-70,360)});s.scale.set(.98,1,1.43),s.position.set(.01,.053,0),a.add(s);let c=new ti,l=new h2;l.box(i,.022,1.5,e.c,i/2,0,0,{round:.01}),c.add(l.build()),c.position.set(-.525,.075-.018,0);let d=o((t,n,r)=>{t.fillStyle=e.c,t.fillRect(0,0,n,r),t.strokeStyle=e.ink,t.lineWidth=5,t.strokeRect(24,24,n-48,r-48),t.fillStyle=e.ink,t.textAlign=`center`,t.font=`700 48px ${x6}`,e.title.forEach((e,r)=>t.fillText(e,n/2,210+r*60,340)),t.font=`60px sans-serif`,t.fillText(`♥`,n/2,400),t.font=`28px ${x6}`,t.fillText(e.by,n/2,520,340)});return d.scale.set(1.04,1,1.49),d.position.set(i/2,.024,0),c.add(d),a.add(c),S(`novel`+t,a,[-4.85,3.255+t*.16,-.1],{turn:S6+.14*(t-1)+.1,size:.82,tilt:[S6-.15,0,0],shift:[.22,0],wait:1.3,act(e){e.read=e.open?.01:.8,e.open=!0,y(`triangle`,900,300,.12,.05)},back(){r.shut()},step(t,n){u===t?t.read>0&&(t.read-=n)<=0&&r.read(e.id):t.open=!1;let i=t.open?2.75:0;c.rotation.z+=(i-c.rotation.z)*Math.min(1,n*6)}})});{let e=new h2;e.ball(.27,`#fffaf4`,0,0,0,{s:[.72,.62,1.3],mat:`gloss`,seg:36}),e.box(.035,.05,.14,`#ff8fc4`,0,.128,-.19,{mat:`soft`}),e.box(.006,.02,.26,`#b79bd0`,0,.13,-.17,{round:0});let t=new Q(new ll(.5,.4,.8));t.visible=!1;let n=e.build();n.add(t),S(`mouse`,n,[2.45,3.25,.42],{size:.95,tilt:[.95,.25,0],shift:[.62,-.5],act(e){C(e),y(`square`,2200,1400,.03,.08),r.desktop.minimised||(r.desktop.minimise(),e.mine=!0),r.desktop.wallpaper()},back(e){e.mine&&r.desktop.restore(),e.mine=!1}})}for(let[e,t]of[[`speakerL`,-3.55],[`speakerR`,3.45]]){let n=new h2;n.box(.78,1.35,.8,`#fffaf4`,0,-.675,0,{round:.06}),n.torus(.25,.022,`#ffb0d8`,0,-.295,.41,{mat:`lamp`}),n.cyl(.1,.1,.05,`#f6cde0`,0,.315,.39,{r:[S6,0,0],mat:`metal`});let i=n.build(),a=new h2;a.add(new Sd(.23,24,10,0,6.3,0,1.1),`#cbbdf2`,{r:[S6,0,0]});let o=a.build();o.position.set(0,-.295,.21),i.add(o),S(e,i,[t,3.855,-1.35],{size:.66,tilt:[.1,-.45,0],act(e){C(e),r.music()},step(e,t,n,r){let i=r?r.levels()[2]/255:0;o.position.z=.21+i*.13,o.scale.setScalar(1+i*.12),e.sing=(e.sing??0)-t,i>.25&&e.sing<0&&(e.sing=n?.35:.9,_(`note`,T6(eb),x(e,w6(-.2,.2),.2,.5),new J(w6(-.3,.3),.55,.15),{size:n?.07:.13,len:1.7}))}})}{let e=new h2,t=[];e.cyl(.85,.62,1.7,`#fce0ee`,0,0,0,{seg:48}),e.cyl(.78,.78,.05,`#fffaf4`,0,1.6,0,{mat:`matte`});for(let n=0;n<15;n++){let r=n*2.4,i=2.7+n%5*.62,a=Math.cos(r),o=Math.sin(r)*.7,s=.9+n%3*.35;e.tube([[0,1.6,0],[a*.3,i*.8,o*.3],[a*s,i,o*s]],.035,`#cbbdf2`,{seg:12,end:.02});let c=new yd(1.05,.66,8,4),l=c.attributes.position;for(let e=0;e<l.count;e++){let t=l.getX(e)/1.05+.5,n=l.getY(e)/.33;l.setXYZ(e,t*1.05,n*.36*Math.sin(Math.PI*Math.min(1,t*.93+.05))**.75,Math.abs(n)*.07-t*t*.32)}c.rotateX(-S6),c.computeVertexNormals(),e.add(c,`#b4c0ff`,{p:[a*s,i,o*s],r:[0,-Math.atan2(o,a),.15],mat:`leaf`}),t.push([a*s,i+.08,o*s])}let n=e.build();n.position.y=-2.2;let r=t.map((e,t)=>{let r=new h2;for(let e=0;e<5;e++){let n=e*1.257;r.ball(.15,eb[[0,4,3][t%3]],Math.cos(n)*.17,0,Math.sin(n)*.17,{s:[1,.45,1],seg:10})}r.ball(.1,`#fff3c4`,0,.05,0,{seg:10});let i=r.build();return i.position.set(...e),i.rotation.set(.5,t,.3),i.visible=!1,n.add(i),i});S(`plant`,n,[-7.6,2.2,-1.4],{size:.235,bloom:0,act(e){for(let t=0;t<16;t++)_(`ball`,T6([`#8fd0ff`,`#b8e4ff`]),x(e,w6(-1.4,1.4),3.4,w6(-.6,.6)),new J(0,-.2,0),{size:.022,len:.8,g:2.2});for(let e=0;e<5;e++)y(`sine`,w6(900,1700),700,.08,.07,e*.09);e.goal=e.goal>=1?.34:Math.min(1,(e.goal??0)+.34)},step(e,t){e.bloom+=((e.goal??0)-e.bloom)*Math.min(1,t*1.6),r.forEach((t,n)=>{let r=Math.max(0,Math.min(1,e.bloom*16-n));t.visible=r>.02,t.scale.setScalar(Math.max(.01,C6(r)))})}})}let E=[523,587,659,784,880,1047,1319,440,1175],D=new dl(.52,.52,.09,6).rotateX(S6),O=[[0,0],[1,0],[2,0],[.5,1],[1.5,1],[2.5,1],[1,2],[2,-1],[3,0]].map(([n,r],i)=>{let a=new Q(D,new ls);return a.position.set(-4.15+n*.98,9.05+r*.85,-3),a.userData.c=i*3%4,a.material.color.set(eb[a.userData.c]),e.add(t(a,`hex:`+i)),{m:a,flash:0}}),k=[[`#c9b8ff`,1,`#fff1ea`],[`#ffcf8a`,3.4,`#ffd9a0`],[`#ff8fcb`,3,`#ffb4dc`],[`#7fc4ff`,3,`#b8e0ff`],[`#c9b8ff`,0,`#a79bb8`]],A=0,j=new Q(new ll(2.8,.035,.055),new ls({color:k[0][2]}));j.position.set(0,7.03,-.77),e.add(j);let M=(e,n,r,i,a,o,s)=>{let c=new Q(new ll(n,r,i));c.position.set(a,o,s),c.updateMatrixWorld(),t(c,e)};M(`bar`,3.1,.24,.3,0,7.06,-.78),M(`pc`,1.8,3.06,2.56,4.95,4.75,-.95),M(`window`,5.7,8.4,.1,-8.4,7.3,-3.5);let N=!1,P=[[4.63,5.33,-1.9,.3],[5.3,3.76,.2,.38],[5.3,4.73,.2,.38],[5.3,5.7,.2,.38]].map(([t,n,r,i])=>{let a=new Q(new Cd(i,.045,8,48),new ls);return a.position.set(t,n,r),a.visible=!1,e.add(a),a}),F=0,I=y2(5),L=Array.from({length:220},()=>[-12.2+I()*7.6,2.6+I()*9.4,-5.35+I()*1.5,.7+I()*.6]),R=new ro,ee=new Float32Array(1320);R.setAttribute(`position`,new ga(ee,3));let z=new Cc(R,new dc({color:`#e4f4ff`,transparent:!0,opacity:0}));z.frustumCulled=!1,e.add(z);let te=bb(32,32,e=>{e.fillStyle=`#fff`,e.beginPath(),e.arc(16,16,13,0,7),e.fill()}),ne=new ro,re=new Float32Array(660);ne.setAttribute(`position`,new ga(re,3));let ie=new nl(ne,new wc({map:te,size:.19,transparent:!0,opacity:0,depthWrite:!1}));ie.frustumCulled=!1,e.add(ie);let ae=new Q(new yd(8.6,10),new ls({color:`#7f90b8`,transparent:!0,opacity:0,depthWrite:!1}));ae.position.set(-8.4,7.2,-5.45),e.add(ae);let B=new Q(new yd(7.4,5),new ls({transparent:!0,opacity:0,depthWrite:!1,map:bb(512,346,e=>{[`#ff9fb8`,`#ffc79a`,`#fff0a0`,`#a8ecc0`,`#9fd2ff`,`#c8b0ff`].forEach((t,n)=>{e.strokeStyle=t,e.lineWidth=15,e.beginPath(),e.arc(256,340,236-n*14,Math.PI,0),e.stroke()})})}));B.position.set(-8.4,6.6,-5.42),e.add(B);let oe=[ae.material,B.material,z.material,ie.material],se=[[0,0,0,0],[.42,0,.75,0],[0,.85,0,0],[.5,0,0,1]];function ce(){u&&=(u.back?.(u),null)}return{env:r,list:n,get held(){return u?.id??null},get turbo(){return N},get lamp(){return k[A]},get sky(){return F},put:ce,spin(e,t){f+=e*.01,d=Math.max(-1.3,Math.min(1.3,d+t*.008))},use(e){if(u&&e!==`thing:`+u.id){let t=e?.startsWith(`thing:`);if(ce(),y(`triangle`,500,260,.12,.08),!t)return!0}if(e?.startsWith(`thing:`)){let t=n.get(e.slice(6));return u===t?t.u>.7&&(t.due=0,t.act(t)):(u=t,d=f=0,t.due=t.wait,r.audio.hop()),!0}if(e?.startsWith(`hex:`)){b();let t=+e.slice(4),n=O[t];return n.flash=1,n.m.userData.c=(n.m.userData.c+1)%eb.length,y(`sine`,E[t],E[t],.9,.22),y(`triangle`,E[t]*2,E[t]*2,.4,.06),!0}if(e===`bar`)return A=(A+1)%k.length,j.material.color.set(k[A][2]),y(`square`,1500,1100,.03,.06),!0;if(e===`pc`)return N=!N,y(`sawtooth`,N?90:420,N?420:80,.8,.07),!0;if(e===`window`){if((F=(F+1)%se.length)===1)for(let e=0;e<14;e++)y(`sine`,w6(1200,2200),900,.05,.04,e*.07);else r.audio.chime();return!0}return!1},step(e,t,r,p,m){a.set(1,0,0).applyQuaternion(r.quaternion),o.set(0,1,0).applyQuaternion(r.quaternion);let g=Math.min(1,r.aspect*1.25);T.forEach((t,n)=>{t.home.y+=(3.255+.16*T.slice(0,n).filter(e=>e!==u).length-t.home.y)*Math.min(1,e*9)});for(let h of n.values()){let n=h===u,v=+!!n;h.u!==v&&(h.u=p?v:Math.max(0,Math.min(1,h.u+Math.sign(v-h.u)*e/.6))),n&&h.due>0&&(h.due-=e)<=0&&h.act(h),h.squash=Math.max(0,h.squash-e/.45);let y=C6(h.u),b=Math.sin(h.squash*Math.PI*2)*h.squash*.22;if(h.u>0||h.squash>0||h.list||h.home.y!==h.group.position.y){r.getWorldDirection(i),i.multiplyScalar(2.4).add(r.position).addScaledVector(a,h.shift[0]*g).addScaledVector(o,h.shift[1]*g-.04+(p?0:Math.sin(t*1.6)*.015)),c.set(h.tilt[0]+d+(h.lean??0),h.tilt[1]+f+(p?0:Math.sin(t*.9)*.07),h.tilt[2]),n&&(h.grip??=new an).setFromEuler(c),s.copy(r.quaternion).multiply(h.grip??h.rest),h.group.position.lerpVectors(h.home,i,y),h.group.position.y+=Math.sin(y*Math.PI)*.25,h.group.quaternion.slerpQuaternions(h.rest,s,y);let e=1+(h.size*g-1)*y;h.group.scale.set(e*(1+b),e*(1-b),e*(1+b))}if(h.step?.(h,e,n&&h.u>.8,m),h.fire>0){h.fire-=e;let t=x(h,0,.15,.6),n=l.set(0,0,1).transformDirection(h.group.matrixWorld).clone();for(let e=0;e<2;e++)_(`ball`,T6([`#ff9f7a`,`#ffd27a`,`#ff8fc4`,`#a9b4ff`]),t,n.clone().multiplyScalar(w6(.5,1)).addScaledVector(a,w6(-.35,.35)).addScaledVector(o,w6(-.45,.1)),{size:w6(.03,.06),len:.8})}}for(let t of h)if(t.life>0){if(t.life-=e,t.life<=0){t.m.visible=!1;continue}t.v.y-=t.g*e,t.m.position.addScaledVector(t.v,e),t.m.quaternion.copy(r.quaternion);let n=t.life/t.len;t.m.scale.setScalar(t.s*Math.min(1,(1-n)*6+.2)),t.m.material.opacity=t.a*Math.min(1,n*2)}for(let t of O)t.flash=Math.max(0,t.flash-e*1.6),t.m.material.color.set(eb[t.m.userData.c]).multiplyScalar(1+t.flash*1.3),t.m.position.z=-3+Math.sin(t.flash*Math.PI)*.16;P.forEach((e,n)=>{e.visible=N,N&&e.material.color.setHSL((t*.35+n*.16)%1,.95,.68).multiplyScalar(1.5)}),oe.forEach((t,n)=>{let r=se[F][n];t.opacity+=(r-t.opacity)*Math.min(1,e*1.8)}),z.visible=z.material.opacity>.01,ie.visible=ie.material.opacity>.01,ae.visible=ae.material.opacity>.01,B.visible=B.material.opacity>.01,(z.visible||ie.visible)&&(L.forEach((n,r)=>{n[1]-=e*n[3]*(F===1||z.material.opacity>.3?11:1.1),n[1]<2.6&&(n[1]+=9.4);let i=n[0]+(ie.visible?Math.sin(t+r)*.18:0);ee.set([n[0],n[1],n[2],n[0]+.04,n[1]+.5,n[2]],r*6),re.set([i,n[1],n[2]],r*3)}),R.attributes.position.needsUpdate=ne.attributes.position.needsUpdate=!0)}}}(n,i),F=new gp(`#ffffff`,`#efe9f2`,2.1),I=wb(n,`#fff0c4`,11,15,[-5.4,.04,6],0,0,-Math.PI/2),L=[];Cb.pop(),n.add(F),I.rotation.z=.28;let R=new am(`#c9b8ff`,9,9,1.6);R.position.set(0,5.6,1.4),n.add(R);let ee=new rm(`#fff3ee`,95,26,.75,.9,1.8);ee.position.set(-3.5,13.5,7.5),ee.target.position.set(1,3.4,-1),ee.castShadow=!0,ee.shadow.mapSize.set(1024,1024),ee.shadow.bias=-6e-4,ee.shadow.normalBias=.02,ee.shadow.radius=5,n.add(ee,ee.target);for(let[e,t,r,i,a,o]of[[`#fff4e8`,15,-11,8.5,9,19],[`#f2f8ff`,18,12.5,8.5,8,18],[`#fff8ee`,24,1,8.5,18.5,18]]){let s=new am(e,t,o,1.7);s.position.set(r,i,a),n.add(s),L.push([s,t])}let z=[new X(`#ffffff`),new X(`#fff6ea`)],te=[new X(`#bdb2ff`),new X(`#5a62c4`)],ne=[new X(`#dff1fb`),new X(`#1c1a3a`)],re=[`#5a9bff`,`#7a86ff`,`#4aa8ff`].map(e=>new X(e));return{things:P,headphones:C,album:D,novel:j.novel,keyboard:_,desktop:N,roll:(e,t)=>{A+=(+!!t-A)*Math.min(1,e*3.5),k.position.set(6.9*(1-A),0,3.4+A*2.1),k.rotation.y=.85*(1-A)},light:function(e){F.color.copy(z[0]).lerp(te[0],e),F.groundColor.copy(z[1]).lerp(te[1],e),F.intensity=2.1-e*1.35,ee.intensity=60-e*48,L.forEach(([t,n],r)=>{t.intensity=n*(.7+e*.6),t.color.set([`#fff4e8`,`#f2f8ff`,`#fff8ee`][r]).lerp(re[r],e)});for(let[t,n]of Cb)t.color.copy(n).multiplyScalar(.35+e*1.5);n.environmentIntensity=.2-e*.14,D.dim(e),f.material.color.setScalar(1-e*.62),m.visible=e>0,m.material.opacity=e,p.material.opacity=1-e,p.visible=e<1,I.material.color.set(`#fff0c4`).multiplyScalar((1-e)*.32),n.background.copy(ne[0]).lerp(ne[1],e)},scene:n,hits:r,glass:M,tray:j.tray,game:j.game,slots:j.slots,spots:j.spots,hot:i,vanity:j.vanity,update(e,t,n){x.forEach((e,t)=>{e.rotateZ((.16+t*.01)*(P.turbo?3.3:1))}),j.tick(e,t,n),R.color.set(P.lamp[0]),R.intensity=(9+Math.sin(e*.8)*1.5)*P.lamp[1]}}}var t8=e=>document.querySelector(e);function n8(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))n!=null&&(e.startsWith(`on`)?r.addEventListener(e.slice(2),n):r.setAttribute(e,n));return r.append(...n.flat().filter(e=>e!=null)),r}var r8=(e,t=`btn`)=>n8(`a`,{class:t,href:e.url,...e.url.startsWith(`mailto:`)?{}:{target:`_blank`,rel:`noopener`}},e.label),i8=e=>{try{history.replaceState(null,``,e)}catch{}},a8=e=>{location.href=xy.find(t=>t.id===e).app},o8=_y.links.filter(e=>e.url),s8={open:null,init({places:e=[],onStart:t,onGo:n,onClose:r,onNight:i,onSound:a,onReset:o,onEnter:s,onLeave:c,onApp:l,onLift:u}){l&&(a8=l),this.go=n,this.onClose=r,document.title=_y.name,t8(`#name`).textContent=_y.name,t8(`#leave`).onclick=c;for(let[e,t]of[[`#rise`,`up`],[`#sink`,`down`]]){let n=t8(e);n.onpointerdown=e=>{e.preventDefault(),n.setPointerCapture(e.pointerId),u(t,!0)},n.onpointerup=n.onpointercancel=()=>u(t,!1),n.oncontextmenu=e=>e.preventDefault()}this.labels=Object.fromEntries(e.map(e=>{let t=n8(`button`,{class:`mark`,tabindex:`-1`,"aria-label":e.title,"data-name":e.title,onclick:()=>n(e.id)});return t8(`#labels`).append(t),[e.id,t]})),t8(`#places`).onclick=()=>this.show(`projects`),t8(`#cv`).onclick=()=>n(`cv`),_y.cvUrl&&t8(`#cv`).replaceWith(n8(`a`,{id:`cv`,class:`pill icon`,href:_y.cvUrl,target:`_blank`,rel:`noopener`,title:`My CV`,"aria-label":`My CV`},...t8(`#cv`).childNodes)),t8(`#night`).onclick=()=>{let e=i();t8(`#night`).setAttribute(`aria-pressed`,e)},t8(`#sound`).onclick=()=>{let e=a();t8(`#sound`).setAttribute(`aria-pressed`,e)},t8(`#reset`).onclick=o,t8(`#prompt`).onclick=s,t8(`#close`).onclick=()=>this.hide()},show(e){let t=xy.find(t=>t.id===e),n=t?function(e){let t=e.images?.length?n8(`div`,{class:`shots`,tabindex:`0`,"aria-label":`Pictures of `+e.title},e.images.map(t=>n8(`img`,{src:t.src,alt:t.alt,width:1120,height:630,loading:`lazy`,...e.app?{class:`opens`,onclick:()=>a8(e.id)}:{}}))):null;return[n8(`p`,{class:`kind`},e.kind),n8(`h2`,{id:`panel-title`},e.title),n8(`p`,{class:`lead`},e.summary),e.app?n8(`div`,{class:`row`},n8(`button`,{class:`btn`,onclick:()=>a8(e.id)},`Open `+e.title)):null,t,(e.text??[]).map(e=>n8(`p`,{},e)),e.points?.length?n8(`ul`,{},e.points.map(e=>n8(`li`,{},e))):null,e.tech?.length?n8(`p`,{class:`tech`},n8(`b`,{},`Made with `),e.tech.join(`, `)):null,e.links?.length?n8(`div`,{class:`row`},e.links.map((t,n)=>r8(t,n||e.app?`btn quiet`:`btn`))):null].flat()}(t):e===`cv`?[n8(`h2`,{id:`panel-title`},`My CV`),..._y.cvUrl?[n8(`p`,{class:`lead`},`The short version of everything on these islands, on paper.`),n8(`div`,{class:`row`},r8({label:`Open my CV`,url:_y.cvUrl}))]:[n8(`p`,{class:`lead`},`The CV is still at the printer. It will be linked here soon.`),o8.length?n8(`div`,{class:`row`},o8.map(e=>r8(e,`btn quiet`))):null]]:e===`contact`?[n8(`h2`,{id:`panel-title`},`Say hello`),n8(`p`,{class:`lead`},`You can find me here:`),n8(`div`,{class:`row`},o8.map(e=>r8(e)))]:function(e){return[n8(`h2`,{id:`panel-title`},_y.name),n8(`p`,{},_y.intro),n8(`div`,{class:`list`},xy.map(t=>n8(`article`,{},n8(`h3`,{},t.title),n8(`p`,{},t.summary),n8(`p`,{class:`tech`},(t.tech??[]).join(`, `)),n8(`div`,{class:`row`},t.app?n8(`button`,{class:`btn small`,onclick:()=>a8(t.id)},`Open`):null,n8(`button`,{class:t.app?`btn quiet small`:`btn small`,onclick:()=>e(t.id)},e.is3D?`Fly there`:`Read more`),(t.links??[]).map(e=>r8(e,`btn quiet small`)))))),n8(`h2`,{},`CV and contact`),n8(`div`,{class:`row`},_y.cvUrl?r8({label:`Open my CV`,url:_y.cvUrl}):n8(`button`,{class:`btn`,onclick:()=>e(`cv`)},`My CV`),o8.map(e=>r8(e,`btn quiet`)))]}(Object.assign(e=>this.go(e),{is3D:!document.body.classList.contains(`flat`)}));t8(`#panel-body`).replaceChildren(...n.flat().filter(Boolean)),t8(`#panel`).scrollTop=0,t8(`#panel`).hidden=!1,document.body.classList.add(`reading`),this.open=e,t8(`#close`).focus({preventScroll:!0}),location.hash.slice(1)!==e&&i8(`#`+e)},hide(e){this.open&&(this.open=null,t8(`#panel`).hidden=!0,document.body.classList.remove(`reading`),i8(location.pathname+location.search),e||this.onClose?.())},started(){document.activeElement?.blur(),t8(`#help`).classList.remove(`gone`),clearTimeout(this.timer),this.timer=setTimeout(()=>t8(`#help`).classList.add(`gone`),9e3)},label(e,t,n,r,i,a){let o=this.labels[e],s=t&&!a&&n>40&&n<innerWidth-40&&r>70&&r<innerHeight-90;o.classList.toggle(`on`,s),s&&(o.style.translate=`calc(${n.toFixed(1)}px - 50%) calc(${r.toFixed(1)}px - 100%)`)},prompt(e){let t=t8(`#prompt`);this.asked!==e&&(this.asked=e,e&&(t.dataset.state=e,t.setAttribute(`aria-label`,e===`ride`?`Get on the dragon`:`Land and get off`)),t.classList.toggle(`on`,!!e),t.tabIndex=e?0:-1)},app(e,t){let n=t8(`#inside`),r=n8(`iframe`,{src:e.app,title:e.title,allow:`fullscreen; autoplay; midi`});n.prepend(r),n.hidden=!1,i8(`#`+e.id),r.onload=()=>r.contentWindow?.focus();let i=()=>{n.hidden=!0,r.remove(),removeEventListener(`keydown`,a,!0),t()},a=e=>{e.code===`Escape`&&(e.stopPropagation(),i())};addEventListener(`keydown`,a,!0),t8(`#inside-close`).onclick=i,t8(`#inside-close`).focus()},flat(){document.body.classList.add(`flat`),this.go=e=>this.show(e),this.show(`projects`)}},c8=matchMedia(`(prefers-reduced-motion: reduce)`).matches,l8=[...xy,{id:`cv`,title:`CV`,building:`cv`,color:`#ff7ac4`},{id:`contact`,title:`Say hello`,building:`lighthouse`,color:`#c98bff`}],{clamp:u8}=rn,d8=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),f8=e=>e*e*(3-2*e),p8;try{p8=new Tv({canvas:document.querySelector(`#world`),antialias:!1,powerPreference:`high-performance`})}catch{}p8?async function(){await Promise.race([document.fonts.load(`600 40px Consolas, "Cascadia Code Variable"`,`MİÜ`),new Promise(e=>setTimeout(e,900))]);let e=function(e){let t=e.length,n=rn.degToRad(212),r=rn.degToRad(-32),i=t>1?(n-r)/(t-1):1,a=Math.max(62,44/i),o=Array.from({length:t},(e,r)=>t>1?n-i*r:Math.PI/2),s=[...o.slice(1,-1).sort((e,t)=>Math.abs(e-Math.PI/2)-Math.abs(t-Math.PI/2)),o[t-1],o[0]],c=[5,-5,13,-9,3,7];return{plots:e.map((e,t)=>{let n=s[t],r=new J(Math.cos(n),0,-Math.sin(n)),i=r.clone().multiplyScalar(a+[0,9,-4][t%3]).setY(c[t%6]),o=Math.atan2(-r.x,-r.z),l=(e,t,n)=>new J(e,t,n).applyAxisAngle(new J(0,1,0),o).add(i);return{...e,angle:n,out:r,yaw:o,centre:i,r:14,depth:24+t%3*7,site:l(0,0,-3),pad:l(0,2,8.2),at:l}}),R:a,hub:{centre:new J(0,-3,0),r:16,depth:34},start:new J(0,7,56),far:a+95}}(l8),t=t2,n=p8.domElement,r=1,i=1,a=1,o=`room`,s=0,c=null,l=null;p8.toneMapping=4,p8.shadowMap.enabled=!0,p8.shadowMap.type=1,p8.shadowMap.autoUpdate=!1,p8.shadowMap.needsUpdate=!0;let u=new wn(800,450,{type:g}),d=new tm(42,1,.3,120),f=new uy(p8,new wn(4,4,{type:g,samples:2})),p=new dy(new ui,d),m=new py(new q(256,256),.2,.55,1);{let e=m.setSize.bind(m);m.setSize=(t,n)=>e(t/2,n/2)}m.materialHighPassFilter.fragmentShader=m.materialHighPassFilter.fragmentShader.replace(/vec4 texel = texture2D\( tDiffuse, vUv \);/,`$&
 texel = min( max( texel, vec4( 0. ) ), vec4( 40. ) );`),f.addPass(p),f.addPass(m),f.addPass(new hy);let h=new tg(p8),_=new ui;_.background=new X(`#2a1838`);for(let[e,t,n,r,i,a,o]of[[`#ffb3e0`,5,0,6,0,7,7],[`#ff5fb4`,7,-6,1,0,2,5],[`#7fb8ff`,7,6,1,0,2,5],[`#d9b0ff`,3,0,0,6,8,2],[`#ffffff`,5,2,3,-6,3,2]]){let s=new Q(new yd(a,o),new ls({color:new X(e).multiplyScalar(t),side:2}));s.position.set(n,r,i),s.lookAt(0,0,0),_.add(s)}let v=h.fromScene(_,.03).texture,y=document.createElement(`canvas`);y.width=512,y.height=288;let b=new al(y);b.colorSpace=st;let x=e=>{let t=y.getContext(`2d`);t.fillStyle=`#1a0a26`,t.fillRect(0,0,512,288),[`01100110`,`11111111`,`11111111`,`11111111`,`01111110`,`00111100`,`00011000`].forEach((n,r)=>[...n].forEach((n,i)=>{n===`1`&&(t.fillStyle=1-r/7<=e+.01?`#ff5fb8`:`#4a2352`,t.fillRect(184+i*18,66+r*18,16,16))})),t.strokeStyle=`#ff9ad2`,t.lineWidth=3,t.strokeRect(156,226,200,14),t.fillStyle=`#ff9ad2`,t.fillRect(160,230,192*e,6),b.needsUpdate=!0};x(0);let S=function(e,t){m2.map=yb;try{return e8(e,t)}finally{m2.map=null}}(b,e.plots);S.scene.environment=v,S.light(0),document.body.dataset.light=`day`;let C=function(){let e=new ti,t=new h2,n=document.createElement(`canvas`);n.width=240,n.height=372;let r=n.getContext(`2d`),i=new al(n);i.colorSpace=st,t.box(.42,.65,.06,`#ff8fc8`,0,-.325,0,{round:.028});for(let e of[-1,1]){t.box(.1,.16,.13,`#ffdccb`,e*.235,-.32,-.02,{round:0});for(let n=0;n<3;n++)t.box(.05,.034,.05,`#ffd2be`,e*.2,-.305+n*.045,.045,{round:0});t.box(.05,.1,.05,`#ffdccb`,e*.185,-.2,.045,{round:0,r:[0,0,e*.3]}),t.box(.17,.06,.17,`#a9e4ff`,e*.265,-.385,-.03,{round:0}),t.box(.16,.5,.16,`#33205a`,e*.29,-.87,-.05,{round:0,r:[0,0,e*.1]})}e.add(t.build({cast:!1,receive:!1})),e.visible=!1;let a=new Q(new yd(.385,.597),new ls({map:i}));a.position.z=.0615,a.userData.act=`player`,e.add(a);let o=0,s=0,c=new J,l=(e,t,n,i)=>{r.beginPath();let a=(e,a)=>{r.moveTo(t+e-a*i/2,n-i),r.lineTo(t+e+a*i/2,n),r.lineTo(t+e-a*i/2,n+i)};e===`next`?(a(-i*.5,1),a(i*.5,1)):e===`prev`?(a(-i*.5,-1),a(i*.5,-1)):e===`play`?a(2,1.6):(r.rect(t-i*.75,n-i,i*.5,i*2),r.rect(t+i*.25,n-i,i*.5,i*2)),r.fill()};function u(e){r.fillStyle=`#ffc4e2`,r.fillRect(0,0,240,372),r.fillStyle=`#241640`,r.beginPath(),r.roundRect(12,12,216,164,12),r.fill(),r.textAlign=`left`,r.fillStyle=`#b4efd4`,r.font=`600 13px ${n6}`,r.fillText(`${(e?.song??0)+1}/${e?.count??9}`,24,36),r.textAlign=`right`,r.fillText(e?.playing?`playing`:`paused`,216,36),r.textAlign=`center`,r.fillStyle=`#ffd3e8`,r.font=`700 18px ${n6}`,r.fillText(e?.title??`music.mp4`,120,66,206),e?.artist&&(r.fillStyle=`#cbb5ff`,r.font=`600 12px ${n6}`,r.fillText(e.artist.toLowerCase(),120,83));let t=e?.playing?e.levels():null;for(let e=0;e<12;e++){let n=4+(t?t[1+e]/255*52:0);r.fillStyle=[`#ffb4d8`,`#cbb5ff`,`#a9dcff`,`#b4efd4`,`#ffeab0`][e%5],r.fillRect(30+e*15.4,146-n,11,n)}r.fillStyle=`#5a4488`,r.fillRect(28,158,184,5),r.fillStyle=`#ffb4d8`,r.fillRect(28,158,184*(e?.at??0),5),r.fillStyle=`#ffffff`,r.beginPath(),r.arc(120,274,82,0,7),r.fill(),r.fillStyle=`#ffd3e8`,r.beginPath(),r.arc(120,274,32,0,7),r.fill(),r.fillStyle=`#4a2f86`,l(e?.playing?`pause`:`play`,120,274,12),l(`prev`,63,274,9),l(`next`,177,274,9),i.needsUpdate=!0}return u(),{root:e,front:a,press(e){let t=(e.x-.5)*240,n=(1-e.y)*372-274;return Math.hypot(t,n)<36?`play`:Math.abs(n)<92&&Math.abs(t)>20?t>0?`next`:`prev`:`play`},step(t,n,r,i,a,l){if(s+=(+!!r-s)*Math.min(1,n*6),e.visible=s>.02,!e.visible)return;let d=Math.tan(rn.degToRad(t.fov/2))*1.35,f=d*t.aspect,p=(i?1:.62)*Math.min(1,f/.38);e.scale.setScalar(e.scale.x+(p-e.scale.x)*Math.min(1,n*7)),c.set(Math.max(0,Math.min(f-.36*p,i?.4:9)),i?-.17:-d+.25,-1.35),c.y-=(1-s)*.9,c.y+=Math.sin(l*1.4)*.006,e.quaternion.copy(t.quaternion),e.position.copy(c).applyQuaternion(t.quaternion).add(t.position),e.rotateX(-.12),e.updateMatrixWorld(!0),o++%5==0&&u(a)}}}();S.scene.add(C.root);let w=function(e,t){let n=new ti,r=new h2;r.box(.62,.42,.09,`#ff6fb4`,0,-.21,0,{round:.04}),r.box(.63,.2,.1,`#ff9fd0`,0,.02,.002,{round:.04}),r.cyl(.035,.035,.03,`#ffe6b0`,0,.03,.055,{r:[Math.PI/2,0,0],mat:`metal`,seg:20});for(let[e,t]of[[-.09,`#ff9fd0`],[.02,`#ffd9e8`],[.12,`#cfe4ff`]])r.box(.3,.14,.012,t,e,.17,-.02,{round:0,r:[0,0,e*.6]});for(let e of[-1,1]){r.box(.12,.17,.14,`#ffdccb`,e*.33,-.24,0,{round:0});for(let t=0;t<3;t++)r.box(.06,.036,.05,`#ffd2be`,e*.285,-.22+t*.048,.07,{round:0});r.box(.18,.06,.18,`#a9e4ff`,e*.35,-.31,-.02,{round:0}),r.box(.17,.5,.17,`#33205a`,e*.37,-.8,-.04,{round:0,r:[0,0,e*.1]})}n.add(r.build({cast:!1,receive:!1}));let i=document.createElement(`canvas`);i.width=280,i.height=90;let a=i.getContext(`2d`),o=new al(i);o.colorSpace=st;let s=new Q(new yd(.46,.148),new ls({map:o,transparent:!0}));s.position.set(0,-.105,.047),n.add(s);let c=Object.assign(new Q(new ll(.75,.62,.12)),{visible:!1});n.add(c),n.visible=!1,e.add(n);let l=0,u=-1,d=0,f=0;try{l=Math.max(0,Math.min(9999999,Math.floor(+localStorage.getItem(`wallet`))||0))}catch{}d=l;let p=()=>{try{localStorage.setItem(`wallet`,l)}catch{}},m=()=>{a.clearRect(0,0,280,90),a.font=`700 50px Consolas, "Cascadia Code Variable", monospace`,a.textAlign=`center`,a.fillStyle=`#4a2f86`,a.fillText(`$ `+Math.round(d),140,62,270),o.needsUpdate=!0},h=new dl(.13,.13,.04,18),g=new cf({color:`#ffd76e`,metalness:.3,roughness:.35,emissive:`#8a5a10`}),_=new ll(.42,.02,.22),v=new cf({color:`#b4efd0`,roughness:.8}),y=[],b=new J,x=new J,S=new J,C=(t,n)=>{for(let r=0;r<t;r++){let i=new Q(r%4==3?_:h,r%4==3?v:g);i.visible=!1,e.add(i),y.push({m:i,t:-r*.07,out:n,x:Math.random()-.5,share:1/t})}};return{root:n,touch:c,get money(){return l},get flying(){return y.length},put(e){e<=0||(l+=e,p(),C(Math.min(18,Math.max(4,Math.ceil(e/10))),!1))},take(e){let t=Math.min(e,l);return t<=0?0:(l-=t,p(),C(Math.min(8,Math.max(2,Math.ceil(t/10))),!0),t)},step(r,i,a,o){f+=(+!!a-f)*Math.min(1,i*6),n.visible=f>.02;let s=Math.tan(rn.degToRad(r.fov/2))*1.5,c=s*r.aspect,p=Math.min(1,c/.62)*.8;n.scale.setScalar(p),S.set(Math.max(-c+.46*p,-1.2),-s+.33*p-(1-f)*.9+Math.sin(o*1.3)*.006,-1.5),n.quaternion.copy(r.quaternion),n.position.copy(S).applyQuaternion(r.quaternion).add(r.position),n.rotateX(-.16),n.updateMatrixWorld(!0);for(let r=y.length-1;r>=0;r--){let a=y[r];if(a.t+=i*1.5,a.t<0)continue;let o=Math.min(1,a.t),s=o*o*(3-2*o);b.copy(t),b.z+=a.x*1.6,x.copy(n.position),x.y+=.1,a.out&&(S.copy(b),b.copy(x),x.copy(S)),a.m.visible=!0,a.m.position.lerpVectors(b,x,s),a.m.position.y+=Math.sin(o*Math.PI)*.7,a.m.scale.setScalar(a.out?.3+s*.7:1-s*.72),a.m.rotation.set(o*9+a.x,o*5,a.x*3),o>=1&&(e.remove(a.m),y.splice(r,1),w3.tone(`sine`,1300+Math.random()*500,1900,.09,.07))}let h=Math.max(1,Math.abs(l-d)*i*4);d=Math.abs(l-d)<=h?l:d+Math.sign(l-d)*h,Math.round(d)!==u&&(u=Math.round(d),m())}}}(S.scene,S.tray);S.slots.refill=e=>w.take(e);let T=null,E=null,D=null,O=new q,k=new q;addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&!c8&&k.set(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1)});let A=new J,j=0,M=0,N=0,P=0,F=null,I=null,L=!1,R=0,ee=0,z=0,te=0;new J,new J;let ne=()=>document.body.classList.add(`turned`),re=new J,ie=new an,ae=new J(0,1,0),B=new J,oe=new J,se=new q;function ce(e){O.lerp(k,.05);let t=r/i<.9,n=f8(s),a=Math.tan(rn.degToRad(21)),o=Math.min(sb.h/2/a,sb.w/2/(r/i*a))*.985,c=Math.max(1,1.55/(r/i)),l=c8?0:Math.sin(e*.25)*.35;B.set((t?.3:-1.1)+l+O.x*.7,6.7-O.y*.35,t?17:Math.min(18.5,12.2*c)),oe.set(t?0:.45,t?5.6:5.75,-.9),se.set(0,0),j+=(M-j)*(c8?1:.12),N+=(P-N)*(c8?1:.12);let u=(j-O.x*Math.abs(O.x)*.32)*(1-f8(Math.min(1,s*1.5)));{let e=(1-Math.cos(u))/2,t=Math.sin(u)**2;oe.sub(B).applyAxisAngle(ae,u),A.copy(oe).setY(0).normalize(),B.addScaledVector(A,-5.5*Math.max(e,t*.95)),B.y+=e*.8,oe.add(B),oe.y-=2.4*Math.max(e,t*.7)}if(oe.y+=Math.tan(N)*12*(1-n),I&&(B.set(I.x,6.5+(c8?0:Math.sin(I.step*1.7)*.07),I.z),oe.set(0,Math.tan(N)*12*(1-n)-2.6,-12).applyAxisAngle(ae,u).add(B)),s8.open&&r>820&&se.set(r*.17,0),B.lerp(A.set(sb.at.x,sb.at.y,sb.at.z+o),n),oe.lerp(sb.at,Math.min(1,n*1.6)),se.multiplyScalar(1-f8(Math.min(1,s*1.4))),F){let t=S.spots[F];if(se.set(0,0),t.at){let e=Math.max(t.h/2/a,t.w/2/(r/i*a))*1.12;oe.copy(t.at),B.copy(t.at),B.x+=t.face[0]*e,B.y+=e*.1}else B.copy(t.from),t.w&&(B.z=Math.max(B.z,t.to.z+t.w/2/(r/i*a))),B.y+=c8?0:Math.sin(e*1.1)*.05,oe.copy(t.to).sub(t.from).applyAxisAngle(ae,z),oe.y+=te*6,oe.add(B)}if(L&&(L=!1,R=+!c8,re.copy(d.position),ie.copy(d.quaternion)),R=Math.max(0,R-u8(e-ee,0,.05)/1.1),ee=e,d.position.copy(B),d.lookAt(oe),R>0){let e=f8(R);d.position.lerp(re,e),d.quaternion.slerp(ie,e)}d.updateMatrixWorld(),d.setViewOffset(r,i,se.x,se.y,r,i)}let le=0,ue=0,de=1,fe=()=>{let e=pe()?ue:de;return document.body.dataset.light=e?`night`:`day`,!!e},pe=()=>o===`room`||o===`in`||o===`out`;function me(e){o=e,fe(),document.body.dataset.act=e,document.body.dataset.mode=[`land`,`hop`,`walk`,`mount`].includes(e)?`fly`:e}function he(){r=innerWidth,i=innerHeight,d.aspect=r/i,p8.setPixelRatio(a),p8.setSize(r,i,!1),f.setPixelRatio(a),f.setSize(r,i),c&&(c.camera.aspect=r/i)}addEventListener(`resize`,he);let ge=[[1.25,4,1],[1,2,1],[.85,2,1],[.7,0,1],[.55,0,0],[.42,0,0]],_e=1,ve=!1,ye=0,be=[],xe=0,Se=8,Ce={get:()=>{try{return+localStorage.getItem(`quality`)||0}catch{return 0}},set:e=>{try{localStorage.setItem(`quality`,e)}catch{}}};function we(e){_e=u8(e,0,ge.length-1);let[t,n,r]=ge[_e];a=Math.min(devicePixelRatio,1.25)*t,_e&&(a=Math.min(a,t)),m.enabled=!!r;for(let e of[f.renderTarget1,f.renderTarget2])e.samples!==n&&(e.samples=n,e.dispose());u.setSize(_e>2?560:800,_e>2?315:450),he(),be=[],Se=6}{let e=p8.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`),n=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``;we(Math.max(/swiftshader|basic render|llvmpipe/i.test(n)?4:/intel|uhd|iris|radeon\(tm\) (vega|graphics)|mali|adreno/i.test(n)?2:1,Ce.get()-1))}me(`room`),p.scene=S.scene,p.camera=d;let Te=(e,t)=>{p8.setRenderTarget(f.renderTarget1);let n=p8.compileAsync(e,t).catch(()=>{});return p8.setRenderTarget(null),Promise.race([n,new Promise(e=>setTimeout(e,9e3))])};ce(0),await Te(S.scene,d),f.render(),document.body.classList.add(`ready`);let Ee=performance.now();p8.setAnimationLoop(e=>{let n=u8((e-Ee)/1e3,0,.05);Ee=e,t.value+=n,S.update(t.value),ce(t.value),f.render()});let et=e=>{if(l={act:`enter`},e.type!==`click`)return;let t=new eh;t.setFromCamera(new q(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),d);let n=t.intersectObjects(S.hits,!0)[0];n&&(l={act:n.object.userData.act,hit:n})};n.addEventListener(`click`,et),addEventListener(`keydown`,et);let tt=new ui,nt=new tm(42,1,.5,2400),rt=new tm(42,sb.w/sb.h,.5,2400),V=0,it=async()=>{x(Math.min(.9,++V/16)),await new Promise(e=>setTimeout(e))};tt.fog=new li(`#d5e6dc`,110,620),tt.environment=v;let at=new gp,ot=new cm;tt.add(at,ot,ot.target);let H=new J(-46,84,58);await it();let ct=await S4(e,t,it);tt.add(ct.group);let lt=[],ut=[];for(let t of e.plots){await it();let e=n4(t);t.view=e,e.group.position.copy(t.site),e.group.rotation.y=t.yaw,tt.add(e.group);for(let n of e.colliders){let e=t.at(n.x,0,n.z-3);lt.push({x:e.x,z:e.z,y:t.centre.y,top:t.centre.y+(t.building===`clocktower`||t.building===`lighthouse`?13:7.5),hx:n.hx,hz:n.hz,c:Math.cos(t.yaw),s:Math.sin(t.yaw)})}e.update&&ut.push(e.update)}let dt=new Ev().parse(gy),ft=[`#4f95ff`,`#8f7dff`,`#4fd884`,`#7fbcff`],pt=[_y.shortName].flat(),mt=pt.flatMap((e,t)=>{let n=[...e.toLocaleUpperCase(`en`)].filter(e=>e!==` `).map(t=>{let n=new hd(dt.generateShapes(t,4.6*Math.min(1,6/e.length)),{depth:1.3,bevelEnabled:!0,bevelSize:.09,bevelThickness:.1,bevelSegments:3,curveSegments:12});n.computeBoundingBox();let r=n.boundingBox.max.x-n.boundingBox.min.x;return n.center(),{g:n,w:r}}),r=-n.reduce((e,t)=>e+t.w+.7,-.7)/2;for(let e of n)e.x=r+e.w/2,e.y=9.5+(pt.length-1-t)*6.2,r+=e.w+.7;return n}).map(({g:e,x:t,y:n},r)=>{let i=new h2().add(e,`#10131c`,{mat:`gloss`}).add(e,ft[r%4],{mat:`glow`,s:[.9,.93,1.03]}).build(),a=new J(t,n+Math.sin(r*1.4)*.5,30-Math.abs(t)*.1);return i.position.copy(a),tt.add(i),{mesh:i,home:a,v:new J,r:new J,spin:new J,i:r}}),ht=(d2.value=.8,function(){let e=new ti,t=new ti,n=new ti;e.add(t),t.add(n),n.scale.setScalar(.86);let r={uF:{value:0},uA:{value:.6},uTurn:{value:0},uLift:{value:0},uNight:e2},i=(e,t)=>(e.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uF,uA,uTurn,uLift;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
float ax=max(0.,abs(position.x)-.45), wing=step(.7,abs(position.x))*smoothstep(4.,2.6,position.z);
    float lift=sin(uF-ax*.42)*uA*pow(ax*.32,1.35)*wing + ax*ax*.012*wing; transformed.y+=lift; transformed.x-=sign(position.x)*abs(lift)*.16*wing;
    float zt=max(0.,-position.z-.8), zh=max(0.,position.z-1.2);
    transformed.y+=sin(uF*.6+zt*.62)*zt*.07 + sin(uF)*-.1*uA - uLift*zt*zt*.012 + uLift*zh*zh*.05; transformed.x+=sin(uF*.42+zt*.55)*zt*.075 + uTurn*(zh*zh*.075 - zt*zt*.022);`),t?.(e)},e.customProgramCacheKey=()=>`dragon`+(t?t.name:``),e),a=new h2;for(let e=0,t=3.9;t>-8.8;e++){let n=e3(t),r=t3(t),i=Math.max(.2,n*.95),o=-Math.atan((t3(t+.1)-t3(t-.1))/.2);a.ball(n,C4,0,r,t,{s:[.93,.95,i/n*1.35*.8],mat:`gloss`,seg:22}),a.add(new Sd(n*1.09,22,9,0,6.2832,0,1.25),e%2?w4:C4,{p:[0,r+n*.05,t],r:[o-.16,0,0],s:[.98,1,i/n*.92],mat:`metal`}),n>.1&&a.torus(n*.965,.016+n*.022,E4,0,r,t-i*.52,{r:[o,0,0],mat:`glow`,seg:30}),n>.07&&(t<-.4||t>1.75)&&a.add(new fl(n*.17,n*(t>1.6?1.25:.95),5),`#c9cdfb`,{p:[0,r+n*1.32,t-n*.25],r:[-.95,0,0],s:[.45,1,1],mat:`glow`}),t-=i*.86}a.ball(.5,`#4a5fe0`,0,.62,.62,{s:[.92,.36,1.25],mat:`gloss`,seg:26}),a.torus(.44,.03,`#9fb0ff`,0,.7,.62,{r:[Math.PI/2,0,0],s:[.95,1.3,1],mat:`glow`,seg:40}),a.add(new vd(.42,0),`#3d62d8`,{p:[0,t3(-9),-9.3],s:[1.15,.08,1.7],mat:`glow`});let o=t3(4.3);a.ball(.36,C4,0,o+.05,4.5,{s:[.92,.82,1.25],mat:`gloss`}),a.add(p2([[0,o+.06,4.6],[0,o-.02,5.2],[0,o-.12,5.75]],.27,.12,12,14),C4,{mat:`gloss`}),a.add(p2([[0,o+.2,4.35],[0,o+.17,5],[0,o+.02,5.72]],.2,.07,12,10),w4,{mat:`metal`,s:[1.15,1,1]}),a.add(p2([[0,o-.2,4.5],[0,o-.27,5.1],[0,o-.27,5.55]],.16,.06,10,10),w4,{mat:`metal`,s:[1.2,1,1]});for(let e of[-1,1]){a.ball(.085,`#cfe4ff`,e*.25,o+.13,4.86,{s:[.6,.55,1.5],r:[.1,e*.25,0],mat:`lamp`,seg:14}),a.add(p2([[e*.2,o+.25,4.98],[e*.3,o+.27,4.7],[e*.36,o+.3,4.35]],.05,.03,8,6),T4,{mat:`metal`}),a.add(p2([[e*.2,o+.27,4.4],[e*.36,o+.55,3.85],[e*.5,o+.62,3.2],[e*.5,o+.85,2.65]],.085,.012,16,8),T4,{mat:`metal`}),a.add(p2([[e*.29,o+.05,4.35],[e*.52,o+.1,3.95],[e*.68,o+.05,3.5]],.065,.01,12,7),T4,{mat:`metal`}),a.add(p2([[e*.24,o-.05,4.7],[e*.2,o-.08,5.2],[e*.1,o-.12,5.7]],.014,.01,10,5),E4,{mat:`glow`}),a.ball(.022,E4,e*.07,o,5.86,{mat:`glow`,seg:8});for(let[t,n]of[[1.1,.8],[-1.5,1]]){a.add(p2([[e*.42,-.25,t],[e*.66,-.6699999999999999,t+.1],[e*.6,-.87,t-.6*n]],.19,.1,12,10),C4,{mat:`gloss`}),a.add(p2([[e*.6,-.87,t-.6*n],[e*.58,-.8,t-1.2*n],[e*.56,-.93,t-1.6*n]],.09,.05,10,8),T4,{mat:`metal`});for(let r of[-1,0,1])a.add(p2([[e*.56+r*.05,-.93,t-1.55*n],[e*.56+r*.1,-1.01,t-1.8*n],[e*.56+r*.11,-1.1099999999999999,t-1.92*n]],.035,.006,6,6),`#c9d3f3`,{mat:`metal`});a.ball(.075,E4,e*.62,-.87,t-.6*n,{mat:`glow`,seg:12})}let t=n3(e);a.add(p2([t.shoulder,t.shoulder.clone().lerp(t.elbow,.5).add(new J(0,.12,0)),t.elbow],.21,.12,14,12),C4,{mat:`gloss`}),a.add(p2([t.elbow,t.elbow.clone().lerp(t.wrist,.5).add(new J(0,.06,.05)),t.wrist],.12,.085,14,10),w4,{mat:`metal`});for(let e of[t.shoulder,t.elbow,t.wrist])a.ball(.165,T4,e.x,e.y,e.z,{mat:`metal`,seg:16}),a.torus(.165,.028,E4,e.x,e.y,e.z,{mat:`glow`,r:[Math.PI/2,0,0],seg:20});t.tips.slice(0,5).forEach((e,n)=>{let r=t.wrist.clone().lerp(e,.5);if(r.y+=.16,a.add(p2([t.wrist,r,e],n?.055:.085,.012,22,7),n?w4:C4,{mat:`metal`}),!n){let n=t.wrist.clone().lerp(e,.5);a.add(p2([t.wrist.clone().add(new J(0,.08,.03)),n.add(new J(0,.235,.05)),e.clone().add(new J(0,.02,0))],.022,.006,22,5),E4,{mat:`glow`})}}),a.add(new fl(.05,.4,8),`#c9d3f3`,{p:[t.wrist.x,t.wrist.y+.1,t.wrist.z+.25],r:[1.2,0,0],mat:`metal`})}let s={metal:()=>i(new cf({vertexColors:!0,roughness:.27,metalness:.95})),gloss:()=>i(new cf({vertexColors:!0,roughness:.2,metalness:.55})),glow:()=>i(new cf({vertexColors:!0,roughness:.4}),function(e){e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uNight,uF;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=vColor.rgb*mix(1.5,2.3,uNight)*(.85+.15*sin(uF));`)}),lamp:()=>i(new ls({vertexColors:!0,color:new X(3,3,3)}),function(){})};for(let[e,t]of Object.entries(a.lists)){let r=new Q(Sy(t),s[e]());r.castShadow=e!==`glow`&&e!==`lamp`,r.receiveShadow=r.castShadow,r.frustumCulled=!1,n.add(r)}let c=new Q(Sy([r3(1),r3(-1)]),i(new cf({vertexColors:!0,side:2,transparent:!0,opacity:.8,roughness:.55,metalness:.05}),function(e){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vW; uniform float uNight,uF;`).replace(`#include <emissivemap_fragment>`,`
      float t=fract(vW.x), r=vW.y, id=floor(vW.x); float lane=abs(fract(t*4.+.5)-.5), w=fwidth(t*4.)*1.1; float on=step(.35,fract(sin(floor(t*4.+.5)*7.+id*3.)*9.)); float ln=(1.-smoothstep(w*.5,w*1.6,lane))*on*smoothstep(.3,.4,r);
      float rw=fwidth(r*7.); float ring=(1.-smoothstep(rw*.5,rw*1.5,abs(fract(r*7.)-.5)))*step(.6,fract(sin(floor(r*7.)*13.+floor(t*4.)*5.+id)*7.)); float run=pow(fract(r*1.3-uF*.12+id*.2),6.);
      vec3 hue=mix(mix(vec3(.05,.45,1.),vec3(.08,.62,1.),smoothstep(.25,.6,r)),vec3(.42,.24,1.),smoothstep(.6,.95,r)); diffuseColor.rgb=mix(diffuseColor.rgb,hue*.55,uNight*.75); vec3 li=mix(vec3(.45,.65,1.),hue,uNight)*(ln+ring*.7)*(.35+run*2.4); totalEmissiveRadiance+=li*mix(.8,2.4,uNight)+diffuseColor.rgb*mix(.1,.5,uNight); diffuseColor.a=mix(diffuseColor.a,.95,smoothstep(.93,1.,r))*mix(.92,.75,smoothstep(.2,.8,r));`)}));c.frustumCulled=!1,c.renderOrder=2,c.castShadow=!0,n.add(c);let l=new ei;n.add(l);let u={pos:new J,h:Math.PI,v:0,vy:0,turn:0,bank:0,pitch:0,roll:0,vel:new J};return{root:e,saddle:l,state:u,uniforms:r,drive(e,t){let n=t.boost?44:24,r=t.fwd>0?n*t.fwd:t.fwd*9;u.v+=(r-u.v)*Math.min(1,e*(t.fwd?1.7:1.1)),u.vy+=(t.lift*(t.boost?18:12.5)-u.vy)*Math.min(1,e*3),u.turn+=(t.turn-u.turn)*Math.min(1,e*4.5),u.h+=u.turn*1.5*e,u.vel.set(Math.sin(u.h)*u.v,u.vy,Math.cos(u.h)*u.v),u.pos.addScaledVector(u.vel,e)},pose(n,i){u.bank+=(-u.turn*(.25+Math.min(1,Math.abs(u.v)/20)*.55)-u.bank)*Math.min(1,n*4.5),u.pitch+=(rn.clamp(-u.vy*.034,-.5,.5)-u.pitch)*Math.min(1,n*4.5),u.roll=Math.max(0,u.roll-n*1.1);let a=u.roll*u.roll*(3-2*u.roll);e.position.copy(u.pos),e.position.y+=Math.sin(r.uF.value+2.6)*.16*r.uA.value,e.rotation.y=u.h,t.rotation.set(u.pitch,0,u.bank+a*Math.PI*2),l.position.set(0,.84-Math.sin(r.uF.value)*.1*r.uA.value-1.2,.5);let o=Math.abs(u.v)>20&&u.vy<1,s=Math.max(0,u.vy)*.2+(o?0:.5),c=Math.min(1,n*2.5);r.uF.value+=n*(2.7+s*1.1),r.uA.value+=((o?.35:.75+Math.min(.5,s*.15))-r.uA.value)*c,r.uTurn.value+=(u.turn-r.uTurn.value)*c,r.uLift.value+=(rn.clamp(u.vy*.07,-1,1)-r.uLift.value)*c}}}()),U=ht.state;d2.value=1,tt.add(ht.root);let W=()=>{U.pos.copy(e.start),U.h=Math.PI,U.v=U.vy=U.turn=U.roll=0,U.vel.set(0,0,0)};W(),T=t6(S.scene,S.hot,S.vanity),await it(),E=function(){let e=new ui,t=new tm(26,1,.1,400),n=y2(21),r=new ti,i=new ti;e.add(r,i),e.background=new X;let a=(e,t,n)=>new J(-Math.sin(e)*Math.cos(t)*n,Math.sin(t)*n,-Math.cos(e)*Math.cos(t)*n),o=bb(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.25,`rgba(255,255,255,.45)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)}),s=(e,t,n,i=1,a=r)=>{let s=new ns(new ho({map:o,color:e,transparent:!0,opacity:i,depthWrite:!1,blending:2}));return s.position.copy(t),s.scale.setScalar(n),a.add(s),s},c=(e,t,n,i=r)=>{let a=new Q(new Sd(t,64,40),new cf({map:bb(1024,512,n),roughness:1}));return a.position.copy(e),i.add(a),a};for(let[e,t,i]of[[1700,3,.75],[600,5,.95],[120,10,1]]){let s=[],c=[];for(let t=0;t<e;t++){s.push(...a((n()-.5)*3.4,-.6+n()*2,220).toArray());let e=new X([`#ffffff`,`#bfe0ff`,`#ffe6c4`,`#e0d0ff`][t%4]);c.push(e.r,e.g,e.b)}let l=new ro;l.setAttribute(`position`,new Z(s,3)),l.setAttribute(`color`,new Z(c,3)),r.add(new nl(l,new wc({size:t,sizeAttenuation:!1,map:o,vertexColors:!0,transparent:!0,opacity:i,depthWrite:!1,blending:2})))}for(let e=0;e<46;e++){let t=e/45,r=a(-1.2+t*2.4,.12+Math.sin(t*3)*.42+(n()-.5)*.16,230);s([`#3f7dff`,`#25b8e0`,`#8a7dff`,`#4fd8c8`][e%4],r,34+n()*40,.09)}let l=c(a(0,.12,90),9,e=>{e.fillStyle=`#d9dcea`,e.fillRect(0,0,1024,512);for(let[t,n,r]of[[250,200,90],[330,270,70],[200,290,60],[420,190,50]]){let i=e.createRadialGradient(t,n,0,t,n,r);i.addColorStop(0,`rgba(120,130,170,.75)`),i.addColorStop(.7,`rgba(130,140,180,.5)`),i.addColorStop(1,`rgba(130,140,180,0)`),e.fillStyle=i,e.fillRect(t-r,n-r,r*2,r*2)}for(let t=0;t<420;t++){let t=2+n()**4*26,r=n()*1024,i=60+n()*392;e.fillStyle=`rgba(110,116,150,${.12+n()*.2})`,e.beginPath(),e.arc(r,i,t,0,7),e.fill(),e.strokeStyle=`rgba(255,255,255,.5)`,e.lineWidth=Math.max(.6,t*.13),e.beginPath(),e.arc(r,i,t,2.6,5.4),e.stroke()}});s(`#bcd4ff`,a(0,.12,100),40,.28);let u=new ti;u.position.copy(a(.62,.34,110));let d=e=>t=>{for(let n=0;n<512;n++)t.fillStyle=e[Math.floor(n/512*14+Math.sin(n*.09)*.7+14)%e.length],t.fillRect(0,n,1024,1)},f=c(new J,4,d([`#ffe3b8`,`#f6cfa0`,`#fff0d4`,`#ecc39a`]),u),p=new Q(new bd(5.1,9.2,90,1),new ls({map:bb(256,256,e=>{for(let t=128;t>60;t--)e.fillStyle=`rgba(${200+t*37%50},${180+t*53%60},${190+t*29%60},1)`,e.beginPath(),e.arc(128,128,t,0,7),e.fill()}),side:2,transparent:!0,opacity:.85}));p.rotation.x=1.25,u.add(p),u.rotation.z=.35,r.add(u);let m=c(a(-.6,.42,120),4.6,e=>{d([`#ffe9dc`,`#f0bfa4`,`#fff6ec`,`#d9a48e`,`#ffdcc8`])(e),e.fillStyle=`#e07f6a`,e.beginPath(),e.ellipse(330,330,46,22,0,0,7),e.fill()});for(let[e,t]of[[-.7,.45],[-.52,.405],[-.74,.47],[-.46,.39]])s(`#fff4e0`,a(e,t,120),1.7);let h=c(a(.28,.72,120),3,d([`#8fe4ff`,`#6fc8ff`,`#b4f2ff`]));s(`#6fd0ff`,a(.28,.72,126),14,.5);{let e=[];for(let t=0;t<1100;t++){let r=n()*6,i=r*1.25+n()*1.2,a=r*1.5+t%2*Math.PI;e.push(Math.cos(a)*i,Math.sin(a)*i*.5,(n()-.5)*.6)}let t=new ro;t.setAttribute(`position`,new Z(e,3));let i=new nl(t,new wc({size:.34,map:o,color:`#b9d2ff`,transparent:!0,depthWrite:!1,blending:2}));i.position.copy(a(-.25,.78,120)),i.lookAt(0,0,0),i.rotateZ(.5),r.add(i),s(`#ffe9cf`,a(-.25,.78,121),7,.9)}{let e=Array.from({length:13},(e,t)=>{let n=t/12*Math.PI*2;return a(-1.02-Math.sin(n)**3*.12,.2+(13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n))*.0075,150)});r.add(new yc(new ro().setFromPoints(e),new dc({color:`#7fb8ff`,transparent:!0,opacity:.45}))),e.slice(1).forEach(e=>s(`#e4f2ff`,e,3))}let g=new ti;for(let e=0;e<22;e++)s(e?`#8fd0ff`:`#ffffff`,new J(e*.7,e*.24,0),2.6*(1-e/24),.8*(1-e/22)**2,g);r.add(g);let _=new cm(`#fff6ea`,3.4);_.position.set(-6,3,5);let v=new lm(`#8fa4d8`,.22);e.add(_,v);let y=(e,t,n)=>{for(let r=0;r<7;r++){let s=new ns(new ho({map:o,color:`#ffffff`,transparent:!0,opacity:.95,depthWrite:!1}));s.position.copy(a(e+(r-3)*.035*n,t+Math.sin(r*2.1)*.018*n,150)),s.scale.setScalar((13+r%3*5)*n),i.add(s)}};for(let[e,t,n]of[[-.9,.2,1.2],[-.3,.42,1],[.35,.1,1.5],[.8,.45,1],[.1,.75,1.3],[-.65,.7,.9]])y(e,t,n);let b=[[.02,.14,`#ffb3d1`,`#fff6ea`],[-.5,.32,`#a9dcff`,`#ffeab0`],[.55,.3,`#b9efd6`,`#cbb5ff`],[.28,.6,`#ffd3a8`,`#ffffff`]].map(([e,t,n,r],o)=>{let s=new h2;for(let e=0;e<12;e++)s.add(new Sd(3,4,18,e/12*Math.PI*2,Math.PI/6,0,2.5),e%2?n:r,{p:[0,0,0],s:[1,1.12,1],mat:`matte`});s.box(1.1,.9,1.1,`#d9a878`,0,-5.6,0,{round:.1});for(let e of[-1,1])for(let t of[-1,1])s.tube([[e*.5,-4.7,t*.5],[e*1.2,-2.7,t*1.2]],.04,`#8a6a4a`,{seg:2,sides:4});let c=s.build({cast:!1,receive:!1});return c.position.copy(a(e,t,60+o*12)),c.userData.y=c.position.y,i.add(c),c});s(`#fff3c0`,a(-.1,.95,150),60,.9,i);let x=new X(`#030a1e`),S=new X(`#3a86f0`),C=0,w=.12,T=0,E=.12,D=26,O=26,k=rn.clamp;return{scene:e,cam:t,get fov(){return O},turn(e,t){T=k(T+e*D,-1.2,1.2),E=k(E+t*D,-.1,1)},zoom(e){O=k(O*e,6,42)},reset(){C=T=0,w=E=.12,D=O=26},step(n,o,s,c){let u=Math.min(1,n*8);C+=(T-C)*u,w+=(E-w)*u,D+=(O-D)*u,r.visible=c>.5,i.visible=!r.visible,e.background.copy(S).lerp(x,+(c>.5)),_.intensity=c>.5?3.4:2.2,v.intensity=c>.5?.22:3,l.rotation.y=-1.9+Math.sin(o*.05)*.1,f.rotation.y=o*.1,m.rotation.y=o*.12,h.rotation.y=o*.1,b.forEach((e,t)=>{e.position.y=e.userData.y+Math.sin(o*.5+t*2)*.8,e.rotation.y=o*.12+t});let d=o*.045%1;g.position.copy(a(-1.1+d*2.2,.75-d*.5,140)),t.aspect=s,t.fov=s<1?Math.min(100,D/s):D,t.rotation.set(w,C+Math.sin(o*.5)*.002,0,`YXZ`),t.updateProjectionMatrix(),t.updateMatrixWorld()}}}(),await it(),D=function(e,t){let n=document.createElement(`div`);n.id=`book`,n.hidden=!0,n.setAttribute(`role`,`dialog`),n.innerHTML=`<div class="tome"><i class="hand l"></i><i class="hand r"></i><div class="cover"></div><div class="page l"></div><div class="page r"></div><div class="leaf" hidden><div class="page r"></div><div class="page l"></div></div><button class="ribbon" aria-label="Go to the marked line"></button><button class="turn back" aria-label="Previous page"><svg viewBox="0 0 24 24"><path class="wave" d="M15 5l-7 7 7 7"/></svg></button><button class="turn next" aria-label="Next page"><svg viewBox="0 0 24 24"><path class="wave" d="M9 5l7 7-7 7"/></svg></button></div>`,document.body.append(n);let r=e=>n.querySelector(e),i=r(`.tome`),a=r(`.tome > .page.l`),o=r(`.tome > .page.r`),s=r(`.leaf`),c=s.children[0],l=s.children[1],u={},d=b6.wuthering,f=null,p=2,m=0,h=1,g=!1,_=0,v=null,y=!1;function b(e){let t=document.createElement(`canvas`).getContext(`2d`);t.font=y6;let n=new Map,r=e=>{let r=n.get(e);return r===void 0&&n.set(e,r=t.measureText(e).width),r},i=r(` `),a=[{kind:`title`},{kind:`quote`}],o=null,s=()=>{o={lines:[]},a.push(o)},c=e=>(o.lines.length>=25&&s(),o.lines.push(e),a.length-1);for(let t of e.split(`
`)){if(/^(CHAPTER [IVXL\d]+|LETTER \d+|PREFACE)$/.test(t)){s(),o.lines.push({},{t,kind:`head`},{});continue}let e=t.split(` `),n=t.indexOf(d.mark),a=[],l=22,u=!0,f=0,m=0,h=e=>{let t=a.join(` `),r={t,first:u,last:e};if(n>=0){let e=Math.max(0,n-m),i=Math.min(t.length,n+d.mark.length-m);i>e&&e<t.length&&(r.mark=[e,i])}let i=c(r);r.mark&&(p=i),m=f,a=[],l=0,u=!1};for(let t of e){let e=r(t);a.length&&l+i+e>372&&h(!1),l+=(a.length?i:0)+e,a.push(t),f+=t.length+1}h(!0)}return a}function x(e,t){e.replaceChildren();let n=f[t];if(e.classList.toggle(`none`,!n),!n)return;let r=(t,n,r=e)=>{let i=document.createElement(t===`mark`?`mark`:`div`);return t!==`mark`&&(i.className=t),i.textContent=n,r.append(i),i};if(n.kind===`title`)r(`big`,d.title),r(`by`,d.by),r(`by small`,d.year);else if(n.kind===`quote`)r(`love`,d.line),r(`by`,`♥`),r(`by small`,d.from);else{for(let e of n.lines){let t=r(`line`+(e.kind?` `+e.kind:``)+(e.first?` first`:``)+(e.t&&!e.last&&!e.kind?` full`:``),``);e.mark?(t.append(e.t.slice(0,e.mark[0])),r(`mark`,e.t.slice(...e.mark),t),t.append(e.t.slice(e.mark[1]))):t.textContent=e.t??``}r(`no`,t+1)}}let S=()=>{x(a,m),x(o,m+1),i.classList.toggle(`left`,y&&h===0),r(`.back`).disabled=m===0&&(!y||h===0),r(`.next`).disabled=m+2>=f.length&&(!y||h===1)},C=matchMedia(`(prefers-reduced-motion: reduce)`).matches;function w(e){if(e-=e%2,g||e===m||e<0||e>=f.length)return;t();let n=e>m;if(C)return m=e,S();g=!0,n?(x(c,m+1),x(l,e),x(o,e+1)):(x(c,e+1),x(l,m),x(a,e)),s.hidden=!1,v=s.animate([{transform:`rotateY(${n?0:-180}deg)`},{transform:`rotateY(${n?-180:0}deg)`}],{duration:620,easing:`cubic-bezier(.45,.05,.3,1)`}),v.onfinish=v.oncancel=()=>{g&&(g=!1,m=e,S(),s.hidden=!0,T())}}function T(){if(!_)return;let e=Math.sign(_),t=_-e;_=0,E(e),_=t,t&&(g?v.updatePlaybackRate(3):T())}function E(e){if(!f||g)_+=e,v?.updatePlaybackRate(3);else{if(y&&(e>0&&h===0||e<0&&h===1))return h=+(e>0),t(),S();y&&m+e*2>=0&&m+e*2<f.length&&(h=e>0?0:1),w(m+e*2)}}let D=()=>{y=innerWidth<innerHeight*.95;let e=y?470:1010,t=Math.min((innerWidth-(y?16:60))/e,(innerHeight-(y?150:90))/640,1.5);i.style.setProperty(`--s`,t),i.classList.toggle(`one`,y),f&&S()};addEventListener(`resize`,()=>n.hidden||D()),r(`.next`).onclick=()=>E(1),r(`.back`).onclick=()=>E(-1),r(`.ribbon`).onclick=()=>{if(!f)return;let e=m===p-p%2?0:p;h=e?p%2:1,e-e%2===m?S():w(e)};let O=null;return n.addEventListener(`pointerdown`,e=>{O=e.clientX}),n.addEventListener(`pointerup`,t=>{if(O===null)return;let n=t.clientX-O;if(O=null,t.target.closest(`button`))return;if(Math.abs(n)>45)return E(n<0?1:-1);if(!t.target.closest(`.tome`))return e();let r=i.getBoundingClientRect(),a=y?innerWidth*.4:r.left+r.width/2;E(m===0||t.clientX>a?1:-1)}),n.addEventListener(`wheel`,e=>{Math.abs(e.deltaY)>20&&E(e.deltaY>0?1:-1)},{passive:!0}),{root:n,turn:E,get at(){return m},get pages(){return f},get love(){return p},async show(e=`wuthering`){let t=d=b6[e],r=[{kind:`title`},{kind:`quote`}];if(n.setAttribute(`aria-label`,t.title),n.style.setProperty(`--cover`,t.cover),n.style.setProperty(`--ink2`,t.ink),n.hidden=!1,m=0,h=1,g=!1,_=0,v=null,s.getAnimations().forEach(e=>e.cancel()),s.hidden=!0,!u[e]){f=r,D(),f=null;try{let n=await fetch(new URL(`books/${t.file}.txt`,document.baseURI));if(!n.ok)throw Error(n.status);let r=await n.text();await document.fonts?.load(y6);let i=d;d=t,u[e]={pages:b(r),love:p},d=i}catch{return}if(d!==t||n.hidden)return}({pages:f,love:p}=u[e]),D(),T()},hide(){n.hidden=!0}}}(()=>S.things.held?S.things.put():sr(),()=>w3.tone(`triangle`,900,300,.12,.03));let G=document.createElement(`div`);G.id=`lens`,G.innerHTML=`<button aria-label="Zoom in">+</button><button aria-label="Zoom out">&minus;</button>`,document.body.append(G),G.children[0].onclick=()=>E.zoom(.72),G.children[1].onclick=()=>E.zoom(1.4);let gt=h3(e2),K={pos:new J,h:0,v:0,vy:0,spin:0};tt.add(gt.root),await it();let _t=Array.from({length:170},()=>({life:0,p:new J,v:new J,s:1})),vt=new ic(new vd(.11),new ls,170),yt=[`#4f8dff`,`#8a6bff`,`#4fe08a`,`#7fb8ff`,`#dfeaff`].map(e=>new X(e).multiplyScalar(2.6));for(let e=0;e<170;e++)vt.setColorAt(e,yt[e%5]);vt.frustumCulled=!1,tt.add(vt);let bt=0,xt=0,St=(e,t,n,r=0,i=0,a=0,o=1)=>{let s=_t[bt++%170];s.life=1,s.s=o,s.p.set(e,t,n),s.v.set(r,i,a)},Ct=(e,t,n)=>{for(let r=0;r<t;r++){let i=r*2.4,a=1-2*(r+.5)/t,o=Math.sqrt(1-a*a);St(e.x,e.y,e.z,Math.cos(i)*o*n,a*n+2,Math.sin(i)*o*n,1.7)}},wt={},Tt=new ui,Et=e=>{if(wt[e])return;wt[e]=!0;let t=e2.value;e2.value=e,Tt.add(ct.painter);let n=new yh(1024,{type:g,generateMipmaps:!1});new pm(.1,200,n).update(p8,Tt),ct.sky.material.uniforms[e?`uDark`:`uDay`].value=n.texture,e2.value=t};Et(1),await it();let en=null,tn=null,nn=null,on=0,sn=0,cn=1,ln=1,un=null,dn=!0,Y=null,fn=null,pn=null,mn=null,hn=null,gn=!1,_n=new Set,vn={fwd:0,turn:0,lift:0,boost:!1},yn={ArrowUp:`u`,KeyW:`u`,ArrowDown:`d`,KeyS:`d`,ArrowLeft:`l`,KeyA:`l`,ArrowRight:`r`,KeyD:`r`,ShiftLeft:`boost`,ShiftRight:`boost`,Space:`up`,KeyQ:`up`,KeyX:`down`,KeyC:`down`,KeyZ:`down`};addEventListener(`keydown`,e=>{if(!D.root.hidden&&e.code!==`Escape`)yn[e.code]===`l`||yn[e.code]===`r`?(e.preventDefault(),D.turn(yn[e.code]===`l`?-1:1)):e.code===`Space`&&!e.target.closest?.(`button`)&&(e.preventDefault(),D.turn(1));else if(F===`desk`&&e.code!==`Escape`){let t=S.keyboard.find(e.code);if(t>=0&&!e.repeat&&S.keyboard.press(t,!0),e.target===S.desktop.area){e.code===`Tab`?(e.preventDefault(),S.desktop.type({code:`Tab`})):/^(Arrow(Up|Down)|Page(Up|Down))$/.test(e.code)&&!e.shiftKey?(e.preventDefault(),S.desktop.key(e.code)):/^(Shift|Control|Alt|Meta)/.test(e.code)||S.desktop.key(e.code);return}if(e.target.closest?.(`button, a`))return;if(S.desktop.minimised){S.desktop.focus();return}e.code===`Enter`?(e.preventDefault(),ri()):[`Space`,`ArrowUp`,`ArrowDown`].includes(e.code)&&e.preventDefault()}else if(!(e.ctrlKey||e.metaKey||e.altKey)){if(e.code===`Escape`)s8.open?s8.hide():S.things.held?S.things.put():F?sr():ii();else if(F!==`book`&&!(e.target.closest?.(`button, a, .shots`)&&[`Enter`,`Space`,`ArrowLeft`,`ArrowRight`].includes(e.code))){if(o===`visit`&&e.code===`KeyE`)return gi();if(!s8.open){if(F===`telescope`){let t={l:[1,0],r:[-1,0],u:[0,1],d:[0,-1]}[yn[e.code]];t?(e.preventDefault(),E.turn(t[0]*.004,t[1]*.004)):e.key===`+`||e.key===`=`?E.zoom(.8):e.key===`-`&&E.zoom(1.25)}else if(F)(yn[e.code]||e.code===`Enter`)&&(e.preventDefault(),F===`arcade`?(e.repeat||yn[e.code]!==`up`&&e.code!==`Enter`||S.game.press(),yn[e.code]&&_n.add(yn[e.code])):F===`slots`?yn[e.code]===`d`?sr():e.repeat||S.slots.press():F===`sofa`&&(yn[e.code]===`l`||yn[e.code]===`r`)?e.repeat||gr(yn[e.code]===`l`?`prev`:`next`):F===`sofa`&&yn[e.code]===`up`?e.repeat||gr(`play`):yn[e.code]!==`l`&&yn[e.code]!==`r`&&sr());else{if(e.code===`KeyN`&&!e.repeat&&o===`room`)return document.querySelector(`#night`).click();o===`room`?[`l`,`r`,`u`,`d`].includes(yn[e.code])?(e.preventDefault(),_n.add(yn[e.code]),ne(),I||yn[e.code]!==`u`&&yn[e.code]!==`d`||lr()):(yn[e.code]===`up`||e.code===`Enter`)&&(e.preventDefault(),ri()):yn[e.code]?(e.preventDefault(),_n.add(yn[e.code]),yn[e.code]!==`boost`&&(tn=fn=null)):e.repeat||(e.code===`KeyE`||e.code===`Enter`?_i():e.code===`KeyH`?(w3.roar(),U.roll||=1):e.code===`KeyN`?document.querySelector(`#night`).click():e.code===`KeyR`?xi():e.code===`KeyM`&&s8.show(`projects`))}}}}}),addEventListener(`keyup`,e=>{_n.delete(yn[e.code]),F===`desk`&&S.keyboard.release(S.keyboard.find(e.code))}),addEventListener(`blur`,()=>_n.clear());let bn=document.querySelector(`#stick`),xn=bn.firstElementChild,Sn=new Map,Cn=new q,Tn=null,En=0,tr=new eh,nr=new q,rr=e.plots.map(e=>{let t=new Q(new ll(16,13,13));return t.position.copy(e.site).add(new J(0,5,0)),t.rotation.y=e.yaw,t.userData.act=e.id,t.updateMatrixWorld(),t}),ir=()=>o===`fly`||o===`walk`;function ar(e){if(S.things.put(),F!==e){if(or(),F=e,L=!0,z=te=0,_n.clear(),w3.hop(),document.body.dataset.spot=e,e===`sofa`&&hr(),e===`book`){let e=F;setTimeout(()=>F===e&&D.show(),c8?0:1900)}e===`telescope`&&E.reset(),e===`desk`&&S.desktop.focus(),ne(),n.style.cursor=``}}function or(){if(S.things.put(),!F)return;S.game.rest(),S.slots.drop(),T.lift(),T.hover(null),D.hide(),S.album.back(),S.headphones.wear(!1),S.desktop.blur(),S.keyboard.up(),_n.clear(),delete document.body.dataset.spot;let[e,t]=S.spots[F].stand;F=null,I={x:e,z:t,gx:e,gz:t,step:0},cr()}function sr(){F&&(L=!0,or())}let cr=()=>{d.getWorldDirection(A),j=M=Math.atan2(-A.x,-A.z),N=P=0};function lr(){I||(L=!0,I={x:u8(d.position.x,-4,12),z:u8(d.position.z,4,14),step:0},I.gx=I.x,I.gz=I.z,cr())}let ur=[[-7,-4,7.8,2.4],[-16,5.6,-5.8,14],[-16,3,-13,6],[-14.6,-1,-10.8,2.8],[14.4,0,18,11],[12.6,12.4,18,21.2],[-7,19.6,7,26],[8.4,20.8,18,26],[-16,15.2,-10.8,22],[-2.4,14.4,3.4,20],[5,1.4,9,5.4],[-9.4,21.4,-6.8,26]],dr=(e,t,n)=>{e[t]=u8(e[t],-13.4,13.8),e[n]=u8(e[n],0,22.6);for(let[r,i,a,o]of ur)if(e[t]>r&&e[t]<a&&e[n]>i&&e[n]<o){let s=[e[t]-r,a-e[t],e[n]-i,o-e[n]],c=s.indexOf(Math.min(...s));c===0?e[t]=r:c===1?e[t]=a:e[n]=c===2?i:o}},fr=S.things;Object.assign(fr.env,{read:e=>{S.desktop.blur(),D.show(e)},shut:()=>{D.hide(),F===`desk`&&S.desktop.focus()},audio:w3,pressed:()=>mr(),desktop:S.desktop,music:()=>{S.headphones.wear(!1),w3.on&&w3.music?.playing?(w3.music.stop(),w3.music.skip(1)):hr()}}),S.headphones.closeButton.onclick=()=>{S.headphones.wear(!1),F===`desk`&&S.desktop.focus()};let pr=new Q(new bd(.42,.58,40).rotateX(-Math.PI/2),new ls({color:`#a98bff`,transparent:!0,opacity:.8,depthWrite:!1}));pr.position.y=.09,pr.visible=!1,S.scene.add(pr);let mr=()=>document.querySelector(`#sound`).setAttribute(`aria-pressed`,w3.on),hr=()=>{w3.playMusic(),mr()},gr=e=>{w3.musicKey(e),mr()};function _r(e,t){if(F===`telescope`){Math.hypot(nr.x*r,nr.y*i)>Math.min(r,i)*.86&&sr();return}if(fr.use(e))return;if(e===`minimise`)return S.desktop.minimise(),ar(`desk`),S.desktop.focus();if(e===`key`){ar(`desk`);let e=t.instanceId,n=S.keyboard.list[e];if(!n)return;if(S.keyboard.press(e),n.code.startsWith(`Shift`))wr=!wr;else{if(n.code===`Escape`)return;S.desktop.type(n,wr),wr=!1}return S.desktop.focus()}if(e===`desktop`){let e=S.desktop.click(t.uv);ar(`desk`),e===`game`?S.desktop.restore():e===`note`&&S.desktop.focus();return}if(e===`cash`)return ar(`slots`),w.put(S.slots.empty());if(e===`wallet`){let e=w.take(50);e&&S.slots.add(e);return}if(e===`headphones`){ar(`desk`),w3.music?.stop(),S.headphones.wear(!S.headphones.on);return}if(e===`player`)return gr(C.press(t.uv));if(e===`lever`||e===`slots`&&F===`slots`)return ar(`slots`),S.slots.press();if(e?.startsWith(`tool:`))return ar(`vanity`),T.choose(+e.slice(5));if(e===`mirror`)return ar(`vanity`);if(e===`record`)return w3.music?.playing?gr(`next`):ar(`sofa`);if(e?.startsWith(`photo:`)){let t=F===`photos`;ar(`photos`),t&&S.album.take(+e.slice(6));return}if(e===F)return;if(S.spots[e])return ar(e);if(e===`floor`)return F?sr():lr(),I.gx=t.point.x,I.gz=t.point.z,dr(I,`gx`,`gz`),ne();if(e===`enter`)return ri();let n=ni(e);n?n.app?pi(n):bi(e):F&&sr()}let vr=e=>{let t=S.spots.arcade,n=A.copy(t.at).setZ(t.at.z-1.35).project(d).x,r=A.copy(t.at).setZ(t.at.z+1.35).project(d).x,i=e.clientX/innerWidth*2-1;S.game.aim(u8((i-n)/(r-n),0,1))},yr=new fo(ae,0),br=new J,xr=null,Sr=e=>{if(nr.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),xr=null,o===`room`){if(tr.setFromCamera(nr,d),w.root.visible&&F===`slots`&&tr.intersectObject(w.touch)[0])return`wallet`;if(C.root.visible&&(xr=tr.intersectObject(C.front)[0]))return`player`;{let e=tr.intersectObjects(S.hits,!0);xr=F===`vanity`&&e.find(e=>e.object.userData.act!==`vanity`)||e[0]}if(xr)return xr.object.userData.act;if(tr.ray.intersectPlane(yr,br)&&br.x>-15.4&&br.x<16.9&&br.z>-3&&br.z<24.9)return xr={point:br},`floor`;if(!I&&!F&&Math.abs(Math.atan2(Math.sin(j),Math.cos(j)))<.6)return`enter`;if(F&&S.spots[F].at)return;let e=tr.ray.direction,t=tr.ray.origin,n=Math.min(e.x?((e.x>0?15.8:-14.4)-t.x)/e.x:1e9,e.z?((e.z>0?23.6:-1.4)-t.z)/e.z:1e9);return xr={point:br.set(t.x+e.x*Math.max(0,n),0,t.z+e.z*Math.max(0,n))},`floor`}return tr.setFromCamera(nr,nt),!dn&&tr.ray.distanceToPoint(U.pos)<3.2?`dragon`:tr.intersectObjects(rr,!0)[0]?.object.userData.act},Cr=null,wr=!1,Tr=0;n.addEventListener(`pointerdown`,e=>{Sn.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY});try{n.setPointerCapture(e.pointerId)}catch{}if(En=0,Cr=null,o===`room`){let t=Sr(e);t===`lever`||F===`slots`&&t===`slots`?Cr=`lever`:F===`vanity`&&t===`mirror`?(Cr=`brush`,T.stroke(xr.uv)):F===`arcade`&&t===`arcade`&&(Cr=`ship`,S.game.press(),vr(e))}e.pointerType===`touch`&&ir()&&Tn===null&&(Tn=e.pointerId,bn.style.translate=`${e.clientX}px ${e.clientY}px`,xn.style.translate=`0 0`)}),n.addEventListener(`pointermove`,e=>{let t=Sn.get(e.pointerId);if(!t){if(e.pointerType===`mouse`){let t=(o===`room`||o===`visit`||ir())&&Sr(e);pr.visible=t===`floor`,pr.visible&&(pr.position.x=xr.point.x,pr.position.z=xr.point.z),F===`vanity`&&T.hover(t===`mirror`?xr.point:null),n.style.cursor=t===`lever`?`ns-resize`:t===`mirror`&&F===`vanity`?`none`:t?`pointer`:ir()||o===`room`?`grab`:``}return}let r=e.clientX-t.x,a=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,En=Math.max(En,Math.hypot(t.x-t.x0,t.y-t.y0)),e.pointerId===Tn){if(En<8)return;tn=fn=null,bn.classList.add(`on`),Cn.set(t.x-t.x0,t.y-t.y0);let e=Math.min(1,Cn.length()/56);Cn.setLength(e),xn.style.translate=`${Cn.x*56}px ${Cn.y*56}px`}else if(Cr===`lever`)En>6&&S.slots.drag((t.y-t.y0)/(i*.2));else if(Cr===`brush`){let t=Sr(e);T.hover(t===`mirror`?xr.point:null),t===`mirror`&&T.stroke(xr.uv)}else if(Cr===`ship`)vr(e);else if(o===`room`&&S.things.held)En>8&&S.things.spin(r,a);else if(F===`telescope`)E.turn(r/i*.018,a/i*.018);else if(F&&S.spots[F].at)Math.abs(t.x-t.x0)>40&&sr();else if(F===`desk`&&S.desktop.minimised&&S.desktop.noteOpen){z=u8(z+r*.004,-.6,.6),Tr+=a;let e=Math.trunc(Tr/18);e&&(Tr-=e*18,S.desktop.scroll(-e))}else F?(z=u8(z+r*.004,-1.1,1.1),te=u8(te+a*.003,-.9,.7)):o===`room`?En>8&&(M+=r*.0042,P=u8(P+a*.0025,-.4,.4),ne()):ir()&&e.pointerType===`mouse`&&(on-=r*.005,sn=u8(sn+a*.004,-.5,.9))});let Er=e=>{Sn.delete(e.pointerId),e.pointerId===Tn&&(Tn=null,Cn.set(0,0),bn.classList.remove(`on`));let t=Cr;if(Cr=null,t===`brush`)return T.lift();if(t===`ship`)return;if(t===`lever`&&En>6)return S.slots.drop(),ar(`slots`);if(e.type!==`pointerup`||En>8)return;let n=(o===`room`||o===`visit`||ir())&&Sr(e);if(o===`room`)return _r(n,xr);if(!n)return;if(n===`dragon`)return gi();let r=ni(n);r.app&&(o===`walk`||o===`visit`)&&r===Y?pi(r):bi(n)};n.addEventListener(`pointerup`,Er),n.addEventListener(`pointercancel`,Er),n.addEventListener(`wheel`,e=>{if(e.preventDefault(),!(o===`room`&&S.things.held)){if(F===`telescope`)return E.zoom(Math.exp(e.deltaY*.0012));if(F===`desk`&&S.desktop.minimised)return S.desktop.scroll(Math.sign(e.deltaY)*2);F?e.deltaY>0&&sr():I&&o===`room`||(o===`room`&&e.deltaY<0?ri():cn=u8(cn*Math.exp(e.deltaY*8e-4),.6,2))}},{passive:!1});let ni=t=>e.plots.find(e=>e.id===t);function ri(e){o===`room`&&(sr(),S.desktop.restore(!0),pr.visible=!1,s8.hide(!0),un=typeof e==`function`?e:null,_n.clear(),j=Math.atan2(Math.sin(j),Math.cos(j)),M=P=0,w3.chime(),me(`in`),c8&&(s=1))}function ii(){if(S.things.held)return S.things.put();if(F)return sr();pe()||o===`land`||o===`hop`||o===`mount`||(s8.hide(!0),tn=nn=fn=Y=mn=hn=null,dn=!0,_n.clear(),Cn.set(0,0),W(),on=sn=0,cn=1,s=+!c8,me(`out`),ai())}let ai=()=>{let e=document.querySelector(`#flash`);e.classList.remove(`go`),e.offsetWidth,e.classList.add(`go`)},oi=new J,si=new J,ci=(e,t,n=new J)=>n.copy(t).sub(e.centre).applyAxisAngle(ae,-e.yaw),di=[-10.5,4.6,6.5],fi=(e,t)=>{let n=ci(e,t,si);return e.centre.y+(Math.hypot(n.x,n.z-8.2)<3.4?.19:.02)};function pi(e){w3.chime(),w3.music?.hush(!0),_n.clear(),p8.setAnimationLoop(null),s8.app(e,()=>{w3.on&&w3.music?.hush(!1),xe=performance.now(),Se=10,p8.setAnimationLoop(Sa),n.focus()})}function mi(e){tn=fn=null,nn=Y=e,me(`visit`),U.v=U.vy=0,U.vel.set(0,0,0),K.v=0,_n.clear(),Cn.set(0,0),w3.chime(),gn=!0,s8.show(e.id)}function hi(e,t){tn=null,Y=e,_n.clear(),me(`land`);let n=e.at(0,1.9,8.2),r=n.distanceTo(U.pos);pn={t:0,len:Math.max(1.1,r/17),up:Math.max(0,r-8)*.16,from:U.pos.clone(),to:n,h:U.h+d8(U.h,e.yaw+Math.PI),then:t}}function gi(){(o===`walk`||o===`visit`)&&(s8.hide(!0),nn=fn=null,_n.clear(),w3.hop(),pn={t:0,from:K.pos.clone(),dragon:U.pos.clone()},Ct(K.pos,16,3),me(`mount`))}function _i(){o===`fly`?en&&hi(en):gi()}function vi(e){fn={p:e.at(0,0,3.5),plot:e}}function yi(e){dn=!1,Y=e,K.pos.copy(e.at(0,.02,3.5)),K.h=e.yaw,K.v=K.vy=0,U.pos.copy(e.at(...di)),U.h=e.yaw+Math.PI-.6,U.v=U.vy=U.turn=0,U.vel.set(0,0,0),ca=!0}function bi(t){let n=ni(t);if(!n)return;if(o===`room`)return ri(()=>bi(t));if(!ir()&&o!==`visit`)return;if(s8.hide(!0),c8)return yi(n),mi(n);if(!dn&&Y===n)return nn=null,me(`walk`),vi(n);if(!dn)return hn=t,gi();me(`fly`),nn=null;let r=function(e,t,n,r){let i=new J(Math.sin(n),0,Math.cos(n)),a=r.at(0,9,30),o=[t.clone()],s=t.clone().addScaledVector(i,7).add(new J(0,4,0));if(o.push(s),s.distanceTo(a)>34){let e=s.clone().lerp(a,.5),t=Math.hypot(e.x,e.z);if(t<30){let n=t>3?new J(e.x/t,0,e.z/t):new J(-r.out.z,0,r.out.x);e.x=n.x*30,e.z=n.z*30}e.y=Math.max(s.y,a.y)+7,o.push(e)}return o.push(a,r.pad.clone()),new wl(o,!1,`centripetal`)}(e,U.pos,U.h,n),i=r.getLength();tn={plot:n,route:r,len:i,d:0,v:Math.max(4,U.v),cruise:Math.max(24,i/3.8)}}function xi(){ir()&&(tn=fn=Y=mn=null,dn=!0,me(`fly`),W(),ca=!0,on=sn=0,cn=1)}function Si(){let e=location.hash.slice(1),t=ni(e);t?(yi(t),mi(t)):e===`projects`&&s8.show(`projects`)}s8.init({places:l8,onStart:ri,onGo:bi,onEnter:_i,onApp:e=>pi(ni(e)),onReset:xi,onLeave:ii,onLift:(e,t)=>{t?(_n.add(e),tn=fn=null):_n.delete(e)},onSound:()=>w3.toggle(),onNight:()=>(pe()?ue=1-ue:ln=de=+!ln,fe()),onClose:()=>{o===`visit`&&(me(`walk`),nn=null),n.focus()}}),addEventListener(`hashchange`,Si);let Ci=.5,wi=(e,t)=>[new X(e),new X(t)],Ti={sun:wi(`#fff4e2`,`#a4baff`),hs:wi(`#dfeaff`,`#5080f4`),hg:wi(`#9fb39a`,`#163472`),fog:wi(`#86b8ea`,`#142e80`)},Ei=(e,t,n)=>e.copy(Ti[t][0]).lerp(Ti[t][1],n);function ea(e){e2.value=e,Ei(ot.color,`sun`,e),Ei(at.color,`hs`,e),Ei(at.groundColor,`hg`,e),Ei(tt.fog.color,`fog`,e),ct.uFog.value.copy(tt.fog.color),e<1&&Et(0),ot.intensity=4.2-e*3,at.intensity=1.1+e*.25,tt.environmentIntensity=.7;for(let t of v2)t.emissiveIntensity=t.userData.base+e*.6;Ci=.28+e*.3}let ta=new J,na=new J,ra=new J,ia=new J,aa=new q,oa=new q,sa=new J,ca=!0,la=Math.PI,ua=(e,t,n)=>{let r=n.x-t.x,i=n.z-t.z,a=u8(((e.x-t.x)*r+(e.z-t.z)*i)/(r*r+i*i),0,.8);return Math.hypot(e.x-t.x-r*a,e.z-t.z-i*a)};function da(t,n){let a=r/i<.9,s=r>820;if(oa.set(0,0),o===`visit`&&nn){let e=nn.yaw+.16,t=25*(a?1.3:1);ia.copy(nn.site),ia.y+=nn.view.height,ra.set(nn.site.x+Math.sin(e)*t,ia.y+6,nn.site.z+Math.cos(e)*t),s?oa.x=Math.min(250,r*.2):oa.y=i*.29}else if(pe()){let e=Math.sin(n*.12)*(o===`room`?.1:.02)+Math.PI;ia.copy(U.pos).addScaledVector(sa.set(Math.sin(e),0,Math.cos(e)),5),ia.y+=2.2,ra.set(U.pos.x-Math.sin(e)*18.1,U.pos.y+6.6,U.pos.z-Math.cos(e)*18.1),la=Math.PI}else{let e=o===`walk`||o===`hop`||o===`mount`,n=d8(la,(e?K:U).h);(o!==`walk`||K.v>.5&&Math.abs(n)<2.5)&&(la+=n*(1-Math.exp(-t*(e?1.5:3.2))));let i=la+on,c=(e?.24:.31)+sn,l=(o===`walk`?9.5:e?13:o===`land`?16:19+Math.abs(U.v)*.13)*cn*(a?1.45:1);e?(ia.copy(o===`walk`?K.pos:gt.root.position),ia.y+=2,ra.set(ia.x-Math.sin(i)*Math.cos(c)*l,ia.y+Math.sin(c)*l,ia.z-Math.cos(i)*Math.cos(c)*l)):(ia.copy(U.pos).addScaledVector(sa.set(Math.sin(i),0,Math.cos(i)),5),ia.y+=2.2+U.vy*.12,ra.set(U.pos.x-Math.sin(i)*Math.cos(c)*l,U.pos.y+1+Math.sin(c)*l,U.pos.z-Math.cos(i)*Math.cos(c)*l));for(let e of ct.solids)Math.hypot(ra.x-e.c.x,ra.z-e.c.z)<e.r+2&&ra.y<e.c.y+2&&ra.y>e.c.y-6&&(ra.y=e.c.y+2);!Sn.size&&(dn?Math.abs(U.v)>3||tn:K.v>3)&&(on*=Math.exp(-t*.7),sn*=Math.exp(-t*.7)),s8.open&&s&&(oa.x=r*.16)}for(let t of e.plots)t.view.group.visible=!(o===`visit`&&nn&&t!==nn&&ua(t.site,ra,nn.site)<9);let c=ca||c8?1:1-Math.exp(-t*(o===`fly`?6.5:o===`visit`?2.4:o===`walk`?7:4));ca=!1,ta.lerp(ra,c),na.lerp(ia,c),aa.lerp(oa,c),nt.position.copy(ta),nt.lookAt(na),nt.setViewOffset(r,i,aa.x,aa.y,r,i),rt.position.copy(ta),rt.lookAt(na),ot.target.position.copy(dn?U.pos:K.pos),ot.position.copy(ot.target.position).add(H)}let fa=new er,pa=new an,ma=new J,ha=new J,ga=(e,t,n,r)=>{U.pos.x+=e*r,U.pos.y+=t*r,U.pos.z+=n*r;let i=U.vel.x*e+U.vel.y*t+U.vel.z*n;i<-9&&w3.bump(-i*.5),i<0&&t<.7&&(U.v*=Math.exp(i*.012)),t>.7&&U.vy<0&&(U.vy=0)};function _a(n){let a=t.value+=n;if(o===`in`){if((s=Math.min(1,s+n/1.9))>=1){s=0,I=null,j=M=0,me(`fly`),ca=!0,ai(),s8.started();let e=un;un=null,e?.()}}else o===`out`&&(s=Math.max(0,s-n/1.6))<=0&&me(`room`);if(tn){let e=tn.len-tn.d;tn.v+=(Math.min(tn.cruise,Math.max(1.5,e*1.7))-tn.v)*Math.min(1,n*2.5),tn.d=Math.min(tn.len,tn.d+tn.v*n);let t=tn.route.getPointAt(tn.d/tn.len),r=tn.route.getTangentAt(Math.min(1,tn.d/tn.len+.01));U.pos.copy(t);let i=e<14,a=d8(U.h,i?tn.plot.yaw+Math.PI-.5:Math.atan2(r.x,r.z));U.h+=a*Math.min(1,n*4),U.turn+=(u8(a*1.6,-1,1)-U.turn)*Math.min(1,n*5),U.v=tn.v,U.vy=r.y*tn.v,U.vel.copy(r).multiplyScalar(tn.v),e<2.5&&hi(tn.plot,`door`)}else{let r=o===`fly`&&!s8.open,i=e=>r&&_n.has(e)?1:0;vn.fwd=i(`u`)-i(`d`),vn.turn=i(`l`)-i(`r`),vn.lift=i(`up`)-i(`down`),vn.boost=!!i(`boost`),r&&Tn!==null&&En>=8&&(vn.fwd=Math.max(.35,1-Math.abs(Cn.y)*.3),vn.turn=-Cn.x,vn.lift=-Cn.y*1.1),dn&&o!==`land`?(ht.drive(n,vn),o===`fly`&&function(){for(let e of ct.solids){let t=U.pos.x-e.c.x,n=U.pos.z-e.c.z,r=Math.hypot(t,n)||1,i=U.pos.y-e.c.y;if(!(r>e.r+1.6||i>1.6||i<-e.depth)){if(i>-2.6)ga(0,1,0,1.6-i);else{let a=e.r*(1+i/e.depth)**.72+1.6;r<a&&ga(t/r,0,n/r,a-r)}}}for(let e of ct.spheres){ha.copy(U.pos).sub(e.p);let t=ha.length()||1;t<e.r+1.6&&(ga(ha.x/t,ha.y/t,ha.z/t,e.r+1.6-t),U.pos.x-=ha.z/t*.14,U.pos.z+=ha.x/t*.14)}for(let e of lt){if(U.pos.y>e.top+1.6||U.pos.y<e.y-1)continue;let t=U.pos.x-e.x,n=U.pos.z-e.z,r=t*e.c-n*e.s,i=t*e.s+n*e.c,a=u8(r,-e.hx,e.hx),o=u8(i,-e.hz,e.hz),s=r-a,c=i-o,l=Math.hypot(s,c);l>=1.6||(l<.01||U.pos.y>e.top?ga(0,1,0,e.top+1.6-U.pos.y):(s/=l,c/=l,ga(s*e.c+c*e.s,0,-s*e.s+c*e.c,1.6-l)))}let t=Math.hypot(U.pos.x,U.pos.z);t>e.far&&ga(-U.pos.x/t,0,-U.pos.z/t,(t-e.far)*.2),U.pos.y<-36&&(U.pos.y=-36,U.vy=Math.max(0,U.vy)),U.pos.y>62&&(U.pos.y=62,U.vy=Math.min(0,U.vy))}()):function(e,n){U.v*=Math.exp(-e*3),U.vy*=Math.exp(-e*3),U.turn*=Math.exp(-e*4),U.vel.set(0,0,0);let r=0,i=!1;if(o===`land`){pn.t=Math.min(1,pn.t+e/pn.len);let t=f8(pn.t);U.pos.lerpVectors(pn.from,pn.to,t),U.pos.y+=Math.sin(t*Math.PI)*pn.up,U.h+=d8(U.h,pn.h)*Math.min(1,e*4),pn.t>=1&&(Ct(Y.at(0,.5,8.2),30,7),w3.chime(),function(){let{then:e}=pn;dn=!1,w3.hop(),K.h=Y.yaw+Math.PI,K.v=K.vy=0,pn={t:0,from:gt.root.position.clone(),to:Y.at(0,.02,4.6),then:e},Ct(pn.from,16,3),me(`hop`)}())}else if(o!==`mount`&&(U.pos.lerp(ma.copy(Y.at(...di)).setY(Y.centre.y+di[1]+Math.sin(t.value*.9)*.5),1-Math.exp(-e*1.6)),U.h+=d8(U.h,Y.yaw+Math.PI-.6)*(1-Math.exp(-e*1.6))),o===`hop`||o===`mount`){let n=o===`mount`;pn.t=Math.min(1,pn.t+e/(n?1.25:1));let r=pn.t;if(n&&(U.pos.lerpVectors(pn.dragon,Y.at(0,3.4,8.2),f8(Math.min(1,r*1.5))),U.h+=d8(U.h,Y.yaw)*Math.min(1,e*5)),K.pos.lerpVectors(pn.from,n?oi:pn.to,f8(r)),K.pos.y+=Math.sin(r*Math.PI)*(n?3.6:2.6),K.h+=d8(K.h,n?U.h:Y.yaw+Math.PI)*Math.min(1,e*6),(bt%2||r<.9)&&St(K.pos.x,K.pos.y+1,K.pos.z,0,-1,0,1.2),gt.root.position.copy(K.pos),gt.root.rotation.set(0,K.h+f8(r)*Math.PI*2,0),gt.pose(e,t.value,`jump`),r<1)return;if(n){dn=!0,mn=Y,Y=null,U.vy=8,me(`fly`),la=U.h,Ct(oi,20,5);let e=hn;hn=null,e&&bi(e)}else Ct(K.pos,18,4),me(`walk`),pn.then&&vi(Y),gn=!1}else{if(o===`walk`){let t=0,a=0;if(fn){if(ma.copy(fn.p).sub(K.pos).setY(0),ma.length()<.5){let e=fn.plot;return fn=null,mi(e)}t=ma.x,a=ma.z,r=.8}else{let e=e=>!s8.open&&_n.has(e)?1:0,i=e(`u`)-e(`d`),o=e(`l`)-e(`r`);Tn!==null&&En>=8&&(i=-Cn.y,o=-Cn.x);let s=Math.min(1,Math.hypot(i,o));if(s>.1){let e=la+on+Math.atan2(o,i);t=Math.sin(e),a=Math.cos(e),r=s*(n.boost?1.5:1)}}r&&(K.h+=d8(K.h,Math.atan2(t,a))*(1-Math.exp(-e*11))),K.v+=(r*8.5-K.v)*(1-Math.exp(-e*9)),K.pos.x+=Math.sin(K.h)*K.v*e,K.pos.z+=Math.cos(K.h)*K.v*e;for(let e of lt){if(Math.abs(e.y-Y.centre.y)>.1||Math.hypot(K.pos.x-e.x,K.pos.z-e.z)>14)continue;let t=K.pos.x-e.x,n=K.pos.z-e.z,r=t*e.c-n*e.s,i=t*e.s+n*e.c,a=e.hx+.6-Math.abs(r),o=e.hz+.6-Math.abs(i);if(a>0&&o>0){let t=a<o?Math.sign(r)*a:0,n=a<o?0:Math.sign(i)*o;K.pos.x+=t*e.c+n*e.s,K.pos.z+=-t*e.s+n*e.c}}for(let e of ct.trunks){let t=K.pos.x-e.x,n=K.pos.z-e.z,r=Math.hypot(t,n);r<.8&&r>.001&&Math.abs(e.y-Y.centre.y)<1&&(K.pos.x+=t/r*(.8-r),K.pos.z+=n/r*(.8-r))}{let e=K.pos.x-Y.centre.x,t=K.pos.z-Y.centre.z,n=Math.hypot(e,t),r=Y.r*.88;n>r&&(K.pos.x-=e/n*(n-r),K.pos.z-=t/n*(n-r))}let o=fi(Y,K.pos);_n.has(`up`)&&K.pos.y<=o+.02&&(K.vy=10.5,w3.hop(),Ct(K.pos,8,2.5)),K.vy-=25*e,K.pos.y+=K.vy*e,K.pos.y<=o&&(K.pos.y=o,K.vy=0),i=K.pos.y>o+.15;let s=ci(Y,K.pos,si),c=Math.hypot(s.x,s.z-3.5);if(!gn&&c<1.9&&!fn&&!i)return mi(Y);c>3.2&&(gn=!1)}else K.pos.y=fi(Y,K.pos),K.h+=d8(K.h,Y.yaw-.1)*Math.min(1,e*5);gt.root.position.copy(K.pos),gt.root.rotation.set(0,K.h,0),gt.pose(e,t.value,i?`jump`:`walk`,Math.min(1.25,K.v/8.5))}}(n,vn)}ht.pose(n,a),ht.root.updateMatrixWorld(!0),ht.saddle.getWorldPosition(oi),dn&&(gt.root.position.copy(oi),ht.saddle.getWorldQuaternion(gt.root.quaternion),gt.pose(n,a,`ride`,Math.min(1,Math.abs(U.v)/24),u8(U.v/44,0,1))),w3.drive(o===`fly`?U.v*.6:0);for(let e of mt){ma.copy(e.mesh.position).sub(U.pos);let t=ma.length();o===`fly`&&t<4.3&&U.vel.lengthSq()>4&&(e.v.addScaledVector(ma.divideScalar(t||1),7).addScaledVector(U.vel,.55),e.spin.set(Math.sin(e.i*3+a),Math.cos(e.i*2+a),Math.sin(e.i+a)).multiplyScalar(5),U.v*=.93,w3.bump(9)),ma.copy(e.home).sub(e.mesh.position),ma.y+=Math.sin(a*1.1+e.i)*.3,e.v.addScaledVector(ma,n*1.1).multiplyScalar(Math.exp(-n*1.3)),e.mesh.position.addScaledVector(e.v,n),e.spin.multiplyScalar(Math.exp(-n*1.4)),e.r.addScaledVector(e.spin,n),e.r.multiplyScalar(Math.exp(-n*.9*Math.max(0,1-e.spin.length()))),e.mesh.rotation.set(e.r.x,e.r.y,e.r.z)}if(xt-=n,U.v>9&&xt<0){xt=U.v>25?.018:.04;let e=bt%2?6:-6;St(U.pos.x+Math.cos(U.h)*e,U.pos.y+.4,U.pos.z-Math.sin(U.h)*e,0,-.6,0)}if(_t.forEach((e,t)=>{e.life=Math.max(0,e.life-n*.9),e.v.multiplyScalar(Math.exp(-n*1.8)),e.p.addScaledVector(e.v,n),vt.setMatrixAt(t,fa.compose(e.p,pa,ma.setScalar(e.life*e.s)))}),vt.instanceMatrix.needsUpdate=!0,o===`fly`&&!tn&&!s8.open)for(let t of e.plots){let e=t.pad.distanceTo(U.pos);if(t===mn)e>17&&(mn=null);else if(e<9){hi(t);break}}if(en=null,o===`fly`&&!tn){let t=42;for(let n of e.plots){let e=n.pad.distanceTo(U.pos);e<t&&(t=e,en=n)}}s8.prompt(s8.open?``:o===`walk`?`ride`:en?`land`:``),Math.abs(ln-e2.value)>.001&&ea(u8(e2.value+Math.sign(ln-e2.value)*n*(c8?99:.8),0,1));for(let e of ut)e(c8?6:a);if(ct.update(a,dn?U.pos:K.pos,n),da(n,a),pe()){le!==ue&&(le=c8?ue:u8(le+Math.sign(ue-le)*n*1.2,0,1),S.light(le)),S.keyboard.step(n),S.desktop.step(n,s,F===`desk`),S.roll(n,F===`desk`),S.novel.step(n,F===`book`,c8),S.album.step(n,d,c8),S.headphones.step(n,d,c8),S.things.step(n,a,d,c8,w3.on&&w3.music?.playing?w3.music:null);let e=S.things.held;e!==(document.body.dataset.held??null)&&(e?document.body.dataset.held=e:delete document.body.dataset.held),o===`room`&&(S.slots.step(n),function(e){if(!I)return;let t=+!!_n.has(`u`)-!!_n.has(`d`),n=I.x,r=I.z;if(t)I.x-=Math.sin(j)*t*9*e,I.z-=Math.cos(j)*t*9*e,I.gx=I.x,I.gz=I.z;else{let t=I.gx-I.x,n=I.gz-I.z,r=Math.hypot(t,n),i=Math.min(r,Math.min(11,2+r*3)*e);r>.02&&(I.x+=t/r*i,I.z+=n/r*i)}dr(I,`x`,`z`),I.step+=Math.hypot(I.x-n,I.z-r)}(n)),F===`arcade`?R<.3&&S.game.step(n,+!!_n.has(`r`)-!!_n.has(`l`),_n.has(`up`)||_n.has(`u`)||Cr===`ship`):o===`room`&&(M+=(+!!_n.has(`l`)-!!_n.has(`r`))*n*1.7);let t=w3.on&&w3.music?.playing?w3.music:null;S.update(a,!!F,t),ce(a),w.step(d,n,o===`room`&&F===`slots`,a),va=F===`telescope`&&R<.3,G.classList.contains(`on`)!==va&&G.classList.toggle(`on`,va),va&&E.step(n,a,r/i,ue),C.step(d,n,o===`room`&&(F===`sofa`||t&&!S.things.held&&(!F||F===`bed`)),F===`sofa`,w3.on?w3.music:null,a),(F===`vanity`||o===`room`&&ba<2)&&(ba++,T.step(p8,n,a,F===`vanity`))}if(nt.updateMatrixWorld(),ir()&&!s8.open)for(let t of e.plots){ma.copy(t.site),ma.y+=t.view.height*2+4;let e=ma.distanceTo(U.pos);ma.project(nt),s8.label(t.id,ma.z<1,(ma.x*.5+.5)*r,(.5-ma.y*.5)*i,e,t===Y||e<24)}}let va=!1,ya=0,ba=0;function xa(){if(m.strength=pe()?.12+le*.16:Ci,!pe())return p.scene=tt,p.camera=nt,f.render();if(va)return p.scene=E.scene,p.camera=E.cam,f.render();(o!==`room`||ya++%(_e>2?3:2)==0&&(F?F===`sofa`||F===`desk`:Math.cos(j)>.2)&&S.glass.visible)&&(p8.setRenderTarget(u),p8.render(tt,rt),p8.setRenderTarget(null)),p.scene=S.scene,p.camera=d,f.render()}ea(1),ca=!0,c={camera:nt,sky:ct},he(),da(.016,0),V=15,await it(),await Te(tt,rt),x(1),n.removeEventListener(`click`,et),removeEventListener(`keydown`,et);function Sa(e){let t=(e-xe)/1e3;xe=e,_a(u8(t,0,.05)),xa(),!Ca&&o===`fly`&&function(){if(++wa<30)return;Ca=1;let e=p8.getContext(),t=e.drawingBufferWidth,n=new Uint8Array(t*4);e.readPixels(0,e.drawingBufferHeight>>1,t,1,e.RGBA,e.UNSIGNED_BYTE,n);let r=0;for(let e=0;e<n.length;e+=4)n[e]+n[e+1]+n[e+2]>24&&r++;r<t*.05&&(ve=!0,we(4))}(),function(e){if(ve||document.hidden)return;if(Se>0){Se--;return}if(be.push(e),be.length<16)return;let t=be.sort((e,t)=>e-t)[8];if(be=[],t<24)ye=0;else{if(ye&&t>ye*.93)return ve=!0,we(_e-1);_e===ge.length-1?ve=!0:(ye=t>55?0:t,we(_e+(t>55?2:1)),Ce.set(_e))}}(t*1e3)}let Ca=0,wa=0;_a(.016),p8.setRenderTarget(u),p8.render(tt,rt),p8.setRenderTarget(null),S.glass.material.map=u.texture,xa(),xe=performance.now(),p8.setAnimationLoop(Sa),document.body.classList.add(`playable`),Si(),l&&o===`room`&&!s8.open&&_r(l.act,l.hit)}():(s8.init({}),s8.flat());