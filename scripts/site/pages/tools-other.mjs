import { table, n, SRC } from '../html.mjs';
import { FOODS, factor } from '../tools/other.mjs';

const halfTable = (l) => [200, 90, 80, 50].map((mg, i) => [(l === 'de' ? ['Große Dosis, z. B. 2 große Kaffees', 'Filterkaffee (200 ml)', 'Espresso oder Energydrink (250 ml)', 'Schwarzer Tee (220 ml)'] : ['Large dose, e.g. 2 big coffees', 'Filter coffee (200 ml / 7 oz)', 'Espresso or energy drink (250 ml / 8 oz)', 'Black tea (220 ml / 7 oz)'])[i], ...[0, 3, 5, 8, 10].map((h) => `${n(l, mg * Math.pow(.5, h / 5))} mg`)]);

export const caffeine = {
  en: {
    path: '/tools/caffeine-calculator/', emoji: '☕', short: 'Caffeine Calculator',
    title: 'Caffeine Calculator: How Much Is Left at Bedtime?',
    desc: 'Caffeine half-life calculator: add your coffees, tea and energy drinks, see how much caffeine is left at bedtime and when to have your last coffee.',
    h1: 'Caffeine Half-Life Calculator',
    lede: 'Add what you drank today. You see how much caffeine is still in your body at bedtime and how late one more coffee would be fine.',
    card: 'How much caffeine is still in your body at bedtime, and when your last coffee should be.',
    t: { drinks: 'Your drinks today', add: '+ Add a drink', bed: 'Bedtime', half: 'How fast you break down caffeine', halves: [[3, 'Fast (half-life 3 h)'], [5, 'Average (half-life 5 h)'], [7, 'Slow (half-life 7 h)'], [10, 'On the pill or pregnant (10 h)']], halfHint: 'If one afternoon coffee keeps you awake, pick "slow".' },
    T: { drink: 'Drink', time: 'Time', remove: 'Remove', list: [['Filter coffee, 200 ml / 7 oz', 90], ['Espresso, 60 ml / 2 oz', 80], ['Large coffee, 350 ml / 12 oz', 160], ['Black tea, 220 ml / 7 oz', 50], ['Energy drink, 250 ml / 8 oz', 80], ['Energy drink, 500 ml / 16 oz', 160], ['Cola, 355 ml / 12 oz', 40], ['Dark chocolate, 50 g', 25], ['Caffeine tablet', 200]],
      left: 'Left at {t}', total: 'Caffeine today', late: 'Latest time for one more coffee', none: 'None today', curve: 'Caffeine in your body',
      legend: 'Green line: 40 mg, our guide value for bedtime. Vertical line: your bedtime.', much: 'You are above 400 mg, the daily amount the EU food safety authority EFSA considers safe for healthy adults.',
      high: 'That is more than 40 mg at bedtime, about half an espresso. If you sleep badly, move your last coffee forward first.', ok: 'That is below 40 mg at bedtime. Most people sleep fine with that, but sensitivity differs a lot.' },
    body: `      <h2>How long does caffeine stay in your system?</h2>
      <p>The half-life of caffeine is about 5 hours in healthy adults. After 5 hours half is left, after 10 hours a quarter. The range is wide, roughly 2 to 8 hours, and it depends on your genes, medication and smoking. Hormonal birth control and pregnancy slow it down a lot.</p>
${table(['Drink', 'Right after', '3 h later', '5 h later', '8 h later', '10 h later'], halfTable('en'))}
      <h2>When should you have your last coffee?</h2>
      <p>In a sleep lab study, 400 mg of caffeine taken 6 hours before bed still cost people more than an hour of sleep. Many of them did not notice. 400 mg is a lot, about four cups, so a single coffee does less. As a rule of thumb:</p>
      <ul>
        <li><strong>One normal coffee:</strong> at least 6 hours before bed.</li>
        <li><strong>Large coffee or energy drink:</strong> 9 to 10 hours before bed.</li>
        <li><strong>You sleep badly:</strong> no caffeine after noon for two weeks, then compare.</li>
      </ul>
      <h2>How much caffeine is OK per day?</h2>
      <p>EFSA considers up to 400 mg a day and up to 200 mg at once safe for healthy adults. During pregnancy and breastfeeding the limit is 200 mg a day. For children and teenagers it is 3 mg per kilogram of body weight.</p>
      <h2>How the calculator works</h2>
      <p>Every drink counts fully from the time you enter and then halves with each half-life. All drinks are added up. In reality caffeine takes 30 to 60 minutes to peak, which makes no practical difference at bedtime.</p>
      <div class="formula">Remaining caffeine = amount × 0.5 <sup>hours ÷ half-life</sup></div>
      <p>The 40 mg guide value is our own choice, based on studies with higher doses. There is no official limit for bedtime. Coffee itself has almost no calories, but milk and syrup do. A large latte with syrup quickly reaches 250 kcal, which belongs in your <a href="/tools/calorie-deficit-calculator/">calorie budget</a>.</p>`,
    faq: [['How long does caffeine last?', 'You feel it for about 3 to 5 hours. Half of it is still in your body after about 5 hours and a quarter after 10.'],
      ['Is coffee at 4 pm too late?', 'With an 11 pm bedtime, a normal coffee at 4 pm leaves about 34 mg. That is fine for most people, but too much if you are sensitive or already had several cups.'],
      ['How can I get caffeine out of my system faster?', 'You cannot. Water, food or exercise do not speed it up noticeably. Only time helps.'],
      ['Does caffeine help with weight loss?', 'Only a little. It raises energy use slightly and dampens appetite for a short time. Poor sleep makes you hungrier the next day and can cancel that out.']],
    sources: [SRC.efsaCaffeine, SRC.efsaTopic, SRC.drake],
    cta: ['Coffee counts too', 'Log drinks and meals in seconds with CalTracker, including the milk and syrup that nobody remembers. Free on iPhone and Android.'],
  },
  de: {
    path: '/de/tools/koffein-rechner/', emoji: '☕', short: 'Koffein-Rechner',
    title: 'Koffein-Rechner: Abbau und Rest zur Schlafenszeit',
    desc: 'Koffein-Rechner mit Halbwertszeit: Kaffee, Tee und Energydrinks eintragen und sehen, wie viel Koffein beim Schlafen übrig ist und wann Schluss sein sollte.',
    h1: 'Koffein-Rechner: Wann ist es abgebaut?',
    lede: 'Trag ein, was du heute getrunken hast. Du siehst, wie viel Koffein zur Schlafenszeit noch in dir steckt und bis wann ein weiterer Kaffee in Ordnung ist.',
    card: 'Wie viel Koffein zur Schlafenszeit noch in dir steckt und wann der letzte Kaffee sein sollte.',
    t: { drinks: 'Deine Getränke heute', add: '+ Getränk hinzufügen', bed: 'Schlafenszeit', half: 'Wie schnell du Koffein abbaust', halves: [[3, 'Schnell (Halbwertszeit 3 h)'], [5, 'Normal (Halbwertszeit 5 h)'], [7, 'Langsam (Halbwertszeit 7 h)'], [10, 'Mit Pille oder schwanger (10 h)']], halfHint: 'Hält dich ein Kaffee am Nachmittag wach, nimm „langsam“.' },
    T: { drink: 'Getränk', time: 'Uhrzeit', remove: 'Entfernen', list: [['Filterkaffee, 200 ml', 90], ['Espresso, 60 ml', 80], ['Großer Kaffee, 350 ml', 160], ['Schwarzer Tee, 220 ml', 50], ['Energydrink, 250 ml', 80], ['Energydrink, 500 ml', 160], ['Cola, 355 ml', 40], ['Dunkle Schokolade, 50 g', 25], ['Koffeintablette', 200]],
      left: 'Übrig um {t}', total: 'Koffein heute', late: 'Letzter weiterer Kaffee bis', none: 'Heute keiner', curve: 'Koffein in deinem Körper',
      legend: 'Grüne Linie: 40 mg, unser Richtwert zur Schlafenszeit. Senkrechte Linie: deine Schlafenszeit.', much: 'Du liegst über 400 mg. Bis zu dieser Tagesmenge stuft die EU-Behörde EFSA Koffein für gesunde Erwachsene als unbedenklich ein.',
      high: 'Das sind mehr als 40 mg zur Schlafenszeit, etwa ein halber Espresso. Schläfst du schlecht, zieh zuerst den letzten Kaffee vor.', ok: 'Das sind weniger als 40 mg zur Schlafenszeit. Die meisten schlafen damit gut, aber jeder reagiert anders.' },
    body: `      <h2>Wie lange bleibt Koffein im Körper?</h2>
      <p>Die Halbwertszeit von Koffein liegt bei gesunden Erwachsenen bei etwa 5 Stunden. Nach 5 Stunden ist also die Hälfte übrig, nach 10 Stunden ein Viertel. Die Spanne ist groß, ungefähr 2 bis 8 Stunden, und hängt von Genen, Medikamenten und vom Rauchen ab. Die Pille und eine Schwangerschaft bremsen den Abbau deutlich.</p>
${table(['Getränk', 'Gleich danach', 'Nach 3 h', 'Nach 5 h', 'Nach 8 h', 'Nach 10 h'], halfTable('de'))}
      <h2>Bis wann solltest du Kaffee trinken?</h2>
      <p>In einer Schlafstudie kosteten 400 mg Koffein selbst 6 Stunden vor dem Schlafengehen noch mehr als eine Stunde Schlaf. Viele merkten es gar nicht. 400 mg sind viel, rund vier Tassen, ein einzelner Kaffee wirkt also schwächer. Als Faustregel:</p>
      <ul>
        <li><strong>Ein normaler Kaffee:</strong> mindestens 6 Stunden vor dem Schlafen.</li>
        <li><strong>Großer Kaffee oder großer Energydrink:</strong> 9 bis 10 Stunden vorher.</li>
        <li><strong>Du schläfst schlecht:</strong> zwei Wochen lang kein Koffein nach Mittag, dann vergleichen.</li>
      </ul>
      <h2>Wie viel Koffein am Tag ist in Ordnung?</h2>
      <p>Die EFSA hält bei gesunden Erwachsenen bis zu 400 mg am Tag und bis zu 200 mg auf einmal für unbedenklich. In Schwangerschaft und Stillzeit sind es 200 mg am Tag. Für Kinder und Jugendliche gelten 3 mg pro Kilo Körpergewicht.</p>
      <h2>So rechnet der Rechner</h2>
      <p>Jedes Getränk zählt ab der eingetragenen Uhrzeit voll und halbiert sich dann mit jeder Halbwertszeit. Alle Getränke werden addiert. In Wirklichkeit braucht Koffein 30 bis 60 Minuten bis zum Höchstwert, das ändert zur Schlafenszeit aber kaum etwas.</p>
      <div class="formula">Koffein übrig = Menge × 0,5 <sup>Stunden ÷ Halbwertszeit</sup></div>
      <p>Die 40 mg haben wir selbst als Richtwert gewählt, angelehnt an Studien mit höheren Mengen. Einen offiziellen Grenzwert zur Schlafenszeit gibt es nicht. Schwarzer Kaffee hat kaum Kalorien, Milch und Sirup schon: Ein großer Latte mit Sirup kommt schnell auf 250 kcal und gehört in dein <a href="/de/tools/kaloriendefizit-rechner/">Kalorienbudget</a>.</p>`,
    faq: [['Wie lange wirkt Koffein?', 'Spürbar etwa 3 bis 5 Stunden. Nach rund 5 Stunden ist noch die Hälfte im Körper, nach 10 Stunden ein Viertel.'],
      ['Ist ein Kaffee um 16 Uhr zu spät?', 'Gehst du um 23 Uhr schlafen, bleiben von einem normalen Kaffee etwa 34 mg übrig. Für die meisten passt das. Wenn du empfindlich bist oder schon mehrere Tassen hattest, ist es zu viel.'],
      ['Wie baue ich Koffein schneller ab?', 'Gar nicht. Wasser, Essen oder Sport beschleunigen den Abbau nicht merklich. Da hilft nur Zeit.'],
      ['Hilft Koffein beim Abnehmen?', 'Nur wenig. Es erhöht den Verbrauch leicht und dämpft kurz den Appetit. Schlechter Schlaf macht am nächsten Tag hungriger und kann das wieder aufheben.']],
    sources: [SRC.efsaCaffeine, SRC.efsaTopic, SRC.drake],
    cta: ['Auch Kaffee zählt', 'Mit CalTracker trägst du Getränke und Mahlzeiten in Sekunden ein, samt Milch und Sirup, die sonst jeder vergisst. Gratis für iPhone und Android.'],
  },
};

