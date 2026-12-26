let shelf='all',series=-1,term='',items=[],filtered=[],scene=document.getElementById('scene'),cinema=document.getElementById('cinema')
const groups=['Twelve Lives','Somewhere We Could Stay','The Art of Living','Experimente','30 Tage','Eigene Ideen']
const esc=s=>String(s??'').replace(/[<>&"']/g,t=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[t]))
function prepare(d){
 const list=[...catalog], chosen=new Set([7,8,9]),legacy={}
 d.plan.forEach((v,j)=>{
 if(!v?.trim())return
 let found=list.find(a=>v===a.title||v.startsWith(a.title+' – ')||a.id===30&&(v==='Schönheit'||v.startsWith('Schönheit – ')))
 if(!found){found={title:v.split(' – ')[0].slice(0,64),id:56+j,how:v,ask:'Was möchtet ihr noch einmal erleben?',note:'Zeigt den Ort, eure Hände bei der Arbeit und einen Moment, der euch überrascht hat.',caption:'Aus eurem bisherigen Plan.',series:5,pic:j};list.push(found)}
 chosen.add(found.id)
 if(found.id<56&&v!==found.title&&v!==found.title+' – '+found.how+' '+found.ask&&!v.includes('Sucht auf euren täglichen Wegen sieben Farben. Malt daraus eine Landschaft, die nur ihr beide erkennt. Was habt ihr vorher übersehen?'))legacy[found.id]=(legacy[found.id]||'')+v+'\n'
 })
 for(let j=0;j<8;j++)if(d.P1.experiments[j]==='yes'&&d.P2.experiments[j]==='yes')chosen.add(36+j)
 if(d.diary==null)d.diary=Object.fromEntries([...chosen].map(i=>[i,{picked:true,legacy:legacy[i]||''}]))
 if(!d.diary||Array.isArray(d.diary)||typeof d.diary!=='object')throw Error()
 for(const [id,r] of Object.entries(d.diary)){
 if(!list.some(a=>String(a.id)===id)||!r||typeof r!=='object'||Array.isArray(r)||!Array.isArray(r.pics||[])||(r.pics||[]).length>9||!(r.pics||[]).every(k=>typeof k==='string'))throw Error()
 for(const p of ['P1','P2'])if(r[p+'Days']&&(!Array.isArray(r[p+'Days'])||!r[p+'Days'].every(n=>Number.isInteger(n)&&n>=1&&n<=30)))throw Error()
 }
 return list
}
function showShelf(which){markedOnly=false;position=0;shelf=which;term='';series=-1;go('home')}
function state(id){return data.diary[id]||{}}
function row(id){return data.diary[id]??={}}
// Optical centers on each 500-unit print sheet.
const centers=[
 [90,75],[249,80],[411,73],[90,196],[249,198],[409,200],[87,315],[250,317],[410,317],[90,437],[246,439],[411,437],
 [91,86],[249,89],[408,90],[91,207],[249,204],[407,205],[89,318],[249,322],[408,320],[91,438],[249,435],[406,436],
 [93,75],[248,72],[410,85],[87,199],[249,198],[408,198],[88,322],[247,317],[411,315],[88,436],[246,434],[410,436],
 [88,77],[249,79],[405,87],[94,207],[250,207],[407,205],[93,323],[247,323],[408,319],[91,439],[248,438],[404,436]
]
function art(n){
 const [x,y]=centers[n],h=n===36?132:[39,40,41,42,43,44].includes(n)?116:124
 const w=h*4/3
 return `<div class="art"><div class="painting sheet${Math.floor(n/12)} p${n}" style="background-size:${50000/w}% ${50000/h}%;background-position:${100*(x-w/2)/(500-w)}% ${100*(y-h/2)/(500-h)}%"></div></div>`
}
function gallery(){
 items=prepare(data)
 Object.assign(paths,{grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',pin:'M6 3H18Q19 3 19 5V21L12 16L5 21V5Q5 3 6 3Z',menu:'M5 12h.2M12 12h.2M19 12h.2',play:'M6 4L20 12L6 20Z',pause:'M8 5V19M16 5V19',camera:'M3 7H7L9 4H15L17 7H21V20H3ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15L21 21',left:'M20 12H4M10 6L4 12L10 18'})
 header()
 layout();cards()
}
function setSeries(n){position=0;series=n;term='';stage.querySelector('input').value='';cards()}
function cards(){
 const grid=stage.querySelector('#grid')
 stage.querySelector('#group').value=series
 stage.querySelector('#long').setAttribute('aria-pressed',String(series===4))
 filtered=items.filter(a=>(!markedOnly||state(a.id).picked)&&(shelf==='all'||state(a.id)[shelf])&&(series===-1||series===a.series)&&[a.title,a.caption,a.how].join(' ').toLowerCase().includes(term.trim().toLowerCase()))
 const order=[7,8,9,30,44,5,0,18]
 const weight=a=>shelf==='done'?-(state(a.id).done||0):series!==-1?0:order.includes(a.id)?order.indexOf(a.id):state(a.id).picked?8:9
 filtered.sort((a,b)=>weight(a)-weight(b))
 drawWheel()
 grid.innerHTML=(series===4?`<p class="explain">30 Tage, eine Sache. Wählt eine Praxis und markiert eure Tage einzeln. Ihr könnt jederzeit anfangen.</p>`:'')+filtered.map(a=>{
 const r=state(a.id)
 return `<article class="tile"><button class="openCard" onclick="detail(${a.id})">${art(a.pic)}<div class="tiletxt"><b>${esc(a.title)}</b><span>${esc(a.caption)}</span>${a.series===4?`<small>${label(people[0])} ${r.P1Days?.length||0}/30　${label(people[1])} ${r.P2Days?.length||0}/30</small>`:''}</div></button><button class="pin" aria-pressed="${!!r.picked}" aria-label="${esc(a.title)} merken" onclick="toggle(${a.id});cards()">${icon('pin',19)}</button>${r.done?`<span class="complete">${icon('check',14)} Erlebt</span>`:''}</article>`
 }).join('')+(!filtered.length?`<div class="empty"><p>${shelf==='done'&&series<0&&!term?'Markiert eine Idee nach eurem Erlebnis als „Erlebt“. Hier wächst euer Rückblick.':'Hier sind noch keine passenden Ideen.'}</p><button class="plain" onclick="showShelf('all')">Alle Ideen zeigen</button></div>`:'')
}
function toggle(id){const r=row(id);r.picked=!r.picked;save();if(!markedOnly&&shelf==='all'&&series===-1){const before=[...filtered].sort((a,b)=>a.id-b.id);const order=[7,8,9,30,44,5,0,18];const w=a=>order.includes(a.id)?order.indexOf(a.id):state(a.id).picked?8:9;position=Math.max(0,before.sort((a,b)=>w(a)-w(b)).findIndex(a=>a.id===id))}}
function detail(id){
 guideAdvance(2);scene.dataset.idea=id
 const a=items.find(a=>a.id===id),r=row(id)
 scene.innerHTML=`<div class="stickyClose"><button class="closeX" aria-label="Schließen" onclick="scene.close()">${icon('close')}</button></div><div class="sceneArt">${art(a.pic)}</div>
 <div class="inner"><div class="eyebrow">${groups[a.series]} · ${String(id<36?id%12+1:id<44?id-35:id-43).padStart(2,'0')}</div>
 <h2 id="storyTitle">${esc(a.title)}</h2>
 <div class="segments"><button data-part="try">Ausprobieren</button><button data-part="keep">Festhalten</button><button data-part="look">Rückblick</button></div><section data-body="try"><p>${esc(a.how)}</p>
 ${id===30?`<label class="hue"><input type="color" value="${esc(r.hue||'#c04536')}" oninput="row(30).hue=this.value;save()"> Eure Farbe wählen</label><p class="sample" id="sample"></p>`:''}
 <div class="actions"><button id="choose"></button><button id="finish"></button></div>
 ${a.series===4?'<p>Sammelt 30 Tage in eurem Tempo. Pausen sind okay. Tippt auf eine Zahl, um sie zu markieren oder die Markierung zu entfernen.</p><section id="tracker"></section>':''}
 ${planCard(a,r)}</section><section data-body="keep"><aside class="tip"><strong>${icon('camera')} Für eure Doku</strong><p>${esc(a.note)}</p></aside>
 <h3>Erinnerungen</h3>
 <div class="photos"></div><div class="upload"><label class="plain">${icon('camera',18)} Fotos hinzufügen<input type="file" accept="image/*" multiple hidden></label><button class="plain" id="collage">Collage speichern ↓</button></div>
 <small id="note">Bis zu 9 Fotos. In der Projektion sind Fotos und Bildunterschrift sichtbar.</small>
 <label>Bildunterschrift für die Projektion<input class="journal" data-field="line" maxlength="160" placeholder="Was geschah kurz vor oder nach diesem Bild?"></label>
 </section><section data-body="look"><h3>Wie war’s?</h3><p>${esc(a.ask)}</p>
 ${r.legacy?`<p>Aus dem Jahresplan · ${esc(r.legacy)}</p>`:''}
 ${people.map(p=>`<label>${label(p)}<textarea class="journal" data-field="${p}" rows="3" placeholder="Das nehme ich mit …"></textarea></label>`).join('')}
 <small id="stored">Ihr beide könnt die Notizen lesen. In der Projektion bleiben sie verborgen.</small><button class="plain reflect" onclick="newPrompt()">Andere Frage ziehen</button></section></div>`
 setupParts(a,r);scene.setAttribute("aria-labelledby","storyTitle");function buttons(){
 const pick=scene.querySelector('#choose'),done=scene.querySelector('#finish')
 pick.innerHTML=icon('pin',17)+(r.picked?'Gemerkt':'Merken')
 done.innerHTML=icon('check',18)+(r.done?'Erlebt am '+new Date(r.done).toLocaleDateString('de-DE'):'Als erlebt markieren')
 pick.setAttribute('aria-pressed',!!r.picked);done.setAttribute('aria-pressed',!!r.done)
 pick.onclick=()=>{toggle(id);buttons()}
 done.onclick=()=>{r.done=r.done?0:Date.now();if(r.done)r.picked=true;save();buttons();celebrate(r)}
 }
 buttons()
 if(a.series===4){
 const tracker=scene.querySelector('#tracker')
 function track(){
 tracker.innerHTML=people.map(p=>{const days=r[p+'Days']??=[]
 return `<div><div class="dayHead"><strong>${label(p)} · ${days.length} / 30</strong>${dayAction(p,days)}</div><div class="days">${Array.from({length:30},(_,j)=>`<button data-who="${p}" aria-label="${label(p)}, Tag ${j+1}" aria-pressed="${days.includes(j+1)}">${j+1}</button>`).join('')}</div></div>`}).join('')
 }
 scene.liveTrack=track;track()
 tracker.onclick=e=>{
 if(e.target.dataset.today){markToday(r,e.target.dataset.today);save();track();buttons();return}const p=e.target.dataset.who;if(!p)return
 const days=r[p+'Days'],n=+e.target.textContent;if(r[p+'Today']?.n===n)r[p+'Today']=null
 if(days.includes(n))days.splice(days.indexOf(n),1);else{days.push(n);r.picked=true}
 save();track();buttons();tracker.querySelectorAll('[data-who="'+p+'"]')[n-1].focus({preventScroll:true})
 }
 }
 scene.querySelectorAll('[data-field]').forEach(el=>{
 const key=el.dataset.field;el.value=r[key]||'';let original=el.value;el.onfocus=()=>{original=el.value};el.onblur=()=>{el.value=r[key]||''};el.oninput=()=>{if(original!==(r[key]||'')){el.value=(r[key]||'')+'\n· · ·\n'+el.value};r[key]=original=el.value;save();scene.querySelector('#stored').textContent=stored?'Gespeichert · Ihr beide könnt eure Notizen lesen. In der Projektion bleiben sie verborgen.':'Speichern fehlgeschlagen. Bitte sichert eure Daten.'}
 })
 scene.onclick=e=>{if(e.target===scene){const b=scene.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)scene.close()}}
 scene.onclose=()=>{cards();if(mode==='wheel')return stage.querySelector('.hub')?.focus({preventScroll:true});stage.querySelector('.openCard[onclick="detail('+id+')"]')?.focus({preventScroll:true})}
 scene.refreshSync=()=>{buttons();if(a.series===4)scene.liveTrack?.();scene.querySelectorAll('[data-field]').forEach(el=>{if(document.activeElement!==el)el.value=r[el.dataset.field]||''});scene.reloadPhotos?.()}
 photos(r);scene.showModal();scene.scrollTop=0
}
let dbPromise
function db(){
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
 const req=indexedDB.open('JahresatelierFotos2027',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('photos')
 req.onerror=()=>reject(req.error);req.onsuccess=()=>resolve(req.result)
 })
 return dbPromise
}
async function photoGet(id){
 const base=await db()
 return new Promise((resolve,reject)=>{
 const req=base.transaction('photos').objectStore('photos').get(id)
 req.onsuccess=()=>req.result?resolve(req.result):reject(Error());req.onerror=()=>reject(req.error)
 })
}
async function photoStore(url,id=crypto.randomUUID()){
 const base=await db()
 return new Promise((resolve,reject)=>{
 const tx=base.transaction('photos','readwrite')
 tx.objectStore('photos').put(url,id)
 tx.oncomplete=()=>resolve(id);tx.onabort=()=>reject(tx.error)
 })
}
async function photoImage(url){let img=new Image();img.src=url;await img.decode();return img}
async function photos(r){
 const area=scene.querySelector('.photos'),pick=scene.querySelector('input[type=file]'),note=scene.querySelector('#note'),down=scene.querySelector('#collage')
 r.pics??=[]
 async function reload(){
 area.replaceChildren()
 down.hidden=r.pics.length<2;down.style.display=down.hidden?'none':'flex'
 for(const k of r.pics){
 const thumb=document.createElement('div'),image=new Image(),remove=document.createElement('button')
 thumb.append(image,remove);area.append(thumb)
 remove.innerHTML=icon('close',16);remove.setAttribute('aria-label','Foto entfernen')
 remove.onclick=async()=>{if(!confirm('Dieses Foto aus dem Tagebuch entfernen?'))return;r.pics=r.pics.filter(x=>x!==k);save();reload();if(stored)(await db()).transaction('photos','readwrite').objectStore('photos').delete(k)}
 photoGet(k).then(u=>image.src=u).catch(()=>image.alt='Foto fehlt')
 }
 }
 scene.reloadPhotos=reload;pick.onchange=async()=>{
 pick.disabled=true
 try{
 for(const f of pick.files){
 if(r.pics.length>=9){note.textContent='Pro Idee passen bis zu neun Fotos ins Tagebuch.';break}
 const url=URL.createObjectURL(f)
 try{
 const img=await photoImage(url),scale=Math.min(1,1600/Math.max(img.width,img.height)),can=document.createElement('canvas')
 can.width=img.width*scale;can.height=img.height*scale;can.getContext('2d').drawImage(img,0,0,can.width,can.height)
 r.pics.push(await photoStore(can.toDataURL('image/jpeg',.86)));save();reload()
 note.textContent=stored?'Fotos gespeichert · Fotos und Bildunterschrift sind in der Projektion sichtbar.':'Speichern fehlgeschlagen. Bitte exportiert eure Sicherung.'
 }finally{URL.revokeObjectURL(url)}
 }
 }catch{note.textContent='Foto konnte nicht gespeichert werden. Prüft Dateiformat und Browserspeicher.'}
 finally{pick.value='';pick.disabled=false}
 }
 down.onclick=async()=>{
 try{
 const n=r.pics.length,cols=n<=4?2:3,rows=Math.ceil(n/cols),can=document.createElement('canvas')
 can.width=2160;can.height=rows*720;let c=can.getContext('2d');c.fillStyle=r.hue||'#faf7ed';c.fillRect(0,0,can.width,can.height)
 for(let j=0;j<n;j++){
 let img=await photoImage(await photoGet(r.pics[j])),y=Math.floor(j/cols),w=2160/Math.min(cols,n-y*cols),scale=Math.max((w-24)/img.width,696/img.height)
 c.save();c.translate(j%cols*w+w/2,y*720+360);c.beginPath();c.rect(-w/2+12,-348,w-24,696);c.clip();c.scale(scale,scale);c.drawImage(img,-img.width/2,-img.height/2);c.restore()
 }
 const a=document.createElement('a');a.download='Jahresatelier-Collage.jpg';a.href=can.toDataURL('image/jpeg',.95);a.click()
 }catch{note.textContent='Ein Foto fehlt. Bitte fügt es erneut hinzu.'}
 }
 reload()
}
function project(){
 const seq=filtered.flatMap(a=>{let r=state(a.id);return (r.pics?.length?r.pics:[null]).map(k=>({a,r,k}))})
 if(!seq.length){alert('Wählt zuerst eine Reihe mit mindestens einer Idee.');return}
 if(seq.some(x=>x.k||x.r.line)&&!confirm('Die Projektion zeigt eure Fotos und Bildunterschriften. Seid ihr beide damit einverstanden? Eure Notizen bleiben verborgen.'))return
 let i=mode==="wheel"?Math.max(0,seq.findIndex(s=>s.a===filtered[position])):0,timer,hide,paused=false,token=0,wake
 cinema.innerHTML=`<div class="frame"></div><div class="remote">
 <button aria-label="Zurück" id="prev">${icon('left')}</button>
 <button aria-label="Pause" id="pause">${icon('pause')}</button><button aria-label="Weiter" id="next">${icon('right')}</button>
 <select aria-label="Anzeigedauer"><option value="8">8 s</option><option value="20" selected>20 s</option><option value="60">1 min</option><option value="300">5 min</option></select>
 <button aria-label="Projektion schließen" id="exit">${icon('close')}</button></div>`
 const get=s=>cinema.querySelector(s)
 function schedule(){clearTimeout(timer);if(!paused)timer=setTimeout(()=>move(1),+get('select').value*1000)}
 async function move(dir){
 const serial=++token
 i=(i+dir+seq.length)%seq.length
 const {a,r,k}=seq[i]
 const frame=get('.frame'),slide=document.createElement('div')
 slide.className='slide'
 slide.innerHTML=art(a.pic)+`<div class="shade"><div class="eyebrow">${people.map(label).join(" & ")} · 2027　/　${String(i+1).padStart(2,'0')}  ·  ${seq.length}</div><h2>${esc(a.title)}</h2><p>${esc(r.line||a.caption)}</p></div>`
 if(k)try{const image=await photoImage(await photoGet(k));const bg=image.cloneNode();bg.className='soft';slide.firstChild.replaceWith(bg,image)}catch{}
 if(serial!==token||!cinema.open)return
 const before=frame.lastElementChild
 if(before){
   for(const node of [...frame.children])if(node!==before)node.remove()
   frame.append(slide)
   const fade=slide.animate([{opacity:0},{opacity:1}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:1050,easing:'ease-in-out'})
   fade.onfinish=()=>before.remove()
 }else frame.append(slide)
 schedule()
 }
 function remote(){cinema.classList.remove('idle');clearTimeout(hide);hide=setTimeout(()=>{if(!paused)cinema.classList.add('idle')},3200)}
 function pause(){paused=!paused;get('#pause').innerHTML=icon(paused?'play':'pause');get('#pause').setAttribute('aria-label',paused?'Abspielen':'Pause');schedule();remote()}
 get('#pause').onclick=pause;get('#prev').onclick=()=>move(-1);get('#next').onclick=()=>move(1)
 get('select').onchange=schedule;get('#exit').onclick=()=>cinema.close()
 cinema.onpointermove=cinema.onpointerdown=remote
 cinema.onkeydown=e=>{
 remote()
 if(e.target.tagName==='SELECT')return
 if(e.key==='ArrowRight')move(1)
 if(e.key==='ArrowLeft')move(-1)
 if(e.key===' '){e.preventDefault();pause()}
 }
 cinema.onclose=()=>{token++;clearTimeout(timer);clearTimeout(hide);wake?.release();if(document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{});cinema.innerHTML=''}
 document.documentElement.requestFullscreen?.().catch(()=>{})
 cinema.showModal();move(0);remote()
 navigator.wakeLock?.request('screen').then(w=>{if(cinema.open)wake=w;else w.release()}).catch(()=>{})
}
