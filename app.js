const paths={
 home:'M3 10 12 3 21 10V20Q21 21 20 21H15V14H9V21H4Q3 21 3 20Z',
 questions:'M5 4H19Q21 4 21 6V16Q21 18 19 18H10L4 22V18Q2 18 2 16V6Q2 4 5 4M7 9H16M7 13H13',
 results:'M4 20V12M12 20V4M20 20V9',
 plan:'M6 5H18Q21 5 21 8V18Q21 21 18 21H6Q3 21 3 18V8Q3 5 6 5M7 3V7M17 3V7M3 10H21M8 15H10M14 15H16',
 right:'M4 12H20M14 6 20 12 14 18',arrow:'M6 18 18 6M6 6H18V18',close:'M5 5 19 19M5 19 19 5',
 sun:'M2 17H22M6 21H18M6 17A6 6 0 0 1 18 17M12 3V6M3 8L5 10M21 8L19 10M4 13H2M20 13H22',
 lock:'M7 10V7A5 5 0 0 1 17 7V10M5 10H19V21H5ZM12 14V17',
 check:'M4 12L9 17L20 6', compare:'M4 8H20L16 4M20 16H4L8 20'
}
function icon(name,size=20){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name==='results'?2.8:1.75}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.right}"/></svg>`}
const projects=['Twelve Lives','Somewhere We Could Stay','The Art of Living']
const people=['P1','P2'], blank=()=>({ratings:[null,null,null],experiments:[],publicity:[],budget:'',dream:''})
const initial=()=>({person:'P1',P1:blank(),P2:blank(),plan:Array(12).fill(null)})
const key='jahresatelier.2027.public.v1', stage=document.getElementById('stage'),modal=document.getElementById('modal')
let data=initial(),view='home',stored=true
try{const old=JSON.parse(localStorage.getItem(key));if(old){normalize(old);prepare(old);data=old}}catch{stored=false}
function status(){document.getElementById('status').innerHTML=icon('lock',15)+(stored?esc(Pair.text):'Speicher gesperrt · bitte Daten exportieren')}
function save(){persist();Pair.changed()}
function persist(){try{localStorage.setItem(key,JSON.stringify(data));stored=true}catch{stored=false}status()}
window.app={data,save,go,icon}

function header(){navHeader()}
function label(p){return esc(data.labels?.[p]||(p==='P1'?'Person A':'Person B'))}
function normalize(d){
 const pair=Object.keys(d).filter(p=>Array.isArray(d[p]?.ratings))
 if(pair.length!==2)throw Error()
 if(pair.every(k=>people.includes(k)))return
 const before=pair.map(k=>d[k])
 const names=pair.map(k=>String(d.labels?.[k]||k).slice(0,25))
 d.person=people[pair.indexOf(d.person)]
 pair.forEach(k=>delete d[k])
 d.labels={}
 people.forEach((p,i)=>{d[p]=before[i];d.labels[p]=names[i]})
 for(const r of Object.values(d.diary||{}))for(const suffix of ['','Days']){
 const fields=pair.map(k=>r[k+suffix]);pair.forEach(k=>delete r[k+suffix])
 people.forEach((k,i)=>{if(fields[i]!==undefined)r[k+suffix]=fields[i]})
 }
}
function person(p){if(data.person===p)return;window.questionStep=Math.max(0,resume(p));data.person=p;save();go(view)}
function resume(p){
const a=data[p], done=[a.ratings.filter(Boolean).length===3,a.experiments.filter(Boolean).length===8,a.publicity.length>0,!!a.budget,!!a.dream.trim()]
return done.indexOf(false)
}

function go(v){
view=v;header();stage.replaceChildren();({home:gallery,questions:window.showQuestions,results:window.showResults}[v])(stage)
window.scrollTo(0,0);stage.focus({preventScroll:true})
}
function settings(){
modal.innerHTML=`<div class="settings"><div class="settingsRow"><h2>Jahresatelier</h2><button aria-label="Schließen" class="closeX" onclick="modal.close()">${icon('close')}</button></div>
<button class="plain" onclick="modal.close();go('questions')">Fragen beantworten</button><button class="plain" onclick="modal.close();go('results')">Antworten vergleichen</button><button class="plain" onclick="modal.close();tutorial()">Kurzanleitung starten</button><hr><div class="names">${people.map((p,j)=>`<label>Name ${j+1}<input maxlength="25" value="${label(p)}" onchange="rename(${j},this.value)"></label>`).join('')}</div>${Pair.panel()}
<p>Eine Sicherung enthält eure Antworten, die Auswahl, eure Notizen und die hier gespeicherten Fotokopien. Bewahrt die Originalfotos separat auf.</p>
<button class="cta" onclick="backup()">Sicherung herunterladen</button><button class="plain" onclick="document.getElementById('file').click()">Sicherung laden</button><input id="file" type="file" accept=".json" hidden onchange="restore(this.files[0])"><p id="feedback" role="alert"></p></div>`
if(!modal.open)modal.showModal()
}
function rename(i,name){data.labels??={};data.labels[people[i]]=name.trim();save();go(view)}
async function backup(){
try{const snapshot=JSON.parse(JSON.stringify(data))
snapshot.photos={}
for(const row of Object.values(snapshot.diary))for(const id of row.pics||[])snapshot.photos[id]=await photoGet(id)
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(snapshot)],{type:'application/json'}));a.download='Jahresatelier-2027.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}catch{alert("Sicherung fehlgeschlagen. Prüft den Zugriff auf eure Fotos.")}}
async function restore(file){
if(!file)return
try{
const value=JSON.parse(await file.text());normalize(value)
if(!people.includes(value.person)||!Array.isArray(value.plan)||value.plan.length!==12||!value.plan.every(x=>x===null||typeof x==='string'))throw Error()
for(const p of people){
 const a=value[p]
 if(!Array.isArray(a.ratings)||a.ratings.length!==3||!a.ratings.every(n=>n===null||Number.isInteger(n)&&n>=1&&n<=10)||!Array.isArray(a.experiments)||a.experiments.length>8||!a.experiments.every(x=>[null,'yes','maybe','no'].includes(x))||!Array.isArray(a.publicity)||!a.publicity.every(x=>questionInfo.publicity.includes(x))||(a.publicity.includes(questionInfo.publicity[0])&&a.publicity.length>1)||(a.budget!==''&&!questionInfo.budgets.includes(a.budget))||typeof a.dream!=='string')throw Error()
}
prepare(value)
if(!confirm(Pair.enabled?'Diese Sicherung ersetzt eure Daten auf allen verbundenen Geräten. Fortfahren?':'Antworten, Fotos und Tagebuch durch die Sicherung ersetzen?'))return
for(const row of Object.values(value.diary)){
 const refs=[]
 for(const id of row.pics||[]){
 const photo=value.photos?.[id]
 if(typeof photo!=='string'||!photo.startsWith('data:image/jpeg;base64,'))throw Error()
 refs.push(await photoStore(photo))
 }
 row.pics=refs
}
delete value.photos
position=0;shelf='all'; series=-1; term='';
data=app.data=value;window.questionStep=Math.max(0,resume(data.person));save();modal.close();go('home')
}catch{document.getElementById('feedback').textContent='Diese Datei ist keine gültige Sicherung.'}
}
modal.onclick=e=>{if(e.target===modal&&e.clientX!==0){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
prepare(data);window.questionStep=Math.max(0,resume(data.person));status();go('home');Pair.init()
