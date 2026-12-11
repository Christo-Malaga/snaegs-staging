import{t as e}from"./snaegs-kopf-CuaM3Cyx.js";import{i as t,r as n}from"./zeit-QQajKvf5.js";import"./zeit-jYpLnQ2D.js";import{c as r,i}from"./karten-texte-CBvFHj4t.js";import{a,p as o}from"./teile-CW51Nxid.js";import{s}from"./tracking-DA860bYw.js";import{c,p as l}from"./texte-DhMffuNa.js";import{c as u,n as d,r as f}from"./karte-CM3yJwE0.js";import{n as p}from"./datenschutz-DGAnERzZ.js";var m=document.documentElement,h=e=>({test:`test_expired`,pruefung:`review`,inaktiv:`inactive`,sorgfalt:`diligence`})[e]??`test_expired`,g={art:e=>`${i.wort}${e?` · ${e}`:``}`,loeschen:{titel:`Daten löschen lassen`,status:`Zwei Schritte, nichts passiert aus Versehen.`,sicher:`Alle Daten endgültig löschen?`,satz:`Wir löschen dein Konto, dein Profil, deine Antworten und deine Adresse. Was wir nach dem Gesetz aufbewahren müssen, löschen wir, sobald die Frist vorbei ist.`,ja:`Endgültig löschen`,nein:`Abbrechen`}};function _(s,{punkte:d=null,z:p={},vorschau:m=!1}={}){let h=r(s)??{titel:``,mehr:[]},_=s?.verfallAm?t(s.verfallAm):``,v=s?.einspruch?.stand===`offen`?i.verfallRuht:i.verfall({datum:_,punkte:d?o(d):null}),y=i.liste(v).filter(Boolean),b=p.loeschen===`fertig`?`<p class="kt-ende__meldung" tabindex="-1" data-ende-geloescht><span class="ms-beispiel">${a(c.vorschauGeloescht)}</span></p>`:p.loeschen===1?`<div class="kt-ende__zettel" data-ende-zettel><p class="kt-ende__zettel-titel" tabindex="-1">${a(g.loeschen.sicher)}</p><p class="kt-ende__satz">${a(g.loeschen.satz)}</p><div class="kt-ende__knoepfe"><button type="button" class="ms-knopf ms-knopf--still" data-ende-nein>${a(g.loeschen.nein)}</button><button type="button" class="ms-knopf" data-ende-ja>${a(g.loeschen.ja)}</button></div></div>`:`<button type="button" class="kt-ende__zeile" data-ende-loeschen><b>${a(g.loeschen.titel)}</b><span>${a(g.loeschen.status)}</span></button>`;return`<div class="kt-ende__blatt">
      <img class="kt-ende__marke" src="${e}" alt="SNÄGS" width="120" height="34" />
      <div class="kt-ende__kopf">
        ${u(s)}
        <div class="kt-ende__kopftext">
          <p class="kt-ende__art">${a(g.art(s?.rotAm?n(s.rotAm):``))}</p>
          <p class="kt-ende__ursache" data-karte-ursache><b>${a(h.titel)}</b> ${a(h.mehr.join(` `))}</p>
        </div>
      </div>
      <h1 class="kt-ende__titel" id="kt-ende-titel" tabindex="-1">${a(i.titel)}</h1>
      <div class="kt-ende__heisst">
        <p class="kt-ende__satz">${a(i.heisst)}</p>
        <ul class="kt-ende__liste" role="list">${y.map(e=>`<li>${a(e)}</li>`).join(``)}</ul>
        <p class="kt-ende__satz">${a(i.endgueltig)}</p>
      </div>
      <section class="kt-ende__abschnitt" aria-label="${a(`Gab es einen Grund?`)}">
        ${f(s,`ende`)}
      </section>
      <section class="kt-ende__abschnitt" aria-labelledby="kt-ende-daten">
        <h2 class="kt-ende__h2" id="kt-ende-daten">${a(i.daten)}</h2>
        <p class="kt-ende__satz">${a(i.datenSatz)}</p>
        <div class="kt-ende__zeilen">
          <button type="button" class="kt-ende__zeile" data-ende-auskunft><b>${a(c.auskunft.titel)}</b><span>${a(p.auskunft?c.auskunft.danach:c.auskunft.status)}</span></button>
          <button type="button" class="kt-ende__zeile" data-ende-export><b>${a(c.export.titel)}</b><span>${a(p.export?c.export.danach:c.export.status)}</span></button>
          ${b}
          <a class="kt-ende__zeile" href="/snaegs-staging/vorschau/mein-snaegs/recht/datenschutz.html" target="_blank" rel="noopener"><b>${a(c.erklaerung.titel)}</b><span>${a(c.erklaerung.status)}</span></a>
        </div>
      </section>
      <div class="kt-ende__fuss">
        <p class="kt-ende__satz kt-ende__danke" data-sitz="kt-ende" data-sitz-art="rechts">${a(i.danke)}</p>
        <a class="kt-ende__abmelden" href="?raum=anmelden&amp;von=abmelden">${a(i.abmelden)}</a>
        ${m?`<p class="kt-ende__vorschau"><span class="ms-beispiel">${a(l.vorschau)}</span> <a class="ms-link" href="?szene=lena&amp;raum=profil&amp;ansicht=beispielkonto">${a(l.vorschauWechseln)}</a></p>`:``}
      </div>
    </div>`}function v({host:e,ctx:t,karten:n,konto:r=null}){m.classList.add(`ms-beendet`),e.querySelector(`[data-ms-laden]`)?.remove();let a=document.createElement(`section`);a.className=`ms-raum kt-ende ist-aktiv`,a.setAttribute(`aria-labelledby`,`kt-ende-titel`),e.append(a);let o={auskunft:!1,export:!1,loeschen:0},c=Number(r?.punktestand)||0,l=!1;try{l=t.api?.zustand?.()?.vorschau===!0}catch{}document.title=`${i.wort} · Mein SNÄGS`;let u=(e=null)=>{a.innerHTML=_(n,{punkte:c,z:o,vorschau:l}),a.querySelectorAll(`[data-motiv]`).forEach(e=>t.motiv?.(e)),a.querySelectorAll(`.kt-ende__zeile, .kt-ende__abmelden, .kt-ende__knoepfe .ms-knopf`).forEach(e=>t.tippbar?.(e,{art:`zeile`})),d(a,t,`ende`,n),e&&a.querySelector(e)?.focus({preventScroll:!1})};return u(),a.addEventListener(`click`,e=>{if(e.target.closest(`[data-ende-auskunft]`))return o.auskunft||s(`data_access_tapped`,{place:`ende`}),o.auskunft=!0,u(`[data-ende-auskunft]`);if(e.target.closest(`[data-ende-export]`)){s(`data_export_started`,{place:`ende`}),p({api:t.api}).then(()=>{o.export=!0,u(`[data-ende-export]`)}).catch(e=>console.warn(`[ende] Export`,e));return}if(e.target.closest(`[data-ende-loeschen]`))return o.loeschen=1,u(`.kt-ende__zettel-titel`);if(e.target.closest(`[data-ende-nein]`))return o.loeschen=0,u(`[data-ende-loeschen]`);e.target.closest(`[data-ende-ja]`)&&(s(`account_deletion_confirmed`,{}),Promise.resolve().then(()=>t.api.sende(`mitglied/loeschen`,{})).catch(e=>console.warn(`[ende] Löschen`,e)).finally(()=>{o.loeschen=`fertig`,u(`[data-ende-geloescht]`)}))}),s(`membership_end_viewed`,{reason:h(n?.grund),appeal:{offen:`open`,abgelehnt:`rejected`}[n?.einspruch?.stand]??`none`}),requestAnimationFrame(()=>a.querySelector(`#kt-ende-titel`)?.focus({preventScroll:!0})),a}export{v as zeigeEnde};