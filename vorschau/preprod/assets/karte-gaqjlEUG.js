import{o as e,s as t}from"./zeit-BpXcrrGU.js";import{a as n,l as r}from"./teile-Djl7F_u3.js";import{s as i}from"./tracking-H9nZrpEv.js";import{n as a,t as o}from"./regel-Cl0kYm0C.js";var s=`<svg class="kt-pfeil" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5.5 3.5 10 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,c=`?raum=profil&ansicht=karte`,l=`ms-karte-gelb-gesehen`,u=null,d={gelbHeute:e=>e?`Ein Test ist verfallen: ${n(e)}. Dafür gibt es eine Gelbe Karte.`:`Ein Test ist verfallen. Dafür gibt es eine Gelbe Karte.`,gelbTests:(e,t)=>`Gelbe Karte seit ${e} · gilt&nbsp;bis&nbsp;${t}`,gelbProfil:e=>`Gelbe Karte · gilt bis ${e}`,rotProfil:()=>`Rote Karte · du stehst auf der Warteliste`,keine:`Du hast keine Karte.`,profilTitel:`Deine Karte`,knopf:`So zählt es`,rotHeute:()=>`Dein Platz im Testerclub ist frei geworden. Du stehst wieder auf der Warteliste.`,rotKnopf:`Zur Warteliste`,rotTitel:`Warteliste`,rotZaehlt:`Was jetzt zählt`,rotZaehltSatz:`Dein Punktestand bleibt. Fragen und Games laufen weiter.`,gelbRegel:e=>[`Ein Test ist verfallen, wenn die Aufgabe nicht in der Frist erledigt ist. Dafür gibt es eine Gelbe Karte.`,`Die Karte gilt ${r(e)} Monate.`,`Verfällt in dieser Zeit ein zweiter Test, gibt es die Rote Karte. Dein Platz im Testerclub geht dann zurück, und du stehst wieder auf der Warteliste.`,`Die Fristen deiner Tests stehen auf Heute ganz oben.`],rotRegel:e=>[`Zwei verfallene Tests innerhalb von ${r(e)} Monaten: Dann geht dein Platz im Testerclub zurück, und du stellst dich wieder hinten an.`,`Wird ein Platz frei, kommt die Aufnahme wie beim ersten Mal. Deine Karten starten dann bei null.`,`Dein Punktestand bleibt bis dahin erhalten.`]},f=e=>e?.karteRotMonate??6;function p(e){return e?.rot?`rot`:e?.gelb?`gelb`:`keine`}var m=e=>`<span class="kt-motiv" data-motiv="karte" data-farbe="${e}" aria-hidden="true"></span>`;function h(e){try{return!!e?.gelbAm&&localStorage.getItem(l)===e.gelbAm}catch{return!1}}function g(e){try{e?.gelbAm&&localStorage.setItem(l,e.gelbAm)}catch{}}function _(e,t,n){return`<section class="kt-rot" data-karte="rot" aria-label="${d.rotTitel}">
      ${m(`erdbeere`)}
      <div class="kt-rot__text">
        <p class="kt-rot__satz">${d.rotHeute()}</p>
        <a class="ms-knopf kt-knopf" href="${c}" data-karte-warteliste="${n}">${d.rotKnopf}${s}</a>
        ${o(`rot`,d.rotRegel(f(t)),{knopf:d.knopf})}
      </div>
    </section>`}function v(e,{regeln:t=null,produkt:n=e?.letzter?.produkt??null}={}){let r=p(e);return r===`rot`?_(e,t,`heute`):r===`gelb`&&(!h(e)||u===e.gelbAm)?`<p class="kt-gelb" data-karte="gelb">${m(`gold`)}<span class="kt-gelb__satz">${d.gelbHeute(n)}</span></p>`:``}function y(e,t,n){a(e,{ort:n});for(let r of e?.querySelectorAll?.(`[data-karte-warteliste]`)??[])r.dataset.gebunden||(r.dataset.gebunden=`1`,t?.tippbar?.(r,{art:`knopf`}),r.addEventListener(`click`,e=>{i(`waitlist_tapped`,{place:r.dataset.karteWarteliste||n}),t?.navigiere&&!(e.metaKey||e.ctrlKey||e.shiftKey)&&(e.preventDefault(),t.navigiere(`profil`,{ansicht:`karte`}))}));t?.motiv&&e?.querySelectorAll?.(`.kt-motiv[data-motiv]`).forEach(e=>t.motiv(e))}function b(e,t,n=null){p(t)===`gelb`&&e?.querySelector?.(`[data-karte="gelb"]`)&&(u=t.gelbAm??null,g(t)),y(e,n,`heute`)}function x(n,{regeln:r=null}={}){if(p(n)!==`gelb`)return``;let i=n.gelbAm??n.seit;return`<div class="kt-zeile" data-karte="gelb">
      ${m(`gold`)}
      <div class="kt-zeile__text">
        <p class="kt-zeile__satz">${d.gelbTests(i?e(i):``,n.gelbBis?t(n.gelbBis):``)}</p>
        ${o(`gelb`,d.gelbRegel(f(r)),{knopf:d.knopf})}
      </div>
    </div>`}function S(e,{regeln:t=null}={}){return p(e)===`rot`?`<section class="r-tests-zone kt-warteliste" data-karte="rot" data-r-ziel="warteliste" aria-labelledby="kt-warteliste-titel">
      <div class="kt-warteliste__kopf">
        ${m(`erdbeere`)}
        <div>
          <h2 class="ms-gruppe kt-warteliste__titel" id="kt-warteliste-titel">${d.rotTitel}</h2>
        </div>
      </div>
      <h3 class="kt-warteliste__zaehlt">${d.rotZaehlt}</h3>
      <p class="kt-warteliste__satz">${d.rotZaehltSatz}</p>
      <a class="ms-knopf kt-knopf" href="${c}" data-karte-warteliste="tests">${d.rotKnopf}${s}</a>
      ${o(`rot`,d.rotRegel(f(t)),{knopf:d.knopf})}
    </section>`:``}function C(e,t){y(e,t,`tests`)}function w(e){let n=p(e);return n===`rot`?d.rotProfil():n===`gelb`?d.gelbProfil(e.gelbBis?t(e.gelbBis):``):d.keine}function T(n,{regeln:r=null}={}){let i=p(n);if(i===`keine`)return`<p class="kt-zeile__satz" data-karte="keine">${d.keine}</p>`;if(i===`gelb`){let i=n.gelbAm??n.seit;return`<div class="kt-zeile" data-karte="gelb">
      ${m(`gold`)}
      <div class="kt-zeile__text">
        <p class="kt-zeile__satz">${d.gelbTests(i?e(i):``,n.gelbBis?t(n.gelbBis):``)}</p>
        ${o(`gelb`,d.gelbRegel(f(r)),{knopf:d.knopf})}
      </div>
    </div>`}return`<section class="kt-warteliste" data-karte="rot" data-r-ziel="warteliste" aria-labelledby="kt-profil-rot">
      <div class="kt-warteliste__kopf">
        ${m(`erdbeere`)}
        <div><h3 class="ms-gruppe kt-warteliste__titel" id="kt-profil-rot">${d.rotTitel}</h3></div>
      </div>
      <p class="kt-warteliste__satz">${d.rotHeute()}</p>
      <h3 class="kt-warteliste__zaehlt">${d.rotZaehlt}</h3>
      <p class="kt-warteliste__satz">${d.rotZaehltSatz}</p>
      ${o(`rot`,d.rotRegel(f(r)),{knopf:d.knopf})}
    </section>`}function E(e,t){y(e,t,`profil`)}export{x as a,E as c,w as i,C as l,v as n,p as o,T as r,b as s,d as t,S as u};