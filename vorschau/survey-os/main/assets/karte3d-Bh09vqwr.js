import{g as e,s as t}from"./labor-importe-CCjnNkLQ.js";import{t as n}from"./stil-CJvZ-Qc2.js";import{t as r}from"./vorn-D-hEFyep.js";import{c as i,i as a,n as o}from"./ebenen-9ckypz3S.js";import{Cr as s,Ot as ee,Tn as te,Ur as c,Vi as l,Vo as u,W as d,ao as f,ms as p,ps as m,yr as h}from"./three.module-D1BAkDBH.js";import{c as g,g as ne,h as _,o as v,y as re}from"./familie-DgJBsS5-.js";var y=n.licht.verlauf,b=n.licht.fase,x=e=>Number(e).toFixed(4),S=`(dot(uv - 0.5, vec2(${x(y.richtung[0])}, ${x(y.richtung[1])})) * ${x(y.lage)} + dot(r.xy, vec2(${x(y.richtung[0])}, ${x(y.richtung[1])})) * ${x(y.blick)} + uKipp * 0.5)`,C=e=>y.folge.slice(1).reduce((t,[n,r])=>`mix(${t}, ${e[r]}, stufe(${x(n)}, gv))`,e[y.folge[0][1]]),w=e=>{let t=parseInt(e.slice(1),16);return`vec3(${x((t>>16&255)/255)}, ${x((t>>8&255)/255)}, ${x((t&255)/255)})`},T=e=>e.map(([e,t])=>`(stufe(${x(e)}, gv) * (1.0 - stufe(${x(e+t)}, gv)))`).join(` + `),E=e=>{let t=parseInt(e.slice(1),16);return new p((t>>16&255)/255,(t>>8&255)/255,(t&255)/255)},D=`
varying vec3 vN; varying vec3 vP; varying vec3 vO; varying vec3 vNo; varying vec3 vT; varying vec3 vB;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vP = mv.xyz; vN = normalize(normalMatrix * normal); vO = position; vNo = normal;
  vT = normalize(normalMatrix * vec3(1.0, 0.0, 0.0)); vB = normalize(normalMatrix * vec3(0.0, 1.0, 0.0));
  gl_Position = projectionMatrix * mv;
}`,O=`
uniform sampler2D uFarbe, uKanal;
uniform vec2 uTexel, uLxy, uScheinR;
uniform vec3 uLicht, uF0, uF1, uF2, uF3, uS0, uS1t, uS2t, uS3, uP0, uP2;
uniform float uS1, uS2, uSpiegel, uGlanz, uKipp, uSchein, uScheinB, uRelief, uKorn, uKlarlack, uH, uFb, uFh, uFy, uZweite;
varying vec3 vN; varying vec3 vP; varying vec3 vO; varying vec3 vNo; varying vec3 vT; varying vec3 vB;

float stufe(float a, float x){ float w = fwidth(x) * 1.2 + 0.004; return smoothstep(a - w, a + w, x); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 toon(vec3 c0, vec3 c1, vec3 c2, float d, float s1, float s2){ return mix(mix(c0, c1, stufe(s1, d)), c2, stufe(s2, d)); }

/* Spiegelkante der Familie: unter dem Horizont dunkel, darüber ein helles Band */
vec2 spiegel(vec3 n, vec3 v){
  vec3 r = reflect(-v, n);
  // auf der flachen Karte läuft der Horizont schräg (wie die Lichtrichtung), damit Steg und Rand Stufen zeigen
  float h = r.y * 0.8 + r.x * 0.6 + 0.04 + uKipp * 0.5;
  float wh = fwidth(h) * 1.2 + 0.004;
  float unten = 1.0 - smoothstep(-wh, wh, h);
  float band = smoothstep(-wh, wh, h) * (1.0 - smoothstep(0.11 - wh, 0.11 + wh, h));
  return vec2(unten, band);
}
/* wandernde Lichtkante der Familie (uSchein), harte Doppelkante */
float lichtkante(){
  float b = dot(vP.xy, uScheinR) - mix(-2.0, 2.0, uSchein);
  float wb = fwidth(b) * 1.2;
  float k = (1.0 - smoothstep(0.075 * uScheinB - wb, 0.075 * uScheinB + wb, abs(b))) * step(0.0, uSchein);
  k += (1.0 - smoothstep(0.018 * uScheinB - wb, 0.018 * uScheinB + wb, abs(b + 0.16))) * step(0.0, uSchein) * uZweite;
  return clamp(k * smoothstep(0.0, 0.08, uScheinB), 0.0, 1.0);
}

void main(){
  vec3 v = normalize(-vP);
  vec2 uv = vec2(vO.x + 0.5, vO.y / uH + 0.5);
  vec3 nf = normalize(vN);
  if (!gl_FrontFacing) nf = -nf;
#ifdef SEITE
  // Kante: Laibung des Fensters in Papier, außen der Farbschnitt
  bool laibung = abs(vO.x) < uFb * 0.5 + 0.02 && vO.y < uFy + 0.02 && vO.y > uFy - uFh - 0.02;
  float d = dot(nf, uLicht);
  vec3 c = laibung ? toon(uP0, vec3(0.969, 0.965, 0.949), uP2, d + 0.25, 0.3, 0.78) : toon(uS0, uS1t, uS2t, d + 0.15, 0.3, 0.78);
  vec2 sp = spiegel(nf, v);
  if (!laibung) { c = mix(c, uS0, sp.x * 0.35 * uSpiegel); c = mix(c, uS3, sp.y * 0.8 * uSpiegel); }
  gl_FragColor = vec4(c, 1.0);
#else
  vec4 tex = texture2D(uFarbe, uv, -0.5); // Stil 3: eine halbe Mip-Stufe schärfer (Druck und Rahmen lesen gestochen)
#ifdef PRODUKT
  if (tex.a < 0.5) discard;
#endif
  vec4 k = texture2D(uKanal, uv);
  // Relief: Normale aus der Höhe (roter Kanal), in die Lage der Fläche gedreht
  float hL = texture2D(uKanal, uv - vec2(uTexel.x, 0.0)).r, hR = texture2D(uKanal, uv + vec2(uTexel.x, 0.0)).r;
  float hD = texture2D(uKanal, uv - vec2(0.0, uTexel.y)).r, hU = texture2D(uKanal, uv + vec2(0.0, uTexel.y)).r;
  vec3 no = normalize(vec3((hL - hR) * uRelief, (hD - hU) * uRelief, 1.0));
  vec3 noM = normalize(vec3((hL - hR) * uRelief * ${x(b.metall)}, (hD - hU) * uRelief * ${x(b.metall)}, 1.0));
#ifdef PRODUKT
  no = vec3(0.0, 0.0, 1.0); noM = no;
#endif
  vec3 n = normalize(vT * no.x + vB * no.y + nf * no.z);
  vec3 nM = normalize(vT * noM.x + vB * noM.y + nf * noM.z);
  // Glanzverlauf: Lage auf der Karte plus Spiegelung des Blicks (wandert mit der Neigung), Fase relativ zur Fläche
  vec3 r = reflect(-v, nf);
  float gv = ${S};
  float dM = dot(nM, uLicht) - dot(nf, uLicht);
  vec3 c = tex.rgb;
  // Papier: nur die Kanten des Reliefs wechseln die Stufe (relativ zur Fläche, die Fläche selbst schlägt nie um)
  float dr = dot(n, uLicht) - dot(nf, uLicht) + 0.55;
  c = mix(c, c * uP0 / 0.97 * ${x(b.schatten/.85)}, 1.0 - stufe(${n.licht.stufen.s1.toFixed(3)}, dr));
  c = mix(c, mix(c, uP2, 0.62), stufe(${n.licht.stufen.s2.toFixed(3)}, dr));
  // Folie: Tonsatz des Materials, absolute Lichtstufen, Spiegelkante, harte Glanzstufe
  float folie = step(0.5, k.b);
#ifdef PRODUKT
  folie = 0.0; // der Sticker liegt vor dem Vorderblatt: Folie und Steg darunter gelten für ihn nicht
#endif
  if (folie > 0.5) {
    // D2: drei harte Stufen entlang des Verlaufs (dunkel, Grund, hell), zwei Spiegelkanten, Fasen in Licht und Schatten
    vec3 f = ${C([`uF0`,`uF1`,`uF2`,`uF3`])};
    f = mix(f, uF3, stufe(0.16, dM));
    f = mix(f, uF2, stufe(0.05, dM) * (1.0 - stufe(0.16, dM)));
    f = mix(f, uF0, 1.0 - stufe(-0.12, dM));
    // Relief in der Folie (Rapport): Kanten in der hellsten bzw. dunkelsten Stufe
    f = mix(f, uF3, stufe(0.82, dr) * 0.9);
    f = mix(f, uF0, (1.0 - stufe(0.26, dr)) * 0.9);
    c = f;
  }
  // Lack: Grundton bleibt, darüber das harte Spiegelband und die Glanzstufe
  float lack = step(0.5, k.g);
  if (lack > 0.5) {
    // Klarlack: ein schmales, hartes Spiegelband (nicht die breite Kante der Folie), der Grundton bleibt
    // D2: Nacht-Lack (Steg) zeigt eine hellere Stufe zum Licht und seine Fase; darüber zwei harte Spiegelbänder des Verlaufs
    // Klarlack auf dem Steg (heller Grund, nicht das Produkt): Spiegelung in Papierstufen, Fase in Licht und Schatten
    float steg = step(0.8, dot(c, vec3(0.3333)));
#ifdef PRODUKT
    steg = 0.0;
#endif
    vec3 kl = ${C(y.klarlack.map(w))};
    kl = mix(kl, vec3(1.0), stufe(0.12, dM));
    kl = mix(kl, ${w(`#b4b2a9`)}, 1.0 - stufe(-0.1, dM));
    c = mix(c, kl, steg);
    float band = clamp(${T(y.lack)}, 0.0, 1.0);
    c = mix(c, uP2, band * ${x(y.lackDeck)});
  }
  // Lichtkante nur auf veredelten Flächen
  float glanz = max(folie, lack);
  c = mix(c, folie > 0.5 ? uF3 : uP2, lichtkante() * glanz * (0.35 + 0.4 * uSpiegel));
  // Papierkorn
  c *= 1.0 - uKorn * hash(floor(uv * vec2(900.0, 1260.0)));
  gl_FragColor = vec4(c, 1.0);
