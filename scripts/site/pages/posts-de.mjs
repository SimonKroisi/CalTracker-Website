import { table, n, SRC } from '../html.mjs';
import { covers } from './posts-en.mjs';
const { W, bg, txt } = covers;
const STORE = {
  yazio: ['YAZIO im App Store', 'https://apps.apple.com/de/app/yazio-kalorien-z%C3%A4hler-di%C3%A4t/id946099227'],
  fddb: ['Fddb im App Store', 'https://apps.apple.com/de/app/fddb-ki-kalorienz%C3%A4hler-di%C3%A4t/id1105332761'],
  cron: ['Cronometer im App Store', 'https://apps.apple.com/de/app/kalorien-z%C3%A4hler-cronometer/id1145935738'],
  fat: ['FatSecret im App Store', 'https://apps.apple.com/de/app/kalorienz%C3%A4hler-von-fatsecret/id347184248'],
  mfp: ['MyFitnessPal im App Store', 'https://apps.apple.com/de/app/myfitnesspal-calorie-counter/id341232718'],
  ont: ['OpenNutriTracker auf GitHub', 'https://github.com/simonoppowa/OpenNutriTracker'],
};

export const gratis = {
  lang: 'de', path: '/de/blog/kalorienzaehler-app-kostenlos-ohne-abo/', alt: { lang: 'en', path: '/blog/calorie-tracker-without-subscription/' }, tag: 'Ratgeber', short: 'Kalorienzähler-App kostenlos und ohne Abo',
  title: 'Kalorienzähler-App kostenlos ohne Abo: Was ist gratis?',
  desc: 'Welche Kalorienzähler-App ist wirklich kostenlos und ohne Abo nutzbar? Was du zum Zählen brauchst, was oft kostet und fünf Wege, die dauerhaft gratis sind.',
  h1: 'Kalorienzähler-App kostenlos und ohne Abo: Was du wirklich gratis bekommst',
  card: 'Zum Kalorienzählen brauchst du kein Abo. Was gratis sein sollte, was meist kostet und fünf Wege, die dauerhaft funktionieren.',
  cover: ['guide', `${bg}<rect x="98" y="30" width="124" height="74" rx="14" fill="${W}0.22)"/><rect x="98" y="46" width="124" height="14" fill="${W}0.4)"/><circle cx="160" cy="72" r="27" fill="#fff"/>${txt(160, 80, '0 €', 20, '#2E7D32')}`],
  tldr: '<strong>Kurz gesagt:</strong> Du brauchst nur Lebensmittelsuche, Barcode-Scanner, gespeicherte Mahlzeiten und eine Tagessumme. Das alles gibt es ohne Abo bei <strong>Fddb</strong>, <strong>FatSecret</strong>, <strong>Cronometer</strong>, <strong>CalTracker</strong> (unsere App) und <strong>OpenNutriTracker</strong> (Stand Jänner 2027). Nur die Fotoerkennung mit KI kostet fast überall Geld.',
  body: `    <p>Im App Store nennt sich fast jeder Kalorienzähler „gratis“. Dann installierst du ihn, beantwortest 25 Fragen und landest vor einem Preis. Hier steht, woran du vorher erkennst, was du ohne Abo nutzen kannst.</p>
    <p>Wir bauen selbst eine der genannten Apps, nämlich <strong>CalTracker</strong>. Deshalb halten wir uns an Dinge, die du in ein paar Minuten selbst nachprüfen kannst.</p>
    <h2>Was du brauchst und was nur nett ist</h2>
${table(['Funktion', 'Brauchst du das?', 'Meist gratis?'], [
    ['Lebensmittelsuche', 'Ja', 'Ja'], ['Barcode-Scanner', 'Ja, spart am meisten Zeit', 'Je nach App'], ['Gespeicherte Mahlzeiten', 'Ja, man isst oft dasselbe', 'Meistens'], ['Kalorien und Makros pro Tag', 'Ja', 'Ja, eigene Makro-Ziele kosten oft extra'],
    ['Gewichtsverlauf', 'Ja, er zeigt, ob dein Ziel stimmt', 'Ja'], ['Fotoerkennung mit KI', 'Bequem, aber nicht nötig', 'Selten, oder nur wenige Scans'], ['Vitamine und Mineralstoffe', 'Nur mit bestimmtem Ziel', 'Bei Cronometer'], ['Ernährungspläne und Rezepte', 'Geschmackssache', 'Selten'],
  ])}
    <p>Sind die ersten fünf Zeilen gratis, kannst du mit der App abnehmen, ohne je etwas zu zahlen.</p>
    <h2>Warum die Fotoerkennung fast nie gratis ist</h2>
    <p>Eine Suche in der Datenbank kostet den Anbieter so gut wie nichts. Eine Fotoanalyse läuft auf gemieteten Servern und kostet jedes Mal Geld. Verspricht eine App unbegrenzte KI gratis, verdient sie anders daran: mit Werbung, mit deinen Daten oder mit einem Limit, das du erst später bemerkst. Bei CalTracker bekommst du zehn Scans zum Ausprobieren. Danach gehören Fotos zu Pro, alles andere bleibt gratis.</p>
    <h2>Fünf Wege ohne Abo</h2>
    <h3>Fddb</h3>
    <p>Der Klassiker aus Deutschland mit sehr vielen Produkten aus dem deutschen Handel und Barcode-Scanner. Die Grundfunktionen reichen zum Zählen. Premium kostet laut App Store je nach Aktion 19,99 bis 39,99 € im Jahr.</p>
    <h3>FatSecret</h3>
    <p>Tagebuch, Barcode-Scanner, Rezepte und Community. Die App wirkt etwas altmodisch und zeigt Werbung, dafür ist Premium wirklich freiwillig.</p>
    <h3>Cronometer</h3>
    <p>Die meisten Nährwerte von allen und ein gratis Barcode-Scanner. Bei deutschen und österreichischen Produkten berichten Nutzerinnen und Nutzer von Lücken.</p>
    <h3>CalTracker</h3>
    <p>Unsere App. Suche, Barcode-Scanner, Makros, gespeicherte Mahlzeiten, Gewicht, Wasser, Schritte, Widgets und Freunde sind gratis, ohne Limit bei den Einträgen. Grundnahrungsmittel findest du auch ohne Internet, für Österreich, Deutschland und die Schweiz mit Werten aus dem Bundeslebensmittelschlüssel. Du brauchst ein Konto, und Rezepte gibt es nicht.</p>
    <h3>OpenNutriTracker</h3>
    <p>Open Source, ohne Werbung und ohne Konto. Dafür gibt es weniger Funktionen und keinen Abgleich zwischen Geräten.</p>
    <h2>So erkennst du ein falsches „gratis“</h2>
    <ul>
      <li><strong>Schau auf die In-App-Käufe</strong> im Store. Wochen-Abos sind ein Warnsignal: 6,99 € pro Woche sind über 360 € im Jahr.</li>
      <li><strong>Schließ die Bezahlseite.</strong> Gibt es nach den Fragen kein X und kein „Gratis weiter“, dann gibt es auch keine Gratisversion, nur eine Testphase.</li>
      <li><strong>Lies die neuesten Bewertungen.</strong> Wandert eine Funktion hinter die Bezahlschranke, steht es dort zuerst.</li>
      <li><strong>Scan am ersten Tag ein Produkt.</strong> Manche Apps geben dir den Scanner ein paar Tage und sperren ihn dann.</li>
    </ul>
    <h2>Wann sich Bezahlen lohnt</h2>
    <p>Spart dir eine App jeden Tag fünf Minuten, sind 40 € im Jahr fair. Auch wenn du nur mit Fotos dranbleibst, ist das Geld gut angelegt. Nutze aber zuerst zwei Wochen die Gratisversion. Trägst du an zehn von 14 Tagen etwas ein, sitzt die Gewohnheit. Wenn nicht, hätte das Abo auch nicht geholfen.</p>
    <p>Startest du eine Testphase, stell dir eine Erinnerung für den Tag davor. Du kannst auf iPhone und Android auch gleich nach dem Start kündigen und die restlichen Tage trotzdem nutzen.</p>
    <h2>Fang mit deiner Zahl an</h2>
    <p>Bevor du eine App aussuchst, finde heraus, wie viel du essen solltest. Der <a href="/de/tools/kalorienrechner/">Kalorienrechner</a> und der <a href="/de/tools/kaloriendefizit-rechner/">Kaloriendefizit-Rechner</a> laufen im Browser und ohne Anmeldung. Das Ergebnis kannst du in jede App eintragen.</p>`,
  faq: [['Welche Kalorienzähler-App ist komplett kostenlos?', 'OpenNutriTracker ist vollständig gratis und Open Source. Fddb, FatSecret, Cronometer und CalTracker haben Gratisversionen, die du dauerhaft nutzen kannst.'],
    ['Welcher Kalorienzähler hat einen kostenlosen Barcode-Scanner?', 'Fddb, FatSecret, Cronometer, CalTracker und OpenNutriTracker, Stand Jänner 2027. Bei MyFitnessPal zählt der Barcode-Scanner zu Premium.'],
    ['Ist CalTracker kostenlos?', 'Ja, ohne Ablaufdatum. Suche, Barcode-Scanner, Makros, Gewicht, Wasser und Schritte sind gratis, dazu zehn KI-Scans insgesamt. Pro kostet 4,99 € im Monat oder 39,99 € im Jahr.'],
    ['Kann ich auch ohne App Kalorien zählen?', 'Ja. Eine Liste mit deinen üblichen Mahlzeiten oder eine Tabelle reicht. Eine App erspart dir vor allem das Nachschlagen.']],
  sources: [STORE.fddb, STORE.fat, STORE.cron, STORE.mfp, STORE.ont],
  cta: ['Gratis und ohne Ablaufdatum', 'Suche, Barcode-Scanner, Makros und Gewicht kosten bei CalTracker nichts, und es läuft keine Testphase ab.'],
  tools: ['kalorienrechner', 'kaloriendefizit', 'makro'],
};

