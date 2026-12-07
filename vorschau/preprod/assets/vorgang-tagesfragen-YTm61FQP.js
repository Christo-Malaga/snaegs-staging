import{a as e}from"./os-katalog-z0i13e3W.js";import{a as t,o as n,t as r}from"./teile-Djl7F_u3.js";import{b as i}from"./zeit-DRP_CRxR.js";import{n as a,t as o}from"./punkte-B9aSl2bW.js";import{t as s}from"./begriffe-Dt3JdEJt.js";import{r as c}from"./themen-C34BQCFZ.js";import{a as l,l as u}from"./survey-Bg3nLQJh.js";import{i as d}from"./ueberblick-D44fLn1D.js";var f=e=>{let[t,n]=String(e??``).split(` `);return[t,n?i(n):``].filter(Boolean).join(` `)},p=[`keine`,`eine`,`zwei`,`drei`,`vier`,`fünf`,`sechs`,`sieben`,`acht`,`neun`,`zehn`,`elf`,`zwölf`],m=e=>p[e]??String(e),h=e=>m(e).replace(/^./,e=>e.toUpperCase()),g=null,_=null;async function v(){if(!g||!_)return;let[i,p,v]=await Promise.all([Promise.resolve().then(()=>_.api.hole(`konto/stand`)).catch(()=>null),l().catch(()=>null),Promise.resolve().then(()=>_.api.hole(`wochenchallenge`)).catch(()=>null)]);if(!g)return;let y=_.regeln,b=p?.tages?.neutral??{gegeben:0,fertig:!1},{wert:x,von:S}=d({L:p}).zaehler,C=``;if(p?.datum&&!b.fertig){let{fragen:n}=e(`neutral`,p.datum),r=n.find(e=>b.antworten?.[e.id]==null)??n[Math.min(x,n.length-1)];r&&(C=t(r.title))}let w=a(i?.heute??null,{arena:c(i)});g.innerHTML=`<div class="ms-blatt-vorgang">
      <section class="ms-blatt-vorgang__teil" aria-labelledby="bv-tf-so">
        <h2 class="ms-gruppe" id="bv-tf-so">So geht es</h2>
        <p>${h(S)} Fragen am Tag, jede bringt ${y.frage} Punkte. Es zählt, dass du antwortest, nicht was.</p>
      </section>
      <section class="ms-blatt-vorgang__teil" aria-labelledby="bv-tf-heute">
        <h2 class="ms-gruppe" id="bv-tf-heute">Heute</h2>
        <p class="ms-blatt-vorgang__stand">${n(x,S,{jetzt:!b.fertig,label:`${x} von ${S} Fragen heute`})}<span><b>${x}</b> von ${S} Fragen</span></p>
        ${C?`<p>Als Nächstes: <b>Frage ${x+1}</b>, ${C}</p>`:`<p>Für heute fertig. Morgen kommen ${m(S)} neue Fragen.</p>`}
        <p class="ms-blatt-vorgang__fein">Punkte heute: ${t(o.stand(w))}.</p>
      </section>
      ${v?`<section class="ms-blatt-vorgang__teil" aria-labelledby="bv-tf-woche">
        <h2 class="ms-gruppe" id="bv-tf-woche">Wochenchallenge</h2>
        <p class="ms-blatt-vorgang__stand">${n(Math.min(v.punkte??0,v.ziel??y.wochenZiel),v.ziel??y.wochenZiel,{jetzt:!v.qualifiziert,label:`${v.punkte??0} von ${v.ziel??y.wochenZiel} Punkten`})}<span>${v.qualifiziert?`Qualifiziert. Verlosung ${f(y.wochenVerlosung)}.`:`${v.punkte??0} von ${v.ziel??y.wochenZiel} Punkten, bis ${f(y.wochenEnde)}.`}</span></p>
      </section>`:``}
      <div class="ms-blatt-vorgang__zug">
        ${b.fertig?``:`<button type="button" class="ms-knopf" data-bv-los>${x?s.verben.weiter:s.verben.starten}${r}</button>`}
        <button type="button" class="ms-link ms-blatt-vorgang__link" data-bv-rewards>Zu Rewards</button>
      </div>
    </div>`;let T=g.querySelector(`[data-bv-los]`);T?.addEventListener(`click`,()=>{window.__mein?.blaetter?.zu?.({still:!0}),u(`tagesfragen`,{von:T})}),g.querySelector(`[data-bv-rewards]`)?.addEventListener(`click`,()=>{window.__mein?.blaetter?.zu?.({still:!0}),setTimeout(()=>_.navigiere(`rewards`,{}),60)})}document.addEventListener(`b2b:blatt`,e=>e.detail?.id===`vorgang-tagesfragen`&&e.detail.offen&&v());var y={titel:s.segmente.tagesfragen.wort,async rendere(e,t){g=e,_=t,await v()},zu(){}};export{y as default};