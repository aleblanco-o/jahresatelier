let guide=0
try{guide=+localStorage.getItem('atelier.guide')||0}catch{}
function guideAdvance(step){
 guide=Math.max(step,guide)
 try{localStorage.setItem('atelier.guide',guide)}catch{}
 const c=document.getElementById('coach')
 if(c)c.innerHTML=hint()
}
function tutorial(){mode='wheel';guide=0;showShelf('all');guideAdvance(0)}
function hint(){
 if(guide>1||shelf!=='all')return ''
 return `<div class="guide">${guide===1||filtered.length===1?'Tippt auf die Mitte, um die Idee zu öffnen.':'Tippt auf ein Bild außen oder wischt über den Kreis.'}<button onclick="guideAdvance(3)" aria-label="Anleitung ausblenden">${icon('close',16)}</button></div>`
}
const starts=[
'Zeichnet zwei Minuten lang nur die Umrisse am Fenster.','Schickt eine Einladung zum nächsten freien Abend.','Wählt die erste Kreuzung eurer Tour.','Legt je drei unverzichtbare Dinge auf den Tisch.','Packt eine Thermoskanne und zwei Tassen ein.','Markiert einen möglichen Schlafplatz auf der Karte.',
'Zeichnet euren ersten Morgen am Meer.','Nehmt zehn Sekunden lang nur eure Hände beim Kaffeekochen auf.','Fragt im Freundeskreis, wer einen Radcheck braucht.','Schreibt die kleinste Karte der Welt mit einem Getränk und einer Leckerei.','Beschreibt in drei Sätzen eure letzte gemeinsame Fahrt.','Wählt je ein Bild für die erste Wand.',
'Geht vor die Tür und sucht etwas, das ihr noch nie beachtet habt.','Steigt eine Station früher aus.','Sucht ein Dorf, das ihr vom Rad aus noch nicht kennt.','Folgt dem Wasser bis zur nächsten Brücke.','Wählt eine kurze Runde am Waldrand.','Zeichnet einen typischen Weg von zu Hause aus.',
'Überlegt, was ihr morgens als Erstes am Meer tun würdet.','Fragt am Markt nach einem Lieblingsrezept.','Zeichnet einen Raum, den ihr gern teilen würdet.','Sucht euch eine kleine Bühne in der Nähe.','Wählt gemeinsam einen Ort für den zweiten Besuch.','Legt eure drei liebsten Reisefotos auf den Tisch.',
'Nennt je eine Kleinigkeit, die etwas Mut kostet.','Sucht einen Gegenstand, der euch an Zuhause erinnert.','Erzählt euch von einem Geruch aus eurer Kindheit.','Zeigt einander eine Lieblingsbewegung.','Packt nur Wasser, Proviant und eine Karte ein.','Überlegt, wen ihr besser kennenlernen möchtet.',
'Findet drei Dinge in derselben Farbe auf dem Weg zum Café.','Legt die Uhren bis zum nächsten Kaffee weg.','Nennt eine Aufgabe, die euch im Alltag Energie gibt.','Sucht einen guten Blick aus eurem Fenster.','Zeichnet euch eine Minute lang, ohne aufs Papier zu schauen.','Wählt das Titelbild für euer Buch.',
'Plant erst einmal eine Stunde ohne Handy.','Überlegt, wen ihr schon lange einladen wolltet.','Sucht ein Format, das in fünf Minuten gelingt.','Wählt die erste Richtung per Münzwurf.','Notiert eine Frage an eine Wohngemeinschaft.','Legt fest, was heute eine schöne Überraschung wäre.','Testet euren Stand mit zwei Tassen in der Küche.','Verschiebt eine kleine Gewohnheit um zehn Minuten.',
'Rollt die Matte für eine vertraute Bewegung aus.','Nehmt euch drei ruhige Atemzüge Zeit.','Lest heute eine einzige Seite.','Tanzt eine Minute zu einem Lieblingslied.','Summt eine eigene Tonfolge.','Beginnt mit einer vertrauten, angenehmen Bewegung.','Filmt fünf Sekunden aus dem Fenster.','Schickt einen kurzen Gruß.','Nehmt eine Frage und eine spontane Antwort auf.','Wählt nur einen Gegenstand.','Lernt heute eine Begrüßung.','Wählt je ein Lied und erzählt, warum ihr es mögt.'
]
const rules=['Eine Person wählt den Ort, die andere bringt eine Überraschung mit.','Tauscht für fünf Minuten die Rollen. Was fällt euch auf?','Wie würde die Idee aussehen, wenn ihr dafür kein Geld ausgebt?','Schaut erst einmal genau hin. Welches Detail sieht nur eine Person?','Verändert nur eines. Wie wäre die Idee bei Sonnenaufgang?']
const prompts=['Welcher Geruch, welches Geräusch oder welcher Satz ist dir geblieben?','Welchen Moment würdest du gern wiederholen?','Wann hast du dich der anderen Person nah gefühlt?','Was hast du bemerkt, das der anderen Person entgangen ist?','Was wünschst du dir fürs nächste Mal?']
function planCard(a,r){
 return `<section class="miniPlan"><h3>Klein anfangen</h3><p>${esc(starts[a.id]||'Was könntet ihr in fünf Minuten ausprobieren?')}</p>
 <button class="plain" id="variation">${icon('random',17)} Spielidee ziehen</button>
 <label>Unser erster Schritt <input class="journal" data-field="step" maxlength="220" placeholder="Wenn wir …, dann …"></label></section><div id="celebrate" role="status"></div>`
}
function section(name){
 scene.querySelectorAll('[data-body]').forEach(x=>x.hidden=x.dataset.body!==name)
 scene.querySelectorAll('[data-part]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.part===name))
}
function setupParts(a,r){
 section(shelf==='done'?'look':'try')
 scene.querySelectorAll('[data-part]').forEach(x=>x.onclick=()=>{section(x.dataset.part);scene.querySelector('.segments').scrollIntoView({block:'nearest'})})
 let which=Math.floor(Math.random()*rules.length)
 scene.querySelector('#variation').onclick=()=>{scene.querySelector('.miniPlan p').textContent=rules[which++%rules.length]}
 if(a.id===30){
 const input=scene.querySelector('[type=color]'),sample=scene.querySelector('#sample')
 function color(){sample.style.borderLeft='12px solid '+input.value;sample.style.paddingLeft='12px';sample.textContent='Wo seht ihr diesen Ton? Sucht einen Gegenstand, eine Fläche und ein winziges Detail.'}
 input.addEventListener('input',color);color()
 }
 if(r.done&&r.pics?.[0])showPhoto(scene.querySelector('.sceneArt'),r.pics[0])
 if(r.done&&r.line){const caption=document.createElement('p');caption.textContent=r.line;scene.querySelector('[data-body=look]').prepend(caption)}
}
function celebrate(r){
 const box=scene.querySelector('#celebrate')
 box.innerHTML=r.done?'<p>Unter „Erlebt“ gespeichert. Möchtet ihr etwas festhalten?</p><div class="actions"><button onclick="section(\'keep\')">Foto hinzufügen</button><button onclick="section(\'look\')">Etwas notieren</button><button onclick="scene.close()">Später</button></div>':''
 scene.querySelector('#finish').insertAdjacentElement('afterend',box);if(r.done)box.scrollIntoView({block:'nearest'})
}
function newPrompt(){
 const p=scene.querySelector('[data-body=look] h3 + p')
 p.textContent=prompts.filter(q=>q!==p.textContent).sort(()=>Math.random()-.5)[0]
}
function dayAction(p,days){
 const r=state(+scene.dataset.idea)
 const last=r[p+'Today']
 const undo=last?.day===new Date().toDateString()&&days.includes(last.n)
 return !undo&&days.length===30?'30 Tage geschafft':`<button data-today="${p}">${undo?'Heute rückgängig':'Heute gemacht'}</button>`
}
function markToday(r,p){
 const days=r[p+'Days'],today=new Date().toDateString(),last=r[p+'Today']
 if(last?.day===today&&days.includes(last.n)){days.splice(days.indexOf(last.n),1);r[p+'Today']=null;return}
 const n=Array.from({length:30},(_,j)=>j+1).find(n=>!days.includes(n))
 if(n){days.push(n);r[p+'Today']={n,day:today};r.picked=true}
}
async function showPhoto(holder,id){
 try{const img=await photoImage(await photoGet(id));img.className='memory';img.alt='Euer Erinnerungsfoto';holder.replaceChildren(img)}catch{}
}
