import{t as e}from"./snaegs-kopf-CuaM3Cyx.js";import{i as t,r as n}from"./zeit-QQajKvf5.js";import"./zeit-jYpLnQ2D.js";import{c as r,i}from"./karten-texte-CBvFHj4t.js";import{a,p as o}from"./teile-CW51Nxid.js";import{s}from"./tracking-BPypEr_Y.js";import{c}from"./texte-BRm4hGq-.js";import{c as l,n as u,r as d}from"./karte-B14JTe18.js";import{n as f}from"./datenschutz-CKQ1GSQP.js";var p=document.documentElement,m=e=>({test:`test_expired`,pruefung:`review`,inaktiv:`inactive`,sorgfalt:`diligence`})[e]??`test_expired`,h={art:e=>`${i.wort}${e?` · ${e}`:``}`,loeschen:{titel:`Daten löschen lassen`,status:`Zwei Schritte, nichts passiert aus Versehen.`,sicher:`Alle Daten endgültig löschen?`,satz:`Wir löschen dein Konto, dein Profil, deine Antworten und deine Adresse. Was wir nach dem Gesetz aufbewahren müssen, löschen wir, sobald die Frist vorbei ist.`,ja:`Endgültig löschen`,nein:`Abbrechen`}};function g(s,{punkte:u=null,z:f={}}={}){let p=r(s)??{titel:``,mehr:[]},m=s?.verfallAm?t(s.verfallAm):``,g=s?.einspruch?.stand===`offen`?i.verfallRuht:i.verfall({datum:m,punkte:u?o(u):null}),_=i.liste(g).filter(Boolean),v=f.loeschen===`fertig`?`<p class="kt-ende__meldung" tabindex="-1" data-ende-geloescht><span class="ms-beispiel">${a(c.vorschauGeloescht)}</span></p>`:f.loeschen===1?`<div class="kt-ende__zettel" data-ende-zettel><p class="kt-ende__zettel-titel" tabindex="-1">${a(h.loeschen.sicher)}</p><p class="kt-ende__satz">${a(h.loeschen.satz)}</p><div class="kt-ende__knoepfe"><button type="button" class="ms-knopf ms-knopf--still" data-ende-nein>${a(h.loeschen.nein)}</button><button type="button" class="ms-knopf" data-ende-ja>${a(h.loeschen.ja)}</button></div></div>`:`<button type="button" class="kt-ende__zeile" data-ende-loeschen><b>${a(h.loeschen.titel)}</b><span>${a(h.loeschen.status)}</span></button>`;return`<div class="kt-ende__blatt">
      <img class="kt-ende__marke" src="${e}" alt="SNÄGS" width="120" height="34" />
      <div class="kt-ende__kopf">
        ${l(s)}
        <div class="kt-ende__kopftext">
          <p class="kt-ende__art">${a(h.art(s?.rotAm?n(s.rotAm):``))}</p>
          <p class="kt-ende__ursache" data-karte-ursache><b>${a(p.titel)}</b> ${a(p.mehr.join(` `))}</p>
        </div>
      </div>
      <h1 class="kt-ende__titel" id="kt-ende-titel" tabindex="-1">${a(i.titel)}</h1>
      <div class="kt-ende__heisst">
        <p class="kt-ende__satz">${a(i.heisst)}</p>
        <ul class="kt-ende__liste" role="list">${_.map(e=>`<li>${a(e)}</li>`).join(``)}</ul>
        <p class="kt-ende__satz">${a(i.endgueltig)}</p>
      </div>
      <section class="kt-ende__abschnitt" aria-label="${a(`Gab es einen Grund?`)}">
        ${d(s,`ende`)}
      </section>
      <section class="kt-ende__abschnitt" aria-labelledby="kt-ende-daten">
        <h2 class="kt-ende__h2" id="kt-ende-daten">${a(i.daten)}</h2>
        <p class="kt-ende__satz">${a(i.datenSatz)}</p>
        <div class="kt-ende__zeilen">
          <button type="button" class="kt-ende__zeile" data-ende-auskunft><b>${a(c.auskunft.titel)}</b><span>${a(f.auskunft?c.auskunft.danach:c.auskunft.status)}</span></button>
          <button type="button" class="kt-ende__zeile" data-ende-export><b>${a(c.export.titel)}</b><span>${a(f.export?c.export.danach:c.export.status)}</span></button>
          ${v}
          <a class="kt-ende__zeile" href="/snaegs-staging/vorschau/mein-snaegs/recht/datenschutz.html" target="_blank" rel="noopener"><b>${a(c.erklaerung.titel)}</b><span>${a(c.erklaerung.status)}</span></a>
        </div>
      </section>
      <div class="kt-ende__fuss">
        <p class="kt-ende__satz kt-ende__danke" data-sitz="kt-ende" data-sitz-art="rechts">${a(i.danke)}</p>
        <a class="kt-ende__abmelden" href="?raum=anmelden&amp;von=abmelden">${a(i.abmelden)}</a>
      </div>
    </div>`}function _({host:e,ctx:t,karten:n,konto:r=null}){p.classList.add(`ms-beendet`),e.querySelector(`[data-ms-laden]`)?.remove();let a=document.createElement(`section`);a.className=`ms-raum kt-ende ist-aktiv`,a.setAttribute(`aria-labelledby`,`kt-ende-titel`),e.append(a);let o={auskunft:!1,export:!1,loeschen:0},c=Number(r?.punktestand)||0;document.title=`${i.wort} · Mein SNÄGS`;let l=(e=null)=>{a.innerHTML=g(n,{punkte:c,z:o}),a.querySelectorAll(`[data-motiv]`).forEach(e=>t.motiv?.(e)),a.querySelectorAll(`.kt-ende__zeile, .kt-ende__abmelden, .kt-ende__knoepfe .ms-knopf`).forEach(e=>t.tippbar?.(e,{art:`zeile`})),u(a,t,`ende`,n),e&&a.querySelector(e)?.focus({preventScroll:!1})};return l(),a.addEventListener(`click`,e=>{if(e.target.closest(`[data-ende-auskunft]`))return o.auskunft||s(`data_access_tapped`,{place:`ende`}),o.auskunft=!0,l(`[data-ende-auskunft]`);if(e.target.closest(`[data-ende-export]`)){s(`data_export_started`,{place:`ende`}),f({api:t.api}).then(()=>{o.export=!0,l(`[data-ende-export]`)}).catch(e=>console.warn(`[ende] Export`,e));return}if(e.target.closest(`[data-ende-loeschen]`))return o.loeschen=1,l(`.kt-ende__zettel-titel`);if(e.target.closest(`[data-ende-nein]`))return o.loeschen=0,l(`[data-ende-loeschen]`);e.target.closest(`[data-ende-ja]`)&&(s(`account_deletion_confirmed`,{}),Promise.resolve().then(()=>t.api.sende(`mitglied/loeschen`,{})).catch(e=>console.warn(`[ende] Löschen`,e)).finally(()=>{o.loeschen=`fertig`,l(`[data-ende-geloescht]`)}))}),s(`membership_end_viewed`,{reason:m(n?.grund),appeal:{offen:`open`,abgelehnt:`rejected`}[n?.einspruch?.stand]??`none`}),requestAnimationFrame(()=>a.querySelector(`#kt-ende-titel`)?.focus({preventScroll:!0})),a}export{_ as zeigeEnde};