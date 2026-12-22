(()=>{var rn=(r,t,e)=>()=>{if(e)throw e[0];try{return r&&(t=r(r=0)),t}catch(n){throw e=[n],n}};var kp=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Hp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Vp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function qs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function gf(){let r=qs("canvas");return r.style.display="block",r}function Vr(...r){let t="THREE."+r.shift();Ys?Ys("log",t,...r):console.log(t,...r)}function xf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Et(...r){r=xf(r);let t="THREE."+r.shift();if(Ys)Ys("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Pt(...r){r=xf(r);let t="THREE."+r.shift();if(Ys)Ys("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Cn(...r){let t=r.join(" ");t in Xu||(Xu[t]=!0,Et(...r))}function _f(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function oi(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[r&255]+Ze[r>>8&255]+Ze[r>>16&255]+Ze[r>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Zt(r,t,e){return Math.max(t,Math.min(e,r))}function bh(r,t){return(r%t+t)%t}function Wp(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Xp(r,t,e){return r!==t?(e-r)/(t-r):0}function Hr(r,t,e){return(1-e)*r+e*t}function qp(r,t,e,n){return Hr(r,t,1-Math.exp(-e*n))}function Yp(r,t=1){return t-Math.abs(bh(r,t*2)-t)}function Zp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Kp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Jp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function jp(r,t){return r+Math.random()*(t-r)}function $p(r){return r*(.5-Math.random())}function Qp(r){r!==void 0&&(qu=r);let t=qu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tm(r){return r*kr}function em(r){return r*rs}function nm(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function im(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function xa(r){return Math.pow(2,Math.floor(Math.log2(r)))}function sm(r,t,e,n,i){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),d=s((t-n)/2),u=a((t-n)/2),f=s((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*d,l*u,o*c);break;case"YZY":r.set(l*u,o*h,l*d,o*c);break;case"ZXZ":r.set(l*d,l*u,o*h,o*c);break;case"XZX":r.set(o*h,l*p,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*p,o*c);break;case"ZYZ":r.set(l*p,l*f,o*h,o*c);break;default:Et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Rl(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sh(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Th(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}function rm(){let r={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ee&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(i.r=Gs(i.r),i.g=Gs(i.g),i.b=Gs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ii?Gr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[tn]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:Zu,fromXYZ:Ku,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:Zu,fromXYZ:Ku,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}}),r}function vi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Gs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function fc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?To.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Et("Texture: Unable to serialize Texture."),{})}function _c(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}function Ac(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ts.fromArray(r,s);let o=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function sd(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=oi()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}function Xa(r,t,e,n,i,s){Os.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Lr.x=s*Os.x-i*Os.y,Lr.y=i*Os.x+s*Os.y):Lr.copy(Os),r.copy(t),r.x+=Lr.x,r.y+=Lr.y,r.applyMatrix4(Mf)}function bm(r,t,e,n,i,s,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Nn,o),l===null)return null;no.copy(o),no.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(no);return c<e.near||c>e.far?null:{distance:c,point:no.clone(),object:r}}function io(r,t,e,n,i,s,a,o,l,c){r.getVertexAttribute("position",o,Ka),r.getVertexAttribute("position",l,Ja),r.getVertexAttribute("position",c,ja);let h=bm(r,t,e,n,Ka,Ja,ja,dd);if(h){let d=new D;Js.getBarycoord(dd,Ka,Ja,ja,d),i&&(r.getVertexAttribute("uv",o,$a),r.getVertexAttribute("uv",l,Qa),r.getVertexAttribute("uv",c,to),h.uv=new Rt().addScaledVector($a,d.x).addScaledVector(Qa,d.y).addScaledVector(to,d.z)),s&&(r.getVertexAttribute("uv1",o,$a),r.getVertexAttribute("uv1",l,Qa),r.getVertexAttribute("uv1",c,to),h.uv1=new Rt().addScaledVector($a,d.x).addScaledVector(Qa,d.y).addScaledVector(to,d.z)),a&&(r.getVertexAttribute("normal",o,cd),r.getVertexAttribute("normal",l,hd),r.getVertexAttribute("normal",c,ud),h.normal=new D().addScaledVector(cd,d.x).addScaledVector(hd,d.y).addScaledVector(ud,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Js.getNormal(Ka,Ja,ja,u.normal),h.face=u,h.barycoord=d}return h}function lo(r,t,e,n,i,s,a){let o=r.geometry.attributes.position;if(Ro.fromBufferAttribute(o,i),Co.fromBufferAttribute(o,s),e.distanceSqToSegment(Ro,Co,Uc,bd)>n)return;Uc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Uc);if(!(c<t.near||c>t.far))return{distance:c,point:bd.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}function Ad(r,t,e,n,i,s,a){let o=Vc.distanceSqToPoint(r);if(o<e){let l=new D;Vc.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function vs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(Ed(i))i.isRenderTargetTexture?(Et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ed(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Je(r){let t={};for(let e=0;e<r.length;e++){let n=vs(r[e]);for(let i in n)t[i]=n[i]}return t}function Ed(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Am(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function wh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}function Bi(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function zr(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Cm(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Rd(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=e[s]*t;for(let l=0;l!==t;++l)i[a++]=r[o+l]}return i}function Im(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}function Sf(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function Pm(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function Lm(r,t,e,n,i){let s=(r-t)/(i-t);for(let a=0;a<8;a++){let o=Sf(s,t,e,n,i)-r;if(Math.abs(o)<1e-10)break;let l=Pm(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}function Cd(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function Id(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}function Nm(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ti;case"vector":case"vector2":case"vector3":case"vector4":return Vi;case"color":return na;case"quaternion":return wi;case"bool":case"boolean":return Si;case"string":return Ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Dm(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Nm(r.type);if(r.times===void 0){let n=[],i=[];Im(r.keys,n,i,"value"),r.times=n,r.values=i}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),zr(r.settings)&&(e.settings={inTangents:Bi(r.settings.inTangents,Float32Array),outTangents:Bi(r.settings.outTangents,Float32Array)}),e}function Pd(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Rh(r,t,e,n){let i=Vm(n);switch(e){case ph:return r*t;case Yo:return r*t/i.components*i.byteLength;case Zo:return r*t/i.components*i.byteLength;case Xi:return r*t*2/i.components*i.byteLength;case Ko:return r*t*2/i.components*i.byteLength;case mh:return r*t*3/i.components*i.byteLength;case Un:return r*t*4/i.components*i.byteLength;case Jo:return r*t*4/i.components*i.byteLength;case ha:case ua:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case da:case fa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case $o:case tl:return Math.max(r,16)*Math.max(t,8)/4;case jo:case Qo:return Math.max(r,8)*Math.max(t,8)/2;case el:case nl:case sl:case rl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case il:case pa:case al:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case pl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ml:case bl:case Sl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Tl:case wl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ma:case Al:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vm(r){switch(r){case ln:case hh:return{byteLength:1,components:1};case hr:case uh:case Mn:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case Yn:case Wo:case sn:return{byteLength:4,components:1};case dh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}var Fd,Jc,Od,ms,Bd,or,Nn,Xe,Ee,gs,lr,si,jc,$c,zd,xs,kd,Hd,Gd,Vd,Wd,Xd,qd,Yd,Qc,th,Zd,Kd,Jd,jd,$d,Qd,tf,ef,nf,xo,_o,vo,Vs,yo,Mo,bo,So,eh,sf,rf,Dn,nh,ih,sh,rh,ah,oh,lh,Bc,af,ch,Ci,Wi,oa,la,Qn,En,Ws,ce,cr,ca,Pe,Vo,ri,ln,hh,uh,hr,Wo,Yn,sn,Mn,Xo,qo,_s,dh,fh,ph,mh,Un,ti,ai,Yo,Zo,Xi,Ko,Jo,ha,ua,da,fa,jo,$o,Qo,tl,el,nl,il,sl,rl,pa,al,ol,ll,cl,hl,ul,dl,fl,pl,ml,gl,xl,_l,vl,yl,Ml,bl,Sl,Tl,wl,ma,Al,is,ss,mo,zc,kc,Hc,Gc,of,gh,ga,ur,lf,El,cf,Ii,ve,tn,Gr,ee,go,hf,uf,df,ff,xh,pf,mf,_h,vh,yh,Mh,Rn,Xs,Gp,Xu,Ys,vf,ei,Ze,qu,kr,rs,Cl,Ch,Rt,pe,Ih,D,uc,Yu,Ph,Ot,dc,Zu,Ku,Xt,Ts,To,am,Zs,om,pc,Le,Lh,$t,wo,We,Wr,Ao,Go,Ft,ws,Hn,lm,cm,Di,Ua,xn,Ju,ju,qn,Xr,hm,$u,As,fi,Fa,Er,um,dm,Qu,td,ed,nd,fm,Es,mc,gc,xc,ie,de,pm,Ks,yf,Gn,$i,At,Ke,qr,zi,Vn,pi,vc,mi,Rs,Cs,id,yc,Mc,bc,Sc,Tc,wc,Js,vn,gi,Wn,Oa,Is,Ps,Ls,Ui,Fi,Qi,Rr,Ba,za,ts,mm,Ae,ka,gm,fe,js,$s,oe,xm,Cr,Ec,an,_m,An,Rc,Ns,_n,Ir,Jn,Ha,Ga,ye,as,Qe,ki,Cc,vm,ym,Xn,Mm,en,Hi,Ds,Pr,Us,Fs,Os,Lr,Mf,Va,Nr,Wa,rd,Ic,ad,os,xi,Pc,qa,Ya,ls,Be,od,es,Za,ld,Ka,Ja,ja,cd,hd,ud,$a,Qa,to,Lc,eo,dd,no,Qt,Dr,fd,pd,md,Ur,so,Nc,gd,Dc,Yr,Qs,tr,xd,Sm,Zr,In,Bs,_d,ro,vd,Tm,Fr,Or,yi,ns,wm,ao,Gi,yd,Eo,er,Ro,Co,Md,Br,oo,Uc,bd,cs,Sd,Td,Kr,Jr,nr,wd,Vc,co,ho,Mi,jr,hs,bi,$r,Qr,yn,us,Io,ds,Pn,ta,ea,bf,Em,Rm,ze,Po,Ne,nn,Lo,No,ni,Do,Uo,Fo,Oo,on,Si,na,Ti,Bo,wi,Ai,Vi,ia,$n,zo,Tf,ii,_i,Wc,ir,zs,ko,fs,sr,Fc,Ld,Nd,rr,uo,fo,jn,sa,Oi,Dd,Ud,Ie,Xc,ps,qc,Ln,Ei,Yc,ra,Ri,Oc,aa,ks,Hs,ar,Ho,Ah,Um,Eh,Fm,Om,Bm,zm,km,Hm,Gm,po,Zc,ae,py,Nh,Kc,Dh=rn(()=>{Fd=0,Jc=1,Od=2,ms=1,Bd=2,or=3,Nn=0,Xe=1,Ee=2,gs=0,lr=1,si=2,jc=3,$c=4,zd=5,xs=100,kd=101,Hd=102,Gd=103,Vd=104,Wd=200,Xd=201,qd=202,Yd=203,Qc=204,th=205,Zd=206,Kd=207,Jd=208,jd=209,$d=210,Qd=211,tf=212,ef=213,nf=214,xo=0,_o=1,vo=2,Vs=3,yo=4,Mo=5,bo=6,So=7,eh=0,sf=1,rf=2,Dn=0,nh=1,ih=2,sh=3,rh=4,ah=5,oh=6,lh=7,Bc="attached",af="detached",ch=300,Ci=301,Wi=302,oa=303,la=304,Qn=1e3,En=1001,Ws=1002,ce=1003,cr=1004,ca=1005,Pe=1006,Vo=1007,ri=1008,ln=1009,hh=1010,uh=1011,hr=1012,Wo=1013,Yn=1014,sn=1015,Mn=1016,Xo=1017,qo=1018,_s=1020,dh=35902,fh=35899,ph=1021,mh=1022,Un=1023,ti=1026,ai=1027,Yo=1028,Zo=1029,Xi=1030,Ko=1031,Jo=1033,ha=33776,ua=33777,da=33778,fa=33779,jo=35840,$o=35841,Qo=35842,tl=35843,el=36196,nl=37492,il=37496,sl=37488,rl=37489,pa=37490,al=37491,ol=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,_l=37819,vl=37820,yl=37821,Ml=36492,bl=36494,Sl=36495,Tl=36283,wl=36284,ma=36285,Al=36286,is=2300,ss=2301,mo=2302,zc=2303,kc=2400,Hc=2401,Gc=2402,of=2500,gh=0,ga=1,ur=2,lf=3200,El=0,cf=1,Ii="",ve="srgb",tn="srgb-linear",Gr="linear",ee="srgb",go=7680,hf=519,uf=512,df=513,ff=514,xh=515,pf=516,mf=517,_h=518,vh=519,yh=35044,Mh="300 es",Rn=2e3,Xs=2001;Gp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gp.Float16Array=Float16Array);Xu={},Ys=null;vf={[xo]:xo,[vo]:bo,[yo]:yo,[Vs]:Mo,[_o]:_o,[bo]:vo,[So]:So,[Mo]:Vs},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,kr=Math.PI/180,rs=180/Math.PI;Cl={DEG2RAD:kr,RAD2DEG:rs,generateUUID:oi,clamp:Zt,euclideanModulo:bh,mapLinear:Wp,inverseLerp:Xp,lerp:Hr,damp:qp,pingpong:Yp,smoothstep:Zp,smootherstep:Kp,randInt:Jp,randFloat:jp,randFloatSpread:$p,seededRandom:Qp,degToRad:tm,radToDeg:em,isPowerOfTwo:nm,ceilPowerOfTwo:im,floorPowerOfTwo:xa,setQuaternionFromProperEuler:sm,normalize:Th,denormalize:Sh},Ch=class Ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;Rt=Ch,pe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[a+0],f=s[a+1],p=s[a+2],_=s[a+3];if(d!==_||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);g=Math.sin(g*v)/w,o=Math.sin(o*v)/w,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+_*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],u=s[a+1],f=s[a+2],p=s[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),f=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ih=class Ih{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uc.copy(this).projectOnVector(t),this.sub(uc)}reflect(t){return this.sub(uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ih.prototype.isVector3=!0;D=Ih,uc=new D,Yu=new pe,Ph=class Ph{constructor(t,e,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],_=i[0],m=i[3],g=i[6],v=i[1],w=i[4],y=i[7],A=i[2],M=i[5],x=i[8];return s[0]=a*_+o*v+l*A,s[3]=a*m+o*w+l*M,s[6]=a*g+o*y+l*x,s[1]=c*_+h*v+d*A,s[4]=c*m+h*w+d*M,s[7]=c*g+h*y+d*x,s[2]=u*_+f*v+p*A,s[5]=u*m+f*w+p*M,s[8]=u*g+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=u*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(t,e)),this}rotate(t){return Cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-t)),this}translate(t,e){return Cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;Ot=Ph,dc=new Ot,Zu=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xt=rm();To=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=qs("canvas")),Ts.width=t.width,Ts.height=t.height;let i=Ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=vi(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},am=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(fc(i[a].image)):s.push(fc(i[a]))}else s=fc(i);n.url=s}return e||(t.images[this.uuid]=n),n}};om=0,pc=new D,Le=class r extends ei{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=En,i=En,s=Pe,a=ri,o=Un,l=ln,c=r.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=oi(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Et(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Et(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case Ws:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case Ws:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=ch;Le.DEFAULT_ANISOTROPY=1;Lh=class Lh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(f+1)/2,A=(g+1)/2,M=(h+u)/4,x=(d+_)/4,S=(p+m)/4;return w>y&&w>A?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=M/n,s=x/n):y>A?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=M/i,s=S/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=x/s,i=S/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;$t=Lh,wo=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Le({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends wo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ce,this.minFilter=ce,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ao=class extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ce,this.minFilter=ce,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Go=class Go{constructor(t,e,n,i,s,a,o,l,c,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,d,u,f,p,_,m)}set(t,e,n,i,s,a,o,l,c,h,d,u,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Go().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ws.setFromMatrixColumn(t,0).length(),s=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lm,t,cm)}lookAt(t,e,n){let i=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Di.crossVectors(n,xn),Di.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Di.crossVectors(n,xn)),Di.normalize(),Ua.crossVectors(xn,Di),i[0]=Di.x,i[4]=Ua.x,i[8]=xn.x,i[1]=Di.y,i[5]=Ua.y,i[9]=xn.y,i[2]=Di.z,i[6]=Ua.z,i[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],w=n[7],y=n[11],A=n[15],M=i[0],x=i[4],S=i[8],P=i[12],R=i[1],N=i[5],F=i[9],C=i[13],O=i[2],B=i[6],q=i[10],G=i[14],$=i[3],X=i[7],Q=i[11],ut=i[15];return s[0]=a*M+o*R+l*O+c*$,s[4]=a*x+o*N+l*B+c*X,s[8]=a*S+o*F+l*q+c*Q,s[12]=a*P+o*C+l*G+c*ut,s[1]=h*M+d*R+u*O+f*$,s[5]=h*x+d*N+u*B+f*X,s[9]=h*S+d*F+u*q+f*Q,s[13]=h*P+d*C+u*G+f*ut,s[2]=p*M+_*R+m*O+g*$,s[6]=p*x+_*N+m*B+g*X,s[10]=p*S+_*F+m*q+g*Q,s[14]=p*P+_*C+m*G+g*ut,s[3]=v*M+w*R+y*O+A*$,s[7]=v*x+w*N+y*B+A*X,s[11]=v*S+w*F+y*q+A*Q,s[15]=v*P+w*C+y*G+A*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*f-c*u,w=o*f-c*d,y=o*u-l*d,A=a*f-c*h,M=a*u-l*h,x=a*d-o*h;return e*(_*v-m*w+g*y)-n*(p*v-m*A+g*M)+i*(p*w-_*A+g*x)-s*(p*y-_*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+i*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*o-n*a,w=e*l-i*a,y=e*c-s*a,A=n*l-i*o,M=n*c-s*o,x=i*c-s*l,S=h*_-d*p,P=h*m-u*p,R=h*g-f*p,N=d*m-u*_,F=d*g-f*_,C=u*g-f*m,O=v*C-w*F+y*N+A*R-M*P+x*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return t[0]=(o*C-l*F+c*N)*B,t[1]=(i*F-n*C-s*N)*B,t[2]=(_*x-m*M+g*A)*B,t[3]=(u*M-d*x-f*A)*B,t[4]=(l*R-a*C-c*P)*B,t[5]=(e*C-i*R+s*P)*B,t[6]=(m*y-p*x-g*w)*B,t[7]=(h*x-u*y+f*w)*B,t[8]=(a*F-o*R+c*S)*B,t[9]=(n*R-e*F-s*S)*B,t[10]=(p*M-_*y+g*v)*B,t[11]=(d*y-h*M-f*v)*B,t[12]=(o*P-a*N-l*S)*B,t[13]=(e*N-n*P+i*S)*B,t[14]=(_*w-p*A-m*v)*B,t[15]=(h*A-d*w+u*v)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,p=s*d,_=a*h,m=a*d,g=o*d,v=l*c,w=l*h,y=l*d,A=n.x,M=n.y,x=n.z;return i[0]=(1-(_+g))*A,i[1]=(f+y)*A,i[2]=(p-w)*A,i[3]=0,i[4]=(f-y)*M,i[5]=(1-(u+g))*M,i[6]=(m+v)*M,i[7]=0,i[8]=(p+w)*x,i[9]=(m-v)*x,i[10]=(1-(u+_))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=ws.set(i[0],i[1],i[2]).length(),o=ws.set(i[4],i[5],i[6]).length(),l=ws.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Hn.copy(this);let c=1/a,h=1/o,d=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,a,o=Rn,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,_;if(l)p=s/(a-s),_=a*s/(a-s);else if(o===Rn)p=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Xs)p=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Rn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,_;if(l)p=1/(a-s),_=a/(a-s);else if(o===Rn)p=-2/(a-s),_=-(a+s)/(a-s);else if(o===Xs)p=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Go.prototype.isMatrix4=!0;Ft=Go,ws=new D,Hn=new Ft,lm=new D(0,0,0),cm=new D(1,1,1),Di=new D,Ua=new D,xn=new D,Ju=new Ft,ju=new pe,qn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Et("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ju.setFromEuler(this),this.setFromQuaternion(ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hm=0,$u=new D,As=new pe,fi=new Ft,Fa=new D,Er=new D,um=new D,dm=new pe,Qu=new D(1,0,0),td=new D(0,1,0),ed=new D(0,0,1),nd={type:"added"},fm={type:"removed"},Es={type:"childadded",child:null},mc={type:"childremoved",child:null},gc=!0,xc=!0,ie=class r extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new D,e=new qn,n=new pe,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Ot}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=gc,this.matrixWorldAutoUpdate=xc,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Qu,t)}rotateY(t){return this.rotateOnAxis(td,t)}rotateZ(t){return this.rotateOnAxis(ed,t)}translateOnAxis(t,e){return $u.copy(t).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qu,t)}translateY(t){return this.translateOnAxis(td,t)}translateZ(t){return this.translateOnAxis(ed,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Er,Fa,this.up):fi.lookAt(Fa,Er,this.up),this.quaternion.setFromRotationMatrix(fi),i&&(fi.extractRotation(i.matrixWorld),As.setFromRotationMatrix(fi),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nd),Es.child=t,this.dispatchEvent(Es),Es.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fm),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nd),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,um),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc=t}};ie.DEFAULT_UP=new D(0,1,0);de=class extends ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},pm={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},$i={h:0,s:0,l:0};At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Xt.workingColorSpace){if(t=bh(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=_c(a,s,t+1/3),this.g=_c(a,s,t),this.b=_c(a,s,t-1/3)}return Xt.colorSpaceToWorking(this,i),this}setStyle(t,e=ve){function n(s){s!==void 0&&parseFloat(s)<1&&Et("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Et("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Et("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){let n=yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Et("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return Xt.workingToColorSpace(Ke.copy(this),t),Math.round(Zt(Ke.r*255,0,255))*65536+Math.round(Zt(Ke.g*255,0,255))*256+Math.round(Zt(Ke.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,i=Ke.g,s=Ke.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=ve){Xt.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,i=Ke.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL($i),Gn.s===0&&(Gn.h=$i.h),$i.s===0&&($i.h=Gn.h);let n=Hr(Gn.h,$i.h,e),i=Hr(Gn.s,$i.s,e),s=Hr(Gn.l,$i.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new At;At.NAMES=yf;qr=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},zi=class extends ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new D,pi=new D,vc=new D,mi=new D,Rs=new D,Cs=new D,id=new D,yc=new D,Mc=new D,bc=new D,Sc=new $t,Tc=new $t,wc=new $t,Js=class r{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Vn.subVectors(t,e),i.cross(Vn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Vn.subVectors(i,e),pi.subVectors(n,e),vc.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(pi),l=Vn.dot(vc),c=pi.dot(pi),h=pi.dot(vc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Sc.setScalar(0),Tc.setScalar(0),wc.setScalar(0),Sc.fromBufferAttribute(t,e),Tc.fromBufferAttribute(t,n),wc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Sc,s.x),a.addScaledVector(Tc,s.y),a.addScaledVector(wc,s.z),a}static isFrontFacing(t,e,n,i){return Vn.subVectors(n,e),pi.subVectors(t,e),Vn.cross(pi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Vn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;Rs.subVectors(i,n),Cs.subVectors(s,n),yc.subVectors(t,n);let l=Rs.dot(yc),c=Cs.dot(yc);if(l<=0&&c<=0)return e.copy(n);Mc.subVectors(t,i);let h=Rs.dot(Mc),d=Cs.dot(Mc);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Rs,a);bc.subVectors(t,s);let f=Rs.dot(bc),p=Cs.dot(bc);if(p>=0&&f<=p)return e.copy(s);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Cs,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return id.subVectors(s,i),o=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(id,o);let g=1/(m+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(s,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rr),Ba.subVectors(this.max,Rr),Is.subVectors(t.a,Rr),Ps.subVectors(t.b,Rr),Ls.subVectors(t.c,Rr),!Ac(mm,Is,Ps,Ls,Ba)))return!1;Ui.subVectors(Ps,Is),Fi.subVectors(Ls,Ps),Qi.subVectors(Is,Ls);let e=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-Qi.z,Qi.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,Qi.z,0,-Qi.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-Qi.y,Qi.x,0];return Ac(e,Is,Ps,Ls,Ba)?(za.crossVectors(Ui,Fi),e=[za.x,za.y,za.z],Ac(e,Is,Ps,Ls,Ba)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new D,new D,new D,new D,new D,new D,new D,new D],Wn=new D,Oa=new vn,Is=new D,Ps=new D,Ls=new D,Ui=new D,Fi=new D,Qi=new D,Rr=new D,Ba=new D,za=new D,ts=new D,mm=[1,0,0,0,1,0,0,0,1];Ae=new D,ka=new Rt,gm=0,fe=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yh,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=t!==void 0?Rl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ka.fromBufferAttribute(this,e),ka.applyMatrix3(t),this.setXY(e,ka.x,ka.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Th(t,this.array)}},js=class extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},$s=class extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},oe=class extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},xm=new vn,Cr=new D,Ec=new D,an=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xm.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Cr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(Ec)),this.expandByPoint(Cr.copy(t.center).sub(Ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_m=0,An=new Ft,Rc=new ie,Ns=new D,_n=new vn,Ir=new vn,Jn=new D,Ha=new D,Ga=new D,ye=class r extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hp(t)?$s:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ot().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Rc.lookAt(t),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(Ha.addVectors(this.boundingBox.min,_n.min),Ga.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ha),this.boundingBox.expandByPoint(Ga)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ha.addVectors(_n.min,Ir.min),Ga.addVectors(_n.max,Ir.max),_n.expandByPoint(Ha),_n.expandByPoint(Ga)):(_n.expandByPoint(Ir.min),_n.expandByPoint(Ir.max))}_n.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Jn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Jn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Jn.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(t,c),Jn.add(Ns)),i=Math.max(i,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;let h=new D,d=new D,u=new D,f=new Rt,p=new Rt,_=new Rt,m=new D,g=new D;function v(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,R),_.fromBufferAttribute(s,N),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(F),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(F),o[P].add(m),o[R].add(m),o[N].add(m),l[P].add(g),l[R].add(g),l[N].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,R=w.length;P<R;++P){let N=w[P],F=N.start,C=N.count;for(let O=F,B=Math.min(t.count,F+C);O<B;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new D,A=new D,M=new D,x=new D;function S(P){M.fromBufferAttribute(i,P),x.copy(M);let R=o[P];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),A.crossVectors(x,R);let F=A.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new D,s=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jn.fromBufferAttribute(t,e),Jn.normalize(),t.setXYZ(e,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new fe(u,h,d)}if(this.index===null)return Et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},as=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yh,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};Qe=new D,ki=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Rl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Th(t,this.data.array)}},Cc=new D,vm=new D,ym=new Ot,Xn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Cc.subVectors(n,e).cross(vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Cc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ym.getNormalMatrix(t),i=this.coplanarPoint(Cc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mm=0,en=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=lr,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=th,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Et(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Et(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hi=class extends en{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pr=new D,Us=new D,Fs=new D,Os=new Rt,Lr=new Rt,Mf=new Ft,Va=new D,Nr=new D,Wa=new D,rd=new Rt,Ic=new Rt,ad=new Rt,os=class extends ie{constructor(t=new Hi){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new as(e,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new ki(n,3,0,!1)),Ds.setAttribute("uv",new ki(n,2,3,!1))}this.geometry=Ds,this.material=t,this.center=new Rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),Mf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Fs.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Xa(Va.set(-.5,-.5,0),Fs,a,Us,i,s),Xa(Nr.set(.5,-.5,0),Fs,a,Us,i,s),Xa(Wa.set(.5,.5,0),Fs,a,Us,i,s),rd.set(0,0),Ic.set(1,0),ad.set(1,1);let o=t.ray.intersectTriangle(Va,Nr,Wa,!1,Pr);if(o===null&&(Xa(Nr.set(-.5,.5,0),Fs,a,Us,i,s),Ic.set(0,1),o=t.ray.intersectTriangle(Va,Wa,Nr,!1,Pr),o===null))return;let l=t.ray.origin.distanceTo(Pr);l<t.near||l>t.far||e.push({distance:l,point:Pr.clone(),uv:Js.getInterpolation(Pr,Va,Nr,Wa,rd,Ic,ad,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};xi=new D,Pc=new D,qa=new D,Ya=new D,ls=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Pc.copy(t).add(e).multiplyScalar(.5),qa.copy(e).sub(t).normalize(),Ya.copy(this.origin).sub(Pc);let s=t.distanceTo(e)*.5,a=-this.direction.dot(qa),o=Ya.dot(this.direction),l=-Ya.dot(qa),c=Ya.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=s*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Pc).addScaledVector(qa,u),f}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),i=xi.dot(xi)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,w=n.z-a.z,y=Math.abs(l),A=Math.abs(c),M=Math.abs(h),x,S,P,R,N,F,C,O,B,q,G,$;if(y>=A&&y>=M?(P=l,F=d,B=p,$=g,l>=0?(x=c,S=h,R=u,N=f,C=_,O=m,q=v,G=w):(x=h,S=c,R=f,N=u,C=m,O=_,q=w,G=v)):A>=M?(P=c,F=u,B=_,$=v,c>=0?(x=h,S=l,R=f,N=d,C=m,O=p,q=w,G=g):(x=l,S=h,R=d,N=f,C=p,O=m,q=g,G=w)):(P=h,F=f,B=m,$=w,h>=0?(x=l,S=c,R=d,N=u,C=p,O=_,q=g,G=v):(x=c,S=l,R=u,N=d,C=_,O=p,q=v,G=g)),P===0)return null;let X=x/P,Q=S/P,ut=1/P,vt=R-X*F,kt=N-Q*F,J=C-X*B,pt=O-Q*B,yt=q-X*$,ft=G-Q*$,st=yt*pt-ft*J,Lt=vt*ft-kt*yt,he=J*kt-pt*vt;if(i){if(st<0||Lt<0||he<0)return null}else if((st<0||Lt<0||he<0)&&(st>0||Lt>0||he>0))return null;let It=st+Lt+he;if(It===0)return null;let ne=ut*(st*F+Lt*B+he*$);return(It>0?ne<0:ne>0)?null:this.at(ne/It,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class extends en{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},od=new Ft,es=new ls,Za=new an,ld=new D,Ka=new D,Ja=new D,ja=new D,cd=new D,hd=new D,ud=new D,$a=new Rt,Qa=new Rt,to=new Rt,Lc=new $t,eo=new $t,dd=new D,no=new D,Qt=class extends ie{constructor(t=new ye,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){eo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Lc.fromBufferAttribute(a[c],e),o?eo.addScaledVector(Lc,d):eo.addScaledVector(Lc.sub(n),d))}n.add(eo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),es.copy(t.ray).recast(t.near),!(Za.containsPoint(es.origin)===!1&&(es.intersectSphere(Za,ld)===null||es.origin.distanceToSquared(ld)>(t.far-t.near)**2))&&(od.copy(s).invert(),es.copy(t.ray).applyMatrix4(od),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=w;y<A;y+=3){let M=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);i=io(this,g,t,n,c,h,d,M,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);i=io(this,a,t,n,c,h,d,v,w,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=w;y<A;y+=3){let M=y,x=y+1,S=y+2;i=io(this,g,t,n,c,h,d,M,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,w=m+1,y=m+2;i=io(this,a,t,n,c,h,d,v,w,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};Dr=new $t,fd=new $t,pd=new $t,md=new $t,Ur=new $t,so=new D,Nc=new an,gd=new Ft,Dc=new ls,Yr=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bc,this.bindMatrix=new Ft,this.bindMatrixInverse=new Ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new vn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,so),this.boundingBox.expandByPoint(so)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new an),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,so),this.boundingSphere.expandByPoint(so)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nc.copy(this.boundingSphere),Nc.applyMatrix4(i),t.ray.intersectsSphere(Nc)!==!1&&(gd.copy(i).invert(),Dc.copy(t.ray).applyMatrix4(gd),!(this.boundingBox!==null&&Dc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Dc)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Ur.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Ur),n.x=Ur.x,n.y=Ur.y,n.z=Ur.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new $t,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Bc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===af?this.bindMatrixInverse.copy(this.bindMatrix).invert():Et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;fd.fromBufferAttribute(i.attributes.skinIndex,t),pd.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Dr.copy(e),e.set(0,0,0,0)):(Dr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Dr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=pd.getComponent(s);if(a!==0){let o=fd.getComponent(s);md.copy(Dr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(md,a)}}return e.isVector4&&(e.w=Dr.w),e.applyMatrix4(this.bindMatrixInverse)}},Qs=class extends ie{constructor(){super(),this.isBone=!0,this.type="Bone"}},tr=class extends Le{constructor(t=null,e=1,n=1,i,s,a,o,l,c=ce,h=ce,d,u){super(null,a,o,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xd=new Ft,Sm=new Ft,Zr=class r{constructor(t=[],e=[]){this.uuid=oi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ft)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ft;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){let o=t[s]?t[s].matrixWorld:Sm;xd.multiplyMatrices(o,e[s]),xd.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new tr(e,t,t,Un,sn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],a=e[s];a===void 0&&(Et("Skeleton: No bone found with UUID:",s),a=new Qs),this.bones.push(a),this.boneInverses.push(new Ft().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},In=class extends fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new Ft,_d=new Ft,ro=[],vd=new vn,Tm=new Ft,Fr=new Qt,Or=new an,yi=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new In(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),vd.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Or.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),t.ray.intersectsSphere(Or)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Bs),_d.multiplyMatrices(n,Bs),Fr.matrixWorld=_d,Fr.raycast(t,ro);for(let a=0,o=ro.length;a<o;a++){let l=ro[a];l.instanceId=s,l.object=this,e.push(l)}ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new In(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(i*this.count),i,this.count,Yo,sn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new an,wm=new Rt(.5,.5),ao=new D,Gi=class{constructor(t=new Xn,e=new Xn,n=new Xn,i=new Xn,s=new Xn,a=new Xn){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn,n=!1){let i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],_=s[9],m=s[10],g=s[11],v=s[12],w=s[13],y=s[14],A=s[15];if(i[0].setComponents(c-a,f-h,g-p,A-v).normalize(),i[1].setComponents(c+a,f+h,g+p,A+v).normalize(),i[2].setComponents(c+o,f+d,g+_,A+w).normalize(),i[3].setComponents(c-o,f-d,g-_,A-w).normalize(),n)i[4].setComponents(l,u,m,y).normalize(),i[5].setComponents(c-l,f-u,g-m,A-y).normalize();else if(i[4].setComponents(c-l,f-u,g-m,A-y).normalize(),e===Rn)i[5].setComponents(c+l,f+u,g+m,A+y).normalize();else if(e===Xs)i[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=wm.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ao.x=i.normal.x>0?t.max.x:t.min.x,ao.y=i.normal.y>0?t.max.y:t.min.y,ao.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new Ft,Eo=class r{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];yd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Gi),n[i].setFromProjectionMatrix(yd,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Gi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}},er=class extends en{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ro=new D,Co=new D,Md=new Ft,Br=new ls,oo=new an,Uc=new D,bd=new D,cs=class extends ie{constructor(t=new ye,e=new er){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Ro.fromBufferAttribute(e,i-1),Co.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ro.distanceTo(Co);t.setAttribute("lineDistance",new oe(n,1))}else Et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(i),oo.radius+=s,t.ray.intersectsSphere(oo)===!1)return;Md.copy(i).invert(),Br.copy(t.ray).applyMatrix4(Md);let o=s/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let g=h.getX(_),v=h.getX(_+1),w=lo(this,t,Br,l,g,v,_);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),g=lo(this,t,Br,l,_,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let g=lo(this,t,Br,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=lo(this,t,Br,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};Sd=new D,Td=new D,Kr=class extends cs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Sd.fromBufferAttribute(e,i),Td.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Sd.distanceTo(Td);t.setAttribute("lineDistance",new oe(n,1))}else Et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jr=class extends cs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},nr=class extends en{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wd=new Ft,Vc=new ls,co=new an,ho=new D,Mi=class extends ie{constructor(t=new ye,e=new nr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(i),co.radius+=s,t.ray.intersectsSphere(co)===!1)return;wd.copy(i).invert(),Vc.copy(t.ray).applyMatrix4(wd);let o=s/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,_=f;p<_;p++){let m=c.getX(p);ho.fromBufferAttribute(d,m),Ad(ho,m,l,i,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,_=f;p<_;p++)ho.fromBufferAttribute(d,p),Ad(ho,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};jr=class extends Le{constructor(t=[],e=Ci,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hs=class extends Le{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bi=class extends Le{constructor(t,e,n=Yn,i,s,a,o=ce,l=ce,c,h=ti,d=1){if(h!==ti&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$r=class extends bi{constructor(t,e=Yn,n=Ci,i,s,a=ce,o=ce,l,c=ti){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yn=class r extends ye{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function p(_,m,g,v,w,y,A,M,x,S,P){let R=y/x,N=A/S,F=y/2,C=A/2,O=M/2,B=x+1,q=S+1,G=0,$=0,X=new D;for(let Q=0;Q<q;Q++){let ut=Q*N-C;for(let vt=0;vt<B;vt++){let kt=vt*R-F;X[_]=kt*v,X[m]=ut*w,X[g]=O,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[g]=M>0?1:-1,h.push(X.x,X.y,X.z),d.push(vt/x),d.push(1-Q/S),G+=1}}for(let Q=0;Q<S;Q++)for(let ut=0;ut<x;ut++){let vt=u+ut+B*Q,kt=u+ut+B*(Q+1),J=u+(ut+1)+B*(Q+1),pt=u+(ut+1)+B*Q;l.push(vt,kt,pt),l.push(kt,J,pt),$+=6}o.addGroup(f,$,P),f+=$,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},us=class r extends ye{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],f=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function v(){let y=new D,A=new D,M=0,x=(e-t)/n;for(let S=0;S<=s;S++){let P=[],R=S/s,N=R*(e-t)+t;for(let F=0;F<=i;F++){let C=F/i,O=C*l+o,B=Math.sin(O),q=Math.cos(O);A.x=N*B,A.y=-R*n+m,A.z=N*q,d.push(A.x,A.y,A.z),y.set(B,x,q).normalize(),u.push(y.x,y.y,y.z),f.push(C,1-R),P.push(p++)}_.push(P)}for(let S=0;S<i;S++)for(let P=0;P<s;P++){let R=_[P][S],N=_[P+1][S],F=_[P+1][S+1],C=_[P][S+1];(t>0||P!==0)&&(h.push(R,N,C),M+=3),(e>0||P!==s-1)&&(h.push(N,F,C),M+=3)}c.addGroup(g,M,0),g+=M}function w(y){let A=p,M=new Rt,x=new D,S=0,P=y===!0?t:e,R=y===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),p++;let N=p;for(let F=0;F<=i;F++){let O=F/i*l+o,B=Math.cos(O),q=Math.sin(O);x.x=P*q,x.y=m*R,x.z=P*B,d.push(x.x,x.y,x.z),u.push(0,R,0),M.x=B*.5+.5,M.y=q*.5*R+.5,f.push(M.x,M.y),p++}for(let F=0;F<i;F++){let C=A+F,O=N+F;y===!0?h.push(O,O+1,C):h.push(O+1,O,C),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Io=class r extends ye{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(s.slice(),3)),this.setAttribute("uv",new oe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new D,y=new D,A=new D;for(let M=0;M<e.length;M+=3)f(e[M+0],w),f(e[M+1],y),f(e[M+2],A),l(w,y,A,v)}function l(v,w,y,A){let M=A+1,x=[];for(let S=0;S<=M;S++){x[S]=[];let P=v.clone().lerp(y,S/M),R=w.clone().lerp(y,S/M),N=M-S;for(let F=0;F<=N;F++)F===0&&S===M?x[S][F]=P:x[S][F]=P.clone().lerp(R,F/N)}for(let S=0;S<M;S++)for(let P=0;P<2*(M-S)-1;P++){let R=Math.floor(P/2);P%2===0?(u(x[S][R+1]),u(x[S+1][R]),u(x[S][R])):(u(x[S][R+1]),u(x[S+1][R+1]),u(x[S+1][R]))}}function c(v){let w=new D;for(let y=0;y<s.length;y+=3)w.x=s[y+0],w.y=s[y+1],w.z=s[y+2],w.normalize().multiplyScalar(v),s[y+0]=w.x,s[y+1]=w.y,s[y+2]=w.z}function h(){let v=new D;for(let w=0;w<s.length;w+=3){v.x=s[w+0],v.y=s[w+1],v.z=s[w+2];let y=m(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;a.push(y,1-A)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let w=a[v+0],y=a[v+2],A=a[v+4],M=Math.max(w,y,A),x=Math.min(w,y,A);M>.9&&x<.1&&(w<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function f(v,w){let y=v*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function p(){let v=new D,w=new D,y=new D,A=new D,M=new Rt,x=new Rt,S=new Rt;for(let P=0,R=0;P<s.length;P+=9,R+=6){v.set(s[P+0],s[P+1],s[P+2]),w.set(s[P+3],s[P+4],s[P+5]),y.set(s[P+6],s[P+7],s[P+8]),M.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),A.copy(v).add(w).add(y).divideScalar(3);let N=m(A);_(M,R+0,v,N),_(x,R+2,w,N),_(S,R+4,y,N)}}function _(v,w,y,A){A<0&&v.x===1&&(a[w]=v.x-1),y.x===0&&y.z===0&&(a[w]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}},ds=class r extends Io{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Pn=class r extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let w=0;w<c;w++){let y=w*d-s;p.push(y,-v,0),_.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let w=v+c*g,y=v+c*(g+1),A=v+1+c*(g+1),M=v+1+c*g;f.push(w,y,M),f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},ta=class r extends ye{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new D,p=new Rt;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let g=s+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<i;_++){let m=_*(n+1);for(let g=0;g<n;g++){let v=g+m,w=v,y=v+n+1,A=v+n+2,M=v+1;o.push(w,y,M),o.push(y,A,M)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ea=class r extends ye{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],w=g/n,y=a+w*o,A=t*Math.cos(y),M=Math.sqrt(t*t-A*A),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let P=S/e,R=i+P*s;d.x=-M*Math.cos(R),d.y=A,d.z=M*Math.sin(R),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(P+x,1-w),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let w=h[g][v+1],y=h[g][v],A=h[g+1][v],M=h[g+1][v+1];(g!==0||a>0)&&f.push(w,y,M),(g!==n-1||l<Math.PI)&&f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};bf={clone:vs,merge:Je},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends en{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new At().setHex(i.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Po=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ne=class extends en{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nn=class extends Ne{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Lo=class extends en{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends en{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ni=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends ni{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hc:s=t,o=2*e-n;break;case Gc:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:a=t,l=2*n-e;break;case Gc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,w=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let A=0;A!==o;++A)s[A]=g*a[h+A]+v*a[c+A]+w*a[l+A]+y*a[d+A];return s}},Uo=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Fo=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Oo=class extends ni{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),_=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*_+a[l+m]*p;return s}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=f*u+p*2,v=d[g],w=d[g+1],y=t*u+p*2,A=h[y],M=h[y+1],x=Lm(n,e,v,A,i);s[p]=Sf(x,_,w,M,m)}return s}};on=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bi(e,this.TimeBufferType),this.values=Bi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bi(t.times,Array),values:Bi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),zr(t.settings)&&(n.settings={inTangents:Bi(t.settings.inTangents,Array),outTangents:Bi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case is:e=this.InterpolantFactoryMethodDiscrete;break;case ss:e=this.InterpolantFactoryMethodLinear;break;case mo:e=this.InterpolantFactoryMethodSmooth;break;case zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Et("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return is;case this.InterpolantFactoryMethodLinear:return ss;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;zr(this.settings)&&(Cd(this.settings.inTangents,t),Cd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;zr(this.settings)&&(Id(this.settings.inTangents,t),Id(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Pt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Pt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Vp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Pt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===mo,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let _=e[d+p];if(_!==e[u+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,zr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=ss;Si=class extends on{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=is;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;na=class extends on{constructor(t,e,n,i){super(t,e,n,i)}};na.prototype.ValueTypeName="color";Ti=class extends on{constructor(t,e,n,i){super(t,e,n,i)}};Ti.prototype.ValueTypeName="number";Bo=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)pe.slerpFlat(s,0,a,c-o,a,c,l);return s}},wi=class extends on{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}};wi.prototype.ValueTypeName="quaternion";wi.prototype.InterpolantFactoryMethodSmooth=void 0;Ai=class extends on{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=is;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;Vi=class extends on{constructor(t,e,n,i){super(t,e,n,i)}};Vi.prototype.ValueTypeName="vector";ia=class{constructor(t="",e=-1,n=[],i=of){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Dm(n[a]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,a=n.length;s!==a;++s)e.push(on.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=Cm(l);l=Rd(l,1,h),c=Rd(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Ti(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(s);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};$n={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(Pd(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!Pd(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};zo=class{constructor(t,e,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tf=new zo,ii=class{constructor(t){this.manager=t!==void 0?t:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ii.DEFAULT_MATERIAL_NAME="__DEFAULT";_i={},Wc=class extends Error{constructor(t,e){super(t),this.response=e}},ir=class extends ii{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=$n.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(_i[t]!==void 0){_i[t].push({onLoad:e,onProgress:n,onError:i});return}_i[t]=[],_i[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Et("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=_i[t],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,_=0,m=new ReadableStream({start(g){v();function v(){d.read().then(({done:w,value:y})=>{if(w)g.close();else{_+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let M=0,x=h.length;M<x;M++){let S=h[M];S.onProgress&&S.onProgress(A)}g.enqueue(y),v()}},w=>{g.error(w)})}}});return new Response(m)}else throw new Wc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{$n.add(`file:${t}`,c);let h=_i[t];delete _i[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=_i[t];if(h===void 0)throw this.manager.itemError(t),c;delete _i[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},zs=new WeakMap,ko=class extends ii{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=$n.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let d=zs.get(a);d===void 0&&(d=[],zs.set(a,d)),d.push({onLoad:e,onError:i})}return a}let o=qs("img");function l(){h(),e&&e(this);let d=zs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}zs.delete(this),s.manager.itemEnd(t)}function c(d){h(),i&&i(d),$n.remove(`image:${t}`);let u=zs.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}zs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$n.add(`image:${t}`,o),s.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},fs=class extends ii{constructor(t){super(t)}load(t,e,n,i){let s=new Le,a=new ko(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},sr=class extends ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fc=new Ft,Ld=new D,Nd=new D,rr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ld),Nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uo=new D,fo=new pe,jn=new D,sa=class extends ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uo,fo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(uo,fo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,jn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Oi=new D,Dd=new Rt,Ud=new Rt,Ie=class extends sa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,Dd,Ud),e.subVectors(Ud,Dd)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xc=class extends rr{constructor(){super(new Ie(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=rs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ps=class extends sr{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ie.DEFAULT_UP),this.updateMatrix(),this.target=new ie,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Xc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},qc=class extends rr{constructor(){super(new Ie(90,1,.5,500)),this.isPointLightShadow=!0}},Ln=class extends sr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ei=class extends sa{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yc=class extends rr{constructor(){super(new Ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ie.DEFAULT_UP),this.updateMatrix(),this.target=new ie,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ri=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Oc=new WeakMap,aa=class extends ii{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Et("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Et("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=$n.get(`image-bitmap:${t}`);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(c=>{Oc.has(a)===!0?(i&&i(Oc.get(a)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(c),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return $n.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Oc.set(l,c),$n.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});$n.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ks=-90,Hs=1,ar=class extends ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ie(ks,Hs,t,e);i.layers=this.layers,this.add(i);let s=new Ie(ks,Hs,t,e);s.layers=this.layers,this.add(s);let a=new Ie(ks,Hs,t,e);a.layers=this.layers,this.add(a);let o=new Ie(ks,Hs,t,e);o.layers=this.layers,this.add(o);let l=new Ie(ks,Hs,t,e);l.layers=this.layers,this.add(l);let c=new Ie(ks,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ho=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ah="\\[\\]\\.:\\/",Um=new RegExp("["+Ah+"]","g"),Eh="[^"+Ah+"]",Fm="[^"+Ah.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Hm=new RegExp("^"+Om+Bm+zm+km+"$"),Gm=["material","materials","bones","map"],po=["__proto__","constructor","prototype"],Zc=class{constructor(t,e,n){let i=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(t){let e=Hm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Gm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Et("PropertyBinding: No target node found for track: "+this.path+".");return}if(po.includes(n)||po.includes(e.objectIndex)||po.includes(i)||po.includes(s)){Pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=Zc;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];py=new Float32Array(1),Nh=class Nh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};Nh.prototype.isMatrix2=!0;Kc=Nh;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function qf(){let r=null,t=!1,e=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Xm(r){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let p=1;p<u.length;p++){let _=u[f],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];r.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}function Nl(r,t,e){return new ya(r,{minFilter:ri,generateMipmaps:t,type:Mn,colorSpace:tn,depthBuffer:e})}function pr(r,t,e){return new ze({name:r,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:Xe,blending:gs,depthTest:!1,depthWrite:!1})}function wf(r){return pr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Af(r){return pr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Ex(){return pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function Cx(r,t,e,n,i,s){let a=new At(0),o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function _(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Ci||x===Wi||x===oa||x===la)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(A):M=t.get(M)}return M}function m(A){let M=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Oh(r)),x.renderTarget=p.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(A){let M=!1,x=_(A);x===null?w(a,o):x&&x.isColor&&(w(x,1),M=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(A,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new Qt(new yn(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:vs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yf),c.material.toneMapped=Xt.getTransfer(x.colorSpace)!==ee,(h!==x||d!==x.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=r.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qt(new Pn(2,2),new ze({name:"BackgroundMaterial",uniforms:vs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(x.colorSpace)!==ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=r.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,M){A.getRGB(Il,wh(r)),e.buffers.color.setClear(Il.r,Il.g,Il.b,M,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:g,addToRenderList:v,dispose:y}}function Ix(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,a=!1;function o(N,F,C,O,B){let q=!1,G=d(N,O,C,F);s!==G&&(s=G,c(s.object)),q=f(N,O,C,B),q&&p(N,O,C,B),B!==null&&t.update(B,r.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(N,F,C,O),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return r.createVertexArray()}function c(N){return r.bindVertexArray(N)}function h(N){return r.deleteVertexArray(N)}function d(N,F,C,O){let B=O.wireframe===!0,q=n[F.id];q===void 0&&(q={},n[F.id]=q);let G=N.isInstancedMesh===!0?N.id:0,$=q[G];$===void 0&&($={},q[G]=$);let X=$[C.id];X===void 0&&(X={},$[C.id]=X);let Q=X[B];return Q===void 0&&(Q=u(l()),X[B]=Q),Q}function u(N){let F=[],C=[],O=[];for(let B=0;B<e;B++)F[B]=0,C[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:C,attributeDivisors:O,object:N,attributes:{},index:null}}function f(N,F,C,O){let B=s.attributes,q=F.attributes,G=0,$=C.getAttributes();for(let X in $)if($[X].location>=0){let ut=B[X],vt=q[X];if(vt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(vt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(vt=N.instanceColor)),ut===void 0||ut.attribute!==vt||vt&&ut.data!==vt.data)return!0;G++}return s.attributesNum!==G||s.index!==O}function p(N,F,C,O){let B={},q=F.attributes,G=0,$=C.getAttributes();for(let X in $)if($[X].location>=0){let ut=q[X];ut===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ut=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ut=N.instanceColor));let vt={};vt.attribute=ut,ut&&ut.data&&(vt.data=ut.data),B[X]=vt,G++}s.attributes=B,s.attributesNum=G,s.index=O}function _(){let N=s.newAttributes;for(let F=0,C=N.length;F<C;F++)N[F]=0}function m(N){g(N,0)}function g(N,F){let C=s.newAttributes,O=s.enabledAttributes,B=s.attributeDivisors;C[N]=1,O[N]===0&&(r.enableVertexAttribArray(N),O[N]=1),B[N]!==F&&(r.vertexAttribDivisor(N,F),B[N]=F)}function v(){let N=s.newAttributes,F=s.enabledAttributes;for(let C=0,O=F.length;C<O;C++)F[C]!==N[C]&&(r.disableVertexAttribArray(C),F[C]=0)}function w(N,F,C,O,B,q,G){G===!0?r.vertexAttribIPointer(N,F,C,B,q):r.vertexAttribPointer(N,F,C,O,B,q)}function y(N,F,C,O){_();let B=O.attributes,q=C.getAttributes(),G=F.defaultAttributeValues;for(let $ in q){let X=q[$];if(X.location>=0){let Q=B[$];if(Q===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let ut=Q.normalized,vt=Q.itemSize,kt=t.get(Q);if(kt===void 0)continue;let J=kt.buffer,pt=kt.type,yt=kt.bytesPerElement,ft=pt===r.INT||pt===r.UNSIGNED_INT||Q.gpuType===Wo;if(Q.isInterleavedBufferAttribute){let st=Q.data,Lt=st.isInterleavedBuffer===!0?st.stride:st.itemSize,he=Q.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let It=0;It<X.locationSize;It++)g(X.location+It,st.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let It=0;It<X.locationSize;It++)m(X.location+It);r.bindBuffer(r.ARRAY_BUFFER,J);for(let It=0;It<X.locationSize;It++)w(X.location+It,vt/X.locationSize,pt,ut,Lt*yt,(he+vt/X.locationSize*It)*yt,ft)}else{if(Q.isInstancedBufferAttribute){for(let st=0;st<X.locationSize;st++)g(X.location+st,Q.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let st=0;st<X.locationSize;st++)m(X.location+st);r.bindBuffer(r.ARRAY_BUFFER,J);for(let st=0;st<X.locationSize;st++)w(X.location+st,vt/X.locationSize,pt,ut,vt*yt,vt/X.locationSize*st*yt,ft)}}else if(G!==void 0){let ut=G[$];if(ut!==void 0)switch(ut.length){case 2:r.vertexAttrib2fv(X.location,ut);break;case 3:r.vertexAttrib3fv(X.location,ut);break;case 4:r.vertexAttrib4fv(X.location,ut);break;default:r.vertexAttrib1fv(X.location,ut)}}}}v()}function A(){P();for(let N in n){let F=n[N];for(let C in F){let O=F[C];for(let B in O){let q=O[B];for(let G in q)h(q[G].object),delete q[G];delete O[B]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let C in F){let O=F[C];for(let B in O){let q=O[B];for(let G in q)h(q[G].object),delete q[G];delete O[B]}}delete n[N.id]}function x(N){for(let F in n){let C=n[F];for(let O in C){let B=C[O];if(B[N.id]===void 0)continue;let q=B[N.id];for(let G in q)h(q[G].object),delete q[G];delete B[N.id]}}}function S(N){for(let F in n){let C=n[F],O=N.isInstancedMesh===!0?N.id:0,B=C[O];if(B!==void 0){for(let q in B){let G=B[q];for(let $ in G)h(G[$].object),delete G[$];delete B[q]}delete C[O],Object.keys(C).length===0&&delete n[F]}}}function P(){R(),a=!0,s!==i&&(s=i,c(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Px(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Lx(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==Un&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ln&&x!==sn&&!S&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Et("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:A,samples:M}}function Nx(r){let t=this,e=null,n=0,i=!1,s=!1,a=new Xn,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=r.get(d);if(!i||p===null||p.length===0||s&&!m)s?h(null):c();else{let v=s?0:n,w=v*4,y=g.clippingState||null;l.value=y,y=h(p,u,w,f);for(let A=0;A!==w;++A)y[A]=e[A];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,y=f;w!==_;++w,y+=4)a.copy(d[w]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function zx(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zf}u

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
	`)}function kx(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kf}},`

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
	`)}function Hx(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ux}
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
	`)}function Gx(r){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===oa||f===la)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new ya(p.height);return _.fromEquirectangularTexture(r,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===oa||f===la,_=f===Ci||f===Wi;if(p||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new fr(r)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new fr(r)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===oa?u.mapping=Ci:f===la&&(u.mapping=Wi),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Vx(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Cn("WebGLRenderer: "+n+" extension not supported."),i}}}function Wx(r,t,e,n){let i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let _=s.get(p);_&&(t.remove(_),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],r.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,w=m.count>=65535?$s:js,y=new w(Math.ceil(v/3)*6,1),A=y.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,P=0;S<v;S+=3){let R=x[S+0],N=x[S+1],F=x[S+2];A[P++]=R,A[P++]=N,A[P++]=N,A[P++]=F,A[P++]=F,A[P++]=R}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){let P=x+0,R=x+1,N=x+2;A[S++]=P,A[S++]=R,A[S++]=R,A[S++]=N,A[S++]=N,A[S++]=P}}y.version=g;let M=s.get(p);M&&t.remove(M),s.set(p,y)}function u(p){let _=s.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Xx(r,t,e){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){r.drawElements(n,u,s,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(r.drawElementsInstanced(n,u,s,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qx(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Yx(r,t,e){let n=new WeakMap,i=new $t;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let y=o.attributes.position.count*w,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*A*4*d),x=new Wr(M,y,A,d);x.type=sn,x.needsUpdate=!0;let S=w*4;for(let R=0;R<d;R++){let N=m[R],F=g[R],C=v[R],O=y*A*4*R;for(let B=0;B<N.count;B++){let q=B*S;f===!0&&(i.fromBufferAttribute(N,B),M[O+q+0]=i.x,M[O+q+1]=i.y,M[O+q+2]=i.z,M[O+q+3]=0),p===!0&&(i.fromBufferAttribute(F,B),M[O+q+4]=i.x,M[O+q+5]=i.y,M[O+q+6]=i.z,M[O+q+7]=0),_===!0&&(i.fromBufferAttribute(C,B),M[O+q+8]=i.x,M[O+q+9]=i.y,M[O+q+10]=i.z,M[O+q+11]=C.itemSize===4?i.w:1)}}u={count:d,texture:x,size:new Rt(y,A)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Zx(r,t,e,n,i){let s=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Jx(r,t,e,n,i,s){let a=new We(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let d=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Qt(h,d),f=new Ei(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,w=[],y=!1,A=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<w.length;S++){let P=w[S];P.setSize&&P.setSize(M,x)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let x=a.width,S=a.height;w.length>0&&o===null&&(o=new We(x,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new We(x,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&w.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new bi(x,S),s===!0&&(c.format=ai,c.type=_s)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<w.length;R++){let N=w[R];N.setSize&&N.setSize(x,S),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===Dn&&w.length===0)return!1;if(v=x,x!==null){let S=x.width,P=x.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Dn,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let P=a,R=o;for(let N=0;N<w.length;N++){let F=w[N];F.enabled!==!1&&(F.render(M,R,P,S),F.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,d.defines={},Xt.getTransfer(p)===ee&&(d.defines.SRGB_TRANSFER="");let N=Kx[_];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(v),M.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function mr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Cf[i];if(s===void 0&&(s=new Float32Array(i),Cf[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function De(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ue(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Ul(r,t){let e=If[t];e===void 0&&(e=new Int32Array(t),If[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function jx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function $x(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;r.uniform2fv(this.addr,t),Ue(e,t)}}function Qx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;r.uniform3fv(this.addr,t),Ue(e,t)}}function t_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;r.uniform4fv(this.addr,t),Ue(e,t)}}function e_(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Nf.set(n),r.uniformMatrix2fv(this.addr,!1,Nf),Ue(e,n)}}function n_(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Lf.set(n),r.uniformMatrix3fv(this.addr,!1,Lf),Ue(e,n)}}function i_(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Pf.set(n),r.uniformMatrix4fv(this.addr,!1,Pf),Ue(e,n)}}function s_(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function r_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;r.uniform2iv(this.addr,t),Ue(e,t)}}function a_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;r.uniform3iv(this.addr,t),Ue(e,t)}}function o_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;r.uniform4iv(this.addr,t),Ue(e,t)}}function l_(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function c_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;r.uniform2uiv(this.addr,t),Ue(e,t)}}function h_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;r.uniform3uiv(this.addr,t),Ue(e,t)}}function u_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;r.uniform4uiv(this.addr,t),Ue(e,t)}}function Fl(r){return r.version===0&&(r.compareFunction=vh,r.needsUpdate=!0),r}function d_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Fl(jf):s=Jf,e.setTexture2D(t||s,i)}function f_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||tp,i)}function p_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Fl($f):s=ep,e.setTextureCube(t||s,i)}function m_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Qf,i)}function g_(r){switch(r){case 5126:return jx;case 35664:return $x;case 35665:return Qx;case 35666:return t_;case 35674:return e_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function x_(r,t){r.uniform1fv(this.addr,t)}function __(r,t){let e=mr(t,this.size,2);r.uniform2fv(this.addr,e)}function v_(r,t){let e=mr(t,this.size,3);r.uniform3fv(this.addr,e)}function y_(r,t){let e=mr(t,this.size,4);r.uniform4fv(this.addr,e)}function M_(r,t){let e=mr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function b_(r,t){let e=mr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function S_(r,t){let e=mr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function T_(r,t){r.uniform1iv(this.addr,t)}function w_(r,t){r.uniform2iv(this.addr,t)}function A_(r,t){r.uniform3iv(this.addr,t)}function E_(r,t){r.uniform4iv(this.addr,t)}function R_(r,t){r.uniform1uiv(this.addr,t)}function C_(r,t){r.uniform2uiv(this.addr,t)}function I_(r,t){r.uniform3uiv(this.addr,t)}function P_(r,t){r.uniform4uiv(this.addr,t)}function L_(r,t,e){let n=this.cache,i=t.length,s=Ul(e,i);De(n,s)||(r.uniform1iv(this.addr,s),Ue(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Fl(jf):a=Jf;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function N_(r,t,e){let n=this.cache,i=t.length,s=Ul(e,i);De(n,s)||(r.uniform1iv(this.addr,s),Ue(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||tp,s[a])}function D_(r,t,e){let n=this.cache,i=t.length,s=Ul(e,i);De(n,s)||(r.uniform1iv(this.addr,s),Ue(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Fl($f):a=ep;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,s[o])}function U_(r,t,e){let n=this.cache,i=t.length,s=Ul(e,i);De(n,s)||(r.uniform1iv(this.addr,s),Ue(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Qf,s[a])}function F_(r){switch(r){case 5126:return x_;case 35664:return __;case 35665:return v_;case 35666:return y_;case 35674:return M_;case 35675:return b_;case 35676:return S_;case 5124:case 35670:return T_;case 35667:case 35671:return w_;case 35668:case 35672:return A_;case 35669:case 35673:return E_;case 5125:return R_;case 36294:return C_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return U_}}function Df(r,t){r.seq.push(t),r.map[t.id]=t}function O_(r,t,e){let n=r.name,i=n.length;for(Uh.lastIndex=0;;){let s=Uh.exec(n),a=Uh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Df(e,c===void 0?new Bh(o,r,t):new zh(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new kh(o),Df(e,d)),e=d}}}function Uf(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}function k_(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function H_(r){Xt._getMatrix(Ff,Xt.workingColorSpace,r);let t=`mat3( ${Ff.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(r)){case Gr:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return Et("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Of(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+k_(r.getShaderSource(t),o)}else return s}function G_(r,t){let e=H_(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function W_(r,t){let e=V_[t];return e===void 0?(Et("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function X_(){Xt.getLuminanceCoefficients(Pl);let r=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function Y_(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z_(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function va(r){return r!==""}function Bf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Hh(r){return r.replace(K_,J_)}function J_(r,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(e)}function kf(r){return r.replace(j_,$_)}function $_(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Hf(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function tv(r){return Q_[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function nv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":ev[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}function sv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":iv[r.combine]||"ENVMAP_BLENDING_NONE"}function rv(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=tv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nv(e),d=sv(e),u=q_(e),f=Y_(s),p=i.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(va).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(va).join(`
`),m.length>0&&(m+=`
`)):(_=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),m=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Dn?W_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,G_("linearToOutputTexel",e.outputColorSpace),X_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),a=Hh(a),a=Bf(a,e),a=zf(a,e),o=Hh(o),o=Bf(o,e),o=zf(o,e),a=kf(a),o=kf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,w=g+m+o,y=Uf(i,i.VERTEX_SHADER,v),A=Uf(i,i.FRAGMENT_SHADER,w);i.attachShader(p,y),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function M(R){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(y)||"",C=i.getShaderInfoLog(A)||"",O=N.trim(),B=F.trim(),q=C.trim(),G=!0,$=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,A);else{let X=Of(i,y,"vertex"),Q=Of(i,A,"fragment");Pt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+X+`
`+Q)}else O!==""?Et("WebGLProgram: Program Info Log:",O):(B===""||q==="")&&($=!1);$&&(R.diagnostics={runnable:G,programLog:O,vertexShader:{log:B,prefix:_},fragmentShader:{log:q,prefix:m}})}i.deleteShader(y),i.deleteShader(A),x=new dr(i,p),S=Z_(i,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,B_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}function ov(r){return r===Xi||r===pa||r===ma}function lv(r,t,e,n,i,s){let a=new Xr,o=new Gh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,R,N,F){let C=R.fog,O=N.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||B,q),$=u[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Et("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ut=Q!==void 0?Q.length:0,vt=0;O.morphAttributes.position!==void 0&&(vt=1),O.morphAttributes.normal!==void 0&&(vt=2),O.morphAttributes.color!==void 0&&(vt=3);let kt,J,pt,yt;if($){let gt=ci[$];kt=gt.vertexShader,J=gt.fragmentShader}else{kt=x.vertexShader,J=x.fragmentShader;let gt=o.getVertexShaderStage(x),Gt=o.getFragmentShaderStage(x);o.update(x,gt,Gt),pt=gt.id,yt=Gt.id}let ft=r.getRenderTarget(),st=r.state.buffers.depth.getReversed(),Lt=N.isInstancedMesh===!0,he=N.isBatchedMesh===!0,It=!!x.map,ne=!!x.matcap,me=!!G,Kt=me&&G.isPMREMTexture===!0,Ge=!!x.aoMap,be=!!x.lightMap,bn=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Bn=!!x.displacementMap,Ve=!!x.emissiveMap,gn=!!x.metalnessMap,Sn=!!x.roughnessMap,Tn=x.anisotropy>0,U=x.clearcoat>0,wn=x.diffuseRoughness>0,xe=x.dispersion>0,_e=x.retroreflectivity>0,ot=x.iridescence>0,Re=x.sheen>0,Nt=x.transmission>0,Bt=Tn&&!!x.anisotropyMap,E=U&&!!x.clearcoatMap,b=U&&!!x.clearcoatNormalMap,z=U&&!!x.clearcoatRoughnessMap,tt=wn&&!!x.diffuseRoughnessMap,j=ot&&!!x.iridescenceMap,rt=ot&&!!x.iridescenceThicknessMap,lt=Re&&!!x.sheenColorMap,Z=Re&&!!x.sheenRoughnessMap,K=!!x.specularMap,at=!!x.specularColorMap,Mt=!!x.specularIntensityMap,I=Nt&&!!x.transmissionMap,Y=Nt&&!!x.thicknessMap,et=!!x.gradientMap,it=!!x.alphaMap,dt=x.alphaTest>0,mt=!!x.alphaHash,Dt=!!x.extensions,nt=Dn;x.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(nt=r.toneMapping);let Ht=Kt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,wt={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:kt,fragmentShader:J,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:he,batchingColor:he&&N._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&N.instanceColor!==null,instancingMorph:Lt&&N.morphTexture!==null,outputColorSpace:ft===null?r.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Xt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:It,matcap:ne,envMap:me,envMapMode:me&&G.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Ht.length-1:null,envMapSize:Kt?Ht[0].width:null,aoMap:Ge,lightMap:be,bumpMap:bn,normalMap:ge,displacementMap:Bn,emissiveMap:Ve,normalMapObjectSpace:ge&&x.normalMapType===cf,normalMapTangentSpace:ge&&x.normalMapType===El,packedNormalMap:ge&&x.normalMapType===El&&ov(x.normalMap.format),metalnessMap:gn,roughnessMap:Sn,anisotropy:Tn,anisotropyMap:Bt,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:wn,diffuseRoughnessMap:tt,dispersion:xe,retroreflection:_e,iridescence:ot,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:Re,sheenColorMap:lt,sheenRoughnessMap:Z,specularMap:K,specularColorMap:at,specularIntensityMap:Mt,transmission:Nt,transmissionMap:I,thicknessMap:Y,gradientMap:et,opaque:x.transparent===!1&&x.blending===lr&&x.alphaToCoverage===!1,alphaMap:it,alphaTest:dt,alphaHash:mt,combine:x.combine,mapUv:It&&f(x.map.channel),aoMapUv:Ge&&f(x.aoMap.channel),lightMapUv:be&&f(x.lightMap.channel),bumpMapUv:bn&&f(x.bumpMap.channel),normalMapUv:ge&&f(x.normalMap.channel),displacementMapUv:Bn&&f(x.displacementMap.channel),emissiveMapUv:Ve&&f(x.emissiveMap.channel),metalnessMapUv:gn&&f(x.metalnessMap.channel),roughnessMapUv:Sn&&f(x.roughnessMap.channel),anisotropyMapUv:Bt&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:at&&f(x.specularColorMap.channel),specularIntensityMapUv:Mt&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:it&&f(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ge||Tn),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(It||it),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:st,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:vt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(gt=>gt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:nt,decodeVideoTexture:It&&x.map.isVideoTexture===!0&&Xt.getTransfer(x.map.colorSpace)===ee,decodeVideoTextureEmissive:Ve&&x.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(x.emissiveMap.colorSpace)===ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===Xe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Dt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&x.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=u[x.type],P;if(S){let R=ci[S];P=bf.clone(R.uniforms)}else P=x.uniforms;return P}function w(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new rv(r,S,x,i),c.push(P),h.set(S,P)),P}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:M}}function cv(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function hv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Gf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Vf(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,_,m,g){let v=r[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},r[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let w=o(u,f,p,_,m,g);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):e.push(w)}function c(u,f,p,_,m,g){let v=o(u,f,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||hv),n.length>1&&n.sort(f||Gf),i.length>1&&i.sort(f||Gf)}function d(){for(let u=t,f=r.length;u<f;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:h}}function uv(){let r=new WeakMap;function t(n,i){let s=r.get(n),a;return s===void 0?(a=new Vf,r.set(n,[a])):i>=s.length?(a=new Vf,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function dv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new At};break;case"SpotLight":e={position:new D,direction:new D,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function fv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}function mv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function gv(r){let t=new dv,e=fv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new D,s=new Ft,a=new Ft;function o(c){let h=0,d=0,u=0,f=0,p=0,_=0,m=0,g=0,v=0,w=0,y=0,A=0,M=0,x=0,S=0,P=0;c.sort(mv);for(let N=0,F=c.length;N<F;N++){let C=c[N],O=C.color,B=C.intensity,q=C.distance,G=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Xi?G=C.shadow.map.texture:G=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*B,d+=O.g*B,u+=O.b*B;else if(C.isSunLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,Q=e.get(C);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=G;let ut=X.getViewportCount();for(let vt=0;vt<ut;vt++)n.sunShadowMatrix[_+vt]=X.getMatrix(vt),n.sunShadowCascade[_+vt]=X._cascadeData[vt];_+=ut,p++}n.sun[f]=$,f++}else if(C.isDirectionalLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,Q=e.get(C);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=C.shadow.matrix,A++}n.directional[m]=$,m++}else if(C.isSpotLight){let $=t.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(O).multiplyScalar(B),$.distance=q,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,n.spot[v]=$;let X=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,X.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[v]=X.matrix,C.castShadow){let Q=e.get(C);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=G,x++}v++}else if(C.isRectAreaLight){let $=t.get(C);$.color.copy(O).multiplyScalar(B),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=$,w++}else if(C.isPointLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){let X=C.shadow,Q=e.get(C);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=$,g++}else if(C.isHemisphereLight){let $=t.get(C);$.skyColor.copy(C.color).multiplyScalar(B),$.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[y]=$,y++}}w>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==w||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=w,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=S,n.version=pv++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let y=c[v];if(y.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),u++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Wf(r){let t=new gv(r),e=[],n=[],i=[];function s(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xv(r){let t=new WeakMap;function e(i,s=0){let a=t.get(i),o;return a===void 0?(o=new Wf(r),t.set(i,[o])):s>=a.length?(o=new Wf(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function bv(r,t,e){let n=new Gi,i=new Rt,s=new Rt,a=new $t,o=new Lo,l=new No,c={},h=e.maxTextureSize,d={[Nn]:Xe,[Xe]:Nn,[Ee]:Ee},u=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:_v,fragmentShader:vv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ye;p.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let g=this.type;this.render=function(M,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Bd&&(Et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let P=r.getRenderTarget(),R=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),F=r.state;F.setBlending(gs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let C=g!==this.type;C&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=M.length;O<B;O++){let q=M[O],G=q.shadow;if(G===void 0){Et("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let $=G.getFrameExtents();i.multiply($),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/$.x),i.x=s.x*$.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/$.y),i.y=s.y*$.y,G.mapSize.y=s.y));let X=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||C===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===or){if(q.isPointLight){Et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new We(i.x,i.y,{format:Xi,type:Mn,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new bi(i.x,i.y,sn),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=ti,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ce,G.map.depthTexture.magFilter=ce}else q.isPointLight?(G.map=new ya(i.x),G.map.depthTexture=new $r(i.x,Yn)):(G.map=new We(i.x,i.y),G.map.depthTexture=new bi(i.x,i.y,Yn)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=ti,this.type===ms?(G.map.depthTexture.compareFunction=X?_h:xh,G.map.depthTexture.minFilter=Pe,G.map.depthTexture.magFilter=Pe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ce,G.map.depthTexture.magFilter=ce);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,S);let ut=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let vt=0;vt<Q;vt++){let kt=G.getCamera(vt);if(q.isPointLight){let J=G.camera,pt=G.matrix,yt=q.distance||J.far;yt!==J.far&&(J.far=yt,J.updateProjectionMatrix()),_a.setFromMatrixPosition(q.matrixWorld),J.position.copy(_a),Fh.copy(J.position),Fh.add(yv[vt]),J.up.copy(Mv[vt]),J.lookAt(Fh),J.updateMatrixWorld(),pt.makeTranslation(-_a.x,-_a.y,-_a.z),Xf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Xf,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,vt),r.clear();else{vt===0&&(r.setRenderTarget(G.map),r.clear());let J=G.getViewport(vt);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),F.viewport(a)}n=G.getFrustum(vt),y(x,S,kt,q,ut,this.type)}G.isPointLightShadow!==!0&&this.type===or&&v(G,S),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(P,R,N)};function v(M,x){let S=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new We(i.x,i.y,{format:Xi,type:Mn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(x,null,S,u,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(x,null,S,f,_,null)}function w(M,x,S,P){let R=null,N=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,C=x.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let B=O[C];B===void 0&&(B=R.clone(),O[C]=B,x.addEventListener("dispose",A)),R=B}if(R.visible=x.visible,R.wireframe=x.wireframe,P===or?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=r.properties.get(R);F.light=S}return R}function y(M,x,S,P,R,N){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===or)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let O=t.update(M),B=M.material;if(Array.isArray(B)){let q=O.groups;for(let G=0,$=q.length;G<$;G++){let X=q[G],Q=B[X.materialIndex];if(Q&&Q.visible){let ut=w(M,Q,P,N);M.onBeforeShadow(r,M,x,S,O,ut,X),r.renderBufferDirect(S,null,O,ut,M,X),M.onAfterShadow(r,M,x,S,O,ut,X)}}}else if(B.visible){let q=w(M,B,P,N);M.onBeforeShadow(r,M,x,S,O,q,null),r.renderBufferDirect(S,null,O,q,M,null),M.onAfterShadow(r,M,x,S,O,q,null)}}let C=M.children;for(let O=0,B=C.length;O<B;O++)y(C[O],x,S,P,R,N)}function A(M){M.target.removeEventListener("dispose",A);for(let S in c){let P=c[S],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Sv(r,t){function e(){let I=!1,Y=new $t,et=null,it=new $t(0,0,0,0);return{setMask:function(dt){et!==dt&&!I&&(r.colorMask(dt,dt,dt,dt),et=dt)},setLocked:function(dt){I=dt},setClear:function(dt,mt,Dt,nt,Ht){Ht===!0&&(dt*=nt,mt*=nt,Dt*=nt),Y.set(dt,mt,Dt,nt),it.equals(Y)===!1&&(r.clearColor(dt,mt,Dt,nt),it.copy(Y))},reset:function(){I=!1,et=null,it.set(-1,0,0,0)}}}function n(){let I=!1,Y=!1,et=null,it=null,dt=null;return{setReversed:function(mt){if(Y!==mt){let Dt=t.get("EXT_clip_control");mt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Y=mt;let nt=dt;dt=null,this.setClear(nt)}},getReversed:function(){return Y},setTest:function(mt){mt?st(r.DEPTH_TEST):Lt(r.DEPTH_TEST)},setMask:function(mt){et!==mt&&!I&&(r.depthMask(mt),et=mt)},setFunc:function(mt){if(Y&&(mt=vf[mt]),it!==mt){switch(mt){case xo:r.depthFunc(r.NEVER);break;case _o:r.depthFunc(r.ALWAYS);break;case vo:r.depthFunc(r.LESS);break;case Vs:r.depthFunc(r.LEQUAL);break;case yo:r.depthFunc(r.EQUAL);break;case Mo:r.depthFunc(r.GEQUAL);break;case bo:r.depthFunc(r.GREATER);break;case So:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}it=mt}},setLocked:function(mt){I=mt},setClear:function(mt){dt!==mt&&(dt=mt,Y&&(mt=1-mt),r.clearDepth(mt))},reset:function(){I=!1,et=null,it=null,dt=null,Y=!1}}}function i(){let I=!1,Y=null,et=null,it=null,dt=null,mt=null,Dt=null,nt=null,Ht=null;return{setTest:function(wt){I||(wt?st(r.STENCIL_TEST):Lt(r.STENCIL_TEST))},setMask:function(wt){Y!==wt&&!I&&(r.stencilMask(wt),Y=wt)},setFunc:function(wt,gt,Gt){(et!==wt||it!==gt||dt!==Gt)&&(r.stencilFunc(wt,gt,Gt),et=wt,it=gt,dt=Gt)},setOp:function(wt,gt,Gt){(mt!==wt||Dt!==gt||nt!==Gt)&&(r.stencilOp(wt,gt,Gt),mt=wt,Dt=gt,nt=Gt)},setLocked:function(wt){I=wt},setClear:function(wt){Ht!==wt&&(r.clearStencil(wt),Ht=wt)},reset:function(){I=!1,Y=null,et=null,it=null,dt=null,mt=null,Dt=null,nt=null,Ht=null}}}let s=new e,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,w=null,y=null,A=null,M=null,x=null,S=new At(0,0,0),P=0,R=!1,N=null,F=null,C=null,O=null,B=null,q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=$>=2);let Q=null,ut={},vt=r.getParameter(r.SCISSOR_BOX),kt=r.getParameter(r.VIEWPORT),J=new $t().fromArray(vt),pt=new $t().fromArray(kt);function yt(I,Y,et,it){let dt=new Uint8Array(4),mt=r.createTexture();r.bindTexture(I,mt),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Dt=0;Dt<et;Dt++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(Y,0,r.RGBA,1,1,it,0,r.RGBA,r.UNSIGNED_BYTE,dt):r.texImage2D(Y+Dt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,dt);return mt}let ft={};ft[r.TEXTURE_2D]=yt(r.TEXTURE_2D,r.TEXTURE_2D,1),ft[r.TEXTURE_CUBE_MAP]=yt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[r.TEXTURE_2D_ARRAY]=yt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ft[r.TEXTURE_3D]=yt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(r.DEPTH_TEST),a.setFunc(Vs),ge(!1),Bn(Jc),st(r.CULL_FACE),be(gs);function st(I){h[I]!==!0&&(r.enable(I),h[I]=!0)}function Lt(I){h[I]!==!1&&(r.disable(I),h[I]=!1)}function he(I,Y){return I===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===Y&&u[r.READ_FRAMEBUFFER]===Y?!1:(r.bindFramebuffer(r.FRAMEBUFFER,Y),u[r.DRAW_FRAMEBUFFER]=Y,u[r.READ_FRAMEBUFFER]=Y,!0):u[I]===Y?!1:(r.bindFramebuffer(I,Y),u[I]=Y,!0)}function It(I){return I===r.FRAMEBUFFER&&(I=r.DRAW_FRAMEBUFFER),u[I]||null}function ne(I,Y){let et=p,it=!1;if(I){et=f.get(Y),et===void 0&&(et=[],f.set(Y,et));let dt=I.textures;if(et.length!==dt.length||et[0]!==r.COLOR_ATTACHMENT0){for(let mt=0,Dt=dt.length;mt<Dt;mt++)et[mt]=r.COLOR_ATTACHMENT0+mt;et.length=dt.length,it=!0}}else et[0]!==r.BACK&&(et[0]=r.BACK,it=!0);it&&r.drawBuffers(et)}function me(I){return _!==I?(r.useProgram(I),_=I,!0):!1}let Kt={[xs]:r.FUNC_ADD,[kd]:r.FUNC_SUBTRACT,[Hd]:r.FUNC_REVERSE_SUBTRACT};Kt[Gd]=r.MIN,Kt[Vd]=r.MAX;let Ge={[Wd]:r.ZERO,[Xd]:r.ONE,[qd]:r.SRC_COLOR,[Qc]:r.SRC_ALPHA,[$d]:r.SRC_ALPHA_SATURATE,[Jd]:r.DST_COLOR,[Zd]:r.DST_ALPHA,[Yd]:r.ONE_MINUS_SRC_COLOR,[th]:r.ONE_MINUS_SRC_ALPHA,[jd]:r.ONE_MINUS_DST_COLOR,[Kd]:r.ONE_MINUS_DST_ALPHA,[Qd]:r.CONSTANT_COLOR,[tf]:r.ONE_MINUS_CONSTANT_COLOR,[ef]:r.CONSTANT_ALPHA,[nf]:r.ONE_MINUS_CONSTANT_ALPHA};function be(I,Y,et,it,dt,mt,Dt,nt,Ht,wt){if(I===gs){m===!0&&(Lt(r.BLEND),m=!1);return}if(m===!1&&(st(r.BLEND),m=!0),I!==zd){if(I!==g||wt!==R){if((v!==xs||A!==xs)&&(r.blendEquation(r.FUNC_ADD),v=xs,A=xs),wt)switch(I){case lr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case si:r.blendFunc(r.ONE,r.ONE);break;case jc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case $c:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Pt("WebGLState: Invalid blending: ",I);break}else switch(I){case lr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case si:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case jc:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",I);break}w=null,y=null,M=null,x=null,S.set(0,0,0),P=0,g=I,R=wt}return}dt=dt||Y,mt=mt||et,Dt=Dt||it,(Y!==v||dt!==A)&&(r.blendEquationSeparate(Kt[Y],Kt[dt]),v=Y,A=dt),(et!==w||it!==y||mt!==M||Dt!==x)&&(r.blendFuncSeparate(Ge[et],Ge[it],Ge[mt],Ge[Dt]),w=et,y=it,M=mt,x=Dt),(nt.equals(S)===!1||Ht!==P)&&(r.blendColor(nt.r,nt.g,nt.b,Ht),S.copy(nt),P=Ht),g=I,R=!1}function bn(I,Y){I.side===Ee?Lt(r.CULL_FACE):st(r.CULL_FACE);let et=I.side===Xe;Y&&(et=!et),ge(et),I.blending===lr&&I.transparent===!1?be(gs):be(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let it=I.stencilWrite;o.setTest(it),it&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),gn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?st(r.SAMPLE_ALPHA_TO_COVERAGE):Lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ge(I){N!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),N=I)}function Bn(I){I!==Fd?(st(r.CULL_FACE),I!==F&&(I===Jc?r.cullFace(r.BACK):I===Od?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Lt(r.CULL_FACE),F=I}function Ve(I){I!==C&&(G&&r.lineWidth(I),C=I)}function gn(I,Y,et){I?(st(r.POLYGON_OFFSET_FILL),(O!==Y||B!==et)&&(O=Y,B=et,a.getReversed()&&(Y=-Y,et=-et),r.polygonOffset(Y,et))):Lt(r.POLYGON_OFFSET_FILL)}function Sn(I){I?st(r.SCISSOR_TEST):Lt(r.SCISSOR_TEST)}function Tn(I){I===void 0&&(I=r.TEXTURE0+q-1),Q!==I&&(r.activeTexture(I),Q=I)}function U(I,Y,et){et===void 0&&(Q===null?et=r.TEXTURE0+q-1:et=Q);let it=ut[et];it===void 0&&(it={type:void 0,texture:void 0},ut[et]=it),(it.type!==I||it.texture!==Y)&&(Q!==et&&(r.activeTexture(et),Q=et),r.bindTexture(I,Y||ft[I]),it.type=I,it.texture=Y)}function wn(){let I=ut[Q];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function xe(){try{r.compressedTexImage2D(...arguments)}catch(I){Pt("WebGLState:",I)}}function _e(){try{r.compressedTexImage3D(...arguments)}catch(I){Pt("WebGLState:",I)}}function ot(){try{r.texSubImage2D(...arguments)}catch(I){Pt("WebGLState:",I)}}function Re(){try{r.texSubImage3D(...arguments)}catch(I){Pt("WebGLState:",I)}}function Nt(){try{r.compressedTexSubImage2D(...arguments)}catch(I){Pt("WebGLState:",I)}}function Bt(){try{r.compressedTexSubImage3D(...arguments)}catch(I){Pt("WebGLState:",I)}}function E(){try{r.texStorage2D(...arguments)}catch(I){Pt("WebGLState:",I)}}function b(){try{r.texStorage3D(...arguments)}catch(I){Pt("WebGLState:",I)}}function z(){try{r.texImage2D(...arguments)}catch(I){Pt("WebGLState:",I)}}function tt(){try{r.texImage3D(...arguments)}catch(I){Pt("WebGLState:",I)}}function j(I){return d[I]!==void 0?d[I]:r.getParameter(I)}function rt(I,Y){d[I]!==Y&&(r.pixelStorei(I,Y),d[I]=Y)}function lt(I){J.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function Z(I){pt.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),pt.copy(I))}function K(I,Y){let et=c.get(Y);et===void 0&&(et=new WeakMap,c.set(Y,et));let it=et.get(I);it===void 0&&(it=r.getUniformBlockIndex(Y,I.name),r.uniformBlockBinding(Y,it,it),et.set(I,it))}function at(I,Y,et){let dt=c.get(Y).get(I);l[dt]!==et&&(r.bindBufferBase(r.UNIFORM_BUFFER,dt,et),l[dt]=et)}function Mt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,ut={},u={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,w=null,y=null,A=null,M=null,x=null,S=new At(0,0,0),P=0,R=!1,N=null,F=null,C=null,O=null,B=null,J.set(0,0,r.canvas.width,r.canvas.height),pt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:st,disable:Lt,bindFramebuffer:he,getBoundFramebuffer:It,drawBuffers:ne,useProgram:me,setBlending:be,setMaterial:bn,setFlipSided:ge,setCullFace:Bn,setLineWidth:Ve,setPolygonOffset:gn,setScissorTest:Sn,activeTexture:Tn,bindTexture:U,unbindTexture:wn,compressedTexImage2D:xe,compressedTexImage3D:_e,texImage2D:z,texImage3D:tt,pixelStorei:rt,getParameter:j,updateUBOMapping:K,uniformBlockBinding:at,texStorage2D:E,texStorage3D:b,texSubImage2D:ot,texSubImage3D:Re,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Bt,scissor:lt,viewport:Z,reset:Mt}}function Tv(r,t,e,n,i,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return m?new OffscreenCanvas(E,b):qs("canvas")}function v(E,b,z){let tt=1,j=Bt(E);if((j.width>z||j.height>z)&&(tt=z/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let rt=Math.floor(tt*j.width),lt=Math.floor(tt*j.height);u===void 0&&(u=g(rt,lt));let Z=b?g(rt,lt):u;return Z.width=rt,Z.height=lt,Z.getContext("2d").drawImage(E,0,0,rt,lt),Et("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+lt+")."),Z}else return"data"in E&&Et("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function w(E){return E.type===sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function y(E){r.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(E,b,z,tt,j,rt=!1){if(E!==null){if(r[E]!==void 0)return r[E];Et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===r.RED&&(z===r.FLOAT&&(Z=r.R32F),z===r.HALF_FLOAT&&(Z=r.R16F),z===r.UNSIGNED_BYTE&&(Z=r.R8),z===r.UNSIGNED_SHORT&&lt&&(Z=lt.R16_EXT),z===r.SHORT&&lt&&(Z=lt.R16_SNORM_EXT)),b===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(Z=r.R8UI),z===r.UNSIGNED_SHORT&&(Z=r.R16UI),z===r.UNSIGNED_INT&&(Z=r.R32UI),z===r.BYTE&&(Z=r.R8I),z===r.SHORT&&(Z=r.R16I),z===r.INT&&(Z=r.R32I)),b===r.RG&&(z===r.FLOAT&&(Z=r.RG32F),z===r.HALF_FLOAT&&(Z=r.RG16F),z===r.UNSIGNED_BYTE&&(Z=r.RG8),z===r.UNSIGNED_SHORT&&lt&&(Z=lt.RG16_EXT),z===r.SHORT&&lt&&(Z=lt.RG16_SNORM_EXT)),b===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(Z=r.RG8UI),z===r.UNSIGNED_SHORT&&(Z=r.RG16UI),z===r.UNSIGNED_INT&&(Z=r.RG32UI),z===r.BYTE&&(Z=r.RG8I),z===r.SHORT&&(Z=r.RG16I),z===r.INT&&(Z=r.RG32I)),b===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),z===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),z===r.UNSIGNED_INT&&(Z=r.RGB32UI),z===r.BYTE&&(Z=r.RGB8I),z===r.SHORT&&(Z=r.RGB16I),z===r.INT&&(Z=r.RGB32I)),b===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),z===r.UNSIGNED_INT&&(Z=r.RGBA32UI),z===r.BYTE&&(Z=r.RGBA8I),z===r.SHORT&&(Z=r.RGBA16I),z===r.INT&&(Z=r.RGBA32I)),b===r.RGB&&(z===r.UNSIGNED_SHORT&&lt&&(Z=lt.RGB16_EXT),z===r.SHORT&&lt&&(Z=lt.RGB16_SNORM_EXT),z===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),z===r.UNSIGNED_INT_10F_11F_11F_REV&&(Z=r.R11F_G11F_B10F)),b===r.RGBA){let K=rt?Gr:Xt.getTransfer(j);z===r.FLOAT&&(Z=r.RGBA32F),z===r.HALF_FLOAT&&(Z=r.RGBA16F),z===r.UNSIGNED_BYTE&&(Z=K===ee?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT&&lt&&(Z=lt.RGBA16_EXT),z===r.SHORT&&lt&&(Z=lt.RGBA16_SNORM_EXT),z===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(E,b){let z;return E?b===null||b===Yn||b===_s?z=r.DEPTH24_STENCIL8:b===sn?z=r.DEPTH32F_STENCIL8:b===hr&&(z=r.DEPTH24_STENCIL8,Et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Yn||b===_s?z=r.DEPTH_COMPONENT24:b===sn?z=r.DEPTH_COMPONENT32F:b===hr&&(z=r.DEPTH_COMPONENT16),z}function S(E,b){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==ce&&E.minFilter!==Pe?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function P(E){let b=new WeakRef(E);n.get(E).__ref=b,p.add(b),_.register(E,b,b)}function R(E){let b=n.get(E).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function N(E){C(E.target)}function F(E){O(E.target)}function C(E){E.removeEventListener("dispose",N),R(E),q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function O(E){E.removeEventListener("dispose",F),R(E),$(E)}function B(){for(let E of p){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):C(b))}p.clear(),d.clear()}function q(E){let b=n.get(E);if(b.__webglInit===void 0)return;let z=E.source,tt=f.get(z);if(tt){let j=tt[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(E),Object.keys(tt).length===0&&f.delete(z)}n.remove(E)}function G(E){let b=n.get(E);r.deleteTexture(b.__webglTexture);let z=E.source,tt=f.get(z);delete tt[b.__cacheKey],a.memory.textures--}function $(E){let b=n.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E&&C(z),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let rt=0;rt<b.__webglFramebuffer[j].length;rt++)r.deleteFramebuffer(b.__webglFramebuffer[j][rt]);else r.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)r.deleteFramebuffer(b.__webglFramebuffer[j]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let tt=E.textures;for(let j=0,rt=tt.length;j<rt;j++){let lt=n.get(tt[j]);lt.__webglTexture&&(r.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(tt[j])}n.remove(E)}let X=0;function Q(){X=0}function ut(){return X}function vt(E){X=E}function kt(){let E=X;return E>=i.maxTextures&&Et("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,E}function J(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function pt(E,b){let z=n.get(E);if(E.isVideoTexture&&Re(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let tt=E.image;if(tt===null)Et("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Et("WebGLRenderer: Texture marked for update but image is incomplete");else{be(z,E,b);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+b)}function yt(E,b){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){be(z,E,b);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+b)}function ft(E,b){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){be(z,E,b);return}e.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+b)}function st(E,b){let z=n.get(E);if(E.version>0&&z.__version!==E.version){bn(z,E,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+b)}let Lt={[Qn]:r.REPEAT,[En]:r.CLAMP_TO_EDGE,[Ws]:r.MIRRORED_REPEAT},he={[ce]:r.NEAREST,[cr]:r.NEAREST_MIPMAP_NEAREST,[ca]:r.NEAREST_MIPMAP_LINEAR,[Pe]:r.LINEAR,[Vo]:r.LINEAR_MIPMAP_NEAREST,[ri]:r.LINEAR_MIPMAP_LINEAR},It={[uf]:r.NEVER,[vh]:r.ALWAYS,[df]:r.LESS,[xh]:r.LEQUAL,[ff]:r.EQUAL,[_h]:r.GEQUAL,[pf]:r.GREATER,[mf]:r.NOTEQUAL};function ne(E,b){let z=b.magFilter,tt=b.minFilter;if(b.type===sn&&b.format!==ti&&b.format!==ai&&t.has("OES_texture_float_linear")===!1&&((z!==ce||tt!==ce&&tt!==cr)&&Cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=ce,tt=tt!==ce&&tt!==Pe&&b.mipmaps.length>0?cr:ce),r.texParameteri(E,r.TEXTURE_WRAP_S,Lt[b.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,Lt[b.wrapT]),(E===r.TEXTURE_3D||E===r.TEXTURE_2D_ARRAY)&&r.texParameteri(E,r.TEXTURE_WRAP_R,Lt[b.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,he[z]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,he[tt]),b.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,It[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ce||b.minFilter!==ca&&b.minFilter!==ri||b.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");r.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function me(E,b){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",N),P(b));let tt=b.source,j=f.get(tt);j===void 0&&(j={},f.set(tt,j));let rt=J(b);if(rt!==E.__cacheKey){j[rt]===void 0&&(j[rt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[rt].usedTimes++;let lt=j[E.__cacheKey];lt!==void 0&&(j[E.__cacheKey].usedTimes--,lt.usedTimes===0&&G(b)),E.__cacheKey=rt,E.__webglTexture=j[rt].texture}return z}function Kt(E,b,z){return Math.floor(Math.floor(E/z)/b)}function Ge(E,b,z,tt){let rt=E.updateRanges;if(rt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,z,tt,b.data);else{rt.sort((Mt,I)=>Mt.start-I.start);let lt=0;for(let Mt=1;Mt<rt.length;Mt++){let I=rt[lt],Y=rt[Mt],et=I.start+I.count,it=Kt(Y.start,b.width,4),dt=Kt(I.start,b.width,4);Y.start<=et+1&&it===dt&&Kt(Y.start+Y.count-1,b.width,4)===it?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++lt,rt[lt]=Y)}rt.length=lt+1;let Z=e.getParameter(r.UNPACK_ROW_LENGTH),K=e.getParameter(r.UNPACK_SKIP_PIXELS),at=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let Mt=0,I=rt.length;Mt<I;Mt++){let Y=rt[Mt],et=Math.floor(Y.start/4),it=Math.ceil(Y.count/4),dt=et%b.width,mt=Math.floor(et/b.width),Dt=it,nt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(r.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(r.TEXTURE_2D,0,dt,mt,Dt,nt,z,tt,b.data)}E.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,Z),e.pixelStorei(r.UNPACK_SKIP_PIXELS,K),e.pixelStorei(r.UNPACK_SKIP_ROWS,at)}}function be(E,b,z){let tt=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=r.TEXTURE_3D);let j=me(E,b),rt=b.source;e.bindTexture(tt,E.__webglTexture,r.TEXTURE0+z);let lt=n.get(rt);if(rt.version!==lt.__version||j===!0){if(e.activeTexture(r.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let nt=Xt.getPrimaries(Xt.workingColorSpace),Ht=b.colorSpace===Ii?null:Xt.getPrimaries(b.colorSpace),wt=b.colorSpace===Ii||nt===Ht?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment);let K=v(b.image,!1,i.maxTextureSize);K=Nt(b,K);let at=s.convert(b.format,b.colorSpace),Mt=s.convert(b.type),I=M(b.internalFormat,at,Mt,b.normalized,b.colorSpace,b.isVideoTexture);ne(tt,b);let Y,et=b.mipmaps,it=b.isVideoTexture!==!0,dt=lt.__version===void 0||j===!0,mt=rt.dataReady,Dt=S(b,K);if(b.isDepthTexture)I=x(b.format===ai,b.type),dt&&(it?e.texStorage2D(r.TEXTURE_2D,1,I,K.width,K.height):e.texImage2D(r.TEXTURE_2D,0,I,K.width,K.height,0,at,Mt,null));else if(b.isDataTexture)if(et.length>0){it&&dt&&e.texStorage2D(r.TEXTURE_2D,Dt,I,et[0].width,et[0].height);for(let nt=0,Ht=et.length;nt<Ht;nt++)Y=et[nt],it?mt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Mt,Y.data):e.texImage2D(r.TEXTURE_2D,nt,I,Y.width,Y.height,0,at,Mt,Y.data);b.generateMipmaps=!1}else it?(dt&&e.texStorage2D(r.TEXTURE_2D,Dt,I,K.width,K.height),mt&&Ge(b,K,at,Mt)):e.texImage2D(r.TEXTURE_2D,0,I,K.width,K.height,0,at,Mt,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){it&&dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Dt,I,et[0].width,et[0].height,K.depth);for(let nt=0,Ht=et.length;nt<Ht;nt++)if(Y=et[nt],b.format!==Un)if(at!==null)if(it){if(mt)if(b.layerUpdates.size>0){let wt=Rh(Y.width,Y.height,b.format,b.type);for(let gt of b.layerUpdates){let Gt=Y.data.subarray(gt*wt/Y.data.BYTES_PER_ELEMENT,(gt+1)*wt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,gt,Y.width,Y.height,1,at,Gt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,K.depth,at,Y.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,nt,I,Y.width,Y.height,K.depth,0,Y.data,0,0);else Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?mt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,K.depth,at,Mt,Y.data):e.texImage3D(r.TEXTURE_2D_ARRAY,nt,I,Y.width,Y.height,K.depth,0,at,Mt,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{it&&dt&&e.texStorage2D(r.TEXTURE_2D,Dt,I,et[0].width,et[0].height);for(let nt=0,Ht=et.length;nt<Ht;nt++)Y=et[nt],b.format!==Un?at!==null?it?mt&&e.compressedTexSubImage2D(r.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Y.data):e.compressedTexImage2D(r.TEXTURE_2D,nt,I,Y.width,Y.height,0,Y.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?mt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Mt,Y.data):e.texImage2D(r.TEXTURE_2D,nt,I,Y.width,Y.height,0,at,Mt,Y.data)}else if(b.isDataArrayTexture)if(it){if(dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Dt,I,K.width,K.height,K.depth),mt)if(b.layerUpdates.size>0){let nt=Rh(K.width,K.height,b.format,b.type);for(let Ht of b.layerUpdates){let wt=K.data.subarray(Ht*nt/K.data.BYTES_PER_ELEMENT,(Ht+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ht,K.width,K.height,1,at,Mt,wt)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,at,Mt,K.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,at,Mt,K.data);else if(b.isData3DTexture)it?(dt&&e.texStorage3D(r.TEXTURE_3D,Dt,I,K.width,K.height,K.depth),mt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,at,Mt,K.data)):e.texImage3D(r.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,at,Mt,K.data);else if(b.isFramebufferTexture){if(dt)if(it)e.texStorage2D(r.TEXTURE_2D,Dt,I,K.width,K.height);else{let nt=K.width,Ht=K.height;for(let wt=0;wt<Dt;wt++)e.texImage2D(r.TEXTURE_2D,wt,I,nt,Ht,0,at,Mt,null),nt>>=1,Ht>>=1}}else if(b.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let nt=r.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==nt){nt.appendChild(K),d.add(b),nt.onpaint=Gt=>{let we=Gt.changedElements;for(let zn of d)we.includes(zn.image)&&(zn.needsUpdate=!0)},nt.requestPaint();return}let Ht;try{Ht=nt.getElementImageDefaultSize(K)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;nt.requestPaint();return}let wt=Math.ceil(Ht.width),gt=Math.ceil(Ht.height);if(wt===0||gt===0)return;(dt||E.__width!==wt||E.__height!==gt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,wt,gt,0,r.RGBA,r.UNSIGNED_BYTE,null),E.__width=wt,E.__height=gt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,K,{width:wt,height:gt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&dt){let nt=Bt(et[0]);e.texStorage2D(r.TEXTURE_2D,Dt,I,nt.width,nt.height)}for(let nt=0,Ht=et.length;nt<Ht;nt++)Y=et[nt],it?mt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,at,Mt,Y):e.texImage2D(r.TEXTURE_2D,nt,I,at,Mt,Y);b.generateMipmaps=!1}else if(it){if(dt){let nt=Bt(K);e.texStorage2D(r.TEXTURE_2D,Dt,I,nt.width,nt.height)}mt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,at,Mt,K)}else e.texImage2D(r.TEXTURE_2D,0,I,at,Mt,K);w(b)&&b.mipmapsAutoUpdate===!0&&y(tt),lt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function bn(E,b,z){if(b.image.length!==6)return;let tt=me(E,b),j=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,E.__webglTexture,r.TEXTURE0+z);let rt=n.get(j);if(j.version!==rt.__version||tt===!0){e.activeTexture(r.TEXTURE0+z);let lt=Xt.getPrimaries(Xt.workingColorSpace),Z=b.colorSpace===Ii?null:Xt.getPrimaries(b.colorSpace),K=b.colorSpace===Ii||lt===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let at=b.isCompressedTexture||b.image[0].isCompressedTexture,Mt=b.image[0]&&b.image[0].isDataTexture,I=[];for(let gt=0;gt<6;gt++)!at&&!Mt?I[gt]=v(b.image[gt],!0,i.maxCubemapSize):I[gt]=Mt?b.image[gt].image:b.image[gt],I[gt]=Nt(b,I[gt]);let Y=I[0],et=s.convert(b.format,b.colorSpace),it=s.convert(b.type),dt=M(b.internalFormat,et,it,b.normalized,b.colorSpace),mt=b.isVideoTexture!==!0,Dt=rt.__version===void 0||tt===!0,nt=j.dataReady,Ht=S(b,Y);ne(r.TEXTURE_CUBE_MAP,b);let wt;if(b.isDepthTexture){if(dt=x(b.format===ai,b.type),Dt)if(mt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,dt,Y.width,Y.height);else for(let gt=0;gt<6;gt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,Y.width,Y.height,0,et,it,null)}else if(at){mt&&Dt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Ht,dt,Y.width,Y.height);for(let gt=0;gt<6;gt++){wt=I[gt].mipmaps;for(let Gt=0;Gt<wt.length;Gt++){let we=wt[Gt];b.format!==Un?et!==null?mt?nt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,we.width,we.height,et,we.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,dt,we.width,we.height,0,we.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,we.width,we.height,et,it,we.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,dt,we.width,we.height,0,et,it,we.data)}}}else{if(wt=b.mipmaps,mt&&Dt){wt.length>0&&Ht++;let gt=Bt(I[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Ht,dt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(Mt){mt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,I[gt].width,I[gt].height,et,it,I[gt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,I[gt].width,I[gt].height,0,et,it,I[gt].data);for(let Gt=0;Gt<wt.length;Gt++){let zn=wt[Gt].image[gt].image;mt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,zn.width,zn.height,et,it,zn.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,dt,zn.width,zn.height,0,et,it,zn.data)}}else{mt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,et,it,I[gt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,et,it,I[gt]);for(let Gt=0;Gt<wt.length;Gt++){let we=wt[Gt];mt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,et,it,we.image[gt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,dt,et,it,we.image[gt])}}}w(b)&&b.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),rt.__version=j.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ge(E,b,z,tt,j,rt){let lt=s.convert(z.format,z.colorSpace),Z=s.convert(z.type),K=M(z.internalFormat,lt,Z,z.normalized,z.colorSpace),at=n.get(b),Mt=n.get(z);if(Mt.__renderTarget=b,!at.__hasExternalTextures){let I=Math.max(1,b.width>>rt),Y=Math.max(1,b.height>>rt);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,K,I,Y,b.depth,0,lt,Z,null):e.texImage2D(j,rt,K,I,Y,0,lt,Z,null)}e.bindFramebuffer(r.FRAMEBUFFER,E),ot(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,tt,j,Mt.__webglTexture,0,_e(b)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,tt,j,Mt.__webglTexture,rt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Bn(E,b,z){if(r.bindRenderbuffer(r.RENDERBUFFER,E),b.depthBuffer){let tt=b.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,rt=x(b.stencilBuffer,j),lt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ot(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_e(b),rt,b.width,b.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,_e(b),rt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,rt,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,lt,r.RENDERBUFFER,E)}else{let tt=b.textures;for(let j=0;j<tt.length;j++){let rt=tt[j],lt=s.convert(rt.format,rt.colorSpace),Z=s.convert(rt.type),K=M(rt.internalFormat,lt,Z,rt.normalized,rt.colorSpace);ot(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_e(b),K,b.width,b.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,_e(b),K,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,K,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ve(E,b,z){let tt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(b.depthTexture);j.__renderTarget=b;let rt=tt?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||rt.width!==b.width||rt.height!==b.height)&&(rt.width=b.width,rt.height=b.height,b.depthTexture.needsUpdate=!0),tt?st(b.depthTexture,0):pt(b.depthTexture,0);let lt=j.__webglTexture,Z=_e(b),K=tt?r.TEXTURE_CUBE_MAP_POSITIVE_X+z:r.TEXTURE_2D,at=b.depthTexture.format===ai?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===ti)ot(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,K,lt,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,at,K,lt,0);else if(b.depthTexture.format===ai)ot(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,K,lt,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,at,K,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(E){let b=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let tt=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=tt}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let tt=0;tt<6;tt++)Ve(b.__webglFramebuffer[tt],E,tt);else E.texture.mipmaps.length>0?Ve(b.__webglFramebuffer[0],E,0):Ve(b.__webglFramebuffer,E,0);else if(z){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=r.createRenderbuffer(),Bn(b.__webglDepthbuffer[tt],E,!1);else{let j=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer[tt];r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,rt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),Bn(b.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,rt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Sn(E,b,z){let tt=n.get(E);b!==void 0&&ge(tt.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&gn(E)}function Tn(E){let b=E.texture,z=n.get(E),tt=n.get(b);E.addEventListener("dispose",F),P(E);let j=E.textures,rt=E.isWebGLCubeRenderTarget===!0,lt=j.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=r.createTexture()),tt.__version=b.version,a.memory.textures++),rt){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let K=0;K<b.mipmaps.length;K++)z.__webglFramebuffer[Z][K]=r.createFramebuffer()}else z.__webglFramebuffer[Z]=r.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)z.__webglFramebuffer[Z]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(lt)for(let Z=0,K=j.length;Z<K;Z++){let at=n.get(j[Z]);at.__webglTexture===void 0&&(at.__webglTexture=r.createTexture(),a.memory.textures++)}if(E.samples>0&&ot(E)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let K=j[Z];z.__webglColorRenderbuffer[Z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let at=s.convert(K.format,K.colorSpace),Mt=s.convert(K.type),I=M(K.internalFormat,at,Mt,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),Y=_e(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,I,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),Bn(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(rt){e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture),ne(r.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ge(z.__webglFramebuffer[Z][K],E,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else ge(z.__webglFramebuffer[Z],E,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(b)?y(r.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let Z=0,K=j.length;Z<K;Z++){let at=j[Z],Mt=n.get(at),I=r.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(I,Mt.__webglTexture),ne(I,at),ge(z.__webglFramebuffer,E,at,r.COLOR_ATTACHMENT0+Z,I,0),w(at)&&y(I)}e.unbindTexture()}else{let Z=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Z,tt.__webglTexture),ne(Z,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ge(z.__webglFramebuffer[K],E,b,r.COLOR_ATTACHMENT0,Z,K);else ge(z.__webglFramebuffer,E,b,r.COLOR_ATTACHMENT0,Z,0);w(b)?y(Z):b.mipmaps.length>0&&r.texParameteri(Z,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&gn(E)}function U(E){let b=E.textures;for(let z=0,tt=b.length;z<tt;z++){let j=b[z];if(w(j)&&j.mipmapsAutoUpdate===!0){let rt=A(E),lt=n.get(j).__webglTexture;e.bindTexture(rt,lt),y(rt),e.unbindTexture()}}}let wn=[];function xe(E){if(E.samples>0){if(ot(E)===!1){let b=E.textures,z=E.width,tt=E.height,j=r.COLOR_BUFFER_BIT,rt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=n.get(E),Z=b.length>1;if(Z)for(let at=0;at<b.length;at++)e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<b.length;at++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),Z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let Mt=n.get(b[at]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Mt,0)}r.blitFramebuffer(0,0,z,tt,0,0,z,tt,j,r.NEAREST),l===!0&&(wn.length=0,wn.push(r.COLOR_ATTACHMENT0+at),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&wn.push(rt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,wn))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<b.length;at++){e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let Mt=n.get(b[at]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.TEXTURE_2D,Mt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function _e(E){return Math.min(i.maxSamples,E.samples)}function ot(E){let b=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Re(E){let b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function Nt(E,b){let z=E.colorSpace,tt=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==tn&&z!==Ii&&(Xt.getTransfer(z)===ee?(tt!==Un||j!==ln)&&Et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",z)),b}function Bt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=Q,this.getTextureUnits=ut,this.setTextureUnits=vt,this.setTexture2D=pt,this.setTexture2DArray=yt,this.setTexture3D=ft,this.setTextureCube=st,this.rebindTextures=Sn,this.setupRenderTarget=Tn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ot,this.dispose=B}function wv(r,t){function e(n,i=Ii){let s,a=Xt.getTransfer(i);if(n===ln)return r.UNSIGNED_BYTE;if(n===Xo)return r.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return r.BYTE;if(n===uh)return r.SHORT;if(n===hr)return r.UNSIGNED_SHORT;if(n===Wo)return r.INT;if(n===Yn)return r.UNSIGNED_INT;if(n===sn)return r.FLOAT;if(n===Mn)return r.HALF_FLOAT;if(n===ph)return r.ALPHA;if(n===mh)return r.RGB;if(n===Un)return r.RGBA;if(n===ti)return r.DEPTH_COMPONENT;if(n===ai)return r.DEPTH_STENCIL;if(n===Yo)return r.RED;if(n===Zo)return r.RED_INTEGER;if(n===Xi)return r.RG;if(n===Ko)return r.RG_INTEGER;if(n===Jo)return r.RGBA_INTEGER;if(n===ha||n===ua||n===da||n===fa)if(a===ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===$o||n===Qo||n===tl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===jo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===pa||n===al)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===el||n===nl)return a===ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===il)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===sl)return s.COMPRESSED_R11_EAC;if(n===rl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return s.COMPRESSED_RG11_EAC;if(n===al)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ol)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===bl||n===Sl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ml)return a===ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===wl||n===ma||n===Al)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Tl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}function Cv(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,wh(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,w,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),_(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),w=v.envMap,y=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(np),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Iv(r,t,e,n){let i={},s={};function a(v,w){let y=w.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,w){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(v,A);let M=t.render.frame;s[v.id]!==M&&(c(v),s[v.id]=M)}function l(v){let w=r.createBuffer(),y=v.__size,A=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,y,A),r.bindBuffer(r.UNIFORM_BUFFER,null),w}function c(v){let w=i[v.id],y=v.uniforms,A=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let M=0,x=y.length;M<x;M++){let S=y[M];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],M,P,A);else h(S,M,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,w,y,A){if(u(v,w,y,A)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let R=x[P],N=_(R,!0);d(R,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,v.__data)}}function d(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function u(v,w,y,A){let M=v.value,x=w+"_"+y;if(Array.isArray(M)){A[x]===void 0&&(A[x]=[]);let S=A[x],P=!1;for(let R=0;R<M.length;R++)f(M[R],S,R)===!0&&(P=!0);return P}return f(M,A,x)}function f(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let A=w[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let w=v.uniforms,y=0,A=16;for(let x=0,S=w.length;x<S;x++){let P=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,N=P.length;R<N;R++){let F=P[R],C=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(w[x])||Array.isArray(F.value),B=y;for(let G=0,$=C.length;G<$;G++){let X=C[G],Q=_(X,O),ut=y%A,vt=ut%Q.boundary,kt=ut+vt;y+=vt,kt!==0&&A-kt<Q.storage&&(y+=A-kt),G===0&&(B=y),y+=Q.storage}let q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new q((y-B)/Float32Array.BYTES_PER_ELEMENT),F.__offset=B}}let M=y%A;return M>0&&(y+=A-M),v.__size=y,v.__cache={},this}function _(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Et("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let w=v.target;w.removeEventListener("dispose",m),r.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function g(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:a,update:o,dispose:g}}function Lv(){return li===null&&(li=new tr(Pv,16,16,Xi,Mn),li.name="DFG_LUT",li.minFilter=Pe,li.magFilter=Pe,li.wrapS=En,li.wrapT=En,li.generateMipmaps=!1,li.needsUpdate=!0),li}var qm,Ym,Zm,Km,Jm,jm,$m,Qm,t0,e0,n0,i0,s0,r0,a0,o0,l0,c0,h0,u0,d0,f0,p0,m0,g0,x0,_0,v0,y0,M0,b0,S0,T0,w0,A0,E0,R0,C0,I0,P0,L0,N0,D0,U0,F0,O0,B0,z0,k0,H0,G0,V0,W0,X0,q0,Y0,Z0,K0,J0,j0,$0,Q0,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,_g,vg,yg,Mg,bg,Sg,Tg,wg,Ag,Eg,Rg,Cg,Ig,Pg,Lg,Ng,Dg,Ug,Fg,Og,Bg,zg,kg,Hg,Gg,Vg,Wg,Xg,qg,Yg,Zg,Kg,Jg,jg,$g,Qg,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,_x,vx,yx,Mx,bx,Sx,Tx,Vt,ya,Ll,wx,Ef,Ax,Oh,xt,ci,Il,Rx,Yf,Rf,Dx,Ux,Zf,Kf,Fx,Ox,Bx,fr,Kx,Jf,jf,$f,Qf,tp,ep,Cf,If,Pf,Lf,Nf,Bh,zh,kh,Uh,dr,B_,z_,Ff,V_,Pl,K_,j_,Q_,ev,iv,av,Gh,Vh,pv,_v,vv,yv,Mv,Xf,_a,Fh,Av,Ev,Wh,Xh,Rv,np,Pv,li,Dl,Pi=rn(()=>{Dh();Dh();qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
#endif`,e0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r0=`#ifdef USE_IRIDESCENCE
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
#endif`,a0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,m0=`#define PI 3.141592653589793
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
} // validated`,g0=`vec3 transformedNormal = objectNormal;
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
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M0="gl_FragColor = linearToOutputTexel( gl_FragColor );",b0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,N0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,O0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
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
#endif`,V0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,W0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qg=`uniform sampler2D t2D;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
}`,Qg=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,_x=`#define TOON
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
}`,vx=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,Sx=`uniform float rotation;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:qm,alphahash_pars_fragment:Ym,alphamap_fragment:Zm,alphamap_pars_fragment:Km,alphatest_fragment:Jm,alphatest_pars_fragment:jm,aomap_fragment:$m,aomap_pars_fragment:Qm,batching_pars_vertex:t0,batching_vertex:e0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:s0,iridescence_fragment:r0,bumpmap_pars_fragment:a0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:d0,color_pars_vertex:f0,color_vertex:p0,common:m0,defaultnormal_vertex:g0,displacementmap_pars_vertex:x0,displacementmap_vertex:_0,emissivemap_fragment:v0,emissivemap_pars_fragment:y0,colorspace_fragment:M0,colorspace_pars_fragment:b0,envmap_fragment:S0,envmap_common_pars_fragment:T0,envmap_pars_fragment:w0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:O0,envmap_vertex:E0,fog_vertex:R0,fog_pars_vertex:C0,fog_fragment:I0,fog_pars_fragment:P0,gradientmap_pars_fragment:L0,lightmap_pars_fragment:N0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:U0,lights_pars_begin:F0,lights_toon_fragment:B0,lights_toon_pars_fragment:z0,lights_phong_fragment:k0,lights_phong_pars_fragment:H0,lights_physical_fragment:G0,lights_physical_pars_fragment:V0,lights_fragment_begin:W0,lights_fragment_maps:X0,lights_fragment_end:q0,lightprobes_pars_fragment:Y0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:j0,map_fragment:$0,map_pars_fragment:Q0,map_particle_fragment:tg,map_particle_pars_fragment:eg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:ag,morphtarget_pars_vertex:og,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:dg,normal_vertex:fg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:_g,opaque_fragment:vg,packing:yg,premultiplied_alpha_fragment:Mg,project_vertex:bg,dithering_fragment:Sg,dithering_pars_fragment:Tg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Eg,shadowmap_pars_vertex:Rg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Ig,skinbase_vertex:Pg,skinning_pars_vertex:Lg,skinning_vertex:Ng,skinnormal_vertex:Dg,specularmap_fragment:Ug,specularmap_pars_fragment:Fg,tonemapping_fragment:Og,tonemapping_pars_fragment:Bg,transmission_fragment:zg,transmission_pars_fragment:kg,uv_pars_fragment:Hg,uv_pars_vertex:Gg,uv_vertex:Vg,worldpos_vertex:Wg,background_vert:Xg,background_frag:qg,backgroundCube_vert:Yg,backgroundCube_frag:Zg,cube_vert:Kg,cube_frag:Jg,depth_vert:jg,depth_frag:$g,distance_vert:Qg,distance_frag:tx,equirect_vert:ex,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ax,meshlambert_vert:ox,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:dx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:_x,points_vert:vx,points_frag:yx,shadow_vert:Mx,shadow_frag:bx,sprite_vert:Sx,sprite_frag:Tx},ya=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new jr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new yn(5,5,5),s=new ze({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:gs});s.uniforms.tEquirect.value=e;let a=new Qt(i,s),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=Pe),new ar(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}},Ll=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ar(1,10,null),this._boxMesh=new Qt(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ci||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Af(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Af(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};wx=256,Ef=256,Ax=512,Oh=class{constructor(t){this._cubeMapGenerator=new Ll(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(xa(6/s),16),wx),o=Math.min(2*a,Ef),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Nl(a,!1,!1),n.texture.minFilter=Pe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ex());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ci||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(xa(i),Ef),Ax);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nl(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};xt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},ci={basic:{uniforms:Je([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Je([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Je([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Je([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Je([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new At(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Je([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Je([xt.points,xt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Je([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Je([xt.common,xt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Je([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Je([xt.sprite,xt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Je([xt.common,xt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Je([xt.lights,xt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};ci.physical={uniforms:Je([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};Il={r:0,b:0,g:0},Rx=new Ft,Yf=new Ot;Yf.set(-1,0,0,0,1,0,0,0,1);Rf=256,Dx=3,Ux=20,Zf=256,Kf=16,Fx=3,Ox=new D,Bx=new At,fr=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ll(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:a=256,position:o=Ox}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Bx));let m=new ar(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rf,xa(t))}_fromTexture(t,e){t.mapping===Ci||t.mapping===Wi?this._setSize(t.image.length===0?Rf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Nl(t,!1,!1),n=Math.log2(t)-Dx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zx(),this._integrationMaterial=kx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Kf);for(let a=0;a<=n;a++){let o=r.lodToRoughness(a,n);if(a>n-Fx)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Zf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hx());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};Kx={[nh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[sh]:"CINEON_TONE_MAPPING",[rh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[ah]:"CUSTOM_TONE_MAPPING"};Jf=new Le,jf=new bi(1,1),$f=new $r(1),Qf=new Wr,tp=new Ao,ep=new jr,Cf=[],If=[],Pf=new Float32Array(16),Lf=new Float32Array(9),Nf=new Float32Array(4);Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g_(e.type)}},zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F_(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);O_(o,l,this)}let i=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};B_=37297,z_=0;Ff=new Ot;V_={[nh]:"Linear",[ih]:"Reinhard",[sh]:"Cineon",[rh]:"ACESFilmic",[oh]:"AgX",[lh]:"Neutral",[ah]:"Custom"};Pl=new D;K_=/^[ \t]*#include +<([\w\d./]+)>/gm;j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Q_={[ms]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};ev={[Wi]:"ENVMAP_MODE_REFRACTION"};iv={[eh]:"ENVMAP_BLENDING_MULTIPLY",[sf]:"ENVMAP_BLENDING_MIX",[rf]:"ENVMAP_BLENDING_ADD"};av=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vh(t),e.set(t,n)),n}},Vh=class{constructor(t){this.id=av++,this.code=t,this.usedTimes=0}};pv=0;_v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Mv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Xf=new Ft,_a=new D,Fh=new D;Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ev=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:Av,fragmentShader:Ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends ei{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Wh,g={},v=e.getContextAttributes(),w=null,y=null,A=[],M=[],x=new Rt,S=null,P=null,R=new Ie;R.viewport=new $t;let N=new Ie;N.viewport=new $t;let F=[R,N],C=new Ho,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=A[J];return pt===void 0&&(pt=new Ks,A[J]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=A[J];return pt===void 0&&(pt=new Ks,A[J]=pt),pt.getGripSpace()},this.getHand=function(J){let pt=A[J];return pt===void 0&&(pt=new Ks,A[J]=pt),pt.getHandSpace()};function q(J){let pt=M.indexOf(J.inputSource);if(pt===-1)return;let yt=A[pt];yt!==void 0&&(yt.update(J.inputSource,J.frame,c||a),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",$);for(let J=0;J<A.length;J++){let pt=M[J];pt!==null&&(M[J]=null,A[J].disconnect(pt))}O=null,B=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(w),f=null,u=null,d=null,i=null,y=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&Et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",G),i.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,ft=null,st=null;v.depth&&(st=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?ai:ti,ft=v.stencil?_s:Yn);let Lt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Lt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new We(u.textureWidth,u.textureHeight,{format:Un,type:ln,depthTexture:new bi(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new We(f.framebufferWidth,f.framebufferHeight,{format:Un,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(J){for(let pt=0;pt<J.removed.length;pt++){let yt=J.removed[pt],ft=M.indexOf(yt);ft>=0&&(M[ft]=null,A[ft].disconnect(yt))}for(let pt=0;pt<J.added.length;pt++){let yt=J.added[pt],ft=M.indexOf(yt);if(ft===-1){for(let Lt=0;Lt<A.length;Lt++)if(Lt>=M.length){M.push(yt),ft=Lt;break}else if(M[Lt]===null){M[Lt]=yt,ft=Lt;break}if(ft===-1)break}let st=A[ft];st&&st.connect(yt)}}function X(J,pt){pt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let pt=J.near,yt=J.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),C.near=N.near=R.near=pt,C.far=N.far=R.far=yt,(O!==C.near||B!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,B=C.far),C.layers.mask=J.layers.mask|6,R.layers.mask=C.layers.mask&-5,N.layers.mask=C.layers.mask&-3;let ft=J.parent,st=C.cameras;X(C,ft);for(let Lt=0;Lt<st.length;Lt++)X(st[Lt],ft);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,C,ft)};function Q(J,pt,yt){yt===null?J.matrix.copy(pt.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=rs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(J){return g[J]};let ut=null;function vt(J,pt){if(h=pt.getViewerPose(c||a),p=pt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ft=!1;yt.length!==C.cameras.length&&(C.cameras.length=0,ft=!0);for(let It=0;It<yt.length;It++){let ne=yt[It],me=null;if(f!==null)me=f.getViewport(ne);else{let Ge=d.getViewSubImage(u,ne);me=Ge.viewport,It===0&&(t.setRenderTargetTextures(y,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(y))}let Kt=F[It];Kt===void 0&&(Kt=new Ie,Kt.layers.enable(It),Kt.viewport=new $t,F[It]=Kt),Kt.matrix.fromArray(ne.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ne.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(me.x,me.y,me.width,me.height),It===0&&(C.matrix.copy(Kt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ft===!0&&C.cameras.push(Kt)}let st=i.enabledFeatures;if(st&&st.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let It=d.getDepthInformation(yt[0]);It&&It.isValid&&It.texture&&m.init(It,i.renderState)}if(st&&st.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let It=0;It<yt.length;It++){let ne=yt[It].camera;if(ne){let me=g[ne];me||(me=new Qr,g[ne]=me);let Kt=d.getCameraImage(ne);me.sourceTexture=Kt}}}}for(let yt=0;yt<A.length;yt++){let ft=M[yt],st=A[yt];ft!==null&&st!==void 0&&st.update(ft,pt,c||a)}ut&&ut(J,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),p=null}let kt=new qf;kt.setAnimationLoop(vt),this.setAnimationLoop=function(J){ut=J},this.dispose=function(){}}},Rv=new Ft,np=new Ot;np.set(-1,0,0,0,1,0,0,0,1);Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;Dl=class{constructor(t={}){let{canvas:e=gf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ln}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,m=new Set([Jo,Ko,Zo]),g=new Set([ln,Yn,hr,_s,Xo,qo]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,C=null,O=null,B=null;this._outputColorSpace=ve;let q=0,G=0,$=null,X=-1,Q=null,ut=new $t,vt=new $t,kt=null,J=new At(0),pt=0,yt=e.width,ft=e.height,st=1,Lt=null,he=null,It=new $t(0,0,yt,ft),ne=new $t(0,0,yt,ft),me=!1,Kt=new Gi,Ge=new Eo,be=!1,bn=!1,ge=new Ft,Bn=new D,Ve=new $t,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Sn=!1;function Tn(){return $===null?st:1}let U=n;function wn(T,L){return e.getContext(T,L)}let xe,_e,ot,Re,Nt,Bt,E,b,z,tt,j,rt,lt,Z,K,at,Mt,I,Y,et,it,dt,mt;try{let T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),U===null){let L="webgl2";if(U=wn(L,T),U===null)throw wn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(T){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Pt("WebGLRenderer: "+T.message),T}function Dt(){xe=new Vx(U),xe.init(),it=new wv(U,xe),_e=new Lx(U,xe,t,it),ot=new Sv(U,xe),_e.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),C=U.createFramebuffer(),O=U.createFramebuffer(),B=U.createFramebuffer(),Re=new qx(U),Nt=new cv,Bt=new Tv(U,xe,ot,Nt,_e,it,Re),E=new Gx(R),b=new Xm(U),dt=new Ix(U,b),z=new Wx(U,b,Re,dt),tt=new Zx(U,z,b,dt,Re),I=new Yx(U,_e,Bt),K=new Nx(Nt),j=new lv(R,E,xe,_e,dt,K),rt=new Cv(R,Nt),lt=new uv,Z=new xv(xe),Mt=new Cx(R,E,ot,tt,p,l),at=new bv(R,tt,_e),mt=new Iv(U,Re,_e,ot),Y=new Px(U,xe,Re),et=new Xx(U,xe,Re),Re.programs=j.programs,R.capabilities=_e,R.extensions=xe,R.properties=Nt,R.renderLists=lt,R.shadowMap=at,R.state=ot,R.info=Re}_!==ln&&(P=new Jx(_,e.width,e.height,o,i,s));let nt=new Xh(R,U);this.xr=nt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=xe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=xe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(T){T===void 0||T===st||(st=T,this.setSize(yt,ft,!1))},this.getSize=function(T){return T.set(yt,ft)},this.setSize=function(T,L,V=!0){if(nt.isPresenting){Et("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=T,ft=L,e.width=Math.floor(T*st),e.height=Math.floor(L*st),V===!0&&(e.style.width=T+"px",e.style.height=L+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,L)},this.getDrawingBufferSize=function(T){return T.set(yt*st,ft*st).floor()},this.setDrawingBufferSize=function(T,L,V){yt=T,ft=L,st=V,e.width=Math.floor(T*V),e.height=Math.floor(L*V),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,L)},this.setEffects=function(T){if(_===ln){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let L=0;L<T.length;L++)if(T[L].isOutputPass===!0){Et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ut)},this.getViewport=function(T){return T.copy(It)},this.setViewport=function(T,L,V,k){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,L,V,k),ot.viewport(ut.copy(It).multiplyScalar(Tn()).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,L,V,k){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,L,V,k),ot.scissor(vt.copy(ne).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(T){ot.setScissorTest(me=T)},this.setOpaqueSort=function(T){Lt=T},this.setTransparentSort=function(T){he=T},this.getClearColor=function(T){return T.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(T=!0,L=!0,V=!0){let k=0;if(T){let H=!1;if($!==null){let ct=$.texture.format;H=m.has(ct)}if(H){let ct=$.texture.type,bt=g.has(ct),ht=Mt.getClearColor(),_t=Mt.getClearAlpha(),Ct=ht.r,Ut=ht.g,Jt=ht.b;bt?(v[0]=Ct,v[1]=Ut,v[2]=Jt,v[3]=_t,U.clearBufferuiv(U.COLOR,0,v)):(w[0]=Ct,w[1]=Ut,w[2]=Jt,w[3]=_t,U.clearBufferiv(U.COLOR,0,w))}else k|=U.COLOR_BUFFER_BIT}L&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),P!==null&&P.dispose(),Mt.dispose(),lt.dispose(),Z.dispose(),Bt.dispose(),Nt.dispose(),E.dispose(),tt.dispose(),z.dispose(),dt.dispose(),mt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Uu),nt.removeEventListener("sessionend",Fu),Ki.stop()};function Ht(T){T.preventDefault(),Vr("WebGLRenderer: Context Lost."),N=!0}function wt(){Vr("WebGLRenderer: Context Restored."),N=!1;let T=Re.autoReset,L=at.enabled,V=at.autoUpdate,k=at.needsUpdate,H=at.type;Dt(),Re.autoReset=T,at.enabled=L,at.autoUpdate=V,at.needsUpdate=k,at.type=H}function gt(T){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Gt(T){let L=T.target;L.removeEventListener("dispose",Gt),we(L)}function we(T){zn(T),Nt.remove(T)}function zn(T){let L=Nt.get(T).programs;L!==void 0&&(L.forEach(function(V){j.releaseProgram(V)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,L,V,k,H,ct){L===null&&(L=gn);let bt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ht=Op(T,L,V,k,H);ot.setMaterial(k,bt);let _t=V.index,Ct=1;if(k.wireframe===!0){if(_t=z.getWireframeAttribute(V),_t===void 0)return;Ct=2}let Ut=V.drawRange,Jt=V.attributes.position,Tt=Ut.start*Ct,Yt=(Ut.start+Ut.count)*Ct;ct!==null&&(Tt=Math.max(Tt,ct.start*Ct),Yt=Math.min(Yt,(ct.start+ct.count)*Ct)),_t!==null?(Tt=Math.max(Tt,0),Yt=Math.min(Yt,_t.count)):Jt!=null&&(Tt=Math.max(Tt,0),Yt=Math.min(Yt,Jt.count));let Se=Yt-Tt;if(Se<0||Se===1/0)return;dt.setup(H,k,ht,V,_t);let le,re=Y;if(_t!==null&&(le=b.get(_t),re=et,re.setIndex(le)),H.isMesh)k.wireframe===!0?(ot.setLineWidth(k.wireframeLinewidth*Tn()),re.setMode(U.LINES)):re.setMode(U.TRIANGLES);else if(H.isLine){let qe=k.linewidth;qe===void 0&&(qe=1),ot.setLineWidth(qe*Tn()),H.isLineSegments?re.setMode(U.LINES):H.isLineLoop?re.setMode(U.LINE_LOOP):re.setMode(U.LINE_STRIP)}else H.isPoints?re.setMode(U.POINTS):H.isSprite&&re.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))re.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let qe=H._multiDrawStarts,St=H._multiDrawCounts,$e=H._multiDrawCount,te=_t?b.get(_t).bytesPerElement:1,Ji=Nt.get(k).currentProgram.getUniforms();for(let Ye=0;Ye<$e;Ye++)Ji.setValue(U,"_gl_DrawID",Ye),re.render(qe[Ye]/te,St[Ye])}else if(H.isInstancedMesh)re.renderInstances(Tt,Se,H.count);else if(V.isInstancedBufferGeometry){let qe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,St=Math.min(V.instanceCount,qe);re.renderInstances(Tt,Se,St)}else re.render(Tt,Se)};function Du(T,L,V,k){F!==null&&T.isNodeMaterial&&F.setObject(k,T),be===!0&&K.setState(T,V,!1),T.transparent===!0&&T.side===Ee&&T.forceSinglePass===!1?(T.side=Xe,T.needsUpdate=!0,Ar(T,L,k),T.side=Nn,T.needsUpdate=!0,Ar(T,L,k),T.side=Ee):Ar(T,L,k)}this.compile=function(T,L,V=null){V===null&&(V=T),F!==null&&F.renderStart(T,L,V),M=Z.get(V),M.init(L),S.push(M),V.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),T!==V&&T.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),bn=this.localClippingEnabled,be=K.init(this.clippingPlanes,bn),be===!0&&K.setGlobalState(this.clippingPlanes,L),F!==null&&at.render(M.state.shadowsArray,V,L);let k=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let bt=0;bt<ct.length;bt++){let ht=ct[bt];Du(ht,V,L,H),k.add(ht)}else Du(ct,V,L,H),k.add(ct)}),M=S.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(T,L,V=null){let k=this.compile(T,L,V);return new Promise(H=>{function ct(){if(k.forEach(function(bt){let _t=Nt.get(bt).currentProgram;(_t===void 0||_t.isReady())&&k.delete(bt)}),k.size===0){H(T);return}setTimeout(ct,10)}xe.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let cc=null;function Up(T){cc&&cc(T)}function Uu(){Ki.stop()}function Fu(){Ki.start()}let Ki=new qf;Ki.setAnimationLoop(Up),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(T){cc=T,nt.setAnimationLoop(T),T===null?Ki.stop():Ki.start()},nt.addEventListener("sessionstart",Uu),nt.addEventListener("sessionend",Fu),this.render=function(T,L){if(L!==void 0&&L.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(T,L);let V=nt.enabled===!0&&nt.isPresenting===!0,k=P!==null&&($===null||V)&&P.begin(R,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(L),L=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,L,$),M=Z.get(T,S.length),M.init(L),M.state.textureUnits=Bt.getTextureUnits(),S.push(M),ge.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Ge.setFromArrayCamera(L):Kt.setFromProjectionMatrix(ge,Rn,L.reversedDepth),bn=this.localClippingEnabled,be=K.init(this.clippingPlanes,bn),A=lt.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let bt=R.xr.getDepthSensingMesh();bt!==null&&hc(bt,L,-1/0,R.sortObjects)}hc(T,L,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(Lt,he),Sn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Sn&&Mt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),be===!0&&K.beginShadows();let H=M.state.shadowsArray;if(at.render(H,T,L),be===!0&&K.endShadows(),(k&&P.hasRenderPass())===!1){let bt=A.opaque,ht=A.transmissive;if(M.setupLights(),L.isArrayCamera){let _t=L.cameras;if(ht.length>0)for(let Ct=0,Ut=_t.length;Ct<Ut;Ct++){let Jt=_t[Ct];Bu(bt,ht,T,Jt)}Sn&&Mt.render(T);for(let Ct=0,Ut=_t.length;Ct<Ut;Ct++){let Jt=_t[Ct];Ou(A,T,Jt,Jt.viewport)}}else ht.length>0&&Bu(bt,ht,T,L),Sn&&Mt.render(T),Ou(A,T,L)}$!==null&&G===0&&(Bt.updateMultisampleRenderTarget($),Bt.updateRenderTargetMipmap($)),k&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,L),dt.resetDefaultState(),X=-1,Q=null,S.pop(),S.length>0?(M=S[S.length-1],Bt.setTextureUnits(M.state.textureUnits),be===!0&&K.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function hc(T,L,V,k){if(T.visible===!1)return;if(T.layers.test(L.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(L);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let bt=L.isArrayCamera?Ge:Kt;if(!T.frustumCulled||T.intersectsFrustum(bt)){k&&Ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ge);let ht=tt.update(T),_t=T.material;_t.visible&&A.push(T,ht,_t,V,Ve.z,null,L)}}else if(T.isMesh||T.isLine||T.isPoints){let bt=L.isArrayCamera?Ge:Kt;if(!T.frustumCulled||T.intersectsFrustum(bt)){let ht=tt.update(T),_t=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ve.copy(T.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ve.copy(ht.boundingSphere.center)),Ve.applyMatrix4(T.matrixWorld).applyMatrix4(ge)),Array.isArray(_t)){let Ct=ht.groups;for(let Ut=0,Jt=Ct.length;Ut<Jt;Ut++){let Tt=Ct[Ut],Yt=_t[Tt.materialIndex];Yt&&Yt.visible&&A.push(T,ht,Yt,V,Ve.z,Tt,L)}}else _t.visible&&A.push(T,ht,_t,V,Ve.z,null,L)}}}let ct=T.children;for(let bt=0,ht=ct.length;bt<ht;bt++)hc(ct[bt],L,V,k)}function Ou(T,L,V,k){let{opaque:H,transmissive:ct,transparent:bt}=T;M.setupLightsView(V),be===!0&&K.setGlobalState(R.clippingPlanes,V),k&&ot.viewport(ut.copy(k)),H.length>0&&Na(H,L,V),ct.length>0&&Na(ct,L,V),bt.length>0&&Na(bt,L,V),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Bu(T,L,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[k.id]===void 0){let Tt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[k.id]=new We(1,1,{generateMipmaps:!0,type:Tt?Mn:ln,minFilter:ri,samples:Math.max(4,_e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xt.workingColorSpace})}let ct=M.state.transmissionRenderTarget[k.id],bt=k.viewport||ut;ct.setSize(bt.z*R.transmissionResolutionScale,bt.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),_t=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(ct),R.getClearColor(J),pt=R.getClearAlpha(),pt<1&&R.setClearColor(16777215,.5),R.clear(),Sn&&Mt.render(V);let Ut=R.toneMapping;R.toneMapping=Dn;let Jt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),M.setupLightsView(k),be===!0&&K.setGlobalState(R.clippingPlanes,k),Na(T,V,k),Bt.updateMultisampleRenderTarget(ct),Bt.updateRenderTargetMipmap(ct),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Yt=0,Se=L.length;Yt<Se;Yt++){let le=L[Yt],{object:re,geometry:qe,material:St,group:$e}=le;if(St.side===Ee&&re.layers.test(k.layers)){let te=St.side;St.side=Xe,St.needsUpdate=!0,zu(re,V,k,qe,St,$e),St.side=te,St.needsUpdate=!0,Tt=!0}}Tt===!0&&(Bt.updateMultisampleRenderTarget(ct),Bt.updateRenderTargetMipmap(ct))}R.setRenderTarget(ht,_t,Ct),R.setClearColor(J,pt),Jt!==void 0&&(k.viewport=Jt),R.toneMapping=Ut}function Na(T,L,V){let k=L.isScene===!0?L.overrideMaterial:null;for(let H=0,ct=T.length;H<ct;H++){let bt=T[H],{object:ht,geometry:_t,group:Ct}=bt,Ut=bt.material;Ut.allowOverride===!0&&k!==null&&(Ut=k),ht.layers.test(V.layers)&&zu(ht,L,V,_t,Ut,Ct)}}function zu(T,L,V,k,H,ct){F!==null&&H.isNodeMaterial&&F.setObject(T,H),T.onBeforeRender(R,L,V,k,H,ct),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(R,L,V,k,T,ct),H.transparent===!0&&H.side===Ee&&H.forceSinglePass===!1?(H.side=Xe,H.needsUpdate=!0,R.renderBufferDirect(V,L,k,H,T,ct),H.side=Nn,H.needsUpdate=!0,R.renderBufferDirect(V,L,k,H,T,ct),H.side=Ee):R.renderBufferDirect(V,L,k,H,T,ct),T.onAfterRender(R,L,V,k,H,ct)}function ku(T){let L=0;for(let V of T)V.texture!==null&&L++;return L}function Ar(T,L,V){L.isScene!==!0&&(L=gn);let k=Nt.get(T),H=M.state.lights,ct=M.state.shadowsArray,bt=H.state.version,ht=j.getParameters(T,H.state,ct,L,V,M.state.lightProbeGridArray),_t=j.getProgramCacheKey(ht),Ct=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;let Ut=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=E.get(T.envMap||k.environment,Ut),k.envMapRotation=k.environment!==null&&T.envMap===null?L.environmentRotation:T.envMapRotation,Ct===void 0&&(T.addEventListener("dispose",Gt),Ct=new Map,k.programs=Ct,k.programVariants=new Map);let Jt=Ct.get(_t);if(Jt!==void 0){if(k.currentProgram===Jt&&k.lightsStateVersion===bt)return Gu(T,ht),Jt}else ht.uniforms=j.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,V,ht),T.onBeforeCompile(ht,R),Jt=j.acquireProgram(ht,_t),Ct.set(_t,Jt),k.uniforms=ht.uniforms;let Tt=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=K.uniform),Gu(T,ht),k.needsLights=zp(T),k.lightsStateVersion=bt,k.needsLights&&(Tt.ambientLightColor.value=H.state.ambient,Tt.sunLights.value=H.state.sun,Tt.sunLightShadows.value=H.state.sunShadow,Tt.directionalLights.value=H.state.directional,Tt.directionalLightShadows.value=H.state.directionalShadow,Tt.spotLights.value=H.state.spot,Tt.spotLightShadows.value=H.state.spotShadow,Tt.rectAreaLights.value=H.state.rectArea,Tt.ltc_1.value=H.state.rectAreaLTC1,Tt.ltc_2.value=H.state.rectAreaLTC2,Tt.pointLights.value=H.state.point,Tt.pointLightShadows.value=H.state.pointShadow,Tt.hemisphereLights.value=H.state.hemi,Tt.sunShadowMatrix.value=H.state.sunShadowMatrix,Tt.sunShadowCascade.value=H.state.sunShadowCascade,Tt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Tt.spotLightMatrix.value=H.state.spotLightMatrix,Tt.spotLightMap.value=H.state.spotLightMap,Tt.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=ku(M.state.lightProbeGridArray),k.currentProgram=Jt,k.uniformsList=null,Jt}function Fp(T,L,V,k,H){let ct=Nt.get(T),bt=ct.currentProgram.id+","+k+","+H,ht=ct.programVariants.get(bt);return ht===void 0?(ht=Ar(T,L,V),ct.programVariants.set(bt,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=k,ct.toneMapping=H),ht}function Hu(T){if(T.uniformsList===null){let L=T.currentProgram.getUniforms();T.uniformsList=dr.seqWithValue(L.seq,T.uniforms)}return T.uniformsList}function Gu(T,L){let V=Nt.get(T);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function Op(T,L,V,k,H){L.isScene!==!0&&(L=gn),Bt.resetTextureUnits();let ct=L.fog,bt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,ht=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Xt.workingColorSpace,_t=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ct=E.get(k.envMap||bt,_t),Ut=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Jt=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Tt=!!V.morphAttributes.position,Yt=!!V.morphAttributes.normal,Se=!!V.morphAttributes.color,le=Dn;k.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(le=R.toneMapping);let re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,qe=re!==void 0?re.length:0,St=Nt.get(k),$e=M.state.lights;if(be===!0&&(bn===!0||T!==Q)){let ue=T===Q&&k.id===X;K.setState(k,T,ue)}let te=!1,Ji=!1;k.version===St.__version?St.needsLights&&St.lightsStateVersion!==$e.state.version||H.isBatchedMesh&&St.batching===!1||!H.isBatchedMesh&&St.batching===!0||H.isBatchedMesh&&St.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&St.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&St.instancing===!1||!H.isInstancedMesh&&St.instancing===!0||H.isSkinnedMesh&&St.skinning===!1||!H.isSkinnedMesh&&St.skinning===!0||H.isInstancedMesh&&St.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&St.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&St.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&St.instancingMorph===!1&&H.morphTexture!==null||St.envMap!==Ct||k.fog===!0&&St.fog!==ct||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==K.numPlanes||St.numIntersection!==K.numIntersection)||St.vertexAlphas!==Ut||St.vertexTangents!==Jt||St.morphTargets!==Tt||St.morphNormals!==Yt||St.morphColors!==Se||St.morphTargetsCount!==qe||St.numLightProbeGrids!==ku(M.state.lightProbeGridArray)?te=!0:(St.outputColorSpace!==ht||St.toneMapping!==le)&&(Ji=!0):(te=!0,St.__version=k.version);let Ye=St.currentProgram;(te===!0||Ji===!0)&&(Ye=Ji===!0?Fp(k,L,H,ht,le):Ar(k,L,H),F&&k.isNodeMaterial&&F.onUpdateProgram(k,Ye,St));let Da=!1,Ni=!1,ji=!1,jt=Ye.getUniforms(),Oe=St.uniforms;if(ot.useProgram(Ye.program)&&(Da=!0,Ni=!0,ji=!0),k.id!==X&&(X=k.id,Ni=!0),Da||Q!==T){ot.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),jt.setValue(U,"projectionMatrix",T.projectionMatrix),jt.setValue(U,"viewMatrix",T.matrixWorldInverse);let Ce=jt.map.cameraPosition;Ce!==void 0&&Ce.setValue(U,Bn.setFromMatrixPosition(T.matrixWorld)),_e.logarithmicDepthBuffer&&jt.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&jt.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ni=!0,ji=!0)}if(St.needsLights&&($e.state.sunShadowMap.length>0&&jt.setValue(U,"sunShadowMap",$e.state.sunShadowMap,Bt),$e.state.directionalShadowMap.length>0&&jt.setValue(U,"directionalShadowMap",$e.state.directionalShadowMap,Bt),$e.state.spotShadowMap.length>0&&jt.setValue(U,"spotShadowMap",$e.state.spotShadowMap,Bt),$e.state.pointShadowMap.length>0&&jt.setValue(U,"pointShadowMap",$e.state.pointShadowMap,Bt)),H.isSkinnedMesh){jt.setOptional(U,H,"bindMatrix"),jt.setOptional(U,H,"bindMatrixInverse");let ue=H.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),jt.setValue(U,"boneTexture",ue.boneTexture,Bt))}H.isBatchedMesh&&(jt.setOptional(U,H,"batchingTexture"),jt.setValue(U,"batchingTexture",H._matricesTexture,Bt),jt.setOptional(U,H,"batchingIdTexture"),jt.setValue(U,"batchingIdTexture",H._indirectTexture,Bt),jt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&jt.setValue(U,"batchingColorTexture",H._colorsTexture,Bt));let kn=V.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&I.update(H,V,Ye),(Ni||St.receiveShadow!==H.receiveShadow)&&(St.receiveShadow=H.receiveShadow,jt.setValue(U,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(Oe.envMapIntensity.value=L.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=Lv()),Ni){if(jt.setValue(U,"toneMappingExposure",R.toneMappingExposure),St.needsLights&&Bp(Oe,ji),ct&&k.fog===!0&&rt.refreshFogUniforms(Oe,ct),rt.refreshMaterialUniforms(Oe,k,st,ft,M.state.transmissionRenderTarget[T.id]),St.needsLights&&St.numLightProbeGrids>0){let ue=y,Ce=0;for(let Kn of M.state.lightProbeGridArray)Kn.texture!==null&&(ue.textures[Ce]=Kn.texture,ue.min[Ce]=Kn.boundingBox.min,ue.max[Ce]=Kn.boundingBox.max,ue.resolution[Ce]=Kn.resolution,ue.intensity[Ce]=Kn.intensity,Ce++);for(let Kn in ue)ue[Kn].length=Ce;Oe.probesSH.value=ue.textures,Oe.probesMin.value=ue.min,Oe.probesMax.value=ue.max,Oe.probesResolution.value=ue.resolution,Oe.probesIntensity.value=ue.intensity}dr.upload(U,Hu(St),Oe,Bt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(dr.upload(U,Hu(St),Oe,Bt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&jt.setValue(U,"center",H.center),jt.setValue(U,"modelViewMatrix",H.modelViewMatrix),jt.setValue(U,"normalMatrix",H.normalMatrix),jt.setValue(U,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let ue=k.uniformsGroups;for(let Ce=0,Kn=ue.length;Ce<Kn;Ce++){let Wu=ue[Ce];mt.update(Wu,Ye),mt.bind(Wu,Ye)}}return Ye}function Bp(T,L){T.ambientLightColor.needsUpdate=L,T.sunLights.needsUpdate=L,T.sunLightShadows.needsUpdate=L,T.directionalLights.needsUpdate=L,T.directionalLightShadows.needsUpdate=L,T.pointLights.needsUpdate=L,T.pointLightShadows.needsUpdate=L,T.spotLights.needsUpdate=L,T.spotLightShadows.needsUpdate=L,T.rectAreaLights.needsUpdate=L,T.hemisphereLights.needsUpdate=L}function zp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,L,V){let k=Nt.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Nt.get(T.texture).__webglTexture=L,Nt.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,L){let V=Nt.get(T);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(T,L=0,V=0){$=T,q=L,G=V;let k=null,H=!1,ct=!1;if(T){let ht=Nt.get(T);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(U.FRAMEBUFFER,ht.__webglFramebuffer),ut.copy(T.viewport),vt.copy(T.scissor),kt=T.scissorTest,ot.viewport(ut),ot.scissor(vt),ot.setScissorTest(kt),X=-1;return}else if(ht.__webglFramebuffer===void 0)Bt.setupRenderTarget(T);else if(ht.__hasExternalTextures)Bt.rebindTextures(T,Nt.get(T.texture).__webglTexture,Nt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ut=T.depthTexture;if(ht.__boundDepthTexture!==Ut){if(Ut!==null&&Nt.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(T)}}let _t=T.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ct=!0);let Ct=Nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ct[L])?k=Ct[L][V]:k=Ct[L],H=!0):T.samples>0&&Bt.useMultisampledRTT(T)===!1?k=Nt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ct)?k=Ct[V]:k=Ct,ut.copy(T.viewport),vt.copy(T.scissor),kt=T.scissorTest}else ut.copy(It).multiplyScalar(st).round(),vt.copy(ne).multiplyScalar(st).round(),kt=me;if(V!==0&&(k=C),ot.bindFramebuffer(U.FRAMEBUFFER,k)&&ot.drawBuffers(T,k),ot.viewport(ut),ot.scissor(vt),ot.setScissorTest(kt),H){let ht=Nt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,ht.__webglTexture,V)}else if(ct){let ht=L;for(let _t=0;_t<T.textures.length;_t++){let Ct=Nt.get(T.textures[_t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_t,Ct.__webglTexture,V,ht)}}else if(T!==null&&V!==0){let ht=Nt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ht.__webglTexture,V)}X=-1};function Vu(T){let L=Nt.get(T);return(L.__readFormat!==T.format||L.__readType!==T.type)&&(L.__readFormat=T.format,L.__readType=T.type,L.__formatReadable=_e.textureFormatReadable(T.format),L.__typeReadable=_e.textureTypeReadable(T.type)),L}this.readRenderTargetPixels=function(T,L,V,k,H,ct,bt,ht=0){if(!(T&&T.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&bt!==void 0&&(_t=_t[bt]),Array.isArray(_t)&&(_t=_t[0]),_t){let Ct=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,_t);try{let Ut=T.textures[ht],Jt=Ut.format,Tt=Ut.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let Yt=Vu(Ut);if(Yt.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=T.width-k&&V>=0&&V<=T.height-H&&U.readPixels(L,V,k,H,it.convert(Jt),it.convert(Tt),ct)}finally{ot.bindFramebuffer(U.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(T,L,V,k,H,ct,bt,ht=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&bt!==void 0&&(_t=_t[bt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(L>=0&&L<=T.width-k&&V>=0&&V<=T.height-H){let Ct=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,_t);let Ut=T.textures[ht],Jt=Ut.format,Tt=Ut.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let Yt=Vu(Ut);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Se),U.bufferData(U.PIXEL_PACK_BUFFER,ct.byteLength,U.STREAM_READ),U.readPixels(L,V,k,H,it.convert(Jt),it.convert(Tt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);let le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await _f(U,le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Se),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ct),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Se),U.deleteSync(le),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,L=null,V=0){let k=Math.pow(2,-V),H=Math.floor(T.image.width*k),ct=Math.floor(T.image.height*k),bt=L!==null?L.x:0,ht=L!==null?L.y:0;Bt.setTexture2D(T,0),ot.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,bt,ht,H,ct),ot.unbindTexture()},this.copyTextureToTexture=function(T,L,V=null,k=null,H=0,ct=0){let bt,ht,_t,Ct,Ut,Jt,Tt,Yt,Se,le=T.isCompressedTexture?T.mipmaps[ct]:T.image;if(V!==null)bt=V.max.x-V.min.x,ht=V.max.y-V.min.y,_t=V.isBox3?V.max.z-V.min.z:1,Ct=V.min.x,Ut=V.min.y,Jt=V.isBox3?V.min.z:0;else{let jt=Math.pow(2,-H);bt=Math.floor(T.width*jt),ht=Math.floor(T.height*jt),T.isDataArrayTexture?_t=le.depth:T.isData3DTexture?_t=Math.floor(le.depth*jt):_t=1,Ct=0,Ut=0,Jt=0}k!==null?(Tt=k.x,Yt=k.y,Se=k.z):(Tt=0,Yt=0,Se=0);let re=it.convert(L.format),qe=it.convert(L.type),St;L.isData3DTexture?(Bt.setTexture3D(L,0),St=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Bt.setTexture2DArray(L,0),St=U.TEXTURE_2D_ARRAY):(Bt.setTexture2D(L,0),St=U.TEXTURE_2D),ot.activeTexture(U.TEXTURE0),ot.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),ot.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ot.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let $e=ot.getParameter(U.UNPACK_ROW_LENGTH),te=ot.getParameter(U.UNPACK_IMAGE_HEIGHT),Ji=ot.getParameter(U.UNPACK_SKIP_PIXELS),Ye=ot.getParameter(U.UNPACK_SKIP_ROWS),Da=ot.getParameter(U.UNPACK_SKIP_IMAGES);ot.pixelStorei(U.UNPACK_ROW_LENGTH,le.width),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le.height),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),ot.pixelStorei(U.UNPACK_SKIP_ROWS,Ut),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,Jt);let Ni=T.isDataArrayTexture||T.isData3DTexture,ji=L.isDataArrayTexture||L.isData3DTexture;if(T.isDepthTexture){let jt=Nt.get(T),Oe=Nt.get(L),kn=Nt.get(jt.__renderTarget),ue=Nt.get(Oe.__renderTarget);ot.bindFramebuffer(U.READ_FRAMEBUFFER,kn.__webglFramebuffer),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Ce=0;Ce<_t;Ce++)Ni&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.get(T).__webglTexture,H,Jt+Ce),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.get(L).__webglTexture,ct,Se+Ce)),U.blitFramebuffer(Ct,Ut,Ct+bt,Ut+ht,Tt,Yt,Tt+bt,Yt+ht,U.DEPTH_BUFFER_BIT,U.NEAREST);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Nt.has(T)){let jt=Nt.get(T),Oe=Nt.get(L);ot.bindFramebuffer(U.READ_FRAMEBUFFER,O),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let kn=0;kn<_t;kn++)Ni?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,jt.__webglTexture,H,Jt+kn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,jt.__webglTexture,H),ji?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.__webglTexture,ct,Se+kn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Oe.__webglTexture,ct),H!==0?U.blitFramebuffer(Ct,Ut,Ct+bt,Ut+ht,Tt,Yt,Tt+bt,Yt+ht,U.COLOR_BUFFER_BIT,U.NEAREST):ji?U.copyTexSubImage3D(St,ct,Tt,Yt,Se+kn,Ct,Ut,bt,ht):U.copyTexSubImage2D(St,ct,Tt,Yt,Ct,Ut,bt,ht);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ji?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(St,ct,Tt,Yt,Se,bt,ht,_t,re,qe,le.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(St,ct,Tt,Yt,Se,le.width,le.height,_t,re,le.data):U.texSubImage3D(St,ct,Tt,Yt,Se,bt,ht,_t,re,qe,le):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ct,Tt,Yt,bt,ht,re,qe,le.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ct,Tt,Yt,le.width,le.height,re,le.data):U.texSubImage2D(U.TEXTURE_2D,ct,Tt,Yt,bt,ht,re,qe,le);ot.pixelStorei(U.UNPACK_ROW_LENGTH,$e),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,te),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,Ji),ot.pixelStorei(U.UNPACK_SKIP_ROWS,Ye),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,Da),ct===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(St),ot.unbindTexture()},this.initRenderTarget=function(T){Nt.get(T).__webglFramebuffer===void 0&&Bt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Bt.setTextureCube(T,0):T.isData3DTexture?Bt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Bt.setTexture2DArray(T,0):Bt.setTexture2D(T,0),ot.unbindTexture()},this.resetState=function(){q=0,G=0,$=null,ot.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}}});function qh(r,t){if(t===gh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===ur||t===ga){let e=r.getIndex();if(e===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===ur)for(let s=1;s<=n;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}var Nv,gS,ip=rn(()=>{Pi();Nv=new Float64Array(1),gS=new Int32Array(Nv.buffer)});function Ol(r){let t=new Map,e=new Map,n=r.clone();return sp(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=t.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return e.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function sp(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)sp(r.children[n],t.children[n],e)}var Yh=rn(()=>{});function Dv(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}function Me(r,t,e){let n=r.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}function Ov(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ne({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),r.DefaultMaterial}function ys(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function hi(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Bv(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){let d=t[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){let d=t[c];if(n){let u=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):r.attributes.position;a.push(u)}if(i){let u=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):r.attributes.normal;o.push(u)}if(s){let u=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):r.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function zv(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function kv(r){let t,e=r.extensions&&r.extensions[qt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Jh(e.attributes):t=r.indices+":"+Jh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Jh(r.targets[n]);return t}function Jh(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Mu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function Vv(r,t,e){let n=t.attributes,i=new vn;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){let h=Mu(xr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let o=new D,l=new D;for(let c=0,h=s.length;c<h;c++){let d=s[c];if(d.POSITION!==void 0){let u=e.json.accessors[d.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){let _=Mu(xr[u.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new an;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function lp(r,t,e){let n=t.attributes,i=[];function s(a,o){return e.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=yu[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(t.indices!==void 0&&!r.index){let a=e.getDependency("accessor",t.indices).then(function(o){r.setIndex(o)});i.push(a)}return Xt.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xt.workingColorSpace}" not supported.`),hi(r,t),Vv(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Bv(r,t.targets,e):r})}var Bl,qt,jh,$h,Qh,tu,eu,nu,iu,su,ru,au,ou,lu,cu,hu,uu,du,fu,zl,pu,cp,Ma,rp,mu,gu,xu,_u,kl,Uv,vu,Fn,xr,ap,op,Zh,yu,qi,Fv,Kh,Gv,bu,hp=rn(()=>{Pi();ip();Yh();Bl=class extends ii{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new tu(e)}),this.register(function(e){return new eu(e)}),this.register(function(e){return new nu(e)}),this.register(function(e){return new uu(e)}),this.register(function(e){return new du(e)}),this.register(function(e){return new fu(e)}),this.register(function(e){return new su(e)}),this.register(function(e){return new ru(e)}),this.register(function(e){return new au(e)}),this.register(function(e){return new ou(e)}),this.register(function(e){return new Qh(e)}),this.register(function(e){return new lu(e)}),this.register(function(e){return new iu(e)}),this.register(function(e){return new hu(e)}),this.register(function(e){return new cu(e)}),this.register(function(e){return new jh(e)}),this.register(function(e){return new zl(e,qt.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new zl(e,qt.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new pu(e)})}load(t,e,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ri.extractUrlBase(t);a=Ri.resolveURL(c,this.path)}else a=Ri.extractUrlBase(t);this.manager.itemStart(t);let o=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new ir(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,a,function(h){e(h),s.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,a={},o={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===cp){try{a[qt.KHR_BINARY_GLTF]=new mu(t)}catch(d){i&&i(d);return}s=JSON.parse(a[qt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new bu(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case qt.KHR_MATERIALS_UNLIT:a[d]=new $h;break;case qt.KHR_DRACO_MESH_COMPRESSION:a[d]=new gu(s,this.dracoLoader);break;case qt.KHR_TEXTURE_TRANSFORM:a[d]=new xu;break;case qt.KHR_MESH_QUANTIZATION:a[d]=new _u;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};qt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},jh=class{constructor(t){this.parser=t,this.name=qt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,h=new At(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],tn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ra(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ln(h),c.distance=d;break;case"spot":c=new ps(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),hi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(e.cache,o,l)})}},$h=class{constructor(){this.name=qt.KHR_MATERIALS_UNLIT}getMaterialType(){return Be}extendParams(t,e,n){let i=[];t.color=new At(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],tn),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,ve))}return Promise.all(i)}},Qh=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Me(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},tu=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Me(this.parser,t,this.name)!==null?nn:null}extendMaterialParams(t,e){let n=Me(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Rt(s,s)}return Promise.all(i)}},eu=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Me(this.parser,t,this.name)!==null?nn:null}extendMaterialParams(t,e){let n=Me(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},nu=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Me(this.parser,t,this.name)!==null?nn:null}extendMaterialParams(t,e){let n=Me(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},iu=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Me(this.parser,t,this.name)!==null?nn:null}extendMaterialParams(t,e){let n=Me(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},su=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_SHEEN}getMaterialType(t){return Me(this.parser,t,this.name)!==null?nn:null}extendMaterialParams(t,e){let n=Me(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new At(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],tn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,ve)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},ru=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Me(this.parser,t,this.name)!==null?nn:null}extendMaterialParams(t,e){let n=Me(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},au=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_VOLUME}getMaterialType(t){return Me(this.parser,t,this.name)!==null?nn:null}extendMaterialParams(t,e){let n=Me(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return e.attenuationColor=new At().setRGB(s[0],s[1],s[2],tn),Promise.all(i)}},ou=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_IOR}getMaterialType(t){return Me(this.parser,t,this.name)!==null?nn:null}extendMaterialParams(t,e){let n=Me(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},lu=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Me(this.parser,t,this.name)!==null?nn:null}extendMaterialParams(t,e){let n=Me(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return e.specularColor=new At().setRGB(s[0],s[1],s[2],tn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,ve)),Promise.all(i)}},cu=class{constructor(t){this.parser=t,this.name=qt.EXT_MATERIALS_BUMP}getMaterialType(t){return Me(this.parser,t,this.name)!==null?nn:null}extendMaterialParams(t,e){let n=Me(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},hu=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Me(this.parser,t,this.name)!==null?nn:null}extendMaterialParams(t,e){let n=Me(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},uu=class{constructor(t){this.parser=t,this.name=qt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}},du=class{constructor(t){this.parser=t,this.name=qt.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let a=s.extensions[e],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}},fu=class{constructor(t){this.parser=t,this.name=qt.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let a=s.extensions[e],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}},zl=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}},pu=class{constructor(t){this.name=qt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Fn.TRIANGLES&&c.mode!==Fn.TRIANGLE_STRIP&&c.mode!==Fn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(let p of d){let _=new Ft,m=new D,g=new pe,v=new D(1,1,1),w=new yi(p.geometry,p.material,u);for(let A=0;A<u;A++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,A),l.SCALE&&v.fromBufferAttribute(l.SCALE,A),w.setMatrixAt(A,_.compose(m,g,v));let y=null;for(let A in l)if(A==="_COLOR_0"){let M=l[A];w.instanceColor=new In(M.array,M.itemSize,M.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(y===null){let x=w.geometry;y=new ye,y.name=x.name;for(let S in x.attributes)y.setAttribute(S,x.attributes[S]);for(let S in x.morphAttributes)y.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let S of x.groups)y.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),w.geometry=y}let M=l[A];y.setAttribute(A,new In(M.array,M.itemSize,M.normalized))}ie.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),f.push(w)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},cp="glTF",Ma=12,rp={JSON:1313821514,BIN:5130562},mu=class{constructor(t){this.name=qt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Ma),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==cp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ma,s=new DataView(t,Ma),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===rp.JSON){let c=new Uint8Array(t,Ma+a,o);this.content=n.decode(c)}else if(l===rp.BIN){let c=Ma+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gu=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let d=yu[h]||h.toLowerCase();o[d]=a[h]}for(let h in t.attributes){let d=yu[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[t.attributes[h]],f=xr[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let _=f.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}d(f)},o,c,tn,u)})})}},xu=class{constructor(){this.name=qt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},_u=class{constructor(){this.name=qt.KHR_MESH_QUANTIZATION}},kl=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-e,d=(n-e)/h,u=d*d,f=u*d,p=t*c,_=p-c,m=-2*f+3*u,g=f-u,v=1-m,w=g-u+d;for(let y=0;y!==o;y++){let A=a[_+y+o],M=a[_+y+l]*h,x=a[p+y+o],S=a[p+y]*h;s[y]=v*A+w*M+m*x+g*S}return s}},Uv=new pe,vu=class extends kl{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return Uv.fromArray(s).normalize().toArray(s),s}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ap={9728:ce,9729:Pe,9984:cr,9985:Vo,9986:ca,9987:ri},op={33071:En,33648:Ws,10497:Qn},Zh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Fv={CUBICSPLINE:void 0,LINEAR:ss,STEP:is},Kh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};Gv=new Ft,bu=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Dv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?(this.textureLoader=new fs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new aa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ir(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ys(s,o,i),hi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let a=e[i].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[qt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(Ri.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let a=Zh[i.type],o=xr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new fe(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Zh[i.type],c=xr[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,_,m;if(f&&f!==d){let g=Math.floor(u/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,w=e.cache.get(v);w||(_=new c(o,g*f,i.count*f/h),w=new as(_,f/h),e.cache.add(v,w)),m=new ki(w,l,u%f/h,p)}else o===null?_=new c(i.count*l):_=new c(o,u,i.count*l),m=new fe(_,l,p);if(i.sparse!==void 0){let g=Zh.SCALAR,v=xr[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,A=new v(a[1],w,i.sparse.count*g),M=new c(a[2],y,i.sparse.count*l);o!==null&&(m=new fe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,S=A.length;x<S;x++){let P=A[x];if(m.setX(P,M[x*l]),l>=2&&m.setY(P,M[x*l+1]),l>=3&&m.setZ(P,M[x*l+2]),l>=4&&m.setW(P,M[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,s,o)}loadTextureImage(t,e,n){let i=this,s=this.json,a=s.textures[t],o=s.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(s.samplers||{})[a.sampler]||{};return h.magFilter=ap[u.magFilter]||Pe,h.minFilter=ap[u.minFilter]||ri,h.wrapS=op[u.wrapS]||Qn,h.wrapT=op[u.wrapT]||Qn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ce&&h.minFilter!==Pe,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let a=i.images[t],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(f,p){e.parse(u,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let _=f;e.isImageBitmapLoader===!0&&(_=function(m){let g=new Le(m);g.needsUpdate=!0,f(g)}),e.load(Ri.resolveURL(u,s.path),_,void 0,p)})})}let d=h.then(function(u){return c===!0&&o.revokeObjectURL(l),hi(u,a),u.userData.mimeType=a.mimeType||Hv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=d,d}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[qt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[qt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[qt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new nr,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new er,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Ne}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],a,o={},l=s.extensions||{},c=[];if(l[qt.KHR_MATERIALS_UNLIT]){let d=i[qt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,s,e))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new At(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],tn),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",d.baseColorTexture,ve)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,o)})))}s.doubleSided===!0&&(o.side=Ee);let h=s.alphaMode||Kh.OPAQUE;if(h===Kh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Kh.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Be&&(c.push(e.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Rt(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==Be&&(c.push(e.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Be){let d=s.emissiveFactor;o.emissive=new At().setRGB(d[0],d[1],d[2],tn)}return s.emissiveTexture!==void 0&&a!==Be&&c.push(e.assignTexture(o,"emissiveMap",s.emissiveTexture,ve)),Promise.all(c).then(function(){let d=new a(o);return s.name&&(d.name=s.name),hi(d,s),e.associations.set(d,{materials:t}),s.extensions&&ys(i,d,s),d})}createUniqueName(t){let e=ae.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let n=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,n),e+"_"+n}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[qt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return lp(l,o,e)})}let a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o],h=kv(c),d=i[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[qt.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=lp(new ye,c,e),c.mode===Fn.TRIANGLE_STRIP?u=u.then(f=>qh(f,ga)):c.mode===Fn.TRIANGLE_FAN&&(u=u.then(f=>qh(f,ur))),i[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Ov(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,p=h.length;f<p;f++){let _=h[f],m=a[f],g,v=c[f];if(m.mode===Fn.TRIANGLES||m.mode===Fn.TRIANGLE_STRIP||m.mode===Fn.TRIANGLE_FAN||m.mode===void 0){let w=s.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");w&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=w&&y?new Yr(_,v):new Qt(_,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Fn.LINES)g=new Kr(_,v);else if(m.mode===Fn.LINE_STRIP)g=new cs(_,v);else if(m.mode===Fn.LINE_LOOP)g=new Jr(_,v);else if(m.mode===Fn.POINTS)g=new Mi(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&zv(g,s),g.name=e.createUniqueName(s.name||"mesh_"+t),hi(g,s),m.extensions&&ys(i,g,m),e.assignFinalMaterial(g),d.push(g)}for(let f=0,p=d.length;f<p;f++)e.associations.set(d[f],{meshes:t,primitives:f});if(d.length===1)return s.extensions&&ys(i,d[0],s),d[0];let u=new de;s.extensions&&ys(i,u,s),e.associations.set(u,{meshes:t});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ie(Cl.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Ei(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),hi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){o.push(d);let u=new Ft;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Zr(o,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],o=[],l=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){let f=i.channels[d],p=i.samplers[f.sampler],_=f.target,m=_.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],p=d[2],_=d[3],m=d[4],g=[];for(let w=0,y=u.length;w<y;w++){let A=u[w],M=f[w],x=p[w],S=_[w],P=m[w];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let R=n._createAnimationTracks(A,M,x,S,P);if(R)for(let N=0;N<R.length;N++)g.push(R[N])}let v=new ia(s,void 0,g);return hi(v,i),v})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,Gv)});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,p=d[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Qs:c.length>1?h=new de:c.length===1?h=c[0]:h=new ie,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(s.name&&(h.userData.name=s.name,h.name=a),hi(h,s),s.extensions&&ys(n,h,s),s.matrix!==void 0){let d=new Ft;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new de;n.name&&(s.name=i.createUniqueName(n.name)),hi(s,n),n.extensions&&ys(e,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++){let u=l[h];u.parent!==null?s.add(Ol(u)):s.add(u)}let c=h=>{let d=new Map;for(let[u,f]of i.associations)(u instanceof en||u instanceof Le)&&d.set(u,f);return h.traverse(u=>{let f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){let a=[],o=t.name?t.name:t.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}qi[s.path]===qi.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(o);let h;switch(qi[s.path]){case qi.weights:h=Ti;break;case qi.rotation:h=wi;break;case qi.translation:case qi.scale:h=Vi;break;default:n.itemSize===1?h=Ti:h=Vi;break}let d=i.interpolation!==void 0?Fv[i.interpolation]:ss,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let _=new h(l[f]+"."+qi[s.path],e.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Mu(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof wi?vu:kl;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function Hl(r,t,e,n,i,s){Wv.push({x0:r,x1:t,y0:e,y1:n,z0:i,z1:s,m:"metal"},{x0:-t,x1:-r,y0:e,y1:n,z0:-s,z1:-i,m:"metal"})}function ba(r,t,e,n,i=[]){let s=(o,l,c,h,d="pared")=>r==="z"?Ms(t-.12,t+.12,c,h,o,l,d):Ms(o,l,c,h,t-.12,t+.12,d),a=e;for(let[o,l]of i){o>a&&s(a,o,0,3),s(o,l,2.15,3);let c=.05,h=.24/2+.03;for(let d of[o,l])r==="z"?Hl(t-h,t+h,0,2.15+c,d-c,d+c):Hl(d-c,d+c,0,2.15+c,t-h,t+h);r==="z"?Hl(t-h,t+h,2.15-c,2.15+c,o,l):Hl(o,l,2.15-c,2.15+c,t-h,t+h),a=l}n>a&&s(a,n,0,3)}var On,Wv,Ms,Xv,Su,Gl,up=rn(()=>{On=[],Wv=[],Ms=(r,t,e,n,i,s,a)=>{On.push({x0:r,x1:t,y0:e,y1:n,z0:i,z1:s,m:a}),Math.abs(r+t)+Math.abs(i+s)>1e-6&&On.push({x0:-t,x1:-r,y0:e,y1:n,z0:-s,z1:-i,m:a})};On.push({x0:-17-.3,x1:17+.3,y0:0,y1:3,z0:-12-.3,z1:-12,m:"pared"},{x0:-17-.3,x1:17+.3,y0:0,y1:3,z0:12,z1:12+.3,m:"pared"},{x0:-17-.3,x1:-17,y0:0,y1:3,z0:-12,z1:12,m:"pared"},{x0:17,x1:17+.3,y0:0,y1:3,z0:-12,z1:12,m:"pared"});ba("z",-12,-12,12,[[-8,-6.5],[-.8,.8],[6,7.5]]);ba("x",-4,-11.88,-2,[[-7.5,-5.9]]);ba("x",4,-11.88,-3,[[-9.2,-7.7]]);ba("z",-4,-12,-4.12,[[-9.5,-7.9]]);ba("z",-3,4.12,12,[[6.6,8.1]]);Ms(-6.3,-5.7,0,3,-.3,.3,"hormigon");Ms(-1.1,-.6,0,3,-7.2,-6.7,"hormigon");Ms(-1.5,1.5,0,1.05,-.42,.42,"mostrador");Ms(-3,-2.5,0,.95,.9,2.9,"murete");Xv=[["metal_office_desk",-9.1,-2.3,0,2,.95,.79],["painted_wooden_cabinet",-5.5,6.35,0,1.19,.62,1.18],["barrel_03",-14.4,3.45,20,.6,.6,.93],["barrel_03",-13.75,3.95,130,.6,.6,.93],["metal_trash_can",-13.9,-4.5,0,1.6,.56,.75],["old_bed_frame",-10.9,-10.75,0,.92,2,.62],["old_bed_frame",-8.4,-10.75,0,.92,2,.62],["old_bed_frame",-5.7,-10.6,0,.92,2,.62],["worn_metal_rack",-8.6,-6.9,0,1.9,.92,.6,"tumbado"],["steel_frame_shelves_03",-.3,-11.6,0,2.35,.72,2.31],["worn_metal_rack",-8.9,9.8,90,.6,.92,1.9],["worn_metal_rack",-8.9,10.75,90,.6,.92,1.9],["utility_box_02",-11.6,9.9,90,.43,.92,1.12],["wheelchair_01",-6.3,9.3,0,.8,1,.95],["wooden_crate_02",.45,10.05,90,1.17,.53,.46],["sofa_02",-16.45,-6.6,90,.82,1.81,.71]];for(let[r,t,e,,n,i,s]of Xv)Ms(t-n/2,t+n/2,0,s,e-i/2,e+i/2,/barrel|metal|steel|utility|bed|rack|wheel/.test(r)?"metal":"madera");Su=[];for(let[r,t,e,n]of[["x",-12,-9.65,1.5],["x",-12,-7.05,1.5],["x",-12,-14.5,1.4],["x",12,-7,1.5],["x",12,-14.5,1.4],["z",-17,-9.3,1.5],["z",-17,3.6,1.5],["z",-17,9.3,1.5]])Su.push({e:r,p:t,c:e,w:n},{e:r,p:-t,c:-e,w:n});Gl=[];for(let[r,t,e,n]of[[-14.6,-6,5,0],[-14.6,5.5,4,1],[-8,-8,6,0],[-7.6,0,4.5,1],[-7.4,8,5,0],[-1.6,-9.6,4,0],[-2.6,-3,3.5,0]])Gl.push({x:r,z:t,i:e,f:n},{x:-r,z:-t,i:e,f:n})});function di(r,t,e,n,i,s,a){let o=a,l=null,c=0,h=0,d=1/n,u=1/i,f=1/s;for(let p=0;p<On.length;p++){let _=On[p],m=(_.x0-r)*d,g=(_.x1-r)*d,v=0,w=-1;if(m>g){let R=m;m=g,g=R,w=1}let y=(_.y0-t)*u,A=(_.y1-t)*u,M=-1;if(y>A){let R=y;y=A,A=R,M=1}y>m&&(m=y,v=1,w=M),A<g&&(g=A);let x=(_.z0-e)*f,S=(_.z1-e)*f,P=-1;if(x>S){let R=x;x=S,S=R,P=1}x>m&&(m=x,v=2,w=P),S<g&&(g=S),m<=g&&m>1e-4&&m<o&&(o=m,l=_,c=v,h=w)}if(i<0){let p=-t*u;p>1e-4&&p<o&&(o=p,l=qv,c=1,h=1)}else if(i>0){let p=(3-t)*u;p>1e-4&&p<o&&(o=p,l=Yv,c=1,h=-1)}return l?{t:o,m:l.m,ax:c,sg:h}:null}function un(r,t,e,n,i,s){let a=n-r,o=i-t,l=s-e;for(let c=0;c<On.length;c++){let h=On[c],d=1e-4,u=1-1e-4,f,p;if(a){if(f=(h.x0-r)/a,p=(h.x1-r)/a,f>p){let _=f;f=p,p=_}if(f>d&&(d=f),p<u&&(u=p),d>u)continue}else if(r<h.x0||r>h.x1)continue;if(l){if(f=(h.z0-e)/l,p=(h.z1-e)/l,f>p){let _=f;f=p,p=_}if(f>d&&(d=f),p<u&&(u=p),d>u)continue}else if(e<h.z0||e>h.z1)continue;if(o){if(f=(h.y0-t)/o,p=(h.y1-t)/o,f>p){let _=f;f=p,p=_}if(f>d&&(d=f),p<u&&(u=p),d>u)continue}else if(t<h.y0||t>h.y1)continue;return!0}return!1}function _r(r,t,e){let n=0;for(let i=0;i<2;i++)for(let s of On){let a=Math.max(s.x0,Math.min(r.x,s.x1)),o=Math.max(s.z0,Math.min(r.z,s.z1)),l=r.x-a,c=r.z-o,h=l*l+c*c;if(!(h>=t*t)){if(s.y1<=r.y+.3){h<t*t*.5&&s.y1>n&&(n=s.y1);continue}if(!(s.y0>=r.y+e))if(h>1e-8){let d=Math.sqrt(h),u=(t-d)/d;r.x+=l*u,r.z+=c*u}else{let d=[r.x-s.x0,s.x1-r.x,r.z-s.z0,s.z1-r.z],u=d.indexOf(Math.min(...d));u===0?r.x=s.x0-t:u===1?r.x=s.x1+t:u===2?r.z=s.z0-t:r.z=s.z1+t}}}return n}function wa(r,t,e,n,i,s,a,o=!0){let l=0,c=0,h=!n&&!i&&!s;for(let u of Gl){let f=u.x-r,p=u.z-e;if(!(f*f+p*p>100))for(let m of[-.45,.45]){let g=f+m,v=2.86-t,w=g*g+v*v+p*p,y=Math.sqrt(w),A=h?.5:(g*n+v*i+p*s)/y;if(A<=0||un(r,t,e,r+g,2.86,u.z))continue;let M=u.i*.5*A*(.35+.65*Math.max(0,v/y))/Math.max(w,.25);u.f?c+=M:l+=M}}let d=1;if(o&&!h){let u=0,f=Math.abs(i)>.9?1:0,p=f?0:1,_=i*0-s*p,m=s*f,g=n*p-i*f;for(let v of Tu){let w=f*v[0]+n*v[1]+_*v[2],y=p*v[0]+i*v[1]+m*v[2],A=s*v[1]+g*v[2],M=r+w*1.4,x=t+y*1.4,S=e+A*1.4;x>.02&&x<3-.02&&!un(r,t,e,M,x,S)&&u++}d=.25+.75*u/Tu.length}return a[0]=(l+.055)*d,a[1]=c*d,a[2]=d,a}function Vl(r,t){let e=0,n=Math.hypot(r,t);n<4&&(e+=.9*(1-n/4));for(let i of Su){let s=i.e==="x"?i.c:i.p,a=i.e==="x"?i.p:i.c,o=Math.hypot(r-s,t-a);o<4.5&&!un(r,1.5,t,s-Math.sign(s)*(i.e==="z"?.1:0),1.6,a-Math.sign(a)*(i.e==="x"?.1:0))&&(e+=.3*(1-o/4.5))}return e}function Sa(r,t,e){return r.onBeforeCompile=n=>{n.uniforms.uFlick=je.flick,n.uniforms.uOn=je.on,n.uniforms.uLuz=je.luz,n.uniforms.uAo=je.ao;let i=t==="mapa";n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+(i?"attribute vec2 aL;varying vec2 vL;":"attribute vec4 aLit;varying vec4 vLit;")+(t==="inst"?"attribute float aCel;":"")+"varying vec3 vW,vG;").replace("#include <begin_vertex>",`#include <begin_vertex>
`+(i?"vL=aL;":"vLit=aLit;")+"vW=(modelMatrix*vec4(position,1.)).xyz;vG=normal;"),t==="inst"&&(n.vertexShader=n.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vec2 ce=(uv+vec2(mod(aCel,4.),floor(aCel/4.)))/4.;vMapUv=ce;vNormalMapUv=ce;`)),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+(i?"varying vec2 vL;uniform sampler2D uLuz,uAo;":"varying vec4 vLit;")+"varying vec3 vW,vG;uniform float uFlick,uOn;vec4 LL;float moja=0.;"+(e?pp:"")).replace("#include <map_fragment>",`#include <map_fragment>
`+(i?"LL=vec4(texture2D(uLuz,vL).rgb,texture2D(uAo,vL).r);":"LL=vLit;")+"LL.rgb*=LL.rgb*2.5;"+(e==="sangre"?"LL.rgb=max(LL.rgb,vec3(0.));{float q=smoothstep(.47,.60,fb(vW.xz*3.1+vW.y*2.7));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.0022,.0018),q*.9);moja=q*.4;}":e?`
        {float an=fb(vW.xz*.33+vW.y*.21);diffuseColor.rgb*=mix(.55,1.18,an);
        if(vG.y>.5){float m=fb(vW.xz*.62+17.);moja=smoothstep(.53,.60,m)*step(vW.y,.02);diffuseColor.rgb*=mix(vec3(1.),vec3(.46,.40,.34),smoothstep(.42,.72,fb(vW.xz*1.3+4.)));diffuseColor.rgb*=1.-moja*.45;}
        else if(vG.y>-.5){float u=vW.x+vW.z,g=smoothstep(0.,.55,vW.y+fb(vec2(u*1.6,vW.y))*.35-.12);diffuseColor.rgb*=mix(vec3(.36,.31,.26),vec3(1.),g);float c=smoothstep(.52,.78,vn(vec2(u*4.7,vW.y*.22))*.6+vn(vec2(u*13.,vW.y*.5+5.))*.4)*smoothstep(.2,2.9,vW.y);diffuseColor.rgb*=mix(vec3(1.),vec3(.50,.40,.28),c*.85);}
        else{float t=smoothstep(.55,.75,fb(vW.xz*.8+31.));diffuseColor.rgb*=mix(vec3(1.),vec3(.45,.37,.28),t);}
        diffuseColor.rgb*=mix(.35,1.,LL.a);}`:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.05,moja);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,moja*.93));`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
irradiance+=(LL.r*vec3(.90,1.,.86)+LL.g*uFlick*vec3(1.,.90,.70))*3.0*uOn+LL.b*vec3(.34,.50,.80)*1.5+vec3(.010,.013,.017)*LL.a;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectSpecular*=clamp(((LL.r+LL.g*uFlick)*uOn+LL.b*.5)*2.4,.03,1.)*LL.a;reflectedLight.directDiffuse*=mix(.45,1.,LL.a);reflectedLight.directSpecular*=mix(.3,1.,LL.a);`)},r.customProgramCacheKey=()=>"lit"+t+(e||0),r}function mp(r,t,e){let n=new de,i=Ne,s=null;e.scene.traverse(v=>{v.isMesh&&!s&&(s=v.material)}),je.luz.value=r.luz,je.ao.value=r.ao;let a={},o=(v,w)=>a[v+w]||(a[v+w]=Sa(new i({map:r[v].c,normalMap:r[v].n,roughnessMap:r[v].r,roughness:1,metalness:v==="oxido"?.35:0}),w,w==="mapa")),l={papel:()=>new i({color:9407616,roughness:.95,side:Ee}),papelnegro:()=>new i({color:723723,roughness:.6}),carne:()=>new i({color:4852232,roughness:.22,side:Ee}),zpiel:()=>new i({map:s.map,normalMap:s.normalMap,roughnessMap:s.roughnessMap,color:11051668,roughness:1,side:Ee}),sangre:()=>new i({map:r.sangre.c,normalMap:r.sangre.n,roughness:.16,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})},c=new ze({vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 w;"+pp+"void main(){float u=w.x+w.z,g=fb(vec2(u*2.2,w.y*1.7)),d=smoothstep(.35,.7,g)*.75+.25;gl_FragColor=vec4(vec3(.13,.17,.23)*d*mix(.5,1.25,smoothstep(1.2,2.5,w.y))*(.75+.5*vn(vec2(u*38.,w.y*6.))),1.);}"});t.scene.updateMatrixWorld(!0);let h=[];t.scene.traverse(v=>{v.isMesh&&h.push(v)});for(let v of h){let w=v.geometry,y=v.material.name,A=v.parent&&v.parent.name==="Arq"||v.name.startsWith("Arq"),M;if(w.applyMatrix4(v.matrixWorld),y==="cristal")M=c;else if(A){let S=w.attributes.position,P=w.attributes.normal,R=Zv[y],N=new Float32Array(S.count*2);w.setAttribute("aL",w.attributes.uv);for(let F=0;F<S.count;F++)N[F*2]=(Math.abs(P.getX(F))>.5?S.getZ(F):S.getX(F))/R,N[F*2+1]=(Math.abs(P.getY(F))>.5?S.getZ(F):S.getY(F))/R;w.setAttribute("uv",new fe(N,2)),M=o(y,"mapa")}else w.setAttribute("aLit",w.attributes.color),w.deleteAttribute("color"),Wl.includes(y)?M=o(y,"vert"):l[y]?M=a[y]||(a[y]=Sa(l[y](),"vert",y==="zpiel"?"sangre":!1)):(M=v.material.clone(),M.vertexColors=!1,M.aoMap=null,M.color.multiplyScalar(.72),M.envMapIntensity=.9,Sa(M,"vert"));let x=new Qt(w,M);x.name=y,x.matrixAutoUpdate=!1,x.receiveShadow=y!=="cristal",x.castShadow=!["sangre","papel","papelnegro","cristal"].includes(y),y==="sangre"&&(x.renderOrder=1),n.add(x)}let d=new Be,u=new Be,f=new us(.019,.019,1.22,8).rotateZ(Math.PI/2),p=new yn(1.36,.05,.24),_=new yn(.04,.07,.2),m=new i({color:3816760,roughness:.6,metalness:.2});for(let v of Gl)for(let[w,y,A,M,x]of[[f,v.f?u:d,2.885,0,-.06],[f,v.f?u:d,2.885,0,.06],[p,m,2.95,0,0],[_,m,2.89,-.64,0],[_,m,2.89,.64,0]]){let S=new Qt(w,y);S.position.set(v.x+M,A,v.z+x),n.add(S)}let g=new ze({transparent:!0,depthWrite:!1,blending:si,side:Ee,vertexShader:"varying vec2 v;varying float y;void main(){v=uv;vec3 p=position;p.x+=(5.6-p.y)*.35-.9;p.z+=(5.6-p.y)*.22-.55;y=p.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;varying float y;void main(){float a=smoothstep(0.,.28,v.x)*smoothstep(1.,.72,v.x);gl_FragColor=vec4(vec3(.45,.62,1.)*a*.021*smoothstep(-.2,3.2,y),1.);}"});for(let v=0;v<7;v++){let w=new Qt(new Pn(3.2,5.6),g),y=v/6-.5;w.geometry.translate(0,2.8,0),v%2&&w.geometry.rotateY(Math.PI/2),w.geometry.translate(v%2?y*2.4:0,0,v%2?0:y*1.8),w.renderOrder=3,n.add(w)}return n.userData.fl=u,n.userData.on=d,n}function Xl(r,t,e,n){let i=dp(r,t),s=dp(e,n),a=new Float32Array(ui.length).fill(1e9),o=new Int32Array(ui.length).fill(-1),l=[[0,i]];a[i]=0;let c=d=>Math.hypot(d%Te-s%Te,Math.floor(d/Te)-Math.floor(s/Te));for(;l.length;){let d=0;for(let _=1;_<l.length;_++)l[_][0]<l[d][0]&&(d=_);let u=l[d][1];if(l[d]=l[l.length-1],l.pop(),u===s)break;let f=u%Te,p=Math.floor(u/Te);for(let _=-1;_<=1;_++)for(let m=-1;m<=1;m++){if(!m&&!_)continue;let g=f+m,v=p+_;if(g<0||v<0||g>=Te||v>=Ta)continue;let w=v*Te+g;if(!ui[w]||m&&_&&(!ui[p*Te+g]||!ui[v*Te+f]))continue;let y=a[u]+(m&&_?1.414:1);y<a[w]&&(a[w]=y,o[w]=u,l.push([y+c(w),w]))}}let h=[];for(let d=s;d!==-1&&d!==i;d=o[d])h.push([gp(d),xp(d)]);return h.reverse()}var qv,Yv,Tu,je,Wl,Zv,pp,Yi,Te,Ta,ui,dp,gp,xp,vr,_p,ql=rn(()=>{Pi();up();qv={m:"suelo"},Yv={m:"hormigon"};Tu=[];for(let r=0;r<12;r++){let t=(r+.5)/12,e=r*2.39996,n=Math.sqrt(t);Tu.push([n*Math.cos(e),Math.sqrt(1-t),n*Math.sin(e)])}je={flick:{value:1},on:{value:1},luz:{value:null},ao:{value:null}},Wl=["verde","yeso","azulejo","ladrillo","losa","hormigon","techo","oxido","madera"],Zv={verde:2,yeso:2.6,azulejo:1.15,ladrillo:2.3,losa:1.7,hormigon:2.6,techo:3,oxido:1.1,madera:1},pp=`float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.5+vn(p*2.1+3.7)*.27+vn(p*4.3+9.1)*.15+vn(p*8.9+1.3)*.08;}`;Yi=.5,Te=34/Yi,Ta=24/Yi,ui=new Uint8Array(Te*Ta);for(let r=0;r<Ta;r++)for(let t=0;t<Te;t++){let e=-17+(t+.5)*Yi,n=-12+(r+.5)*Yi,i=.36;ui[r*Te+t]=e<-17+i||e>17-i||n<-12+i||n>12-i||On.some(s=>s.y0<1.7&&s.y1>.1&&e>s.x0-i&&e<s.x1+i&&n>s.z0-i&&n<s.z1+i)?0:1}dp=(r,t)=>{let e=Math.max(0,Math.min(Te-1,Math.floor((r+17)/Yi))),n=Math.max(0,Math.min(Ta-1,Math.floor((t+12)/Yi)));if(ui[n*Te+e])return n*Te+e;for(let i=1;i<6;i++)for(let s=-i;s<=i;s++)for(let a=-i;a<=i;a++){let o=e+a,l=n+s;if(o>=0&&l>=0&&o<Te&&l<Ta&&ui[l*Te+o])return l*Te+o}return 0},gp=r=>-17+(r%Te+.5)*Yi,xp=r=>-12+(Math.floor(r/Te)+.5)*Yi;vr=()=>{let r;do r=Math.floor(Math.random()*ui.length);while(!ui[r]);return[gp(r),xp(r)]},_p=[[[-15.4,-1.6],[-15.4,1.6]],[[15.4,1.6],[15.4,-1.6]]]});function bp(r,t,e){return new Promise((n,i)=>{let s,a=l=>{clearTimeout(o),s.close(),n(l)},o=setTimeout(()=>{s.close(),i(new Error("sin conexion"))},8e3);s=new Aa(r,"vestibulo",l=>{l&&l.t==="ab"&&l.modo===t&&l.tipo===e&&Au(l.code)===l.code&&a(l.code)},l=>{l==="ok"?(clearTimeout(o),o=setTimeout(()=>a(null),2600)):l==="error"&&(clearTimeout(o),i(new Error("sin conexion")))})})}var Kv,vp,Mp,Au,Aa,yp,Yl,Zl,Sp=rn(()=>{Kv=[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],vp="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Mp=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),r=>vp[r%vp.length]).join(""),Au=r=>String(r||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5),Aa=class{constructor(t,e,n,i){this.topic="realtime:sz3e-"+e,this.rt=t,this.onMsg=n,this.onState=i,this.ref=0,this.ok=!1,this.closed=!1,this.tries=0,this.connect()}connect(){let t=this.rt.url.replace(/^http/,"ws").replace(/\/+$/,"")+"/realtime/v1/websocket?apikey="+encodeURIComponent(this.rt.key)+"&vsn=1.0.0",e;try{e=this.ws=new WebSocket(t)}catch{this.onState("error");return}e.onopen=()=>{this.raw(this.topic,"phx_join",{config:{broadcast:{ack:!1,self:!1},presence:{key:""},postgres_changes:[],private:!1}}),this.hb=setInterval(()=>this.raw("phoenix","heartbeat",{}),25e3)},e.onmessage=n=>{let i;try{i=JSON.parse(n.data)}catch{return}i.topic===this.topic&&(i.event==="phx_reply"&&!this.ok?i.payload&&i.payload.status==="ok"?(this.ok=!0,this.tries=0,this.onState("ok")):(this.onState("error"),this.close()):i.event==="broadcast"&&i.payload&&i.payload.event==="m"&&this.onMsg(i.payload.payload))},e.onclose=()=>{clearInterval(this.hb),this.ok=!1,!this.closed&&(++this.tries>5?this.onState("error"):(this.onState("reconectando"),setTimeout(()=>this.closed||this.connect(),600*this.tries)))}}raw(t,e,n){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify({topic:t,event:e,payload:n,ref:String(++this.ref)}))}send(t){this.ok&&this.raw(this.topic,"broadcast",{type:"broadcast",event:"m",payload:t})}close(){this.closed=!0,clearInterval(this.hb);try{this.ws.close()}catch{}}},yp=(r,t)=>String(r??"").replace(/[\u0000-\u001f<>]/g,"").slice(0,t),Yl=class{constructor(t,e,n,i,s){this.id=Array.from(crypto.getRandomValues(new Uint8Array(6)),a=>a.toString(16).padStart(2,"0")).join(""),this.code=e,this.cb=s,this.creada=!!i,this.at=i?0:Date.now(),this.peers=new Map,this.yo=n,this.cfg={modo:i?i.modo:1,bots:i?i.bots:!1,pub:i?!!i.pub:!1,tipo:i&&i.tipo==="duelo"?"duelo":"todo",dif:i?i.dif|0:1},this.slots=[],this.playing=!1,this.estado="conectando",this.canal=new Aa(t,e,a=>this.recv(a,"ws"),a=>{this.estado=a,a==="ok"&&(this.hi(),this.creada&&this.arrange()),s.state(a)}),this.t=setInterval(()=>this.tick(),1200),this.t0=Date.now()}get host(){let t={id:this.id,at:this.at};for(let e of this.peers.values())(e.at<t.at||e.at===t.at&&e.id<t.id)&&(t=e);return t.id}get isHost(){return this.host===this.id&&(this.creada||this.playing||this.slots.includes(this.id))}hi(){this.canal.send({t:"hi",id:this.id,n:this.yo.name,c:this.yo.ch,at:this.at})}tick(){this.hi();let t=Date.now();for(let e of this.peers.values())t-e.seen>9e3&&this.drop(e.id);this.isHost&&this.arrange(!0)}drop(t){let e=this.peers.get(t);e&&(e.pc&&e.pc.close(),this.peers.delete(t),this.isHost&&this.arrange(),this.cb.left(t),this.cb.lobby(this))}arrange(t){if(!this.isHost)return;let e=this.cfg.modo*2,n=this.slots.join(),i=this.slots.filter(s=>s===this.id||this.peers.has(s));if(i.includes(this.id)||i.unshift(this.id),!this.playing)for(let s of[...this.peers.values()].sort((a,o)=>a.at-o.at))!i.includes(s.id)&&i.length<e&&i.push(s.id);this.slots=i.slice(0,e),(t||n!==this.slots.join())&&this.sendLobby(),n!==this.slots.join()&&(this.cb.lobby(this),this.mesh())}sendLobby(){this.canal.send({t:"lb",id:this.id,s:this.slots,g:this.cfg,p:this.playing})}mesh(){if(this.slots.includes(this.id))for(let t of this.slots)t!==this.id&&this.id<t&&this.peers.has(t)&&this.dial(this.peers.get(t),!0)}dial(t,e){if(t.pc||typeof RTCPeerConnection>"u")return;let n=t.pc=new RTCPeerConnection({iceServers:Kv}),i=a=>this.canal.send(Object.assign({t:"sg",id:this.id,to:t.id},a));n.onicecandidate=a=>a.candidate&&i({ic:a.candidate.toJSON()}),n.onconnectionstatechange=()=>{["failed","closed"].includes(n.connectionState)&&(t.u=t.r=null)};let s=a=>{a.onmessage=o=>{let l;try{l=JSON.parse(o.data)}catch{return}l.id=t.id,this.recv(l,"rtc")},a.onopen=()=>{t[a.label]=a},a.onclose=()=>{t[a.label]===a&&(t[a.label]=null)}};e?(s(n.createDataChannel("u",{ordered:!1,maxRetransmits:0})),s(n.createDataChannel("r")),n.createOffer().then(a=>n.setLocalDescription(a)).then(()=>i({sd:n.localDescription.toJSON()})).catch(()=>{})):n.ondatachannel=a=>s(a.channel),t.ice=[]}async signal(t,e){if(!t.pc){if(!e.sd||e.sd.type!=="offer")return;this.dial(t,!1)}try{if(e.sd){await t.pc.setRemoteDescription(e.sd);for(let n of t.ice.splice(0))await t.pc.addIceCandidate(n);e.sd.type==="offer"&&(await t.pc.setLocalDescription(await t.pc.createAnswer()),this.canal.send({t:"sg",id:this.id,to:t.id,sd:t.pc.localDescription.toJSON()}))}else e.ic&&(t.pc.remoteDescription?await t.pc.addIceCandidate(e.ic):t.ice.push(e.ic))}catch{}}recv(t){if(!t||typeof t!="object"||typeof t.id!="string"||t.id===this.id)return;let e=this.peers.get(t.id);if(t.t==="hi"){let n=!e;if(n){if(this.peers.size>11)return;e={id:t.id},this.peers.set(t.id,e)}e.name=yp(t.n,16)||"Jugador",e.ch=yp(t.c,16),e.at=Number.isFinite(t.at)?t.at:Date.now(),e.seen=Date.now(),n&&(this.hi(),this.arrange(!0),this.cb.lobby(this));return}if(e){if(e.seen=Date.now(),t.t==="bye")return this.drop(t.id);if(t.t==="sg"){t.to===this.id&&this.signal(e,t);return}if(t.t==="lb"){if(t.id!==this.host||!Array.isArray(t.s))return;let n=t.g||{},i=this.slots.join()+this.playing+JSON.stringify(this.cfg);this.slots=t.s.filter(s=>typeof s=="string").slice(0,4),this.cfg={modo:n.modo===2?2:1,bots:!!n.bots,pub:!!n.pub,tipo:n.tipo==="duelo"?"duelo":"todo",dif:[0,1,2].includes(n.dif)?n.dif:1},t.p||(this.playing=!1),i!==this.slots.join()+this.playing+JSON.stringify(this.cfg)&&(this.cb.lobby(this),this.mesh());return}t.to&&t.to!==this.id||this.slots.includes(t.id)&&this.cb.msg(t.id,t)}}directo(){return this.slots.every(t=>t===this.id||(this.peers.get(t)||{}).u)}send(t,e){let n=JSON.stringify(t),i=!1;for(let s of this.slots){if(s===this.id)continue;let a=this.peers.get(s);if(!a)continue;let o=e?a.u:a.r;o&&o.readyState==="open"?o.bufferedAmount<65536&&o.send(n):i=!0}i&&this.canal.send(Object.assign({id:this.id},t,{via:1}))}leave(){this.canal.send({t:"bye",id:this.id}),clearInterval(this.t);for(let t of this.peers.values())t.pc&&t.pc.close();setTimeout(()=>this.canal.close(),150)}};Zl=class{constructor(t,e){this.c=new Aa(t,"vestibulo",()=>{},()=>{}),this.t=setInterval(()=>{!e.playing&&e.isHost&&e.slots.length<e.cfg.modo*2&&this.c.send({t:"ab",code:e.code,modo:e.cfg.modo,tipo:e.cfg.tipo})},1500)}close(){clearInterval(this.t),this.c.close()}}});var Kl,Tp=rn(()=>{Kl=class{constructor(){let t=window.AudioContext||window.webkitAudioContext;if(this.vol=.8,this.lx=this.lz=this.ly=0,!t)return;let e=this.a=new t,n=e.sampleRate*2,i=(this.noise=e.createBuffer(1,n,e.sampleRate)).getChannelData(0);for(let c=0;c<n;c++)i[c]=Math.random()*2-1;this.out=e.createGain(),this.out.gain.value=this.vol;let s=e.createDynamicsCompressor();s.threshold.value=-14,s.ratio.value=6,this.out.connect(s),s.connect(e.destination);let a=e.sampleRate*1.5,o=e.createBuffer(2,a,e.sampleRate);for(let c=0;c<2;c++){let h=o.getChannelData(c),d=0;for(let u=0;u<a;u++){let f=u/e.sampleRate;d+=(Math.random()*2-1-d)*(.55*Math.exp(-f*2.2)+.05),h[u]=d*Math.exp(-f*4.4)*(f<.012?.2:1)}}this.rev=e.createConvolver(),this.rev.buffer=o;let l=e.createGain();l.gain.value=1.3,this.rev.connect(l),l.connect(this.out),this.hum()}resume(){this.a&&this.a.state==="suspended"&&this.a.resume()}setVol(t){this.vol=t,this.out&&(this.out.gain.value=t)}hum(){let t=this.a,e=t.createGain();e.gain.value=.012;for(let n of[50,100.3,151]){let i=t.createOscillator();i.type="sawtooth",i.frequency.value=n;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=240,i.connect(s),s.connect(e),i.start()}e.connect(this.out)}listen(t,e){this.lx=t.x,this.lz=t.z,this.ly=e}bus(t,e,n,i=3){let s=this.a,a=s.createGain(),o=1,l=0,c=2e4;if(t&&Number.isFinite(t.x+t.z+this.lx+this.lz+this.ly)){let u=t.x-this.lx,f=t.z-this.lz,p=Math.hypot(u,f);o=i/(i+p),p>.3&&(l=(u*Math.cos(this.ly)-f*Math.sin(this.ly))/p*.85),c=e?900:16e3/(1+p*.12),e&&(o*=.6)}a.gain.value=o;let h=s.createBiquadFilter();h.type="lowpass",h.frequency.value=c,a.connect(h);let d=h;if(s.createStereoPanner&&(d=s.createStereoPanner(),d.pan.value=l,h.connect(d)),d.connect(this.out),n){let u=s.createGain();u.gain.value=n,h.connect(u),u.connect(this.rev)}return a}n(t,e,n,i,s,a,o,l){let c=this.a,h=c.createBufferSource(),d=c.createBiquadFilter(),u=c.createGain();h.buffer=this.noise,d.type=i,d.Q.value=o,d.frequency.setValueAtTime(s,e),d.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+n),u.gain.setValueAtTime(l,e),u.gain.exponentialRampToValueAtTime(8e-4,e+n),h.connect(d),d.connect(u),u.connect(t),h.start(e,Math.random()*1.5,n+.02)}o(t,e,n,i,s,a,o){let l=this.a,c=l.createOscillator(),h=l.createGain();c.type=i,c.frequency.setValueAtTime(s,e),c.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+n),h.gain.setValueAtTime(o,e),h.gain.exponentialRampToValueAtTime(8e-4,e+n),c.connect(h),h.connect(t),c.start(e),c.stop(e+n+.02)}voz(t,e,n,i,s,a,o,l){let c=this.a,h=c.createOscillator(),d=c.createOscillator(),u=c.createGain(),f=c.createGain();h.type="sawtooth",h.frequency.setValueAtTime(i,e),h.frequency.linearRampToValueAtTime(s,e+n),d.type="square",d.frequency.value=23+Math.random()*14,u.gain.value=i*.16,d.connect(u),u.connect(h.frequency),f.gain.setValueAtTime(8e-4,e),f.gain.exponentialRampToValueAtTime(a,e+n*.22),f.gain.setValueAtTime(a,e+n*.55),f.gain.exponentialRampToValueAtTime(8e-4,e+n),f.connect(t);for(let[p,_,m]of[[o,5,1.5],[l,7,.8]]){let g=c.createBiquadFilter(),v=c.createGain();g.type="bandpass",g.Q.value=_,g.frequency.setValueAtTime(p,e),g.frequency.linearRampToValueAtTime(p*.72,e+n),v.gain.value=m,h.connect(g),g.connect(v),v.connect(f)}this.n(t,e+n*.1,n*.8,"bandpass",l,o,1.6,a*.35),h.start(e),d.start(e),h.stop(e+n+.02),d.stop(e+n+.02)}play(t,e,n){if(!this.a||this.a.state!=="running")return;let i=this.a.currentTime+.002,s=.94+Math.random()*.12;if(t==="tiro"){let a=this.bus(e,n,.9,9);this.n(a,i,.012,"highpass",3e3,1800,.5,1.6),this.n(a,i,.13,"lowpass",7e3*s,500,.7,1.5),this.n(a,i+.004,.32,"lowpass",1400,160,.5,.7),this.o(a,i,.16,"sine",170*s,42,1.5),this.n(a,i+.03,.03,"bandpass",4200,3e3,5,.22)}else if(t==="seco"){let a=this.bus(e,n,.1);this.n(a,i,.03,"bandpass",3200,2400,6,.5)}else if(t==="carg1"){let a=this.bus(e,n,.12);this.n(a,i,.05,"bandpass",2100,1500,4,.6),this.n(a,i+.09,.12,"bandpass",900,500,1.5,.3)}else if(t==="carg2"){let a=this.bus(e,n,.12);this.n(a,i,.06,"bandpass",1300,900,3,.8),this.n(a,i+.03,.04,"bandpass",2600,2200,6,.6)}else if(t==="corr"){let a=this.bus(e,n,.15);this.n(a,i,.05,"bandpass",2900,1700,4,.8),this.n(a,i+.05,.05,"bandpass",1900,1200,3,.8)}else if(t==="paso"){let a=this.bus(e,n,.12,2.2);this.n(a,i,.07,"lowpass",700*s,180,.8,.5),this.n(a,i+.012,.06,"bandpass",2600*s,1700,1,.1)}else if(t==="muro"){let a=this.bus(e,n,.25);this.n(a,i,.09,"bandpass",2400*s,700,.8,.8),Math.random()<.3&&this.o(a,i,.28,"sine",3400*s,1300,.05)}else if(t==="metal"){let a=this.bus(e,n,.4);this.n(a,i,.05,"bandpass",3800,2500,3,.8),this.o(a,i,.3,"triangle",1900*s,1840*s,.16),this.o(a,i,.2,"triangle",3130*s,3e3,.08)}else if(t==="carne"){let a=this.bus(e,n,.1);this.n(a,i,.08,"lowpass",1500,250,1,1),this.o(a,i,.07,"sine",150,70,.6)}else if(t==="casq"){let a=this.bus(e,n,.2,1.5);for(let o of[0,.09,.15])this.o(a,i+o,.07,"triangle",5200*s,4900*s,.07-o*.3)}else if(t==="dano"){let a=this.bus(null,0,.2);this.o(a,i,.2,"sine",110,45,1.1),this.n(a,i,.1,"lowpass",900,200,1,.8)}else if(t==="acierto"){let a=this.bus(null,0,0);this.n(a,i,.03,"bandpass",2600,2200,8,.6)}else if(t==="baja"){let a=this.bus(null,0,.1);this.o(a,i,.1,"triangle",880,860,.16),this.o(a,i+.08,.16,"triangle",1320,1300,.16)}else if(t==="caida"){let a=this.bus(e,n,.3);this.n(a,i+.35,.18,"lowpass",500,90,1,1.1),this.n(a,i+.5,.12,"lowpass",700,150,1,.5)}else if(t==="desl"){let a=this.bus(e,n,.2,2.5);this.n(a,i,.55,"bandpass",1500*s,420,.7,.55),this.n(a,i,.12,"lowpass",500,140,.8,.7)}else if(t==="salva"){let a=this.bus(e,n,.2,2.5);this.n(a,i,.09,"lowpass",800,160,.9,.9),this.n(a,i+.05,.3,"bandpass",2200*s,900,.8,.2)}else if(t==="zumb"){let a=this.bus(e,!1,.15,6);this.n(a,i,.018,"highpass",5200,3800,.7,1.4),this.n(a,i+.01,.16,"bandpass",3800*s,900,2.2,.7)}else if(t==="aire"){let a=this.bus(null,0,0);this.n(a,i,.42,"bandpass",900*s,1500,1.3,.1),this.n(a,i+.55,.5,"bandpass",1300*s,600,1.1,.08)}else if(t==="latido"){let a=this.bus(null,0,0);this.o(a,i,.12,"sine",62,40,.7),this.o(a,i+.17,.14,"sine",54,36,.5)}else if(t==="gem"){let a=this.bus(e,n,.35,2.6);this.voz(a,i,1.1+Math.random()*.9,74*s,58,.5,430*s,1050)}else if(t==="grito"){let a=this.bus(e,n,.6,5);this.voz(a,i,.95,150*s,88,1.1,760*s,1900)}else if(t==="mord"){let a=this.bus(e,n,.2,3);this.voz(a,i,.5,120*s,76,1.1,620,1500),this.n(a,i+.42,.07,"bandpass",1900,700,2,1)}else if(t==="coge"){let a=this.bus(e,n,.2);this.n(a,i,.05,"bandpass",2300,1600,4,.8),this.n(a,i+.1,.06,"bandpass",1500,1e3,3,.8),this.o(a,i+.2,.12,"triangle",660,660,.14),this.o(a,i+.31,.2,"triangle",990,990,.14)}else if(t==="apagon"){let a=this.bus(null,0,1);this.n(a,i,.05,"bandpass",1400,600,1,1.2),this.o(a,i,1.3,"sawtooth",100,24,.22),this.o(a,i+.05,.6,"sine",70,30,.8)}else if(t==="pitido"){let a=this.bus(e,n,.2,2.2);this.o(a,i,.07,"square",1960,1960,.05)}else if(t==="revienta"){let a=this.bus(e,n,.35,4);this.n(a,i,.06,"lowpass",2600,300,1,1.7),this.n(a,i+.02,.28,"bandpass",900*s,260,1.4,1.2),this.o(a,i,.12,"sine",130,42,1.1);for(let o of[.12,.2,.31,.42])this.n(a,i+o+Math.random()*.05,.05,"bandpass",1300*s,500,3,.4)}else if(t==="golpe"){let a=this.bus(e,n,.2,2.5);this.n(a,i,.08,"lowpass",700*s,140,1,1),this.n(a,i+.01,.1,"bandpass",1500,500,2,.35)}else if(t==="pip"){let a=this.bus(null,0,0);this.o(a,i,.08,"square",1050,1050,.045)}else if(t==="ya"){let a=this.bus(null,0,.1);this.o(a,i,.3,"square",1580,1580,.045)}else if(t==="gana"){let a=this.bus(null,0,.3);[523,659,784].forEach((o,l)=>this.o(a,i+l*.1,.35,"triangle",o,o,.18))}else if(t==="pierde"){let a=this.bus(null,0,.3);[392,330,262].forEach((o,l)=>this.o(a,i+l*.13,.4,"triangle",o,o*.98,.16))}}close(){this.a&&this.a.close()}}});function Eu(r,t,e){let n=r.clone(),i={value:t};return n.onBeforeCompile=s=>{s.uniforms.uTint=i,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying float vPX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPX=position.x;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vPX;uniform vec3 uTint;`).replace("#include <map_fragment>",(e?`if(vPX<-.212) discard;
`:"")+`#include <map_fragment>
float sl=smoothstep(-.196,-.204,vPX);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(5.))) *uTint,sl);`)},n.customProgramCacheKey=()=>"brazos"+(e?1:0),n}var dn,Jv,Jl,fn,Mr,bs,yr,jv,$v,jl,Ra,Ea,Qv,ty,$l,Ru=rn(()=>{Pi();Yh();dn=new pe,Jv=new pe,Jl=new D(1,0,0),fn=new D(0,0,1),Mr=new D(0,1,0),bs=.39,yr=.43,jv=.92,$v=.1,jl=(r,t,e)=>Math.max(t,Math.min(e,r));Ra=r=>{let t=new At(r),e={};return t.getHSL(e),new At().setHSL(e.h,Math.min(e.s,.42),jl(e.l,.05,.5))},Ea=class{constructor(t,e){this.root=new de,this.tilt=new de,this.root.add(this.tilt),this.mats=[];let n=Ol(t.op.scene);this.model=new de,this.model.rotation.y=Math.PI/2;let i=Ra(e);this.b={},n.updateMatrixWorld(!0),n.traverse(s=>{s.isBone&&(this.b[s.name]={o:s,rest:s.quaternion.clone(),w:s.getWorldQuaternion(new pe),wi:null}),s.isMesh&&(s.material=s.material.clone(),s.material.name==="CharCloth"?s.material.color.copy(i).multiplyScalar(.42):s.material.name==="CharGear"&&s.material.color.setScalar(.5),this.mats.push(s.material),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1)});for(let s in this.b)this.b[s].wi=this.b[s].w.clone().invert();this.hipsY=this.b.Hips.o.position.y,this.hipsP=this.b.Hips.o.position.clone(),t.gun&&this.arma(t,i),this.model.add(n),this.tilt.add(this.model),this.ph=Math.random()*6,this.amt=0,this.cr=0,this.dead=0,this.kick=0,this.hit=0,this.lean=0,this.pitch=0,this.step=0,this.side=0}arma(t,e){this.gun=t.gun.scene.clone();let n=this.b.Spine.o,i=new Ft().makeTranslation(.56,1.49,0);new Ft().copy(n.matrixWorld).invert().multiply(i).decompose(this.gun.position,this.gun.quaternion,this.gun.scale),n.add(this.gun),this.gun.traverse(s=>{s.isMesh&&(s.material=s.material.name==="Arms"?Eu(s.material,e,!0):s.material.clone(),this.mats.push(s.material),s.castShadow=!0)}),this.slide=this.gun.getObjectByName("Slide"),this.muzzle=new ie,this.muzzle.position.set(.1,.011,0),this.gun.add(this.muzzle)}bone(t,e){let n=this.b[t];n.o.quaternion.copy(n.rest).multiply(Jv.copy(n.wi).multiply(e).multiply(n.w))}light(t){for(let e of this.mats)e.envMapIntensity=t}revive(){this.dead=0,this.tilt.rotation.set(0,0,0),this.tilt.position.set(0,0,0)}die(t){this.dead||(this.dead=.001,this.side=t||Math.random()-.5)}update(t,e,n,i,s){let a=Math.hypot(e,n),o=1-Math.exp(-t*10);this.amt+=(Math.min(1,a/2.2)-this.amt)*o,this.cr+=((s?1:0)-this.cr)*o,this.pitch+=(i-this.pitch)*Math.min(1,t*18);let l=.2+.09*a;this.ph+=t*a/(l*2)*Math.PI,this.kick=Math.max(0,this.kick-t*9),this.hit=Math.max(0,this.hit-t*5);let c=!1,h=Math.floor(this.ph/Math.PI);h!==this.step&&(this.step=h,c=a>.6);let d=this.cr*.33+.035+Math.abs(Math.sin(this.ph))*.03*this.amt,u=0;this.dead&&(this.dead=Math.min(1,this.dead+t*1.7),u=this.dead*this.dead*(3-2*this.dead),d=d*(1-u)+u*.08,this.amt*=1-u);let f=jv-d,p=a>.05?e/a:0,_=a>.05?n/a:0;this.b.Hips.o.position.set(this.hipsP.x,this.hipsP.y-d,this.hipsP.z),this.bone("Hips",dn.setFromAxisAngle(fn,-.05*this.amt*p));for(let[g,v]of[["L",-1],["R",1]]){let w=this.ph+(g==="L"?0:Math.PI),y=Math.cos(w),A=Math.max(0,-Math.sin(w))*.13*this.amt,M=y*l*this.amt*p+(g==="L"?.13:-.12)*(1-this.amt*.7)*(1-u),x=y*l*this.amt*_+v*.05,S=$v+A;u&&(M+=u*(g==="L"?.25:.05),S+=u*(g==="L"?.22:.03));let P=f-S,R=Math.min(bs+yr-.004,Math.hypot(M,P)),N=Math.atan2(M,P)+Math.acos(jl((bs*bs+R*R-yr*yr)/(2*bs*R),-1,1)),F=-(Math.PI-Math.acos(jl((bs*bs+yr*yr-R*R)/(2*bs*yr),-1,1)));this.bone("Thigh"+g,dn.setFromAxisAngle(Jl,-Math.atan2(x,P)).multiply(new pe().setFromAxisAngle(fn,N))),this.bone("Shin"+g,dn.setFromAxisAngle(fn,F)),this.bone("Foot"+g,dn.setFromAxisAngle(fn,-(N+F)*(1-u)-A*2.2))}let m=jl(this.pitch,-1,1)*(1-u);return this.bone("Spine",dn.setFromAxisAngle(fn,m*.85-.06-.05*this.amt+this.kick*.05+this.hit*.14+u*.15).multiply(new pe().setFromAxisAngle(Mr,u*this.side*.7))),this.bone("Head",dn.setFromAxisAngle(fn,m*.15+.06-this.hit*.2+u*.3)),this.slide&&(this.slide.position.x=-.036*Math.min(1,this.kick*1.6)),u&&(this.tilt.rotation.set(u*1.45,0,-u*this.side*.5),this.tilt.position.y=u*.16),c}dispose(){for(let t of this.mats)t.dispose();this.root.removeFromParent()}},Qv=(()=>{let r=new ds(1,2),t=r.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),s=t.getZ(e),a=.86+.17*Math.sin(n*7+i*5)*Math.cos(s*8+n*3);t.setXYZ(e,n*a,i*a,s*a)}return r.computeVertexNormals(),r})(),ty=new Ne({color:3344138,roughness:.34}),$l=class extends Ea{constructor(t,e,n){super({op:t},e),this.i=n,this.cz=0,this.root.scale.setScalar(.96+n*.31%1*.09);for(let i of this.mats)i.name==="CharCloth"?i.color.copy(Ra(e)).multiplyScalar(1.5).lerp(new At(.7,.7,.7),.35):i.color.setRGB(.78,.8+n%3*.04,.72)}corta(t){let e=this.b[t].o;if(e.scale.x<.5)return null;e.scale.setScalar(.001),this.tapas=this.tapas||[];let n=new Qt(Qv,ty);return n.position.copy(e.position),n.scale.setScalar(t==="Head"?.062:t.startsWith("Arm")?.068:.088),n.castShadow=!0,e.parent.add(n),this.tapas.push(n),{h:e.parent,off:e.position.clone()}}revive(){super.revive(),this.rep=0;for(let t in this.b)this.b[t].o.scale.setScalar(1);for(let t of this.tapas||[])t.removeFromParent();this.tapas=[]}sombra(t){t!==this.som&&(this.som=t,this.root.traverse(e=>{e.isMesh&&(e.castShadow=t)}))}mueve(t,e,n,i,s){this.update(t,e,0,0,!1);let a=Math.min(1,t*5),o=this.dead?this.dead*this.dead*(3-2*this.dead):0,l=1-o;this.cz+=((i?1:0)-this.cz)*a;let c=this.cz,h=n>0?Math.sin(Math.PI*(1-n/.8)):0,d=Math.sin(this.ph)*this.amt,u=this.t=(this.t||this.i*1.7)+t,f=()=>new pe;if(this.bone("Spine",dn.setFromAxisAngle(fn,(-.2-.12*c-.34*h)*l+this.hit*.32+o*.15).multiply(f().setFromAxisAngle(Jl,(d*.1+.07*Math.sin(u*.9))*l)).multiply(f().setFromAxisAngle(Mr,(d*.16+this.hit*.2)*l+o*this.side*.7))),this.bone("Head",dn.setFromAxisAngle(fn,(.1+.12*c+.22*h)*l-this.hit*.25+o*.3).multiply(f().setFromAxisAngle(Jl,(.22+.13*Math.sin(u*1.3+this.i))*l)).multiply(f().setFromAxisAngle(Mr,.2*Math.sin(u*.7+this.i)*(1-c)*l))),this.rep=(this.rep||0)+((s?1:0)-(this.rep||0))*Math.min(1,t*6),this.rep>.01){let p=this.rep,_=Math.sin(u*4.2)*Math.min(1,Math.abs(e)*1.5+.15)*l,m=l;this.bone("Spine",dn.setFromAxisAngle(fn,(.34+.2*h)*p*m).multiply(f().setFromAxisAngle(Mr,_*.28))),this.bone("Head",dn.setFromAxisAngle(fn,(.62+.2*h)*p*m));for(let[g,v]of[["L",1],["R",-1]])this.bone("Arm"+g,dn.setFromAxisAngle(fn,(1.12+_*v*.5)*p).multiply(f().setFromAxisAngle(Mr,v*.15)));for(let g of["ThighL","ThighR"])this.bone(g,dn.setFromAxisAngle(Jl,g==="ThighL"?.16:-.2).multiply(f().setFromAxisAngle(fn,_*.1)));for(let g of["ShinL","ShinR"])this.bone(g,dn.setFromAxisAngle(fn,-.12));this.tilt.rotation.set(-1.43*p,0,0),this.tilt.position.set(0,.17*p,.85*p);return}for(let[p,_]of[["L",1],["R",-1]])this.bone("Arm"+p,dn.setFromAxisAngle(fn,(-.62*(1-c)+.5*c+.45*h+.09*Math.sin(u*1.9+_))*l-o*.5-d*_*.13*(1-c*.5)).multiply(f().setFromAxisAngle(Mr,-_*.12*h)))}}});var ey,Cu,Ql,Iu,wp,ny,iy,br,sy,tc,Ap=rn(()=>{Pi();ey="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Cu=(r,t)=>new ze({vertexShader:ey,fragmentShader:`precision highp float;varying vec2 v;
`+r,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ql=class{constructor(t,e){this.r=t,this.cam=new Ei(-1,1,1,-1,0,1),this.quad=new Qt(new Pn(2,2)),this.quad.frustumCulled=!1,this.sc=new zi,this.sc.add(this.quad);let n={type:Mn};this.a=new We(4,4,{...n,samples:e}),this.b=new We(4,4,{...n,depthBuffer:!1}),this.c=new We(4,4,{...n,depthBuffer:!1}),this.br=Cu("uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2,i/2)*2.-1.;c+=min(texture2D(t,v+o*px).rgb,vec3(12.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.7,2.2,l),1.);}",{t:{value:null},px:{value:new Rt}}),this.bl=Cu("uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.16;float w[6];w[0]=.15;w[1]=.12;w[2]=.08;w[3]=.045;w[4]=.02;w[5]=.008;for(int i=0;i<6;i++){vec2 o=d*(float(i)*1.6+1.);c+=(texture2D(t,v+o).rgb+texture2D(t,v-o).rgb)*w[i];}gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new Rt}}),this.fin=Cu(`uniform sampler2D t,b,sg;uniform float ls;uniform float time,exp_,hurt,asp,gr,dead,flash,gli;
float h(vec2 p){p=fract(p*vec2(443.897,441.423));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 c=v*2.-1.;vec2 q=vec2(c.x,c.y/asp);float r2=dot(q,q);float m=1.+1./(asp*asp);float K=.225;
 vec2 e=c*(1.+K*r2)/(1.+K*m);float tr=floor(time*24.);float fr=floor(v.y*34.);e.x+=(h(vec2(fr*.013+.1,tr*.017+.2))-.5)*step(1.-gli*.55,h(vec2(tr*.031+.3,fr*.021+.4)))*.22*gli;vec2 s=e*(.0016+.0032*r2+hurt*.006)+vec2(gli*.012,0.);
 vec4 bl=ls>.01?texture2D(sg,(vec2(1.,1.)+(v-.5)*.93+.5+vec2(.12,-.10))*.25,2.2):vec4(0.),b2=ls>.35?texture2D(sg,(vec2(2.,1.)+(v.yx-.5)*.9+.5)*.25,2.6):vec4(0.);float bz=mix(.30,1.,smoothstep(.10,.75,r2));bl.a*=bz;b2.a*=bz;float sk=max(bl.a*smoothstep(0.,.35,ls),b2.a*smoothstep(.35,.9,ls)*.9);e+=(bl.rg-.15)*bl.a*.10*ls;
 vec3 a;a.r=texture2D(t,(e+s)*.5+.5).r;a.g=texture2D(t,e*.5+.5).g;a.b=texture2D(t,(e-s)*.5+.5).b;
 a+=texture2D(b,e*.5+.5).rgb*.55;a*=exp_*(1.+flash);a=mix(a,a*vec3(.42,.02,.015)+vec3(.030,.001,.001),clamp(sk*1.15,0.,.94));a*=1.-.70*smoothstep(.30,1.25,r2);a*=1.-smoothstep(1.02,1.30,r2*.94);
 a=aces(a);float l=dot(a,vec3(.3,.59,.11));a=mix(vec3(l),a,.84*(1.-dead*.9))*vec3(.97,1.01,.985)+vec3(.010,.014,.014);
 a=mix(a,a*vec3(1.1,.35,.3)+vec3(.10,0.,0.),hurt*smoothstep(.1,1.1,r2));
 a=pow(max(a,0.),vec3(1./2.2));float n=h(v*vec2(asp,1.)+fract(time*7.13))-.5;a+=n*gr*(1.15-l);gl_FragColor=vec4(a,1.);}`,{t:{value:null},b:{value:null},time:{value:0},exp_:{value:1},hurt:{value:0},asp:{value:1},gr:{value:.06},dead:{value:0},flash:{value:0},gli:{value:0},sg:{value:null},ls:{value:0}})}size(t,e){this.a.setSize(t,e);let n=Math.max(1,t>>2),i=Math.max(1,e>>2);this.b.setSize(n,i),this.c.setSize(n,i),this.br.uniforms.px.value.set(1/t,1/e),this.px=[1/n,1/i],this.fin.uniforms.asp.value=t/e}draw(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}render(t,e){this.r.setRenderTarget(this.a),this.r.render(t,e),this.br.uniforms.t.value=this.a.texture,this.draw(this.br,this.b);let n=this.bl.uniforms;for(let i of[1,2.4])n.t.value=this.b.texture,n.d.value.set(this.px[0]*i,0),this.draw(this.bl,this.c),n.t.value=this.c.texture,n.d.value.set(0,this.px[1]*i),this.draw(this.bl,this.b);this.fin.uniforms.t.value=this.a.texture,this.fin.uniforms.b.value=this.b.texture,this.draw(this.fin,null)}dispose(){this.a.dispose(),this.b.dispose(),this.c.dispose()}},Iu=(r,t)=>{let e=document.createElement("canvas");e.width=e.height=r,t(e.getContext("2d"),r);let n=new hs(e);return n.colorSpace=ve,n},wp=()=>Iu(256,(r,t)=>{r.fillStyle="#000",r.fillRect(0,0,t,t);let e=r.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);for(let[n,i]of[[0,255],[.2,245],[.3,165],[.36,175],[.42,120],[.7,72],[.86,60],[.94,20],[1,0]])e.addColorStop(n,`rgb(${i},${Math.round(i*.97)},${Math.round(i*.9)})`);r.fillStyle=e,r.fillRect(0,0,t,t)}),ny=()=>Iu(64,(r,t)=>{let e=r.createRadialGradient(32,32,0,32,32,30);e.addColorStop(0,"rgba(0,0,0,1)"),e.addColorStop(.2,"rgba(4,4,4,1)"),e.addColorStop(.27,"rgba(120,112,100,.95)"),e.addColorStop(.45,"rgba(90,84,76,.55)"),e.addColorStop(1,"rgba(60,56,50,0)"),r.fillStyle=e,r.fillRect(0,0,t,t),r.strokeStyle="rgba(12,11,10,.7)";for(let n=0;n<6;n++){let i=n*1.05+Math.random();r.lineWidth=.6+Math.random(),r.beginPath(),r.moveTo(32+Math.cos(i)*7,32+Math.sin(i)*7),r.lineTo(32+Math.cos(i+.2)*(14+Math.random()*12),32+Math.sin(i+.2)*(14+Math.random()*12)),r.stroke()}}),iy=()=>Iu(128,(r,t)=>{r.globalCompositeOperation="lighter";let e=r.createRadialGradient(64,64,0,64,64,40);e.addColorStop(0,"rgba(255,250,225,1)"),e.addColorStop(.3,"rgba(255,200,110,.8)"),e.addColorStop(1,"rgba(255,110,20,0)"),r.fillStyle=e,r.fillRect(0,0,t,t);for(let n=0;n<9;n++){let i=n/9*6.28+Math.random()*.4,s=30+Math.random()*32;r.fillStyle="rgba(255,180,80,.35)",r.beginPath(),r.moveTo(64+Math.cos(i+1.5)*7,64+Math.sin(i+1.5)*7),r.lineTo(64+Math.cos(i)*s,64+Math.sin(i)*s),r.lineTo(64-Math.cos(i+1.5)*7,64-Math.sin(i+1.5)*7),r.fill()}}),br=700,sy=new D,tc=class{constructor(t,e){this.scene=t;let n=this.pg=new ye;this.p=new Float32Array(br*3),this.c=new Float32Array(br*4),this.s=new Float32Array(br),this.d=Array.from({length:br},()=>({l:0})),this.i=0,n.setAttribute("position",new fe(this.p,3)),n.setAttribute("c",new fe(this.c,4)),n.setAttribute("s",new fe(this.s,1)),this.pm=new ze({transparent:!0,depthWrite:!1,uniforms:{h:{value:600}},vertexShader:"attribute vec4 c;attribute float s;uniform float h;varying vec4 k;void main(){k=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=c.a>0.?max(1.,s*h/-m.z):0.;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 k;void main(){float r=length(gl_PointCoord-.5)*2.;float a=k.a*(1.-smoothstep(.15,1.,r));if(a<.004)discard;gl_FragColor=vec4(k.rgb,a);}"});let i=new Mi(n,this.pm);i.frustumCulled=!1,t.add(i);let s=new Pn(.09,.09);this.hm=new yi(s,new Ne({map:ny(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,roughness:1}),80),this.hm.count=0,this.hi=0,this.hm.frustumCulled=!1,t.add(this.hm),this.fl=[0,1,2].map(()=>{let l=new Ln(16756832,0,9,2),c=new os(new Hi({map:iy(),blending:si,depthWrite:!1,transparent:!0}));return c.visible=!1,t.add(l,c),{l,s:c,t:0}}),this.fi=0;let a=new us(.0048,.0048,.019,8),o=new Ne({color:13081157,metalness:1,roughness:.3});this.cs=Array.from({length:14},()=>{let l=new Qt(a,o);return l.visible=!1,t.add(l),{m:l,v:new D,t:0}}),this.ci=0,this.casq=e}part(t,e,n,i,s,a,o,l,c,h,d,u,f=0,p=0){let _=this.i=(this.i+1)%br,m=this.d[_];Object.assign(m,{vx:i,vy:s,vz:a,l:o,m:o,a:u,g:f,w:p}),this.p.set([t,e,n],_*3),this.c.set([c,h,d,u],_*4),this.s[_]=l}impacto(t,e,n){let i=()=>Math.random()-.5,s=n==="metal";if(s)for(let o=0;o<12;o++)this.part(t.x,t.y,t.z,e.x*3+i()*4,e.y*3+i()*4+1,e.z*3+i()*4,.15+Math.random()*.3,.012,9,5,1.6,1,9);for(let o=0;o<7;o++)this.part(t.x,t.y,t.z,e.x*(.5+Math.random())+i(),e.y+i()+.2,e.z*(.5+Math.random())+i(),.5+Math.random()*.7,.08,.2,.19,.17,s?.1:.3,.3,.35);if(!s)for(let o=0;o<6;o++)this.part(t.x,t.y,t.z,e.x*2+i()*2,e.y*2+i()*2+1,e.z*2+i()*2,.6,.014,.2,.19,.16,1,9);let a=this.o||(this.o=new ie);a.position.copy(t).addScaledVector(e,.003),a.lookAt(sy.copy(t).add(e)),a.rotateZ(Math.random()*6),a.scale.setScalar(s?.6:.8+Math.random()*.5),a.updateMatrix(),this.hm.setMatrixAt(this.hi,a.matrix),this.hi=(this.hi+1)%80,this.hm.count=Math.min(80,Math.max(this.hm.count,this.hi||80)),this.hm.instanceMatrix.needsUpdate=!0}sangre(t,e,n=1){let i=()=>Math.random()-.5;for(let s=0;s<7*n;s++)this.part(t.x,t.y,t.z,e.x*(.6+Math.random()*2.6)+i()*1.5,i()*1.2+.5,e.z*(.6+Math.random()*2.6)+i()*1.5,.3+Math.random()*.4,.07,.085,.004,.003,.5,2.5,.5);for(let s=0;s<13*n;s++)this.part(t.x,t.y,t.z,e.x*(1+Math.random()*4)+i()*2.4,i()*2.4+1.3,e.z*(1+Math.random()*4)+i()*2.4,.9,.012+Math.random()*.016,.11,.004,.003,1,9);for(let s=0;s<3*n;s++)this.part(t.x,t.y,t.z,-e.x*1.2+i(),.6+i(),-e.z*1.2+i(),.4,.05,.09,.004,.003,.45,3,.3)}fogonazo(t,e,n){let i=this.fl[this.fi=(this.fi+1)%3];i.t=.045,i.l.position.copy(t).addScaledVector(e,.12),i.l.intensity=26,i.s.position.copy(t).addScaledVector(e,.05),i.s.scale.setScalar((n?.2:.42)*(.8+Math.random()*.5)),i.s.material.rotation=Math.random()*6,i.s.visible=!0;for(let s=0;s<4;s++)this.part(t.x,t.y,t.z,e.x*(.6+s*.35)+(Math.random()-.5)*.3,.25+Math.random()*.2,e.z*(.6+s*.35)+(Math.random()-.5)*.3,.5+Math.random()*.5,.05,.3,.3,.29,.1,-.2,.32)}casquillo(t,e){let n=this.cs[this.ci=(this.ci+1)%14];n.m.position.copy(t),n.v.copy(e),n.t=2.5,n.b=0,n.m.visible=!0}update(t){for(let e=0;e<br;e++){let n=this.d[e];if(n.l<=0)continue;n.l-=t;let i=e*3;n.vy-=n.g*t;let s=n.g>5?1:Math.exp(-t*2.4);n.vx*=s,n.vz*=s,n.g<=5&&(n.vy*=s),this.p[i]+=n.vx*t,this.p[i+1]=Math.max(.01,this.p[i+1]+n.vy*t),this.p[i+2]+=n.vz*t,this.s[e]+=n.w*t,this.c[e*4+3]=n.l>0?n.a*Math.min(1,n.l/n.m*1.4):0}for(let e of["position","c","s"])this.pg.attributes[e].needsUpdate=!0;for(let e of this.fl)e.t>0&&(e.t-=t,e.t<=0&&(e.l.intensity=0,e.s.visible=!1));for(let e of this.cs)e.t>0&&(e.t-=t,e.v.y-=9.8*t,e.m.position.addScaledVector(e.v,t),e.m.rotation.x+=t*e.v.length()*9,e.m.rotation.z+=t*e.v.length()*6,e.m.position.y<.006&&(e.m.position.y=.006,e.b++||this.casq(e.m.position),e.v.y=Math.abs(e.v.y)*.32,e.v.x*=.5,e.v.z*=.5),e.t<=0&&(e.m.visible=!1))}}});var pn,zt,ec,Li,Ep,Pu,nc,Rp=rn(()=>{Pi();ql();pn=D,zt=Math.random,ec=190,Li=new ie,Ep=new pe,Pu=new pn(0,0,1),nc=class{constructor(t,e,n,i,s){this.scene=t,this.fx=n,this.son=i,this.max=s?90:ec,this.g=new de,t.add(this.g),this.pl=[0,0,0];let a=e.tex.sangre,o=new Pn(1,1),l=o.attributes.uv;for(let h=0;h<4;h++)l.setY(h,1-l.getY(h));this.cel=new In(new Float32Array(ec),1),this.lit=new In(new Float32Array(ec*4),4),o.setAttribute("aCel",this.cel),o.setAttribute("aLit",this.lit),this.mat=Sa(new Ne({map:a.c,normalMap:a.n,roughness:.1,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),"inst"),this.im=new yi(o,this.mat,ec),this.im.count=0,this.im.frustumCulled=!1,this.im.receiveShadow=!0,this.im.renderOrder=2,this.g.add(this.im),this.i=0,this.crece=[],this.piezas={};let c=null;e.zombi.scene.traverse(h=>{h.isMesh&&!c&&(c=h.material)}),this.piel=c.clone(),this.piel.color.set(11049104),this.piel.side=Ee,this.carne=new Ne({color:3803143,roughness:.32,side:Ee}),e.gore.scene.traverse(h=>{let d=/^g_(cabeza|brazoL|brazoR|piernaL|piernaR)/.exec(h.name)||h.parent&&/^g_(cabeza|brazoL|brazoR|piernaL|piernaR)/.exec(h.parent.name);h.isMesh&&d&&(this.piezas[d[1]]=this.piezas[d[1]]||[]).push([h.geometry,h.material.name==="carne"?this.carne:this.piel])}),this.tz=[0,1,2].map(h=>{let d=new ds(1,1),u=d.attributes.position,f={};for(let p=0;p<u.count;p++){let _=[u.getX(p),u.getY(p),u.getZ(p)].map(m=>m.toFixed(2)).join();f[_]=f[_]||.55+zt()*.75,u.setXYZ(p,u.getX(p)*f[_]*1.4,u.getY(p)*f[_]*.7,u.getZ(p)*f[_])}return d.computeVertexNormals(),d}),this.gibs=Array.from({length:s?16:34},()=>{let h=new de;return h.visible=!1,this.g.add(h),{o:h,v:new pn,w:new pn,t:0}}),this.gi=0,this.chorros=[]}limpia(){this.im.count=0,this.i=0,this.crece=[],this.chorros=[];for(let t of this.gibs)t.t=0,t.o.visible=!1}mancha(t,e,n,i,s=zt()*6.28,a=0){let o=this.i;this.i=(this.i+1)%this.max,this.im.count=Math.max(this.im.count,o+1),this.crece=this.crece.filter(h=>h.k!==o);let l={k:o,p:t.clone().addScaledVector(e,.012+o%40*4e-4),q:new pe,tam:n,t:0,d:a};Math.abs(e.y)>.5?l.q.setFromUnitVectors(Pu,e).multiply(Ep.setFromAxisAngle(Pu,s)):(Li.position.set(0,0,0),Li.up.set(0,1,0),Li.lookAt(e),l.q.copy(Li.quaternion),s&&l.q.multiply(Ep.setFromAxisAngle(Pu,s))),wa(t.x+e.x*.1,t.y+e.y*.1+.02,t.z+e.z*.1,e.x,e.y,e.z,this.pl,!1);let c=h=>Math.sqrt(Math.min(1,h/2.5));this.lit.setXYZW(o,c(this.pl[0]),c(this.pl[1]),c(Vl(t.x,t.z)*.4),.9),this.cel.setX(o,i),this.lit.needsUpdate=this.cel.needsUpdate=!0,this.pone(l,a?.12:1),a&&this.crece.push(l)}pone(t,e){Li.position.copy(t.p),Li.quaternion.copy(t.q),Li.scale.setScalar(t.tam*e),Li.updateMatrix(),this.im.setMatrixAt(t.k,Li.matrix),this.im.instanceMatrix.needsUpdate=!0}suelo(t,e,n){let i=di(t,e,n,1e-6,-1,1e-6,4);return i?e-i.t:0}impacto(t,e,n=1){this.fx.sangre(t,e,n);let i=di(t.x,t.y,t.z,e.x,e.y,e.z,3.2);if(i&&i.ax!==1){let s=t.clone().addScaledVector(e,i.t),a=new pn().setComponent(i.ax,i.sg),o=i.t<1.5;this.mancha(s,a,(o?.75:.5)*(.7+n*.45)+i.t*.25,o&&zt()<.4+n*.2?8+(zt()*2|0):4+(zt()*4|0),o?0:zt()*6.28)}for(let s=0;s<1+n;s++){let a=.3+zt()*1.5,o=t.x+e.x*a+(zt()-.5)*.7,l=t.z+e.z*a+(zt()-.5)*.7;un(t.x,t.y,t.z,o,t.y,l)||this.mancha(new pn(o,this.suelo(o,t.y,l),l),new pn(0,1,0),.4+zt()*.7*n,zt()<.6?15:4+(zt()*4|0))}}charco(t,e=1.7){this.mancha(new pn(t.x,this.suelo(t.x,t.y+.4,t.z),t.z),new pn(0,1,0),e,zt()*4|0,zt()*6.28,5)}gib(t,e,n,i=1){let s=this.gibs[this.gi=(this.gi+1)%this.gibs.length],a=this.piezas[t];if(s.o.clear(),a)for(let[o,l]of a){let c=new Qt(o,l);c.castShadow=!0,s.o.add(c)}else{let o=new Qt(this.tz[zt()*3|0],zt()<.75?this.carne:this.piel);o.scale.setScalar(i),s.o.add(o)}return s.gordo=a?.09:i,s.o.position.copy(e),s.o.rotation.set(zt()*6,zt()*6,zt()*6),s.v.copy(n),s.w.set(zt()-.5,zt()-.5,zt()-.5).multiplyScalar(a?14:24),s.t=26,s.n=0,s.quieto=!1,s.p=!!a,s.o.visible=!0,s}revienta(t,e){for(let n=0;n<11;n++)this.gib("",t,new pn(e.x*2.6+(zt()-.5)*4,1+zt()*3,e.z*2.6+(zt()-.5)*4),.016+zt()*.034);this.fx.sangre(t,e,3.2),this.impacto(t,e,2.2),this.son.play("revienta",t,!1)}arranca(t,e,n){this.gib(t,e,new pn(n.x*2.4+(zt()-.5)*1.5,1.6+zt()*1.4,n.z*2.4+(zt()-.5)*1.5));for(let i=0;i<4;i++)this.gib("",e,new pn(n.x+(zt()-.5)*3,1+zt()*2,n.z+(zt()-.5)*3),.014+zt()*.02);this.impacto(e,n,1.5),this.son.play("revienta",e,!1)}chorro(t,e,n){this.chorros.push({h:t,off:e,t:n,d:n})}update(t){for(let e of[...this.crece]){e.t+=t;let n=Math.min(1,e.t/e.d);this.pone(e,.12+.88*Math.sqrt(n)),n>=1&&this.crece.splice(this.crece.indexOf(e),1)}for(let e of[...this.chorros]){if(e.t-=t,e.t<=0){this.chorros.splice(this.chorros.indexOf(e),1);continue}let n=e.h.localToWorld(e.off.clone()),i=.45+.55*Math.max(0,Math.sin(e.t*13)),s=e.t/e.d;for(let a=0;a<3;a++)this.fx.part(n.x,n.y,n.z,(zt()-.5)*.9,(1.2+zt()*1.4)*i*s,(zt()-.5)*.9,.7,.018+zt()*.02,.1,.004,.003,.95,9);zt()<t*5&&this.mancha(new pn(n.x+(zt()-.5)*.6,this.suelo(n.x,n.y,n.z),n.z+(zt()-.5)*.6),new pn(0,1,0),.3+zt()*.4,15)}for(let e of this.gibs){if(e.t<=0)continue;if(e.t-=t,e.t<=0){e.o.visible=!1;continue}if(e.quieto){e.t<1.5&&(e.o.position.y-=t*.08);continue}let n=e.o,i=n.position,s=e.v;s.y-=9.8*t;let a=s.length()*t;if(a>1e-5){let o=di(i.x,i.y,i.z,s.x*t/a||1e-6,s.y*t/a||1e-6,s.z*t/a||1e-6,a+e.gordo*.6);if(o){let l=new pn().setComponent(o.ax,o.sg),c=s.dot(l);e.n<3&&c<-1.2&&(this.mancha(i.clone().addScaledVector(s,t*Math.max(0,o.t-.002)/a),l,e.p?.55+zt()*.4:.14+zt()*.24,4+(zt()*4|0)),e.p&&this.son.play("golpe",i,!1),e.n++),s.addScaledVector(l,-1.28*c),s.multiplyScalar(.55),e.w.multiplyScalar(.45),o.ax===1&&o.sg>0&&s.length()<.55&&(e.quieto=!0,i.y=Math.max(e.gordo*.5,i.y-o.t+e.gordo*.55),e.p&&this.charco(i,.9))}else i.addScaledVector(s,t)}n.rotation.x+=e.w.x*t,n.rotation.y+=e.w.y*t,n.rotation.z+=e.w.z*t,zt()<t*26&&this.fx.part(i.x,i.y,i.z,0,0,0,.6,.014,.1,.004,.003,.9,9)}}}});function W(r,t,e,n){let i=document.createElement(r);return t&&(i.className=t),e!=null&&(i.textContent=e),n&&i.addEventListener("click",n),i}var Wt,Cp,Lu=rn(()=>{Wt=(r,...t)=>{for(let e of t)e&&r.append(e);return r},Cp=`
.d3 .obj{left:50%;top:12.5%;transform:translateX(-50%);text-align:center;white-space:nowrap}.d3 .obj .bote{color:#f2c230;font-size:1.15em;margin-bottom:.15em}.d3 .obj i{display:inline-block;font-style:normal;margin-right:.55em;color:#46ff9a}
.d3 .sale{left:50%;top:62%;width:min(300px,56vw);transform:translateX(-50%);text-align:center;color:#46ff9a;padding-bottom:12px}.d3 .sale i{position:absolute;left:0;bottom:0;height:6px;width:0;background:#46ff9a}.d3 .sale.malo{color:#ff6a58}.d3 .sale.malo i{background:#ff6a58}
.d3 .modo{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}.d3 .modo button{text-align:left;line-height:1.25}.d3 .modo small{display:block;font-weight:600;opacity:.82}
.d3{position:fixed;inset:0;z-index:20;background:#050607;color:#eef1ea;font:600 16px Rajdhani,"Segoe UI",sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none}
.d3 *{box-sizing:border-box}.d3 canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:default}
.d3 .hide{display:none!important}
.d3 .osd{position:absolute;inset:0;pointer-events:none;font:700 clamp(12px,1.7vmin + 4px,18px) Consolas,"Courier New",monospace;text-shadow:0 1px 3px #000,0 0 2px #000}
.d3 .osd>div{position:absolute}.d3 .rec{left:3.2%;top:4.5%}.d3 .rec i{display:inline-block;width:.75em;height:.75em;border-radius:50%;background:#e0231c;margin-right:.5em;animation:d3b 1.2s steps(2) infinite}@keyframes d3b{50%{opacity:.15}}
.d3 .fecha{right:3.2%;top:4.5%;text-align:right;line-height:1.45}
.d3 .marc{left:50%;top:3.6%;transform:translateX(-50%);display:flex;gap:.7em;align-items:center;font:400 clamp(18px,3.4vmin,30px) "Black Ops One",Impact,sans-serif}.d3 .marc small{font:700 .5em Consolas,monospace;opacity:.85;min-width:3.2em;text-align:center}.d3 .azul{color:#8fc7ff}.d3 .rojo{color:#ff8a7a}
.d3 .vida{left:3.2%;bottom:5%;line-height:1.3}.d3 .vida b{font-size:1.7em}.d3 .bal{right:3.2%;bottom:5%;text-align:right;line-height:1.3}.d3 .bal b{font-size:1.9em}
.d3 .mira{left:50%;top:50%;width:4px;height:4px;margin:-2px;border-radius:50%;background:rgba(240,255,240,.75);box-shadow:0 0 2px #000;transition:opacity .12s}
.d3 .acierto{left:50%;top:50%;width:26px;height:26px;margin:-13px;opacity:0;background:linear-gradient(45deg,transparent 46%,#fff 46% 54%,transparent 54%),linear-gradient(-45deg,transparent 46%,#fff 46% 54%,transparent 54%);-webkit-mask:radial-gradient(circle,transparent 5px,#000 6px);mask:radial-gradient(circle,transparent 5px,#000 6px)}
.d3 .bajas{right:3.2%;top:15%;text-align:right;display:flex;flex-direction:column;gap:.3em}.d3 .bajas div{background:rgba(0,0,0,.45);padding:.15em .6em;border-radius:3px}
.d3 .aviso{left:50%;top:27%;transform:translate(-50%,-50%);text-align:center;font:400 clamp(24px,6vmin,56px) "Black Ops One",Impact,sans-serif;width:92%}.d3 .aviso small{display:block;font:700 max(14px,.34em) Rajdhani,sans-serif;opacity:.92;margin-top:.3em}
.d3 .pan{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:14px;background:radial-gradient(ellipse at center,rgba(6,8,8,.55),rgba(2,3,3,.9));overflow:auto;touch-action:pan-y}
.d3 .caja{width:min(860px,100%);max-height:100%;overflow:auto;background:rgba(12,15,15,.94);border:1px solid rgba(255,255,255,.13);padding:clamp(14px,3vmin,28px);border-radius:6px}
.d3 h1{font:400 clamp(24px,5.4vmin,44px) "Black Ops One",Impact,sans-serif;margin:0;color:#f4f1e6;letter-spacing:.01em}.d3 h1 em{font-style:normal;color:#e8483c}.d3 h2{font:400 18px "Black Ops One",Impact,sans-serif;margin:0 0 8px;color:#f2c230}.d3 p{margin:.4em 0 1em;color:#c3cbc4;line-height:1.35;user-select:text}
.d3 .fila{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.d3 .cols{display:grid;grid-template-columns:1fr 1fr;gap:clamp(12px,2.4vmin,24px);margin-top:14px}@media(max-width:640px){.d3 .cols{grid-template-columns:1fr}}
.d3 button{min-height:44px;padding:9px 17px;border:1px solid rgba(255,255,255,.2);background:#1d2422;color:#f4f1e6;font:700 16px Rajdhani,sans-serif;border-radius:4px;cursor:pointer;touch-action:manipulation}.d3 button:hover{background:#2b3532}.d3 button:focus-visible,.d3 input:focus-visible{outline:2px solid #f2c230;outline-offset:2px}.d3 button.p{background:#b5281f;border-color:#e8594c}.d3 button.p:hover{background:#d13328}.d3 button.on{background:#f2c230;color:#15120a;border-color:#f2c230}.d3 button:disabled{opacity:.4;cursor:not-allowed}
.d3 input[type=text]{width:8.2em;min-height:44px;background:#070909;border:1px solid rgba(255,255,255,.3);color:#fff;font:700 20px Consolas,monospace;text-align:center;text-transform:uppercase;letter-spacing:.15em;border-radius:4px;user-select:text}.d3 input[type=range]{width:100%;accent-color:#f2c230;touch-action:pan-x}
.d3 .cod{font:700 clamp(32px,8vmin,60px) Consolas,monospace;letter-spacing:.14em;color:#f2c230;user-select:text}.d3 .sitio{display:flex;justify-content:space-between;gap:10px;padding:9px 12px;background:rgba(255,255,255,.055);margin-bottom:6px;border-left:4px solid #777}.d3 .sitio.a{border-color:#4a9ff0}.d3 .sitio.r{border-color:#e8594c}.d3 .sitio span:last-child{color:#a9b3ab}
.d3 .barra{height:6px;background:rgba(255,255,255,.13);margin-top:16px}.d3 .barra i{display:block;height:100%;width:0;background:#f2c230;transition:width .15s}
.d3 table{width:100%;border-collapse:collapse;margin:12px 0}.d3 td,.d3 th{padding:7px 8px;text-align:left;border-bottom:1px solid rgba(255,255,255,.09)}.d3 td+td,.d3 th+th{text-align:right;font-variant-numeric:tabular-nums}
.d3 .tac{position:absolute;inset:0}.d3 .tac div{position:absolute;border-radius:50%;border:2px solid rgba(255,255,255,.38);background:rgba(10,14,14,.32);display:flex;align-items:center;justify-content:center;font:700 12px Rajdhani,sans-serif;color:rgba(255,255,255,.88)}.d3 .tac .base{width:118px;height:118px;left:26px;bottom:64px}.d3 .tac .palo{width:50px;height:50px;left:60px;bottom:98px;background:rgba(255,255,255,.28)}.d3 .tac .hundido{background:rgba(242,194,48,.45)}
.d3 .nota{color:#f2c230;min-height:1.4em}`});var ic,ke,ry,Ca,Zn,Ss,Pp,Lp,ay,sc,rc,Ip,Sr,oy,ac,Np=rn(()=>{Pi();ql();Ru();Lu();ic=D,ke=Math.random,ry=(r,t,e)=>Math.max(t,Math.min(e,r)),Ca=r=>Math.atan2(Math.sin(r),Math.cos(r)),Zn=(r,t,e)=>Number.isFinite(r)?ry(r,t,e):0,Ss=[{n:"Tranquilo",d:"Pocos, pero ya no perdonan.",cap:6,ini:4,cada:11,vel:2.5,hp:105,dano:15,vista:10,x:.7},{n:"Normal",d:"Corren, muerden fuerte y vienen en grupo.",cap:10,ini:7,cada:6,vel:3.6,hp:145,dano:22,vista:14,x:1},{n:"Pesadilla",d:"Una horda que corre tanto como t\xFA. M\xE1s bote.",cap:13,ini:8,cada:4.5,vel:4.2,hp:170,dano:25,vista:17,x:1.6}],Pp=150,Lp=3,ay=[150,200,300,400,500,600,700,800,900],sc=3.5,rc=1.7,Ip=["#5a6455","#6b5a48","#4a5560","#70685c","#5c4444","#3f4a3c"],Sr=r=>[r?15.4:-15.4,0],oy=r=>r<100&&r>86||r<48&&r>34,ac=class{constructor(t,e){this.j=t,this.D=Ss[e]||Ss[1],this.bote=0,this.mal=null,this.pr=0,this.zs=[],this.gemT=3,this.pit=0,this.nac=this.D.cada,this.on=1,this.g=new de,t.scene.add(this.g);for(let n=0;n<this.D.cap;n++){let i=new $l(t.res.zombi,Ip[n%Ip.length],n);i.root.visible=!1,this.g.add(i.root),this.zs.push({id:"z"+n,i:n,zombi:!0,name:"Zombi",team:9,pos:new ic(0,0,0),vel:new ic,yaw:0,crk:0,luz:!1,alive:!1,st:0,hp:0,k:0,d:0,path:[],t:0,cd:0,atq:0,lento:0,mt:0,cut:0,pie:0,tx:0,tz:0,li:.4,v:.85+n*.37%.35,op:i})}this.maletin(),this.uO=W("div","obj"),this.uF=W("i","","\u25B2"),this.uT=W("span"),this.uB=W("div","bote"),this.uO.append(this.uB,this.uF,this.uT),t.osd.append(this.uO),this.uP=W("div","sale hide"),this.uPi=W("i"),this.uP.append(W("span","","SACANDO EL MALET\xCDN"),this.uPi),t.osd.append(this.uP)}maletin(){let t=this.caja=new de,e=(a,o,l)=>new Ne({color:a,roughness:o,metalness:l}),n=(a,o,l,c,h,d,u)=>{let f=new Qt(new yn(c,h,d),u);f.position.set(a,o,l),f.castShadow=!0,t.add(f)},i=e(8224899,.38,.9),s=e(1118739,.6,.2);n(0,.16,0,.46,.32,.13,i);for(let a of[.05,.11,.17,.23,.29])n(0,a,0,.44,.012,.142,i);for(let a of[-.225,.225])for(let o of[.02,.3])n(a,o,0,.05,.05,.15,s);n(0,.16,0,.47,.008,.136,s);for(let a of[-.13,.13])n(a,.325,0,.04,.02,.05,s);for(let a of[-.07,.07])n(a,.345,0,.018,.05,.02,s);n(0,.372,0,.158,.02,.026,s),this.led=new Qt(new ea(.014,8,6),new Be({color:16719888})),this.led.position.set(.18,.335,0),t.add(this.led),this.luz=new Ln(16723989,0,3.2,2),this.luz.position.set(0,.55,0),t.add(this.luz),this.g.add(t),t.visible=!1,this.zona=new Qt(new ta(rc-.09,rc,48),new Be({color:4652954,transparent:!0,opacity:.55,depthWrite:!1})),this.zona.rotation.x=-Math.PI/2,this.zona.position.y=.02,this.g.add(this.zona)}get vivos(){return this.zs.filter(t=>t.alive)}quien(){return this.mal&&this.mal.q?this.j.ents.get(this.mal.q):null}ronda(t){this.bote+=Math.round((ay[t-1]||900)*this.D.x/10)*10;let e=0,n=0;for(let i=0;i<60&&([e,n]=vr(),!(Math.abs(e)<1.8));i++);this.mal={x:e,z:n,q:null},this.pr=0,this.nac=this.D.cada;for(let i of this.zs)i.alive=!1,i.st=0;for(let i=0;i<this.D.ini;i++)this.nace(9)}nace(t=8){let e=this.zs.find(i=>i.st===0);if(!e)return;let n=[...this.j.ents.values()].filter(i=>i.alive);for(let i=0;i<40;i++){let[s,a]=vr();if(!n.some(o=>Math.hypot(o.pos.x-s,o.pos.z-a)<t||Math.hypot(o.pos.x-s,o.pos.z-a)<16&&!un(s,1.5,a,o.pos.x,1.5,o.pos.z)))return Object.assign(e,{alive:!0,st:1,hp:this.D.hp,path:[],t:0,obj:null,atq:0,cd:0,lento:0,cut:0,pie:0,yaw:ke()*6}),e.pos.set(s,0,a),e.vel.set(0,0,0),e.op.revive(),e}}ruido(t,e){if(this.j.host)for(let n of this.zs)n.alive&&n.pos.distanceTo(t)<e&&(n.obj=[t.x+(ke()-.5)*2,t.z+(ke()-.5)*2],n.t=Math.min(n.t,ke()*.3))}paso(t){let e=this.j,n=[...e.ents.values()],i=this.mal;if(!i)return-1;let s=this.quien();if(i.q&&(!s||!s.alive)&&(i.q=null,s=null,this.pr=0,e.anuncia()),s){i.x=s.pos.x,i.z=s.pos.z;let[o,l]=Sr(s.team),c=Math.hypot(i.x-o,i.z-l)<rc,h=this.pr;if(this.pr=c?this.pr+t:0,(c&&Math.floor(h)!==Math.floor(this.pr)||c!==h>0)&&e.anuncia(),c&&this.ruido(s.pos,14),this.pr>=sc)return s.team}else{let o=n.filter(l=>l.alive&&l.pos.y<.4&&Math.hypot(l.pos.x-i.x,l.pos.z-i.z)<.95)[0];o&&(i.q=o.id,this.cogido(o),e.anuncia())}let a=[0,1].map(o=>n.some(l=>l.team===o&&l.alive));if(!a[0]&&!a[1]||e.tl<=0)return 2;(!a[0]||!a[1])&&e.tl>50&&(e.tl=50,e.anuncia()),this.nac-=t*(this.on<.5?2:1),this.nac<=0&&(this.nac=this.D.cada,this.nace());for(let o of this.zs)this.piensa(o,t);return-1}piensa(t,e){if(t.st===0)return;if(!t.alive){t.t-=e,t.t<=0&&(t.st=0);return}let n=this.j,i=this.D;if(t.cd-=e,t.lento=Math.max(0,t.lento-e),t.t-=e,t.atq>0){let f=t.atq;t.atq-=e;let p=t.pre,_=p?Math.hypot(p.pos.x-t.pos.x,p.pos.z-t.pos.z):0;if(p&&f>.35&&_>.7){let m=Math.min(1,e*14),g=(t.cut&8?1.6:3.4)/_;t.vel.x+=((p.pos.x-t.pos.x)*g-t.vel.x)*m,t.vel.z+=((p.pos.z-t.pos.z)*g-t.vel.z)*m,t.pos.x+=t.vel.x*e,t.pos.z+=t.vel.z*e,_r(t.pos,.27,1.75),t.yaw=Math.atan2(-(p.pos.x-t.pos.x),-(p.pos.z-t.pos.z))}else t.vel.set(0,0,0);f>.35&&t.atq<=.35&&t.pre&&t.pre.alive&&t.pre.pos.distanceTo(t.pos)<1.55&&this.muerde(t,t.pre),t.atq<=0&&(t.st=2,t.cd=.3);return}if(t.scan=(t.scan||ke()*.2)-e,t.scan<=0){t.scan=.2;let f=null,p=i.vista*(this.on<.5?1.3:1);for(let _ of n.ents.values()){if(!_.alive)continue;let m=_.pos.distanceTo(t.pos)*(this.mal&&this.mal.q===_.id?.7:1);m<p&&(m<2||!un(t.pos.x,1.5,t.pos.z,_.pos.x,_.pos.y+1.1,_.pos.z))&&(f=_,p=m)}if(f&&!t.pre){this.voz(t,"grito"),t.t=0;for(let _ of this.zs)_!==t&&_.alive&&!_.pre&&!_.obj&&_.pos.distanceTo(t.pos)<7&&(_.obj=[f.pos.x,f.pos.z],_.t=ke()*.4)}f&&(t.pre=f,t.pierde=2.5)}t.pre&&(t.pierde-=e)<=0&&(t.obj=[t.pre.pos.x,t.pre.pos.z],t.pre=null),t.pre&&!t.pre.alive&&(t.pre=null);let s=t.pre,a=s||t.obj;t.st=a?2:1;let o=s?Math.hypot(s.pos.x-t.pos.x,s.pos.z-t.pos.z):99;if(s&&o<(t.cut&8?1.1:1.75)&&s.pos.y<.9&&t.cd<=0){t.atq=.8,t.st=3,t.yaw=Math.atan2(-(s.pos.x-t.pos.x),-(s.pos.z-t.pos.z)),this.voz(t,"mord");return}if(t.t<=0||!t.path.length){let f=s?[s.pos.x,s.pos.z]:t.obj||vr();t.path=Xl(t.pos.x,t.pos.z,f[0],f[1]),t.t=s?.45+ke()*.25:5+ke()*3,t.path.length||(t.obj=null,s||(t.t=1))}for(;t.path.length&&Math.hypot(t.path[0][0]-t.pos.x,t.path[0][1]-t.pos.z)<.4;)t.path.shift(),!t.path.length&&!s&&(t.obj=null);let l=0,c=0,h=s&&o<2?[s.pos.x,s.pos.z]:t.path[0];if(h){l=h[0]-t.pos.x,c=h[1]-t.pos.z;let f=Math.hypot(l,c)||1;l/=f,c/=f}for(let f of this.zs)if(f!==t&&f.alive){let p=t.pos.x-f.pos.x,_=t.pos.z-f.pos.z,m=Math.hypot(p,_);m<.7&&m>.001&&(l+=p/m*.8,c+=_/m*.8)}let d=(a?i.vel:.8)*t.v*(t.lento>0?.45:1)*(t.cut&8?.42:1)*(this.on<.5?1.2:1)*(s&&o<.8?0:1),u=Math.min(1,e*6);t.vel.x+=(l*d-t.vel.x)*u,t.vel.z+=(c*d-t.vel.z)*u,t.pos.x+=t.vel.x*e,t.pos.z+=t.vel.z*e,t.pos.y=0,_r(t.pos,.27,1.75),(l||c)&&(t.yaw=Ca(t.yaw+Ca(Math.atan2(-l,-c)-t.yaw)*Math.min(1,e*7)))}voz(t,e){this.j.son.play(e,t.pos,this.j.tapado(t.pos)),this.j.host&&this.j.env({t:"vz",i:t.i,k:e})}muerde(t,e){let n=this.j;n.own(e)?n.dano(e,this.D.dano,"mord",t):n.env({t:"dz",i:t.i,v:e.id,d:this.D.dano,to:e.id})}herido(t,e,n){if(t.alive){if(t.op.hit=1,t.hp-=e==="cabeza"?200:e==="cuerpo"?36:24,t.lento=e==="pierna"?.9:.18,e==="pierna"&&++t.pie>=2)this.corta(t,t.cut|8,n);else if(e==="cuerpo"&&ke()<.3){let i=[2,4].filter(s=>!(t.cut&s));i.length&&this.corta(t,t.cut|i[ke()*i.length|0],n)}e==="cabeza"&&this.corta(t,t.cut|1,n),n&&(t.pre!==n&&(t.t=0),t.pre=n,t.pierde=3),t.hp<=0&&(this.muerto(t,n),this.j.env({t:"kz",i:t.i,b:n?n.id:"",c:t.cut}))}}corta(t,e,n){let i=e&~t.cut;if(!i)return;t.cut|=e;let s=this.j.gore,a=n?new ic(t.pos.x-n.pos.x,0,t.pos.z-n.pos.z).normalize():new ic(ke()-.5,0,ke()-.5).normalize();for(let[o,l,c]of[[1,"Head",""],[2,"ArmL","brazoL"],[4,"ArmR","brazoR"],[8,"ThighL","piernaL"]]){if(!(i&o))continue;let h=t.op.corta(l);if(!h)continue;t.op.root.updateMatrixWorld(!0);let d=h.h.localToWorld(h.off.clone());o===1?(d.y+=.08,s.revienta(d,a)):s.arranca(c,d,a),s.chorro(h.h,h.off,o===1?2.6:1.8),d.distanceTo(this.j.cam.position)<2.4&&this.j.lente_(.75)}}muerto(t,e){t.alive&&(t.alive=!1,t.st=4,t.t=7,t.atq=0,t.pre=t.obj=null,t.vel.set(0,0,0),t.op.die(),setTimeout(()=>{if(this.j.todo===this&&t.st===4){let n=t.cut&8?[0,0]:[Math.sin(t.yaw),Math.cos(t.yaw)];this.j.gore.charco({x:t.pos.x+n[0]*.9,y:0,z:t.pos.z+n[1]*.9},1.5+ke()*.7)}},650),this.j.son.play("caida",t.pos,this.j.tapado(t.pos)),e&&(e.kz=(e.kz||0)+1,e===this.j.me&&this.j.son.play("baja")))}cogido(t){let e=this.j;e.son.play("coge",t===e.me?null:t.pos,!1),e.me&&e.aviso(t===e.me?"TIENES EL MALET\xCDN":t.team===e.me.team?t.name+" LLEVA EL MALET\xCDN":"EL RIVAL TIENE EL MALET\xCDN",t.team===e.me.team?"Llevadlo a vuestra entrada":"Que no llegue a su entrada",2.2)}datos(){let t=this.mal;return t?{o:[+t.x.toFixed(2),+t.z.toFixed(2),t.q||"",+this.pr.toFixed(2)],bo:this.bote}:{}}lee(t){if(Array.isArray(t.o)){let e=this.mal&&this.mal.q,n=typeof t.o[2]=="string"?t.o[2]:"";this.mal={x:Zn(t.o[0],-17,17),z:Zn(t.o[1],-12,12),q:n||null},this.pr=Zn(t.o[3],0,sc);let i=n&&n!==e&&this.j.ents.get(n);i&&this.cogido(i)}t.bo!==void 0&&(this.bote=Zn(t.bo,0,9e3))}sigue(t){for(let e of this.zs)if(e.alive){let n=Math.min(1,t*9);e.vel.set((e.tx-e.pos.x)*n/t,0,(e.tz-e.pos.z)*n/t),e.pos.x+=(e.tx-e.pos.x)*n,e.pos.z+=(e.tz-e.pos.z)*n,e.yaw+=Ca((e.ty||0)-e.yaw)*n,e.atq=Math.max(0,e.atq-t)}}envia(t){this.nt=(this.nt||0)-t,!(this.nt>0||!this.j.sala||this.j.fase!=="viva"&&this.j.fase!=="cuenta")&&(this.nt=this.j.sala.directo()?.08:.22,this.j.env({t:"z",l:this.zs.filter(e=>e.st).map(e=>[e.i,+e.pos.x.toFixed(2),+e.pos.z.toFixed(2),+Ca(e.yaw).toFixed(2),e.st,e.cut])},!0))}msg(t,e){let n=this.j,i=t===n.sala.host,s=this.zs[e.i];if(e.t==="z"&&i&&Array.isArray(e.l)){let a=new Set;for(let o of e.l.slice(0,16)){let l=Array.isArray(o)&&this.zs[o[0]];if(!l)continue;a.add(l);let c=Zn(o[4],0,4),h=Zn(o[1],-17,17),d=Zn(o[2],-12,12);c<4&&!l.alive&&(l.st===0||l.st===4&&performance.now()-l.mt>3e3)&&(l.alive=!0,l.hp=this.D.hp,l.cut=0,l.pos.set(h,0,d),l.op.revive()),l.alive&&o[5]&&this.corta(l,Zn(o[5],0,15)|0,null),c===3&&l.st!==3&&(l.atq=.8),c<4&&l.alive&&(l.st=c),l.tx=h,l.tz=d,l.ty=Zn(o[3],-4,4)}for(let o of this.zs)a.has(o)||(o.alive=!1,o.st=0)}else if(e.t==="kz"&&i&&s){let a=n.ents.get(e.b);s.alive&&e.c&&this.corta(s,Zn(e.c,0,15)|0,a),this.muerto(s,a),s.mt=performance.now()}else if(e.t==="vz"&&i&&s&&["grito","mord","gem"].includes(e.k))n.son.play(e.k,s.pos,n.tapado(s.pos));else if(e.t==="dz"&&i&&s){let a=n.ents.get(e.v);a&&n.own(a)&&n.dano(a,Zn(e.d,0,40),"mord",s)}else if(e.t==="hz"&&n.host&&s){let a=n.ents.get(e.e);a&&a.id===t&&["cabeza","cuerpo","pierna"].includes(e.z)&&this.herido(s,e.z,a)}else return!1;return!0}dibuja(t){let e=this.j,n=e.fase==="viva",i=n&&oy(e.tl);i!==this.ap&&(this.ap=i,n&&i&&(e.son.play("apagon"),e.aviso("APAG\xD3N","Se mueven m\xE1s r\xE1pido a oscuras",1.8))),this.on+=((i?.03:1)-this.on)*Math.min(1,t*9),je.on.value=this.on*(this.on>.1&&this.on<.8&&ke()<.4?.3:1),this.fr=(this.fr||0)+1;for(let v of this.zs){if(v.op.root.visible=v.st>0,!v.st)continue;let w=v.yaw,y=-Math.sin(w)*v.vel.x-Math.cos(w)*v.vel.z;v.op.root.position.copy(v.pos),v.op.root.rotation.y=w,v.op.mueve(t,y,v.atq||0,v.st>=2,v.cut&8),v.op.sombra(v.pos.distanceToSquared(e.cam.position)<81),(this.fr+v.i)%7===0&&(v.li=e.luzEn(v.pos,1.2)),v.op.light(v.li)}if(n&&(this.gemT-=t,this.gemT<=0)){this.gemT=1.6+ke()*3;let v=this.vivos,w=v[Math.floor(ke()*v.length)];w&&e.son.play("gem",w.pos,e.tapado(w.pos))}let s=this.mal,a=e.me,o=this.caja;if(o.visible=!!s&&n,!s||!a){this.uO.style.display="none";return}let l=this.quien();if(l){o.visible=n&&l!==a;let v=l.yaw;o.position.set(l.pos.x+Math.cos(v)*.36+Math.sin(v)*.1,l.pos.y+.34-l.crk*.3,l.pos.z-Math.sin(v)*.36+Math.cos(v)*.1),o.rotation.set(0,v+Math.PI/2,0)}else o.position.set(s.x,0,s.z),o.rotation.set(0,.6,0);this.pit-=t,this.pit<=0&&n&&(this.pit=this.pr>0?.35:1.3,this.bl=1,e.son.play("pitido",l===a?null:l?l.pos:o.position,l!==a&&e.tapado(l?l.pos:o.position))),this.bl=Math.max(0,(this.bl||0)-t*3),this.luz.intensity=this.bl*2.2,this.led.material.color.setRGB(.3+this.bl*6,.05,.02);let c=Sr(a.team),h=l&&l.team!==a.team?Sr(l.team):c;this.zona.position.set(h[0],.02,h[1]),this.zona.visible=n,this.zona.material.color.set(l&&l.team!==a.team?16730680:4652954),this.zona.material.opacity=.35+.25*Math.sin(e.time*4);let d=l===a||l&&l.team===a.team?c:l?[l.pos.x,l.pos.z]:[s.x,s.z],u=d[0]-a.pos.x,f=d[1]-a.pos.z,p=Ca(Math.atan2(-u,-f)-e.yaw),_=Math.hypot(u,f);this.uO.style.display=n&&a.alive?"":"none",this.uF.style.transform=`rotate(${(-p).toFixed(3)}rad)`;let m=(l===a?"Saca el malet\xEDn":l?l.team===a.team?"Cubre a "+l.name:"Para al rival":"Coge el malet\xEDn")+" \xB7 "+Math.round(_)+" m";this.uT.textContent!==m&&(this.uT.textContent=m);let g="BOTE "+this.bote+" PP";this.uB.textContent!==g&&(this.uB.textContent=g),!e.host&&this.pr>0&&l&&(this.pr=Math.min(sc,this.pr+t)),this.uP.classList.toggle("hide",!(n&&this.pr>0)),this.uP.classList.toggle("malo",!!l&&l.team!==a.team),this.uPi.style.width=Math.min(100,this.pr/sc*100)+"%"}meta(t){let e=this.mal,n=this.quien();return e?n===t?Sr(t.team):n?n.team===t.team?[n.pos.x+(ke()-.5)*3,n.pos.z+(ke()-.5)*3]:[n.pos.x,n.pos.z]:[e.x,e.z]:null}quieto(t){return this.quien()===t&&Math.hypot(t.pos.x-Sr(t.team)[0],t.pos.z-Sr(t.team)[1])<rc*.6}fin(){je.on.value=1;for(let t of this.zs)t.op.dispose();this.caja.traverse(t=>{t.geometry&&(t.geometry.dispose(),t.material.dispose())}),this.zona.geometry.dispose(),this.zona.material.dispose(),this.g.removeFromParent(),this.uO.remove(),this.uP.remove()}}});var dy=kp(()=>{Pi();hp();ql();Sp();Tp();Ru();Ap();Rp();Lu();Np();var He=D,se=Math.random,Fe=(r,t,e)=>Math.max(t,Math.min(e,r)),mn=(r,t,e)=>Number.isFinite(r)?Fe(r,t,e):0,Ia=r=>1.62-.45*r,Pa=15,Dp=5,ly=90,lc={cabeza:120,cuerpo:36,pierna:22},cy={cabeza:"en la cabeza",cuerpo:"en el cuerpo",pierna:"en la pierna"},hy=r=>lc[r]||r==="mord"?r:"",Zi=r=>Math.atan2(Math.sin(r),Math.cos(r)),Tr=(r,t)=>{try{localStorage.setItem(r,JSON.stringify(t))}catch{}},uy=r=>{try{return JSON.parse(localStorage.getItem(r))||{}}catch{return{}}};function oc(r,t,e,n,i,s,a){let o=r.x-e,l=r.z-n,c=t.x*t.x+t.z*t.z,h=o*t.x+l*t.z,d=o*o+l*l-a*a;if(c>1e-6){let u=h*h-c*d;if(u>=0){let f=(-h-Math.sqrt(u))/c,p=r.y+t.y*f;if(f>0&&p>=i&&p<=s)return f}}return-1}function La(r,t,e,n,i,s){let a=r.x-e,o=r.y-n,l=r.z-i,c=a*t.x+o*t.y+l*t.z,h=c*c-(a*a+o*o+l*l-s*s);if(h<0)return-1;let d=-c-Math.sqrt(h);return d>0?d:-1}var Nu=class{constructor(t){this.op=t,this.cfg=Object.assign({tipo:"todo",dif:1,sens:1,mov:matchMedia("(prefers-reduced-motion:reduce)").matches?.3:1,vol:.8,cal:"auto",punto:!0},uy("sz_d3")),this.tactil=matchMedia("(pointer:coarse)").matches,this.keys={},this.ents=new Map,this.fase="menu",this.yaw=0,this.pitch=0,this.time=0,this.modo=1,this.op.char=this.op.chars.find(n=>n.id===this.cfg.ch)||this.op.char,this.stop=!1,this.son=new Kl,this.son.setVol(this.cfg.vol);let e=W("style");e.textContent=Cp,this.dom=W("div","d3"),this.dom.append(e),document.body.append(this.dom),this.pantalla(),this.cargar().catch(n=>{console.error(n),this.panel(Wt(W("div","caja"),W("h1","","NO SE HA PODIDO CARGAR"),W("p","","Puede ser la conexi\xF3n o que tu navegador no admite 3D (WebGL 2). Vuelve a intentarlo."),W("button","p","Volver al men\xFA",()=>this.salir())))})}async cargar(){let t=W("div","caja"),e=W("i"),n=W("p","","Cargando modelos\u2026");Wt(t,W("h1","","DUELO 3D"),n,Wt(W("div","barra"),e)),this.panel(t);let i=C=>{e.style.width=Math.round(C*100)+"%"},s=this.cv=W("canvas");this.dom.prepend(s);let a=this.r=new Dl({canvas:s,antialias:!1,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=ms,a.toneMapping=Dn,a.info.autoReset=!1,this.elegirCalidad();let o=this.op.base,l=new Bl,c=new fs,h={},d=0,u=Wl.length*3+9,f=C=>(d++,i(d/u*.95),C),p=Math.min(8,a.capabilities.getMaxAnisotropy()),_=[],m=(C,O,B)=>c.loadAsync(o+C+".webp").then(q=>{q.flipY=!1,O&&(q.colorSpace=ve),q.anisotropy=O?p:1,B(q),f()});h.sangre={},_.push(m("luz",!1,C=>{h.luz=C}),m("ao",!1,C=>{h.ao=C}),m("sangre_c",!0,C=>{h.sangre.c=C}),m("sangre_n",!1,C=>{h.sangre.n=C}));for(let C of Wl){h[C]={};for(let O of["c","n","r"])_.push(c.loadAsync(o+C+"_"+O+".webp").then(B=>{B.wrapS=B.wrapT=Qn,B.anisotropy=p,O==="c"&&(B.colorSpace=ve),h[C][O]=B,f()}))}let[g,v,w,y,A]=await Promise.all([l.loadAsync(o+"sz9.glb").then(f),l.loadAsync(o+"operador.glb").then(f),l.loadAsync(o+"zombi.glb").then(f),l.loadAsync(o+"mapa.glb").then(f),l.loadAsync(o+"gore.glb").then(f),..._]);if(this.stop)return;this.res={gun:g,op:v,zombi:w,gore:A,tex:h},n.textContent="Preparando el hospital\u2026";let M=this.scene=new zi;M.background=new At(197636),M.fog=new qr(461064,.028),this.mundo=mp(h,y,w),M.add(this.mundo);let x=new zi,S=(C,O,B,q,G,$,X)=>{let Q=new Qt(new yn(q,G,$),X);Q.position.set(C,O,B),x.add(Q)},P=(C,O,B)=>new Be({color:new At(C).multiplyScalar(O),side:B||Nn});S(0,0,0,14,6,14,P(9080968,.16,Xe)),S(0,-2.9,0,14,.1,14,P(4867130,.1));for(let[C,O]of[[-3,-2],[3,2],[0,5],[-4,4]])S(C,2.8,O,2.2,.1,.35,P(15138798,9));S(0,.6,-6.8,4,2,.1,P(16773853,1.1));let R=new fr(a);M.environment=R.fromScene(x,.03).texture,R.dispose();let N=this.cam=new Ie(66,1,.03,60);N.rotation.order="YXZ",M.add(N);let F=(C,O)=>{let B=new ps(16774370,O,34,O?.58:.5,.5,1.6);B.map=this.cookie||(this.cookie=wp()),B.castShadow=C;let q=C?O?1024:512:0;return q&&(B.shadow.mapSize.set(q,q),B.shadow.camera.near=.12,B.shadow.bias=-6e-4,B.shadow.normalBias=.02),M.add(B,B.target),B};this.lin=F(!0,42),this.linR=Array.from({length:this.baja?1:3},()=>F(!0,0)),this.linR.forEach(C=>{C.visible=!1}),this.arma(),this.fx=new tc(M,C=>this.son.play("casq",C)),this.polvo(),this.gore=new nc(M,this.res,this.fx,this.son,this.baja),this.lente=new Ql(a,this.baja?0:4),this.lente.fin.uniforms.sg.value=h.sangre.c,this.lsg=0,this.bote_=new Ln(16773336,0,7,1.6),M.add(this.bote_),this.puntoLuz(),this.medir(),this.eventos(),i(1),N.position.set(-14.5,1.6,0),a.compile(M,N),this.last=performance.now(),this.raf=requestAnimationFrame(C=>this.frame(C)),this.bg=setInterval(()=>{performance.now()-this.last>180&&this.logica(Math.min(1,(performance.now()-this.last)/1e3),!0)},100),this.op.room?this.unirse(this.op.room):this.menu()}elegirCalidad(){let t=this.cfg.cal;this.baja=t==="baja"||t==="auto"&&(this.tactil||(navigator.hardwareConcurrency||8)<=4),this.esc=t==="alta"?1.5:this.baja?.8:1,this.lento=0}medir(){let t=this.dom.clientWidth,e=this.dom.clientHeight,n=Math.min(devicePixelRatio||1,2),i=Math.max(.5,Math.min(n,this.esc*Math.min(1,1500/Math.max(t,1)+.25)));this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.lente.size(Math.max(4,Math.floor(t*i)),Math.max(4,Math.floor(e*i))),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.fx.pm.uniforms.h.value=e*i*.8}polvo(){let t=this.baja?120:320,e=new Float32Array(t*3);for(let s=0;s<t*3;s++)e[s]=se();let n=new ye;n.setAttribute("position",new fe(e,3)),this.pv=new ze({transparent:!0,depthWrite:!1,blending:si,uniforms:{t:{value:0},c:{value:new He},f:{value:new He},on:{value:1}},vertexShader:"uniform float t,on;uniform vec3 c,f;varying float a;void main(){vec3 p=position*vec3(6.,3.,6.)+vec3(sin(t*.2+position.y*40.)*.2,-t*.03*(.5+position.x),cos(t*.17+position.x*30.)*.2);p=mod(p-c+3.,vec3(6.,3.,6.))-vec3(3.,1.5,3.);float d=length(p);a=on*smoothstep(.84,.98,dot(p/d,f))*smoothstep(.35,.8,d)*.5/(1.+d*d*.5);vec4 m=viewMatrix*vec4(p+c,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(5./-m.z,1.,5.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(vec3(1.,.96,.88),a*(1.-smoothstep(.2,1.,length(gl_PointCoord-.5)*2.)));}"});let i=new Mi(n,this.pv);i.frustumCulled=!1,this.scene.add(i)}arma(){let t=this.vm=new de,e=this.reb=new Ln(15921380,.1,1.2,1.6),n=this.vmi=this.res.gun.scene.clone();n.rotation.y=Math.PI/2,t.add(n),e.position.set(-.22,.16,.02),this.cam.add(t,e),this.vmm=[];let i=this.tinte=Ra(this.op.char.top);n.traverse(s=>{s.isMesh&&(s.material=s.material.name==="Arms"?Eu(s.material,i):s.material.clone(),this.vmm.push(s.material),s.receiveShadow=!1,s.castShadow=!1,s.frustumCulled=!1)}),this.vp={};for(let s of["Slide","Trigger","Mag","ArmL","ArmR","Barrel","Frame"])this.vp[s]=n.getObjectByName(s);this.av={ads:0,rec:0,recV:0,sx:0,sy:0,bob:0,sl:0,near:0,spr:0,land:0}}lente_(t){this.lsg=Math.min(1,Math.max(this.lsg,t)+.08)}puntoLuz(){this.pl=[0,0,0]}luzEn(t,e){return wa(t.x,t.y+e,t.z,0,0,0,this.pl),Fe(.16+(this.pl[0]*2.4+this.pl[1]*2.4*je.flick.value)*je.on.value+Vl(t.x,t.z)*.45,.1,1.5)}pantalla(){let t=this.osd=W("div","osd hide"),e=(i,...s)=>{let a=Wt(W("div",i),...s);return t.append(a),a};e("rec").append(W("i"),"REC"),this.uF=e("fecha"),this.uMa=W("span","azul","0"),this.uMt=W("small","","1:30"),this.uMr=W("span","rojo","0"),e("marc",this.uMa,this.uMt,this.uMr),this.uV=W("b","","100"),e("vida",W("span","","VIDA "),this.uV),this.uB=W("b","","15"),this.uBt=W("div","","SZ-9"),e("bal",this.uB,this.uBt),this.uMi=e("mira"),this.uAc=e("acierto"),this.uK=e("bajas"),this.uA=e("aviso"),this.dom.append(t),this.tac=W("div","tac hide"),this.dom.append(this.tac),this.pn=W("div","pan hide"),this.dom.append(this.pn)}panel(t){this.pn.replaceChildren(),this.pn.classList.toggle("hide",!t),t&&(this.pn.append(t),document.pointerLockElement&&document.exitPointerLock())}aviso(t,e,n=2.2){this.uA.replaceChildren(t),e&&this.uA.append(W("small","",e)),this.avT=n}menu(t){this.fin(),this.fase="menu",this.osd.classList.add("hide"),this.tac.classList.add("hide");let e=W("div","caja"),n=this.op.rt&&this.op.rt.url,i=W("h1");i.append("DUELO ",W("em","","3D")),Wt(e,i,W("p","","C\xE1mara corporal, una pistola y un hospital abandonado."));let s=W("div","fila"),a=W("span","",Ss[this.cfg.dif].d);s.style.marginBottom="12px";let o=[["todo","Todo o nada","Saca tres maletines entre zombis. Quien gana se lleva el bote entero."],["duelo","Duelo puro","Sin zombis. El primero en ganar "+Dp+" rondas."]].map(([y,A,M])=>{let x=W("button",this.cfg.tipo===y?"on":"",A,()=>{this.cfg.tipo=y,Tr("sz_d3",this.cfg),o.forEach(S=>S.classList.toggle("on",S===x)),s.classList.toggle("hide",y!=="todo")});return x.append(W("small","",M)),x}),l=Ss.map((y,A)=>W("button",this.cfg.dif===A?"on":"",y.n,()=>{this.cfg.dif=A,Tr("sz_d3",this.cfg),l.forEach((M,x)=>M.classList.toggle("on",x===A)),a.textContent=y.d}));Wt(s,...l,a),s.classList.toggle("hide",this.cfg.tipo!=="todo"),Wt(e,Wt(W("div","modo"),...o),s);let c=W("div","fila"),h=[1,2].map(y=>W("button",this.modo===y?"on":"",y+" contra "+y,()=>{this.modo=y,h.forEach((A,M)=>A.classList.toggle("on",M+1===y))}));Wt(c,...h);let d=W("b","",this.op.char.name),u=y=>{let A=this.op.chars,M=(A.findIndex(x=>x.id===this.op.char.id)+y+A.length)%A.length;this.op.char=A[M],this.cfg.ch=A[M].id,Tr("sz_d3",this.cfg),d.textContent=A[M].name,p.style.background=A[M].top,this.tinte.copy(Ra(A[M].top))},f=(y,A,M)=>{let x=W("button","",y,()=>u(A));return x.setAttribute("aria-label",M),x},p=W("i");Object.assign(p.style,{width:"18px",height:"18px",borderRadius:"3px",background:this.op.char.top,border:"1px solid rgba(255,255,255,.4)"}),d.style.minWidth="11em",d.style.textAlign="center";let _=Wt(W("div","fila"),f("\u2039",-1,"Personaje anterior"),p,d,f("\u203A",1,"Personaje siguiente"));_.style.margin="12px 0",Wt(e,c,_);let m=this.nota=W("div","nota",t||""),g=W("input");g.type="text",g.maxLength=5,g.placeholder="C\xD3DIGO",g.setAttribute("aria-label","C\xF3digo de la sala");let v=()=>{let y=Au(g.value);y.length===5?this.unirse(y):m.textContent="El c\xF3digo tiene 5 letras o n\xFAmeros."};g.addEventListener("keydown",y=>{y.stopPropagation(),y.key==="Enter"&&v()});let w=[W("button","p","Crear sala",()=>this.crear(!1)),W("button","","Buscar rival",()=>this.buscarRival()),g,W("button","","Entrar",v)];n||w.forEach(y=>{y.disabled=!0}),Wt(e,Wt(W("div","cols"),Wt(W("div"),W("h2","","Online"),Wt(W("div","fila"),...w),n?null:W("p","","El online todav\xEDa no est\xE1 activado en esta web.")),Wt(W("div"),W("h2","","Contra bots"),Wt(W("div","fila"),W("button",n?"":"p","Jugar ahora",()=>this.local())),W("p","","Para practicar, sin conexi\xF3n."))),m,Wt(W("div","fila"),W("button","","Ajustes",()=>this.ajustes(()=>this.menu())),W("button","","Controles",()=>this.controles()),W("button","","Volver a Squad Zero",()=>this.salir()))),this.panel(e)}controles(){let t=Wt(W("div","caja"),W("h1","","CONTROLES")),e=W("table");for(let[n,i]of this.tactil?[["Moverse","Pulgar izquierdo (a tope, corre)"],["Mirar","Arrastra por la derecha"],["Disparar","Bot\xF3n FUEGO"],["Apuntar","Bot\xF3n APUNTAR"],["Recargar, agacharse, saltar","Botones de la derecha"],["Deslizarse","AGACHAR mientras corres"]]:[["Moverse","W A S D"],["Correr","May\xFAsculas"],["Agacharse","C"],["Deslizarse","C mientras corres"],["Saltar / pasar por encima","Espacio"],["Asomarse","Q y E"],["Disparar","Clic izquierdo"],["Apuntar","Clic derecho"],["Recargar","R"],["Linterna","F"],["Pausa","Esc"]])e.append(Wt(W("tr"),W("td","",n),W("td","",i)));this.panel(Wt(t,e,W("p","","Todo o nada: coge el malet\xEDn, ll\xE9valo a tu entrada y aguanta en el c\xEDrculo verde. Los disparos atraen a los zombis. Un tiro en la cabeza mata. Quieto y apuntando aciertas m\xE1s; corriendo, casi nada. La linterna te deja ver, pero tambi\xE9n delata d\xF3nde est\xE1s."),W("button","p","Volver",()=>this.menu())))}ajustes(t){let e=Wt(W("div","caja"),W("h1","","AJUSTES")),n=(o,l,c,h,d)=>{let u=W("input");u.type="range",u.min=c,u.max=h,u.step=.05,u.value=this.cfg[l],u.setAttribute("aria-label",o),u.addEventListener("input",()=>{this.cfg[l]=+u.value,Tr("sz_d3",this.cfg),d&&d()}),e.append(W("h2","",o),u)};n("Sensibilidad","sens",.2,3),n("Movimiento de c\xE1mara","mov",0,1.5),n("Volumen","vol",0,1,()=>this.son.setVol(this.cfg.vol));let i=W("div","fila"),s=["auto","baja","alta"].map(o=>W("button",this.cfg.cal===o?"on":"",o[0].toUpperCase()+o.slice(1),()=>{this.cfg.cal=o,Tr("sz_d3",this.cfg),s.forEach(c=>c.classList.toggle("on",c.textContent.toLowerCase()===o));let l=this.baja;this.elegirCalidad(),this.baja=l,this.medir()}));Wt(i,...s);let a=W("button",this.cfg.punto?"on":"","Punto de mira",()=>{this.cfg.punto=!this.cfg.punto,a.classList.toggle("on",this.cfg.punto),Tr("sz_d3",this.cfg)});this.panel(Wt(e,W("h2","","Calidad"),i,Wt(W("div","fila"),a),W("p","",""),W("button","p","Volver",t)))}yo(){return{name:(this.op.name||"Jugador").slice(0,16),ch:this.op.char.id}}crear(t){this.abrir(Mp(),{modo:this.modo,bots:!1,pub:t,tipo:this.cfg.tipo,dif:this.cfg.dif})}unirse(t){this.abrir(t,null)}async buscarRival(){let t=Wt(W("div","caja"),W("h1","","BUSCANDO RIVAL\u2026"),W("p","","Si no hay nadie esperando, abro una sala p\xFAblica para que alguien entre.")),e=!0;t.append(W("button","","Cancelar",()=>{e=!1,this.menu()})),this.panel(t);try{let n=await bp(this.op.rt,this.modo,this.cfg.tipo);if(!e||this.stop)return;n?this.unirse(n):this.crear(!0)}catch{e&&!this.stop&&this.menu("No se ha podido conectar. Prueba otra vez.")}}abrir(t,e){this.fin(),this.fase="sala";let n=this.sala=new Yl(this.op.rt,t,this.yo(),e,{state:()=>this.verSala(),lobby:()=>{!n.playing&&this.enPartida()&&(this.limpia(),this.fase="sala",this.osd.classList.add("hide"),this.tac.classList.add("hide")),this.sync(),this.verSala()},left:i=>this.seFue(i),msg:(i,s)=>this.msg(i,s)});e&&e.pub&&(this.an=new Zl(this.op.rt,n)),this.salaT=performance.now(),this.verSala(),this.salaI=setInterval(()=>{this.fase==="sala"&&this.verSala(!0)},2e3)}verSala(t){if(this.fase!=="sala"||!this.sala)return;let e=this.sala,n=e.cfg.modo*2,i=W("div","caja"),s=!e.creada&&!e.peers.size,a=performance.now()-this.salaT>7e3,o=e.slots.length&&!e.slots.includes(e.id),l=JSON.stringify([e.estado,e.slots,e.cfg,e.isHost,s&&a,o,[...e.peers.values()].map(u=>u.name+u.ch)]);if(t&&l===this.salaK)return;this.salaK=l,Wt(i,W("h1","","SALA"),W("div","cod",e.code),s?null:W("h2","",e.cfg.tipo==="todo"?"Todo o nada \xB7 zombis en "+Ss[e.cfg.dif].n:"Duelo puro"));let c=location.origin+location.pathname+"?sala="+e.code,h=W("button","","Copiar enlace",async()=>{try{navigator.share&&this.tactil?await navigator.share({title:"Squad Zero \xB7 Duelo 3D",url:c}):(await navigator.clipboard.writeText(c),h.textContent="Copiado")}catch(u){u.name!=="AbortError"&&(h.textContent=c)}});i.append(W("p","",e.estado==="error"?"Sin conexi\xF3n con el servidor. Sal y vuelve a entrar.":e.estado!=="ok"?"Conectando\u2026":s?a?"Aqu\xED no hay nadie. Revisa el c\xF3digo o pide a tu amigo que siga en la sala.":"Entrando en la sala\u2026":o?"La sala est\xE1 llena o la partida ya ha empezado. Espera a que termine.":"Pasa el c\xF3digo o el enlace a tus amigos."));for(let u=0;u<n;u++){let f=e.slots[u],p=f===e.id?{name:this.yo().name+" (t\xFA)",ch:this.op.char.id}:e.peers.get(f),_=W("div","sitio "+(u%2?"r":"a"));Wt(_,W("span","",p?p.name:e.cfg.bots?"Bot":"Libre"),W("span","",p?this.nomCh(p.ch):"")),i.append(_)}let d=W("div","fila");if(d.style.marginTop="14px",e.isHost){let u=n-e.slots.length,f=W("button",e.cfg.bots?"on":"","Rellenar con bots",()=>{e.cfg.bots=!e.cfg.bots,e.sendLobby(),this.verSala()}),p=W("button","p","Empezar",()=>{e.playing=!0,e.sendLobby(),this.empezar()});p.disabled=e.estado!=="ok"||u>0&&!e.cfg.bots,Wt(d,p,f),e.cfg.tipo==="todo"&&d.append(W("button","","Zombis: "+Ss[e.cfg.dif].n,()=>{e.cfg.dif=(e.cfg.dif+1)%3,e.sendLobby(),this.verSala()}))}else s||d.append(W("span","","Empieza quien cre\xF3 la sala."));this.panel(Wt(i,Wt(d,h,W("button","","Salir",()=>this.menu()))))}nomCh(t){let e=this.op.chars.find(n=>n.id===t);return e?e.name:""}colCh(t){let e=this.op.chars.find(n=>n.id===t);return e?e.top:"#5a6455"}get host(){return!this.sala||this.sala.isHost}get miId(){return this.sala?this.sala.id:"yo"}own(t){return t.id===this.miId||t.bot&&this.host}env(t,e){this.sala&&this.sala.playing&&this.sala.send(t,e)}local(){this.fin(),this.empezar()}enPartida(){return["cuenta","viva","pausa","final"].includes(this.fase)}nueva(t,e,n){let i=this.sala&&this.sala.peers.get(t),s=t===this.miId,a=s?this.op.char.id:n?this.op.chars[Math.floor(se()*this.op.chars.length)].id:i?i.ch:"",o={id:t,slot:e,team:e%2,bot:n,name:s?this.yo().name:n?"BOT "+(e+1):i?i.name:"Jugador",pos:new He,vel:new He,yaw:0,pitch:0,hp:100,alive:!0,cr:!1,crk:0,ads:!1,luz:!0,ammo:Pa,rel:0,cd:0,k:0,d:0,buf:[],ia:{t:0,path:[],see:null,react:0,last:null,err:0,st:1,burst:0}};return s||(o.op=new Ea(this.res,this.colCh(a)),this.scene.add(o.op.root)),this.ents.set(t,o),o}sync(){if(!(!this.enPartida()||!this.sala))for(let t of[...this.ents.values()])!t.bot&&t.id!==this.miId&&!this.sala.slots.includes(t.id)&&this.seFue(t.id)}seFue(t){let e=this.ents.get(t);e&&(e.op&&e.op.dispose(),this.ents.delete(t),this.enPartida()&&this.fase!=="final"&&(this.aviso(e.name+" se ha ido","",2),[...this.ents.values()].some(n=>n.team!==this.me.team)||this.acabar(this.me.team,!0)))}empezar(){this.limpia(),this.panel(null),this.marca=[0,0],this.ronda=0,this.tl=0,this.pagado=!1;let t=this.sala?this.sala.cfg:this.cfg,e=this.sala?this.sala.cfg.modo:this.modo,n=this.sala?this.sala.slots:["yo"];if(this.linR.forEach((i,s)=>{i.visible=s<e*2-1}),n.forEach((i,s)=>this.nueva(i,s,!1)),!this.sala||this.sala.cfg.bots)for(let i=n.length;i<e*2;i++)this.nueva("bot"+i,i,!0);if(this.me=this.ents.get(this.miId),!this.me)return this.menu();t.tipo==="todo"&&(this.todo=new ac(this,t.dif)),this.osd.classList.remove("hide"),this.tactil&&this.tac.classList.remove("hide"),this.son.resume(),this.captura(),this.host?this.iniRonda(1):(this.fase="pausa",this.colocar())}colocar(){for(let t of this.ents.values()){let[e,n]=_p[t.team][t.slot>>1];t.pos.set(e,0,n),t.vel.set(0,0,0),t.yaw=t.team?Math.PI/2:-Math.PI/2,t.pitch=0,t.hp=100,t.alive=!0,t.ammo=Pa,t.rel=0,t.cd=0,t.cr=!1,t.buf=[],Object.assign(t.ia,{path:[],see:null,react:0,last:null,t:0}),t.op&&t.op.revive()}if(this.yaw=this.me.yaw,this.pitch=0,this.hurt=0,this.lsg=0,this.ronda<=1&&this.gore.limpia(),this.specT=0,Object.assign(this.av,{sl:0,desl:0,tr:0,fat:0,gl:0,rk:0,rv:0}),this.pasa=null,this.todo&&!this.host)for(let t of this.todo.zs)t.alive=!1,t.st=0}iniRonda(t){this.ronda=t,this.fase="cuenta",this.tl=3,this.pip=4,this.colocar(),this.todo&&this.todo.ronda(t),this.anuncia(),this.rotulo()}rotulo(){this.aviso("RONDA "+this.ronda,this.todo?"Bote: "+this.todo.bote+" Pia Points \xB7 "+this.marca.join(" - "):this.marca.join(" - "),1.6)}anuncia(){this.env(Object.assign({t:"r",f:this.fase,n:this.ronda,m:this.marca,tl:+this.tl.toFixed(2),w:this.gan},this.todo?this.todo.datos():null)),this.anT=1}acabar(t,e){this.fase!=="final"&&(this.gan=t,this.fase="final",this.tl=0,this.host&&this.anuncia(),this.resumen(e))}resumen(t){let e=this.gan===this.me.team,n=e?this.todo?"TE LO LLEVAS TODO":"VICTORIA":this.gan===2?"NADIE SE LO LLEVA":"DERROTA";this.son.play(e?"gana":"pierde"),this.pagado||(this.pagado=!0,this.op.onEnd&&(this.premio=this.op.onEnd({win:e,bote:this.todo?this.todo.bote:0,zombis:this.me.kz||0,kills:this.me.k,online:!!this.sala&&[...this.ents.values()].some(i=>!i.bot&&i!==this.me)||!!this.sala&&t,modo:this.sala?this.sala.cfg.modo:this.modo}))),setTimeout(()=>{if(this.fase!=="final")return;this.tac.classList.add("hide");let i=W("div","caja"),s=W("table"),a=!!this.todo;Wt(i,W("h1","",n),W("p","",t?"El rival ha abandonado la partida.":this.marca[this.me.team]+" a "+this.marca[1-this.me.team]+". "+(this.premio||""))),s.append(Wt(W("tr"),W("th","","Jugador"),W("th","","Bajas"),a?W("th","","Zombis"):null,W("th","","Muertes")));for(let l of[...this.ents.values()].sort((c,h)=>h.k-c.k)){let c=W("td",l.team?"rojo":"azul",l.name);s.append(Wt(W("tr"),c,W("td","",l.k),a?W("td","",l.kz||0):null,W("td","",l.d)))}let o=W("div","fila");this.sala?this.host?o.append(W("button","p","Volver a la sala",()=>{this.sala.playing=!1,this.sala.arrange(!0),this.limpia(),this.fase="sala",this.osd.classList.add("hide"),this.verSala()})):o.append(W("span","","Quien cre\xF3 la sala puede empezar otra.")):o.append(W("button","p","Revancha",()=>this.empezar())),this.panel(Wt(i,s,Wt(o,W("button","","Salir",()=>this.menu()))))},2200),this.aviso(n,e&&this.todo?"+"+this.todo.bote+" Pia Points de bote":"",3)}limpia(){this.todo&&(this.todo.fin(),this.todo=null);for(let t of this.ents.values())t.op&&t.op.dispose();this.ents.clear(),this.me=null,this.uK.replaceChildren(),this.aviso("","",0)}fin(){this.limpia(),clearInterval(this.salaI),this.an&&(this.an.close(),this.an=null),this.sala&&(this.sala.leave(),this.sala=null)}reglas(t){if(!this.me)return;this.tl-=t;let e=[...this.ents.values()];if(this.fase==="cuenta"){let n=Math.ceil(this.tl);n<this.pip&&n>0&&(this.pip=n,this.son.play("pip"))}if(this.host){if(this.anT-=t,this.anT<=0&&this.anuncia(),this.fase==="cuenta"&&this.tl<=0)this.fase="viva",this.tl=this.todo?Pp:ly,this.son.play("ya"),this.aviso("\xA1YA!","",.7),this.anuncia();else if(this.fase==="viva"&&this.todo){let n=this.todo.paso(t);n>=0&&(n<2&&this.marca[n]++,this.gan=n,this.fase="pausa",this.tl=3.6,this.finRonda(),this.anuncia())}else if(this.fase==="viva"){let n=[0,1].map(s=>e.filter(a=>a.team===s&&a.alive)),i=-1;if(!n[0].length&&!n[1].length?i=2:n[0].length?n[1].length||(i=0):i=1,i<0&&this.tl<=0){let s=n.map(a=>a.reduce((o,l)=>o+l.hp,0));i=s[0]===s[1]?2:s[0]>s[1]?0:1}i>=0&&(i<2&&this.marca[i]++,this.gan=i,this.fase="pausa",this.tl=3.4,this.finRonda(),this.anuncia())}else if(this.fase==="pausa"&&this.tl<=0&&this.ronda){let n=this.marca.findIndex(i=>i>=(this.todo?Lp:Dp));n<0&&this.todo&&this.ronda>=9&&(n=this.marca[0]===this.marca[1]?2:this.marca[0]>this.marca[1]?0:1),n>=0?this.acabar(n):this.iniRonda(this.ronda+1)}}}finRonda(){let t=this.todo;t&&(t.pr=0),this.aviso(this.gan===2?t?"NADIE LO SACA":"EMPATE":this.gan===this.me.team?t?"MALET\xCDN FUERA":"RONDA GANADA":t?"SE LO HAN LLEVADO":"RONDA PERDIDA",this.marca[this.me.team]+" - "+this.marca[1-this.me.team],2.6)}msg(t,e){if(e.t==="r"){if(t!==this.sala.host||!["cuenta","viva","pausa","final"].includes(e.f))return;if(!this.enPartida()){if(e.f==="final"||!this.sala.slots.includes(this.sala.id))return;this.sala.playing=!0,this.empezar()}if(!this.me)return;let s=this.fase,a=this.ronda;if(s==="final")return;this.marca=[mn(e.m&&e.m[0],0,9),mn(e.m&&e.m[1],0,9)],this.gan=mn(e.w,0,2);let o=mn(e.tl,-5,200);if(this.todo&&this.todo.lee(e),e.n!==a&&(this.ronda=mn(e.n,0,99),this.colocar(),this.pip=4,this.fase=e.f,e.f==="cuenta"&&this.rotulo()),(Math.abs(o-this.tl)>.4||e.f!==this.fase)&&(this.tl=o),e.f!==s){if(e.f==="final"){this.acabar(this.gan);return}this.fase=e.f,e.f==="viva"?(this.son.play("ya"),this.aviso("\xA1YA!","",.7)):e.f==="pausa"&&this.finRonda()}return}if(!this.enPartida()||this.todo&&this.todo.msg(t,e))return;let n=this.ents.get(e.e),i=n&&(n.id===t||n.bot&&t===this.sala.host);if(e.t==="s"&&i&&Array.isArray(e.p)){n.buf.push({t:performance.now(),x:mn(e.p[0],-17,17),y:mn(e.p[1],0,3),z:mn(e.p[2],-12,12),w:mn(e.p[3],-9,9),h:mn(e.p[4],-1.6,1.6)}),n.buf.length>20&&n.buf.shift(),n.cr=!!(e.f&1),n.ads=!!(e.f&2),n.luz=!!(e.f&4);let s=!!(e.f&8);s&&!n.desl&&this.son.play("desl",n.pos,this.tapado(n.pos)),n.desl=s,this.fase==="viva"&&(n.hp=mn(e.h,0,100),n.hp<=0&&n.alive&&e.n===this.ronda&&this.muere(n,null,""))}else if(e.t==="f"&&i&&Array.isArray(e.d)){let s=new He(mn(e.d[0],-1,1),mn(e.d[1],-1,1),mn(e.d[2],-1,1));s.lengthSq()>.5&&(s.normalize(),this.visTiro(n,s,e.i))}else if(e.t==="a"&&i)n.rel=1.7,this.son.play("carg1",n.pos,this.tapado(n.pos));else if(e.t==="h"&&this.fase==="viva"){let s=this.ents.get(e.v);s&&this.own(s)&&n&&i&&n.team!==s.team&&lc[e.z]&&this.dano(s,lc[e.z],e.z,n)}else e.t==="k"&&i&&n.alive&&e.n===this.ronda&&this.muere(n,this.ents.get(e.b)||this.todo&&this.todo.zs.find(s=>s.id===e.b),hy(e.z))}tapado(t){let e=this.cam.position;return un(e.x,e.y,e.z,t.x,t.y+1.4,t.z)}ojos(t,e=new He){return e.set(t.pos.x,t.pos.y+Ia(t.crk),t.pos.z)}dir(t,e=0){let n=se()*6.283,i=Math.sqrt(se())*e,s=t===this.me&&t.alive,a=(s?this.cam.rotation.y:t.yaw)+Math.cos(n)*i,o=(s?this.cam.rotation.x:t.pitch)+Math.sin(n)*i;return new He(-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o))}dispara(t,e){if(t.cd>0||t.rel>0||t===this.me&&this.pasa||!t.alive||this.fase!=="viva")return!1;if(t.ammo<=0)return t.cd=.3,t===this.me&&this.son.play("seco"),this.recarga(t),!1;t.ammo--,t.cd=.15;let n=t===this.me?this.cam.position.clone():this.ojos(t),i=this.dir(t,e),s=di(n.x,n.y,n.z,i.x,i.y,i.z,60),a=s?s.t:60,o=null,l="";for(let c of this.ents.values()){if(c===t||!c.alive||c.team===t.team)continue;let h=c.pos.x,d=c.pos.y,u=c.crk*.42,f=-Math.sin(c.yaw),p=-Math.cos(c.yaw);for(let[_,m]of[["cabeza",La(n,i,h+f*.03,d+1.69-u,c.pos.z+p*.03,.135)],["cuerpo",oc(n,i,h,c.pos.z,d+.9-u*.8,d+1.55-u,.235)],["pierna",oc(n,i,h,c.pos.z,d+.03,d+.9-u*.8,.18)]])m>0&&m<a&&(a=m,o=c,l=_)}if(this.todo)for(let c of this.todo.zs){if(!c.alive)continue;let h=c.pos.x,d=c.pos.z,u=-Math.sin(c.yaw),f=-Math.cos(c.yaw),p=c.st>=2?.17:.13;for(let[_,m]of c.cut&8?[["cabeza",La(n,i,h+u*.85,.42,d+f*.85,.17)],["cuerpo",La(n,i,h+u*.4,.28,d+f*.4,.3)],["cuerpo",La(n,i,h-u*.1,.2,d-f*.1,.24)]]:[["cabeza",La(n,i,h+u*p,c.st>=2?1.55:1.6,d+f*p,.15)],["cuerpo",oc(n,i,h+u*p*.5,d+f*p*.5,.88,1.48,.25)],["pierna",oc(n,i,h,d,.03,.88,.2)]])m>0&&m<a&&(a=m,o=c,l=_)}if(this.visTiro(t,i,o?1:0,a,s),this.env({t:"f",e:t.id,d:[+i.x.toFixed(4),+i.y.toFixed(4),+i.z.toFixed(4)],i:o?1:0}),o){let c=n.clone().addScaledVector(i,a);this.son.play("carne",c,!1),t===this.me&&a<1.7&&this.lente_(.4),t===this.me&&(this.uAc.animate([{opacity:1,transform:"scale(1.25)"},{opacity:0,transform:"scale(1)"}],260),this.uAc.style.filter=l==="cabeza"?"sepia(1) saturate(9) hue-rotate(-40deg)":"",this.son.play("acierto")),o.zombi?(o.op.hit=1,this.host?this.todo.herido(o,l,t):this.env({t:"hz",i:o.i,z:l,e:t.id,to:this.sala.host})):this.own(o)?this.dano(o,lc[l],l,t):this.env({t:"h",e:t.id,v:o.id,z:l,to:o.bot?this.sala.host:o.id})}for(let c of this.ents.values())c.bot&&c.team!==t.team&&c.alive&&!c.ia.see&&c.pos.distanceTo(t.pos)<20&&(c.ia.last=t.pos.clone(),c.ia.t=0);return!0}visTiro(t,e,n,i,s){this.todo&&this.todo.ruido(t.pos,22);let a=t===this.me,o=a?this.cam.position:this.ojos(t);s||(s=di(o.x,o.y,o.z,e.x,e.y,e.z,60));let l=new He;if(a){this.vm.updateMatrixWorld(!0),l.set(.1,.011,0).applyMatrix4(this.vmi.matrixWorld);let c=this.av;c.recV+=1,c.sl=1,c.rv+=(se()<.5?-1:1)*(.5+se()*.5)*(t.ads?.5:1),c.fp=1,c.fl=1,this.pitch+=.011+se()*.006,this.yaw+=(se()-.5)*.012,c.spr=Math.min(.03,c.spr+.01);let h=new He(0,.014,.014).applyMatrix4(this.vmi.matrixWorld),d=new He(1,0,0).applyQuaternion(this.cam.quaternion);this.fx.casquillo(h,d.multiplyScalar(1.5+se()*.7).add(new He((se()-.5)*.4,1.7+se()*.6,(se()-.5)*.4)).add(t.vel))}else{t.op.muzzle.getWorldPosition(l),t.op.kick=1;let c=this.cam.position,h=c.clone().sub(l),d=h.dot(e),u=h.addScaledVector(e,-d).length();this.me&&this.me.alive&&t.team!==this.me.team&&d>.5&&u<1.3&&(!s||d<s.t+.4)&&(this.av.tr=Math.min(1,this.av.tr+.55*(1.4-u)),this.av.gl=Math.max(this.av.gl,.25),this.son.play("zumb",c.clone().sub(h),!1))}if(this.fx.fogonazo(l,e,a),this.son.play("tiro",a?null:l,!a&&this.tapado(t.pos)),n){let c=i===void 0?this.enRayo(o,e,t):i;c&&this.gore.impacto(o.clone().addScaledVector(e,c),e,1)}if(s&&!n){let c=o.clone().addScaledVector(e,s.t),h=new He().setComponent(s.ax,s.sg);this.fx.impacto(c,h,s.m),this.son.play(s.m==="metal"?"metal":"muro",c,!1),a||(this.av.tr=Math.min(1,this.av.tr+.35*Math.max(0,1-c.distanceTo(this.cam.position)/1.8)))}}enRayo(t,e,n){let i=0,s=.6;for(let a of[...this.ents.values(),...this.todo?this.todo.zs:[]]){if(a===n||!a.alive)continue;let o=a.pos.x-t.x,l=a.pos.y+1.2-t.y,c=a.pos.z-t.z,h=o*e.x+l*e.y+c*e.z;if(h<.2)continue;let d=Math.hypot(o-e.x*h,c-e.z*h);d<s&&(s=d,i=h)}return i}recarga(t){if(t.rel>0||t.ammo>=Pa+1||!t.alive)return;t.vacio=t.ammo===0,t.rel=1.7;let e=t===this.me?null:t.pos;this.son.play("carg1",e,e&&this.tapado(e)),t.s2=t.s3=!1,this.env({t:"a",e:t.id})}dano(t,e,n,i){if(!(!t.alive||this.fase!=="viva")){if(t.hp=Math.max(0,t.hp-e),t.op&&(t.op.hit=1),t===this.me){this.hurt=1,this.lente_(n==="mord"?.95:.6),this.son.play("dano");let s=this.av,a=i.pos.x-t.pos.x,o=i.pos.z-t.pos.z,l=Math.hypot(a,o)||1,c=(a*Math.cos(t.yaw)-o*Math.sin(t.yaw))/l;s.tr=1,s.gl=1,s.rv+=(c||.3)*5,this.pitch+=.03+se()*.03,this.yaw+=c*.05+(se()-.5)*.02}else t.bot&&!t.ia.see&&(t.ia.last=i.pos.clone(),t.ia.t=0);t.hp<=0&&(this.env({t:"k",e:t.id,b:i.id,z:n,n:this.ronda}),this.muere(t,i,n))}}muere(t,e,n){if(!t.alive)return;t.alive=!1,t.hp=0,t.d++,e&&e.k++;{let s=t.pos.clone(),a=this.ronda;if(n==="cabeza"){let o=e?new He(t.pos.x-e.pos.x,0,t.pos.z-e.pos.z).normalize():new He(1,0,0);this.gore.impacto(new He(s.x,s.y+1.65-t.crk*.42,s.z),o,2.6)}setTimeout(()=>{this.ronda===a&&this.gore&&this.gore.charco(s,2)},700)}t.op&&(t.op.die(),this.son.play("caida",t.pos,this.tapado(t.pos)));let i=W("div");for(e&&i.append(W("span",e.team?"rojo":"azul",e.name),"  \u25B8  "),i.append(W("span",t.team?"rojo":"azul",t.name)),e&&e.zombi&&(i.firstChild.style.color="#9fd07a"),this.uK.append(i),setTimeout(()=>i.remove(),5e3);this.uK.children.length>4;)this.uK.firstChild.remove();t===this.me?(this.av.gl=1,this.av.tr=1,this.pasa=null,t.desl=!1,this.son.play("caida"),this.specT=0,this.aviso("HAS CA\xCDDO",e?e.zombi?"Te ha cazado un zombi":e.name+" te ha dado "+(cy[n]||""):"",2)):e===this.me&&this.son.play("baja")}mueve(t,e,n,i,s){let a=1-Math.exp(-s*(t.aire?2:11));t.vel.x+=(e*i-t.vel.x)*a,t.vel.z+=(n*i-t.vel.z)*a,t.pos.x+=t.vel.x*s,t.pos.z+=t.vel.z*s;let o=_r(t.pos,.28,t.cr?1.2:1.75);t.pos.y>o+.001||t.vel.y>0?(t.vel.y-=11*s,t.pos.y+=t.vel.y*s,t.aire=!0,t.pos.y<=o&&t.vel.y<=0&&(t.pos.y=o,t.vel.y<-1.5&&t===this.me&&(this.av.land=1,this.son.play("paso")),t.vel.y=0,t.aire=!1)):(t.pos.y=o,t.vel.y=0,t.aire=!1)}obstaculo(t){let e=-Math.sin(t.yaw),n=-Math.cos(t.yaw),i=t.pos.x,s=t.pos.z,a=null;for(let l of On){if(l.y0>.01||l.y1<.45||l.y1>1.35)continue;let c=-1e9,h=1e9;for(let[d,u,f,p]of[[i,e,l.x0,l.x1],[s,n,l.z0,l.z1]]){if(Math.abs(u)<1e-5){(d<f||d>p)&&(h=-1);continue}let _=(f-d)/u,m=(p-d)/u;_>m&&([_,m]=[m,_]),c=Math.max(c,_),h=Math.min(h,m)}c>h||h<0||c>.85||c<-.1||h-c>2.4||a&&c>=a.a||(a={a:c,c:h,h:l.y1})}if(!a)return null;let o=a.h+.3;for(let l of[.4,.55]){let c=new He(i+e*(a.c+l),0,s+n*(a.c+l)),h=c.clone();if(_r(h,.28,1.75)===0&&h.distanceTo(c)<.12&&!un(i,o,s,c.x,o,c.z)&&!un(i,1.6,s,c.x,1.6,c.z))return{t:0,d:.36+.13*(a.c+l),h:a.h,x0:i,z0:s,x1:h.x,z1:h.z,y0:t.pos.y}}return null}desliza(){let t=this.me,e=this.av;if(!t||!t.alive||this.fase!=="viva"||!this.corre||t.aire||this.pasa||e.dc>0||Math.hypot(t.vel.x,t.vel.z)<3.2)return!1;let n=Math.hypot(t.vel.x,t.vel.z);return e.desl=.72,e.dc=1.15,e.dx=t.vel.x/n,e.dz=t.vel.z/n,e.fat=Math.min(1,e.fat+.12),this.son.play("desl"),!0}jugador(t){let e=this.me,n=this.keys,i=this.tq,s=this.av;if(e.yaw=this.yaw,e.pitch=this.pitch,e.cd-=t,!e.alive)return;let a=this.fase==="viva"&&!this.menuP,o=(n.KeyW||n.ArrowUp?1:0)-(n.KeyS||n.ArrowDown?1:0),l=(n.KeyD||n.ArrowRight?1:0)-(n.KeyA||n.ArrowLeft?1:0),c=n.ShiftLeft||n.ShiftRight;i&&(i.x||i.y)&&(o=-i.y,l=i.x,c=Math.hypot(i.x,i.y)>.92&&o>.6),a||(o=l=0);let h=Math.max(1,Math.hypot(o,l));if(o/=h,l/=h,s.dc=Math.max(0,(s.dc||0)-t),s.desl=a?Math.max(0,s.desl-t):0,e.desl=s.desl>0,a&&this.salta&&!e.aire&&!this.pasa){let p=this.obstaculo(e);p&&(this.pasa=p,this.salta=!1,s.desl=0,e.desl=!1,s.fat=Math.min(1,s.fat+.1),this.son.play("salva"))}if(this.pasa){let p=this.pasa;this.fase==="viva"&&(p.t+=t/p.d);let _=Math.min(1,p.t),m=_*_*(3-2*_);e.vel.set((p.x1-p.x0)/p.d,0,(p.z1-p.z0)/p.d),e.pos.set(p.x0+(p.x1-p.x0)*m,p.y0*(1-_)+(p.h+.06)*Math.pow(Math.sin(Math.PI*_),.55),p.z0+(p.z1-p.z0)*m),e.cr=_>.12&&_<.8,e.ads=!1,this.corre=!1,this.gat=this.salta=!1,this.carga(e,t),_>=1&&(this.pasa=null,e.pos.y=0,e.aire=!1,e.vel.y=0,e.vel.multiplyScalar(.7),s.land=1,this.son.play("paso"));return}e.cr=a&&(!!(n.KeyC||this.agach)||e.desl),e.ads=a&&!!this.apunta&&e.rel<=0,c=c&&o>.3&&!e.cr&&!e.ads&&e.rel<=0,this.corre=c,s.fat=Fe(s.fat+(c?.14:-.09)*t,0,1);let d=c?(4.9-s.fat*.4)*(this.todo&&this.todo.quien()===e?.86:1):e.cr?1.5:e.ads?1.8:3;e.desl?this.mueve(e,s.dx,s.dz,1.6+5.4*Math.pow(s.desl/.72,.7),t):this.mueve(e,-Math.sin(e.yaw)*o+Math.cos(e.yaw)*l,-Math.cos(e.yaw)*o-Math.sin(e.yaw)*l,d,t),e.desl&&this.salta&&(s.desl=0),a&&this.salta&&!e.aire&&(!e.cr||e.desl)&&(e.vel.y=3.7,e.aire=!0),this.salta=!1;let u=Math.hypot(e.vel.x,e.vel.z);this.gat&&a&&(this.gat=!1,c||this.dispara(e,(e.ads?.0015:.022)+u*(e.ads?.004:.01)+s.spr*(e.ads?.35:1)+(e.aire?.05:0)-(e.cr?.006:0)*(e.ads?0:1))),s.spr=Math.max(0,s.spr-t*.045),this.carga(e,t),e.desl||(s.bob+=u*t*1.9),s.re=(s.re||0)+t*(.24+s.fat*.34),s.re>1&&(s.re-=1,s.fat>.42&&this.son.play("aire")),e.hp<40&&(s.la=(s.la||0)-t,s.la<=0&&(s.la=.85,this.son.play("latido"),this.hurt=Math.max(this.hurt||0,.28)));let f=Math.floor(s.bob/Math.PI);f!==s.st&&(s.st=f,u>1.7&&!e.aire&&!e.desl&&this.son.play("paso"))}carga(t,e){if(t.rel<=0)return;t.rel-=e;let n=t===this.me?null:t.pos;t.rel<.75&&!t.s2&&(t.s2=!0,this.son.play("carg2",n,n&&this.tapado(n))),t.rel<.35&&!t.s3&&t.vacio&&(t.s3=!0,this.son.play("corr",n,n&&this.tapado(n))),t.rel<=0&&(t.ammo=t.vacio?Pa:Pa+1)}bot(t,e){if(t.cd-=e,this.carga(t,e),!t.alive)return;let n=t.ia;if(this.fase!=="viva"){this.mueve(t,0,0,0,e);return}if(n.scan=(n.scan||0)-e,n.scan<=0){n.scan=.1;let u=null,f=99,p=this.ojos(t);for(let _ of this.ents.values()){if(_.team===t.team||!_.alive)continue;let m=_.pos.x-t.pos.x,g=_.pos.z-t.pos.z,v=Math.hypot(m,g);if(Math.abs(Zi(Math.atan2(-m,-g)-t.yaw))>(n.see===_?1.7:1.05)&&v>1.5)continue;let y=_.luz?1:.55;v>26*y&&n.see!==_||v<f&&!un(p.x,p.y,p.z,_.pos.x,_.pos.y+Ia(_.crk)-.08,_.pos.z)&&(u=_,f=v)}if(this.todo&&(!u||f>6))for(let _ of this.todo.zs){if(!_.alive)continue;let m=Math.hypot(_.pos.x-t.pos.x,_.pos.z-t.pos.z);m<6.5&&m<f&&(m<2.5||Math.abs(Zi(Math.atan2(-(_.pos.x-t.pos.x),-(_.pos.z-t.pos.z))-t.yaw))<1.3)&&!un(p.x,p.y,p.z,_.pos.x,1.5,_.pos.z)&&(u=_,f=m)}u?(n.see!==u&&(n.see||(n.react=.24+se()*.24),n.err=.06+se()*.035,n.ea=se()*6.28),n.see=u,n.last=u.pos.clone(),n.lost=0):n.see&&(n.lost=(n.lost||0)+.1,n.lost>.35&&(n.see=null,n.t=0))}let i=0,s=0,a=2.6,o=t.yaw,l=0;if(t.ads=!!n.see,n.see){let u=n.see,f=u.pos.x-t.pos.x,p=u.pos.z-t.pos.z,_=Math.hypot(f,p);n.react-=e,n.err=Math.max(.01,n.err-e*.1),n.ea+=e*2.4;let m=u.pos.y+Ia(u.crk)-(n.alto?0:.42);o=Math.atan2(-f,-p)+Math.cos(n.ea)*n.err,l=Math.atan2(m-t.pos.y-Ia(t.crk),_)+Math.sin(n.ea*1.3)*n.err*.7,n.sw=(n.sw||0)-e,n.sw<=0&&(n.sw=.5+se()*.9,n.st=se()<.25?0:se()<.5?1:-1,t.cr=se()<.22,n.alto=se()<.34,_>4&&se()<.16&&n.st&&(n.dz=.6,this.son.play("desl",t.pos,this.tapado(t.pos)))),i=Math.cos(t.yaw)*n.st,s=-Math.sin(t.yaw)*n.st,a=t.cr?.9:1.7,n.dz=Math.max(0,(n.dz||0)-e),t.desl=n.dz>0,t.desl&&(t.cr=!0,a=1.4+5*n.dz),_>13&&(i+=f/_*.8,s+=p/_*.8),u.zombi&&(t.cr=!1,t.desl=!1,i=s=0,_<3.6&&(i=-f/_,s=-p/_,a=3.3)),n.react<=0&&Math.abs(Zi(o-t.yaw))<.06&&t.cd<=0&&this.dispara(t,.012+Math.hypot(t.vel.x,t.vel.z)*.006)&&(t.cd=.19+se()*.2+_*.006,n.err+=.015)}else{t.cr=!1,t.desl=!1,n.dz=0,t.ammo<7&&this.recarga(t),n.t-=e;let u=this.todo&&this.todo.meta(t);if(u&&this.todo.quieto(t))n.path=[],o=t.team?Math.PI/2:-Math.PI/2;else if(n.t<=0||!n.path.length){let p=u?n.last&&this.todo.quien()!==t&&se()<.4?n.last:{x:u[0],z:u[1]}:n.last||(se()<.35?(()=>{let g=[...this.ents.values()].filter(v=>v.team!==t.team&&v.alive);return g.length?g[Math.floor(se()*g.length)].pos:null})():null),[_,m]=p?[p.x,p.z]:vr();n.path=Xl(t.pos.x,t.pos.z,_,m),n.caza=!!n.last||!!u,n.last=null,n.t=u?1.6+se():9}for(;n.path.length&&Math.hypot(n.path[0][0]-t.pos.x,n.path[0][1]-t.pos.z)<.4;)n.path.shift();if(n.path.length){let[p,_]=n.path[0],m=Math.hypot(p-t.pos.x,_-t.pos.z)||1;i=(p-t.pos.x)/m,s=(_-t.pos.z)/m;let g=n.path[Math.min(4,n.path.length-1)];o=Math.atan2(-(g[0]-t.pos.x),-(g[1]-t.pos.z))+Math.sin(this.time*1.3+t.slot*2)*.35,a=n.caza?3:2.3}n.pa=(n.pa||0)+e,n.pa>.8&&(n.px!==void 0&&Math.hypot(t.pos.x-n.px,t.pos.z-n.pz)<.25&&(n.t=0),n.px=t.pos.x,n.pz=t.pos.z,n.pa=0)}let c=Zi(o-t.yaw),h=e*(n.see?5.5:3.4);t.yaw=Zi(t.yaw+Fe(c*Math.min(1,e*10),-h,h)),t.pitch+=(l-t.pitch)*Math.min(1,e*9);let d=Math.hypot(i,s);d>1&&(i/=d,s/=d),this.mueve(t,i,s,a,e)}remoto(t,e){t.rel=Math.max(0,t.rel-e);let n=t.buf;if(!n.length||!t.alive){t.vel.multiplyScalar(.8);return}let i=performance.now()-110;for(;n.length>2&&n[1].t<i;)n.shift();let s=n[0],a=n[1]||s,o=a===s?1:Fe((i-s.t)/(a.t-s.t),0,1.3),l=s.x+(a.x-s.x)*o,c=s.y+(a.y-s.y)*o,h=s.z+(a.z-s.z)*o;if(e>0){let d=Math.min(1,e*12);t.vel.x+=(Fe((l-t.pos.x)/e,-6,6)-t.vel.x)*d,t.vel.z+=(Fe((h-t.pos.z)/e,-6,6)-t.vel.z)*d}t.pos.set(l,c,h),t.yaw=s.w+Zi(a.w-s.w)*Fe(o,0,1),t.pitch=s.h+(a.h-s.h)*Fe(o,0,1)}logica(t,e){if(e&&(this.last=performance.now()),!this.me||!this.enPartida())return;this.time+=t;let n=Math.max(1,Math.ceil(t/.034)),i=t/n;for(let s=0;s<n&&this.me;s++){if(this.reglas(i),!this.me)return;for(let a of[...this.ents.values()])a.crk+=((a.cr?1:0)-a.crk)*Math.min(1,i*10),a===this.me?this.jugador(i):a.bot&&this.host?this.bot(a,i):this.remoto(a,i)}if(this.todo&&(this.host?this.todo.envia(t):t>0&&this.todo.sigue(t)),this.netT=(this.netT||0)-t,this.sala&&this.netT<=0){this.netT=this.sala.directo()?.045:this.sala.cfg.modo===2?.16:.09;for(let s of this.ents.values())this.own(s)&&this.env({t:"s",e:s.id,p:[+s.pos.x.toFixed(3),+s.pos.y.toFixed(3),+s.pos.z.toFixed(3),+Zi(s.yaw).toFixed(3),+s.pitch.toFixed(3)],f:(s.cr?1:0)|(s.ads?2:0)|(s.luz?4:0)|(s.desl?8:0),h:Math.round(s.hp),n:this.ronda},!0)}}frame(t){if(this.stop)return;this.raf=requestAnimationFrame(h=>this.frame(h));let e=(t-this.last)/1e3;this.last=t;let n=Fe(e,1e-4,.1);this.ritmo(e),this.logica(n),this.enPartida()||(this.time+=n);let i=je.flick,s=this.time;i.value=Math.sin(s*1.7)+Math.sin(s*4.3)>1.35||Math.sin(s*31)*Math.sin(s*.7)>.82?.12:1,this.mundo.userData.fl.color.setRGB(1,.93,.78).multiplyScalar(5*i.value*je.on.value),this.mundo.userData.on.color.setRGB(.86,1,.9).multiplyScalar(5*je.on.value),this.camara(n),this.otros(n),this.todo&&this.todo.dibuja(n),this.fx.update(n),this.gore.update(n),this.lsg=Math.max(0,this.lsg-n*.13),this.lente.fin.uniforms.ls.value=this.me&&this.enPartida()?this.lsg:0,this.hud(n),this.pv.uniforms.t.value=s;let a=this.lente.fin.uniforms;a.time.value=s%97,this.hurt=Math.max(0,(this.hurt||0)-n*1.4),a.hurt.value=Math.max(this.hurt,this.me&&this.me.alive&&this.enPartida()?(1-this.me.hp/100)*.35:0);let o=this.av;o.gl=Math.max(0,o.gl-n*2.6),o.fl=Math.max(0,(o.fl||0)-n*14),a.gli.value=o.gl*o.gl*Math.min(1,this.cfg.mov),a.flash.value=o.fl*.35,a.dead.value+=((this.me&&!this.me.alive?1:0)-a.dead.value)*Math.min(1,n*3);let l=this.cam.position;wa(l.x,l.y,l.z,0,0,0,this.pl);let c=Fe(1.7-this.pl[0]*1.6*je.on.value,1.05,1.7);a.exp_.value+=(c-a.exp_.value)*Math.min(1,n*1.6),this.r.info.reset(),this.lente.render(this.scene,this.cam)}ritmo(t){if(this.cfg.cal!=="auto"||!this.enPartida()||t>.25||(this.ac=(this.ac||0)+t,this.nf=(this.nf||0)+1,this.ac<2))return;let e=this.nf/this.ac;this.fps=e,this.ac=this.nf=0,e<42&&this.esc>.55?(this.esc=Math.max(.55,this.esc-.12),this.medir()):e>57&&this.esc<(this.baja?.9:1.15)?++this.lento>3&&(this.lento=0,this.esc+=.06,this.medir()):this.lento=0}camara(t){let e=this.cam,n=this.me,i=this.av,s=this.time,a=this.lin;if(!n||!this.enPartida()){let ft=s*.05;e.position.set(-9.5+Math.sin(ft)*1.2,1.6,.4),e.rotation.set(-.05+Math.sin(s*.4)*.01,-Math.PI/2+Math.sin(s*.13)*.35,.03),this.vm.visible=!1,e.fov=66,e.updateProjectionMatrix(),this.foco(a,e.position,e.quaternion,42),this.son.listen(e.position,e.rotation.y);return}let o=n;n.alive||(this.specT+=t,this.specT>2.4&&(o=[...this.ents.values()].find(ft=>ft.team===n.team&&ft.alive)||n));let l=Math.hypot(n.vel.x,n.vel.z);if(o!==n){this.ojos(o,e.position),e.position.addScaledVector(this.dir(o),-1.1),e.position.y+=.35,e.rotation.set(o.pitch*.5-.12,o.yaw,.02),this.vm.visible=!1,this.foco(a,e.position,e.quaternion,0),this.son.listen(e.position,o.yaw);return}let c=Math.min(1,l/3),h=Math.min(1,t*12);i.ads+=((n.ads?1:0)-i.ads)*Math.min(1,t*11);let d=this.fase==="viva"&&!this.corre?(this.keys.KeyE?1:0)-(this.keys.KeyQ?1:0):0;i.lean=(i.lean||0)+(d-(i.lean||0))*Math.min(1,t*9);let u=Math.cos(n.yaw)*i.lean*.38,f=-Math.sin(n.yaw)*i.lean*.38;if(this.ojos(n,e.position),i.lean){let ft=Math.abs(i.lean)*.38+.15,st=Math.sign(i.lean),Lt=di(e.position.x,e.position.y,e.position.z,Math.cos(n.yaw)*st,0,-Math.sin(n.yaw)*st,ft);if(Lt){let he=Math.max(0,Lt.t-.15)/(ft-.15||1);u*=he,f*=he}}let p=this.cfg.mov,_=i.run||0,m=i.dzz=(i.dzz||0)+((n.desl?1:0)-(i.dzz||0))*Math.min(1,t*10);i.land=Math.max(0,i.land-t*4),i.tr=Math.max(0,i.tr-t*1.7),i.fp=Math.max(0,(i.fp||0)-t*9),i.rv+=(-i.rk*210-i.rv*15)*t,i.rk=Fe(i.rk+i.rv*t,-.3,.3);let g=c*(1-i.ads*.65)*(1-m)*(1+_*1.1*p),v=-Math.abs(Math.sin(i.bob))*.034*g-i.land*.06,w=Math.sin(i.bob)*.016*g;e.position.x+=u+Math.cos(n.yaw)*w,e.position.z+=f-Math.sin(n.yaw)*w,e.position.y+=v-Math.abs(i.lean)*.05;let y=ft=>Math.sin(ft)*.5+Math.sin(ft*2.13+1)*.3+Math.sin(ft*.47+2)*.2,A=.0035*(1-i.ads*.6),M=i.tr*i.tr*p*(1-i.ads*.35),x=Math.cos(n.yaw)*n.vel.x-Math.sin(n.yaw)*n.vel.z,S=Math.sin((i.re||0)*6.283)*(.0012+i.fat*.0085)*(.4+.6*p)*(n.cr?.6:1),P=this.pasa?Math.min(1,this.pasa.t):0,R=Math.sin(Math.PI*P)*p;if(i.rl=(i.rl||0)+(-Fe(x,-5,5)*.0105*p-(i.rl||0))*Math.min(1,t*7),e.position.y+=S*.8-R*.1,e.position.x+=y(s*31)*.022*M,e.position.y+=y(s*37+5)*.022*M,e.rotation.set(this.pitch+y(s*1.1)*A+Math.abs(Math.sin(i.bob))*.008*g+S+y(s*27+2)*.05*M-R*.2-i.land*i.land*.05*p,this.yaw+y(s*.9+9)*A+Math.sin(i.bob)*.006*g*_+y(s*23+7)*.05*M,-i.lean*.16+Math.sin(i.bob)*.012*g+y(s*.6+4)*.006+(this.hurt||0)*.05*p+i.rl-i.sx*.7*p+i.rk*p+m*.1*p+Math.sin(P*6.283)*.13*p+y(s*29+11)*.09*M),!n.alive){let ft=Math.min(1,this.specT*1.9);e.position.y=n.pos.y+Ia(0)*(1-ft*ft)+.16,e.rotation.z=ft*ft*1.25,e.rotation.x*=1-ft}e.fov+=((n.ads?50:n.desl?66+13*p:this.corre?66+9*p:66)-e.fov)*h-i.fp*.5*p,e.updateProjectionMatrix(),e.updateMatrixWorld(),this.vm.visible=n.alive,i.sx+=(Fe((this.dx||0)*9e-4,-.05,.05)-i.sx)*h,i.sy+=(Fe((this.dy||0)*9e-4,-.05,.05)-i.sy)*h,this.dx=this.dy=0,i.rec+=i.recV*t*9,i.recV+=(-i.rec*26-i.recV*9)*t,i.recV=Fe(i.recV,-1.5,1.6),i.sl=Math.max(0,i.sl-t*14);let N=this.dir(n),F=di(e.position.x,e.position.y,e.position.z,N.x,N.y,N.z,.85);i.near+=((F?Fe((.72-F.t)/.4,0,1):0)-i.near)*h,i.run=(i.run||0)+((this.corre||this.pasa?1:0)-(i.run||0))*Math.min(1,t*8);let C=i.ads*(1-i.near),O=.068,B=-.094,q=-.37,G=this.vm,$=0,X=0,Q=0,ut=0,vt=0,kt=0;if(n.rel>0){let ft=1-n.rel/1.7,st=(Lt,he)=>{let It=Fe((ft-Lt)/(he-Lt),0,1);return It*It*(3-2*It)};ut=st(0,.16)*(1-st(.84,1)),vt=ft<.56?st(.12,.34):1-st(.36,.58),kt=st(.1,.3)*(1-st(.52,.62)),n.vacio&&ft>.8&&(i.sl=Math.max(0,1-st(.8,.84)))}let J=n.ammo===0||n.vacio&&n.rel>.33?1:i.sl;this.vp.Slide.position.x=-.036*J,this.vp.Mag.position.set(-.045*vt,-.17*vt,0),this.vp.Mag.visible=vt<.97,this.vp.ArmL.position.set(-.1*kt,-.15*kt,-.05*kt),this.vp.Trigger.rotation.z=-.12*i.sl,X=ut*.42,$=ut*.24,Q=ut*.22,G.position.set(O*(1-C)-i.sx*.35+Math.sin(i.bob)*.007*g+ut*-.02,B*(1-C)-.0268*C+i.sy*.3-Math.abs(Math.cos(i.bob))*.007*g-i.near*.05-i.run*.03+ut*.02,q*(1-C)-.3*C+i.rec*.035+i.near*.1+y(s)*.0015),G.rotation.set(i.rec*.13*(1-C*.55)+i.near*.75-i.run*.42+$-i.sy*.8+y(s*.8+3)*.004*(1-C*.8),i.sx*.9+Q+i.run*.35+(1-C)*.012,X-i.sx*.7+(1-C)*-.03,"YXZ"),this.lg=(this.lg===void 0?.5:this.lg)+(this.luzEn(n.pos,1.3)-(this.lg===void 0?.5:this.lg))*Math.min(1,t*5);for(let ft of this.vmm)ft.envMapIntensity=this.lg*1.4;this.reb.intensity=.08+this.lg*.6;let pt=new pe().setFromEuler(new qn(G.rotation.x*.8*(1-C),G.rotation.y*.8*(1-C),0,"YXZ"));this.foco(a,e.localToWorld(new He(G.position.x*.8,G.position.y-.02,-Math.min(.46,F?Math.max(.1,F.t-.12):1))),pt.premultiply(e.quaternion),n.luz&&n.alive?56:0);let yt=di(e.position.x,e.position.y,e.position.z,N.x,N.y,N.z,14);if(yt&&n.luz&&n.alive){let ft=Math.max(.15,yt.t-.35);this.bote_.position.copy(e.position).addScaledVector(N,ft),this.bote_.intensity+=(1.5+Math.min(1.6,yt.t*.3)-this.bote_.intensity)*Math.min(1,t*14)}else this.bote_.intensity=0;this.son.listen(e.position,n.yaw)}foco(t,e,n,i){t.position.copy(e),t.target.position.set(0,0,-5).applyQuaternion(n).add(e),t.target.updateMatrixWorld(),t.intensity=i,this.pv.uniforms.c.value.copy(this.cam.position),this.pv.uniforms.f.value.set(0,0,-1).applyQuaternion(n),this.pv.uniforms.on.value=i?1:0}otros(t){let e=[];for(let n of this.ents.values()){if(!n.op)continue;let i=n.yaw,s=-Math.sin(i)*n.vel.x-Math.cos(i)*n.vel.z,a=Math.cos(i)*n.vel.x-Math.sin(i)*n.vel.z,o=n.desl?0:1;n.op.root.position.copy(n.pos),n.op.root.rotation.y=i,n.op.update(t,s*o,a*o,n.pitch,n.cr)&&n.alive&&Math.hypot(s,a)>1.6&&this.son.play("paso",n.pos,this.tapado(n.pos)),n.li=(n.li||.4)+(this.luzEn(n.pos,1.2)-(n.li||.4))*Math.min(1,t*4),n.op.light(n.li),n.alive&&n.luz&&e.push(n)}e.sort((n,i)=>n.pos.distanceToSquared(this.cam.position)-i.pos.distanceToSquared(this.cam.position)),this.linR.forEach((n,i)=>{let s=e[i];if(n.shadow.autoUpdate=!!s,!s){n.intensity=0;return}let a=new He(.105,-.026,0);s.op.gun.localToWorld(a);let o=this.dir(s);n.position.copy(a).addScaledVector(o,.03),n.target.position.copy(a).addScaledVector(o,5),n.target.updateMatrixWorld(),n.intensity=34;let l=this.des(i),c=this.cam.position.clone().sub(a),h=c.length(),d=Math.max(0,c.normalize().dot(o));l.position.copy(n.position);let u=Math.pow(d,24)+.05;l.material.opacity=u,l.scale.setScalar(.1+u*Math.min(1.1,.2+h*.07)),l.visible=!0,s.gl=1}),this.ds&&this.ds.forEach((n,i)=>{e[i]||(n.visible=!1)})}des(t){if(this.ds=this.ds||[],!this.ds[t]){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(255,250,235,1)"),i.addColorStop(.15,"rgba(255,245,220,.8)"),i.addColorStop(.4,"rgba(255,240,210,.18)"),i.addColorStop(1,"rgba(255,240,210,0)"),n.fillStyle=i,n.fillRect(0,0,64,64),this.ds[t]=new os(new Hi({map:new hs(e),blending:si,depthWrite:!1,transparent:!0,color:new At(4,3.9,3.6)})),this.scene.add(this.ds[t])}return this.ds[t]}hud(t){this.avT>0&&(this.avT-=t,this.avT<=0&&this.uA.replaceChildren());let e=this.me;if(!e||!this.enPartida())return;let n=(o,l)=>{o.textContent!==l&&(o.textContent=l)},i=new Date,s=o=>String(o).padStart(2,"0");n(this.uF,i.getFullYear()+"-"+s(i.getMonth()+1)+"-"+s(i.getDate())+"  "+s(i.getHours())+":"+s(i.getMinutes())+":"+s(i.getSeconds())),n(this.uMa,String(this.marca[0])),n(this.uMr,String(this.marca[1]));let a=Math.max(0,Math.ceil(this.tl||0));n(this.uMt,this.fase==="viva"?Math.floor(a/60)+":"+s(a%60):"R"+this.ronda),n(this.uV,String(Math.ceil(e.hp))),n(this.uB,e.rel>0?"--":String(e.ammo)),n(this.uBt,e.rel>0?"RECARGANDO":e.ammo===0?"RECARGA":"SZ-9"),this.uMi.style.opacity=this.cfg.punto&&e.alive&&!e.ads&&!this.corre&&e.rel<=0?1:0,this.fase==="cuenta"&&this.tl>0&&!this.avT?this.aviso(String(Math.ceil(this.tl)),"",.12):this.fase==="cuenta"&&this.tl>0&&this.avT<.13&&this.uA.textContent.length===1&&this.aviso(String(Math.ceil(this.tl)),"",.12)}captura(){if(this.menuP=!1,!this.tactil&&this.cv.requestPointerLock)try{let t=this.cv.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}pausa(){if(!this.enPartida()||this.fase==="final")return;this.menuP=!0,this.apunta=!1,this.keys={};let t=Wt(W("div","caja"),W("h1","","PAUSA"),W("p","",this.sala?"La partida sigue mientras tanto.":"Los bots no esperan: la partida sigue."));this.panel(Wt(t,Wt(W("div","fila"),W("button","p","Seguir",()=>{this.panel(null),this.captura()}),W("button","","Ajustes",()=>this.ajustes(()=>this.pausa())),W("button","","Abandonar",()=>this.menu()))))}eventos(){this.ab=new AbortController;let t={signal:this.ab.signal,capture:!0},e=(n,i,s,a)=>n.addEventListener(i,s,Object.assign({},t,a));e(window,"resize",()=>this.medir()),e(window,"keydown",n=>{n.target.tagName!=="INPUT"&&(n.stopImmediatePropagation(),this.enPartida()&&(!n.ctrlKey&&!n.metaKey&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","KeyC"].includes(n.code)&&n.preventDefault(),!this.menuP&&(this.keys[n.code]=!0,!n.repeat&&(n.code==="Space"?this.salta=!0:n.code==="KeyC"?this.desliza():n.code==="KeyR"&&this.me?this.recarga(this.me):n.code==="KeyF"&&this.me?(this.me.luz=!this.me.luz,this.son.play("seco")):(n.code==="Escape"||n.code==="KeyP")&&!document.pointerLockElement&&this.pausa()))))}),e(window,"keyup",n=>{n.target.tagName!=="INPUT"&&(n.stopImmediatePropagation(),this.keys[n.code]=!1)}),e(window,"blur",()=>{this.keys={},this.apunta=!1}),e(document,"pointerlockchange",()=>{!document.pointerLockElement&&!this.tactil&&this.pn.classList.contains("hide")&&this.pausa()}),e(this.cv,"mousedown",n=>{if(!(!this.enPartida()||this.tactil)){if(this.son.resume(),!document.pointerLockElement){this.captura();return}n.button===0?this.gat=!0:n.button===2&&(this.apunta=!0)}}),e(window,"mouseup",n=>{n.button===2&&(this.apunta=!1)}),e(this.dom,"contextmenu",n=>n.preventDefault()),e(document,"mousemove",n=>{document.pointerLockElement===this.cv&&this.mira(n.movementX,n.movementY,.0021)}),this.dedos(e)}mira(t,e,n){if(!this.me||!this.me.alive||this.menuP||Math.abs(t)>600)return;let i=n*this.cfg.sens*(this.me.ads?.62:1);this.yaw=Zi(this.yaw-t*i),this.pitch=Fe(this.pitch-e*i,-1.35,1.35),this.dx=(this.dx||0)+t,this.dy=(this.dy||0)+e}dedos(t){let e=this.tac,n=W("div","base"),i=W("div","palo");e.append(n,i),this.tq={x:0,y:0};let s=new Map,a=(u,f,p,_,m,g)=>{let v=W("div","",u);return Object.assign(v.style,{width:f+"px",height:f+"px",right:p+"px",bottom:_+"px"}),v.fn=m,v.up=g,e.append(v),v};a("FUEGO",88,34,78,()=>{this.gat=!0});let o=a("APUNTAR",62,136,62,()=>{this.apunta=!this.apunta,o.classList.toggle("hundido",this.apunta)});a("RECARGA",56,130,140,()=>this.me&&this.recarga(this.me));let l=a("AGACHAR",56,210,30,()=>{this.desliza()||(this.agach=!this.agach,l.classList.toggle("hundido",this.agach))});a("SALTAR",56,40,180,()=>{this.salta=!0}),a("LUZ",44,110,214,()=>{this.me&&(this.me.luz=!this.me.luz)});let c=a("II",40,0,0,()=>this.pausa());Object.assign(c.style,{right:"auto",bottom:"auto",left:"14px",top:"64px"});let h=(u,f,p)=>{let _=f-u.x0,m=p-u.y0,g=Math.hypot(_,m)/52;g>1&&(_/=g,m/=g),this.tq.x=_/52,this.tq.y=m/52,Math.hypot(this.tq.x,this.tq.y)<.14&&(this.tq.x=this.tq.y=0),i.style.transform=`translate(${_}px,${m}px)`};t(e,"pointerdown",u=>{u.preventDefault(),this.son.resume();let f=u.target.fn?u.target:null,p={x:u.clientX,y:u.clientY,b:f};if(f&&f.fn(),!f&&u.clientX<innerWidth*.42){let _=n.getBoundingClientRect();p.j=!0,p.x0=_.left+_.width/2,p.y0=_.top+_.height/2,Math.hypot(u.clientX-p.x0,u.clientY-p.y0)>120&&(p.x0=u.clientX,p.y0=u.clientY),h(p,u.clientX,u.clientY)}s.set(u.pointerId,p);try{e.setPointerCapture(u.pointerId)}catch{}},{passive:!1}),t(e,"pointermove",u=>{let f=s.get(u.pointerId);f&&(f.j?h(f,u.clientX,u.clientY):this.mira(u.clientX-f.x,u.clientY-f.y,.0056),f.x=u.clientX,f.y=u.clientY)});let d=u=>{let f=s.get(u.pointerId);f&&f.j&&(this.tq.x=this.tq.y=0,i.style.transform=""),s.delete(u.pointerId)};t(e,"pointerup",d),t(e,"pointercancel",d)}salir(){this.stop||(this.fin(),this.stop=!0,cancelAnimationFrame(this.raf),clearInterval(this.bg),this.ab&&this.ab.abort(),document.pointerLockElement&&document.exitPointerLock(),this.son.close(),this.scene&&this.scene.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n in e)e[n]&&e[n].isTexture&&e[n].dispose();e.dispose()}}),this.lente&&this.lente.dispose(),this.r&&(this.r.dispose(),this.r.forceContextLoss()),this.dom.remove(),this.op.onExit&&this.op.onExit())}},wr=null;window.DUELO3D={open(r){return wr&&!wr.stop&&wr.salir(),wr=new Nu(r),["localhost","127.0.0.1"].includes(location.hostname)&&(window.__d3=wr),wr}}});dy();})();
