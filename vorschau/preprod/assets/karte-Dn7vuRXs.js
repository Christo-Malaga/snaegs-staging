import{o as e,s as t}from"./zeit-vO2eAFQd.js";import{t as n}from"./inaktivitaet-CWd4WQFb.js";import{a as r,p as i}from"./teile-Z3OQKevl.js";import{s as a}from"./tracking-Cl6iDHRB.js";import{t as o}from"./sperre-mH34cTpo.js";import{n as s,t as c}from"./regel-CjDm7qDC.js";var l=`<svg class="kt-pfeil" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5.5 3.5 10 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,u=`?raum=profil&ansicht=karte`,d=`ms-karte-gelb-gesehen`,f=null,p={gelbHeute:e=>e?`Ein Test ist verfallen: ${r(e)}. Dafür gibt es eine Gelbe Karte.`:`Ein Test ist verfallen. Dafür gibt es eine Gelbe Karte.`,gelbTests:(e,t)=>`Gelbe Karte seit ${e} · gilt&nbsp;bis&nbsp;${t}`,gelbProfil:e=>`Gelbe Karte · gilt bis ${e}`,rotProfil:(e,t)=>e?o.inaktiv:t?`Rote Karte · bis ${t}`:`Rote Karte`,keine:`Du hast keine Karte.`,profilTitel:`Deine Karte`,knopf:`So zählt es`,rotHeute:e=>`Rote Karte: Tests, Tagesfragen, Gewinnspiele und Einlösen ruhen${e?` bis ${e}`:``}. Games spielst du weiter, deine Punkte bleiben.`,rotKnopf:e=>e?`Zur Warteliste`:`Deine Karte`,rotTitel:e=>e?o.inaktiv:o.rot,rotZaehlt:`Was jetzt zählt`,rotZaehltSatz:`Games spielst du weiter, mit Punkten und Stars. Deine Punkte bleiben.`,gelbRegel:e=>[`Ein Test ist verfallen, wenn die Aufgabe nicht in der Frist erledigt ist. Dafür gibt es eine Gelbe Karte.`,`Die Karte gilt ${i(e)} Monate.`,`Verfällt in dieser Zeit ein zweiter Test, gibt es die Rote Karte. Dann ruhen Tests, Tagesfragen, Gewinnspiele und Einlösen eine Zeit lang. Games und deine Punkte bleiben.`,`Die Fristen deiner Tests stehen auf Heute ganz oben.`],rotRegel:e=>[`Verfällt innerhalb von ${i(e)} Monaten ein zweiter Test, gibt es die Rote Karte. Stellt unser Team Missbrauch fest, gibt es sie auch.`,`Dann ruhen Tests, Tagesfragen, Gewinnspiele und Einlösen bis zum Datum auf deiner Karte. Games spielst du weiter, mit Punkten und Stars.`,`Danach läuft alles wieder. Bei neuen Produkttests stehst du erst einmal hinten an.`,`Deine Punkte bleiben die ganze Zeit erhalten.`]},m=e=>e?.karteRotMonate??6,h=e=>e?.rotBis?t(e.rotBis):``;function g(e){return e?.rot||e?.warteliste?.aktiv?`rot`:e?.gelb?`gelb`:`keine`}var _=e=>`<span class="kt-motiv" data-motiv="karte" data-farbe="${e}" aria-hidden="true"></span>`;function v(e){try{return!!e?.gelbAm&&localStorage.getItem(d)===e.gelbAm}catch{return!1}}function y(e){try{e?.gelbAm&&localStorage.setItem(d,e.gelbAm)}catch{}}function b(e,t,a,o=null){let s=e?.grund===`inaktiv`,d=s?`<b>${r(n[`inaktiv.warteliste.titel`])}</b> ${r(n[`inaktiv.warteliste.zeile`]({punkte:i(o??0)}))} ${r(n[`inaktiv.warteliste.weg`])}`:p.rotHeute(h(e));return`<section class="kt-rot" data-karte="rot" aria-label="${p.rotTitel(s)}">
      ${_(`erdbeere`)}
      <div class="kt-rot__text">
        <p class="kt-rot__satz">${d}</p>
        <a class="ms-knopf kt-knopf" href="${u}" data-karte-warteliste="${a}">${p.rotKnopf(s)}${l}</a>
        ${c(`rot`,p.rotRegel(m(t)),{knopf:p.knopf})}
      </div>
    </section>`}function x(e,{regeln:a=null,produkt:o=e?.letzter?.produkt??null,inaktiv:s=null,punkte:c=null}={}){let l=g(e);if(l===`rot`)return b(e,a,`heute`,c);if(l===`gelb`&&e.grund===`inaktiv`&&s?.stufe){let e={fehlt:s.fehlt,datum:s.bisAm?t(s.bisAm):``,punkte:i(c??0)};return`<p class="kt-gelb" data-karte="gelb" data-grund="inaktiv">${_(`gold`)}<span class="kt-gelb__satz"><b>${r(n[`inaktiv.gelb.titel`])}</b> ${r(n[`inaktiv.gelb.zeile`](e))}</span></p>`}return l===`gelb`&&(!v(e)||f===e.gelbAm)?`<p class="kt-gelb" data-karte="gelb">${_(`gold`)}<span class="kt-gelb__satz">${p.gelbHeute(o)}</span></p>`:``}function S(e,t,n){s(e,{ort:n});for(let r of e?.querySelectorAll?.(`[data-karte-warteliste]`)??[])r.dataset.gebunden||(r.dataset.gebunden=`1`,t?.tippbar?.(r,{art:`knopf`}),r.addEventListener(`click`,e=>{a(`waitlist_tapped`,{place:r.dataset.karteWarteliste||n}),t?.navigiere&&!(e.metaKey||e.ctrlKey||e.shiftKey)&&(e.preventDefault(),t.navigiere(`profil`,{ansicht:`karte`}))}));t?.motiv&&e?.querySelectorAll?.(`.kt-motiv[data-motiv]`).forEach(e=>t.motiv(e))}function C(e,t,n=null){g(t)===`gelb`&&e?.querySelector?.(`[data-karte="gelb"]`)&&(f=t.gelbAm??null,y(t)),S(e,n,`heute`)}function w(n,{regeln:r=null}={}){if(g(n)!==`gelb`||!n.gelbAm)return``;let i=n.gelbAm??n.seit;return`<div class="kt-zeile" data-karte="gelb">
      ${_(`gold`)}
      <div class="kt-zeile__text">
        <p class="kt-zeile__satz">${p.gelbTests(i?e(i):``,n.gelbBis?t(n.gelbBis):``)}</p>
        ${c(`gelb`,p.gelbRegel(m(r)),{knopf:p.knopf})}
      </div>
    </div>`}function T(e,{regeln:t=null}={}){if(g(e)!==`rot`)return``;let n=e?.grund===`inaktiv`;return`<section class="r-tests-zone kt-warteliste" data-karte="rot" data-r-ziel="warteliste" aria-labelledby="kt-warteliste-titel">
      <div class="kt-warteliste__kopf">
        ${_(`erdbeere`)}
        <div>
          <h2 class="ms-gruppe kt-warteliste__titel" id="kt-warteliste-titel">${p.rotTitel(n)}</h2>
        </div>
      </div>
      <h3 class="kt-warteliste__zaehlt">${p.rotZaehlt}</h3>
      <p class="kt-warteliste__satz">${p.rotZaehltSatz}</p>
      <a class="ms-knopf kt-knopf" href="${u}" data-karte-warteliste="tests">${p.rotKnopf(n)}${l}</a>
      ${c(`rot`,p.rotRegel(m(t)),{knopf:p.knopf})}
    </section>`}function E(e,t){S(e,t,`tests`)}function D(e){let n=g(e);return n===`rot`?p.rotProfil(e?.grund===`inaktiv`,h(e)):n===`gelb`?p.gelbProfil(e.gelbBis?t(e.gelbBis):``):p.keine}function O(i,{regeln:a=null}={}){let o=g(i);if(o===`keine`)return`<p class="kt-zeile__satz" data-karte="keine">${p.keine}</p>`;if(o===`gelb`){let n=i.gelbAm??i.seit;return`<div class="kt-zeile" data-karte="gelb">
      ${_(`gold`)}
      <div class="kt-zeile__text">
        <p class="kt-zeile__satz">${p.gelbTests(n?e(n):``,i.gelbBis?t(i.gelbBis):``)}</p>
        ${c(`gelb`,p.gelbRegel(m(a)),{knopf:p.knopf})}
      </div>
    </div>`}let s=i?.grund===`inaktiv`;return`<section class="kt-warteliste" data-karte="rot" data-r-ziel="warteliste" aria-labelledby="kt-profil-rot">
      <div class="kt-warteliste__kopf">
        ${_(`erdbeere`)}
        <div><h3 class="ms-gruppe kt-warteliste__titel" id="kt-profil-rot">${p.rotTitel(s)}</h3></div>
      </div>
      <p class="kt-warteliste__satz">${s?r(n[`inaktiv.warteliste.weg`]):p.rotHeute(h(i))}</p>
      <h3 class="kt-warteliste__zaehlt">${p.rotZaehlt}</h3>
      <p class="kt-warteliste__satz">${p.rotZaehltSatz}</p>
      ${c(`rot`,p.rotRegel(m(a)),{knopf:p.knopf})}
    </section>`}function k(e,t){S(e,t,`profil`)}export{w as a,k as c,D as i,E as l,x as n,g as o,O as r,C as s,p as t,T as u};