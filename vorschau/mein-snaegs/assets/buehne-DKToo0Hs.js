import{$n as e,R as t,Ri as n,Tn as r,Ts as i,Ur as a,ao as o,in as s,ms as c,no as l,ps as u,so as d,zi as f}from"./three.module-CMu5N53P.js";import{n as p,r as m}from"./BufferGeometryUtils-CgWlfTVY.js";var h={gold:[`#a06a08`,`#e2a514`,`#f7cd52`,`#fff4d2`],violett:[`#3d2a6e`,`#7c5cbf`,`#a48be0`,`#e9e1fb`],nacht:[`#0b0d09`,`#151812`,`#2c3127`,`#f7f6f2`],lack:[`#050604`,`#151812`,`#353b30`,`#f7f6f2`],papier:[`#cfcdc4`,`#f7f6f2`,`#ffffff`,`#ffffff`],kontur:`#2b1d0e`,tinte:`#191d16`},g=e=>{let t=parseInt(e.slice(1),16);return new c((t>>16&255)/255,(t>>8&255)/255,(t&255)/255)},_={uLicht:{value:new c(-.45,.62,.64).normalize()},uKipp:{value:0},uSchein:{value:-1},uPx:{value:400},uKontur:{value:2.2},uKon:{value:2.2},uLxy:{value:new u(-.59,.81)},uScheinR:{value:new u(.8,-.6)},uScheinB:{value:1}},v=_.uLicht.value.clone(),y=`
varying vec3 vN; varying vec3 vP; varying vec3 vO; varying vec2 vUv; varying vec3 vNo;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vP = mv.xyz; vN = normalize(normalMatrix * normal); vO = position; vUv = uv; vNo = normal;
  gl_Position = projectionMatrix * mv;
}`,b=`
float vStufe(float a, float x){ float w = fwidth(x) * 1.2 + 0.004; return smoothstep(a - w, a + w, x); }
// Verlauf der Karte: Lage auf der Fläche (Richtung zum Licht oben links) plus Spiegelung des Blicks, wandert mit der Neigung
float verlauf(vec2 lage, vec3 r, float kipp){ vec2 ri = vec2(-0.6, 0.8); return dot(lage * 0.5, ri) + dot(r.xy, ri) * 1.15 + kipp * 0.5; }
// Folge der Reflexbänder (stil.js licht.verlauf.folge) über den Tonsatz a0..a3
vec3 folge(float gv, vec3 a0, vec3 a1, vec3 a2, vec3 a3){
  vec3 c = a1;
  c = mix(c, a2, vStufe(-0.52, gv)); c = mix(c, a0, vStufe(-0.47, gv)); c = mix(c, a1, vStufe(-0.16, gv));
  c = mix(c, a2, vStufe(0.1, gv)); c = mix(c, a3, vStufe(0.24, gv)); c = mix(c, a2, vStufe(0.275, gv));
  c = mix(c, a3, vStufe(0.5, gv)); c = mix(c, a2, vStufe(0.515, gv));
  return c;
}
// Klarlack: zwei schmale Spiegelbänder (stil.js licht.verlauf.lack)
float klarband(float gv){ return clamp(vStufe(0.1, gv) * (1.0 - vStufe(0.15, gv)) + vStufe(0.19, gv) * (1.0 - vStufe(0.202, gv)), 0.0, 1.0); }
`,x=`
uniform vec3 uC0, uC1, uC2, uC3, uLicht, uSchrift;
uniform float uSpiegel, uKipp, uSchein, uScheinB, uRiffel, uRiffelAb, uS1, uS2, uGlanz, uKon, uKonisch;
uniform vec2 uScheinR;
#ifdef FOLIE
uniform float uLinie;
#endif
#ifdef MASKE
uniform sampler2D uMaske;
#endif
varying vec3 vN; varying vec3 vP; varying vec3 vO; varying vec2 vUv; varying vec3 vNo;
#if defined(FOLIE) || defined(KLARLACK)
${b}
#endif
void main(){
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(-vP);
  float d = dot(n, uLicht);
  if (uRiffel > 0.0) {
    float zone = smoothstep(uRiffelAb, uRiffelAb + 0.004, length(vO.xy));
    float ph = atan(vO.y, vO.x) * uRiffel;
    // Rändelung nur, solange eine Rille mehr als zwei Pixel breit ist (sonst flimmert sie): dann ruhige Fläche
    float schritt = (length(vec2(dFdx(vO.x), dFdx(vO.y))) + length(vec2(dFdy(vO.x), dFdy(vO.y)))) * uRiffel;
    float fein = 1.0 - smoothstep(1.3, 2.4, schritt);
    d += sin(ph) * 0.6 * zone * fein;
  }
  float w = fwidth(d) * 1.2 + 0.004;
  vec3 c = mix(uC0, uC1, smoothstep(uS1 - w, uS1 + w, d));
  c = mix(c, uC2, smoothstep(uS2 - w, uS2 + w, d));
  // Spiegelkante: unter dem Horizont dunkel, direkt darüber ein helles Band
  vec3 r = reflect(-v, n);
  float h = r.y + 0.2 + uKipp * 0.5;
  float wh = fwidth(h) * 1.2 + 0.004;
  float unten = 1.0 - smoothstep(-wh, wh, h);
  float band = smoothstep(-wh, wh, h) * (1.0 - smoothstep(0.11 - wh, 0.11 + wh, h));
  c = mix(c, uC0, unten * 0.62 * uSpiegel);
  c = mix(c, uC2, band * 0.85 * uSpiegel);
  // plane, rund gebürstete Fläche (Münzrand): kein Umschlagen der ganzen Fläche, sondern zwei Glanzkeile, die mit der
  // Neigung wandern, und zwei Schattenkeile; harte Kanten, keine Verläufe
  if (uKonisch > 0.0 && abs(vNo.z) > 0.95) {
    float kk = cos(2.0 * (atan(vO.y, vO.x) - uKon));
    float wk = fwidth(kk) * 1.2 + 0.006;
    float hell = smoothstep(0.80 - wk, 0.80 + wk, kk);
    float strahl = smoothstep(0.9965 - wk * 0.2, 0.9965 + wk * 0.2, cos(2.0 * (atan(vO.y, vO.x) - uKon - 0.56)));
    float dunkel = smoothstep(0.50 - wk, 0.50 + wk, -kk);
    c = mix(uC2, uC3, max(hell, strahl) * uKonisch);
    c = mix(c, uC1, dunkel);
  }
#ifdef FOLIE
  if (abs(vNo.z) > 0.95) {
    c = folge(verlauf(vO.xy, r, uKipp), uC0, uC1, uC2, uC3);
    float rr = length(vO.xy), wl = fwidth(rr) * 1.2 + 1e-4;
    float lin = smoothstep(uLinie - 0.0045 - wl, uLinie - 0.0045 + wl, rr) * (1.0 - smoothstep(uLinie + 0.0045 - wl, uLinie + 0.0045 + wl, rr));
    c = mix(c, uC3, lin * step(0.01, uLinie));
  }
#endif
#ifdef KLARLACK
  if (abs(vNo.z) > 0.95) {
    float gv = verlauf(vO.xy, r, uKipp);
    c = mix(uC1, uC2, vStufe(-0.05, gv) * (1.0 - vStufe(0.36, gv)) * 0.85);
    c = mix(c, uC3, klarband(gv) * 0.92);
  }
#endif
  // Glanzlicht, hart
  float s = pow(max(dot(n, normalize(uLicht + v)), 0.0), 80.0);
  float ws = fwidth(s) * 1.2 + 0.02;
  c = mix(c, uC3, smoothstep(uGlanz - ws, uGlanz + ws, s));
  // wandernde Lichtkante: schmales, hart begrenztes Band
  float b = dot(vP.xy, uScheinR) - mix(-2.0, 2.0, uSchein);
  float wb = fwidth(b) * 1.2;
  float k = (1.0 - smoothstep(0.075 * uScheinB - wb, 0.075 * uScheinB + wb, abs(b))) * step(0.0, uSchein);
  k += (1.0 - smoothstep(0.018 * uScheinB - wb, 0.018 * uScheinB + wb, abs(b + 0.16))) * step(0.0, uSchein);
  k *= smoothstep(0.0, 0.08, uScheinB);
  c = mix(c, uC3, clamp(k, 0.0, 1.0) * (0.35 + 0.4 * uSpiegel));
#ifdef MASKE
  float m = texture2D(uMaske, vUv).r;
  float m2 = texture2D(uMaske, vUv + vec2(0.0, 0.012)).r;
  c = mix(c, uC2, clamp(m2 - m, 0.0, 1.0) * 0.9);
  c = mix(c, uSchrift, m);
#endif
#ifdef NUR_SCHRIFT
  gl_FragColor = vec4(uSchrift, texture2D(uMaske, vUv).r);
#else
  gl_FragColor = vec4(c, 1.0);
#endif
}`,S=`
uniform float uPx, uKontur, uFaktor;
void main(){
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vec3 n = normalMatrix * normal;
  vec2 r = n.xy; float l = length(r);
  r = l > 1e-5 ? r / l : vec2(0.0);
  p.xy += r * uKontur * uFaktor * p.w * 2.0 / uPx;
  // verschobene Deckflächen liegen geneigt nicht mehr in der Ebene des Körpers: die Hülle ein Stück nach hinten
  p.z += 4e-5 * p.w;
  gl_Position = p;
}`,C=`uniform vec3 uT; void main(){ gl_FragColor = vec4(uT, 1.0); }`;function w(e,t={}){let n=t.art===`folie`?{FOLIE:1}:t.art===`klarlack`?{KLARLACK:1}:{},r=new o({vertexShader:y,fragmentShader:x,defines:{...t.maske?t.nurSchrift?{MASKE:1,NUR_SCHRIFT:1}:{MASKE:1}:{},...n},transparent:!!t.nurSchrift,depthWrite:!t.nurSchrift,uniforms:{uC0:{value:g(e[0])},uC1:{value:g(e[1])},uC2:{value:g(e[2])},uC3:{value:g(e[3])},uSchrift:{value:g(t.schrift||h.nacht[1])},uSpiegel:{value:t.spiegel??1},uRiffel:{value:t.riffel||0},uRiffelAb:{value:t.riffelAb||.95},uS1:{value:t.s1??.3},uS2:{value:t.s2??.78},uGlanz:{value:t.glanz??.5},uKonisch:{value:t.konisch??0},uLinie:{value:t.linie??0},uKon:_.uKon,uMaske:{value:t.maske||null},uLicht:_.uLicht,uKipp:_.uKipp,uSchein:_.uSchein,uScheinR:_.uScheinR,uScheinB:_.uScheinB},side:t.beidseitig?2:0});return r.extensions.derivatives=!0,r}function T(e=h.kontur,t=1){return new o({vertexShader:S,fragmentShader:C,uniforms:{uT:{value:g(e)},uFaktor:{value:t},uPx:_.uPx,uKontur:_.uKontur},side:1,polygonOffset:!0,polygonOffsetFactor:10,polygonOffsetUnits:10})}function E(e){let n=new t;n.setAttribute(`position`,e.getAttribute(`position`).clone());let r=p(n,1e-4);return r.computeVertexNormals(),r}function D(e,t,n=1,i=h.kontur){let o=new r;return o.add(new a(e,t)),n>0&&o.add(new a(E(e),T(i,n))),o}function O(t,n=160){let r=new e([...t].reverse().map(([e,t])=>new u(e,t)),n);return r.rotateX(Math.PI/2),m(r.toNonIndexed(),.6)}var k=e=>{let t=new d;return e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t},A=e=>{let t=new n;return e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t};function j(e,t,n=8){let r=[],i=e.length;for(let a=0;a<i;a++){let o=e[(a+i-1)%i],s=e[a],c=e[(a+1)%i],l=[o[0]-s[0],o[1]-s[1]],u=[c[0]-s[0],c[1]-s[1]],d=Math.hypot(...l),f=Math.hypot(...u);l[0]/=d,l[1]/=d,u[0]/=f,u[1]/=f;let p=Math.acos(Math.max(-1,Math.min(1,l[0]*u[0]+l[1]*u[1])))/2,m=Math.min(t/Math.tan(p),d/2,f/2),h=m*Math.tan(p),g=[l[0]+u[0],l[1]+u[1]],_=Math.hypot(...g)||1,v=[s[0]+g[0]/_*(h/Math.sin(p)),s[1]+g[1]/_*(h/Math.sin(p))],y=[s[0]+l[0]*m,s[1]+l[1]*m],b=[s[0]+u[0]*m,s[1]+u[1]*m],x=Math.atan2(y[1]-v[1],y[0]-v[0]),S=Math.atan2(b[1]-v[1],b[0]-v[0])-x;for(;S>Math.PI;)S-=2*Math.PI;for(;S<-Math.PI;)S+=2*Math.PI;for(let e=0;e<=n;e++)r.push([v[0]+Math.cos(x+S*e/n)*h,v[1]+Math.sin(x+S*e/n)*h])}return r}var M=(e,t,n,r=0,i=0,a=10)=>j([[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]],n,a).map(([e,t])=>[e+r,t+i]),N=(e,t=0,n=0,r=96)=>Array.from({length:r},(i,a)=>[t+Math.cos(a/r*2*Math.PI)*e,n+Math.sin(a/r*2*Math.PI)*e]),P=(e,t,n=Math.PI/2,r=0,i=0)=>Array.from({length:e},(a,o)=>[r+Math.cos(n+o/e*2*Math.PI)*t,i+Math.sin(n+o/e*2*Math.PI)*t]);function F(e,t,n,r=0,i={}){let a=k(e);for(let e of i.loecher||[])a.holes.push(A(e));let o=new s(a,{depth:Math.max(1e-4,t-n),bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:i.faseSeg??3,curveSegments:12});o.translate(0,0,r);let c=o.index?o.toNonIndexed():o;return i.kantig?c:I(m(c,i.knick??.75))}function I(e){let t=e.getAttribute(`position`),n=e.getAttribute(`normal`),r=new c,i=new c,a=new c,o=new c;for(let e=0;e<t.count;e+=3)if(r.fromBufferAttribute(t,e),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),o.subVectors(i,r).cross(a.sub(r)).normalize(),Math.abs(o.z)>.9995)for(let t=0;t<3;t++)n.setXYZ(e+t,0,0,Math.sign(o.z));return n.needsUpdate=!0,e}var L=`"TikTok Sans", system-ui, sans-serif`;async function R(){try{await Promise.all([document.fonts.load(`800 40px ${L}`),document.fonts.load(`700 40px ${L}`)])}catch{}}Math.PI*2;var z=e=>{let t=(e%5+5)%5/.9;return t<1?t:-1},B=/[?&](nah|kante)=/.test(location.search)?2048:1024,V,H,U;function W(){V||(V=new i({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:`low-power`}),V.setPixelRatio(1),V.setSize(B,B,!1),V.setClearColor(0,0),V.setScissorTest(!0),H=new l,U=new f(22,1,.1,60))}function G(e,t,n={},r=1){W();let i=Math.min(B,Math.round(e.width*r)),a=t.rand||1.283;U.position.set(0,0,a/Math.tan(11*Math.PI/180)),U.lookAt(0,0,0),_.uPx.value=i,_.uKontur.value=Math.max(1.1,i/150),_.uSchein.value=n.schein??(n.still?-1:z(n.t||0));let o=n.idle;_.uScheinR.value.set(...(o??n).scheinR||[.8,-.6]),_.uScheinB.value=(o??n).scheinB??1,o&&n.schein==null&&(_.uSchein.value=o.schein);let s=o?.licht?.az||0,c=Math.cos(s),l=Math.sin(s);_.uLicht.value.set(v.x*c-v.y*l,v.x*l+v.y*c,v.z+(o?.licht?.el||0)).normalize(),t.setze({...n,px:i,css:e.huelle?parseFloat(e.huelle.style.getPropertyValue(`--px`)):e.width}),H.add(t.gruppe),V.setViewport(0,0,i,i),V.setScissor(0,0,i,i),V.clear(),V.render(H,U),H.remove(t.gruppe);let u=e.getContext(`2d`);u.clearRect(0,0,e.width,e.height),u.imageSmoothingQuality=`high`,u.drawImage(V.domElement,0,B-i,i,i,0,0,e.width,e.height)}export{h as a,k as c,F as d,M as f,P as g,D as h,L as i,N as l,R as m,z as n,b as o,j as p,_ as r,O as s,G as t,w as u};