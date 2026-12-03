import{t as e}from"./begriffe-7Wn1fBuZ.js";import{r as t}from"./katalog-fragen-O8-BDHIO.js";import{a as n,o as r,t as i}from"./teile-DxMjpuJt.js";import{i as a,s as o}from"./survey-lVhKgV08.js";var s=[`keine`,`eine`,`zwei`,`drei`,`vier`,`fünf`,`sechs`,`sieben`,`acht`,`neun`,`zehn`,`elf`,`zwölf`],c=e=>s[e]??String(e),l=e=>c(e).replace(/^./,e=>e.toUpperCase()),u=null,d=null;async function f(){if(!u||!d)return;let[s,f,p]=await Promise.all([Promise.resolve().then(()=>d.api.hole(`konto/stand`)).catch(()=>null),a().catch(()=>null),Promise.resolve().then(()=>d.api.hole(`wochenchallenge`)).catch(()=>null)]);if(!u)return;let m=d.regeln,h=f?.tages?.neutral??{gegeben:0,fertig:!1},g=f?.fragenMax??m.fragenNebenLogin,_=Math.min(g,h.gegeben??0),v=``;if(f?.datum&&!h.fertig){let{fragen:e}=t(f.datum),r=e.find(e=>h.antworten?.[e.id]==null)??e[Math.min(_,e.length-1)];r&&(v=n(r.title))}let y=s?.heute?.punkte??{},b=y.limit??m.tageslimitZusammen;u.innerHTML=`<div class="ms-blatt-vorgang">
      <section class="ms-blatt-vorgang__teil" aria-labelledby="bv-tf-so">
        <h2 class="ms-gruppe" id="bv-tf-so">So geht es</h2>
        <p>${l(g)} Fragen am Tag, jede bringt ${m.frage} Punkte. Es zählt, dass du antwortest, nicht was.</p>
      </section>
      <section class="ms-blatt-vorgang__teil" aria-labelledby="bv-tf-heute">
        <h2 class="ms-gruppe" id="bv-tf-heute">Heute</h2>
        <p class="ms-blatt-vorgang__stand">${r(_,g,{jetzt:!h.fertig,label:`${_} von ${g} Fragen heute`})}<span><b>${_}</b> von ${g} Fragen</span></p>
        ${v?`<p>Als Nächstes: <b>Frage ${_+1}</b>, ${v}</p>`:`<p>Für heute fertig. Morgen kommen ${c(g)} neue Fragen.</p>`}
        <p class="ms-blatt-vorgang__fein">Punkte heute: <b>${y.heute??0}</b> von ${b}.</p>
      </section>
      ${p?`<section class="ms-blatt-vorgang__teil" aria-labelledby="bv-tf-woche">
        <h2 class="ms-gruppe" id="bv-tf-woche">Wochenchallenge</h2>
        <p class="ms-blatt-vorgang__stand">${r(Math.min(p.punkte??0,p.ziel??m.wochenZiel),p.ziel??m.wochenZiel,{jetzt:!p.qualifiziert,label:`${p.punkte??0} von ${p.ziel??m.wochenZiel} Punkten`})}<span>${p.qualifiziert?`Qualifiziert. Verlosung ${m.wochenVerlosung} Uhr.`:`${p.punkte??0} von ${p.ziel??m.wochenZiel} Punkten, bis ${m.wochenEnde} Uhr.`}</span></p>
      </section>`:``}
      <div class="ms-blatt-vorgang__zug">
        ${h.fertig?``:`<button type="button" class="ms-knopf" data-bv-los>${_?e.verben.weiter:e.verben.starten}${i}</button>`}
        <button type="button" class="ms-link ms-blatt-vorgang__link" data-bv-rewards>Zu Rewards</button>
      </div>
    </div>`;let x=u.querySelector(`[data-bv-los]`);x?.addEventListener(`click`,()=>{window.__mein?.blaetter?.zu?.({still:!0}),o(`tagesfragen`,{von:x})}),u.querySelector(`[data-bv-rewards]`)?.addEventListener(`click`,()=>{window.__mein?.blaetter?.zu?.({still:!0}),setTimeout(()=>d.navigiere(`rewards`,{}),60)})}document.addEventListener(`b2b:blatt`,e=>e.detail?.id===`vorgang-tagesfragen`&&e.detail.offen&&f());var p={titel:e.segmente.tagesfragen.wort,async rendere(e,t){u=e,d=t,await f()},zu(){}};export{p as default};