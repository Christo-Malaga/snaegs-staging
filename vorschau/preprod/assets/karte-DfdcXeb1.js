import{i as e,r as t}from"./zeit-DRphU2A7.js";import"./zeit-rrpwiSNj.js";import{t as n}from"./inaktivitaet-DPMsvSRE.js";import{a as r,n as i,r as a,t as o}from"./karten-texte-DdpWj_FL.js";import{a as s,p as c}from"./teile-DAlrXF8y.js";import{s as l}from"./tracking-Cl6iDHRB.js";import{t as u}from"./sperre-NSg3yQdm.js";import{n as d,t as f}from"./regel-Bxc8Qzjy.js";function p(e,t,{produkt:n=null,punkte:i=null,nur:o=null,folge:l=!0,klasse:u=`kt-mehr`,daten:d=`data-karte-ursache`}={}){let f=r(e,{monate:v(t),produkt:n});if(!f)return``;let p=[o===`mehr`?``:`<b>${s(f.titel)}</b>`,s(f.mehr.join(` `))].filter(Boolean).join(` `),m=l?a(e,{punkte:i==null?null:c(i)}):``;return`${p?`<p class="${u}" ${d}>${p}</p>`:``}${m?`<p class="${u}" data-karte-folge>${s(m)}</p>`:``}`}var m=`<svg class="kt-pfeil" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5.5 3.5 10 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,h=`?raum=profil&ansicht=karte`,g=`ms-karte-gelb-gesehen`,_={gelbTests:(e,t)=>`Gelbe Karte seit ${e} · gilt&nbsp;bis&nbsp;${t}`,gelbProfil:e=>e?`Gelbe Karte · gilt bis ${e}`:`Gelbe Karte`,rotProfil:(e,t)=>e?u.inaktiv:t?`Rote Karte · bis ${t}`:`Rote Karte`,keine:`Du hast keine Karte.`,profilTitel:`Deine Karte`,knopf:`So zählt es`,rotKnopf:e=>e?`Zur Warteliste`:`Deine Karte`,rotTitel:e=>e?u.inaktiv:u.rot,rotZaehlt:`Was jetzt zählt`,rotZaehltSatz:`Games spielst du weiter, mit Punkten und Stars. Deine Punkte bleiben.`,gelbRegel:o.gelb,rotRegel:o.rot},v=e=>e?.karteRotMonate??6,y=t=>t?.rotBis?e(t.rotBis):``;function b(e){return e?.rot||e?.warteliste?.aktiv?`rot`:e?.gelb?`gelb`:`keine`}var x=e=>`<span class="kt-motiv" data-motiv="karte" data-farbe="${e}" aria-hidden="true"></span>`;function S(e){try{e?.gelbAm&&localStorage.setItem(g,e.gelbAm)}catch{}}function C(e,t,i,a=null){let o=e?.grund===`inaktiv`,l=o?`<b>${s(n[`inaktiv.warteliste.titel`])}</b> ${s(n[`inaktiv.warteliste.zeile`]({punkte:c(a??0)}))} ${s(n[`inaktiv.warteliste.weg`])}`:s(r(e,{monate:v(t)})?.titel??``),u=o?``:p(e,t,{punkte:a,nur:`mehr`});return`<section class="kt-rot" data-karte="rot" aria-label="${_.rotTitel(o)}">
      ${x(`erdbeere`)}
      <div class="kt-rot__text">
        <p class="kt-rot__satz">${l}</p>
        ${u}
        <a class="ms-knopf kt-knopf" href="${h}" data-karte-warteliste="${i}">${_.rotKnopf(o)}${m}</a>
        ${f(`rot`,_.rotRegel(v(t)),{knopf:_.knopf})}
      </div>
    </section>`}function w(t,{regeln:i=null,produkt:a=t?.letzter?.produkt??null,inaktiv:o=null,punkte:l=null}={}){let u=b(t);if(u===`rot`)return C(t,i,`heute`,l);if(u===`gelb`&&t.grund===`inaktiv`&&o?.stufe){let t={fehlt:o.fehlt,datum:o.bisAm?e(o.bisAm):``,punkte:c(l??0)};return`<p class="kt-gelb" data-karte="gelb" data-grund="inaktiv">${x(`gold`)}<span class="kt-gelb__satz"><b>${s(n[`inaktiv.gelb.titel`])}</b> ${s(n[`inaktiv.gelb.zeile`](t))}</span></p>`}let d=u===`gelb`?r(t,{monate:v(i),produkt:a}):null;return d?`<p class="kt-gelb" data-karte="gelb" data-grund="${s(t.grund??``)}">${x(`gold`)}<span class="kt-gelb__satz">${s(d.titel)}</span></p>`:``}function T(e,t,n){d(e,{ort:n});for(let r of e?.querySelectorAll?.(`[data-karte-warteliste]`)??[])r.dataset.gebunden||(r.dataset.gebunden=`1`,t?.tippbar?.(r,{art:`knopf`}),r.addEventListener(`click`,e=>{l(`waitlist_tapped`,{place:r.dataset.karteWarteliste||n}),t?.navigiere&&!(e.metaKey||e.ctrlKey||e.shiftKey)&&(e.preventDefault(),t.navigiere(`profil`,{ansicht:`karte`}))}));t?.motiv&&e?.querySelectorAll?.(`.kt-motiv[data-motiv]`).forEach(e=>t.motiv(e))}function E(e,t,n=null){b(t)===`gelb`&&e?.querySelector?.(`[data-karte="gelb"]`)&&S(t),T(e,n,`heute`)}function D(e,t,n=null){return p(e,t,{nur:n})}function O(n,{regeln:r=null,grund:i=!0}={}){if(b(n)!==`gelb`||!n.gelbAm)return``;let a=n.gelbAm??n.seit;return`<div class="kt-zeile" data-karte="gelb">
      ${x(`gold`)}
      <div class="kt-zeile__text">
        <p class="kt-zeile__satz">${_.gelbTests(a?t(a):``,n.gelbBis?e(n.gelbBis):``)}</p>
        ${i?D(n,r,i===`mehr`?`mehr`:null):``}
        ${f(`gelb`,_.gelbRegel(v(r)),{knopf:_.knopf})}
      </div>
    </div>`}function k(e,{regeln:t=null}={}){if(b(e)!==`rot`)return``;let n=e?.grund===`inaktiv`;return`<section class="r-tests-zone kt-warteliste" data-karte="rot" data-r-ziel="warteliste" aria-labelledby="kt-warteliste-titel">
      <div class="kt-warteliste__kopf">
        ${x(`erdbeere`)}
        <div>
          <h2 class="ms-gruppe kt-warteliste__titel" id="kt-warteliste-titel">${_.rotTitel(n)}</h2>
        </div>
      </div>
      ${n?``:p(e,t,{folge:!1,klasse:`kt-warteliste__satz`})}
      <h3 class="kt-warteliste__zaehlt">${_.rotZaehlt}</h3>
      <p class="kt-warteliste__satz">${n?_.rotZaehltSatz:s(a(e))}</p>
      <a class="ms-knopf kt-knopf" href="${h}" data-karte-warteliste="tests">${_.rotKnopf(n)}${m}</a>
      ${f(`rot`,_.rotRegel(v(t)),{knopf:_.knopf})}
    </section>`}function A(e,t){T(e,t,`tests`)}function j(t){let n=b(t);return n===`rot`?_.rotProfil(t?.grund===`inaktiv`,y(t)):n===`gelb`?_.gelbProfil(t.gelbBis?e(t.gelbBis):``):_.keine}function M(r,{regeln:o=null}={}){let c=b(r);if(c===`keine`)return`<p class="kt-zeile__satz" data-karte="keine">${_.keine}</p>`;if(c===`gelb`){let n=r.gelbAm??r.seit;return`<div class="kt-zeile" data-karte="gelb">
      ${x(`gold`)}
      <div class="kt-zeile__text">
        <p class="kt-zeile__satz">${n?_.gelbTests(t(n),r.gelbBis?e(r.gelbBis):``):_.gelbProfil(r.gelbBis?e(r.gelbBis):``)}</p>
        ${D(r,o)}
        ${f(`gelb`,_.gelbRegel(v(o)),{knopf:_.knopf})}
      </div>
    </div>`}let l=r?.grund===`inaktiv`;return`<section class="kt-warteliste" data-karte="rot" data-r-ziel="warteliste" aria-labelledby="kt-profil-rot">
      <div class="kt-warteliste__kopf">
        ${x(`erdbeere`)}
        <div><h3 class="ms-gruppe kt-warteliste__titel" id="kt-profil-rot">${_.rotTitel(l)}</h3></div>
      </div>
      ${l?`<p class="kt-warteliste__satz">${s(n[`inaktiv.warteliste.weg`])}</p>`:p(r,o,{folge:!1,klasse:`kt-warteliste__satz`})}
      <h3 class="kt-warteliste__zaehlt">${_.rotZaehlt}</h3>
      <p class="kt-warteliste__satz">${l?_.rotZaehltSatz:s(`${a(r)} ${i}`)}</p>
      ${f(`rot`,_.rotRegel(v(o)),{knopf:_.knopf})}
    </section>`}function N(e,t){T(e,t,`profil`)}export{O as a,N as c,j as i,A as l,w as n,b as o,M as r,E as s,_ as t,k as u};