export const foto = {
  lang: 'de', path: '/de/blog/kalorienzaehler-mit-foto-ki/', tag: 'Ratgeber', short: 'Kalorien zählen per Foto: Was die KI kann',
  title: 'Kalorien zählen per Foto: Was KI-Apps wirklich können',
  desc: 'Kalorienzähler mit Foto und KI: wie genau die Schätzung ist, wo sie danebenliegt, was du selbst ergänzen solltest und was die Apps kosten.',
  h1: 'Kalorien zählen per Foto: Was die KI kann und was nicht',
  card: 'Foto machen, Kalorien sehen. Wie genau das ist, welche Zutaten die KI nie sieht und wie du mit drei Handgriffen bessere Werte bekommst.',
  cover: ['guide', `${bg}<g stroke="${W}0.9)" stroke-width="3" stroke-linecap="round" fill="none"><path d="M112 32H96v16M208 32h16v16M112 104H96V88M208 104h16V88"/></g><circle cx="160" cy="68" r="30" fill="#fff"/><circle cx="150" cy="62" r="8" fill="#81C784"/><circle cx="169" cy="60" r="6" fill="#FFB74D"/><ellipse cx="161" cy="78" rx="12" ry="6" fill="#A1887F"/>`],
  tldr: '<strong>Kurz gesagt:</strong> KI-Apps erkennen Lebensmittel auf Fotos gut, die Menge müssen sie schätzen. Rechne mit <strong>10 bis 25 % Abweichung</strong> pro Mahlzeit. Öl, Butter und Soßen sieht die Kamera kaum, die trägst du selbst nach. Für unterwegs ist ein Foto ideal, für Verpacktes ist der Barcode genauer.',
  body: `    <p>Teller fotografieren, kurz warten, Kalorien ablesen. Das klingt nach Werbung, funktioniert inzwischen aber erstaunlich gut. Exakt ist es trotzdem nicht. Wir bauen mit <strong>CalTracker</strong> selbst so eine App und sagen dir hier, wo die Grenzen liegen.</p>
    <h2>Was auf dem Foto passiert</h2>
    <ol>
      <li><strong>Erkennen:</strong> Die KI findet heraus, was auf dem Teller liegt, zum Beispiel Schnitzel, Erdäpfelsalat und eine Zitronenscheibe.</li>
      <li><strong>Menge schätzen:</strong> Aus Tellergröße, Besteck und Erfahrung schätzt sie das Gewicht. Das ist der schwierigste Teil.</li>
      <li><strong>Nährwerte zuordnen:</strong> Gewicht mal Kalorien pro 100 g ergibt die Kalorien.</li>
    </ol>
    <p>Die Fehler entstehen fast immer beim zweiten Schritt. Ein Foto ist flach. Wie tief die Schüssel ist oder was unter dem Salat liegt, kann niemand sehen.</p>
    <h2>Wie genau ist das?</h2>
${table(['Essen', 'Typische Abweichung', 'Warum'], [['Ein Apfel, ein Ei, eine Semmel', 'Gering', 'Größe ist bekannt'], ['Teller mit getrennten Beilagen', 'Etwa 10–15 %', 'Alles sichtbar'], ['Nudeln mit Soße, Reispfanne', 'Etwa 15–25 %', 'Öl und Menge schwer zu sehen'], ['Eintopf, Curry, Auflauf', '25 % und mehr', 'Zutaten verdeckt'], ['Smoothie, Kaffee mit Sirup', 'Sehr unterschiedlich', 'Inhalt unsichtbar']])}
    <p>Das sind Erfahrungswerte und keine Garantie. Sei vorsichtig, wenn eine App „99 % genau“ verspricht. Zum Vergleich: In einer Studie gaben Menschen, die trotz Diät nicht abnahmen, im Schnitt fast die Hälfte ihrer Kalorien nicht an. Eine ehrliche Schätzung mit 20 % Fehler ist also viel besser als eine vergessene Mahlzeit.</p>
    <h2>Drei Handgriffe für bessere Werte</h2>
    <ul>
      <li><strong>Schräg von oben fotografieren,</strong> mit Besteck oder einem Glas im Bild. Das gibt der KI einen Maßstab.</li>
      <li><strong>Dazuschreiben, was man nicht sieht.</strong> „In zwei Esslöffeln Öl gebraten“ macht gut 240 kcal aus.</li>
      <li><strong>Kurz drüberschauen.</strong> Steht dort Reis und du hast Couscous, korrigier es. Das dauert fünf Sekunden.</li>
    </ul>
    <h2>Foto, Barcode oder Suche?</h2>
${table(['Situation', 'Am besten'], [['Verpacktes Produkt', 'Barcode, das sind die Werte des Herstellers'], ['Selbst gekocht', 'Zutaten abwiegen und einmal als Mahlzeit speichern'], ['Restaurant, Kantine, bei Freunden', 'Foto'], ['Immer gleiches Frühstück', 'Gespeicherte Mahlzeit'], ['Snack zwischendurch', 'Suche oder Foto']])}
    <p>Du musst dich also nicht entscheiden. Wer alles mischt, ist am schnellsten und am genauesten.</p>
    <h2>Was kostet ein Kalorienzähler mit Foto?</h2>
    <p>Jede Analyse kostet den Anbieter Geld, deshalb ist unbegrenztes Scannen praktisch nie gratis. Cal AI kostet laut US-Store 9,99 $ im Monat oder 29,99 $ im Jahr. Bei MyFitnessPal gehört der Foto-Scan zu Premium. Bei CalTracker sind zehn Scans gratis. Mit Pro für 4,99 € im Monat oder 39,99 € im Jahr fotografierst du im Rahmen normaler Nutzung, so oft du willst. Suche und Barcode-Scanner bleiben in jedem Fall gratis. (Stand Jänner 2027)</p>
    <h2>Was passiert mit deinen Fotos?</h2>
    <p>Die Analyse läuft bei allen großen Apps auf Servern, das Bild verlässt also dein Handy. Lies kurz in der Datenschutzerklärung nach, wer es verarbeitet und wie lange es gespeichert wird. Fotografier am besten nur den Teller und keine Menschen daneben.</p>
    <h2>Für wen lohnt es sich?</h2>
    <p>Für alle, die das Eintragen nervt und die deshalb immer wieder aufhören. Ein Foto senkt die Hürde, und Dranbleiben zählt mehr als die letzten 50 kcal. Möchtest du vor einem Wettkampf aufs Gramm genau sein, nimm weiter die Waage.</p>`,
  faq: [['Wie genau sind Kalorienzähler-Apps mit Foto?', 'Meistens liegen sie 10 bis 25 % daneben. Bei einzelnen, gut sichtbaren Lebensmitteln sind sie genauer, bei Eintöpfen und Soßen ungenauer.'],
    ['Gibt es einen kostenlosen Kalorienzähler mit Foto?', 'Dauerhaft und unbegrenzt kaum, weil jede Analyse Geld kostet. CalTracker enthält zehn KI-Scans gratis. Suche, Barcode und Makros sind dort ohne Limit kostenlos.'],
    ['Erkennt die KI österreichisches Essen?', 'Bekannte Gerichte wie Schnitzel, Knödel oder Kaiserschmarrn erkennt sie in der Regel. Bei Varianten hilft es, den Namen dazuzuschreiben.'],
    ['Kann ich das Ergebnis ändern?', 'In CalTracker ja. Du kannst vor der Analyse eine Beschreibung ergänzen und danach jedes Lebensmittel und jede Menge anpassen.']],
  sources: [SRC.lichtman, STORE.mfp, ['Cal AI im App Store', 'https://apps.apple.com/us/app/cal-ai-calorie-tracker/id6480417616']],
  cta: ['Zehn Fotos gratis ausprobieren', 'Fotografier deine nächste Mahlzeit mit CalTracker und schau, wie nah die Schätzung kommt. Suche und Barcode-Scanner bleiben immer gratis.'],
  tools: ['kalorienrechner', 'roh-gekocht', 'makro'],
};

