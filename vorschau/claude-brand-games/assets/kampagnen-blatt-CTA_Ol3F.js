const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/client-Ck89t4sB.js","assets/client-CRpwMjvW.js","assets/rolldown-runtime-CNC7AqOf.js","assets/react-Augu_vA3.js","assets/react-C8md04RF.js","assets/copy-v2-DNc3YmKF.js","assets/copy-v2-DnTj1DxG.js","assets/facts-BbsfPfBq.js","assets/Konfigurator-oNu3_X72.js","assets/jsx-runtime-CTknu7_t.js","assets/useIsNarrow-CuGbisuw.js","assets/setup-B9sl1unS.js","assets/vb-icon-D0nFgsAl.js","assets/preload-helper-DY4hdFIE.js","assets/Konfigurator-DZltMisx.css","assets/KampagnenSwitcher-DFJY0e4D.js","assets/setup-BNZ5SOON.js"])))=>i.map(i=>d[i]);
import{a as e}from"./rolldown-runtime-CNC7AqOf.js";import{t}from"./preload-helper-DY4hdFIE.js";import{a as n,i as r,n as i,o as a,p as o,r as s,t as c}from"./vb-texte-D4tYaKvM.js";import{n as l,t as u}from"./vb-handy-C0Hc57R8.js";/* empty css                 */var d=`<span class="b2b-motiv vb-ablauf__pfeil" data-motiv="pfeil-kurz" data-faktor="1" aria-hidden="true"></span>`,f=i.titel,p=(e,t=document)=>t.querySelector(e),m=(e,t=document)=>[...t.querySelectorAll(e)],h=(e,t)=>`<span class="b2b-motiv ${t}" data-motiv="${e}" data-faktor="1" aria-hidden="true"></span>`,g=e=>e.length?`<dl class="vb-zahlen">${e.map(e=>`<div><dt>${e.dt}</dt><dd>${e.dd}</dd></div>`).join(``)}</dl>`:``,_=null,v=matchMedia(`(prefers-reduced-motion: reduce)`),y=null,b=null;function x(e){b={art:e,setup:!0},y&&(y.artSetzen(e),b.art=null)}function S(){!b?.setup||!_||(b=null,setTimeout(()=>_?.container.querySelector(`.vb-kmp-setup`)?.scrollIntoView({block:`start`}),80))}async function C(e,t){let n=i.experience;e.classList.add(`vb-blatt`,`vb-kampagnen`),e.innerHTML=`
    <div class="vb-kmp__oben">
      <header class="vb-kopf">
        <p class="vb-kicker">${i.kicker}</p>
        <h2 class="b2b-blatt__h2">${i.h2}</h2>
        <p class="b2b-blatt__lead">${i.lead}</p>
      </header>
      <div class="vb-kmp-switch" data-vb-switch></div>
      <div class="vb-kmp__bild">
        <figure class="vb-kmp-test" data-format-bild="experience">
          <div class="vb-kmp-test__geraet" data-vb-survey></div>
          ${g(i.kopf.zahlen).replace(`class="vb-zahlen"`,`class="vb-zahlen vb-kmp-test__zahlen"`)}
          <figcaption class="vb-fein">${i.kopf.unter}</figcaption>
        </figure>
        <figure class="vb-kmp-game" data-format-bild="tournament" hidden>
          <div class="vb-kmp-game__geraet" data-vb-geraet></div>
          <figcaption class="vb-fein">${i.brandGame.zeile}</figcaption>
        </figure>
      </div>
    </div>

    <section class="vb-kmp-format" data-format="experience" aria-labelledby="vb-kmp-exp-h">
      <h3 class="vb-h3" id="vb-kmp-exp-h">${n.h3}</h3>
      <p class="vb-satz">${n.satz}</p>
      <ol class="vb-ablauf vb-kmp-ablauf" aria-label="${n.ablaufAria}">
        ${n.ablauf.map((e,t)=>`<li class="vb-ablauf__schritt">${h(e.motiv,`vb-ablauf__motiv`)}<div><h4>${e.t}</h4><p>${e.x}</p></div>${t<n.ablauf.length-1?d:``}</li>`).join(``)}
      </ol>
      <button type="button" class="b2b-weiter vb-weiter" data-vb-blatt="${n.auswertung.blatt}"><span>${n.auswertung.text}</span></button>
    </section>

    <section class="vb-kmp-format" data-format="tournament" aria-labelledby="vb-kmp-bg-h" hidden>
      <h3 class="vb-h3" id="vb-kmp-bg-h">${i.brandGame.h3}</h3>
      <p class="vb-satz">${i.brandGame.satz}</p>
      ${g(c.zahlen).replace(`class="vb-zahlen"`,`class="vb-zahlen vb-kmp-bg__zahlen"`)}
      <button type="button" class="b2b-weiter vb-weiter" data-vb-blatt="${i.brandGame.weiter.blatt}"><span>${i.brandGame.weiter.text}</span></button>
    </section>

    <section class="vb-teil vb-kmp-setup" aria-labelledby="vb-kmp-setup-h">
      <h3 class="vb-h3" id="vb-kmp-setup-h">${i.setup.h3}</h3>
      <p class="vb-satz">${i.setup.satz}</p>
      <div class="vb-kmp-konfig" data-vb-konfig><p class="b2b-blatt__laden">Einen Moment …</p></div>
      <p class="vb-kmp-konditionen">${i.setup.konditionen}</p>
    </section>

    <section class="vb-teil" aria-labelledby="vb-kmp-doku-h">
      <h3 class="vb-h3" id="vb-kmp-doku-h">${i.doku.h3}</h3>
      <ul class="b2b-liste vb-liste vb-kmp-doku">${i.doku.punkte.map(e=>`<li>${e}</li>`).join(``)}</ul>
    </section>

    <section class="vb-teil" aria-labelledby="vb-kmp-vgl-h">
      <h3 class="vb-h3" id="vb-kmp-vgl-h">${i.vergleich.h3}</h3>
      <div class="vb-vergleich" role="table" aria-label="${i.vergleich.spalten.join(` und `)} im Vergleich">
        <div class="vb-vergleich__zeile vb-vergleich__kopf" role="row"><span role="columnheader"></span>${i.vergleich.spalten.map(e=>`<span role="columnheader">${e}</span>`).join(``)}</div>
        ${i.vergleich.zeilen.map(([e,t,n])=>`<div class="vb-vergleich__zeile" role="row"><span role="rowheader">${e}</span><span role="cell">${t}</span><span role="cell">${n}</span></div>`).join(``)}
      </div>
    </section>

    <div class="vb-kontakt" data-b2b-kontakt="kampagnen" data-knopf="Angebot anfordern" data-knopf-kurz="Angebot anfordern"></div>`,_={container:e,b2b:t,wurzeln:[],setup:{z:null},geraet:null,survey:null},_.survey=T(e);for(let n of m(`[data-vb-blatt]`,e))n.addEventListener(`click`,()=>t?.blatt?.(n.dataset.vbBlatt));w().catch(e=>console.warn(`[vb] Konfigurator`,e))}async function w(){if(!_||_.wurzeln.length)return;let[{createRoot:i},o,{RUNDE_1007:c}]=await Promise.all([t(()=>import(`./client-Ck89t4sB.js`).then(t=>e(t.default,1)),__vite__mapDeps([0,1,2,3])),t(()=>import(`./react-C8md04RF.js`).then(t=>e(t.default,1)),__vite__mapDeps([4,3,2])),t(()=>import(`./copy-v2-DNc3YmKF.js`),__vite__mapDeps([5,6,7]))]);c.konfigurator.__snaegs||(Object.assign(c.konfigurator,s,{__snaegs:!0}),c.kampagnen.switcher={...c.kampagnen.switcher,...a},c.gespraech.themen.individuell=r,c.setup.anzahl=e=>e===1?`1 Leistung`:`${e} Leistungen`,c.setup.notiz=n);let[{default:l},{default:u},d]=await Promise.all([t(()=>import(`./Konfigurator-oNu3_X72.js`),__vite__mapDeps([8,2,3,9,6,7,10,11,12,13,14])),t(()=>import(`./KampagnenSwitcher-DFJY0e4D.js`),__vite__mapDeps([15,2,3,9,6,7,11])),t(()=>import(`./setup-BNZ5SOON.js`),__vite__mapDeps([16,11,2,3,6,7]))]);if(!_||_.wurzeln.length)return;y=d,b?.art&&(d.artSetzen(b.art),b.art=null);let f=o.createElement;function h(){let e=d.useArt();return o.useEffect(()=>{let t=new Set(d.paketeAus(e));t.size||t.add(`experience`);for(let e of m(`[data-format]`,_?.container))e.hidden=!t.has(e.dataset.format);let n=e===`tournament`?`tournament`:`experience`;for(let e of m(`[data-format-bild]`,_?.container))e.hidden=e.dataset.formatBild!==n;n===`tournament`&&E(),_?.b2b?.zeichneMotive?.(_.container)},[e]),f(u)}function g(){return _.setup.z=d.useSetup(),null}let v=()=>{let e=_?.setup.z,t=e&&d.anzahl(e)?c.setup.notiz(d.setupName(e),d.gewaehlteLeistungen(e).map(e=>e.label)):``;t&&document.addEventListener(`b2b:kontakt`,e=>{if(e.detail?.bereich!==`kampagnen`)return;let n=p(`#kontakt-formular [name='nachricht']`);n&&(!n.value.trim()||n.dataset.vbNotiz===`1`)&&(n.value=t,n.dataset.vbNotiz=`1`,n.dispatchEvent(new Event(`input`,{bubbles:!0})))},{once:!0}),_?.b2b?.zumFormular?.(`kampagnen`)},x=i(p(`[data-vb-switch]`,_.container));x.render(f(h));let C=i(p(`[data-vb-konfig]`,_.container));C.render(f(o.Fragment,null,f(g),f(l,{onClose:v}))),_.wurzeln.push(x,C),requestAnimationFrame(S)}function T(e){let t=p(`[data-vb-survey]`,e);if(!t)return null;let n=l(t,{aria:i.kopf.aria});n.schirm.innerHTML=`<video class="vb-handy__bild" muted loop playsinline preload="metadata" poster="${o.poster}" aria-hidden="true">
      <source src="${o.webm}" type="video/webm" /><source src="${o.mp4}" type="video/mp4" /></video>`;let r=p(`video`,n.schirm);if(v.matches)return{h:n,io:null};let a=new IntersectionObserver(e=>e.forEach(e=>e.isIntersecting&&_?.container.isConnected?r.play().catch(()=>{}):r.pause()));return a.observe(r),{h:n,io:a}}function E(){if(!_||_.geraet)return;let e=p(`[data-vb-geraet]`,_.container);e&&(e.replaceChildren(),_.geraet=u(e,{aria:c.game.aria}))}function D(){if(_){_.geraet?.weg(),_.geraet=null,_.container.querySelector(`[data-vb-survey] video`)?.pause();for(let e of _.wurzeln)try{e.unmount()}catch(e){console.warn(`[vb] unmount`,e)}_.wurzeln=[]}}document.addEventListener(`b2b:blatt`,e=>{!_||e.detail?.id!==`kampagnen`||!e.detail.offen||_.wurzeln.length||(p(`[data-vb-switch]`,_.container)?.replaceChildren(),p(`[data-vb-konfig]`,_.container)?.replaceChildren(),w())});export{C as rendere,f as titel,x as waehleFormat,D as zu};