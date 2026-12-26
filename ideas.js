(()=>{
const chapters=[
[
['Ein Atelier in der WG','Richtet eine Ecke mit Papier, Stiften und einem guten Kaffee ein. Zeichnet dasselbe Fenster an sieben Tagen. Hängt eure Lieblingsbilder nebeneinander.','Wann hat euch das Zeichnen so beschäftigt, dass ihr die Zeit vergessen habt?'],
['Gastgeber für einen Abend','Ladet zwei Menschen ein, die einander noch nicht kennen. Alle bringen eine Zutat und eine Geschichte dazu mit. Schreibt nach dem Essen eine Menükarte mit vier Erinnerungen.','Wie viel Gesellschaft tut euch im Alltag gut?'],
['Auf Entdeckungstour','Fahrt mit dem Rad durch eure Stadt. An jeder zweiten Kreuzung entscheidet die andere Person, wie es weitergeht. Zeichnet am Abend eure eigene Stadtkarte.','Welche Ecke würdet ihr Freunden zeigen?'],
['Mit leichtem Gepäck','Packt für ein Wochenende zu Hause nur einen Rucksack pro Person. Nutzt daraus, was ihr braucht. Fotografiert am Sonntag, was wirklich wichtig war.','Was habt ihr vermisst und was gerne weggelassen?'],
['Draußen zu Hause','Nehmt euer Frühstück mit ans Wasser. Legt dort eine Yogapause ein und macht eine Minute lang eine Tonaufnahme. Hört sie abends noch einmal an.','Wie könnte mehr Zeit draußen in eure normale Woche passen?'],
['Auf Radreise','Plant eine Tour mit einer Übernachtung und einem gemeinsamen Ziel. Eine Person plant den Hinweg, die andere den Rückweg. Sammelt Bilder für ein Faltbuch.','Welches Tempo hat beiden Spaß gemacht?'],
['Ein Leben am Meer','Probiert bei einem Küstenbesuch einen Surfkurs aus. Reserviert auch einen ganz gewöhnlichen Vormittag für Einkauf, Kaffee und Skizzen am Meer.','Was würdet ihr auch im Winter gerne wiederholen?'],
['Hinter der Kamera','Fragt jemanden, ob ihr einen typischen Moment seines Alltags filmen dürft. Schneidet daraus ein einminütiges Porträt und schaut es gemeinsam an.','Welche fremde Gewohnheit würdet ihr gern übernehmen?'],
['Die offene Werkstatt','Helft jemandem aus eurem Umfeld bei einer Fahrradreparatur. Haltet die wichtigsten Handgriffe als illustrierte Anleitung fest.','Was macht euch am gemeinsamen Arbeiten Freude?'],
['Ein kleines Café','Öffnet für einen Sonntag ein Café in eurer WG. Gestaltet eine handgeschriebene Karte mit zwei Kaffees und einem regionalen Gebäck.','Was hat euch beim Bewirten Energie gegeben?'],
['Schreibende auf Zeit','Schreibt unabhängig voneinander über denselben Ausflug. Lest beim Frühstück die Texte vor und illustriert jeweils eine Szene aus dem Text der anderen Person.','Welche Erinnerung hat euch überrascht?'],
['Die eigene Ausstellung','Wählt je drei Momente des Jahres aus. Gebt jedem einen Titel und gestaltet eine kleine Ausstellung zu Hause. Ihr entscheidet zusammen, wen ihr einladet.','Welche Rolle möchtet ihr ins nächste Jahr mitnehmen?']
],[
['Die Stadt neu sehen','Geht von eurer WG los, als wärt ihr heute zugezogen. Kauft etwas auf dem Markt und sucht einen Ort zum Zeichnen. Schreibt eine Postkarte an euch selbst.','Was würdet ihr an eurer Stadt vermissen?'],
['Ein anderes Viertel','Verbringt einen Samstag in einem ungewohnten Stadtteil. Sucht ein Café, eine Laufstrecke und einen Treffpunkt für Sport. Skizziert eure Wege.','Würdet ihr hier spontan Leute kennenlernen?'],
['Ein Dorf in Reichweite','Fahrt mit dem Rad in ein Dorf vor der Stadt. Kauft für ein Picknick ein und testet den Weg zurück bei ganz normalem Alltagstempo.','Was wäre euch die Ruhe an zusätzlicher Fahrzeit wert?'],
['Leben am Fluss','Findet einen Weg am Wasser, den ihr zu Fuß oder mit dem Rad zurücklegen könnt. Zeichnet euer schönstes Ufer und schreibt drei Sätze über die Geräusche.','Was ändert die Nähe zum Wasser für euch?'],
['Zwischen Wald und Stadt','Verbindet einen Lauf am Waldrand mit einem Mittagessen in der nächsten Ortschaft. Schreibt dazu eine kleine Reportage aus zwei Perspektiven.','Wollt ihr morgens direkt ins Grüne oder lieber mitten ins Leben?'],
['Eine Stadt für Fahrräder','Erkundet einen neuen Ort komplett per Rad. Probiert Alltagswege aus und besucht eine offene Werkstatt, falls es eine gibt.','Welche Wege haben sich leicht angefühlt?'],
['Am Ozean','Plant bei eurer nächsten Reise ans Meer einen Tag ohne Urlaubsprogramm. Findet Brot, Kaffee, einen guten Platz zum Arbeiten und Zeit für die Wellen.','Würdet ihr hier auch einen verregneten Dienstag verbringen wollen?'],
['Eine Stadt mit vielen Stimmen','Besucht ein Straßenfest oder einen Markt. Fragt nach einer lokalen Spezialität und kocht sie gemeinsam nach.','Über welches Essen seid ihr ins Gespräch gekommen?'],
['Wohnen in Gemeinschaft','Sucht einen Tag der offenen Tür bei einem Wohnprojekt. Fragt nach Rückzug, Aufgaben und gemeinsamen Mahlzeiten. Zeichnet euren idealen Grundriss.','Was würdet ihr gern teilen, was soll privat bleiben?'],
['Eine kleine Kulturstadt','Sucht einen Ort mit einer Galerie, einem kleinen Kino oder einer Werkstatt. Besucht eine Veranstaltung und erkundet den Heimweg.','Welches Kulturangebot würdet ihr jede Woche nutzen?'],
['Der Alltagstest','Kehrt an euren bisherigen Lieblingsort zurück. Macht einen Einkauf, probiert einen Arbeitsweg und sucht einen Treffpunkt für einen trüben Abend.','Was bleibt vom ersten Eindruck?'],
['Unser Atlas','Legt eure Bilder, Notizen und Rezepte aus. Wählt jede Person für sich drei Orte aus und markiert, was ihr von dort nach Hause holen könnt.','Was könnt ihr schon jetzt in eurer WG verändern?']
],[
['Mut','Macht je eine Sache, die ihr bisher aufgeschoben habt. Filmt vorher und nachher ein kurzes Selbstporträt. Schneidet die vier Aufnahmen zu einem Kurzfilm.','Was hat den ersten Schritt leichter gemacht?'],
['Heimat','Fragt in der WG, welcher Gegenstand sich nach Heimat anfühlt. Fotografiert die Dinge und schreibt die Geschichten dazu.','Woran merkt ihr, dass ihr angekommen seid?'],
['Genuss','Kocht zwei Gerichte aus eurer Kindheit. Zeichnet die Zutaten und schreibt auf, welche Erinnerungen der erste Bissen weckt.','Was macht ein Essen für euch unvergesslich?'],
['Körper','Zeigt euch gegenseitig einen Lieblingsmoment aus Handball, Volleyball oder Yoga. Haltet die Bewegung in einer Folge kurzer Skizzen fest.','Wann fühlt ihr euch am meisten mit eurem Körper verbunden?'],
['Freiheit','Packt eine Fahrradtasche und entscheidet erst unterwegs über das Ziel. Zeichnet jeden Halt in ein gemeinsames Reisetagebuch.','Wie viel Planung braucht ihr, um euch frei zu fühlen?'],
['Verbundenheit','Verbringt einen Nachmittag mit einem Menschen, den ihr besser kennenlernen wollt. Gestaltet mit seinem Einverständnis ein Porträt aus Bild und Zitat.','Welcher Moment hat Nähe geschaffen?'],
['Schönheit','Sucht auf euren täglichen Wegen sieben Farben. Malt daraus eine Landschaft, die nur ihr beide erkennt.','Was habt ihr vorher übersehen?'],
['Zeit','Verbringt einen freien Vormittag ohne Uhr. Haltet auf Papier fest, wie lang sich Kaffee, Bewegung und Ruhe angefühlt haben.','Wofür hättet ihr gern mehr Zeit?'],
['Arbeit','Interviewt euch über einen guten Arbeitstag. Stellt euch vor, wie Kunst, Psychologie, Handwerk und Technik darin Platz finden. Zeichnet einen Tagesablauf.','Welcher Teil eurer Arbeit darf größer werden?'],
['Natur','Filmt denselben Ort morgens, mittags und abends je 20 Sekunden lang. Setzt daraus einen kleinen Naturfilm zusammen.','Welche Tageszeit wollt ihr öfter draußen verbringen?'],
['Liebe','Porträtiert euch gegenseitig bei etwas, das die andere Person besonders gern macht. Schreibt eine kurze Liebeserklärung dazu.','Was habt ihr dabei neu aneinander entdeckt?'],
['Zukunft','Gestaltet aus euren Werken ein kleines Buch. Schreibt auf die letzte Seite drei Dinge, für die ihr im nächsten Jahr bewusst Zeit reserviert.','Was soll auch an einem gewöhnlichen Montag bleiben?']
]]
chapters[2][6]=['Eine Farbe, eine Stadt','Wählt zusammen eine Farbe. Geht auf die Straße und fotografiert alles, was ihr in diesem Farbton entdeckt. Legt eure Bilder am Ende nebeneinander und gestaltet daraus eine Collage.','Wo ist euch eure Farbe unerwartet begegnet?']
chapters.push([
['Eine Woche offline','Schaltet die Smartphones für eine Woche aus. Legt vorher fest, wie ihr erreichbar bleibt. Führt stattdessen ein kleines Notizbuch.','Welchen digitalen Begleiter habt ihr wirklich vermisst?'],
['Unbekannte am Tisch','Ladet Menschen, die ihr kaum kennt, zum Essen ein. Bittet alle, eine Frage mitzubringen, die sie selbst gern gestellt bekämen.','Wann hat sich die Runde vertraut angefühlt?'],
['30 Tage Kunst','Veröffentlicht einen Monat lang jeden Tag eine Kleinigkeit. Ein Foto, vier Zeilen oder eine Zeichnung reichen. Stimmt vorher ab, für wen eure Werke sichtbar sind.','Was hat sich durch das Zeigen verändert?'],
['Einfach losradeln','Fahrt ohne festes Tagesziel los. Bei jedem Stopp wählt ihr abwechselnd die nächste Richtung. Plant genug Zeit für den Rückweg ein.','Welche Abzweigung hat sich gelohnt?'],
['Eine Woche anders wohnen','Fragt ein gemeinschaftliches Wohnprojekt, ob ihr eine Woche auf Probe mitleben könnt. Übernehmt eine Aufgabe beim Kochen oder im Garten.','Welche Regel würdet ihr für eure WG übernehmen?'],
['Ein Tag in deinen Händen','Eine Person plant einen ganzen Tag für die andere. Legt vorher Grenzen und Budget fest. Ein Nein ist immer möglich.','Was war schöner, entscheiden oder sich überraschen lassen?'],
['Kaffee für einen Tag','Organisiert einen kleinen Pop-up-Kaffeestand im Innenhof. Klärt die Nutzung mit den Nachbarn und sammelt Geschichten zum ersten Kaffee am Morgen.','Wen habt ihr dadurch kennengelernt?'],
['Ein neuer Rhythmus','Probiert einen Monat lang einen anderen Tagesrhythmus aus. Tauscht zum Beispiel die Zeiten für Sport und kreative Arbeit.','Wann passt ein ruhiger Moment besonders gut zu euch?']
])
const notes=[
'Filmt aus derselben Perspektive, wie sich das Licht am Fenster verändert.',
'Beginnt mit vier leeren Tellern. Am Ende erzählt jede Person, woher ihre Zutat kommt.',
'Filmt jede Abbiegung mit derselben Kamerabewegung. Schneidet die Richtungswechsel direkt aneinander.',
'Breitet den Inhalt beider Rucksäcke aus und nehmt von oben auf, was wieder eingepackt wird.',
'Lasst erst den Fluss hören. Zeigt das Wasser erst, wenn die erste Tasse eingeschenkt wird.',
'Nehmt den ersten und letzten Kilometer aus derselben Perspektive auf. Wie klingt eure Stimme danach?',
'Schneidet vom Rauschen einer Welle zum Zischen der Kaffeemaschine.',
'Beginnt mit den Händen, zeigt dann den Raum und erst zum Schluss das Gesicht. Lasst die Person das letzte Bild wählen.',
'Dreht drei Nahaufnahmen mit Originalton, vom Klicken der Schaltung über die Luftpumpe bis zum frei drehenden Rad.',
'Erzählt den Sonntag aus Sicht einer Tasse, vom leeren Regal bis zum Abwasch. Fragt eure Gäste nach ihrer liebsten Kaffeepause.',
'Lest beide Texte über dieselben Bilder. Wechselt die Stimme mitten in der Szene.',
'Geht mit der Kamera in einer einzigen Bewegung durch eure Ausstellung. Erzählt abwechselnd, was ihr seht.',
'Filmt die Postkarte auf dem Markt. Lest ihren Text auf dem Heimweg als Kommentar ein.',
'Verbindet drei Orte über ein wiederkehrendes Geräusch wie Laufschritte oder eine Fahrradklingel.',
'Filmt auf Hin- und Rückweg dasselbe Ortsschild. Dazwischen hört man nur die Dorfgeräusche.',
'Haltet die Kamera dicht über den Boden und zeigt die Umgebung nur als Spiegelung im Wasser.',
'Lasst das Rascheln im Wald langsam in Geschirrklappern übergehen.',
'Zählt vom Lenker aus alles, was euch unterwegs das Radfahren leicht macht.',
'Filmt für eine Minute den Blick aus dem Fenster, während ihr über euren idealen Arbeitstag sprecht.',
'Beginnt beim ersten Bissen und erzählt rückwärts, wie das Gericht zu euch kam.',
'Wechselt zwischen einer stillen Ecke und dem gemeinsamen Tisch. Lasst die Töne ineinanderlaufen.',
'Zeigt die Straße vor und nach der Veranstaltung. Erzählt auf dem Heimweg, was euch geblieben ist.',
'Stellt ein Bild vom ersten Besuch nach. Schneidet beide Perspektiven direkt hintereinander.',
'Fahrt mit der Kamera über eure Karte und blendet bei jedem Halt ein Erinnerungsfoto ein.',
'Nehmt zwei kurze Sprachnotizen auf, direkt davor und direkt danach. Hört sie am Abend zusammen an.',
'Beginnt mit einem winzigen Detail. Lasst die Stimme der Person den Gegenstand erklären, bevor man ihn ganz sieht.',
'Gebt den Kochlöffel von einer Szene in die nächste weiter. Wechselt dabei zwischen euren beiden Gerichten.',
'Filmt dieselbe Bewegung in Zeitlupe und in Echtzeit. Zeichnet die spannendste Haltung nach.',
'Filmt die Tour in fünf Einstellungen, eine davon beim Ankommen. Gebt jeder Einstellung ein Verb als Titel.',
'Lasst euer Gegenüber den Ort und die letzte Frage des Gesprächs aussuchen.',
'Startet mit einer einzigen Farbfläche. Wechselt zwischen Nahaufnahme und Straßenszene und endet mit eurer Collage.',
'Nehmt für jede Tätigkeit nur den Anfang und das Ende auf. Ratet beim Anschauen die Dauer.',
'Stellt euch im Wechsel dieselbe Frage und schneidet die Antworten wie einen Dialog zusammen.',
'Stellt die Kamera jedes Mal auf dieselbe Markierung. So springt nur das Licht, wenn ihr die Bilder verbindet.',
'Zeigt zuerst, wie ihr zeichnet. Zeigt eure Porträts erst, wenn die andere Person sie zum ersten Mal sieht.',
'Filmt, wie ihr das Buch umblättert. Lasst die letzte Seite lange genug stehen, um sie zu lesen.',
'Dreht mit einer separaten Kamera oder zeigt nach der Woche nur eure Notizbücher und lest drei Sätze vor.',
'Filmt nur den gedeckten Tisch. Lest dazu die Fragen vor, die das Gespräch in Gang gebracht haben.',
'Fotografiert alle Werke aus demselben Winkel und macht daraus einen kurzen Zeitraffer.',
'Zeichnet die Strecke später aus dem Gedächtnis. Vergleicht eure Karten vor der Kamera.',
'Fragt vor dem Filmen um Erlaubnis. Nehmt eine Alltagshandlung auf, die euch beide überrascht hat.',
'Lasst die überraschte Person vor jedem Halt raten, was als Nächstes passiert.',
'Haltet das Geräusch der ersten und letzten Tasse fest und lasst dazwischen drei Begegnungen aufblitzen.',
'Filmt denselben Ort zur alten und zur neuen Uhrzeit. Sprecht darüber, was sich besser anfühlt.'
]
const captions=[
'Ein Fenster, sieben Zeichnungen.','Ein Abend mit vier Geschichten.','eure Stadt auf zwei Rädern.','Ein Wochenende aus dem Rucksack.','Frühstück und Yoga am Wasser.','Eine Nacht unterwegs mit dem Rad.','Zwischen Wellen und Alltag.','Ein Leben in einer Minute.','Gemeinsam ein Fahrrad reparieren.','Die WG wird zum Sonntagscafé.','Ein Ausflug aus zwei Perspektiven.','Eure Werke an einer Wand.',
'Als Fremde durch die eigene Stadt.','Einen Samstag lang woanders wohnen.','Ein Picknick jenseits der Stadtgrenze.','Ein Tag entlang des Wassers.','Ein Waldlauf und ein Mittagessen.','Alltagswege auf zwei Rädern testen.','Ein gewöhnlicher Tag am Meer.','Lokale Gerichte und ihre Geschichten.','Ein Blick in ein gemeinsames Zuhause.','Ein Abend zwischen Kino und Galerie.','Zurück am Lieblingsort.','Eine Karte eurer Lieblingsorte.',
'Vor und nach dem ersten Schritt.','Lieblingsdinge aus der WG.','Zwei Rezepte aus eurer Kindheit.','Bewegung in Skizzen festhalten.','Ein Reisetagebuch ohne feste Route.','Ein Porträt aus Bild und Zitat.','Eine Fotocollage in eurer Farbe.','Ein Vormittag ohne Uhr.','Euren liebsten Arbeitstag entwerfen.','Ein Ort in drei Lichtstimmungen.','Zeichnet euch gegenseitig.','Ein Buch aus euren Erlebnissen.',
'Den Alltag ohne Smartphone testen.','Neue Gäste, ungewohnte Fragen.','Jeden Tag etwas Kleines zeigen.','Unterwegs über das Ziel entscheiden.','In einer Gemeinschaft mitleben.','Sich einen Tag überraschen lassen.','Ein Pop-up-Café im Hof.','Eure Tageszeiten neu verteilen.'
]
window.catalog=chapters.flat().map(([title,how,ask],id)=>({title,how,ask,id,pic:id<36?id:[31,1,0,28,20,34,9,22][id-36],note:notes[id],caption:captions[id],series:Math.floor(id/12)}))
})()
;[
['Yoga','Ein kleiner Flow am Morgen.','Wählt eine kurze Abfolge, die sich für euch gut anfühlt. Rollt täglich die Matte aus und wiederholt sie in eurem Tempo.','Filmt die Matte an drei verschiedenen Orten. Beginnt jedes Mal mit derselben Bewegung.'],
['Meditation','Ein stiller Moment am Tag.','Setzt euch jeden Tag für einige Minuten ans Fenster. Beobachtet euren Atem und schreibt danach ein Wort auf.','Verbindet 30 ruhige Einstellungen mit den 30 Wörtern.'],
['Lesen','Ein paar Seiten, jeden Tag.','Lest täglich zehn Minuten. Markiert eine Stelle und erzählt euch abends in eigenen Worten, was euch daran berührt.','Lasst den wachsenden Stapel gelesener Seiten zum Zeitraffer werden.'],
['Tanzen','Eine Küche, ein Tanz pro Tag.','Tanzt jeden Tag ein Lied lang. Erfindet abwechselnd einen Schritt und nehmt ihn in eure gemeinsame Choreografie auf.','Stellt die Kamera jeden Tag an denselben Ort und schneidet die Bewegungen ineinander.'],
['Singen oder Ukulele','Jeden Tag ein bisschen mehr Klang.','Wählt Stimme oder Ukulele. Nehmt euch täglich ein paar Minuten für eine eigene kleine Melodie oder eine Übung.','Vergleicht eine Aufnahme vom ersten Tag mit einer vom letzten.'],
['My muscles are getting bigga','Ein tägliches Ritual für mehr Kraft.','Verabredet euch zu einem kurzen Bewegungsritual. Wechselt zwischen Kraftübungen, Mobilität und ruhigen Erholungstagen.','Filmt dieselbe Bewegung zu Beginn und zum Abschluss. Erzählt, was sich anders anfühlt.'],
['Video','Jeden Tag eine Einstellung.','Nehmt jeden Tag einen fünf Sekunden langen Clip auf. Variiert Licht, Perspektive und Abstand zum Motiv.','Schneidet die 30 Clips in der Reihenfolge der Aufnahmen zu einem kleinen Film.'],
['Briefe oder Anrufe','Ein Lebenszeichen am Tag.','Schreibt täglich einen Brief oder ruft jemanden an. Beginnt mit einer ganz konkreten Erinnerung an diese Person.','Fotografiert Briefumschläge ohne Adressen. Erzählt, wie sich das Wiedersehen oder Wiederhören angefühlt hat.'],
['Podcast · Todos mis paticos','30 kleine Folgen aus eurem Leben.','Nehmt täglich eine kurze Folge auf. Stellt euch je eine Frage, erzählt eine Beobachtung oder lasst jemanden mit dessen Einverständnis zu Wort kommen.','Wählt aus jeder Folge einen Satz und montiert daraus eine gemeinsame Rückschau.'],
['Aussortieren','Jeden Tag ein kleines Stück Platz.','Nehmt euch eine Schublade, ein Regal oder nur einen Gegenstand vor. Entscheidet, was bleiben, repariert oder weitergegeben werden soll.','Zeigt jeden Tag ein Objekt und erzählt einen Satz über seine Geschichte.'],
['Spanisch oder eine andere Sprache','Ein neuer Satz pro Tag.','Wählt eure Sprache. Lernt täglich einen Satz und benutzt ihn gleich beim Kochen, unterwegs oder beim Frühstück.','Führt am letzten Tag ein kurzes Gespräch aus euren Lieblingssätzen.'],
['Musik & Performance','Euer Lieblingssong auf der eigenen Bühne.','Hört jeden Tag bewusst ein Lied. Sammelt Favoriten und probiert Gesten, Kostüme und Bühnenideen. Am Tag 30 präsentiert ihr einander euren Lieblingssong mit einer eigenen Performance.','Haltet die Vorbereitung und eure Reaktionen fest. Gestaltet ein Plakat für euren Auftritt.']
].forEach(([title,caption,how,note],i)=>catalog.push({id:44+i,pic:36+i,series:4,title,caption,how,note,ask:'Was hat sich durch die Wiederholung verändert? Was möchtet ihr beibehalten?'}))
