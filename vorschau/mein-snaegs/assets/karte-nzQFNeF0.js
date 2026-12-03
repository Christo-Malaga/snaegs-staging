import{s as e}from"./tracking-LYRem-o9.js";import{n as t,t as n}from"./regel-CNgaMi-t.js";var r=new Intl.NumberFormat(`de-DE`),i=e=>r.format(Number(e)||0),a=`Europe/Berlin`,o=new Intl.DateTimeFormat(`de-DE`,{timeZone:a,day:`numeric`,month:`numeric`}),s=new Intl.DateTimeFormat(`de-DE`,{timeZone:a,day:`numeric`,month:`numeric`,year:`numeric`}),c=e=>typeof e==`string`&&e.length===10?new Date(`${e}T12:00:00Z`):new Date(e),l=e=>o.format(c(e)),u=e=>s.format(c(e)),d=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),f=`<svg class="kt-pfeil" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5.5 3.5 10 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,p=`/snaegs-staging/vorschau/mein-snaegs/warteliste.html`,m=`ms-karte-gelb-gesehen`,h=null,g={gelbHeute:e=>e?`Ein Test ist verfallen: ${d(e)}. Dafür gibt es eine Gelbe Karte.`:`Ein Test ist verfallen. Dafür gibt es eine Gelbe Karte.`,gelbTests:(e,t)=>`Gelbe Karte seit ${e} · gilt&nbsp;bis&nbsp;${t}`,gelbProfil:e=>`Gelbe Karte · gilt bis ${e}`,knopf:`So zählt es`,rotHeute:e=>e?`Dein Platz im Testerclub ist frei geworden. Du stehst wieder auf der Warteliste, Platz ${i(e)}.`:`Dein Platz im Testerclub ist frei geworden. Du stehst wieder auf der Warteliste.`,rotKnopf:`Zur Warteliste`,rotTitel:`Warteliste`,rotPlatz:e=>`Platz ${i(e)}`,rotZaehlt:`Was jetzt zählt`,rotZaehltSatz:`Dein Punktestand bleibt. Fragen und Games laufen weiter.`,gelbRegel:e=>[`Ein Test ist verfallen, wenn die Aufgabe nicht in der Frist erledigt ist. Dafür gibt es eine Gelbe Karte.`,`Die Karte gilt ${i(e)} Monate.`,`Verfällt in dieser Zeit ein zweiter Test, gibt es die Rote Karte. Dein Platz im Testerclub geht dann zurück, und du stehst wieder auf der Warteliste.`,`Die Fristen deiner Tests stehen auf Heute ganz oben.`],rotRegel:e=>[`Zwei verfallene Tests innerhalb von ${i(e)} Monaten: Dann geht dein Platz im Testerclub zurück, und du stellst dich wieder hinten an.`,`Wird ein Platz frei, kommt die Aufnahme wie beim ersten Mal. Deine Karten starten dann bei null.`,`Dein Punktestand bleibt bis dahin erhalten.`]},_=e=>e?.karteRotMonate??6;function v(e){return e?.rot?`rot`:e?.gelb?`gelb`:`keine`}var y=e=>`<span class="kt-motiv" data-motiv="karte" data-farbe="${e}" aria-hidden="true"></span>`;function b(e){try{return!!e?.gelbAm&&localStorage.getItem(m)===e.gelbAm}catch{return!1}}function x(e){try{e?.gelbAm&&localStorage.setItem(m,e.gelbAm)}catch{}}function S(e,t,r){let i=e?.warteliste?.platz??null;return`<section class="kt-rot" data-karte="rot" aria-label="${g.rotTitel}">
      ${y(`erdbeere`)}
      <div class="kt-rot__text">
        <p class="kt-rot__satz">${g.rotHeute(i)}</p>
        <a class="ms-knopf kt-knopf" href="${p}" data-karte-warteliste="${r}">${g.rotKnopf}${f}</a>
        ${n(`rot`,g.rotRegel(_(t)),{knopf:g.knopf})}
      </div>
    </section>`}function C(e,{regeln:t=null,produkt:n=null}={}){let r=v(e);return r===`rot`?S(e,t,`heute`):r===`gelb`&&(!b(e)||h===e.gelbAm)?`<p class="kt-gelb" data-karte="gelb">${y(`gold`)}<span class="kt-gelb__satz">${g.gelbHeute(n)}</span></p>`:``}function w(n,r,i){t(n,{ort:i});for(let t of n?.querySelectorAll?.(`[data-karte-warteliste]`)??[])t.dataset.gebunden||(t.dataset.gebunden=`1`,r?.tippbar?.(t,{art:`knopf`}),t.addEventListener(`click`,()=>e(`waitlist_tapped`,{place:t.dataset.karteWarteliste||i})));r?.motiv&&n?.querySelectorAll?.(`.kt-motiv[data-motiv]`).forEach(e=>r.motiv(e))}function T(e,t,n=null){v(t)===`gelb`&&e?.querySelector?.(`[data-karte="gelb"]`)&&(h=t.gelbAm??null,x(t)),w(e,n,`heute`)}function E(e,{regeln:t=null}={}){if(v(e)!==`gelb`)return``;let r=e.gelbAm??e.seit;return`<div class="kt-zeile" data-karte="gelb">
      ${y(`gold`)}
      <div class="kt-zeile__text">
        <p class="kt-zeile__satz">${g.gelbTests(r?l(r):``,e.gelbBis?u(e.gelbBis):``)}</p>
        ${n(`gelb`,g.gelbRegel(_(t)),{knopf:g.knopf})}
      </div>
    </div>`}function D(e,{regeln:t=null}={}){if(v(e)!==`rot`)return``;let r=e?.warteliste?.platz??null;return`<section class="r-tests-zone kt-warteliste" data-karte="rot" data-r-ziel="warteliste" aria-labelledby="kt-warteliste-titel">
      <div class="kt-warteliste__kopf">
        ${y(`erdbeere`)}
        <div>
          <h2 class="ms-gruppe kt-warteliste__titel" id="kt-warteliste-titel">${g.rotTitel}</h2>
          ${r?`<p class="kt-warteliste__platz">${g.rotPlatz(r)}</p>`:``}
        </div>
      </div>
      <h3 class="kt-warteliste__zaehlt">${g.rotZaehlt}</h3>
      <p class="kt-warteliste__satz">${g.rotZaehltSatz}</p>
      <a class="ms-knopf kt-knopf" href="${p}" data-karte-warteliste="tests">${g.rotKnopf}${f}</a>
      ${n(`rot`,g.rotRegel(_(t)),{knopf:g.knopf})}
    </section>`}function O(e,t){w(e,t,`tests`)}export{O as a,T as i,E as n,D as o,v as r,C as t};