export const fasting = {
  en: {
    path: '/tools/intermittent-fasting-calculator/', emoji: '⏱️', short: 'Intermittent Fasting Calculator',
    title: 'Intermittent Fasting Calculator: 16:8 Times & Schedule',
    desc: 'Intermittent fasting calculator for 16:8, 14:10, 18:6 and more. Enter your first or last meal and see your eating window and fasting hours.',
    h1: 'Intermittent Fasting Calculator',
    lede: 'Pick a plan and enter your first or last meal. You see your eating window, your fasting hours, and where you are right now.',
    card: 'Your eating window and fasting hours for 16:8, 14:10, 18:6 and more.',
    t: { plan: 'Fasting plan', plans: [[12, '12:12 (easy start)'], [14, '14:10 (gentle)'], [16, '16:8 (most popular)'], [18, '18:6 (advanced)'], [20, '20:4 (very strict)']], mode: 'I know my', modes: [['first', 'First meal'], ['last', 'Last meal']], first: 'First meal at', last: 'Last meal finished at' },
    T: { open: 'Eating starts', close: 'Eating ends', fast: 'Fasting', bar: 'Your day', legend: 'Green: eating window. Gray: fasting. Black line: now.', nowEat: 'Right now you are in your eating window, with {x} left.', nowFast: 'Right now you are fasting, {x} in and {y} to go.', hard: 'With four hours it is hard to get enough protein, fiber and vitamins. 16:8 works just as well for most people.' },
    body: `      <h2>How does intermittent fasting work?</h2>
      <p>You eat all your meals within a fixed window and have nothing with calories for the rest of the day. The first number is the fasting hours and the second is the eating window. With 16:8 you fast for 16 hours and eat within 8. Sleep does most of the work.</p>
${table(['Plan', 'Example window', 'Good for'], [['12:12', '8 am – 8 pm', 'Getting started, no more late snacks'], ['14:10', '9 am – 7 pm', 'People who like breakfast'], ['16:8', '12 pm – 8 pm', 'People who are not hungry in the morning'], ['18:6', '1 pm – 7 pm', 'Experienced fasters with two meals'], ['20:4', '4 pm – 8 pm', 'Rarely a good idea long term']])}
      <h2>Which 16:8 schedule is best?</h2>
      <p>The one that fits your evenings. If you eat dinner with your family at 7 pm, a window from 12 to 8 pm will last longer than one that closes at 4. If you train in the morning, an earlier window from 9 am to 5 pm makes sense, so you can eat afterwards.</p>
      <h2>Does intermittent fasting help you lose weight?</h2>
      <p>Yes, if you eat less because of it. In a 12-month study, people who cut calories and ate only between 8 am and 4 pm lost about as much weight as people who cut the same calories without a time window. Fasting is a rule that makes eating less easier for some people. It is not a way around the calories.</p>
      <p>So count for the first two weeks. Many people fit more into the window than they expect. The <a href="/tools/calorie-deficit-calculator/">calorie deficit calculator</a> shows how much fits.</p>
      <h2>What can you have while fasting?</h2>
      <ul>
        <li><strong>Fine:</strong> water, sparkling water, black coffee, unsweetened tea.</li>
        <li><strong>Better not:</strong> milk, juice, soft drinks, alcohol, broth with fat. They contain calories.</li>
        <li><strong>Debated:</strong> zero-sugar drinks. They have no calories, but make some people hungry.</li>
      </ul>
      <h2>Who should not fast?</h2>
      <p>Do not fast if you are pregnant or breastfeeding, under 18, underweight, or have had an eating disorder. If you have diabetes or take medication with meals, ask your doctor first.</p>`,
    faq: [['How do I calculate a 16:8 fast?', 'Add 8 hours to your first meal. If you first eat at 12 pm, you finish by 8 pm and fast until 12 pm the next day.'],
      ['Does coffee break a fast?', 'Black coffee has almost no calories and is fine. With milk, sugar or syrup it counts as food.'],
      ['Can I change my window on weekends?', 'Yes. One or two hours earlier or later does not matter. It is the calories over the whole week that count.'],
      ['Do I still have to count calories?', 'You do not have to, but it helps at the start. Fasting only works for weight loss if you eat less than you burn.']],
    sources: [SRC.tre],
    cta: ['Fasting timer and calories together', 'CalTracker Pro has a fasting timer right next to your calories. Calorie tracking itself is free.'],
  },
  de: {
    path: '/de/tools/intervallfasten-rechner/', emoji: '⏱️', short: 'Intervallfasten-Rechner',
    title: 'Intervallfasten-Rechner: Uhrzeiten für 16:8 und mehr',
    desc: 'Intervallfasten-Rechner für 16:8, 14:10, 18:6 und mehr: erste oder letzte Mahlzeit eingeben und sofort Essensfenster und Fastenzeit sehen.',
    h1: 'Intervallfasten-Rechner',
    lede: 'Wähl einen Plan und gib deine erste oder letzte Mahlzeit ein. Du siehst dein Essensfenster, deine Fastenzeit und wo du gerade stehst.',
    card: 'Dein Essensfenster und deine Fastenzeit für 16:8, 14:10, 18:6 und mehr.',
    t: { plan: 'Fastenplan', plans: [[12, '12:12 (leichter Einstieg)'], [14, '14:10 (sanft)'], [16, '16:8 (am beliebtesten)'], [18, '18:6 (für Geübte)'], [20, '20:4 (sehr streng)']], mode: 'Ich kenne meine', modes: [['first', 'Erste Mahlzeit'], ['last', 'Letzte Mahlzeit']], first: 'Erste Mahlzeit um', last: 'Letzte Mahlzeit fertig um' },
    T: { open: 'Essen ab', close: 'Essen bis', fast: 'Fasten', bar: 'Dein Tag', legend: 'Grün: Essensfenster. Grau: Fasten. Schwarzer Strich: jetzt.', nowEat: 'Gerade bist du im Essensfenster, noch {x}.', nowFast: 'Gerade fastest du, seit {x}, noch {y}.', hard: 'In vier Stunden schaffst du kaum genug Eiweiß, Ballaststoffe und Vitamine. 16:8 wirkt bei den meisten genauso gut.' },
    body: `      <h2>Wie funktioniert Intervallfasten?</h2>
      <p>Du isst alle Mahlzeiten in einem festen Zeitfenster und nimmst den Rest des Tages nichts mit Kalorien zu dir. Die erste Zahl steht für die Stunden ohne Essen, die zweite für das Essensfenster. Bei 16:8 fastest du 16 Stunden und isst innerhalb von 8. Den größten Teil davon verschläfst du.</p>
${table(['Plan', 'Beispiel', 'Passt für'], [['12:12', '8 bis 20 Uhr', 'Den Einstieg, kein Naschen am späten Abend'], ['14:10', '9 bis 19 Uhr', 'Alle, die gern frühstücken'], ['16:8', '12 bis 20 Uhr', 'Alle, die morgens keinen Hunger haben'], ['18:6', '13 bis 19 Uhr', 'Geübte mit zwei Mahlzeiten'], ['20:4', '16 bis 20 Uhr', 'Auf Dauer selten eine gute Idee']])}
      <h2>Welche Uhrzeiten sind bei 16:8 am besten?</h2>
      <p>Die, die zu deinen Abenden passen. Isst du um 19 Uhr mit der Familie, hältst du ein Fenster von 12 bis 20 Uhr länger durch als eines, das um 16 Uhr endet. Trainierst du morgens, passt ein früheres Fenster von 9 bis 17 Uhr, damit du danach essen kannst.</p>
      <h2>Nimmt man mit Intervallfasten ab?</h2>
      <p>Ja, wenn du dadurch weniger isst. In einer Studie über 12 Monate aßen alle gleich viel weniger, eine Gruppe aber nur zwischen 8 und 16 Uhr. Beide Gruppen nahmen ungefähr gleich viel ab. Fasten ist also eine Regel, die manchen das Wenigeressen erleichtert, und kein Weg an den Kalorien vorbei.</p>
      <p>Zähl deshalb in den ersten zwei Wochen mit. Viele bringen im Fenster mehr unter als gedacht. Wie viel hineinpasst, zeigt der <a href="/de/tools/kaloriendefizit-rechner/">Kaloriendefizit-Rechner</a>.</p>
      <h2>Was ist beim Fasten erlaubt?</h2>
      <ul>
        <li><strong>In Ordnung:</strong> Wasser, Mineralwasser, schwarzer Kaffee, ungesüßter Tee.</li>
        <li><strong>Besser nicht:</strong> Milch, Saft, Limo, Alkohol, fette Brühe. Sie haben Kalorien.</li>
        <li><strong>Umstritten:</strong> Zero-Getränke. Sie haben keine Kalorien, machen manche aber hungrig.</li>
      </ul>
      <h2>Wer sollte nicht fasten?</h2>
      <p>Faste nicht, wenn du schwanger bist oder stillst, unter 18 oder untergewichtig bist oder eine Essstörung hattest. Mit Diabetes oder Medikamenten, die du zum Essen nimmst, sprich vorher mit deiner Ärztin oder deinem Arzt.</p>`,
    faq: [['Wie berechne ich 16:8?', 'Zähl 8 Stunden zu deiner ersten Mahlzeit dazu. Isst du um 12 Uhr das erste Mal, bist du um 20 Uhr fertig und fastest bis 12 Uhr am nächsten Tag.'],
      ['Darf ich beim Intervallfasten Kaffee trinken?', 'Schwarz ja, er hat fast keine Kalorien. Mit Milch, Zucker oder Sirup zählt er als Essen.'],
      ['Darf ich das Fenster am Wochenende verschieben?', 'Ja. Eine oder zwei Stunden früher oder später machen nichts aus. Entscheidend sind die Kalorien über die ganze Woche.'],
      ['Muss ich trotzdem Kalorien zählen?', 'Du musst nicht, aber am Anfang hilft es. Abnehmen klappt mit Fasten nur, wenn du weniger isst, als du verbrauchst.']],
    sources: [SRC.tre],
    cta: ['Fasten-Timer und Kalorien zusammen', 'CalTracker Pro hat einen Fasten-Timer direkt neben deinen Kalorien. Das Kalorienzählen selbst ist gratis.'],
  },
};

