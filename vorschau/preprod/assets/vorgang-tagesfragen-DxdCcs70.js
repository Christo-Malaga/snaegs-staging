import{o as e}from"./os-katalog-UB2LWVzm.js";import{a as t,o as n,t as r}from"./teile-Djl7F_u3.js";import{i,r as a}from"./punkte-CehfdERc.js";import{t as o}from"./begriffe-Dt3JdEJt.js";import{r as s}from"./themen-C34BQCFZ.js";import{n as c,r as l}from"./woche-CquC7CA5.js";import{a as u,l as d}from"./survey-30g7d75k.js";import{i as f}from"./ueberblick-B90HFVnE.js";var p=[`keine`,`eine`,`zwei`,`drei`,`vier`,`fünf`,`sechs`,`sieben`,`acht`,`neun`,`zehn`,`elf`,`zwölf`],m=e=>p[e]??String(e),h=e=>m(e).replace(/^./,e=>e.toUpperCase()),g=null,_=null;async function v(){if(!g||!_)return;let[p,v,y,b]=await Promise.all([Promise.resolve().then(()=>_.api.hole(`konto/stand`)).catch(()=>null),u().catch(()=>null),Promise.resolve().then(()=>_.api.hole(`wochenchallenge`)).catch(()=>null),Promise.resolve().then(()=>_.api.hole(`buchungen?seite=1&proSeite=80`)).catch(()=>null)]);if(!g)return;let x=_.regeln,S=v?.tages?.neutral??{gegeben:0,fertig:!1},{wert:C,von:w}=f({L:v}).zaehler,T=``;if(v?.datum&&!S.fertig){let{fragen:n}=e(`neutral`,v.datum,{gesperrt:v.gesperrt,kampagnen:v.kampagnenAngebot}),r=n.find(e=>S.antworten?.[e.id]==null)??n[Math.min(C,n.length-1)];r&&(T=t(r.title))}let E=i(p?.heute??null,{arena:s(p)});g.innerHTML=`<div class="ms-blatt-vorgang">
      <section class="ms-blatt-vorgang__teil" aria-labelledby="bv-tf-so">
        <h2 class="ms-gruppe" id="bv-tf-so">So geht es</h2>
        <p>${h(w)} Fragen am Tag, jede bringt ${x.frage} Punkte. Es zählt, dass du antwortest, nicht was.</p>
      </section>
      <section class="ms-blatt-vorgang__teil" aria-labelledby="bv-tf-heute">
        <h2 class="ms-gruppe" id="bv-tf-heute">Heute</h2>
        <p class="ms-blatt-vorgang__stand">${n(C,w,{jetzt:!S.fertig,label:`${C} von ${w} Fragen heute`})}<span><b>${C}</b> von ${w} Fragen</span></p>
        ${T?`<p>Als Nächstes: <b>Frage ${C+1}</b>, ${T}</p>`:`<p>Für heute fertig. Morgen kommen ${m(w)} neue Fragen.</p>`}
        <p class="ms-blatt-vorgang__fein">Punkte heute: ${t(a.stand(E))}.</p>
      </section>
      ${y?`<section class="ms-blatt-vorgang__teil" aria-labelledby="bv-tf-woche">
        <h2 class="ms-gruppe" id="bv-tf-woche">Wochenchallenge</h2>
        ${c(l(y,b?.eintraege??[],new Date),{titel:!1,tage:!1})}
      </section>`:``}
      <div class="ms-blatt-vorgang__zug">
        ${S.fertig?``:`<button type="button" class="ms-knopf" data-bv-los>${C?o.verben.weiter:o.verben.starten}${r}</button>`}
        <button type="button" class="ms-link ms-blatt-vorgang__link" data-bv-rewards>Zu Rewards</button>
      </div>
    </div>`;let D=g.querySelector(`[data-bv-los]`);D?.addEventListener(`click`,()=>{window.__mein?.blaetter?.zu?.({still:!0}),d(`tagesfragen`,{von:D})}),g.querySelector(`[data-bv-rewards]`)?.addEventListener(`click`,()=>{window.__mein?.blaetter?.zu?.({still:!0}),setTimeout(()=>_.navigiere(`rewards`,{}),60)})}document.addEventListener(`b2b:blatt`,e=>e.detail?.id===`vorgang-tagesfragen`&&e.detail.offen&&v());var y={titel:o.segmente.tagesfragen.wort,async rendere(e,t){g=e,_=t,await v()},zu(){}};export{y as default};