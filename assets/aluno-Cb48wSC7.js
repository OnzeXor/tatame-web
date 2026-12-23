import{A as e,C as t,I as n,L as r,R as i,a,b as o,f as s,i as c,j as l,k as u,p as d,x as f}from"./config-D6jUpON9.js";/* empty css              */import{o as p}from"./ui-CuBkU_iA.js";var m=(e,t=``)=>`<span class="ms ${t}">${e}</span>`,h=document.getElementById(`cv`),g=(new URLSearchParams(location.search).get(`c`)||``).toLowerCase(),_=[`jan`,`fev`,`mar`,`abr`,`mai`,`jun`,`jul`,`ago`,`set`,`out`,`nov`,`dez`];function v(e,t){h.innerHTML=`<main class="cv-wrap"><div class="card cv-card center">${m(`error`)}<h1>${o(e)}</h1><p class="muted">${o(t)}</p></div></main>`}async function y(){if(!/^[0-9a-f]{32}$/.test(g))return v(`Link incompleto`,`Peça o link de novo para o seu professor.`);let y;try{let e=await fetch(`${a}/rest/v1/rpc/portal_aluno`,{method:`POST`,headers:{"Content-Type":`application/json`,apikey:c,Authorization:`Bearer ${c}`},body:JSON.stringify({p_codigo:g})});if(y=await e.json(),!e.ok)throw Error(y?.message)}catch{return v(`Sem conexão`,`Confira a internet e abra o link de novo.`)}if(!y)return v(`Link não encontrado`,`Este link não está mais valendo. Peça o link novo para o seu professor.`);i(y.academia.modalidade);let b=s(y.faixa),x=u(y.faixa),S=y.graus>=x,C=Math.min(1,y.aulas_no_grau/y.aulas_por_grau),w=Math.max(0,y.aulas_por_grau-y.aulas_no_grau),T=(()=>{let e=r(),t=[];for(let n=5;n>=0;n--){let r=new Date(+e.slice(0,4),e.slice(5,7)-1-n,1),i=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,`0`)}`;t.push({k:i,n:y.por_mes.find(e=>e.mes===i)?.aulas||0,l:_[r.getMonth()]})}return t})(),E=Math.max(1,...T.map(e=>e.n));document.title=`${f(l(y.nome))} · ${y.academia.nome}`,h.innerHTML=`<main class="cv-wrap al-wrap">
    <header class="cv-head">
      ${y.academia.foto_url?`<img src="${o(y.academia.foto_url)}" alt="" class="cv-foto">`:``}
      <p class="cv-kicker">${m(`sports_martial_arts`)}${o(y.academia.nome)}</p>
      <h1>${o(l(y.nome))}</h1>
    </header>
    <section class="card cv-card al-faixa">
      ${p(y.faixa,y.graus,`lg`)}
      <b>Faixa ${o(b.label.toLowerCase())}${n(y.graus,y.faixa)?` · `+n(y.graus,y.faixa):``}</b>
      <small class="muted">${y.inicio_faixa?`Na faixa há ${o(t(e(y.inicio_faixa,r())))}`:``}${y.ultimo_grau?` · último grau em ${d(y.ultimo_grau)}`:``}</small>
    </section>
    ${y.faixa===`PRETA`||y.mostrar_prontos===!1?``:`<section class="card cv-card al-prog">
      <div class="al-prog-t"><b>${S?`Rumo à próxima faixa`:`Rumo ao ${n(y.graus+1,y.faixa)}`}</b><span>${y.aulas_no_grau}/${y.aulas_por_grau} aulas</span></div>
      <div class="evo-bar big"><i style="width:${Math.round(C*100)}%"></i></div>
      <p class="muted small">${w?`Faltam <b>${w}</b> aula${w===1?``:`s`}. ${S?`Depois disso, a troca de faixa é com o professor.`:`A graduação é sempre decisão do professor.`}`:`Você já fez as aulas! Agora é com o professor. ${m(`military_tech`,`gold`)}`}</p>
    </section>`}
    <section class="al-kpis">
      <div class="card"><b>${y.aulas_total}</b><small>aulas no total</small></div>
      <div class="card"><b>${T[5].n}</b><small>aulas este mês</small></div>
      <div class="card"><b>${y.ultimo_treino?d(y.ultimo_treino).slice(0,5):`—`}</b><small>último treino</small></div>
    </section>
    <section class="card cv-card">
      <h2 class="al-h">${m(`bar_chart`)}Treinos por mês</h2>
      <div class="al-meses">${T.map(e=>`<div><i style="height:${e.n/E*100}%"></i><b>${e.n}</b><small>${e.l}</small></div>`).join(``)}</div>
    </section>
    ${y.graduacoes.length?`<section class="card cv-card"><h2 class="al-h">${m(`history`)}Graduações</h2><div class="list hist">${y.graduacoes.map(e=>`<div class="li">${m(e.tipo===`faixa`?`upgrade`:`military_tech`,`f gold`)}<div class="grow"><b>${e.tipo===`faixa`?`Faixa`:`Grau`}: ${o(l(e.para||``))}</b><small>${d(e.data)}</small></div></div>`).join(``)}</div></section>`:``}
    <p class="muted small center al-pe">Acompanhamento pela ${o(y.academia.nome)} · <a href="./">Graduo</a></p>
  </main>`}y();