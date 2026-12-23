import{A as e,F as t,I as n,S as r,a as i,i as a,j as o,k as s,m as c,p as l,w as u,x as d}from"./config-BFdgLSvT.js";/* empty css              */import{o as f}from"./ui-Yus7o1xp.js";var p=(e,t=``)=>`<span class="ms ${t}">${e}</span>`,m=document.getElementById(`cv`),h=(new URLSearchParams(location.search).get(`c`)||``).toLowerCase(),g=[`jan`,`fev`,`mar`,`abr`,`mai`,`jun`,`jul`,`ago`,`set`,`out`,`nov`,`dez`];function _(e,t){m.innerHTML=`<main class="cv-wrap"><div class="card cv-card center">${p(`error`)}<h1>${d(e)}</h1><p class="muted">${d(t)}</p></div></main>`}async function v(){if(!/^[0-9a-f]{32}$/.test(h))return _(`Link incompleto`,`Peça o link de novo para o seu professor.`);let v;try{let e=await fetch(`${i}/rest/v1/rpc/portal_aluno`,{method:`POST`,headers:{"Content-Type":`application/json`,apikey:a,Authorization:`Bearer ${a}`},body:JSON.stringify({p_codigo:h})});if(v=await e.json(),!e.ok)throw Error(v?.message)}catch{return _(`Sem conexão`,`Confira a internet e abra o link de novo.`)}if(!v)return _(`Link não encontrado`,`Este link não está mais valendo. Peça o link novo para o seu professor.`);n(v.academia.modalidade);let y=l(v.faixa),b=s(v.faixa),x=v.graus>=b,S=Math.min(1,v.aulas_no_grau/v.aulas_por_grau),C=Math.max(0,v.aulas_por_grau-v.aulas_no_grau),w=(()=>{let e=t(),n=[];for(let t=5;t>=0;t--){let r=new Date(+e.slice(0,4),e.slice(5,7)-1-t,1),i=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,`0`)}`;n.push({k:i,n:v.por_mes.find(e=>e.mes===i)?.aulas||0,l:g[r.getMonth()]})}return n})(),T=Math.max(1,...w.map(e=>e.n));document.title=`${r(o(v.nome))} · ${v.academia.nome}`,m.innerHTML=`<main class="cv-wrap al-wrap">
    <header class="cv-head">
      ${v.academia.foto_url?`<img src="${d(v.academia.foto_url)}" alt="" class="cv-foto">`:``}
      <p class="cv-kicker">${p(`sports_martial_arts`)}${d(v.academia.nome)}</p>
      <h1>${d(o(v.nome))}</h1>
    </header>
    <section class="card cv-card al-faixa">
      ${f(v.faixa,v.graus,`lg`)}
      <b>Faixa ${d(y.label.toLowerCase())} · ${v.graus?v.graus+`º grau`:`sem grau`}</b>
      <small class="muted">${v.inicio_faixa?`Na faixa há ${d(u(e(v.inicio_faixa,t())))}`:``}${v.ultimo_grau?` · último grau em ${c(v.ultimo_grau)}`:``}</small>
    </section>
    ${v.faixa===`PRETA`||v.mostrar_prontos===!1?``:`<section class="card cv-card al-prog">
      <div class="al-prog-t"><b>${x?`Rumo à próxima faixa`:`Rumo ao ${v.graus+1}º grau`}</b><span>${v.aulas_no_grau}/${v.aulas_por_grau} aulas</span></div>
      <div class="evo-bar big"><i style="width:${Math.round(S*100)}%"></i></div>
      <p class="muted small">${C?`Faltam <b>${C}</b> aula${C===1?``:`s`}. ${x?`Depois disso, a troca de faixa é com o professor.`:`A graduação é sempre decisão do professor.`}`:`Você já fez as aulas! Agora é com o professor. ${p(`military_tech`,`gold`)}`}</p>
    </section>`}
    <section class="al-kpis">
      <div class="card"><b>${v.aulas_total}</b><small>aulas no total</small></div>
      <div class="card"><b>${w[5].n}</b><small>aulas este mês</small></div>
      <div class="card"><b>${v.ultimo_treino?c(v.ultimo_treino).slice(0,5):`—`}</b><small>último treino</small></div>
    </section>
    <section class="card cv-card">
      <h2 class="al-h">${p(`bar_chart`)}Treinos por mês</h2>
      <div class="al-meses">${w.map(e=>`<div><i style="height:${e.n/T*100}%"></i><b>${e.n}</b><small>${e.l}</small></div>`).join(``)}</div>
    </section>
    ${v.graduacoes.length?`<section class="card cv-card"><h2 class="al-h">${p(`history`)}Graduações</h2><div class="list hist">${v.graduacoes.map(e=>`<div class="li">${p(e.tipo===`faixa`?`upgrade`:`military_tech`,`f gold`)}<div class="grow"><b>${e.tipo===`faixa`?`Faixa`:`Grau`}: ${d(o(e.para||``))}</b><small>${c(e.data)}</small></div></div>`).join(``)}</div></section>`:``}
    <p class="muted small center al-pe">Acompanhamento pela ${d(v.academia.nome)} · <a href="./">Graduo</a></p>
  </main>`}v();