// Device identity stays local. A shared encrypted snapshot refers to immutable encrypted photos.
const Pair=(()=>{
const endpoint='https://jahresatelier-sync-27.ardentgrove32768.chatgpt.site/sync'
const cfg='atelier.pair.1',baseKey='atelier.base.1',te=new TextEncoder()
let secret='',base=null,rev=null,busy=false,timer,again=false,notice='',connected=false
const fragment=new URLSearchParams(location.hash.slice(1))
const incoming=fragment.get('paar')?.match(/^([\w-]{43}\.[\w-]{43})$/)?.[1]
const names=fragment.get('namen')?.split(',')||[]
if(location.hash.startsWith('#paar='))history.replaceState(null,'',location.pathname+location.search)
const read=k=>{try{return localStorage.getItem(k)}catch{return null}}
const un64=v=>Uint8Array.from(atob(v.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
const b64=bytes=>{let s='';for(let i=0;i<bytes.length;i+=16000)s+=String.fromCharCode(...bytes.subarray(i,i+16000));return btoa(s)}
const anObject=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
function shared(o){const {person,...d}=o;return structuredClone(d)}
function merge(prev,mine,theirs,field=''){
 if(eq(prev,mine))return theirs
 if(eq(prev,theirs)||eq(mine,theirs))return mine
 if(anObject(mine)&&anObject(theirs)){
 const pairs=new Set([...Object.keys(theirs),...Object.keys(mine)])
 return Object.fromEntries([...pairs].map(k=>[k,merge(prev?.[k],mine[k],theirs[k],k)]).filter(([,v])=>v!==undefined))
 }
 if(Array.isArray(mine)&&Array.isArray(theirs)){
 if(['pics','P1Days','P2Days','publicity'].includes(field)){
 const list=[...new Set([...theirs,...mine])].filter(v=>!prev?.includes(v)||(mine.includes(v)&&theirs.includes(v)))
 if(field==='publicity'&&list.includes(questionInfo.publicity[0]))return [questionInfo.publicity[0]]
 if(field==='pics'&&list.length>9)throw Error('limit')
 return list
 }
 return Array.from({length:Math.max(mine.length,theirs.length)},(_,i)=>merge(prev?.[i],mine[i],theirs[i],String(i))??null)
 }
 if(mine===undefined||mine===null||mine==='')return theirs
 if(theirs===undefined||theirs===null||theirs==='')return mine
 if(['P1','P2','dream','line','step','reflection'].includes(field)&&typeof mine==='string'&&typeof theirs==='string')return theirs+'\n· · ·\n'+mine
 return mine
}
async function crypt(id,input,decode=false){
 const key=await crypto.subtle.importKey('raw',un64(secret.split('.')[1]),'AES-GCM',false,['encrypt','decrypt'])
 const bytes=decode?un64(input):te.encode(JSON.stringify(input))
 const iv=decode?bytes.slice(0,12):crypto.getRandomValues(new Uint8Array(12))
 const params={name:'AES-GCM',iv,additionalData:te.encode('atelier/1/'+id)}
 if(decode)return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt(params,key,bytes.slice(12))))
 const encrypted=await crypto.subtle.encrypt(params,key,bytes)
 const out=new Uint8Array(12+encrypted.byteLength);out.set(iv);out.set(new Uint8Array(encrypted),12)
 return b64(out)
}
async function request(op,id='book',rev=null,payload){
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),30000)
 try{
 const res=await fetch(endpoint,{method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:ctrl.signal,body:JSON.stringify({auth:secret.split('.')[0],op,id,rev,payload})})
 if(!res.ok)throw Error(String(res.status))
 return await res.json()
 }finally{clearTimeout(timeout)}
}
function say(s){
 notice=s
 document.querySelectorAll('[data-sync]').forEach(x=>{x.textContent=s})
 if(window.app)status()
}
function schedule(delay=700){
 if(!connected)return
 clearTimeout(timer);timer=setTimeout(()=>sync(),delay)
}
function changed(){if(connected){say('Änderungen ausstehend');schedule()}}
function photosIn(s){return new Set(Object.values(s?.diary||{}).flatMap(r=>r.pics||[]))}
async function pull(d){
 for(const id of photosIn(d)){
 try{await photoGet(id);continue}catch{}
 const obj=await request('get','photo-'+id)
 if(!obj.payload)throw Error('missing')
 const url=await crypt(id,obj.payload,true)
 if(typeof url!=='string'||!url.startsWith('data:image/jpeg;base64,'))throw Error('missing')
 await photoStore(url,id)
 }
}
async function sendPhotos(d,server){
 const known=photosIn(server)
 for(const id of photosIn(d)){
 if(known.has(id))continue
 try{await request('put','photo-'+id,null,await crypt(id,await photoGet(id)))}catch(e){if(e.message!=='409')throw e}
 }
}
function remember(d,v){
 localStorage.setItem(baseKey,JSON.stringify({base:d,rev:v}))
 rev=v;base=d
}
function update(target,source){
 for(const k of Object.keys(target))if(!Object.hasOwn(source,k))delete target[k]
 for(const [k,value] of Object.entries(source)){
 if(eq(target[k],value))continue
 if(anObject(value)&&anObject(target[k]))update(target[k],value)
 else target[k]=structuredClone(value)
 }
}
function apply(d){
 if(eq(shared(data),d))return
 update(data,{...d,person:data.person});persist()
 if(scene.open){scene.refreshSync?.();return}
 if(modal.open||cinema.open)return
 if(view==='home'){items=prepare(data);cards()}
 else if(!document.activeElement.matches('textarea,input,select'))go(view)
}
function problem(e){
 return e.message==='403'||e.name==='OperationError'?'Link ungültig. Bitte QR-Code erneut scannen.':e.message==='limit'?'Mehr als 9 Fotos. Bitte die Auswahl verkleinern.':e.message==='missing'?'Ein Foto fehlt. Erneuter Versuch folgt.':e.message==='400'||e.message==='413'?'Datei zu groß. Bitte verkleinern.':e.name==='QuotaExceededError'?'Gerätespeicher voll. Bitte sichert eure Daten.':'Offline oder Server nicht erreichbar. Neuer Versuch folgt.'
}
async function sync(){
 if(!connected)return
 if(busy){again=true;return}
 busy=true;again=false
 const start=shared(data)
 try{
 const result=await request('get','book',rev)
 if(!connected)return
 const server=result.payload?await crypt('book',result.payload,true):base
 if(!result.rev&&rev)throw Error('missing')
 if(result.payload){prepare(server);await pull(server)}
 if(!connected)return
 const merged=merge(base,start,server)
 let v=result.rev
 if(!eq(merged,server)){
 await sendPhotos(merged,server)
 if(!connected)return
 const response=await request('put','book',v,await crypt('book',merged))
 v=response.rev
 const now=photosIn(merged)
 for(const id of photosIn(server))if(!now.has(id))await request('delete','photo-'+id).catch(()=>{})
 }
 if(!connected)return
 const live=shared(data),finalState=eq(live,start)?merged:merge(start,live,merged)
 if(!eq(finalState,merged))again=true
 apply(finalState)
 if(!stored)throw new DOMException('Gerätespeicher voll','QuotaExceededError');if(!eq(merged,base)||v!==rev)remember(merged,v)
 say(again?'Änderungen ausstehend':'Synchronisiert')
 }catch(e){if(connected){again=e.message==='409';say(again?'Wird zusammengeführt …':problem(e))}}
 finally{busy=false;if(again)schedule(600)}
}
function panel(){
 return `<section class="pairPanel"><h3>Gemeinsam nutzen</h3><div data-sync role="status">${esc(notice)}</div>${connected?`<p>Ihr teilt eure Antworten, Fotos und Notizen. Wählt auf jedem Gerät das eigene Profil.</p><div class="me">${people.map(p=>`<button aria-pressed="${p===data.person}" onclick="person('${p}');settings()">Ich bin ${label(p)}</button>`).join('')}</div><button class="plain" onclick="Pair.sync()">Jetzt abgleichen</button><button class="plain" onclick="Pair.leave()">Dieses Gerät trennen</button>`:'<p>Öffnet auf beiden Handys euren privaten Verbindungslink oder scannt den QR-Code. Beginnt auf dem Gerät mit euren bisherigen Einträgen.</p>'}</section>`
}
function leave(){
 if(busy){say('Bitte kurz warten und erneut versuchen.');return}
 if(!confirm('Nur dieses Gerät trennen? Die vorhandenen Daten bleiben hier gespeichert.'))return
 connected=false;secret='';rev=null;base=null
 localStorage.removeItem(cfg);localStorage.removeItem(baseKey);say('Nur auf diesem Gerät');settings()
}
function invite(){
 modal.innerHTML=`<div class="settings"><div class="settingsRow"><h2>Wer bist du?</h2><button class="closeX" aria-label="Abbrechen" onclick="modal.close()">${icon('close')}</button></div><p>Wählt auf jedem Handy euer eigenes Profil. Beide sehen alle Antworten, Fotos und Notizen. Nur wer den privaten Link hat, kann das gemeinsame Atelier öffnen.</p><p>Wir führen vorhandene Einträge zusammen und verschlüsseln sie vor dem Hochladen. Gebt den Link nicht weiter.</p><div class="me">${people.map(p=>`<button data-person="${p}">Ich bin ${esc(data.labels?.[p]||names[people.indexOf(p)]||p)}</button>`).join('')}</div><p role="status" id="pairFeedback"></p></div>`
 modal.showModal()
 modal.querySelectorAll('[data-person]').forEach(el=>el.onclick=async()=>{
 const note=modal.querySelector('#pairFeedback')
 if(busy)return
 busy=true
 modal.querySelectorAll('button').forEach(b=>b.disabled=true)
 note.textContent='Verbindung wird geprüft …'
 try{
 secret=incoming
 const response=await request('get'),remote=response.payload?await crypt('book',response.payload,true):null
 if(remote){prepare(remote);await pull(remote)}
 if(!modal.open)return
 const previous=read(cfg)===secret?JSON.parse(read(baseKey)||'null')?.base:shared(initial())
 const fresh=shared(initial());prepare(fresh)
 let merged=remote?merge(previous?.diary?previous:fresh,shared(data),remote):shared(data)
 if(names.length===2){
 merged.labels??={}
 people.forEach((p,j)=>{if(!merged.labels[p])merged.labels[p]=names[j].slice(0,25)})
 }
 prepare(merged)
 data.person=el.dataset.person
 remember(remote,response.rev)
 localStorage.setItem(cfg,secret)
 connected=true
 modal.close();apply(merged);persist();window.questionStep=Math.max(0,resume(data.person));go('home')
 say('Wird abgeglichen …');schedule(50)
 }catch(e){note.textContent=problem(e);secret=read(cfg)||''}
 finally{busy=false;modal.querySelectorAll('button').forEach(b=>b.disabled=false)}
 })
}
function init(){
 secret=read(cfg)||''
 if(secret){const meta=JSON.parse(read(baseKey)||'null');base=meta?.base;rev=meta?.rev;connected=true}
 say(connected?'Wird abgeglichen …':'Nur auf diesem Gerät')
 if(incoming&&incoming!==secret)invite()
 if(connected)schedule(50)
 window.addEventListener('online',()=>schedule(50))
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule(0)})
 setInterval(()=>{if(!document.hidden&&connected&&!busy)sync()},7000)
}
return {init,changed,sync,panel,leave,get text(){return notice},get enabled(){return connected}}
})()
