(() => {
  const members = ['P1','P2'];
  const colors = ['#127665','#7752aa'];
  const choices = {yes:'Lust', maybe:'Vielleicht', no:'Nein'};
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const valid = n => Number.isInteger(n) && n >= 1 && n <= 10;
  const styles = `
  .res{color:#153d37;--muted:#506f68;--hair:rgba(38,97,87,.12);--mint:#127665;--pad:clamp(18px,2.4vw,30px);display:grid;gap:20px;line-height:1.45;text-align:left;font-size:15px}
  .res *{box-sizing:border-box;min-width:0}
  .res h1,.res h2,.res h3,.res p{margin:0;color:inherit;line-height:1.18}
  .res h1{font-size:clamp(31px,4vw,45px);font-weight:680;letter-spacing:-.045em}
  .res h2{font-size:clamp(21px,2vw,25px);font-weight:660;letter-spacing:-.035em}
  .res h3{font-size:17px;font-weight:650;letter-spacing:-.018em}
  .res p{color:var(--muted);line-height:1.5;text-wrap:pretty}
  .res h1+p,.res h2+p,.res h3+p,.res .rhead+p{margin-top:7px}
  .res button{display:inline-flex;align-items:center;justify-content:center;gap:7px;font:inherit;letter-spacing:normal;color:inherit;background:none;border:0;text-align:center;cursor:pointer;min-height:36px;border-radius:12px;padding:7px 12px;font-size:14px;font-weight:570;transition:background .16s}
  .res button:focus-visible{outline:3px solid #22826c;outline-offset:3px}
  .res button:hover{background:#e2f1e9}
  .res .rfilled{background:linear-gradient(#1b846f,#0e6f5c);color:white;box-shadow:inset 0 1px 1px #ffffff42,0 3px 8px #2b74592b;border:1px solid #106951;padding:10px 14px;min-height:42px}
  .res .rfilled:hover{background:#0b6351}
  .res .redit{color:var(--mint);padding-inline:7px}
  .res .rprefs>section:only-child{grid-column:1/-1}
  .res .rgrid{display:grid;grid-template-columns:1.8fr 1fr;gap:20px}
  .res .rcard{border-radius:26px;background:linear-gradient(145deg,rgba(255,255,255,.92),rgba(247,252,249,.8));border:1px solid #ffffffdf;box-shadow:0 10px 32px #244f4010,0 1px 3px #244f4010,inset 0 0 0 1px #f7fffa6e;padding:var(--pad)}
  .res .rhead,.res .rflex{display:flex;align-items:center;gap:10px;justify-content:space-between;flex-wrap:wrap}
  .res .rcontrols{display:flex;align-items:center;gap:2px;box-shadow:inset 0 1px 2px #12281b0e;background:rgba(32,88,68,.08);padding:3px;border-radius:12px;flex-wrap:wrap}
  .res .rcontrols button{font-size:13px;border-radius:9px;padding:6px 11px;min-height:31px;color:#425e56}
  .res .rcontrols button[aria-pressed=true]{background:white;box-shadow:0 1px 5px #204a3524;color:#154338}
  .res .rlegend{display:inline-flex;align-items:center;gap:7px;font-size:14px;font-weight:610}
  .res .rlegend::before{content:'';flex:none;width:10px;height:10px;border-radius:50%;background:var(--who);box-shadow:inset 0 1px 2px #fff3}
  .res .rkey{justify-content:flex-start;gap:18px;margin:12px 0 18px;font-size:13px;color:var(--muted)}
  .res .rplot{margin-top:16px}
  .res .rplot strong{font-weight:600;letter-spacing:-.01em}
  .res .rline{width:calc(100% - 34px);position:relative;margin:0 17px;height:44px;font-variant-numeric:tabular-nums}
  .res .rline svg{width:100%;height:100%;display:block;overflow:visible}
  .res .rtick,.res .rmarker{position:absolute;top:50%;transform:translate(-50%,-50%);border-radius:100%;display:grid;place-items:center}
  .res .rtick{width:23px;height:23px;color:#53716a;background:#edf3f0;font-size:12px}
  .res .rmarker{z-index:1;width:30px;height:30px;background:var(--who);color:white;box-shadow:inset 0 1px 2px #fff3,0 0 0 2px white,0 2px 6px #19372940;font-size:14px;font-weight:670}
  .res .rdual{background:linear-gradient(90deg,#127665 50%,#7752aa 50%)}
  .res .rnote{background:#e6f3eb;border-radius:16px;padding:15px 17px;font-size:14px;line-height:1.5;color:#26564a;margin-top:16px}
  .res .rnote strong{display:block;color:#16483c;margin-bottom:4px}
  .res .rprogress{background:radial-gradient(ellipse at 30% 28%,#beeddb84,transparent 58%),linear-gradient(145deg,#f8fffbec,#f7f5ffdc);display:flex;flex-direction:column}
  .res .rrings{margin:auto;display:block;width:clamp(160px,17vw,208px);height:auto;overflow:visible}
  .res .rprogress .rflex{margin-top:3px;border-top:1px solid var(--hair);padding:8px 0}
  .res .rprogress .rfilled{width:100%;margin-top:10px}
  .res .rsmall{font-size:13px;color:var(--muted)}
  .res .rmatrix{width:100%;border-collapse:collapse;line-height:1.4;margin-top:16px;font-size:14px}
  .res .rmatrix th,.res .rmatrix td{padding:10px 0;border-bottom:1px solid var(--hair);font-weight:510;text-align:left}
  .res .rmatrix td,.res .rmatrix thead th:not(:first-child){width:17%;text-align:center}
  .res .rmatrix tbody tr:last-child>*{border-bottom:0}
  .res .rchoice{display:inline-block;min-width:78px;border-radius:14px;padding:4px 8px;font-size:13px;font-weight:580}
  .res .ryes{color:#096450;background:#daf4e7}
  .res .rmaybe{color:#775128;background:#fff0d6}
  .res .rno{color:#694660;background:#f6e8f0}
  .res .rprefs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
  .res .rpair{padding:12px 0 0;margin-top:12px;overflow-wrap:anywhere;border-top:1px solid var(--hair)}
  .res .rcard>p.rnote{background:none;border-radius:0;padding:0;font-size:14px;color:var(--muted)}
  .res .rpair p{white-space:pre-wrap;margin:6px 0 0;color:#25443e}
  .res .rdreams{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
  .res .rempty{padding:20px 0 8px}
  @media(max-width:850px){
   .res .rgrid{grid-template-columns:1fr}
   .res .rprogress{display:grid;grid-template-columns:2fr 3fr;gap:8px 20px;align-items:center}
   .res .rprogress h2,.res .rprogress>p{grid-column:1/-1;margin:0}
   .res .rrings{grid-row:3/6;grid-column:1;width:min(180px,100%)}
   .res .rprogress .rflex{grid-column:2}
  }
  @media(max-width:620px){
   .res,.res .rgrid,.res .rprefs{gap:14px}
   .res .rprefs,.res .rdreams{grid-template-columns:1fr}
   .res .rprogress{gap:9px}
   .res .rprogress .rflex{gap:0;align-items:baseline}
   .res .rprogress .rfilled{grid-column:1/-1;margin:0}
   .res .rprogress .rrings{grid-row:3/5}
   .res .rmarker{width:24px;height:24px;font-size:12px;box-shadow:0 0 0 1px white}
   .res .rline{width:calc(100% - 24px);margin:0 12px}
   .res .rtick{width:20px;height:20px;font-size:11px}
   .res .rmatrix{font-size:13px}
   .res .rmatrix th:first-child{padding-right:7px}
   .res .rmatrix td{padding-left:3px}
   .res .rchoice{min-width:54px;padding-inline:5px;font-size:12px}
   .res .rcontrols button{padding-inline:8px}
   .res .rkey{gap:9px}
   .res .rdreams{gap:0}
  }
  `;
  const legend = i => `<span class="rlegend" style="--who:${colors[i]}">${window.label(members[i])}</span>`;
  const controls = (name,labels,active) => `<div class="rcontrols" role="group" aria-label="${name==='mode'?'Darstellung':'Experimente filtern'}">${labels.map((label,j)=>`<button data-${name}="${j}" aria-pressed="${j===active}">${label}</button>`).join('')}</div>`;
  function line(a,b,mode) {
    const paired = valid(a) && valid(b);
    const diff = mode && paired ? Math.abs(a-b) : null;
    const pos = n => valid(n) ? (n-1)*100/9 : 0;
    const left = mode ? 0 : paired ? Math.min(pos(a),pos(b)) : 0;
    const right = mode ? diff*100/9 : paired ? Math.max(pos(a),pos(b)) : 0;
    const color = a>b ? colors[0] : b>a ? colors[1] : '#335f59';
    const mark = (value,at,who,both=false)=>`<span class="rmarker ${both?'rdual':''}" style="left:${at}%;--who:${who}">${value}</span>`;
    const alt = `P1: ${valid(a)?a:'offen'}, P2: ${valid(b)?b:'offen'}${diff!==null?', Unterschied: '+diff:''}`;
    return `<div class="rline" role="img" aria-label="${alt}">
      <svg viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 22 H100" stroke="#dfebe5" stroke-width="3"/>
        <path d="M${left} 22 H${right}" stroke="${mode?color:'#93bdb3'}" stroke-width="5"/>
      </svg>
      ${Array.from({length:10},(_,i)=>`<span class="rtick" style="left:${i*100/9}%">${mode?i:i+1}</span>`).join('')}
      ${mode ? (paired ? mark(diff,right,color):'') : a===b && paired ? mark(a,pos(a),colors[0],true) : [a,b].map((n,i)=>valid(n)? mark(n,pos(n),colors[i]):'').join('')}
    </div>`;
  }
  const formatList = names => names.length<2 ? names.join('') : names.slice(0,-1).join(', ')+' und '+names.at(-1);
  function insight(scores,projects) {
    const ready = scores.filter(row=>row.every(valid));
    if(ready.length < projects.length) return `<strong>${ready.length} von ${projects.length} Ideen gemeinsam bewertet</strong>Bewertet alle drei Ideen, um euren gemeinsamen Favoriten zu sehen.`;
    const minima = scores.map(s=>Math.min(...s));
    const max = Math.max(...minima);
    const picks = projects.filter((_,i)=>minima[i]===max);
    const note = max<6 ? 'Probiert eine kleine Variante aus und besprecht, was euch noch fehlt.' : 'Welche kleine Probe könntet ihr am nächsten Wochenende zusammen machen?';
    return `<strong>${picks.length===projects.length?'Alle drei Ideen liegen gleichauf':esc(formatList(picks))}</strong>Wir vergleichen jeweils die niedrigere eurer beiden Wertungen. Der beste dieser Werte liegt bei ${max} von 10. ${note}`;
  }
  function rings(done){
    const paired = done[0].filter((v,i)=>v&&done[1][i]).length;
    const nums = done.map(d=>d.filter(Boolean).length);
    return `<svg class="rrings" viewBox="0 0 202 202" role="img" aria-label="${paired} von 5 Fragen von beiden beantwortet. P1 ${nums[0]}, P2 ${nums[1]}.">
      ${nums.map((n,i)=>`<g transform="rotate(-90 101 101)" stroke-width="13" fill="none" stroke="${colors[i]}">
        <circle cx="101" cy="101" r="${86-20*i}" opacity=".115"/>
        ${n?`<circle cx="101" cy="101" r="${86-20*i}" pathLength="5" stroke-dasharray="${n} 5" stroke-linecap="round"/>`:''}</g>`).join('')}
      <g text-anchor="middle" fill="#153d37"><text x="101" y="106" font-size="35" font-weight="660" letter-spacing="-2">${paired}/5</text>
      <text x="101" y="125" font-size="12">gemeinsam</text></g>
    </svg>`;
  }
  window.showResults = function(root) {
    const app = window.app;
    const {experiments,projects} = window.questionInfo;
    const people = members.map(name=>app.data[name]);
    const scores = projects.map((_,j)=>people.map(p=>p.ratings[j]));
    const actions = experiments.map((text,j)=>{
      const pair = people.map(p=>p.experiments[j]);
      return {text,pair,shared:pair.every(v=>v==='yes'),discuss:pair.every(v=>Object.hasOwn(choices,v))&&pair[0]!==pair[1]};
    });
    const done = people.map(p=>[
      projects.every((_,j)=>valid(p.ratings[j])),
      experiments.every((_,j)=>Object.hasOwn(choices,p.experiments[j])),
      p.publicity.length>0,!!p.budget,!!p.dream.trim()
    ]);
    const active = members.indexOf(app.data.person)===1?1:0;
    const next = done[active].every(Boolean)?1-active:active;
    let mode=0,filter=0;
    const edit = (step,i=active,label='Bearbeiten',cls='redit')=>`<button class="${cls}" data-step="${step}" data-person="${i}" aria-label="${label} · ${window.label(members[i])} · ${window.questionInfo.titles[step]}">${label} <span aria-hidden="true">→</span></button>`;
    function ratings() {
      return `<div class="rhead"><h2>Projektideen</h2>${controls('mode',['Punkte','Abstand'],mode)}</div>
       <div class="rflex rkey">${legend(0)} ${legend(1)} <span>${mode?'0 = gleiche Wertung':'1 = wenig Lust · 10 = begeistert'}</span></div>
       ${projects.map((title,j)=>{
         const [a,b] = scores[j];
         const label = mode && valid(a) && valid(b) ? a===b?'Gleichauf':`${window.label(members[a>b?0:1])} gibt ${Math.abs(a-b)} ${Math.abs(a-b)===1?'Punkt':'Punkte'} mehr`:mode?'Noch offen':'';
         return `<div class="rplot"><div class="rhead"><strong>${esc(title)}</strong><span class="rsmall">${label}</span></div>${line(a,b,mode)}</div>`;
       }).join('')}
       <div class="rnote">${insight(scores,projects)}</div>`;
    }
    function matrix() {
      const shown = actions.filter(o=>filter===1?o.shared:filter===2?o.discuss:true);
      const cell = value=>Object.hasOwn(choices,value)?`<span class="rchoice r${value}">${choices[value]}</span>`:'<span class="rsmall">Offen</span>';
      const yes = actions.filter(o=>o.shared).length;
      const different = actions.filter(o=>o.discuss).length;
      return `<div class="rhead"><h2>Experimente</h2>${controls('filter',['Alle',`Beide Lust · ${yes}`,`Uneinig · ${different}`],filter)}</div>
       ${shown.length?`<table class="rmatrix"><thead><tr><th scope="col">Was reizt euch?</th><th scope="col">${legend(0)}</th><th scope="col">${legend(1)}</th></tr></thead><tbody>${shown.map(o=>`<tr><th scope="row">${esc(o.text)}</th><td>${cell(o.pair[0])}</td><td>${cell(o.pair[1])}</td></tr>`).join('')}</tbody></table>`:`<p class="rempty">${filter===1?'Bisher gibt es kein Experiment, auf das ihr beide mit „Lust“ geantwortet habt.':'Bisher gibt es keine unterschiedlichen Antworten.'}</p>`}
       <div class="rhead"><p class="rsmall">${yes?'Wählt für euren ersten Versuch etwas, das euch beide reizt.':'Besprecht, welche kleine Änderung aus einem „Vielleicht“ ein „Ja“ machen könnte.'}</p>${edit(1,active,'Experimente bewerten')}</div>`;
    }
    const pair = fn=>people.map((p,i)=>`<div class="rpair">${legend(i)}<p>${esc(fn(p))||'Noch offen'}</p></div>`).join('');
    const common = people[0].publicity.filter(v=>people[1].publicity.includes(v));
    const publicity = !done.every(d=>d[2])?'Sprecht vor dem Teilen darüber, wer eure Werke sehen darf.':common.length?'Beide gewählt: '+formatList(common)+'.':'Ihr habt unterschiedliche Vorstellungen. Klärt zusammen, was privat bleibt.';
    const budget = !done.every(d=>d[3])?'Die Angabe gilt für euch beide zusammen.':people[0].budget===people[1].budget?'Ihr habt denselben Rahmen gewählt. Legt als Nächstes eine Obergrenze für den ersten Versuch fest.':'Eure Angaben unterscheiden sich. Welchen Betrag könnt ihr beide entspannt für ein erstes Projekt einplanen?';
    const visible = j=>done.some(d=>d[j]);
    root.innerHTML=`<style>${styles}</style><div class="res">
     <header><h1>Eure Auswertung</h1></header>
     <div class="rgrid"><section class="rcard" data-chart>${ratings()}</section>
     <section class="rcard rprogress"><h2>Euer Fortschritt</h2><p class="rsmall">Die Mitte zählt Fragen, die ihr beide vollständig beantwortet habt.</p>
     ${rings(done)}
     ${done.map((d,i)=>`<div class="rflex">${legend(i)} <span class="rsmall">${d.filter(Boolean).length} von 5</span>${edit(0,i,'Antworten')}</div>`).join('')}
     ${done[next].every(Boolean)?'<button class="rfilled" data-ideas>Ideen erkunden →</button>':edit(done[next].indexOf(false),next,`Weiter als ${window.label(members[next])}`,'rfilled')}</section></div>
     ${actions.some(o=>o.pair.some(Boolean))?`<section class="rcard" data-matrix>${matrix()}</section>`:''}
     ${visible(2)||visible(3)?`<div class="rprefs">` : ''}
     ${visible(2)?`<section class="rcard"><div class="rhead"><h2>Öffentlichkeit</h2>${edit(2)}</div>${pair(p=>p.publicity.join(' · '))}<p class="rnote">${esc(publicity)}</p></section>`:''}
     ${visible(3)?`<section class="rcard"><div class="rhead"><h2>Monatsbudget</h2>${edit(3)}</div>${pair(p=>p.budget)}<p class="rnote">${esc(budget)}</p></section>`:''}
     ${visible(2)||visible(3)?'</div>':''}
     ${visible(4)?`<section class="rcard"><div class="rhead"><h2>Eure Wünsche</h2>${edit(4)}</div><p>Was davon könntet ihr an einem freien Wochenende ausprobieren?</p><div class="rdreams">${pair(p=>p.dream.trim())}</div></section>`:''}
     </div>`;
    const res = root.querySelector('.res');
    res.addEventListener('click',event=>{
      const btn=event.target.closest('button');
      if(!btn) return;
      const d=btn.dataset;
      if(d.step!==undefined){
        app.data.person=members[Number(d.person)];
        window.questionStep=Number(d.step);
        app.save();
        app.go('questions');
      }else if(d.ideas!==undefined){showShelf('all')}
      else if(d.mode!==undefined||d.filter!==undefined){
        const chart=d.mode!==undefined;
        if(chart)mode=Number(d.mode);else filter=Number(d.filter);
        const area=res.querySelector(chart?'[data-chart]':'[data-matrix]');
        area.innerHTML=chart?ratings():matrix();
        area.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
      }
    });
  };
})();
