import{i as e,r as t}from"./zeit-CvdZvdvi.js";import"./zeit-DpwtZl4T.js";import{t as n}from"./inaktivitaet-BsfOIhUy.js";import{a as r,n as i,r as a,t as o}from"./karten-texte-V1spwKZq.js";import{a as s,p as c}from"./teile-C-cgEVwS.js";import{s as l}from"./tracking-KZFHwU9N.js";import{t as u}from"./sperre-CMcJ50DW.js";import{i as d,o as f}from"./schaufenster-D557QALL.js";import{n as p,t as m}from"./regel-CKINz6E7.js";function h(e,t,{produkt:n=null,punkte:i=null,nur:o=null,folge:l=!0,klasse:u=`kt-mehr`,daten:d=`data-karte-ursache`}={}){let f=r(e,{monate:b(t),produkt:n});if(!f)return``;let p=[o===`mehr`?``:`<b>${s(f.titel)}</b>`,s(f.mehr.join(` `))].filter(Boolean).join(` `),m=l?a(e,{punkte:i==null?null:c(i)}):``;return`${p?`<p class="${u}" ${d}>${p}</p>`:``}${m?`<p class="${u}" data-karte-folge>${s(m)}</p>`:``}`}var g=`<svg class="kt-pfeil" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5.5 3.5 10 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,_=`?raum=profil&ansicht=karte`,v=`ms-karte-gelb-gesehen`,y={gelbTests:(e,t)=>`Gelbe Karte seit ${e} · gilt&nbsp;bis&nbsp;${t}`,gelbTitel:`Gelbe Karte`,gelbZeit:(e,t)=>[e?`seit ${e}`:``,t?`gilt&nbsp;bis&nbsp;${t}`:``].filter(Boolean).join(` · `),rotZeit:e=>e?`bis&nbsp;${e}`:``,gelbProfil:e=>e?`Gelbe Karte · gilt bis ${e}`:`Gelbe Karte`,rotProfil:(e,t)=>e?u.inaktiv:t?`Rote Karte · bis ${t}`:`Rote Karte`,keine:`Du hast keine Karte.`,profilTitel:`Deine Karte`,knopf:`So zählt es`,rotKnopf:e=>e?`Zur Warteliste`:`Deine Karte`,rotTitel:e=>e?u.inaktiv:u.rot,rotZaehlt:`Was jetzt zählt`,rotZaehltSatz:`Games spielst du weiter, mit Punkten und Stars. Deine Punkte bleiben.`,gelbRegel:o.gelb,rotRegel:o.rot},b=e=>e?.karteRotMonate??6,x=t=>t?.rotBis?e(t.rotBis):``;function S(e){return e?.rot||e?.warteliste?.aktiv?`rot`:e?.gelb?`gelb`:`keine`}var C=e=>`<span class="kt-motiv" data-motiv="karte" data-farbe="${e}" aria-hidden="true"></span>`,w=e=>e?.letzter?.kampagneId??(e?.gruende??[]).filter(e=>e.grund===`test`).at(-1)?.kampagneId??null;function T(e,{produktHtml:t=null}={}){let n=S(e),r=n===`rot`?`erdbeere`:`gold`,i=t;if(i==null){let t=n===`gelb`&&e?.grund===`test`?f(w(e)):null;i=t?d(t,{lazy:!1}):``}return`<span class="kt-zeichen${i?` kt-zeichen--produkt`:``}" data-farbe="${r}" aria-hidden="true">${C(r)}${i?`<span class="kt-zeichen__produkt">${i}</span>`:``}</span>`}function E(n,r,{ebene:i=`h3`,id:a=`kt-gelb-titel`}={}){let o=n.gelbAm??n.seit,s=y.gelbZeit(o?t(o):``,n.gelbBis?e(n.gelbBis):``);return`<section class="kt-warteliste kt-zone" data-karte="gelb" aria-labelledby="${a}">
      <div class="kt-warteliste__kopf">
        ${T(n)}
        <div>
          <${i} class="ms-gruppe kt-warteliste__titel" id="${a}">${y.gelbTitel}</${i}>
          ${s?`<p class="kt-zone__zeit">${s}</p>`:``}
        </div>
      </div>
      ${h(n,r,{klasse:`kt-warteliste__satz`})}
      ${m(`gelb`,y.gelbRegel(b(r)),{knopf:y.knopf})}
    </section>`}function D(e){try{e?.gelbAm&&localStorage.setItem(v,e.gelbAm)}catch{}}function O(e,t,i,a=null){let o=e?.grund===`inaktiv`,l=o?`<b>${s(n[`inaktiv.warteliste.titel`])}</b> ${s(n[`inaktiv.warteliste.zeile`]({punkte:c(a??0)}))} ${s(n[`inaktiv.warteliste.weg`])}`:s(r(e,{monate:b(t)})?.titel??``),u=o?``:h(e,t,{punkte:a,nur:`mehr`});return`<section class="kt-rot" data-karte="rot" aria-label="${y.rotTitel(o)}">
      ${C(`erdbeere`)}
      <div class="kt-rot__text">
        <p class="kt-rot__satz">${l}</p>
        ${u}
        <a class="ms-knopf kt-knopf" href="${_}" data-karte-warteliste="${i}">${y.rotKnopf(o)}${g}</a>
        ${m(`rot`,y.rotRegel(b(t)),{knopf:y.knopf})}
      </div>
    </section>`}function k(t,{regeln:i=null,produkt:a=t?.letzter?.produkt??null,inaktiv:o=null,punkte:l=null}={}){let u=S(t);if(u===`rot`)return O(t,i,`heute`,l);if(u===`gelb`&&t.grund===`inaktiv`&&o?.stufe){let t={fehlt:o.fehlt,datum:o.bisAm?e(o.bisAm):``,punkte:c(l??0)};return`<p class="kt-gelb" data-karte="gelb" data-grund="inaktiv">${C(`gold`)}<span class="kt-gelb__satz"><b>${s(n[`inaktiv.gelb.titel`])}</b> ${s(n[`inaktiv.gelb.zeile`](t))}</span></p>`}let d=u===`gelb`?r(t,{monate:b(i),produkt:a}):null;return d?`<p class="kt-gelb" data-karte="gelb" data-grund="${s(t.grund??``)}">${C(`gold`)}<span class="kt-gelb__satz">${s(d.titel)}</span></p>`:``}function A(e,t,n){p(e,{ort:n});for(let r of e?.querySelectorAll?.(`[data-karte-warteliste]`)??[])r.dataset.gebunden||(r.dataset.gebunden=`1`,t?.tippbar?.(r,{art:`knopf`}),r.addEventListener(`click`,e=>{l(`waitlist_tapped`,{place:r.dataset.karteWarteliste||n}),t?.navigiere&&!(e.metaKey||e.ctrlKey||e.shiftKey)&&(e.preventDefault(),t.navigiere(`profil`,{ansicht:`karte`}))}));t?.motiv&&e?.querySelectorAll?.(`.kt-motiv[data-motiv]`).forEach(e=>t.motiv(e))}function j(e,t,n=null){S(t)===`gelb`&&e?.querySelector?.(`[data-karte="gelb"]`)&&D(t),A(e,n,`heute`)}function M(e,t,n=null){return h(e,t,{nur:n})}function N(n,{regeln:r=null,grund:i=!0}={}){if(S(n)!==`gelb`||!n.gelbAm)return``;if(i!==`mehr`)return E(n,r,{ebene:`h3`,id:`kt-gelb-tests`});let a=n.gelbAm??n.seit;return`<div class="kt-zeile" data-karte="gelb">
      ${C(`gold`)}
      <div class="kt-zeile__text">
        <p class="kt-zeile__satz">${y.gelbTests(a?t(a):``,n.gelbBis?e(n.gelbBis):``)}</p>
        ${i?M(n,r,i===`mehr`?`mehr`:null):``}
        ${m(`gelb`,y.gelbRegel(b(r)),{knopf:y.knopf})}
      </div>
    </div>`}function P(e,{regeln:t=null}={}){if(S(e)!==`rot`)return``;let n=e?.grund===`inaktiv`;return`<section class="r-tests-zone kt-warteliste" data-karte="rot" data-r-ziel="warteliste" aria-labelledby="kt-warteliste-titel">
      <div class="kt-warteliste__kopf">
        ${C(`erdbeere`)}
        <div>
          <h2 class="ms-gruppe kt-warteliste__titel" id="kt-warteliste-titel">${y.rotTitel(n)}</h2>
          ${!n&&x(e)?`<p class="kt-zone__zeit">${y.rotZeit(x(e))}</p>`:``}
        </div>
      </div>
      ${n?``:h(e,t,{folge:!1,klasse:`kt-warteliste__satz`})}
      <h3 class="kt-warteliste__zaehlt">${y.rotZaehlt}</h3>
      <p class="kt-warteliste__satz">${n?y.rotZaehltSatz:s(a(e))}</p>
      <a class="ms-knopf kt-knopf" href="${_}" data-karte-warteliste="tests">${y.rotKnopf(n)}${g}</a>
      ${m(`rot`,y.rotRegel(b(t)),{knopf:y.knopf})}
    </section>`}function F(e,t){A(e,t,`tests`)}function I(t){let n=S(t);return n===`rot`?y.rotProfil(t?.grund===`inaktiv`,x(t)):n===`gelb`?y.gelbProfil(t.gelbBis?e(t.gelbBis):``):y.keine}function L(e,{regeln:t=null}={}){let r=S(e);if(r===`keine`)return`<p class="kt-zeile__satz" data-karte="keine">${y.keine}</p>`;if(r===`gelb`)return E(e,t,{ebene:`h3`,id:`kt-profil-gelb`});let o=e?.grund===`inaktiv`;return`<section class="kt-warteliste" data-karte="rot" data-r-ziel="warteliste" aria-labelledby="kt-profil-rot">
      <div class="kt-warteliste__kopf">
        ${C(`erdbeere`)}
        <div><h3 class="ms-gruppe kt-warteliste__titel" id="kt-profil-rot">${y.rotTitel(o)}</h3>${!o&&x(e)?`<p class="kt-zone__zeit">${y.rotZeit(x(e))}</p>`:``}</div>
      </div>
      ${o?`<p class="kt-warteliste__satz">${s(n[`inaktiv.warteliste.weg`])}</p>`:h(e,t,{folge:!1,klasse:`kt-warteliste__satz`})}
      <h3 class="kt-warteliste__zaehlt">${y.rotZaehlt}</h3>
      <p class="kt-warteliste__satz">${o?y.rotZaehltSatz:s(`${a(e)} ${i}`)}</p>
      ${m(`rot`,y.rotRegel(b(t)),{knopf:y.knopf})}
    </section>`}function R(e,t){A(e,t,`profil`)}export{N as a,j as c,P as d,I as i,R as l,k as n,T as o,L as r,S as s,y as t,F as u};