// [Name, kcal/100 g, E, KH, F, Portion in g, Portionstext]; BLS 4.0, Wiener Schnitzel USDA
const AT = {
  wurst: [['Leberkäse', 295, 11.8, .2, 27.4, 100, '1 Scheibe, 100 g'], ['Debreziner', 330, 23.3, 0, 26.3, 50, '1 Stück, 50 g'], ['Döner', 177, 11.2, 20, 5.3, 350, '1 Stück, 350 g'], ['Hühnerdöner', 199, 13.1, 18, 7.9, 350, '1 Stück, 350 g']],
  haupt: [['Wiener Schnitzel', 238, 27.3, 9.9, 9.2, 150, '150 g'], ['Cordon bleu', 229, 21.9, 8.3, 11.9, 180, '180 g'], ['Backhendl', 191, 23.1, 6.1, 8.1, 150, '150 g'], ['Schweinsbraten', 264, 27.2, 0, 17.2, 150, '150 g, ohne Saft'], ['Tafelspitz', 181, 30.3, 0, 6.6, 150, '150 g'], ['Gulasch', 133, 13.2, 3, 7.5, 300, '300 g'], ['Fleischlaibchen', 297, 17.2, 8.4, 21.4, 140, '2 Stück, 140 g'], ['Käsespätzle', 155, 8, 16.6, 5.8, 350, '350 g'], ['Schinkenfleckerl', 204, 11.5, 19.4, 8.6, 300, '300 g']],
  beilage: [['Semmelknödel', 179, 7.5, 21.7, 6.6, 100, '1 Stück, 100 g'], ['Erdäpfelknödel', 98, 3.5, 18.2, .9, 90, '1 Stück, 90 g'], ['Speckknödel', 201, 7.6, 21.5, 9, 120, '1 Stück, 120 g'], ['Erdäpfelsalat mit Mayonnaise', 154, 1.6, 10.1, 11.4, 200, '200 g'], ['Geröstete Erdäpfel', 221, 2.9, 22.5, 12.7, 200, '200 g'], ['Pommes frites', 203, 2.9, 25.9, 9, 150, '150 g'], ['Semmel', 280, 10.1, 54, 1.8, 55, '1 Stück, 55 g'], ['Frittatensuppe', 54, 2.1, 5.1, 2.7, 300, '1 Teller, 300 g'], ['Leberknödelsuppe', 69, 4.7, 4, 3.7, 300, '1 Teller, 300 g']],
  suess: [['Kaiserschmarrn', 250, 8.1, 23.4, 13.2, 300, '300 g'], ['Germknödel', 287, 7.1, 41, 9.7, 200, '1 Stück, 200 g'], ['Topfenstrudel', 300, 11.1, 34.1, 12.6, 150, '1 Stück, 150 g'], ['Apfelstrudel', 265, 3.7, 34.5, 11.6, 150, '1 Stück, 150 g'], ['Marmeladepalatschinke', 263, 7.4, 33.1, 10.8, 90, '1 Stück, 90 g'], ['Schokoladetorte (Sacher-Art)', 432, 8, 47.5, 22.6, 100, '1 Stück, 100 g'], ['Krapfen', 336, 7.3, 41.9, 14.8, 60, '1 Stück, 60 g'], ['Vanillekipferl', 543, 8.5, 51.4, 33, 6, '1 Stück, 6 g']],
  trink: [['Bier', 38, 0, 0, 0, 500, '1 Krügerl, 0,5 l'], ['Radler', 38, 0, 0, 0, 500, '0,5 l'], ['Weißer Spritzer', 33, 0, 0, 0, 250, '0,25 l']],
};
const at = (k, drinks) => table(drinks ? ['Getränk', 'Menge', 'Kalorien'] : ['Gericht', 'Portion', 'Kalorien', 'Eiweiß', 'Kohlenhydrate', 'Fett'],
  AT[k].map((x) => [x[0], x[6], `<strong>${n('de', x[1] * x[5] / 100)} kcal</strong>`, ...(drinks ? [] : [2, 3, 4].map((i) => `${n('de', x[i] * x[5] / 100)} g`))]));
