import{l as e}from"./zeit-DpwtZl4T.js";import{c as t}from"./os-katalog-DXdkaqQ3.js";import{a as n,o as r,t as i}from"./teile-C-cgEVwS.js";import{i as a,r as o}from"./punkte-BB8xqh4k.js";import{t as s}from"./begriffe-D91aph3t.js";import{r as c}from"./themen-CfyLa64U.js";import{n as l,r as u}from"./woche-CMcex_He.js";import{c as d,i as f}from"./survey-C5q_Z8Yp.js";import{i as p}from"./ueberblick-PqfhmDfR.js";var m=[`keine`,`eine`,`zwei`,`drei`,`vier`,`fünf`,`sechs`,`sieben`,`acht`,`neun`,`zehn`,`elf`,`zwölf`],h=e=>m[e]??String(e),g=e=>h(e).replace(/^./,e=>e.toUpperCase()),_=null,v=null;async function y(){if(!_||!v)return;let[m,y,b,x]=await Promise.all([Promise.resolve().then(()=>v.api.hole(`konto/stand`)).catch(()=>null),f().catch(()=>null),Promise.resolve().then(()=>v.api.hole(`wochenchallenge`)).catch(()=>null),Promise.resolve().then(()=>v.api.hole(`buchungen?seite=1&proSeite=80`)).catch(()=>null)]);if(!_)return;let S=v.regeln,C=y?.tages?.neutral??{gegeben:0,fertig:!1},{wert:w,von:T}=p({L:y}).zaehler,E=``;if(y?.datum&&!C.fertig){let{fragen:e}=t(`neutral`,y.datum,{gesperrt:y.gesperrt,kampagnen:y.kampagnenAngebot}),r=e.find(e=>C.antworten?.[e.id]==null)??e[Math.min(w,e.length-1)];r&&(E=n(r.title))}let D=a(m?.heute??null,{arena:c(m)});_.innerHTML=`<div class="ms-blatt-vorgang">
      <section class="ms-blatt-vorgang__teil" aria-labelledby="bv-tf-so">
        <h2 class="ms-gruppe" id="bv-tf-so">So geht es</h2>
        <p>${g(T)} Fragen am Tag, jede bringt ${S.frage} Punkte. Es zählt, dass du antwortest, nicht was.</p>
      </section>
      <section class="ms-blatt-vorgang__teil" aria-labelledby="bv-tf-heute">
        <h2 class="ms-gruppe" id="bv-tf-heute">Heute</h2>
        <p class="ms-blatt-vorgang__stand">${r(w,T,{jetzt:!C.fertig,label:`${w} von ${T} Fragen heute`})}<span><b>${w}</b> von ${T} Fragen</span></p>
        ${E?`<p>Als Nächstes: <b>Frage ${w+1}</b>, ${E}</p>`:`<p>Für heute fertig. Morgen kommen ${h(T)} neue Fragen.</p>`}
        <p class="ms-blatt-vorgang__fein">Punkte heute: ${n(o.stand(D))}.</p>
      </section>
      ${b?`<section class="ms-blatt-vorgang__teil" aria-labelledby="bv-tf-woche">
        <h2 class="ms-gruppe" id="bv-tf-woche">Wochenchallenge</h2>
        ${l(u(b,x?.eintraege??[],e()),{titel:!1,tage:!1})}
      </section>`:``}
      <div class="ms-blatt-vorgang__zug">
        ${C.fertig?``:`<button type="button" class="ms-knopf" data-bv-los>${w?s.verben.weiter:s.verben.starten}${i}</button>`}
        <button type="button" class="ms-link ms-blatt-vorgang__link" data-bv-rewards>Zu Rewards</button>
      </div>
    </div>`;let O=_.querySelector(`[data-bv-los]`);O?.addEventListener(`click`,()=>{window.__mein?.blaetter?.zu?.({still:!0}),d(`tagesfragen`,{von:O})}),_.querySelector(`[data-bv-rewards]`)?.addEventListener(`click`,()=>{window.__mein?.blaetter?.zu?.({still:!0}),setTimeout(()=>v.navigiere(`rewards`,{}),60)})}document.addEventListener(`b2b:blatt`,e=>e.detail?.id===`vorgang-tagesfragen`&&e.detail.offen&&y());var b={titel:s.segmente.tagesfragen.wort,async rendere(e,t){_=e,v=t,await y()},zu(){}};export{b as default};