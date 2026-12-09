import{a as e,n as t,t as n}from"./teile-C-cgEVwS.js";import{t as r}from"./begriffe-DJFvY_mk.js";import{c as i}from"./survey-BNdFpQhE.js";var a=null,o=null;async function s(){if(!a||!o)return;let s=await Promise.resolve().then(()=>o.api.hole(`profil`)).catch(()=>null);if(!a)return;let c=o.regeln,l=s?.themen??[];a.innerHTML=`<div class="ms-blatt-vorgang">
      <section class="ms-blatt-vorgang__teil" aria-labelledby="bv-pr-so">
        <h2 class="ms-gruppe" id="bv-pr-so">So geht es</h2>
        <p>Je Thema eine kurze Frage über dich. Mit vollem Profil passen Tests besser zu dir, und es gibt ${c.profilKomplett} Punkte, einmal, außerhalb des Tageslimits. Bei allem Freiwilligen geht auch „Keine Angabe“.</p>
      </section>
      <section class="ms-blatt-vorgang__teil" aria-labelledby="bv-pr-themen">
        <h2 class="ms-gruppe" id="bv-pr-themen">${s?.beantwortet??0} von ${s?.gesamt??l.length} Themen</h2>
        <ul class="ms-blatt-vorgang__themen">${l.map(n=>{let r=n.veraltet?`alt`:n.beantwortet?`da`:`offen`,i=n.veraltet?`Ein Jahr alt`:n.beantwortet?`Steht`:`Offen`;return`<li class="ms-blatt-vorgang__thema ist-${r}"><span class="ms-blatt-vorgang__haken" aria-hidden="true">${n.beantwortet?t:``}</span><span>${e(n.thema??n.titel??n.id)}</span><span class="ms-blatt-vorgang__fein">${i}</span></li>`}).join(``)}</ul>
      </section>
      <div class="ms-blatt-vorgang__zug">
        <button type="button" class="ms-knopf" data-bv-los>${s?.komplett?`Antworten ansehen`:s?.beantwortet?r.verben.themaNaechstes:r.verben.themaErstes}${n}</button>
      </div>
    </div>`;let u=a.querySelector(`[data-bv-los]`);u.addEventListener(`click`,()=>{window.__mein?.blaetter?.zu?.({still:!0}),i(`profil`,{von:u})})}document.addEventListener(`b2b:blatt`,e=>e.detail?.id===`vorgang-profil`&&e.detail.offen&&s());var c={titel:`Dein Profil`,async rendere(e,t){a=e,o=t,await s()},zu(){}};export{c as default};