export const austria = {
  lang: 'de', path: '/de/blog/kalorien-oesterreichisches-essen/', tag: 'Ratgeber', short: 'Kalorien in österreichischem Essen',
  title: 'Kalorien in österreichischem Essen: die große Tabelle',
  desc: 'Wie viele Kalorien haben Schnitzel, Leberkäsesemmel, Knödel, Döner und Kaiserschmarrn? Tabelle mit 33 österreichischen Klassikern, Portionen und Makros.',
  h1: 'Kalorien in österreichischem Essen: Tabelle mit 33 Klassikern',
  card: 'Schnitzel, Leberkäsesemmel, Knödel, Kaiserschmarrn und Krügerl: echte Portionen mit Kalorien und Makros.',
  cover: ['guide', `${bg}<ellipse cx="160" cy="94" rx="76" ry="14" fill="${W}0.28)"/><path d="M104 82c-6-22 18-38 42-34 16-12 52-8 62 12 10 18-4 32-24 32h-58c-12 0-20-2-22-10z" fill="#FFCC80"/><path d="M188 52a16 16 0 0 1 26 18z" fill="#FFF176"/><g fill="#fff" opacity=".7"><circle cx="132" cy="68" r="3"/><circle cx="152" cy="62" r="3"/><circle cx="160" cy="80" r="3"/><circle cx="178" cy="70" r="3"/></g>`],
  tldr: `<strong>Kurz gesagt:</strong> Eine <strong>Leberkäsesemmel</strong> hat rund ${n('de', 295 + 154)} kcal, ein <strong>Wiener Schnitzel</strong> ohne Beilage ${n('de', 238 * 1.5)}, ein <strong>Semmelknödel</strong> 179, ein <strong>Döner</strong> ${n('de', 177 * 3.5)} und eine Portion <strong>Kaiserschmarrn</strong> ${n('de', 750)} kcal. Entscheidend sind meist Beilage, Fett und Getränk.`,
  body: `    <p>Die meisten Kalorientabellen im Netz kennen Cheeseburger und Bagels, aber keine Schinkenfleckerl. Hier findest du, was in Österreich tatsächlich auf den Teller kommt, gerechnet auf normale Portionen.</p>
    <p>Die Nährwerte stammen aus dem deutschen Bundeslebensmittelschlüssel (beim Schnitzel aus der US-Datenbank USDA). Es sind Durchschnittswerte. Dein Wirtshaus kocht vielleicht üppiger, rechne dort ruhig 20 % dazu.</p>
    <h2>Würstelstand und Imbiss</h2>
${at('wurst')}
    <h3>Wie viele Kalorien hat eine Leberkäsesemmel?</h3>
    <p>Rund <strong>${n('de', 295 + 154)} kcal</strong>: 295 kcal für 100 g Leberkäse und 154 kcal für die Semmel. Süßer Senf bringt etwa 15 kcal dazu. Oft ist die Scheibe aber dicker. Mit 150 g Leberkäse sind es schon rund ${n('de', Math.round((295 * 1.5 + 154) / 10) * 10)} kcal.</p>
    <h2>Hauptspeisen</h2>
${at('haupt')}
    <h3>Schnitzel: Die Beilage entscheidet</h3>
    <p>Das Schnitzel selbst hat ${n('de', 238 * 1.5)} kcal und 41 g Eiweiß. Mit Pommes kommst du auf rund ${n('de', Math.round((238 * 1.5 + 203 * 1.5) / 10) * 10)} kcal, mit einem grünen Salat bleibst du bei etwa 400. Im Wirtshaus liegen oft zwei Stück oder 250 g auf dem Teller, dann verdoppelt sich die Rechnung fast.</p>
    <h2>Beilagen und Suppen</h2>
${at('beilage')}
    <p>Der Erdäpfelsalat nach Wiener Art mit Suppe statt Mayonnaise hat deutlich weniger Kalorien als in der Tabelle, je nach Ölmenge etwa die Hälfte bis zwei Drittel.</p>
    <h2>Mehlspeisen</h2>
${at('suess')}
    <p>Kaiserschmarrn und Germknödel sind eine ganze Mahlzeit und kein Nachtisch. Ein Vanillekipferl klingt mit 33 kcal harmlos, nur isst niemand eines. Zehn Stück sind ${n('de', 543 * .6)} kcal.</p>
    <h2>Getränke</h2>
${at('trink', true)}
    <p>Drei Krügerl an einem Abend sind ${n('de', 570)} kcal, also so viel wie eine Mahlzeit. Alkohol macht außerdem hungrig, und der Würstelstand liegt am Heimweg.</p>
    <h2>So passt das Wirtshaus in dein Ziel</h2>
    <ul>
      <li><strong>Plane von hinten.</strong> Weißt du, dass es am Abend Schweinsbraten gibt, iss mittags leichter und mit viel Eiweiß.</li>
      <li><strong>Tausch eine Sache.</strong> Salat statt Pommes oder Spritzer statt Bier spart 100 bis 250 kcal, und das Schnitzel bleibt.</li>
      <li><strong>Nimm die halbe Portion.</strong> Viele Gasthäuser bieten kleine Portionen an, auch wenn es nicht auf der Karte steht.</li>
      <li><strong>Zähl die Woche.</strong> Ein Abend mit 800 kcal zu viel verteilt sich auf sieben Tage. Wie viel Spielraum du hast, zeigt der <a href="/de/tools/kalorienrechner/">Kalorienrechner</a>.</li>
    </ul>`,
  faq: [['Wie viele Kalorien hat ein Wiener Schnitzel?', `Ein Schnitzel mit 150 g hat rund ${n('de', 238 * 1.5)} kcal und 41 g Eiweiß. Mit Pommes sind es etwa 660 kcal.`],
    ['Wie viele Kalorien hat eine Leberkäsesemmel?', 'Rund 450 kcal mit 100 g Leberkäse, rund 600 kcal mit einer dicken Scheibe von 150 g.'],
    ['Wie viele Kalorien hat ein Döner?', 'Ein Döner mit 350 g hat im Schnitt 620 kcal, mit Huhn rund 700 kcal. Viel Soße kann weitere 100 bis 150 kcal bringen.'],
    ['Wie viele Kalorien hat ein Semmelknödel?', 'Ein Semmelknödel mit 100 g hat 179 kcal. Ein Erdäpfelknödel mit 90 g hat nur etwa 90 kcal.'],
    ['Wie viele Kalorien hat ein Kaiserschmarrn?', 'Eine Hauptspeise mit 300 g hat rund 750 kcal. Zwetschkenröster kommt noch dazu, je nach Zucker etwa 100 kcal.']],
  sources: [SRC.bls, SRC.usda],
  cta: ['Topfen, Semmel und Erdäpfel schon drin', 'CalTracker kennt österreichische Lebensmittel und Gerichte und findet Grundnahrungsmittel auch ohne Internet. Suche und Barcode-Scanner sind gratis.'],
  tools: ['kalorienrechner', 'kaloriendefizit', 'roh-gekocht'],
};