#endif
}`,k=e=>e.map(E);function A(e,t={}){let r=t.rezept??{},i=t.fenster??{b:.86,h:.784,y:.504},a=k(t.folie??[`#3d2a6e`,`#7c5cbf`,`#a48be0`,`#e9e1fb`]),o=k(t.schnitt??[`#cfcdc4`,`#f7f6f2`,`#ffffff`,`#ffffff`]),s=new f({vertexShader:D,fragmentShader:O,defines:e===`seite`?{SEITE:1}:e===`produkt`?{PRODUKT:1}:{},uniforms:{uFarbe:{value:t.farbe??null},uKanal:{value:t.kanal??null},uTexel:{value:new m(...t.texel??[1/720,1/1008])},uF0:{value:a[0]},uF1:{value:a[1]},uF2:{value:a[2]},uF3:{value:a[3]},uS0:{value:o[0]},uS1t:{value:o[1]},uS2t:{value:o[2]},uS3:{value:o[3]},uP0:{value:E(`#cfcdc4`)},uP2:{value:E(`#ffffff`)},uS1:{value:r.s1??.3},uS2:{value:r.s2??.78},uSpiegel:{value:r.spiegel??0},uGlanz:{value:r.glanz||.5},uKlarlack:{value:r.klarlack??.55},uRelief:{value:t.relief??3.2},uKorn:{value:n.licht.korn},uH:{value:n.format.h},uFb:{value:i.b},uFh:{value:i.h},uFy:{value:i.y},uZweite:{value:(r.lichtkanten??1)>=2?1:.6},uLicht:v.uLicht,uKipp:v.uKipp,uSchein:v.uSchein,uScheinR:v.uScheinR,uScheinB:v.uScheinB,uLxy:v.uLxy},side:e===`seite`?2:0});return s.extensions.derivatives=!0,s}var j=`
varying vec2 vUv; varying vec3 vP; varying vec3 vN; varying vec3 vO;
void main(){
  vUv = uv; vO = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vP = mv.xyz; vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}`,M=`
