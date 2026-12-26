let markedOnly=false,position=0,mode='wheel'
function navHeader(){
 Object.assign(paths,{orbit:'M21 12a9 9 0 1 1-9-9M15 5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0',random:'M3 6H5Q8 6 11 11L13 14Q16 18 18 18H21M17 14L21 18L17 22M3 18H5Q7 18 9 15M14 9Q16 6 18 6H21M17 2L21 6L17 10',lens:'M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14M16 16L21 21',menu:'M5 12h.2M12 12h.2M19 12h.2',play:'M6 4L20 12L6 20Z'})
 const flower=`<svg width="37" height="37" viewBox="-20 -20 40 40" aria-hidden="true">${Array.from({length:16},(_,i)=>`<path transform="rotate(${i*22.5})" d="M0 -6V-17" stroke="#BC5215" stroke-width="3.1" stroke-linecap="round"/>`).join('')}</svg>`
 document.getElementById('top').innerHTML=`<button class="mark" onclick="showShelf('all')">${flower}Jahresatelier</button><nav aria-label="Hauptnavigation">${[['all','Entdecken'],['done','Erlebt']].map(([v,t])=>`<button onclick="showShelf('${v}')" class="${view==='home'&&shelf===v?'active':''}">${t}</button>`).join('')}</nav><div class="topRight">${view!=='home'?`<div class="people">${people.map(p=>`<button aria-pressed="${p===data.person}" class="${p===data.person?'active':''}" onclick="person('${p}')">${label(p)}</button>`).join('')}</div>`:`<button class="screen" onclick="project()" aria-label="Projektion starten">${icon('play',16)} <span>Projektion</span></button>`}<button class="roundBtn" aria-label="Fragen und Einstellungen" onclick="settings()">${icon('menu')}</button></div>`
}
function layout(){
 stage.innerHTML=`<div class="bar"><div class="selectors">
 <select aria-label="Reihe" onchange="setSeries(+this.value)" id="group"><option value="-1">Alle Ideen</option>${groups.map((s,i)=>items.some(a=>a.series===i)?`<option value="${i}">${s}</option>`:'').join('')}</select>
 <button id="long" onclick="setSeries(series===4?-1:4)">30 Tage</button>
 ${shelf==='all'?`<button id="marked" onclick="markedOnly=!markedOnly;position=0;cards()" aria-pressed="${markedOnly}">${icon("pin",16)} Gemerkt</button>`: ""}
 </div><div class="tools2"><label class="find">${icon('lens',18)}<input type="search" aria-label="Ideen suchen" placeholder="Suchen" oninput="term=this.value;position=0;cards()" value="${esc(term)}"></label>
 <div class="modes">${[['wheel','Kreis','orbit'],['tiles','Galerie','grid']].map(([v,t,g])=>`<button aria-label="${t}" title="${t}" onclick="mode='${v}';cards()" id="${v}">${icon(g,18)}</button>`).join('')}</div></div></div><section id="deck"></section><div id="grid"></div>`
}
function turn(k){guideAdvance(1);position=(position+k+filtered.length)%filtered.length;drawWheel()}
function randomIdea(){if(filtered.length>1)turn(1+Math.floor(Math.random()*(filtered.length-1)))}
function drawWheel(){
 const deck=document.getElementById('deck')
 if(!deck)return
 const grid=document.getElementById('grid');stage.querySelector('#marked')?.setAttribute('aria-pressed',markedOnly)
 for(const v of ['tiles','wheel'])document.getElementById(v).setAttribute('aria-pressed',mode===v)
 const active=mode==='wheel'&&filtered.length>0
 grid.hidden=active;deck.hidden=!active
 if(!active){deck.innerHTML='';return}
 position=Math.min(position,filtered.length-1)
 const a=filtered[position],r=state(a.id),n=filtered.length,shown=Math.min(n,10)
 const focus=document.activeElement?.dataset.keep
 const nodes=Array.from({length:shown},(_,j)=>{
 const delta=j>Math.floor(shown/2)?j-shown:j,b=filtered[(position+delta+n)%n],t=2*Math.PI*j/shown
 return `<button type="button" class="sat ${j?'':'chosen'}" data-keep="s${j}" aria-label="${esc(b.title)}" title="${esc(b.title)}" onclick="${j?'turn('+delta+')':'detail('+b.id+')'}" style="left:${50+41.4*Math.sin(t)}%;top:${50-41.4*Math.cos(t)}%">${art(b.pic)}${state(b.id).done?'<i>✓</i>':''}</button>`
 }).join('')
 deck.innerHTML=`<div class="dialWrap"><div class="dial"><div class="rim"></div><div class="ticks"></div>${nodes}
 <button class="hub" aria-label="Idee öffnen" onclick="detail(${a.id})">${art(a.pic)}</button></div><div id="coach">${hint()}</div></div>
 <div class="reading"><div class="visuallyHidden" role="status">${esc(a.title)}, Idee ${position+1} von ${n}</div><div><div class="tag">${groups[a.series]} ${r.done?' · Erlebt':''}</div>
 <h1>${esc(a.title)}</h1><p>${esc(shelf==="done"?r.line||a.caption:a.caption)}</p>${shelf==="done"?`<p class="runs">${new Date(r.done).toLocaleDateString("de-DE",{day:"numeric",month:"long",year:"numeric"})}</p>`: ""}${a.series===4?`<p class="runs">${label(people[0])} ${r[people[0]+'Days']?.length||0}/30　${label(people[1])} ${r[people[1]+'Days']?.length||0}/30</p>`:''}</div>
 <div class="take"><button class="cta" onclick="detail(${a.id})">${shelf==='done'?'Erinnerung öffnen':a.series===4?'30 Tage öffnen':'Idee öffnen'}</button>
 <button class="round labelled" data-keep="pin" aria-label="${r.picked?'Nicht mehr merken':'Merken'}" aria-pressed="${!!r.picked}" onclick="toggle(${a.id});cards()">${icon('pin')} ${r.picked?'Gemerkt':'Merken'}</button></div>
 <div class="step"><button class="round" aria-label="Vorige Idee" data-keep="prev" onclick="turn(-1)" ${n===1?'disabled':''}>${icon('left')}</button>
 <span>${String(position+1).padStart(2,'0')} <em>/</em> ${String(n).padStart(2,'0')}</span>
 <button class="round" data-keep="next" aria-label="Nächste Idee" onclick="turn(1)" ${n===1?'disabled':''}>${icon('right')}</button>
 <button class="shuffle" data-keep="random" onclick="randomIdea()" aria-label="Zufällige Idee" ${n===1?'disabled':''}>${icon('random',19)} Zufall</button></div></div>`
 if(focus)deck.querySelector('[data-keep="'+focus+'"]')?.focus({preventScroll:true})
 if(shelf==='done'&&r.pics?.[0])showPhoto(deck.querySelector('.hub'),r.pics[0]);const dial=deck.querySelector('.dial')
 let start
 dial.ontouchstart=e=>start=e.touches[0].clientX
 dial.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>45)turn(dx>0?-1:1)}
}
document.addEventListener('keydown',e=>{
 if(view!=='home'||mode!=='wheel'||!filtered.length||document.querySelector('dialog[open]')||e.target.matches('input,textarea,select'))return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}
})