export const yazio = {
  lang: 'de', path: '/de/blog/yazio-alternative/', tag: 'Vergleich', short: 'YAZIO-Alternativen im Vergleich',
  title: 'YAZIO-Alternative gesucht? 6 Kalorienzähler im Vergleich',
  desc: 'YAZIO-Alternativen im Vergleich: Fddb, FatSecret, Cronometer, MyFitnessPal, CalTracker und OpenNutriTracker mit Preisen, Gratisfunktionen und Schwächen.',
  h1: 'YAZIO-Alternative gesucht? Sechs Kalorienzähler im Vergleich',
  card: 'Zu viel Werbung, zu viel hinter Pro oder einfach Lust auf etwas Neues: sechs Alternativen mit Preisen und ehrlichen Schwächen.',
  cover: ['comparison', `${bg}<g fill="${W}0.24)"><rect x="70" y="38" width="38" height="62" rx="9"/><rect x="118" y="38" width="38" height="62" rx="9"/><rect x="166" y="38" width="38" height="62" rx="9"/><rect x="214" y="38" width="38" height="62" rx="9"/></g><rect x="114" y="28" width="46" height="78" rx="11" fill="#fff"/><path d="M137 48l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#1565C0"/>`],
  tldr: '<strong>Kurz gesagt:</strong> <strong>Fddb</strong> passt am besten, wenn du viele deutsche Produkte scannst. <strong>FatSecret</strong> ist die unkomplizierte Gratis-Lösung, <strong>Cronometer</strong> die genaueste bei Vitaminen. <strong>CalTracker</strong> (unsere App) ist schlicht, hat einen gratis Barcode-Scanner und auf Wunsch Fotoerkennung. Brauchst du Rezepte und Pläne, bleib bei YAZIO.',
  body: `    <p>YAZIO ist eine gute App. Sie kommt aus Erfurt, kennt europäische Supermärkte und hat einen beliebten Fasten-Timer. Trotzdem suchen viele nach einer Alternative, meist aus einem dieser Gründe: Werbung und Hinweise auf Pro in der Gratisversion, Funktionen hinter der Bezahlschranke oder eine Oberfläche, die ihnen zu voll ist.</p>
    <p>Vorweg: <strong>CalTracker bauen wir selbst.</strong> Bei den anderen halten wir uns an die offiziellen Store-Einträge, Stand Jänner 2027. Preise ändern sich dort oft wegen Aktionen.</p>
    <h2>Die Alternativen auf einen Blick</h2>
${table(['App', 'Stark bei', 'Barcode gratis', 'Preis pro Jahr'], [['<strong>Fddb</strong>', 'Deutsche Produkte', 'Ja', '19,99–39,99 €'], ['<strong>FatSecret</strong>', 'Einfaches Tagebuch', 'Ja', '32,49–53,90 €'], ['<strong>Cronometer</strong>', 'Vitamine und Mineralstoffe', 'Ja', '49,99 €'], ['<strong>CalTracker</strong> (unsere)', 'Schlicht, Foto und Barcode', 'Ja', '39,99 €'], ['<strong>MyFitnessPal</strong>', 'Größte Datenbank', 'Nein', '49,99–87,99 €'], ['<strong>OpenNutriTracker</strong>', 'Datenschutz, Open Source', 'Ja', 'Gratis'], ['Zum Vergleich: YAZIO', 'Rezepte, Fasten', 'Angaben schwanken', '23,90–83,90 €']])}
    <h2>Fddb: am nächsten am deutschen Supermarkt</h2>
    <p>Fddb sammelt seit vielen Jahren Produkte aus dem deutschsprachigen Handel. Wer Eigenmarken von Discountern isst, findet hier viel. Die App ist sachlich und nicht besonders hübsch.</p>
    <p><strong>Nimm sie, wenn</strong> dir Treffer beim Scannen wichtiger sind als das Aussehen.</p>
    <h2>FatSecret: gratis und ohne Umwege</h2>
    <p>Tagebuch, Barcode, Rezepte, Community. Alles Nötige funktioniert ohne Premium. Dafür gibt es Werbung, und die Einträge stammen zum Teil von Nutzern, also schau kurz über die Werte.</p>
    <p><strong>Nimm sie, wenn</strong> du nur zählen willst und nichts ausgeben möchtest.</p>
    <h2>Cronometer: für alle, die es genau wissen wollen</h2>
    <p>Mehr als 80 Nährstoffe aus geprüften Quellen. Ideal bei veganer Ernährung oder wenn du Eisen, Kalzium oder Omega 3 im Blick behalten willst. In deutschen Bewertungen werden fehlende Produkte bemängelt.</p>
    <p><strong>Nimm sie, wenn</strong> Mikronährstoffe dein Thema sind.</p>
    <h2>CalTracker: schlicht, mit gratis Barcode-Scanner</h2>
    <p>Unsere App kommt aus Österreich und soll möglichst wenig im Weg stehen. Gratis sind Suche, Barcode-Scanner, Makros, gespeicherte Mahlzeiten, Gewicht, Wasser, Schritte, Widgets und Freunde. Grundnahrungsmittel haben für Österreich, Deutschland und die Schweiz Werte aus dem Bundeslebensmittelschlüssel. Zehn KI-Fotoscans kannst du testen.</p>
    <p><strong>Was fehlt:</strong> Rezepte, Ernährungspläne und eine Webversion. Der Fasten-Timer und die Vitamine gehören zu Pro. Die Datenbank ist kleiner als bei MyFitnessPal.</p>
    <p><strong>Nimm sie, wenn</strong> dir YAZIO zu voll ist.</p>
    <h2>MyFitnessPal: riesig, aber teuer</h2>
    <p>Die größte Datenbank und viele Verbindungen zu anderen Apps. Der Barcode-Scanner gehört allerdings zu Premium. Wenn dich bei YAZIO die Bezahlschranke stört, wirst du hier nicht glücklich.</p>
    <h2>OpenNutriTracker: ohne Firma dahinter</h2>
    <p>Der Code ist offen, die Daten bleiben auf deinem Handy, es gibt keine Werbung. Du verzichtest dafür auf Abgleich, Pläne und Feinschliff.</p>
    <h2>Wann du bei YAZIO bleiben solltest</h2>
    <p>Wenn du die Rezepte nutzt, mit dem Fasten-Timer zufrieden bist oder ein günstiges Jahresabo aus einer Aktion hast, gibt es keinen Grund zu wechseln. Die beste App ist die, in die du schon seit Monaten einträgst.</p>
    <h2>So wechselst du ohne Neustart</h2>
    <ol>
      <li><strong>Scan zehn Produkte aus deiner Küche.</strong> Danach weißt du mehr als nach jedem Test.</li>
      <li><strong>Notier dein Kalorienziel</strong> oder rechne es mit dem <a href="/de/tools/kalorienrechner/">Kalorienrechner</a> neu aus.</li>
      <li><strong>Speichere zuerst deine fünf häufigsten Mahlzeiten.</strong> Damit ist der halbe Alltag erledigt.</li>
      <li><strong>Kündige das alte Abo im Store.</strong> Die App zu löschen beendet es nicht.</li>
    </ol>`,
  faq: [['Was ist die beste kostenlose Alternative zu YAZIO?', 'Für deutsche Produkte Fddb, für ein einfaches Tagebuch FatSecret. Möchtest du eine schlichte App mit gratis Barcode-Scanner, probier CalTracker.'],
    ['Gibt es eine YAZIO-Alternative ohne Werbung?', 'OpenNutriTracker ist gratis und ohne Werbung. Bei den meisten anderen verschwindet Werbung mit dem Bezahlabo.'],
    ['Was kostet YAZIO Pro?', 'Im deutschen App Store sind für 12 Monate Preise zwischen 23,90 und 83,90 € gelistet, je nach Aktion (Stand Jänner 2027).'],
    ['Kann ich meine Daten aus YAZIO mitnehmen?', 'Eine direkte Übernahme in andere Apps gibt es in der Regel nicht. Nimm Gewicht und Kalorienziel mit und speichere deine üblichen Mahlzeiten neu.']],
  sources: [STORE.yazio, STORE.fddb, STORE.fat, STORE.cron, STORE.mfp, STORE.ont],
  cta: ['Weniger Drumherum, gleicher Überblick', 'CalTracker zeigt Kalorien, Makros und Gewicht ohne Ablenkung. Suche und Barcode-Scanner sind gratis.'],
  tools: ['kalorienrechner', 'intervallfasten', 'kaloriendefizit'],
};