const rcTable = (l, names, kind) => table(l === 'de' ? ['Lebensmittel', '100 g roh werden', 'Kalorien roh', 'Kalorien gegart'] : ['Food', '100 g raw becomes', 'Calories raw', 'Calories cooked'],
  FOODS.filter((x) => x[9] === kind).map((x) => [names[x[0]], `${n(l, factor(x) * 100)} g`, n(l, x[1]), n(l, x[5])]));
const EN = { rice: 'White rice', brownrice: 'Brown rice', pasta: 'Pasta', wwpasta: 'Whole wheat pasta', couscous: 'Couscous', bulgur: 'Bulgur', quinoa: 'Quinoa', lentils: 'Lentils', redlentils: 'Red lentils', chickpeas: 'Chickpeas', kidney: 'Kidney beans', chicken: 'Chicken breast', thigh: 'Chicken thigh with skin', turkey: 'Turkey breast', beefmince: 'Ground beef', turkeymince: 'Ground turkey', steak: 'Beef steak', pork: 'Pork cutlet', salmon: 'Salmon' };
const DE = { rice: 'Reis, weiß', brownrice: 'Naturreis', pasta: 'Nudeln', wwpasta: 'Vollkornnudeln', couscous: 'Couscous', bulgur: 'Bulgur', quinoa: 'Quinoa', lentils: 'Linsen', redlentils: 'Rote Linsen', chickpeas: 'Kichererbsen', kidney: 'Kidneybohnen', chicken: 'Hühnerbrust', thigh: 'Hühnerkeule mit Haut', turkey: 'Putenbrust', beefmince: 'Rinderfaschiertes (Hackfleisch)', turkeymince: 'Putenfaschiertes (Hackfleisch)', steak: 'Rindersteak', pork: 'Schweineschnitzel (natur)', salmon: 'Lachs' };
export const rawcooked = {
  en: {
    path: '/tools/raw-to-cooked-calculator/', emoji: '⚖️', short: 'Raw to Cooked Calculator',
    title: 'Raw to Cooked Weight Calculator: Rice, Pasta, Chicken',
    desc: 'Convert raw to cooked weight and back for rice, pasta, chicken, beef and more. See the right calories and macros for the weight on your scale.',
    h1: 'Raw to Cooked Weight Calculator',
    lede: 'Weighed your rice after cooking, but the package only lists dry values? Convert between raw and cooked weight and get the calories for what is on your scale.',
    card: 'Convert raw and cooked weight for rice, pasta, meat and fish, with the right calories.',
    t: { food: 'Food', dir: 'I weighed it', dirs: [['raw', 'Raw / dry'], ['cooked', 'Cooked']], amount: 'Weight in grams (1 oz = 28 g)', names: EN },
    T: { cooked: 'Cooked weight', rawL: 'Raw weight', kcal: 'In your portion', factor: 'Raw to cooked', p: 'Protein', c: 'Carbs', f: 'Fat', a: '{x} g raw', b: '{x} g cooked',
      errRaw: 'If you logged this as cooked, you would enter {x} instead of {y} kcal.', errCooked: 'If you logged this as raw, you would enter {x} instead of {y} kcal.' },
    body: `      <h2>Why raw and cooked weights differ</h2>
      <p>Cooking moves water. Rice, pasta and lentils soak it up and get heavier. Meat and fish lose it and get lighter. The calories stay in the food, but they spread over more or fewer grams. So 100 g of dry rice has 351 kcal and 100 g of cooked rice only 117.</p>
      <h2>Rice, pasta and pulses</h2>
${rcTable('en', EN, 'g')}
      <h2>Meat and fish</h2>
${rcTable('en', EN, 'm')}
      <p>Calories per 100 g. Averages: longer cooking means more water in pasta and less in meat.</p>
      <h2>How to log it right</h2>
      <ol>
        <li><strong>Weigh raw if you can.</strong> Package labels almost always mean the raw or dry product, and raw weight does not depend on cooking time.</li>
        <li><strong>Cooking for several people?</strong> Weigh everything dry, then the whole pot after cooking. Your share of the cooked weight is your share of the dry weight.</li>
        <li><strong>Only have the cooked weight?</strong> Use the calculator, or pick an entry in your app that says "cooked".</li>
        <li><strong>Add the oil separately.</strong> A tablespoon has around 120 kcal, and raw values never include it.</li>
      </ol>
      <p>More on this in our guide <a href="/blog/weigh-food-raw-or-cooked/">Should you weigh food raw or cooked?</a></p>`,
    faq: [['How much does 100 g of dry rice weigh when cooked?', 'About 300 g for white rice and 280 g for brown rice.'],
      ['How much does 100 g of dry pasta weigh when cooked?', 'About 240 g. Al dente it is a little less, very soft a little more.'],
      ['How much weight does chicken lose when cooked?', 'Around 25 to 30%. 200 g of raw chicken breast ends up at about 140 g.'],
      ['Does cooking change the calories?', 'Hardly. The weight changes, so the calories per 100 g change. Some fat can drip off fatty meat, and oil in the pan adds calories.']],
    sources: [SRC.bls, SRC.usda],
    cta: ['Raw and cooked, already in the app', 'CalTracker has separate entries for raw and cooked staples, so you pick what you weighed. Search and logging are free.'],
  },
  de: {
    path: '/de/tools/roh-gekocht-rechner/', emoji: '⚖️', short: 'Roh-gekocht-Rechner',
    title: 'Roh oder gekocht? Rechner für Reis, Nudeln und Fleisch',
    desc: 'Rohgewicht in Kochgewicht umrechnen und zurück: Reis, Nudeln, Linsen, Huhn, Faschiertes und mehr, mit den richtigen Kalorien für deine Portion.',
    h1: 'Roh-gekocht-Rechner',
    lede: 'Der Reis liegt schon gekocht auf der Waage, auf der Packung stehen aber nur Werte für trockenen? Rechne zwischen roh und gekocht um und sieh die Kalorien deiner Portion.',
    card: 'Rohgewicht und Kochgewicht umrechnen, für Reis, Nudeln, Fleisch und Fisch, samt Kalorien.',
    t: { food: 'Lebensmittel', dir: 'Abgewogen habe ich es', dirs: [['raw', 'Roh / trocken'], ['cooked', 'Gekocht']], amount: 'Gewicht in Gramm', names: DE },
    T: { cooked: 'Gewicht gekocht', rawL: 'Gewicht roh', kcal: 'In deiner Portion', factor: 'Roh zu gekocht', p: 'Eiweiß', c: 'Kohlenhydrate', f: 'Fett', a: '{x} g roh', b: '{x} g gekocht',
      errRaw: 'Trägst du das als gekocht ein, stehen {x} statt {y} kcal in deinem Tagebuch.', errCooked: 'Trägst du das als roh ein, stehen {x} statt {y} kcal in deinem Tagebuch.' },
    body: `      <h2>Warum roh und gekocht unterschiedlich viel wiegen</h2>
      <p>Beim Kochen wandert Wasser. Reis, Nudeln und Linsen saugen es auf und werden schwerer. Fleisch und Fisch verlieren es und werden leichter. Die Kalorien bleiben im Essen, verteilen sich aber auf mehr oder weniger Gramm. Deshalb haben 100 g trockener Reis 351 kcal und 100 g gekochter nur 117.</p>
      <h2>Reis, Nudeln und Hülsenfrüchte</h2>
${rcTable('de', DE, 'g')}
      <h2>Fleisch und Fisch</h2>
${rcTable('de', DE, 'm')}
      <p>Kalorien pro 100 g. Es sind Durchschnittswerte: Länger gekochte Nudeln nehmen mehr Wasser auf, länger gebratenes Fleisch verliert mehr.</p>
      <h2>So trägst du es richtig ein</h2>
      <ol>
        <li><strong>Wieg roh, wenn es geht.</strong> Auf Packungen sind fast immer die Werte für das rohe oder trockene Produkt angegeben, und das Rohgewicht hängt nicht von der Kochzeit ab.</li>
        <li><strong>Du kochst für mehrere?</strong> Wieg alles trocken und danach den ganzen Topfinhalt. Dein Anteil am gekochten Gewicht ist auch dein Anteil am trockenen.</li>
        <li><strong>Du hast nur das gekochte Gewicht?</strong> Nimm den Rechner oder in der App einen Eintrag, bei dem „gekocht“ dabeisteht.</li>
        <li><strong>Trag das Öl extra ein.</strong> Ein Esslöffel hat rund 120 kcal und ist in den Rohwerten nie enthalten.</li>
      </ol>`,
    faq: [['Wie viel wiegen 100 g Reis gekocht?', 'Weißer Reis rund 300 g, Naturreis rund 280 g.'],
      ['Wie viel wiegen 100 g Nudeln gekocht?', 'Rund 240 g. Al dente etwas weniger, sehr weich etwas mehr.'],
      ['Wie viel Gewicht verliert Huhn beim Braten?', 'Etwa 25 bis 30 %. Aus 200 g roher Hühnerbrust werden rund 140 g.'],
      ['Ändern sich beim Kochen die Kalorien?', 'Kaum. Das Gewicht ändert sich und damit die Kalorien pro 100 g. Aus fettem Fleisch kann etwas Fett austreten, und Öl in der Pfanne kommt dazu.']],
    sources: [SRC.bls, SRC.usda],
    cta: ['Roh und gekocht, beides schon in der App', 'CalTracker hat für Grundnahrungsmittel eigene Einträge für roh und gekocht. Du nimmst einfach, was du gewogen hast. Suche und Eintragen sind gratis.'],
  },
};
