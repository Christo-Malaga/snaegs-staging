import{a as e,i as t}from"./emotion-BNYANoYQ.js";import{Fn as n,In as r,Qr as i,Tn as a,Ur as o,Vi as s,W as c,Wr as l,Z as u,ao as d,eo as f,in as p,ms as m,ps as h,qt as g,so as _}from"./three.module-CMu5N53P.js";import{t as v}from"./devices-BzKJoOEw.js";import{a as y,d as b,i as x,n as ee,o as S,r as C,u as w}from"./kleid3d-CG7QmfbA.js";var T=/vec3 kC = kA \* mix\(mix\(0\.7, 0\.88, kS1\), 1\.0, kS2\);/;function E(e,{schatten:t=.72}={}){if(!e?.userData?.kleid||e.userData.comic)return e;e.userData.comic=!0;let n=e.onBeforeCompile,r=e.customProgramCacheKey.call(e);return e.onBeforeCompile=function(e,r){n.call(this,e,r),e.fragmentShader=e.fragmentShader.replace(T,`vec3 kC = kA * mix(${t.toFixed(3)}, 1.0, kS1);`)},e.customProgramCacheKey=()=>`${r}|comic-${t.toFixed(2)}`,e.needsUpdate=!0,e}var D=(e,t=24)=>Math.floor(e*t)/t,O=`#0e0f1c`,k=`#f7f6f2`,A=`#e2a514`,j=`#44d9ff`,M=56,N={ruhe:{braueH:0,braueW:0,auge:1,froh:0,mund:0,arme:0,frost:0,schreck:0,lehne:0},fokus:{braueH:-.05,braueW:.45,auge:.72,froh:0,mund:4,arme:0,frost:0,schreck:0,lehne:.06},freude:{braueH:.12,braueW:-.1,auge:1,froh:1,mund:1,arme:.45,frost:0,schreck:0,lehne:0},jubel:{braueH:.2,braueW:-.2,auge:1,froh:1,mund:1,arme:1,frost:0,schreck:0,lehne:0},lachen:{braueH:.06,braueW:.18,auge:1,froh:1,mund:1,arme:.2,frost:0,schreck:0,lehne:-.04},getroffen:{braueH:.16,braueW:-.5,auge:1.12,froh:0,mund:2,arme:0,frost:0,schreck:1,lehne:-.05},frieren:{braueH:.05,braueW:-.35,auge:.7,froh:0,mund:3,arme:0,frost:1,schreck:0,lehne:0},sieg:{braueH:.24,braueW:-.25,auge:1,froh:1,mund:1,arme:1,frost:0,schreck:0,lehne:0}},P=[`braueH`,`braueW`,`auge`,`froh`,`arme`,`frost`,`schreck`,`lehne`],te=class{constructor({groesse:e=256,motive:t=null}={}){this.c=document.createElement(`canvas`),this.c.width=this.c.height=e,this.g=this.c.getContext(`2d`),this.S=e,this.motive=t,this.name=`ruhe`,this.bis=1/0,this.v={...N.ruhe,bx:0,by:0},this.blickZ={x:0,y:0},this.hop=null,this.zuckAm=-9,this.blinzelAm=1.6,this.letzt=-1,this.tAlt=0}stimmung(e,t,n=1/0){N[e]&&(this.name=e,this.seit=t,this.bis=t+n,(e===`jubel`||e===`sieg`)&&this.hopp(t,e===`sieg`?1.25:1),e===`freude`&&this.hopp(t,.55),e===`getroffen`&&this.zuck(t))}blick(e,t){this.blickZ.x=Math.max(-1,Math.min(1,e)),this.blickZ.y=Math.max(-1,Math.min(1,t))}hopp(e,t=1){this.hop={t0:e,h:t}}zuck(e){this.zuckAm=e}male(e){let t=Math.min(.1,Math.max(0,e-this.tAlt));this.tAlt=e,e>this.bis&&(this.name=`ruhe`,this.bis=1/0);let n=N[this.name],r=1-Math.exp(-t*14);for(let e of P)this.v[e]+=(n[e]-this.v[e])*r;return this.v.mund=n.mund,this.v.bx+=(this.blickZ.x-this.v.bx)*(1-Math.exp(-t*10)),this.v.by+=(this.blickZ.y-this.v.by)*(1-Math.exp(-t*10)),e-this.letzt<1/30&&e>=this.letzt?!1:(this.letzt=e,this.zeichne(e),!0)}zeichne(e){let{g:t,S:n,v:r}=this;t.clearRect(0,0,n,n);let i=n*.25,a=n*.93,o=0,s=0;if(this.hop){let t=(e-this.hop.t0)/.62;if(t>=1.25)this.hop=null;else if(t<.12)s=.16*Math.sin(t/.12*Math.PI*.5)*this.hop.h;else if(t<.86){let e=(t-.12)/.74;o=Math.sin(e*Math.PI)*i*.62*this.hop.h,s=-.1*Math.sin(e*Math.PI)*this.hop.h}else s=.14*Math.sin((t-.86)/.39*Math.PI)*this.hop.h*(1-(t-.86)/.39)}let c=e-this.zuckAm,l=0;if(c>=0&&c<.55){let e=1-c/.55;l=Math.sin(c*48)*e*e*i*.16,s+=.18*e*e}let u=Math.sin(e*2.3)*.022,d=r.frost>.05?Math.sin(e*61)*i*.035*r.frost:0,f=this.name===`lachen`?Math.sin(e*9)*.05:0,p=1+u-s,m=1-u*.6+s*.9,h=r.lehne+f+(c>=0&&c<.55?Math.sin(c*30)*.06*(1-c/.55):0),g=n*.5+l+d,_=a-i*p-o,v=1-Math.min(1,o/(i*.8))*.5;if(t.fillStyle=`rgba(85,83,74,${.24*v})`,t.beginPath(),t.ellipse(n*.5+l*.4,a+i*.03,i*.92*m*v,i*.11*v,0,0,Math.PI*2),t.fill(),r.arme>.04){t.fillStyle=O;for(let n of[-1,1]){let a=Math.sin(e*13+(n>0?0:1.4))*.18*r.arme,o=-Math.PI/2+n*(.55+(1-r.arme)*1.1+a),s=g+n*i*.82*m,c=_+i*.02,l=i*(.62+.36*r.arme),u=s+Math.cos(o)*l,d=c+Math.sin(o)*l;w(t,s,c,u,d,i*.2,i*.1),t.beginPath(),t.arc(u,d,i*.12,0,Math.PI*2),t.fill()}}let b=[],x=Math.cos(h),ee=Math.sin(h);for(let e=0;e<M;e++){let t=e/M*Math.PI*2,n=1+.08*Math.sin(t),r=Math.cos(t)*i*m*n*(1+.03*Math.sin(t)),s=Math.sin(t)*i*p*n;o<1&&(s=Math.min(s,a-_));let c=r,l=s-(a-_);r=c*x-l*ee,s=c*ee+l*x+(a-_),b.push(g+r,_+s)}let S=()=>{t.beginPath();for(let e=0;e<M;e++){let n=2*((e+M-1)%M),r=2*e,i=2*((e+1)%M),a=2*((e+2)%M);e===0&&t.moveTo(b[r],b[r+1]),t.bezierCurveTo(b[r]+(b[i]-b[n])/6,b[r+1]+(b[i+1]-b[n+1])/6,b[i]-(b[a]-b[r])/6,b[i+1]-(b[a+1]-b[r+1])/6,b[i],b[i+1])}t.closePath()},C=t.createRadialGradient(g-i*.38,_-i*.5,i*.1,g,_,i*1.25);if(C.addColorStop(0,`#30324a`),C.addColorStop(.55,`#15172a`),C.addColorStop(1,O),S(),t.fillStyle=C,t.fill(),r.frost>.03){t.save(),S(),t.clip(),t.globalAlpha=.55*r.frost,t.fillStyle=j,t.beginPath(),t.ellipse(g,_-i*.95,i*1.2,i*.55,0,0,Math.PI*2),t.fill(),t.globalAlpha=.8*r.frost,t.strokeStyle=k,t.lineWidth=i*.05,t.lineCap=`round`;for(let e=-2;e<=2;e++)t.beginPath(),t.moveTo(g+e*i*.3,_-i*.55),t.lineTo(g+e*i*.3+i*.04,_-i*.38-(e%2?0:i*.1)),t.stroke();t.restore()}t.save(),t.strokeStyle=`rgba(247,246,242,0.32)`,t.lineWidth=i*.07,t.lineCap=`round`,t.beginPath(),t.ellipse(g,_,i*m*.8,i*p*.8,h,Math.PI*1.08,Math.PI*1.36),t.stroke(),t.restore();let T=g+Math.sin(h)*i*.3,E=_+i*.02;this.augen(t,T,E,i,e),this.mund(t,T+i*.06,E+i*.33,i,e);let D=o>0?Math.min(i*.12,o*.18):0;this.brauen(t,T,_-i*p*1.06-i*.12-r.braueH*i+D,i),r.mund===2&&r.schreck>.3&&this.schweiss(t,g+i*1.02,_-i*.62,i*.2),(this.name===`jubel`||this.name===`sieg`)&&this.emanata(t,g,_-i*p-i*.36,i,e),this.name===`sieg`&&this.sterne(t,g,_-i*.2,i,e),r.frost>.4&&this.motive?.eiskristall&&(t.save(),t.globalAlpha=r.frost,y(t,this.motive.eiskristall,{x:g+i*1.15,y:_-i*.95,groesse:i*.62,linie:i*.07,farbe:`cyan`}),t.restore())}augen(e,t,n,r,i){let{v:a}=this,o=1,s=i-this.blinzelAm;s>0&&s<.16&&(o=Math.abs(s/.08-1)),s>.16&&(this.blinzelAm=i+2.6+(Math.sin(i*12.9898)*43758.5453%1+1)%1*2.2);let c=r*.4,l=r*.58*Math.max(.06,a.auge*o)*(1+a.schreck*.1);for(let i of[-1,1]){let o=t+i*r*.34,s=n-r*.08;if(e.save(),e.translate(o,s),e.rotate(i*4*Math.PI/180),a.froh>.5){e.strokeStyle=k,e.lineWidth=r*.12,e.lineCap=`round`,e.beginPath(),e.moveTo(-c*.48,l*.1),e.quadraticCurveTo(0,-l*.62,c*.48,l*.1),e.stroke(),e.restore();continue}let u=()=>{e.beginPath();for(let t=0;t<=40;t++){let n=t/40*Math.PI*2,r=Math.cos(n),i=Math.sin(n),a=c/2*Math.sign(r)*Math.abs(r)**(2/2.6),o=l/2*Math.sign(i)*Math.abs(i)**(2/2.6);t?e.lineTo(a,o):e.moveTo(a,o)}e.closePath()};if(u(),e.fillStyle=k,e.fill(),l>r*.08){e.save(),u(),e.clip();let t=c*.37*(1-a.schreck*.42),n=-i*c*.1+a.bx*c*.2,r=l*.12+a.by*l*.16;e.fillStyle=O,e.beginPath(),e.arc(n,r,t,0,Math.PI*2),e.fill(),e.fillStyle=k,e.beginPath(),e.arc(n-t*.36,r-t*.4,t*.27,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(n+t*.3,r+t*.28,t*.12,0,Math.PI*2),e.fill(),e.restore()}e.restore()}}mund(e,t,n,r,i){let{v:a}=this;if(e.save(),e.strokeStyle=k,e.fillStyle=k,e.lineCap=`round`,e.lineJoin=`round`,e.lineWidth=r*.065,a.mund===1){let a=r*(.2+.03*Math.sin(i*9));e.beginPath(),e.moveTo(t-a,n-r*.03),e.quadraticCurveTo(t,n+r*.32,t+a,n-r*.03),e.closePath(),e.fill(),e.fillStyle=`rgba(14,15,28,0.55)`,e.beginPath(),e.ellipse(t,n+r*.1,a*.45,r*.06,0,0,Math.PI*2),e.fill()}else if(a.mund===2)e.beginPath(),e.ellipse(t,n+r*.03,r*.085,r*.11,0,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(14,15,28,0.5)`,e.beginPath(),e.ellipse(t,n+r*.06,r*.045,r*.055,0,0,Math.PI*2),e.fill();else if(a.mund===3){e.beginPath();for(let a=0;a<=5;a++){let o=t-r*.16+a/5*r*.32,s=n+(a%2?r*.05:-r*.02)+Math.sin(i*50+a)*r*.01;a?e.lineTo(o,s):e.moveTo(o,s)}e.stroke()}else a.mund===4?(e.beginPath(),e.moveTo(t-r*.12,n+r*.02),e.lineTo(t+r*.1,n-r*.01),e.stroke()):(e.beginPath(),e.moveTo(t-r*.14,n-r*.01),e.quadraticCurveTo(t-r*.01,n+r*.09,t+r*.12,n-r*.01),e.lineTo(t+r*.16,n-r*.06),e.stroke());e.restore()}brauen(e,t,n,r){let{v:i}=this;e.fillStyle=O;for(let a of[-1,1]){let o=t+a*r*.13,s=t+a*r*.5,c=n+i.braueW*r*.16,l=n-i.braueW*r*.07-r*.02,u=r*.13;e.beginPath(),e.moveTo(o,c-u*.5),e.quadraticCurveTo((o+s)/2,(c+l)/2-r*.09,s,l),e.quadraticCurveTo((o+s)/2,(c+l)/2+r*.02,o,c+u*.5),e.quadraticCurveTo(o-a*u*.35,c,o,c-u*.5),e.fill()}}schweiss(e,t,n,r){e.save(),e.fillStyle=`rgba(68,217,255,0.7)`,e.strokeStyle=O,e.lineWidth=r*.16,e.beginPath(),e.moveTo(t,n-r*1.2),e.quadraticCurveTo(t+r*.9,n+r*.1,t,n+r*.6),e.quadraticCurveTo(t-r*.9,n+r*.1,t,n-r*1.2),e.fill(),e.stroke(),e.restore()}emanata(e,t,n,r,i){e.fillStyle=O;let a=.85+.15*Math.sin(i*10);for(let i of[-.62,0,.62]){let o=r*.2,s=r*(.48+.08*a),c=i-Math.PI/2;w(e,t+Math.cos(c)*o,n+Math.sin(c)*o,t+Math.cos(c)*s,n+Math.sin(c)*s,r*.08,r*.03)}}sterne(e,t,n,r,i){for(let a=0;a<3;a++){let o=i*1.6+a*Math.PI*2/3,s=t+Math.cos(o)*r*1.55,c=n+Math.sin(o)*r*.75-r*.35,l=r*(.2+.05*Math.sin(i*7+a));e.save(),e.translate(s,c),e.rotate(i*2+a),e.beginPath();for(let t=0;t<=64;t++){let n=t/64*Math.PI*2,r=Math.cos(n),i=Math.sin(n),a=(Math.abs(r)**.6+Math.abs(i)**.6)**(-1/.6);t?e.lineTo(r*a*l,i*a*l):e.moveTo(r*a*l,i*a*l)}e.closePath(),e.fillStyle=A,e.fill(),e.restore()}}},ne=`#f7f6f2`;function re(e,t){let n=document.createElement(`canvas`);return n.width=Math.round(e),n.height=Math.round(t),n}function ie(e){let t=new c(e);return t.colorSpace=f,t.anisotropy=4,t}function ae(e,t){let n=e=>e.map(([e,n])=>[e,n*t]);return{...e,h:e.h*t,kontur:(e.kontur??[]).map(e=>({...e,pts:n(e.pts)})),detail:(e.detail??[]).map(e=>({...e,pts:n(e.pts)})),farbe:(e.farbe??[]).map(n),schatten:[]}}function F(e,t){return{x:0,v:0,schritt(n){let r=n;for(;r>1e-5;){let n=Math.min(r,1/120);this.v+=(-e*this.x-t*this.v)*n,this.x+=this.v*n,r-=n}},ruhe(){this.x=this.v=0}}}function oe(e,{lokal:t,UPX:n,U:r,mitte:c,breite:u}){let f={geos:[],mats:[],tex:[]},m=new a;m.position.copy(t(c[0],c[1],.004)),e.add(m);let g=u*1.34,v=u*.96,w=re(g*2,v*2),T=re(g*2,v*2),D=ie(w),O=ie(T);f.tex.push(D,O);let k=new s(g*n,v*n),A=new l({map:D,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});f.geos.push(k),f.mats.push(A);let j=new o(k,A);j.renderOrder=4,m.add(j);let M=.055,N=new a;N.position.z=M,m.add(N);let P=E(b(new i({color:ne,roughness:1,metalness:0}),r,{glanz:.35,schraffur:.22,korn:1}),{schatten:.8}),te=E(b(new i({color:3421999,roughness:1,metalness:0}),r,{schraffur:0,korn:.8}),{schatten:.62}),oe=new d({uniforms:{uTinte:r.tinte,uPx:{value:3},uRes:{value:new h(1,1)},uTiefe:{value:.004},uAlpha:{value:1}},vertexShader:C,fragmentShader:ee,side:1});f.mats.push(P,te,oe);let I=null,L=null;function se(e){L=e;let t=ae(e.treffer,.72),n=e.versus;for(let[e,r]of[[w,!1],[T,!0]]){let i=e.getContext(`2d`);i.setTransform(2,0,0,2,0,0),i.clearRect(0,0,g,v);let a=g*.97/t.w,o=g/2-t.w*a/2,s=v/2-t.h*a/2;i.save(),i.fillStyle=r?ne:I??x.erdbeere,i.globalAlpha=r?1:I?.8:.5;for(let e of t.farbe)i.beginPath(),e.forEach(([e,t],n)=>n?i.lineTo(o+e*a,s+t*a):i.moveTo(o+e*a,s+t*a)),i.closePath(),i.fill();i.restore(),y(i,t,{x:g/2,y:v/2,groesse:g*.97,linie:5,farbe:r||I?!1:`erdbeere`}),n&&y(i,{...n,kontur:[],farbe:[]},{x:g/2,y:v/2,groesse:u,linie:5.2,farbe:!1})}D.needsUpdate=O.needsUpdate=!0,A.opacity=1}function ce(e){let t=u/e.w*n,r=new p(e.buchstaben.map(n=>{let r=n.slice(),i=r[0],a=r[r.length-1];return Math.hypot(i[0]-a[0],i[1]-a[1])<.01&&r.pop(),new _(r.map(([n,r])=>new h((n-e.w/2)*t,-(r-e.h/2)*t)))}),{depth:.07,bevelEnabled:!1,curveSegments:1,steps:1}),i=S([r]);f.geos.push(r,i);let a=new o(r,[P,te]);a.renderOrder=8;let s=new o(i,oe);s.renderOrder=7,N.add(s,a)}let R=!1;function z(e){if(R||!e?.versus||!e?.treffer)return;let t=typeof e.versus==`function`?e.versus():e.versus;se({versus:t,treffer:typeof e.treffer==`function`?e.treffer():e.treffer}),ce(t),R=!0}let B=F(210,12),V=F(330,13),H=F(170,10),U=F(150,11),W=-1,G=e=>{let t=e%1.45;return Math.exp(-(((t-.06)/.05)**2))+.55*Math.exp(-(((t-.27)/.055)**2))};function K(e,t,{ruhig:n=!1}={}){if(!R)return;t>.1||n?(B.ruhe(),V.ruhe(),H.ruhe(),U.ruhe()):(B.schritt(t),V.schritt(t),H.schritt(t),U.schritt(t));let r=n?0:G(e),i=1+.05*r+B.x,a=V.x;N.scale.set(i*(1+a),i*(1-.6*a),i*(1+.4*B.x)),N.rotation.set(0,(n?0:Math.sin(e*.8)*.06)+Math.max(-.1,Math.min(.1,H.x*.25)),H.x),N.position.z=M+Math.max(0,U.x);let o=1+.08*r+B.x*1.25;j.scale.set(o*(1+a*.5),o*(1-a*.3),1),j.rotation.z=(n?0:Math.sin(e*.7)*.035)+H.x*.7;let s=e<W;A.map===O!==s&&(A.map=s?O:D,A.needsUpdate=!0)}function le(e,t,n){B.v+=3.4*e,V.v+=6.5*e,H.v+=4.2*t*e,U.v+=.7*e,e>=.6&&(W=n+.075)}return{setze:z,update:K,stoss:le,haut(e){I=e?.vs??null,L&&se(L)},gruppe:m,ausholen(){V.v-=4.5,B.v-=1.2},stelle({w:e,h:t,pr:n}){oe.uniforms.uRes.value.set(e*n,t*n),oe.uniforms.uPx.value=(e<520?2.4:2.8)*n},get fertig(){return R},dispose(){f.geos.forEach(e=>e.dispose()),f.mats.forEach(e=>e.dispose()),f.tex.forEach(e=>e.dispose())}}}var I={x:23,y:304,z:43,n:8},L={x:30,y:92,z:12,n:8},se={x:258,y:142,breite:186},ce={pos:[[75,742],[195,742],[315,742]],z:21},R={x:108,y:274,w:228,h:18},z=v.screenW/390,B=[`#e2a514`,`#7c5cbf`,`#2fc4ee`,`#e24a62`],V=`#9a978c`,H={schuss:8150207,schussGegner:3816758,einschlagGegner:10131340,sieg:8150207,fleck:`#191d16`,spritzer:null,tinteAnteil:.5,kruemel:null,stein:10131340},U=`#191d16`,W=`#55534a`,G=`#f7f6f2`;function K(e,t,n=0,r=new m){return r.set((e/390-.5)*v.screenW,(.5-t/845)*v.screenH,v.screenZ+n)}var le=(e,t,n)=>[e.x+(t+.5)*e.z,e.y+(n+.5)*e.z];function ue(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function de(e){let t=new c(e);return t.colorSpace=f,t.anisotropy=4,t}function fe(e){let t=e>>>0||1;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function q(e,t,n,r,i,{alpha:a=.32,breite:o=1,R:s=Math.random}={}){e.save(),e.strokeStyle=W,e.lineCap=`round`;for(let c=0;c<2;c++){e.globalAlpha=a*(c?.55:1),e.lineWidth=o*(c?.8:1);let l=(t+r)/2+(s()-.5)*1.6,u=(n+i)/2+(s()-.5)*1.6;e.beginPath(),e.moveTo(t+(s()-.5)*1.2,n+(s()-.5)*1.2),e.quadraticCurveTo(l,u,r+(s()-.5)*1.2,i+(s()-.5)*1.2),e.stroke()}e.restore()}function J(e,t,n,r=U){e.save(),e.strokeStyle=r,e.lineCap=`round`,e.lineJoin=`round`;let i=0,a=[0];for(let e=1;e<t.length;e++)a.push(i+=Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));for(let r=1;r<t.length;r++){let o=a[r]/(i||1);e.lineWidth=n*Math.min(1,.35+.65*Math.min(1,o/.08),.35+.65*Math.min(1,(1-o)/.08)),e.beginPath(),e.moveTo(t[r-1][0],t[r-1][1]),e.lineTo(t[r][0],t[r][1]),e.stroke()}e.restore()}function pe(e,t,n,r,i,a,o,s){let c=[],l=(e,t,n)=>{for(let r=0;r<=6;r++){let i=n+r/6*(Math.PI/2);c.push([e+Math.cos(i)*a,t+Math.sin(i)*a])}};l(t+a,n+a,Math.PI),l(t+r-a,n+a,-Math.PI/2),l(t+r-a,n+i-a,0),l(t+a,n+i-a,Math.PI/2),c.push([t,n+a+6]);let u=[];for(let e=0;e<c.length-1;e++){let[t,n]=c[e],[r,i]=c[e+1],a=Math.max(1,Math.round(Math.hypot(r-t,i-n)/10));for(let e=0;e<a;e++)u.push([t+(r-t)*e/a+(s()-.5)*.7,n+(i-n)*e/a+(s()-.5)*.7])}u.push(c[c.length-1]),J(e,u,o)}function me(n,r,i,a,o,{farbe:s=W,seed:c=7,breite:l=.085,mitte:u=!1}={}){u&&(i-=t(r,o,`hand`)/2),n.save(),n.strokeStyle=s,n.fillStyle=s,n.lineCap=`round`,n.lineJoin=`round`,n.lineWidth=o*l;for(let t of e(r,i,a,o,{schrift:`hand`,seed:c,neigung:.08})){if(t.pts.length<2){t.pts[0]&&(n.beginPath(),n.arc(t.pts[0][0],t.pts[0][1],o*l*.6,0,Math.PI*2),n.fill());continue}n.beginPath(),t.pts.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t)),n.stroke()}n.restore()}function he(e,t,n,r,i,{farbe:a=U,gewicht:o=820,ausrichtung:s=`left`,breite:c=`condensed`}={}){e.save(),e.fillStyle=a,e.textAlign=s,e.textBaseline=`alphabetic`,e.font=`${o} ${i}px "TikTok Sans", system-ui, sans-serif`;try{e.fontStretch=c}catch{}e.fillText(t,n,r);let l=e.measureText(t).width;return e.restore(),l}function ge(e,t,n,r,i,a,o,s=.5){e.save(),e.fillStyle=a;for(let a=0;a<4;a++){e.globalAlpha=s*(a===0?.35:.16),e.beginPath();for(let s=0;s<=18;s++){let c=s/18*Math.PI*2,l=r/2+(o()-.5)*r*.08,u=i/2+(o()-.5)*i*.14,d=t+r/2+Math.cos(c)*l+(a-1.5)*1.5,f=n+i/2+Math.sin(c)*u+(a-1.5)*.8;s?e.lineTo(d,f):e.moveTo(d,f)}e.closePath(),e.fill()}e.restore()}function _e(e,t,n){let r=typeof t==`function`?t():t;if(!r)return;if(typeof n.farbe!=`string`||!n.farbe.startsWith(`#`))return y(e,r,n);let i=n.groesse/r.w,a=n.x-r.w*i/2,o=n.y-r.h*i/2;e.save(),e.globalAlpha=n.deckung??.78,e.fillStyle=n.farbe;for(let t of r.farbe??[])t.length<3||(e.beginPath(),t.forEach(([t,r],s)=>s?e.lineTo(a+t*i+n.groesse*.028,o+r*i+n.groesse*.02):e.moveTo(a+t*i+n.groesse*.028,o+r*i+n.groesse*.02)),e.closePath(),e.fill());e.restore(),y(e,r,{...n,farbe:!1})}function ve(e,t,n,r,i=G){let a=ue(128,128),o=a.getContext(`2d`),s=o.createImageData(128,128);for(let e=0;e<16384;e++){let t=236+(r()-.5)*22;s.data[e*4]=t+11,s.data[e*4+1]=t+10,s.data[e*4+2]=t+6,s.data[e*4+3]=255}o.putImageData(s,0,0),e.save(),e.fillStyle=i,e.fillRect(0,0,t,n),e.globalAlpha=.35,e.fillStyle=e.createPattern(a,`repeat`),e.fillRect(0,0,t,n),e.restore()}var Y=`
float h12(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float rausch(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h12(i), h12(i + vec2(1.0, 0.0)), u.x), mix(h12(i + vec2(0.0, 1.0)), h12(i + vec2(1.0, 1.0)), u.x), u.y); }
float sdBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
`,ye=`
attribute vec4 aLage;  // x, y (Telefon-Einheiten), Größe, Drehung
attribute vec4 aFarbe; // rgb, Art (0 Farbe, 1 Stein, 2 Vorschau, 3 aus)
attribute vec4 aZust;  // auflösen, eis, glut, blitz
attribute vec4 aExtra; // Saat, Deckkraft, Quetschen x, y
uniform float uZ;
varying vec2 vP;
varying vec4 vFarbe;
varying vec4 vZust;
varying vec2 vExtra;
void main() {
  vFarbe = aFarbe;
  vZust = aZust;
  vExtra = aExtra.xy;
  float c = cos(aLage.w), s = sin(aLage.w);
  vec2 q = mat2(c, s, -s, c) * (position.xy * aExtra.zw) * aLage.z * 1.3;
  vP = position.xy * 2.6;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(aLage.xy + q, uZ, 1.0);
}`,be=`
uniform vec3 uTinte;
uniform vec3 uPapier;
uniform vec3 uStein;
uniform vec3 uGold;
uniform float uT;
uniform float uMuster; // 0 CI (ohne Muster), 1 Markenhaut: Muster je Farbe
uniform vec3 uM1; // Musterfarben der Haut (hell, dunkel, Akzent)
uniform vec3 uM2;
uniform vec3 uM3;
varying vec2 vP;
varying vec4 vFarbe;
varying vec4 vZust;
varying vec2 vExtra;
${Y}
/** runde Krumen auf einem verwackelten Raster: a = Deckung (Anteil an belegten Zellen) */
vec4 krumen(vec2 q, float s, float anteil) {
  vec2 i = floor(q);
  vec2 f = fract(q) - 0.5;
  vec2 jit = vec2(h12(i + s), h12(i + s + 7.1)) - 0.5;
  float r = 0.1 + 0.12 * h12(i * 1.3 + s);
  float an = step(1.0 - anteil, h12(i + s * 1.9 + 3.3));
  float d = length(f - jit * 0.4);
  return vec4(0.0, 0.0, 0.0, an * (1.0 - smoothstep(r - 0.03, r + 0.03, d)));
}
/** Muster der Markenhaut je Farbindex (Kachelraum etwa −0,86 … 0,86): Rückgabe rgb + Deckung */
vec4 muster(vec2 p, float idx, float seed, bool stein) {
  if (stein) {
    // Brocken mit Zuckerkruste: runde helle und farbige Krumen
    vec4 k = krumen(p * 2.4, seed * 5.0, 0.6);
    vec4 k2 = krumen(p * 3.1 + 1.7, seed * 2.0, 0.4);
    return vec4(mix(uM1, uM3, step(0.5, k2.a)), max(k.a, k2.a) * 0.9);
  }
  if (idx < 0.5) {
    // Erdbeere: Kerne in Reihen, versetzt, leicht gekippt
    vec2 q = p * vec2(2.6, 2.9);
    q.x += 0.5 * step(1.0, mod(floor(q.y), 2.0));
    vec2 f = fract(q) - 0.5;
    float kern = 1.0 - smoothstep(0.08, 0.13, length(f * vec2(1.6, 1.0)));
    return vec4(uM1, kern * 0.9);
  }
  if (idx < 1.5) {
    // Creme läuft von oben herab (Tropfen)
    float kante = 0.28 + 0.16 * sin(p.x * 6.5 + seed * 6.0) + 0.1 * sin(p.x * 13.0 + seed * 2.0);
    float c = smoothstep(-0.03, 0.03, p.y - kante);
    return vec4(uM1, c * 0.92);
  }
  if (idx < 2.5) {
    // Cheesecake: Keksboden unten mit Krümeln, oben ein Faden Erdbeersoße
    float boden = 1.0 - smoothstep(-0.03, 0.03, p.y + 0.36 + 0.05 * sin(p.x * 9.0 + seed * 4.0));
    float kr = krumen(p * 4.0, seed, 0.5).a * boden;
    float sosse = 1.0 - smoothstep(0.04, 0.08, abs(p.y - 0.5 - 0.07 * sin(p.x * 7.0 + seed * 5.0)));
    vec3 c = mix(uM2, uM2 * 0.72, kr);
    c = mix(c, uM3, sosse * (1.0 - boden));
    return vec4(c, max(boden, sosse * 0.85));
  }
  // Erdnuss: Zuckerkruste, runde helle Krumen
  vec4 k = krumen(p * 2.8, seed * 3.0, 0.55);
  return vec4(uM1, k.a * 0.85);
}
void main() {
  float art = vFarbe.w;
  float idx = art < 0.45 ? floor(art * 10.0 + 0.5) : (art > 1.95 && art < 2.45 ? floor((art - 2.0) * 10.0 + 0.5) : 0.0);
  if (art > 2.5 || vExtra.y < 0.004) discard;
  vec2 p = vP;
  float seed = vExtra.x;
  float aufl = vZust.x, eis = vZust.y, glut = vZust.z, blitz = vZust.w;
  bool stein = art > 0.5 && art < 1.5;
  bool vorschau = art > 1.5;
  // Kontur: abgerundetes Quadrat, gezeichnet (leicht gewellt, Steine kantiger)
  float wob = (rausch(p * 2.1 + seed * 13.1) - 0.5) * (stein ? 0.16 : 0.07) + (rausch(p * 6.0 + seed * 3.7) - 0.5) * 0.025;
  float d = sdBox(p, vec2(0.86), stein ? 0.1 : 0.22) + wob;
  float fw = max(fwidth(d), 1e-4);
  float innen = 1.0 - smoothstep(-fw, fw, d);
  float breite = (stein ? 0.16 : 0.14) * (0.8 + 0.4 * rausch(vec2(atan(p.y, p.x) * 1.4, seed * 7.0)));
  float linie = 1.0 - smoothstep(breite * 0.5 - fw, breite * 0.5 + fw, abs(d));
  vec3 col = vFarbe.rgb;
  vec3 c;
  float a;
  if (vorschau) {
    // Vorschau: gestrichelte Bleistiftkontur, ein Hauch der Farbe
    float w = atan(p.y, p.x);
    float strich = step(0.42, fract(w * 3.2 + seed));
    c = mix(uPapier, col, 0.5);
    a = innen * 0.22 + linie * strich * 0.7;
    c = mix(c, uTinte * 1.6, linie * strich);
    gl_FragColor = vec4(c, a * vExtra.y);
    #include <colorspace_fragment>
    return;
  }
  // Aquarell, leicht versetzt zur Kontur; Pigment sammelt sich am Rand
  vec2 pf = p - vec2(0.07, -0.06);
  float dF = sdBox(pf, vec2(0.8), 0.28) + (rausch(pf * 2.6 + seed * 5.3) - 0.5) * 0.14;
  float fuell = 1.0 - smoothstep(-fw, fw, dF);
  float pig = rausch(p * 1.5 + seed * 9.1);
  vec3 grund = stein ? uStein : col;
  vec3 wc = mix(uPapier, grund, (stein ? 0.62 : 0.74) + 0.2 * pig);
  wc = mix(wc, grund * 0.7, smoothstep(-0.24, 0.0, dF) * 0.55);
  wc *= 1.0 - 0.07 * rausch(p * 7.0 + seed);
  // Grafit-Schraffur rechts unten (ein Licht von links oben); Steine kreuzschraffiert
  float schatt = smoothstep(0.1, 1.0, (p.x - p.y) * 0.55 + 0.05);
  float l1 = abs(fract((p.x + p.y) * 4.2 + seed) - 0.5);
  float l2 = abs(fract((p.x - p.y) * 4.6 + seed * 2.0) - 0.5);
  float hatch = (1.0 - smoothstep(0.07, 0.15, l1)) * schatt;
  if (stein) hatch = max(hatch, (1.0 - smoothstep(0.07, 0.15, l2)) * (0.35 + schatt * 0.6));
  c = mix(uPapier, wc, fuell);
  if (uMuster > 0.5) {
    vec4 m = muster(p, idx, seed, stein);
    c = mix(c, m.rgb, m.a * fuell);
  }
  c = mix(c, uTinte, hatch * (stein ? 0.4 : 0.2) * innen);
  // Glanz: kurzer Papierstrich oben links (Gelstift)
  vec2 g = p - vec2(-0.5, 0.52);
  float glanz = (1.0 - smoothstep(0.05, 0.09, abs(g.y + g.x * 0.18))) * (1.0 - smoothstep(0.0, 0.08, abs(g.x) - 0.2));
  if (!stein) c = mix(c, uPapier * 1.04, glanz * 0.85 * fuell);
  // Riss im Stein
  if (stein) {
    float riss = abs(p.y - 0.35 * sin(p.x * 3.0 + seed * 6.0) - 0.1) ;
    c = mix(c, uTinte, (1.0 - smoothstep(0.03, 0.06, riss)) * step(abs(p.x + 0.1), 0.45) * 0.8);
  }
  c = mix(c, uTinte, linie);
  a = max(max(innen, fuell * 0.95), linie);
  // Eis: Frost breitet sich aus, Kristalllinien in Weiß, Kontur wird eisblau
  if (eis > 0.001) {
    float front = rausch(p * 1.7 + seed * 2.0);
    float bed = smoothstep(front - 0.18, front + 0.18, eis * 1.35 - 0.18);
    vec3 eisF = mix(vec3(0.84, 0.95, 1.0), vec3(0.18, 0.72, 0.93), 0.25 + 0.3 * rausch(p * 3.0 + 4.0));
    c = mix(c, eisF, bed * 0.8 * innen);
    // Kristall: ein Riss schräg durch die Kachel, zwei Äste, Glanz oben, Funkeln
    float k1 = abs(p.x - p.y * 0.55 - 0.12);
    float k2 = abs(p.y + p.x * 0.9 - 0.32) + step(p.x, 0.12) * 9.0 + step(0.62, p.x) * 9.0;
    float k3 = abs(p.y - 0.1 + p.x * 0.35) + step(-0.05, p.x) * 9.0 + step(p.x, -0.6) * 9.0;
    float kris = (1.0 - smoothstep(0.03, 0.06, min(min(k1, k2), k3))) * innen;
    c = mix(c, vec3(1.0), kris * bed * 0.85);
    c = mix(c, vec3(1.0), smoothstep(0.35, 0.8, p.y - p.x * 0.3) * innen * bed * 0.45);
    float funkel = step(0.93, h12(floor(p * 6.0) + seed * 3.0)) * innen;
    c = mix(c, vec3(1.0), funkel * bed * 0.7);
    c = mix(c, vec3(0.08, 0.36, 0.5), linie * bed * 0.75);
    float frost = step(0.86, h12(floor(p * 9.0) + seed)) * smoothstep(0.0, 0.25, d) * (1.0 - smoothstep(0.25, 0.5, d));
    a = max(a, frost * bed * 0.8);
    c = mix(c, vec3(0.9, 0.98, 1.0), frost * bed * (1.0 - innen));
  }
  // Glut: Goldsaum (diese Reihe löst sich gleich), pulsiert
  if (glut > 0.001) {
    float ring = 1.0 - smoothstep(0.04, 0.11, abs(d - 0.16));
    float puls = 0.65 + 0.35 * sin(uT * 12.0);
    c = mix(c, uGold, ring * glut * puls * (1.0 - innen));
    a = max(a, ring * glut * puls);
    c = mix(c, mix(c, uGold, 0.35), glut * innen * puls);
  }
  // Auflösen als Comic (G2): zwei klare Haltebilder mit hartem Schnitt statt weicher Tintenfront.
  //   1  Papier-Blitz: die Kachel wird weiß, die Kontur doppelt so dick (der Treffer-Stopp hält dieses Bild)
  //   2  Tintensilhouette: die Kachel ist ein Tintenabdruck mit Rissen in Papierweiß (der Würfel springt gerade heraus)
  //   3  weg
  if (aufl > 0.0) {
    float dick = 1.0 - smoothstep(breite * 1.05 - fw, breite * 1.05 + fw, abs(d));
    if (aufl < 0.2) {
      c = mix(uPapier * 1.05, uTinte, dick);
      a = max(innen, dick);
    } else if (aufl < 0.56) {
      float r = length(p);
      float w = atan(p.y, p.x) / 6.2832 * 4.0 + seed * 3.0 + (rausch(vec2(r * 5.0, seed * 11.0)) - 0.5) * 0.4;
      float riss = (1.0 - smoothstep(0.03, 0.055, abs(fract(w + 0.5) - 0.5) * r * 1.3)) * step(0.2, r) * innen;
      c = mix(uTinte, uPapier * 1.04, riss);
      a = max(innen, dick);
    } else {
      a = 0.0;
    }
  }
  c = mix(c, uPapier * 1.05, step(0.35, blitz));
  c *= 1.0 + (h12(gl_FragCoord.xy) - 0.5) * 0.035;
  gl_FragColor = vec4(c, a * vExtra.y);
  #include <colorspace_fragment>
}`,xe=`
attribute vec4 aLage;  // x, y, Größe, Drehung
attribute vec4 aFarbe; // rgb, Deckkraft
attribute float aSaat;
uniform float uZ;
varying vec2 vP;
varying vec4 vFarbe;
varying float vSaat;
void main() {
  vFarbe = aFarbe;
  vSaat = aSaat;
  float c = cos(aLage.w), s = sin(aLage.w);
  vP = position.xy * 2.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(aLage.xy + mat2(c, s, -s, c) * position.xy * aLage.z, uZ, 1.0);
}`,Se=`
varying vec2 vP;
varying vec4 vFarbe;
varying float vSaat;
${Y}
void main() {
  if (vFarbe.a < 0.004) discard;
  float r = length(vP);
  float w = atan(vP.y, vP.x);
  float zacken = 0.36 + 0.12 * rausch(vec2(w * 2.2, vSaat * 9.0)) + 0.1 * pow(rausch(vec2(w * 5.0, vSaat * 3.0)), 3.0);
  float f = 1.0 - smoothstep(zacken - 0.02, zacken + 0.02, r);
  // Satelliten
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float a = h12(vec2(fi, vSaat)) * 6.283;
    float d = 0.5 + 0.38 * h12(vec2(vSaat, fi + 3.0));
    vec2 m = vec2(cos(a), sin(a)) * d;
    float rr = 0.025 + 0.05 * h12(vec2(fi * 7.0, vSaat));
    f = max(f, 1.0 - smoothstep(rr - 0.015, rr + 0.015, length(vP - m)));
  }
  vec3 c = vFarbe.rgb * (0.94 + 0.06 * rausch(vP * 4.0 + vSaat));
  // Comic: flache Farbe, Tintenrand um den Hauptfleck (bei Tintenflecken unsichtbar)
  float rand = (1.0 - smoothstep(0.035, 0.055, zacken - r)) * step(r, zacken + 0.02);
  c = mix(c, vec3(0.098, 0.114, 0.086), rand);
  gl_FragColor = vec4(c, f * vFarbe.a);
  #include <colorspace_fragment>
}`,Ce=`
uniform float uFuell;
uniform float uVoll;
uniform float uT;
uniform vec2 uMass;
uniform vec3 uViolett;
uniform vec3 uGold;
uniform vec3 uPapier;
uniform vec3 uTinte;
varying vec2 vUv;
${Y}
void main() {
  vec2 p = (vUv - 0.5) * uMass;
  float d = sdBox(p, uMass * 0.5 - vec2(3.0), uMass.y * 0.5 - 3.0);
  float drin = 1.0 - smoothstep(-0.8, 0.8, d);
  float kante = uFuell * (uMass.x - 4.0) + 2.0 - uMass.x * 0.5 + (rausch(vec2(p.y * 0.18, uT * 1.2)) - 0.5) * 5.0;
  float voll = 1.0 - smoothstep(kante - 1.2, kante + 1.2, p.x);
  float pig = rausch(p * 0.09 + uT * 0.05);
  vec3 c = mix(uPapier, uViolett, 0.62 + 0.3 * pig);
  c = mix(c, uViolett * 0.62, smoothstep(kante - 9.0, kante, p.x) * 0.6);
  c = mix(c, uGold, uVoll * (0.25 + 0.2 * sin(uT * 9.0)));
  float a = drin * voll * step(0.002, uFuell);
  float ring = (1.0 - smoothstep(0.6, 2.2, abs(d + 0.5 - 4.0 * (0.5 + 0.5 * sin(uT * 9.0))))) * uVoll;
  gl_FragColor = vec4(mix(c, uGold, ring), max(a, ring * 0.9));
  #include <colorspace_fragment>
}`,we={"kombo-2":{text:`Kombo ×2`,farbe:`#e2a514`,groesse:1},"kombo-3":{text:`Kombo ×3`,farbe:`#e2a514`,groesse:1.08},"kombo-4":{text:`Kombo ×4`,farbe:`#e2a514`,groesse:1.16},"kombo-5":{text:`Kombo ×5`,farbe:`#e2a514`,groesse:1.24},bereit:{text:`Angriff bereit`,farbe:`#7c5cbf`,groesse:.9,motiv:`tintenschuss`},eis:{text:`Eingefroren!`,farbe:`#2fc4ee`,groesse:.9,motiv:`eiskristall`},steine:{text:`3 Steine!`,farbe:`#8e8d86`,groesse:.9,motiv:`stein`},konter:{text:`Konter!`,farbe:`#8e8d86`,groesse:1},sieg:{text:`Sieg!`,farbe:`#e2a514`,groesse:1.35,motiv:`krone`,px:132}};function Te(e,t,n=null){let r={...we[e],...n?.schilder?.[e]??n?.schilder?.[e.replace(/-\d$/,``)]??{}},i=ue(640,200),a=i.getContext(`2d`),o=fe(e.length*97+13),s=r.px??92;a.font=`820 ${s}px "TikTok Sans", system-ui, sans-serif`;try{a.fontStretch=`condensed`}catch{}let c=a.measureText(r.text).width,l=r.motiv?s/92*96:0,u=(640-c-l)/2+l;ge(a,u-26-l,100-s*.6,c+l+52,s*1.28,r.farbe,o,.95),a.save(),a.lineJoin=`round`,a.strokeStyle=G,a.lineWidth=14,a.font=`820 ${s}px "TikTok Sans", system-ui, sans-serif`;try{a.fontStretch=`condensed`}catch{}let d=100+s*.37;return a.strokeText(r.text,u,d),a.fillStyle=U,a.fillText(r.text,u,d),a.restore(),r.motiv&&t?.[r.motiv]&&_e(a,t[r.motiv],{x:u-l/2-6,y:100,groesse:s/92*86,linie:7,farbe:r.motivFarbe??!0}),t?.unterstreichung&&y(a,t.unterstreichung,{x:u+c/2,y:Math.min(186,d+30),groesse:Math.min(420,c*.9),linie:9,farbe:!1}),{c:i,verh:640/200,groesse:r.groesse}}function Ee(e,t=`#b8840c`){let n=ue(320,120),r=n.getContext(`2d`),i=`+${e.toLocaleString(`de-DE`)}`;r.font=`760 64px "TikTok Sans", system-ui, sans-serif`;try{r.fontStretch=`condensed`}catch{}let a=r.measureText(i).width;return r.lineJoin=`round`,r.strokeStyle=G,r.lineWidth=10,r.strokeText(i,(320-a)/2,84),r.fillStyle=t,r.fillText(i,(320-a)/2,84),{c:n,verh:320/120,groesse:1}}var De=176,Oe=28;function ke(e,{motive:t,schrift:i,onNeu:a,U:c}){let f={geos:[],mats:[],tex:[]},p=e.root,_=null,b=null,x=null,ee=ue(390*2,845*2),S=de(ee);f.tex.push(S);let C=new l({map:S,transparent:!0,toneMapped:!1});f.mats.push(C),e.screen.material?.dispose?.(),e.screen.material=C,e.screen.renderOrder=1;function w(){let e=ee.getContext(`2d`),t=fe(2027);e.setTransform(2,0,0,2,0,0),e.clearRect(0,0,390,845);let n=v.radius/z;e.save(),e.beginPath(),e.roundRect(0,0,390,845,n),e.clip(),ve(e,390,845,t,b?.papier??G);let r=(n,r)=>{for(let i=0;i<n.n;i++)for(let a=0;a<n.n;a++){let o=n.x+a*n.z+n.z*.12,s=n.y+i*n.z+n.z*.12,c=n.z*.76;e.save(),e.globalAlpha=r,e.fillStyle=b?.feld??`#ecebe5`,e.fillRect(o,s,c,c),e.restore(),q(e,o,s,o+c,s,{alpha:r*.9,breite:n.z>20?1:.7,R:t}),q(e,o+c,s,o+c,s+c,{alpha:r*.9,breite:n.z>20?1:.7,R:t}),q(e,o+c,s+c,o,s+c,{alpha:r*.9,breite:n.z>20?1:.7,R:t}),q(e,o,s+c,o,s,{alpha:r*.9,breite:n.z>20?1:.7,R:t})}};r(L,.5),pe(e,L.x-3,L.y-3,L.n*L.z+6,L.n*L.z+6,6,2.2,t);let i=L.x+8,a=L.y-19;_?.kreis&&y(e,_.kreis,{x:i,y:a,groesse:22,linie:1.7,farbe:!1}),_?.spieler&&y(e,_.spieler,{x:i,y:a+1.5,groesse:12.5,linie:1.3,farbe:`grau`}),he(e,`Gegner`,i+15,a+7.5,21,{farbe:W,gewicht:760}),q(e,24,214,150,212,{alpha:.4,breite:1,R:t}),pe(e,R.x,R.y,R.w,R.h,R.h/2,2,t),_?.tintenschuss&&y(e,_.tintenschuss,{x:R.x+R.w+18,y:R.y+R.h/2,groesse:30,linie:2.2,farbe:!0}),r(I,.62),pe(e,I.x-4,I.y-4,I.n*I.z+8,I.n*I.z+8,9,3,t);for(let[n,r]of ce.pos)q(e,n-40,r+50,n+40,r+50,{alpha:.28,breite:1,R:t});if(b&&x?.complete&&x.naturalWidth){let t=104*x.naturalHeight/x.naturalWidth;e.drawImage(x,300-104/2,50-t/2,104,t)}q(e,140,826,250,826,{alpha:.45,breite:2.4,R:t}),e.restore(),S.needsUpdate=!0}let T=new s(1,1),E=new r;E.index=T.index,E.setAttribute(`position`,T.getAttribute(`position`));let D=new n(new Float32Array(De*4),4).setUsage(g),O=new n(new Float32Array(De*4),4).setUsage(g),k=new n(new Float32Array(De*4),4).setUsage(g),A=new n(new Float32Array(De*4),4).setUsage(g);E.setAttribute(`aLage`,D),E.setAttribute(`aFarbe`,O),E.setAttribute(`aZust`,k),E.setAttribute(`aExtra`,A),E.instanceCount=0,f.geos.push(E,T);let j=e=>new u(e),M=new d({uniforms:{uTinte:{value:j(U)},uPapier:{value:j(G)},uStein:{value:j(V)},uGold:{value:j(`#e2a514`)},uT:{value:0},uZ:{value:v.screenZ+.0016},uMuster:{value:0},uM1:{value:j(G)},uM2:{value:j(W)},uM3:{value:j(`#e24a62`)}},vertexShader:ye,fragmentShader:be,transparent:!0,depthWrite:!1});f.mats.push(M);let N=new o(E,M);N.frustumCulled=!1,N.renderOrder=3,p.add(N);let P=B.map(e=>new u(e)),ne=new u(V),re=[...B],ie={...H},ae=0,F=new m;function le(e,t,n,r,i={}){if(ae>=De)return;K(e,t,0,F);let a=ae++;D.array.set([F.x,F.y,n*z*(i.hoch??1),i.dreh??0],a*4);let o=r===4?ne:P[r]??P[0],s=r>=0&&r<4?r*.1:0;O.array.set([o.r,o.g,o.b,(i.art??+(r===4))+(r===4?0:s)],a*4),k.array.set([i.aufl??0,i.eis??0,i.glut??0,i.blitz??0],a*4),A.array.set([i.saat??(e*.37+t*.11)%1,i.alpha??1,i.quetsch?.[0]??1,i.quetsch?.[1]??1],a*4)}let J=new r;J.index=T.index,J.setAttribute(`position`,T.getAttribute(`position`));let me=new n(new Float32Array(Oe*4),4).setUsage(g),ge=new n(new Float32Array(Oe*4),4).setUsage(g),Y=new n(new Float32Array(Oe),1).setUsage(g);J.setAttribute(`aLage`,me),J.setAttribute(`aFarbe`,ge),J.setAttribute(`aSaat`,Y),J.instanceCount=0,f.geos.push(J);let ke=new d({uniforms:{uZ:{value:v.screenZ+.0012}},vertexShader:xe,fragmentShader:Se,transparent:!0,depthWrite:!1});f.mats.push(ke);let Ae=new o(J,ke);Ae.frustumCulled=!1,Ae.renderOrder=2,p.add(Ae);let X=[],je=new s(R.w*z,R.h*z);f.geos.push(je);let Z=new d({uniforms:{uFuell:{value:0},uVoll:{value:0},uT:{value:0},uMass:{value:new h(R.w,R.h)},uViolett:{value:j(`#7c5cbf`)},uGold:{value:j(`#e2a514`)},uPapier:{value:j(G)},uTinte:{value:j(U)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:Ce,transparent:!0,depthWrite:!1});f.mats.push(Z);let Me=new o(je,Z);Me.position.copy(K(R.x+R.w/2,R.y+R.h/2,.0014)),Me.renderOrder=2,p.add(Me);function Ne(e,t,n,r,i,a,{z:c=.002,ordnung:u=4}={}){let d=ue(i,a),m=de(d),h=new s(n*z,r*z),g=new l({map:m,transparent:!0,depthWrite:!1,toneMapped:!1});f.tex.push(m),f.geos.push(h),f.mats.push(g);let _=new o(h,g);return _.position.copy(K(e+n/2,t+r/2,c)),_.renderOrder=u,p.add(_),{c:d,g:d.getContext(`2d`),t:m,m:_,mat:g,x:e,y:t,w:n,h:r}}let Pe=Ne(104,228,268,40,268*2,80),Q=oe(p,{lokal:K,UPX:z,U:c,mitte:[se.x,se.y],breite:se.breite}),Fe=new te({groesse:256}),Ie=de(Fe.c);f.tex.push(Ie);let Le=new s(104*z,104*z),Re=new l({map:Ie,transparent:!0,depthWrite:!1,toneMapped:!1});f.geos.push(Le),f.mats.push(Re);let ze=new o(Le,Re);ze.position.copy(K(57,I.y-4-104*.43000000000000005,.0024)),ze.renderOrder=5,p.add(ze);let $=Ne(0,0,46,46,128,128,{z:.03,ordnung:7});$.m.visible=!1;let Be=new s(v.screenW,v.screenH),Ve=new l({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});f.geos.push(Be),f.mats.push(Ve);let He=new o(Be,Ve);He.position.set(0,0,v.screenZ+.0035),He.renderOrder=6,He.visible=!1,p.add(He);let Ue=new Map,We=new s(1,1);f.geos.push(We);let Ge=Array.from({length:5},()=>{let e=new l({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,opacity:0});e.userData.karteSpaeter=!0,f.mats.push(e);let t=new o(We,e);return t.visible=!1,t.renderOrder=30,p.add(t),{m:t,mat:e,t0:0,dauer:0,x:0,y:0,breite:0,verh:1,flug:0,an:!1}}),Ke=!1;function qe(){for(let e of Object.keys(we)){let t=Te(e,_,b),n=Ue.get(e);if(n){n.t.image=t.c,n.t.needsUpdate=!0,n.groesse=t.groesse;continue}let r=de(t.c);f.tex.push(r),Ue.set(e,{t:r,verh:t.verh,groesse:t.groesse})}for(let e of[...Ue.keys()])e.startsWith(`plus:`)&&Ue.delete(e)}let Je=Promise.all([t,i.catch(()=>{})]).then(([e])=>{if(_=e,Fe.motive=e,w(),Q.setze(e),qe(),e.tippen){let t=$.g;t.clearRect(0,0,128,128),y(t,e.tippen,{x:64,y:64,groesse:112,linie:7,farbe:!1}),$.t.needsUpdate=!0}Ke=!0,Ye=``,a?.()}),Ye=``;function Xe(e,t){let n=`${e}|${t}`;if(n===Ye||!Ke)return;Ye=n;let{g:r,c:i,t:a}=Pe;r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,i.width,i.height);let o=he(r,`Kombo`,4,30,25,{farbe:W,gewicht:700});he(r,`×${e}`,4+o+6,31,30);let s=he(r,t.toLocaleString(`de-DE`),264,30,25,{ausrichtung:`right`,gewicht:760}),c=b?b.punkteZeichen:`muenze`;c&&_?.[c]&&_e(r,_[c],{x:264-s-16,y:21,groesse:22,linie:1.8,farbe:b?.punkteFarbe??!0}),a.needsUpdate=!0}function Ze(e,t,n,{dauer:r=1.15,breite:i=210,flug:a=.5,t:o}={}){let s=Ue.get(e);if(!s&&e.startsWith(`plus:`)){let t=Ee(Number(e.slice(5)),b?.plusFarbe),n=de(t.c);f.tex.push(n),s={t:n,verh:t.verh,groesse:t.groesse},Ue.set(e,s)}if(!s)return;let c=Ge.find(e=>!e.an)??Ge.reduce((e,t)=>e.t0<t.t0?e:t);c.mat.map=s.t,c.mat.needsUpdate=!0,Object.assign(c,{an:!0,t0:o,dauer:r,x:t,y:n,breite:i*s.groesse,verh:s.verh,flug:a}),c.m.visible=!0}function Qe(e,t,n,r,i,{alpha:a=.85}={}){X.length>=Oe&&X.shift(),X.push({x:e,y:t,groesse:n,col:new u(r),t0:i,alpha:a,dreh:Math.random()*6.28,saat:Math.random()})}let $e=0;function et(e,t=16777215){$e=Math.max($e,e),Ve.color.set(t)}function tt(e,t,n){ae=0,e.kacheln(le),E.instanceCount=ae,D.needsUpdate=O.needsUpdate=k.needsUpdate=A.needsUpdate=!0,M.uniforms.uT.value=t;let r=0;for(let e=X.length-1;e>=0;e--){let n=X[e],i=t-n.t0,a=n.alpha*(1-Math.max(0,Math.min(1,(i-1.6)/1.4)));if(a<=.004||i<0){a<=.004&&X.splice(e,1);continue}let o=1-Math.exp(-i*18);K(n.x,n.y,0,F),me.array.set([F.x,F.y,n.groesse*z*(.55+.45*o),n.dreh],r*4),ge.array.set([n.col.r,n.col.g,n.col.b,a],r*4),Y.array[r]=n.saat,r++}if(J.instanceCount=r,me.needsUpdate=ge.needsUpdate=Y.needsUpdate=!0,Z.uniforms.uFuell.value=e.ladung,Z.uniforms.uVoll.value=+!!e.voll,Z.uniforms.uT.value=t,Xe(e.kombo,e.punkte),Q.update(t,n,{ruhig:!!e.ruhig}),Fe.male(t)&&(Ie.needsUpdate=!0),e.finger&&e.finger.a>.01){$.m.visible=!0,$.mat.opacity=e.finger.a;let t=1-.14*e.finger.druck;$.m.scale.setScalar(t),$.m.position.copy(K(e.finger.x+10,e.finger.y+16,.03+.05*(1-e.finger.druck)))}else $.m.visible=!1;$e*=Math.exp(-n*11),Ve.opacity=Math.min(.8,Math.floor($e*5)/5),He.visible=Ve.opacity>.01;for(let e of Ge){if(!e.an)continue;let n=(t-e.t0)/e.dauer;if(n>=1||n<-.5){e.an=!1,e.m.visible=!1;continue}if(n<0){e.m.visible=!1;continue}e.m.visible=!0;let r=Math.min(1,n/.16),i=1+Math.sin(r*Math.PI)*.22*(1-r)+(r<1?-(1-r)*.6:0),a=Math.max(0,(n-.72)/.28),o=e.breite*z*Math.max(.05,i)*(1+a*.15);e.m.scale.set(o,o/e.verh,1),K(e.x,e.y-n*26*e.flug,.04+n*.45*e.flug,F),e.m.position.copy(F),e.m.rotation.z=Math.sin(e.t0*7)*.05,e.mat.opacity=Math.min(1,r*1.5)*(1-a)}}function nt(e){b=e??null,re=b?.steine?[...b.steine]:[...B],re.forEach((e,t)=>P[t]?.set(e)),ne.set(b?.stein??V);let t=M.uniforms;t.uStein.value.set(b?.stein??V),t.uGold.value.set(b?.glut??`#e2a514`),t.uMuster.value=+!!b?.muster,b?.muster&&[t.uM1,t.uM2,t.uM3].forEach((e,t)=>e.value.set(b.muster[t])),Z.uniforms.uViolett.value.set(b?.ladung??`#7c5cbf`),Z.uniforms.uGold.value.set(b?.ladungSaum??`#e2a514`),Object.assign(ie,H,b?.thema??{}),Q.haut?.(b);let n=Promise.resolve();if(x=null,b?.logo){let e=new Image;e.decoding=`async`,n=new Promise(t=>{e.onload=e.onerror=()=>t()}),e.src=b.logo,x=e}return Promise.all([n,Je]).then(()=>{w(),qe(),Ye=``,a?.()})}return{bereit:Je,haut:nt,get farben(){return re},thema:ie,ebene:Ne,klecks:Fe,klecksMesh:ze,vs:Q,stelle:e=>Q.stelle(e),update:tt,schild:Ze,fleck:Qe,blitz:et,_schilder:Ge,schilderAus(){for(let e of Ge)e.an=!1,e.m.visible=!1},get fertig(){return Ke},dispose(){Q.dispose(),f.geos.forEach(e=>e.dispose()),f.mats.forEach(e=>e.dispose()),f.tex.forEach(e=>e.dispose())}}}export{R as a,_e as c,K as d,he as f,D as h,L as i,me as l,E as m,I as n,H as o,le as p,B as r,ke as s,ce as t,ge as u};