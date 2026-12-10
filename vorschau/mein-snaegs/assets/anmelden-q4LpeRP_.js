import{t as e}from"./snaegs-kopf-CuaM3Cyx.js";import{b as t}from"./zeit-QQajKvf5.js";import{a as n,l as r,o as i,u as a}from"./os-etappen-DmstsroB.js";import{r as o}from"./konto-C3wpGMzc.js";import{a as s}from"./teile-CW51Nxid.js";import{r as c}from"./texte-DCNZcxcw.js";import{a as l,i as u}from"./teile-BLDSs0L-.js";var d=c,f=[`mail`,`code`,`falsch`,`abgelaufen`,`u18`,`vorschau`,`neu`,`neu-u18`,`neu-land`,`neu-konto`,`neu-einwilligung`,`neu-gesendet`,`neu-voll`,`nummer`,`nummer-code`,`nummer-falsch`,`nummer-abgelaufen`,`nummer-vergeben`,`nummer-fortsetzen`,`nummer-ok`],p=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,m=document.documentElement,h=null,g=null,_=b(),v=``,y=null;function b(){return{schritt:`mail`,mail:``,fehler:``,hinweis:``,abgemeldet:!1,neu:x(),nr:{nummer:``,gueltigBis:null,fehler:``,sms:``}}}function x(){return{antworten:null,vorname:``,email:``,einwilligungen:null,fehler:``,feld:``,sendet:!1}}var S=e=>String(e??``).replace(/^\+49(\d{3})(\d+)$/,`+49 $1 $2`),C=(e,t)=>`<span class="ms-feld__fehler" id="${e}">${t?s(t):``}</span>`;function w(){let e=_.fehler===`mail`;return`<form class="r-an-form" data-an-mail novalidate>
    <label class="ms-feld${e?` ist-fehler`:``}">
      <span class="ms-feld__name">${d.mail}</span>
      <input name="mail" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" required value="${s(_.mail)}" aria-invalid="${e}" aria-describedby="r-an-mail-f r-an-18" />
      <span class="ms-feld__fehler" id="r-an-mail-f">${e?d.mailFalsch:``}</span>
    </label>
    <button type="submit" class="ms-knopf ms-knopf--breit">${d.codeSchicken}</button>
    <p class="r-an-fein" id="r-an-18">${d.ab18}</p>
  </form>
  <p class="r-an-fein r-an-neu">${d.neu} <button type="button" class="r-an-link" data-an-neu-hier>${d.neuLink}</button></p>`}function T(){let e={falsch:d.falsch,abgelaufen:d.abgelaufen,kurz:d.zuKurz}[_.fehler]??``;return`<span class="r-an-motiv" data-motiv="umschlag" aria-hidden="true"></span>
  <p class="r-an-satz">${d.code}</p>
  <form class="r-an-form" data-an-code novalidate>
    <label class="ms-feld r-an-code${e?` ist-fehler`:``}">
      <span class="ms-feld__name">${d.codeFeld}</span>
      <input name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="7" required aria-invalid="${!!e}" aria-describedby="r-an-code-f r-an-an" />
      <span class="ms-feld__fehler" id="r-an-code-f">${e}</span>
    </label>
    <button type="submit" class="ms-knopf ms-knopf--breit">${d.anmelden}</button>
  </form>
  <p class="r-an-fein" id="r-an-an">${s(d.geschickt(_.mail||`lena.beispiel@example.org`))}</p>
  <div class="r-an-knoepfe">
    <button type="button" class="ms-knopf ms-knopf--still" data-an-neu>${d.neuerCode}</button>
    <button type="button" class="r-an-link" data-an-zurueck>${d.andereMail}</button>
  </div>
  ${_.hinweis?`<p class="r-an-hinweis">${s(_.hinweis)}</p>`:``}`}function E({neu:e=!1}={}){return`<p class="r-an-gross" tabindex="-1">${d.u18}</p>
  <p class="r-an-satz">${e?d.u18Neu:d.u18Fein}</p>
  <div class="r-an-knoepfe"><a class="ms-knopf ms-knopf--still" href="/snaegs-staging/vorschau/mein-snaegs/site/wiki.html">${d.hilfe}</a><button type="button" class="r-an-link" data-an-zurueck>${e?d.zurAnmeldung:d.andereMail}</button></div>`}function D(){return`<p class="r-an-gross" tabindex="-1">${s(d.vorschau(v||`Lena`))}</p>
  <button type="button" class="ms-knopf ms-knopf--breit" data-an-weiter>${d.weiter}</button>`}function O(){return`${i(`anmeldung`,d.etappeAnmeldung)}
  <button type="button" class="r-an-link" data-an-zurueck>${d.schonDabei}</button>`}function k(){let e=_.neu,t=e.feld===`vorname`,n=e.feld===`email`;return`<p class="r-an-satz">${d.kontoSatz}</p>
  <form class="r-an-form" data-an-konto novalidate>
    <label class="ms-feld${t?` ist-fehler`:``}"><span class="ms-feld__name">${d.vorname}</span>
      <input name="vorname" type="text" autocomplete="given-name" autocapitalize="words" maxlength="40" value="${s(e.vorname)}" aria-invalid="${t}" aria-describedby="r-an-vorname-f" />
      ${C(`r-an-vorname-f`,t?e.fehler:``)}
    </label>
    <label class="ms-feld${n?` ist-fehler`:``}"><span class="ms-feld__name">${d.mail}</span>
      <input name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" value="${s(e.email)}" aria-invalid="${n}" aria-describedby="r-an-email-f" />
      ${C(`r-an-email-f`,n?e.fehler:``)}
    </label>
    <p class="r-an-fein">${d.recht(`<a class="ms-link" href="/snaegs-staging/vorschau/mein-snaegs/recht/agb.html">AGB</a>`,`<a class="ms-link" href="/snaegs-staging/vorschau/mein-snaegs/recht/datenschutz.html">Datenschutz</a>`)}</p>
    ${e.fehler&&!e.feld?`<p class="r-an-hinweis" role="alert">${s(e.fehler)}</p>`:``}
    <button type="submit" class="ms-knopf ms-knopf--breit">${d.weiter}</button>
  </form>
  <button type="button" class="r-an-link" data-an-zurueck>${d.abbrechen}</button>`}function A(){return _.neu.sendet?`<p class="r-an-satz" aria-busy="true">${d.sendet}</p>`:`<p class="r-an-satz">${d.einwilligungSatz}</p>
  ${i(`einwilligung`,d.etappeEinwilligung)}
  <p class="r-an-fein">${d.ewFein}</p>
  <button type="button" class="r-an-link" data-an-zurueck>${d.abbrechen}</button>`}function j(e,t,{knopf:n=d.zurAnmeldung}={}){return`<span class="r-an-motiv" data-motiv="umschlag" aria-hidden="true"></span>
  <p class="r-an-gross" tabindex="-1">${s(e)}</p>
  <p class="r-an-satz">${s(t)}</p>
  <button type="button" class="r-an-link" data-an-zurueck>${n}</button>`}function M(){let e=_.nr,t={format:d.nummerFormat,bremse:d.bremse}[e.fehler]??``,n=e.fehler===`nummer_vergeben`;return`<p class="r-an-satz">${d.nummerSatz}</p>
  <form class="r-an-form" data-an-nummer novalidate>
    <label class="ms-feld${t||n?` ist-fehler`:``}"><span class="ms-feld__name">${d.nummerFeld}</span>
      <input name="nummer" type="tel" inputmode="tel" autocomplete="tel" value="${s(e.nummer)}" aria-invalid="${!!(t||n)}" aria-describedby="r-an-nummer-f" />
      ${C(`r-an-nummer-f`,t||(n?d.nummerVergeben:``))}
    </label>
    ${n?`<p class="r-an-fein">${d.nummerVergebenFein} <a class="ms-link" href="?raum=profil&ansicht=hilfe">${d.hilfe}</a></p>`:``}
    <button type="submit" class="ms-knopf ms-knopf--breit">${d.codeSchicken}</button>
  </form>
  <button type="button" class="r-an-link" data-an-spaeter>${d.spaeter}</button>`}function N(){let e=_.nr,n={falsch:d.smsFalsch,abgelaufen:d.abgelaufen,kurz:d.zuKurz,bremse:d.bremse}[e.fehler]??``;return`<span class="r-an-motiv" data-motiv="handy" aria-hidden="true"></span>
  <p class="r-an-satz">${s(e.fortsetzen?d.fortsetzen(S(e.nummer)):`${d.smsUnterwegs(S(e.nummer))} ${d.smsGilt(t.smsCodeMinuten)}`)}</p>
  <form class="r-an-form" data-an-sms novalidate>
    <label class="ms-feld r-an-code${n?` ist-fehler`:``}">
      <span class="ms-feld__name">${d.smsFeld}</span>
      <input name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="7" required aria-invalid="${!!n}" aria-describedby="r-an-sms-f" />
      ${C(`r-an-sms-f`,n)}
    </label>
    <button type="submit" class="ms-knopf ms-knopf--breit">${d.bestaetigen}</button>
  </form>
  <div class="r-an-knoepfe">
    <button type="button" class="ms-knopf ms-knopf--still" data-an-sms-neu>${d.neuerCode}</button>
    <button type="button" class="r-an-link" data-an-andere-nummer>${d.andereNummer}</button>
  </div>
  ${_.hinweis?`<p class="r-an-hinweis">${s(_.hinweis)}</p>`:``}`}function P(){return`<span class="r-an-motiv" data-motiv="handy" aria-hidden="true"></span>
  <p class="r-an-gross" tabindex="-1">${d.nummerOk}</p>
  <p class="r-an-satz">${d.nummerOkFein}</p>
  <button type="button" class="ms-knopf ms-knopf--breit" data-an-spaeter>${d.weiter}</button>`}var F={mail:w,code:T,u18:()=>E(),vorschau:D,neu:O,"neu-u18":()=>E({neu:!0}),"neu-land":()=>j(d.land,d.landFein),"neu-konto":k,"neu-einwilligung":A,"neu-gesendet":()=>j(d.gesendetTitel,d.gesendet(_.neu.email||`jonas.muster@example.org`)),"neu-voll":()=>j(d.vollTitel,d.voll),nummer:M,"nummer-code":N,"nummer-ok":P},I=e=>e.startsWith(`neu`)?d.neuTitel:e.startsWith(`nummer`)?d.nummerTitel:d.titel;function L({fokus:e=!1}={}){if(!h)return;let t=[`falsch`,`abgelaufen`].includes(_.schritt)?`code`:_.schritt,n=h.querySelector(`[data-an-inhalt]`);n.innerHTML=(F[t]??w)(),n.dataset.schritt=t,h.querySelector(`.ms-titel`).textContent=I(t);for(let e of n.querySelectorAll(`[data-motiv]`))g.motiv?.(e);for(let e of n.querySelectorAll(`iframe[data-etappe]`))G(e);for(let e of n.querySelectorAll(`.ms-knopf`))g.tippbar?.(e,{art:`knopf`,vibration:!1});let r=h.querySelector(`[data-an-zustand]`);r&&(r.value=R()),h.querySelector(`[data-an-ab]`).hidden=!_.abgemeldet||t!==`mail`,z(),e&&(n.querySelector(`.ist-fehler input, .ist-fehler select`)??n.querySelector(`input:not([type=radio]):not([type=checkbox]), select`)??n.querySelector(`.r-an-gross`)??h.querySelector(`.ms-titel`))?.focus({preventScroll:!0})}function R(){return _.schritt===`code`&&[`falsch`,`abgelaufen`].includes(_.fehler)?_.fehler:_.schritt===`nummer-code`&&[`falsch`,`abgelaufen`].includes(_.nr.fehler)?`nummer-${_.nr.fehler}`:_.schritt===`nummer-code`&&_.nr.fortsetzen?`nummer-fortsetzen`:_.schritt===`nummer`&&_.nr.fehler===`nummer_vergeben`?`nummer-vergeben`:_.schritt}function z(){let e=h?.querySelector(`[data-an-sms-vorschau]`),t=h?.querySelector(`[data-an-mail-vorschau]`);if(!e)return;let n=_.schritt===`nummer-code`;e.hidden=!n,t&&(t.hidden=_.schritt.startsWith(`nummer`)||_.schritt.startsWith(`neu`)),n&&(e.textContent=d.vorschauSmsLeer,l(g,`vorschau/sms`).then(t=>{t?.code&&(e.textContent=d.vorschauSms(t.code))}))}function B(e){let t=h?.querySelector(`[data-an-ansage]`);t&&(t.textContent=e)}function V(e){return/^[0-9]{6}$/.test(e)?e===`000000`?`falsch`:e===`111111`?`abgelaufen`:``:`kurz`}function H(e){if(f.includes(e)){if(_.hinweis=``,e===`falsch`||e===`abgelaufen`)return void Object.assign(_,{schritt:`code`,fehler:e});if(e.startsWith(`nummer`)){let t={"nummer-falsch":`falsch`,"nummer-abgelaufen":`abgelaufen`,"nummer-vergeben":`nummer_vergeben`}[e]??``;_.nr={..._.nr,fehler:t,fortsetzen:e===`nummer-fortsetzen`},e===`nummer-vergeben`?_.nr.nummer=`0151 55555555`:e!==`nummer`&&!_.nr.nummer&&(_.nr.nummer=`+4915112345678`),Object.assign(_,{schritt:e===`nummer`||e===`nummer-vergeben`?`nummer`:e===`nummer-ok`?`nummer-ok`:`nummer-code`,fehler:``});return}e===`neu`&&(_.neu=x()),e===`neu-einwilligung`&&(_.neu.sendet=!1),Object.assign(_,{schritt:e,fehler:``}),_.neu.fehler=``,_.neu.feld=``}}function U(e,t){Object.assign(_.neu,{feld:e,fehler:t}),L({fokus:!0}),B(t)}function W(e){_.neu=x(),_.schritt=e===`unter18`?`neu-u18`:`neu-land`,L({fokus:!0}),B(e===`unter18`?d.u18:d.land)}function G(e){let t=e.dataset.etappe;r(e,t,{onAusstieg:e=>W(e),onFertig:e=>{if(t===`anmeldung`){_.neu.antworten=e,Object.assign(_.neu,{feld:``,fehler:``}),_.schritt=`neu-konto`,L({fokus:!0}),B(d.kontoSatz);return}t===`einwilligung`&&(_.neu.einwilligungen=n(e),K())}})}async function K(){let e=_.neu;e.sendet=!0,L();try{await g.api.sende(`registrierung`,{vorname:e.vorname,email:e.email,volljaehrig:!0,land:`DE`,antworten:e.antworten??{},einwilligungen:e.einwilligungen??{}}),_.schritt=`neu-gesendet`,L({fokus:!0}),B(d.gesendet(e.email))}catch(t){if(e.sendet=!1,t?.code===`voll`||t?.warteliste)Object.assign(_,{schritt:`neu-voll`});else if(t?.code===`unter_18`)Object.assign(_,{schritt:`neu-u18`});else if(t?.code===`land`)Object.assign(_,{schritt:`neu-land`});else if(t?.feld===`vorname`||t?.feld===`email`)return _.schritt=`neu-konto`,U(t.feld,t.feld===`email`?d.mailFalsch:d.vornameFehlt);else return _.schritt=`neu-konto`,U(``,u(t));L({fokus:!0}),B(h.querySelector(`.r-an-gross`)?.textContent??``)}}async function q(e){try{let t=await g.api.sende(`mitglied/telefon`,{nummer:e});_.nr={..._.nr,nummer:t?.nummer??e,gueltigBis:t?.gueltigBis??null,fehler:``,fortsetzen:!1};let n=await l(g,`mitglied`);return n?.telefon&&(_.nr.nummer=n.telefon),_.schritt=`nummer-code`,L({fokus:!0}),B(d.smsUnterwegs(S(_.nr.nummer))),!0}catch(t){let n=t?.code===`nummer_vergeben`||t?.code===`format`||t?.code===`bremse`?t.code:``;return n?(_.nr={..._.nr,nummer:e,fehler:n},_.schritt===`nummer-code`&&n===`bremse`?(L({fokus:!0}),B(d.bremse),!1):(_.schritt=`nummer`,L({fokus:!0}),B(n===`nummer_vergeben`?d.nummerVergeben:n===`bremse`?d.bremse:d.nummerFormat),!1)):(_.hinweis=u(t),L({fokus:!0}),B(_.hinweis),!1)}}async function J(e){if(!/^[0-9]{6}$/.test(e))return _.nr.fehler=`kurz`,L({fokus:!0}),B(d.zuKurz);try{await g.api.sende(`mitglied/telefon/bestaetigen`,{code:e}),_.nr.fehler=``,_.schritt=`nummer-ok`,L({fokus:!0}),B(d.nummerOk)}catch(e){_.nr.fehler=e?.code===`code_abgelaufen`?`abgelaufen`:e?.code===`code_falsch`?`falsch`:``,_.nr.fehler||(_.hinweis=u(e)),L({fokus:!0}),B(_.nr.fehler===`abgelaufen`?d.abgelaufen:_.nr.fehler===`falsch`?d.smsFalsch:_.hinweis)}}function Y(){g.navigiere(y&&y!==`abmelden`?y:`heute`,{},{ersetzen:!0})}var X={id:`anmelden`,titel:d.titel,rendere(t,n){h=t,g=n,h.classList.add(`r-an`),h.innerHTML=`<div class="r-an-blatt">
      <img class="r-an-marke" src="${e}" alt="SNÄGS" width="140" height="39" />
      <p class="r-an-ab" data-an-ab hidden>${d.abgemeldet}</p>
      <h1 class="ms-titel" tabindex="-1">${d.titel}</h1>
      <div class="r-an-inhalt" data-an-inhalt></div>
      <p class="ms-sr" role="status" aria-live="polite" data-an-ansage></p>
    </div>
    <footer class="r-an-vorschau">
      <label class="ms-feld"><span class="ms-feld__name">${d.vorschauZustand}</span>
        <select data-an-zustand>${f.map(e=>`<option value="${e}">${d.zustaende[e]}</option>`).join(``)}</select>
      </label>
      <p class="ms-beispiel" data-an-sms-vorschau hidden></p>
      <p class="ms-beispiel" data-an-mail-vorschau>${d.vorschauHinweis}</p>
    </footer>`;try{n.E?.ruhe?.(h)}catch{}h.addEventListener(`submit`,e=>{e.preventDefault();let t=e.target;if(t.matches(`[data-an-mail]`)){let e=String(t.elements.mail.value).trim();if(_.mail=e,!p.test(e)){_.fehler=`mail`,L({fokus:!0}),B(d.mailFalsch);return}Object.assign(_,{schritt:`code`,fehler:``,hinweis:``}),L({fokus:!0}),B(d.code);return}if(t.matches(`[data-an-code]`)){let e=V(String(t.elements.code.value).replace(/\D/g,``));if(e){Object.assign(_,{fehler:e,hinweis:``}),L({fokus:!0}),B({falsch:d.falsch,abgelaufen:d.abgelaufen,kurz:d.zuKurz}[e]);return}Object.assign(_,{schritt:`vorschau`,fehler:``}),L({fokus:!0}),B(d.vorschau(v||`Lena`));return}if(t.matches(`[data-an-konto]`)){let e=String(t.elements.vorname.value).trim(),n=String(t.elements.email.value).trim();if(Object.assign(_.neu,{vorname:e,email:n}),!e)return U(`vorname`,d.vornameFehlt);if(!p.test(n))return U(`email`,d.mailFalsch);Object.assign(_.neu,{feld:``,fehler:``,sendet:!1}),_.schritt=`neu-einwilligung`,L({fokus:!0}),B(d.einwilligungSatz);return}if(t.matches(`[data-an-nummer]`)){let e=String(t.elements.nummer.value).trim();if(_.nr.nummer=e,_.hinweis=``,!/\d{6,}/.test(e.replace(/\D/g,``)))return _.nr.fehler=`format`,L({fokus:!0}),B(d.nummerFormat);q(e);return}t.matches(`[data-an-sms]`)&&(_.hinweis=``,J(String(t.elements.code.value).replace(/\D/g,``)))}),h.addEventListener(`input`,e=>{let t=e.target;if(t.matches(`[data-an-code] input[name='code'], [data-an-sms] input[name='code']`)){let e=t.value.replace(/\D/g,``).slice(0,6);e!==t.value&&(t.value=e);let n=t.closest(`.ms-feld`);n.classList.contains(`ist-fehler`)&&(n.classList.remove(`ist-fehler`),t.setAttribute(`aria-invalid`,`false`)),e.length===6&&t.form.requestSubmit();return}let n=t.closest(`.ms-feld.ist-fehler`);n&&n.classList.remove(`ist-fehler`)}),h.addEventListener(`click`,e=>{let t=e.target;if(t.closest(`[data-an-neu]`)){Object.assign(_,{fehler:``,hinweis:d.neuerCodeDa}),L({fokus:!0}),B(d.neuerCodeDa);return}if(t.closest(`[data-an-neu-hier]`)){H(`neu`),L({fokus:!0});return}if(t.closest(`[data-an-zurueck]`)){a(`anmeldung`),a(`einwilligung`),Object.assign(_,{schritt:`mail`,fehler:``,hinweis:``,neu:x()}),L({fokus:!0});return}if(t.closest(`[data-an-sms-neu]`)){_.hinweis=``,q(_.nr.nummer).then(e=>e&&(_.hinweis=d.neuerCodeDa,L(),B(d.neuerCodeDa)));return}if(t.closest(`[data-an-andere-nummer]`)){Object.assign(_.nr,{fehler:``,fortsetzen:!1}),_.schritt=`nummer`,L({fokus:!0});return}if(t.closest(`[data-an-spaeter]`)){Y();return}t.closest(`[data-an-weiter]`)&&(_=b(),l(g,`mitglied`).then(async e=>{let t=!!e?.bereich&&!e.bereich.ersterBesuchAm;t&&await o((e,t)=>g.api.sende(e,t),e).catch(()=>null),g.navigiere(t?`start`:`heute`,{},{ersetzen:!0})}))}),h.querySelector(`[data-an-zustand]`).addEventListener(`change`,async e=>{let t=e.target.value;await g.api.sende(`vorschau/registrierung`,{voll:t===`neu-voll`}).catch(()=>null),H(t),L()})},zeige(e,t={}){g=e,m.classList.add(`r-anmelden-an`),document.dispatchEvent(new CustomEvent(`mein:klaegs`,{detail:{weg:!0}})),_.abgemeldet=t.von===`abmelden`,y=t.von??null,t.zustand&&H(t.zustand),L(),l(e,`mitglied`).then(e=>{v=e?.vorname??``,_.schritt===`vorschau`&&L(),t.zustand===`nummer`&&e&&(e.telefonBestaetigtAm?_.schritt=`nummer-ok`:e.telefon&&(_.schritt=`nummer-code`,_.nr={..._.nr,nummer:e.telefon,fortsetzen:!0,fehler:``}),L())})},verlasse(){m.classList.remove(`r-anmelden-an`),document.dispatchEvent(new CustomEvent(`mein:klaegs`,{detail:{weg:!1}}))}};export{X as default};