import{m as e}from"./form-Br_zNgGb.js";import{t}from"./motive-symbole-Bp0cIkLU.js";import{Cr as n,Ho as r,Tn as i,Ur as a,Vi as o,W as s,Wr as c,ao as l,co as u,ea as d,eo as f,ms as p}from"./three.module-D1BAkDBH.js";import{C as m,c as h,g,h as ee,i as _,p as v,r as te,t as y}from"./werkstoff-Dixw2Y35.js";import{n as ne,t as re}from"./hand-NbYsJ_lk.js";import{t as ie}from"./motive-BU4M5deg.js";var ae=t[`checkbox-haken`](),oe=ae.kontur[0].pts,b=ae.kontur[1].pts,x=[36.4,44.2];function S(e,t,n,r,i,a=1){let o=b.reduce((e,t,n)=>t[1]>b[e][1]?n:e,0),s=b.map(([i,o])=>[e+(i-x[0])/49*n*r+n*.02,t-a*((o-x[1]-3)/49)*n*r]),c=s.length,l=[],u=[];return s.forEach((e,t)=>{let n=s[Math.max(0,t-1)],r=s[Math.min(c-1,t+1)],a=Math.hypot(r[0]-n[0],r[1]-n[1])||1,d=-(r[1]-n[1])/a,f=(r[0]-n[0])/a,p=t<=o?t/o:(t-o)/(c-1-o),m=t<=o?i*(.62+.38*p):i*(1-.86*p**1.3);l.push([e[0]+d*m,e[1]+f*m]),u.push([e[0]-d*m,e[1]-f*m])}),[...l,...u.reverse()]}var se=`/snaegs-staging/vorschau/survey-os/claude-surveys-backend/assets/sitz-BLhNMB7W.webp`,ce=matchMedia(`(hover: none) and (pointer: coarse)`).matches,le=.16,ue=.02,C=.906,de=-.024,w={x:-.15,y:-.11},T=_.gold,fe=()=>v(T,{spiegel:.55,glanz:.5,konisch:1,riffel:132,riffelAb:.9965,s1:.22,s2:.74}),pe=()=>v(T,{spiegel:.55,glanz:.5,konisch:1}),E=e=>{let t=parseInt(e.slice(1),16);return new p((t>>16&255)/255,(t>>8&255)/255,(t&255)/255)},me=`
uniform float uHalb; varying vec2 vQ; varying vec3 vP;
void main(){ vQ = position.xy / uHalb; vec4 mv = modelViewMatrix * vec4(position, 1.0); vP = mv.xyz; gl_Position = projectionMatrix * mv; }`,he=`
uniform sampler2D uKarte;
uniform vec3 uC0, uC1, uC2, uC3, uEA, uEB, uTief;
uniform vec2 uLxy, uScheinR; uniform float uKon, uSchein, uScheinB, uE, uLackA, uSatin;
varying vec2 vQ; varying vec3 vP;
void main(){
  vec2 uv = vQ * 0.5 + 0.5;
  // Breite der Prägekante: fest in Münzmaß, mindestens ein gutes Pixel
  float e = max(uE, fwidth(vQ.x) * 0.55);
  vec3 k = texture2D(uKarte, uv).rgb;
  // Gefälle der Höhe aus acht Proben auf einem Kreis (glatte Prägekanten ohne Treppen)
  float d = e * 0.7071;
  float h1 = texture2D(uKarte, uv + vec2(e, 0.0)).r, h2 = texture2D(uKarte, uv - vec2(e, 0.0)).r;
  float h3 = texture2D(uKarte, uv + vec2(0.0, e)).r, h4 = texture2D(uKarte, uv - vec2(0.0, e)).r;
  float h5 = texture2D(uKarte, uv + vec2(d, d)).r, h6 = texture2D(uKarte, uv - vec2(d, d)).r;
  float h7 = texture2D(uKarte, uv + vec2(d, -d)).r, h8 = texture2D(uKarte, uv - vec2(d, -d)).r;
  float hx = ((h1 - h2) + 0.7071 * ((h5 - h6) + (h7 - h8))) * 0.5;
  float hy = ((h3 - h4) + 0.7071 * ((h5 - h6) - (h7 - h8))) * 0.5;
  float lit = -(hx * uLxy.x + hy * uLxy.y);
  float oben = smoothstep(0.38, 0.62, k.r);
  // mattes Feld mit rundem Strich: zwei breite Glanzkeile, die mit der Neigung wandern, ein feiner Strahl, zwei Schattenkeile
  float a = atan(vQ.y, vQ.x);
  float kk = cos(2.0 * (a - uKon));
  float w = fwidth(kk) * 1.2 + 0.006;
  // das Feld ist matt gestrahlt: weiche Keile (Streulicht); der polierte Randstab daneben hat harte
  float hell = smoothstep(0.45, 1.0, kk);
  float strahl = smoothstep(0.9975 - w * 0.2, 0.9975 + w * 0.2, cos(2.0 * (a - uKon - 0.56)));
  float dunkel = smoothstep(0.30, 1.0, -kk);
  vec3 feld = mix(uC1, uC2, max(hell * 0.7, strahl * 0.55) * uSatin);
  feld = mix(feld, mix(uC1, uC0, 0.5), dunkel * 0.75 * uSatin);
  vec3 lack = mix(uEA, mix(uEA, vec3(0.969, 0.965, 0.949), uLackA), hell);
  feld = mix(feld, lack, k.g);
  feld = mix(feld, uEB, k.b);
  // Relief: Oberseite matt und hell (Proof: mattes Relief auf dunklerem Feld), Kanten hart beleuchtet
  vec3 c = mix(feld, mix(uC2, uC3, 0.38), oben);
  c = mix(c, uC3, smoothstep(0.12, 0.3, lit));
  c = mix(c, uTief, smoothstep(0.12, 0.3, -lit) * 0.85);
  // wandernde Lichtkante, nur auf dem Relief und sehr schmal
  float b = dot(vP.xy, uScheinR) - mix(-2.0, 2.0, uSchein);
  float wb = fwidth(b) * 1.2;
  float s = (1.0 - smoothstep(0.06 * uScheinB - wb, 0.06 * uScheinB + wb, abs(b))) * step(0.0, uSchein) * smoothstep(0.0, 0.08, uScheinB);
  c = mix(c, uC3, s * (0.2 + 0.6 * oben) * (1.0 - max(k.g, k.b) * (1.0 - oben)));
  gl_FragColor = vec4(c, 1.0);
}`;function ge(e,t){let r=t||(ce?1024:2048),i=document.createElement(`canvas`);i.width=i.height=r;let a=i.getContext(`2d`);a.fillStyle=`#000`,a.fillRect(0,0,r,r),a.translate(r/2,r/2),a.scale(r/(2*C),-r/(2*C)),a.globalCompositeOperation=`lighter`,e(a,r);let o=new s(i);return o.anisotropy=8,o.generateMipmaps=!0,o.minFilter=n,o}var _e=`#ff0000`,D=`#00ff00`,O=`#0000ff`;function ve(e,t,n){e.save(),e.globalCompositeOperation=`multiply`,e.fillStyle=e.strokeStyle=t===D?`#ff00ff`:t===O?`#ffff00`:`#00ffff`,n(),e.restore()}function ye(e,t,n,r,i,a,o=.34,s=700){let c=r/70;e.fillStyle=a,e.textAlign=`center`,e.textBaseline=`alphabetic`,e.font=`${s} 100px ${te}`;let l=[...t].map(t=>e.measureText(t).width*c+r*o),u=l.reduce((e,t)=>e+t,0)-r*o,d=i>180,f=-u/2;[...t].forEach((t,a)=>{let s=f+(l[a]-r*o)/2;f+=l[a];let u=i*Math.PI/180+(d?1:-1)*s/n;e.save(),e.translate(Math.cos(u)*n,Math.sin(u)*n),e.rotate(u+(d?Math.PI/2:-Math.PI/2)),e.scale(c,-c),e.fillText(t,0,35),e.restore()})}function be(e,t,n,r,i){let a=r/2;e.beginPath(),e.moveTo(t-a+i,n-a),e.arcTo(t+a,n-a,t+a,n+a,i),e.arcTo(t+a,n+a,t-a,n+a,i),e.arcTo(t-a,n+a,t-a,n-a,i),e.arcTo(t-a,n-a,t+a,n-a,i),e.closePath()}function k(t,n,r=5){let i=document.createElement(`div`);Object.assign(i.style,{position:`fixed`,left:`-9999px`,top:`0`,width:`${n}px`,height:`${n}px`}),document.body.append(i);let a=new ne(i,{x:0,y:0,w:n,h:n},{seed:r}),o=e(r);for(let e of t)a.plane(re({pts:e.pts,r0:e.r0,t0:0,t1:600,enden:e.enden??[1,1],satt:1.5},o,{f:1,ruhig:!0}).teile);a.sofort();let s=document.createElement(`canvas`);s.width=s.height=n;let c=s.getContext(`2d`);return c.drawImage(a.spur.canvas,0,0,n,n),c.drawImage(a.spur.canvas,0,0,n,n),a.entferne(),i.remove(),s}function A(e,t){let n=e.getContext(`2d`);return n.globalCompositeOperation=`source-in`,n.fillStyle=t,n.fillRect(0,0,e.width,e.height),e}function j(e,t,n,r,i){e.save(),e.scale(1,-1),e.drawImage(t,n-i,-r-i,2*i,2*i),e.restore()}function xe(e,t,n,r,i,a=.05){let o=512*.7/49;j(e,A(k([{pts:oe.map(([e,t])=>[512/2+(e-x[0])*o,512/2+(t-x[1])*o]),r0:a*512*.7/2,enden:[.6,1]}],512,31),i),t,n,r/.7/2)}function Se(e,t,n,r,i){e.fillStyle=i,e.beginPath(),oe.slice(0,-6).forEach(([i,a],o)=>{let s=t+(i-x[0])/49*r,c=n-(a-x[1])/49*r;o?e.lineTo(s,c):e.moveTo(s,c)}),e.closePath(),e.fill()}function Ce(e,t,n,r,i,a,o){return m(ee(S(e,t,n,r,i),a,Math.min(a*.45,i*.4),o,{faseSeg:2}),v(T,{spiegel:.5,glanz:.5,s1:.2,s2:.7}),.75,_.tinte)}var M={f1:{ea:`#151812`,eb:`#2c3127`,lackA:.06,satin:1,tief:`#6b4505`,zahnImLack:!1},f2:{ea:`#151812`,eb:`#2c3127`,lackA:.06,satin:1,tief:`#6b4505`,zahnImLack:!0}};function we(e,t,n=C,r=.0026){let i=M[e],a=new l({vertexShader:me,fragmentShader:he,uniforms:{uKarte:{value:t},uHalb:{value:n},uC0:{value:E(T[0])},uC1:{value:E(T[1])},uC2:{value:E(T[2])},uC3:{value:E(T[3])},uEA:{value:E(i.ea)},uEB:{value:E(i.eb)},uTief:{value:E(i.tief)},uLackA:{value:i.lackA},uSatin:{value:i.satin},uE:{value:r},uLxy:y.uLxy,uKon:y.uKon,uSchein:y.uSchein,uScheinR:y.uScheinR,uScheinB:y.uScheinB}});return a.extensions.derivatives=!0,a}var Te={einzug:`
void main(){
  float r = length(vQ);
  vec3 f = stimme(tex(vQ));
  vec2 mu = vQ * 0.5 + 0.5; float t1 = 1.4 / 720.0;
  // Karte leicht geglättet (vier Proben), dazu ein weicher, nasser Hof weit über den Rand hinaus (grobe Stufe der Karte)
  vec2 m = (texture2D(uMaske, mu + vec2(t1, t1), 1.0).rg + texture2D(uMaske, mu + vec2(-t1, t1), 1.0).rg + texture2D(uMaske, mu + vec2(t1, -t1), 1.0).rg + texture2D(uMaske, mu - vec2(t1, t1), 1.0).rg) * 0.25 / 0.627;
  float hof = texture2D(uMaske, mu, 4.0).r / 0.627;
  float atem = uDa * (0.5 + 0.5 * sin(uT * 0.42));
  float p = mix(m.r, m.g, atem);
  // Granulation nur als Hauch (das Foto soll nicht fleckig werden); Rand und Trocknungskante bleiben voll
  p = mix(p, 1.0, 0.96 * smoothstep(0.2, 0.42, p) * (1.0 - smoothstep(1.1, 1.22, p)));
  // zum Rand hin dünner aufgetragen (mehr Wasser), die Mitte deckend
  p *= 1.0 - 0.6 * smoothstep(0.58, 0.96, r);
  p = max(p, 0.13 * smoothstep(0.1, 0.8, hof));
  p = mix(p, 1.0, 1.0 - smoothstep(0.50, 0.74, r));
  // Lasur: je weniger Pigment, desto mehr Papier; an der Trocknungskante (p > 1) steht das Pigment dichter
  vec3 c = PAPIER * pow(max(f / PAPIER, vec3(0.03)), vec3(p));
  // dieselben Lasuren wie hinter der Münze (Runde 5): Wo das Foto dünn wird, steht ihr Violett im Papier, rechts oben und
  // links unten ihr Gold. Foto und Aquarell-Ebene sind ein Blatt.
  vec2 nq = vQ / max(r, 0.001);
  float gold = clamp(smoothstep(0.62, 0.96, dot(nq, vec2(0.75, 0.66))) + smoothstep(0.72, 0.98, dot(nq, vec2(-0.73, -0.68))), 0.0, 1.0);
  vec3 las = mix(vec3(0.486, 0.361, 0.749), vec3(0.886, 0.647, 0.078), gold);
  float w = smoothstep(0.56, 0.99, r) * (0.3 + 0.7 * (1.0 - clamp(p, 0.0, 1.0))) * mix(0.55, 1.0, clamp(m.r, 0.0, 1.0)) * (0.5 + 0.12 * atem);
  c *= mix(vec3(1.0), las, w * 0.62);
  gl_FragColor = vec4(fassung(c), 1.0);
}`,tinte:`
void main(){
  float r = length(vQ);
  vec3 f = stimme(tex(vQ));
  vec2 m = texture2D(uMaske, vQ * 0.5 + 0.5).rg;
  // klein (Rangliste): Der Strich verschwände in den groben Stufen der Karte; dort trägt er kräftiger auf (uDick)
  m.r = max(m.r, clamp(texture2D(uMaske, vQ * 0.5 + 0.5, 1.5).r * 3.4, 0.0, 1.0) * uDick);
  float l = lum(f);
  vec3 c = mix(f, mix(f, vec3(l), 0.35) * 0.9, smoothstep(0.55, 0.92, r));
  c = mix(PAPIER, c, m.g);
  c = mix(c, TINTE, m.r);
  gl_FragColor = vec4(fassung(c), 1.0);
}`,papier:`
void main(){
  float r = length(vQ);
  vec3 f = stimme(tex(vQ));
  f = mix(f, vec3(lum(f)), 0.10);
  float korn = hash(floor(vQ * 210.0)) - 0.5;
  vec3 c = f * (1.0 + korn * 0.035);
  c = mix(c, PAPIER, smoothstep(0.70, 1.02, r) * 0.42);
  gl_FragColor = vec4(fassung(c), 1.0);
}`};Te.beide=Te.einzug.replace(`gl_FragColor = vec4(fassung(c), 1.0);`,`
  float st = texture2D(uMaske2, mu).r;
  st = max(st, clamp(texture2D(uMaske2, mu, 1.5).r * 3.4, 0.0, 1.0) * uDick);
  c = mix(c, TINTE, st);
  gl_FragColor = vec4(fassung(c), 1.0);`);var Ee=y.uLicht.value,N=new p,P=new d;function De(e){P.copy(e.quaternion).invert(),N.copy(Ee).applyQuaternion(P),y.uLxy.value.set(N.x,N.y).normalize(),N.copy(Ee).add(new p(0,0,1)).normalize().applyQuaternion(P),y.uKon.value=Math.atan2(N.y,N.x)}var F={karte:ge,ohne:ve,eckig:be,bogenSchrift:ye,filz:k,getoent:A,lege:j,kasten:xe,kastenFlaeche:Se,hakenTeil:Ce,feldMat:we,licht:De,koerperMat:fe,fassungMat:pe,STIL:M,FELD:C,T:le,FASE:ue,ZF:de,KANAL:{R:_e,A:D,B:O}},{FELD:I,T:L,FASE:R,ZF:Oe,KANAL:ke}=F,{R:z,A:B,B:V}=ke;function Ae(e,t,n=0){let r=[0];for(let t=0;t<e.length;t++){let n=e[t],i=e[(t+1)%e.length];r.push(r[t]+Math.hypot(i[0]-n[0],i[1]-n[1]))}let i=r[e.length],a=[],o=0;for(let s=0;s<t;s++){let c=(s+n)/t%1*i;for(;r[o+1]<c;)o++;if(r[o]>c)o=0,s--;else{let t=e[o],n=e[(o+1)%e.length],i=(c-r[o])/(r[o+1]-r[o]||1);a.push({x:t[0]+(n[0]-t[0])*i,y:t[1]+(n[1]-t[1])*i,w:Math.atan2(n[1]-t[1],n[0]-t[0])})}}return a}var H=(e,t,n=0,r=0)=>e.map(([e,i])=>[n+e*t,r+i*t]),je=(e,t)=>{e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath()},U=(e,t,n)=>{je(e,t),e.fillStyle=n,e.fill()},Me=(e,t,n,r)=>{je(e,t),e.strokeStyle=r,e.lineWidth=n,e.lineJoin=`round`,e.stroke()};function Ne(e,t,n,r,i=z,a=.5){for(let o of Ae(t,n,a))e.save(),e.translate(o.x,o.y),e.rotate(o.w),F.eckig(e,0,0,r,r*.2),e.fillStyle=i,e.fill(),e.restore()}function Pe(e,t,n,r,i,a=z,o=.3,s=800){let c=i/70;e.save(),e.translate(n,r),e.scale(c,-c),e.fillStyle=a,e.textAlign=`left`,e.textBaseline=`alphabetic`,e.font=`${s} 100px ${te}`;let l=[...t].map(t=>e.measureText(t).width+70*o),u=-(l.reduce((e,t)=>e+t,0)-70*o)/2;[...t].forEach((t,n)=>{e.fillText(t,u,35),u+=l[n]}),e.restore()}function Fe(e,t,n,r,{P:i=1024,dick:a=.022,nur:o=null,saat:s=23,detail:c=.7}={}){let l=e=>e/I*(i/2),u=l(r)/e.w,d=([r,a])=>[i/2+l(t)+(r-e.w/2)*u,i/2-l(n)+(a-e.h/2)*u],f=[];for(let t of e.kontur)f.push({pts:t.pts.map(d),r0:l(r)*a*(t.w??1)/2,enden:t.enden});if(o!==`kontur`)for(let t of e.detail||[])f.push({pts:t.pts.map(d),r0:l(r)*a*c*(t.w??1)/2,enden:t.enden});return F.filz(f,i,s)}function Ie(e,t,n){let r=document.createElement(`canvas`);r.width=t.width,r.height=t.height;let i=r.getContext(`2d`);i.drawImage(t,0,0),i.globalCompositeOperation=`source-in`,i.fillStyle=n===B?`#ff00ff`:n===V?`#ffff00`:`#00ffff`,i.fillRect(0,0,r.width,r.height),i.globalCompositeOperation=`destination-over`,i.fillStyle=`#fff`,i.fillRect(0,0,r.width,r.height),e.save(),e.globalCompositeOperation=`multiply`,e.scale(1,-1),e.drawImage(r,-I,-I,2*I,2*I),e.restore()}var Le=e=>{let t=document.createElement(`canvas`);return t.width=e.width,t.height=e.height,t.getContext(`2d`).drawImage(e,0,0),t},Re=()=>v(_.gold,{spiegel:.55,glanz:.5,konisch:1,s1:.22,s2:.74});function ze({aussen:e,innen:t,stil:n,zeichne:r,kartePx:o}){let s=new i,c=ee(e,L-R,R,-L+R,{loecher:[t],faseSeg:2});s.add(m(c,Re(),.62,_.tinte));let l=F.karte(r,o),d=F.feldMat(n,l),f=new a(new u(h(H(t,1.012)),24),d);f.position.z=Oe,s.add(f);let p=new a(new u(h(H(t,1.012)),24),d);return p.rotation.y=Math.PI,p.position.z=-L+R*.8,s.add(p),{gruppe:s,feld:f,mat:d}}function Be(e,t,n,i,s,l){let u=new r().load(e);u.colorSpace=f,u.anisotropy=8;let d=new a(new o(i,s),new c({map:u,transparent:!0,depthWrite:!1,toneMapped:!1}));return d.position.set(t,n,l),d.renderOrder=5,{mesh:d,bereit:new Promise(e=>{let t=()=>u.image?e():setTimeout(t,30);t()})}}function Ve(e,t,n={}){let r=new i;return r.add(t),{id:e,gruppe:r,rand:n.rand??1.3,setze(e){let{t=0,nx:i=0,ny:a=0,flip:o=0,kipp:s=0,still:c=!1}=e,[l,u]=c?[0,0]:(n.idle??(e=>[Math.sin(e*.9)*.085,Math.sin(e*.63)*.05]))(t);r.rotation.set(w.x-a*.3+u+s*Math.PI*2,w.y+i*.3+l+o*Math.PI*2,0),r.updateMatrixWorld(!0),F.licht(r),y.uKipp.value=r.rotation.x-w.x-s*Math.PI*2}}}var W=Object.assign({"./klaegs/sitz.webp":se})[`./klaegs/sitz.webp`]||null,He={b:.5,h:.5};F.STIL.tester={ea:`#151812`,eb:`#f7f6f2`,lackA:.06,satin:1,tief:`#6b4505`};var Ue=g(1.74,1.74,.34),We=g(1.585,1.585,.27),G=g(1.14,1.06,.15,0,.115),K={x:.07,y:-.1,b:.6},q={x:-.05,y:.345,b:.8},J={x:.36,y:-.1,b:.46,gross:1.62};function Ge(e,t,n=`ERSTER TEST`){U(e,H(We,1.03),B),Ne(e,g(1.44,1.44,.21),44,.03,z,.5),F.ohne(e,B,()=>{U(e,G,`#ff00ff`)}),U(e,G,V),Me(e,G,.013,z),Pe(e,n,0,-.57,.066,z,.34);let r=Fe(ie.paket(),K.x,K.y,K.b,{P:t,dick:.04,detail:.6});Ie(e,r,V),F.lege(e,F.getoent(Le(r),B),0,0,F.FELD)}function Ke({umschrift:e}={}){let t=ze({aussen:Ue,innen:We,stil:`tester`,zeichne:(t,n)=>Ge(t,n,e)}),n=Promise.resolve();if(W){let e=Be(W,q.x,q.y,q.b,q.b,F.ZF+.004);t.gruppe.add(e.mesh),n=e.bereit}t.gruppe.add(F.hakenTeil(J.x,J.y,J.b,J.gross,J.b*.08,.07,-.03));let r=Ve(`tester`,t.gruppe,{idle:e=>{let t=e/6*2*Math.PI,n=Math.max(0,Math.sin(t*1-1.2))**6;return[Math.sin(t)*.08,Math.sin(t*2)*.035-n*.06]}});return r.bereit=n,r}var Y={schatten:`#a06a08`,koerper:`#e2a514`,licht:`#f7cd52`,glanz:`#fff4d2`},X=`#151812`,Z=`#191d16`,qe=`#f7f6f2`,Q=e=>+e.toFixed(2),Je=e=>e.map(([e,t],n)=>`${n?`L`:`M`}${Q(e)} ${Q(t)}`).join(``)+`Z`,$=(e,t,n,r,i,a=``)=>`<rect x="${Q(e)}" y="${Q(t)}" width="${Q(n)}" height="${Q(n)}" rx="${r}" fill="${i}" ${a}/>`;function Ye(e,t=`hell`){let n=e>=26?32:20,r=n===32,i=t!==`dunkel`,a=r?2:1.25,o=r?5:3.5,s=r?25:15.25,c=r?2.6:1.9,l=r?6:3.8,u=[];i&&u.push($(a-.75,o-.75,s+1.5,l+.75,Z)),u.push($(a,o,s,l,Y.koerper)),u.push(`<path d="M${Q(a+l)} ${Q(o+c*.5)}H${Q(a+s-l)}" stroke="${Y.glanz}" stroke-width="${Q(c*.42)}" stroke-linecap="round"/>`),u.push(`<path d="M${Q(a+l)} ${Q(o+s-c*.5)}H${Q(a+s-l)}" stroke="${Y.schatten}" stroke-width="${Q(c*.42)}" stroke-linecap="round"/>`),u.push($(a+c,o+c,s-2*c,l-c*.8,X));let d=r?2.1:1.3;u.push($(a+c+d,o+c+d,s-2*(c+d),Math.max(1,l-c-d),qe));let f=a+s/2,p=o+s/2;r&&W&&u.push(`<image href="${W}" x="${Q(f-8.6)}" y="${Q(p-6.4)}" width="12.5" height="12.5"/>`);let m=r?11.5:7.4,h=Je(S(f+(r?2.2:.6),p+(r?2.4:1),m,r?1.5:1.62,r?1.7:1.45,-1));return u.push(`<path d="${h}" fill="${i?Z:X}" stroke="${i?Z:X}" stroke-width="${r?2.1:1.8}" stroke-linejoin="round"/>`),u.push(`<path d="${h}" fill="${Y.licht}" stroke="${Y.licht}" stroke-width="0.5" stroke-linejoin="round"/>`),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" width="${n}" height="${n}" role="img" aria-label="Abzeichen Erster Test" overflow="visible">${u.join(``)}</svg>`}export{S as a,Ye as i,W as n,Ke as r,He as t};