uniform sampler2D uBild;
uniform vec2 uScheinR;
uniform vec3 uP2;
uniform float uLack, uKipp, uSchein, uScheinB, uH, uZweite;
varying vec2 vUv; varying vec3 vP; varying vec3 vN; varying vec3 vO;
float stufe(float a, float x){ float w = fwidth(x) * 1.2 + 0.004; return smoothstep(a - w, a + w, x); }
float lichtkante(){
  float b = dot(vP.xy, uScheinR) - mix(-2.0, 2.0, uSchein);
  float wb = fwidth(b) * 1.2;
  float k = (1.0 - smoothstep(0.075 * uScheinB - wb, 0.075 * uScheinB + wb, abs(b))) * step(0.0, uSchein);
  k += (1.0 - smoothstep(0.018 * uScheinB - wb, 0.018 * uScheinB + wb, abs(b + 0.16))) * step(0.0, uSchein) * uZweite;
  return clamp(k * smoothstep(0.0, 0.08, uScheinB), 0.0, 1.0);
}
void main(){
  vec4 t = texture2D(uBild, vUv, -0.5);      // vormultipliziert; eine halbe Mip-Stufe schärfer
  if (t.a < 0.004) discard;
  vec3 c = t.rgb;
  if (uLack > 0.5) {
    vec3 v = normalize(-vP), nf = normalize(vN);
    vec2 uv = vec2(vO.x + 0.5, vO.y / uH + 0.5);
    vec3 r = reflect(-v, nf);
    float gv = ${S};
    float band = clamp(${T(y.lack)}, 0.0, 1.0);
    c = mix(c, uP2 * t.a, band * ${x(y.lackDeck)});
    c = mix(c, uP2 * t.a, lichtkante() * 0.35);
  }
  gl_FragColor = vec4(c, t.a);
}`;function N(e,{lack:t=!1,rezept:r={}}={}){let i=new f({vertexShader:j,fragmentShader:M,uniforms:{uBild:{value:e},uLack:{value:+!!t},uP2:{value:E(`#ffffff`)},uH:{value:n.format.h},uZweite:{value:(r.lichtkanten??1)>=2?1:.6},uKipp:v.uKipp,uSchein:v.uSchein,uScheinR:v.uScheinR,uScheinB:v.uScheinB},transparent:!0,premultipliedAlpha:!0,depthWrite:!1});return i.extensions.derivatives=!0,i}var P=n.format.h,ie=e=>e*Math.PI/180;function F(e){let t=new d(e);return t.anisotropy=4,t.generateMipmaps=!0,t.minFilter=s,t.magFilter=h,t}function I(e,t,n,r,i){let a=new l(n,r);return a.translate(e+n/2-.5,P/2-(t+r/2),i),a}function L(e,t){let n=e instanceof HTMLCanvasElement?new d(e):new u(e);return n.premultiplyAlpha=!0,n.generateMipmaps=!0,n.minFilter=s,n.magFilter=h,n.anisotropy=t,n.needsUpdate=!0,n}function ae(e,t,n){if(!/\.svg(\?|$)/i.test(t))return e;let r=e.naturalWidth||e.width||1,i=e.naturalHeight||e.height||1,a=Math.max(64,Math.min(2048,Math.round(n))),o=Math.max(1,Math.round(a*i/r)),s=document.createElement(`canvas`);return s.width=a,s.height=o,s.getContext(`2d`).drawImage(e,0,0,a,o),s}async function R(s,{px:u=1024,druckeMotiv:d=null,mitBeweglich:f=!0,mitBild:p=!0,aniso:m=8,bildPx:y=1600}={}){let b=await o(s,{px:u,druckeMotiv:d,mitBeweglich:f}),x=await i(s,Math.min(u,720),{mitBeweglich:f}),S=document.createElement(`canvas`);S.width=x.width,S.height=x.height;{let e=S.getContext(`2d`);e.translate(S.width,0),e.scale(-1,1),e.drawImage(x,0,0)}let C=b.material,w=C.rezept??{},T=n.tiefe,E=n.format,D=s.ebenen.rahmen,O=D.fenster,k=g[D.ton===`papier`?D.steg?.ton===`gold`?`gold`:`violett`:D.ton]??g.violett,j=C.schnitt===`gold`?g.gold:C.schnitt===`violett`?g.violett:C.schnitt===`marke`?e(s.farben.marke):g.papier,M=document.createElement(`canvas`);M.width=b.W,M.height=b.Hp;let R=M.getContext(`2d`);R.drawImage(b.rahmen,0,0),R.drawImage(b.druck,0,0);let z={vorn:F(M),fond:F(b.fond),produkt:F(b.produkt),kanal:F(b.kanal),rueck:F(S)};z.kanal.generateMipmaps=!1,z.kanal.minFilter=h;let B={kanal:z.kanal,texel:[1.4/b.W,1.4/b.Hp],folie:k,schnitt:j,rezept:w,fenster:{b:O.b,h:O.h,y:P/2-O.y}},V={vorn:A(`front`,{...B,farbe:z.vorn}),seite:A(`seite`,B),fond:A(`front`,{...B,farbe:z.fond,kanal:null,relief:0}),produkt:A(`produkt`,{...B,farbe:z.produkt}),rueck:A(`produkt`,{...B,farbe:z.rueck,kanal:null,relief:0})},H=new ee(new Uint8Array([0,0,0,255]),1,1);H.needsUpdate=!0,V.fond.uniforms.uKanal.value=H,V.rueck.uniforms.uKanal.value=H;let U=new te,W=new te;U.add(W);let G=ne(E.b,P,E.radius,0,0,10),K=O.x-.5,q=P/2-O.y,oe=(e,t,n,r,i,a)=>{let o=[],s=(e,t,n,r)=>{for(let i=0;i<=8;i++){let a=r+i/8*(Math.PI/2);o.push([e+Math.cos(a)*n,t+Math.sin(a)*n])}};return a?(s(e+a,r+a,a,Math.PI),s(n-a,r+a,a,-Math.PI/2)):o.push([e,r],[n,r]),i?(s(n-i,t-i,i,0),s(e+i,t-i,i,Math.PI/2)):o.push([n,t],[e,t]),o},J=D.band,se=s.ebenen.szene?.fenster,ce=J?null:se?t(se).map(([e,t])=>[e-.5,P/2-t]).reverse():ne(O.b,O.h,D.radius,K+O.b/2,q-O.h/2,8).reverse(),le=J?[oe(K,q,K+O.b,P/2-J.y,D.radius,0).reverse(),oe(K,P/2-(J.y+J.h),K+O.b,q-O.h,0,D.radius).reverse()]:[ce],ue=_(G,T.fond+E.dicke,E.fase*.5,-E.dicke,{faseSeg:1}),de=j[0];W.add(re(ue,[V.seite,V.seite],n.format.kontur,de));let Y=new l(1,P);Y.rotateY(Math.PI),Y.translate(0,0,-E.dicke-E.fase-6e-4),W.add(new c(Y,V.rueck));let X=.03;W.add(new c(I(O.x-X,O.y-X,O.b+2*X,O.h+2*X,T.fond+4e-4),V.fond));let fe=_(G,T.rahmen-T.fond,E.fase,T.fond,{loecher:le,faseSeg:2});W.add(re(fe,[V.vorn,V.seite],n.format.kontur,de));let Z=[];if(!b.produktBild)W.add(new c(I(0,0,1,P,T.produkt),V.produkt));else if(p){let e=s.ebenen.produkt.bild,t=await a(s.ebenen.produkt.url);if(t){let n=L(t,m),r=N(n,{lack:s.ebenen.kanal.lack.includes(`produkt`),rezept:w}),i=new c(I(e.x,e.y,e.b,e.h,T.produkt),r);i.renderOrder=2,W.add(i),Z.push(n,r)}}let Q=b.logoKasten,$=s.ebenen.druck.logo.url;if(p&&Q&&$){let e=await a($);if(e){let t=Q.b/b.W,n=Q.h/b.W,r=L(ae(e,$,t*y*2),m),i=N(r,{lack:s.ebenen.kanal.lack.includes(`logo`),rezept:w}),a=new c(I(Q.x/b.W,Q.y/b.W,t,n,T.druck+6e-4),i);a.renderOrder=3,W.add(a),Z.push(r,i)}}if(p){let e=r(s);if(e){let t=await a(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`);if(t){let e=document.createElement(`canvas`);e.width=Math.round(y*1.2),e.height=Math.round(e.width*P),e.getContext(`2d`).drawImage(t,0,0,e.width,e.height);let n=L(e,m),r=N(n,{lack:!1,rezept:w}),i=new c(I(0,0,1,P,T.vorn??T.produkt+.004),r);i.renderOrder=4,W.add(i),Z.push(n,r)}}let t=s.ebenen.klaegs;if(t){let e=await a(t.url);if(e){let n=L(e,m),r=N(n,{lack:!1,rezept:w}),i=t.kasten,a=new c(I(i.x,i.y,i.b,i.h,T.klaegs??T.produkt+.01),r);a.renderOrder=5,W.add(a),Z.push(n,r)}}}let pe=n.kamera.pose,me=ie(n.neigung.maxGrad);return{gruppe:U,rand:n.kamera.rand,textur:z,setze(e={}){let t=e.idle,r=t?n.idle.ausschlag/.6:0;W.rotation.set((e.ruhe===!1?0:pe.x)-(e.ny??0)*me+(t?-t.nick*r:0),(e.ruhe===!1?0:pe.y)+(e.nx??0)*me+(t?t.gier*r:0)+(e.flip??0)*Math.PI,t?-t.roll*r:0),v.uKipp.value=(e.ny??0)*.35,e.schein==null&&e.nx!=null&&!t&&(v.uSchein.value=e.nx?.5+.35*e.nx:-1)},dispose(){U.traverse(e=>{e.geometry?.dispose()});for(let e of Object.values(V))e.dispose();for(let e of Object.values(z))e.dispose();for(let e of Z)e.dispose();H.dispose()}}}export{R as karte3d};