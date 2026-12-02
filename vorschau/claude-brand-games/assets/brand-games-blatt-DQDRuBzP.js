const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/kampagnen-blatt-CTA_Ol3F.js","assets/rolldown-runtime-CNC7AqOf.js","assets/preload-helper-DY4hdFIE.js","assets/vb-texte-D4tYaKvM.js","assets/vb-handy-C0Hc57R8.js","assets/brand-game-DmVnIaIu.js","assets/brand-game-BPpSII6P.css","assets/kampagnen-blatt-DCrqIfgC.css","assets/vb-blatt-BDuQzaKK.css"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-DY4hdFIE.js";import{t}from"./vb-texte-D4tYaKvM.js";import{t as n}from"./vb-handy-C0Hc57R8.js";import{n as r}from"./cta-boost-DHgGj_tj.js";/* empty css                 */var i=matchMedia(`(prefers-reduced-motion: reduce)`);function a({karte:e,gross:t,b2b:n}){let a=document.documentElement,o=()=>e.closest(`.b2b-blatt__rolle`),s=()=>document.querySelector(`.b2b-blatt__leiste`),c={an:!1,eingeblendet:!1,api:null,sitz:null,scrollAlt:0},l=()=>c.api?.klecks;function u(){let t=e.querySelector(`:scope > .bgb-sitz`);t||(t=document.createElement(`span`),t.className=`bgb-sitz`,t.setAttribute(`aria-hidden`,`true`),t.dataset.klecksBuehne=`brand-games`,e.append(t));let n=l()?.R??24;return t.style.left=`${Math.round(e.clientWidth-n-22)}px`,t}let d=()=>{let e=c.sitz?.getBoundingClientRect();return e?{x:e.left,y:e.top-(l()?.R??24)+6}:null};document.addEventListener(`scroll`,e=>{if(!c.an||e.target!==o())return;let t=e.target.scrollTop,n=t-c.scrollAlt;c.scrollAlt=t;let r=l();if(!(!n||!r?.da||r.hop||r.strich||r.formen||r.griff)){r.y-=n,r.zy-=n;for(let e of r.k??[])e.y-=n;r._cAlt&&=[r._cAlt[0],r._cAlt[1]-n]}},{passive:!0,capture:!0});function f(){if(!c.an)return;requestAnimationFrame(f);let e=l();if(!e?.da)return;let t=s()?.getBoundingClientRect().bottom??0;a.classList.toggle(`b2b-blatt-klaegs-da`,c.eingeblendet&&e.y-e.R*1.35>t)}async function p(){if(c.an)return;c.an=!0,c.eingeblendet=!1,c.scrollAlt=o()?.scrollTop??0,c.api=await n?.klaegs;let e=l();if(c.an){if(!e?.da)return void(c.an=!1);a.classList.add(`b2b-blatt-klaegs`),!i.matches&&e.modus===`sitzen`&&e._tauche?.(performance.now()),c.sitz=u(),c.api.fuehrung?.buehne?.(c.sitz),await r(()=>!c.an||e.modus===`auftauchen`||e.modus===`sitzen`&&Math.hypot(e.x-d().x,e.y-d().y)<6,1800),c.an&&(c.eingeblendet=!0,requestAnimationFrame(f),e.schau(t))}}function m(){if(!c.an)return;c.an=!1,c.eingeblendet=!1,a.classList.remove(`b2b-blatt-klaegs-da`,`b2b-blatt-klaegs`);let e=l();e?.da&&e.modus===`sitzen`&&e._tauche?.(performance.now()),e?.buehne===`brand-games`&&c.api.fuehrung?.buehne?.(null),c.sitz=null}return{start:p,ende:m,blick(){let e=l();c.eingeblendet&&e?.da&&e.schau(t)}}}var o=t.titel,s=(e,t=document)=>t.querySelector(e),c=(e,t=document)=>[...t.querySelectorAll(e)],l=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,u=e=>Math.round(e).toLocaleString(`de-DE`),d=e=>`<span class="b2b-motiv bgb-schritt__motiv" data-motiv="${e}" data-faktor="1" aria-hidden="true"></span>`,f=null;async function p(n,r){let i=t.potenzial.rechner;n.classList.add(`vb-blatt`,`bgb`),n.innerHTML=`
    <div class="bgb__oben">
      <header class="vb-kopf">
        <p class="vb-kicker">${t.kicker}</p>
        <h2 class="b2b-blatt__h2">${t.h2}</h2>
        <p class="b2b-blatt__lead">${t.lead}</p>
      </header>
      <figure class="bgb__game">
        <div class="bgb__geraet" data-vb-geraet></div>
        <figcaption class="vb-fein">${t.game.zeile}</figcaption>
      </figure>
    </div>

    <ol class="bgb-schritte" aria-label="${t.schritteAria}">
      ${t.schritte.map((e,t)=>`<li class="bgb-schritt">${d(e.motiv)}<div><h3 class="bgb-schritt__titel"><span class="bgb-schritt__nr">${t+1}.</span> ${e.t}</h3><p>${e.x}</p></div></li>`).join(``)}
    </ol>
    <dl class="vb-zahlen bgb-zahlen">${t.zahlen.map(e=>`<div><dt>${e.dt}</dt><dd>${e.dd}</dd></div>`).join(``)}</dl>

    <section class="vb-teil bgb-potenzial" aria-labelledby="bgb-potenzial-h">
      <h3 class="vb-h3" id="bgb-potenzial-h">${t.potenzial.h3}</h3>
      <p class="vb-satz">${t.potenzial.satz}</p>
      <div class="vb-karte bgb-rechner" role="group" aria-labelledby="bgb-rechner-h">
        <h4 class="bgb-rechner__titel" id="bgb-rechner-h">${i.titel}</h4>
        <p class="bgb-rechner__unter">${i.unter.replace(/(\d+-\S+)/,`<span class="bgb-nw">$1</span>`)}</p>
        <p class="bgb-rechner__wahltitel" id="bgb-wahl-t">${i.wahl}</p>
        <div class="bgb-wahl" role="radiogroup" aria-labelledby="bgb-wahl-t">
          ${i.stufen.map(e=>`<button type="button" role="radio" aria-checked="${e===i.start}" tabindex="${e===i.start?0:-1}" data-n="${e}">${u(e)}</button>`).join(``)}
        </div>
        <dl class="bgb-ergebnis">
          ${i.werte.map(e=>`<div class="bgb-ergebnis__wert${e.gross?` ist-gross`:``}"><dt>${e.dt}</dt><dd data-wert="${e.id}">${u(i.start*e.je)}</dd></div>`).join(``)}
        </dl>
        <p class="b2b-unsichtbar" aria-live="polite" data-bgb-ansage></p>
        <p class="bgb-rechner__hinweis">${i.hinweis}</p>
      </div>
    </section>

    <div class="vb-teil bgb-wege">
      <button type="button" class="b2b-weiter bgb-setup" data-bgb-setup><span>${t.setup}</span></button>
      <div class="vb-kontakt" data-b2b-kontakt="${t.kontakt.bereich}" data-knopf="${t.kontakt.knopf}"></div>
    </div>`,f={container:n,b2b:r,geraet:null,n:i.start,klaegs:null},h(),m(n,r),f.klaegs=a({karte:s(`.bgb-rechner`,n),gross:s(`.bgb-ergebnis__wert.ist-gross dd`,n),b2b:r}),s(`[data-bgb-setup]`,n)?.addEventListener(`click`,async()=>{try{(await e(()=>import(`./kampagnen-blatt-CTA_Ol3F.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8]))).waehleFormat?.(`beide`)}catch(e){console.warn(`[bgb] Setup`,e)}r?.blatt?.(`kampagnen`)})}function m(e,n){let r=t.potenzial.rechner,i=c(`.bgb-wahl [role='radio']`,e),a=s(`[data-bgb-ansage]`,e),o=new Map,d=(e,t)=>{cancelAnimationFrame(o.get(e));let n=+(e.dataset.ist??t);if(e.dataset.ist=String(t),l()||n===t)return void(e.textContent=u(t));let r=performance.now(),i=a=>{let s=Math.min(1,(a-r)/420),c=1-(1-s)**3;e.textContent=u(n+(t-n)*c),s<1&&o.set(e,requestAnimationFrame(i))};o.set(e,requestAnimationFrame(i))};for(let t of r.werte){let n=s(`[data-wert="${t.id}"]`,e);n&&(n.dataset.ist=String(r.start*t.je))}function p(t,{fokus:n=!1}={}){if(!f||f.n===t)return n&&i.find(e=>+e.dataset.n===t)?.focus();f.n=t;for(let e of i){let r=+e.dataset.n===t;e.setAttribute(`aria-checked`,String(r)),e.tabIndex=r?0:-1,r&&n&&e.focus()}for(let n of r.werte){let r=s(`[data-wert="${n.id}"]`,e);r&&d(r,t*n.je)}let[o,c,l]=r.werte.map(e=>u(t*e.je));a.textContent=`Bei ${u(t)} vollständig qualifizierten Teilnehmern: ${o} Antworten, ${c} Marken-Games, mindestens ${l} aktive Teilnehmertage.`,f.klaegs?.blick()}i.forEach((e,t)=>{n?.tippbar?.(e,{art:`chip`,vibration:6}),e.addEventListener(`click`,()=>p(+e.dataset.n)),e.addEventListener(`keydown`,e=>{let n={ArrowRight:t+1,ArrowDown:t+1,ArrowLeft:t-1,ArrowUp:t-1,Home:0,End:i.length-1}[e.key];n!==void 0&&(e.preventDefault(),p(+i[(n+i.length)%i.length].dataset.n,{fokus:!0}))})})}function h(){let e=s(`[data-vb-geraet]`,f?.container);!e||f.geraet||(e.replaceChildren(),f.geraet=n(e,{aria:t.game.aria}))}function g(){f&&(f.geraet?.weg(),f.geraet=null)}document.addEventListener(`b2b:blatt`,e=>{if(!(!f||e.detail?.id!==`brand-games`)){if(!e.detail.offen)return f.klaegs?.ende();f.geraet||h(),f.klaegs?.start()}});export{p as rendere,o as titel,g as zu};