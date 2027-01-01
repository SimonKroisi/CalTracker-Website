import { table, n, SRC } from '../html.mjs';
const P = [[165, 62, 'f', 32], [172, 75, 'f', 40], [178, 82, 'm', 35], [185, 95, 'm', 45]];
const bmr = ([cm, kg, s, a]) => 10 * kg + 6.25 * cm - 5 * a + (s === 'm' ? 5 : -161);

export const deficit = {
  en: {
    path: '/tools/calorie-deficit-calculator/', emoji: '📉', short: 'Calorie Deficit Calculator',
    title: 'Calorie Deficit Calculator: How Much to Eat to Lose Fat',
    desc: 'Free calorie deficit calculator. See your maintenance calories, four deficit sizes side by side, and what each one means in weekly weight loss.',
    h1: 'Calorie Deficit Calculator',
    lede: 'Enter your details and compare four deficits side by side: what you would eat per day, how fast you would lose weight, and where it gets too low.',
    card: 'Four deficit sizes side by side: daily calories, weekly loss, and where it gets too low.',
    t: {},
    T: { tdee: 'Maintenance (kcal/day)', deficit: 'Suggested deficit', target: 'Eat per day (kcal)', h1: 'Deficit per day', h2: 'You eat', h3: 'Loss per week', h4: 'Share of maintenance',
      none: 'Even a small deficit takes you below {x} kcal. Please do not cut further on your own. More movement or advice from a doctor or dietitian is the better route.',
      note: '⚠ marks targets below {x} kcal a day, a common lower limit without medical supervision. The suggestion of {d} kcal is a starting point. Weigh yourself for two to three weeks and adjust to what the scale actually does.' },
    body: `      <h2>What is a calorie deficit?</h2>
      <p>You are in a calorie deficit when you eat less energy than your body uses. Your body covers the gap from its reserves, mostly fat. Nothing else about a diet makes you lose fat: low carb, fasting and "clean eating" all work through the deficit they create.</p>
      <h2>How the calculator works</h2>
      <p>It estimates your resting energy use with the <a href="/blog/mifflin-st-jeor-equation-explained/">Mifflin-St Jeor equation</a>, multiplies it by your activity level, and subtracts each deficit. The weekly loss uses the common rule that one kilogram of body fat holds about 7,700 kcal (3,500 kcal per pound).</p>
      <div class="formula">Deficit per day × 7 ÷ 7,700 = kilograms lost per week<br>500 × 7 ÷ 7,700 ≈ 0.45 kg (1 lb) per week</div>
      <h2>How big should your deficit be?</h2>
${table(['Deficit', 'Loss per week', 'Good for'], [['250 kcal', '0.23 kg / 0.5 lb', 'Little to lose, hard training, or a small body'], ['500 kcal', '0.45 kg / 1 lb', 'Most people. Noticeable, still livable'], ['750 kcal', '0.68 kg / 1.5 lb', 'Higher body weight, short phases'], ['1,000 kcal', '0.91 kg / 2 lb', 'Only with high maintenance calories']])}
      <p>A useful check is the percentage. Around 10–25% below maintenance is sustainable for most people. 500 kcal is 18% for someone who burns 2,800 kcal, but 31% for someone who burns 1,600. That is why a smaller person should not copy a bigger person's deficit.</p>
      <h2>Three examples</h2>
${table(['Person', 'Maintenance', 'Eat at −500 kcal', 'Share'], [P[0], P[2], P[3]].map((p) => { const t = bmr(p) * 1.375; return [`${p[2] === 'm' ? 'Man' : 'Woman'}, ${p[3]}, ${p[0]} cm, ${p[1]} kg (${Math.round(p[1] * 2.2046)} lb)`, `${n('en', t)} kcal`, `${n('en', t - 500)} kcal`, `${Math.round(50000 / t)}%`]; }))}
      <p>All three are lightly active. Your own numbers will differ, which is the point of the calculator above.</p>
      <h2>Why the scale does not follow the math</h2>
      <ul>
        <li><strong>Water.</strong> Salt, carbs, hard training and the menstrual cycle move your weight by one or two kilograms within days. Compare weekly averages instead of single days.</li>
        <li><strong>Your maintenance drops.</strong> A lighter body burns less. Recalculate after every 4–5 kg (10 lb). The <a href="/tools/weight-loss-date-calculator/">weight loss date calculator</a> does that automatically.</li>
        <li><strong>Logging gaps.</strong> In a well-known study, people who believed they could not lose weight underreported what they ate by almost half. Oil, drinks and bites while cooking are the usual suspects.</li>
      </ul>
      <p>To keep muscle while you lose fat, eat enough protein and keep lifting. The <a href="/tools/protein-calculator/">protein calculator</a> gives you the daily amount.</p>`,
    faq: [['How do I calculate my calorie deficit?', 'Work out your maintenance calories (resting energy use times activity), then subtract the amount you want to save per day. 500 kcal below maintenance is about 0.45 kg or 1 lb per week.'],
      ['Is a 1,000 calorie deficit too much?', 'For most people, yes. It is only realistic if your maintenance is around 3,000 kcal or more. Otherwise you end up below 1,200 to 1,500 kcal a day, where it gets hard to cover protein, vitamins and minerals.'],
      ['Why am I not losing weight in a deficit?', 'Usually the deficit is smaller than it looks. Check oils, drinks and weekends first, then your activity level. If your weekly average has not moved after three weeks, lower your target by 100 to 200 kcal.'],
      ['Should I eat back exercise calories?', 'Your activity level already includes regular training. If you picked "sedentary" and then work out, eating back about half is a cautious middle way, because watches and machines often overestimate.']],
    sources: [SRC.mifflin, SRC.hall, SRC.lichtman],
    cta: ['Know your deficit? Now keep it.', 'CalTracker sets your daily target and counts for you. Search, barcode scanner and manual logging are free.'],
  },
  de: {
    path: '/de/tools/kaloriendefizit-rechner/', emoji: '📉', short: 'Kaloriendefizit-Rechner',
    title: 'Kaloriendefizit berechnen: Rechner mit Vergleichstabelle',
    desc: 'Kaloriendefizit berechnen, gratis und ohne Anmeldung: dein Kalorienbedarf, vier Defizite im Vergleich und wie viel du damit pro Woche abnimmst.',
    h1: 'Kaloriendefizit-Rechner',
    lede: 'Gib deine Daten ein und vergleiche vier Defizite: wie viel du am Tag isst, wie schnell du abnimmst und ab wann es zu wenig wird.',
    card: 'Vier Defizite im Vergleich: Kalorien pro Tag, Abnahme pro Woche und ab wann es zu wenig wird.',
    t: {},
    T: { tdee: 'Gesamtumsatz (kcal/Tag)', deficit: 'Empfohlenes Defizit', target: 'So viel isst du (kcal)', h1: 'Defizit pro Tag', h2: 'Du isst', h3: 'Abnahme pro Woche', h4: 'Anteil am Bedarf',
      none: 'Schon ein kleines Defizit bringt dich unter {x} kcal. Bitte kürze nicht auf eigene Faust weiter. Mehr Bewegung oder ärztlicher Rat ist hier der bessere Weg.',
      note: '⚠ steht bei Zielen unter {x} kcal am Tag. Das gilt als übliche Untergrenze ohne ärztliche Begleitung. Die {d} kcal sind ein Startwert: Wiege dich zwei bis drei Wochen lang und passe dann an, was die Waage wirklich zeigt.' },
    body: `      <h2>Was ist ein Kaloriendefizit?</h2>
      <p>Du bist im Kaloriendefizit, wenn du weniger Energie isst, als dein Körper verbraucht. Den Rest holt er sich aus seinen Reserven, vor allem aus Fett. Low Carb, Intervallfasten oder „clean“ essen wirken beim Abnehmen nur, weil dabei ein Defizit entsteht.</p>
      <h2>So rechnet der Rechner</h2>
      <p>Zuerst schätzt er deinen Grundumsatz mit der Mifflin-St-Jeor-Formel. Den multipliziert er mit deiner Aktivität, das ergibt den Gesamtumsatz. Davon zieht er das Defizit ab. Für die Abnahme gilt die gängige Faustregel: Ein Kilo Körperfett entspricht rund 7.700 kcal.</p>
      <div class="formula">Defizit pro Tag × 7 ÷ 7.700 = Abnahme in Kilo pro Woche<br>500 × 7 ÷ 7.700 ≈ 0,45 kg pro Woche</div>
      <h2>Wie hoch sollte das Defizit sein?</h2>
${table(['Defizit', 'Pro Woche', 'Passt für'], [['250 kcal', '0,23 kg', 'Wenig abzunehmen, viel Training oder kleine Statur'], ['500 kcal', '0,45 kg', 'Die meisten. Spürbar und trotzdem alltagstauglich'], ['750 kcal', '0,68 kg', 'Höheres Gewicht, kurze Phasen'], ['1.000 kcal', '0,91 kg', 'Nur bei sehr hohem Kalorienbedarf']])}
      <p>Aussagekräftiger als die Kalorien ist der Anteil. 10 bis 25 % unter dem Bedarf halten die meisten gut durch. 500 kcal sind 18 %, wenn du 2.800 kcal verbrauchst, aber 31 % bei 1.600 kcal. Deshalb solltest du als kleinere Person nicht das Defizit einer größeren übernehmen.</p>
      <h2>Drei Beispiele</h2>
${table(['Person', 'Gesamtumsatz', 'Essen bei −500 kcal', 'Anteil'], [P[0], P[2], P[3]].map((p) => { const t = bmr(p) * 1.375; return [`${p[2] === 'm' ? 'Mann' : 'Frau'}, ${p[3]} Jahre, ${p[0]} cm, ${p[1]} kg`, `${n('de', t)} kcal`, `${n('de', t - 500)} kcal`, `${Math.round(50000 / t)} %`]; }))}
      <p>Alle drei sind leicht aktiv. Deine Werte sehen anders aus, dafür ist der Rechner oben da.</p>
      <h2>Warum die Waage nicht mitmacht</h2>
      <ul>
        <li><strong>Wasser.</strong> Salz, Kohlenhydrate, hartes Training und der Zyklus verschieben dein Gewicht in wenigen Tagen um ein bis zwei Kilo. Vergleiche Wochendurchschnitte und keine einzelnen Tage.</li>
        <li><strong>Dein Bedarf sinkt mit.</strong> Ein leichterer Körper verbraucht weniger. Rechne alle 4 bis 5 Kilo neu. Der <a href="/de/tools/abnehm-rechner/">Abnehm-Rechner</a> berücksichtigt das automatisch.</li>
        <li><strong>Lücken beim Eintragen.</strong> In einer bekannten Studie gaben Menschen, die trotz Diät nicht abnahmen, fast die Hälfte ihres Essens nicht an. Meistens fehlen Öl, Getränke und das Kosten beim Kochen.</li>
      </ul>
      <p>Damit du Fett verlierst und keine Muskeln, iss genug Eiweiß und trainiere weiter mit Gewichten. Wie viel du brauchst, zeigt der <a href="/de/tools/eiweissbedarf-rechner/">Eiweißbedarf-Rechner</a>.</p>`,
    faq: [['Wie berechne ich mein Kaloriendefizit?', 'Berechne deinen Gesamtumsatz (Grundumsatz mal Aktivität) und zieh davon ab, was du täglich einsparen willst. 500 kcal unter dem Gesamtumsatz sind rund 0,45 kg pro Woche.'],
      ['Ist ein Defizit von 1.000 kcal zu viel?', 'Für die meisten ja. Realistisch ist es nur, wenn du etwa 3.000 kcal oder mehr verbrauchst. Sonst landest du unter 1.200 bis 1.500 kcal am Tag und bekommst kaum noch genug Eiweiß, Vitamine und Mineralstoffe.'],
      ['Warum nehme ich trotz Kaloriendefizit nicht ab?', 'Meistens ist das Defizit kleiner als gedacht. Schau zuerst auf Öl, Getränke und das Wochenende, dann auf deine Aktivitätsstufe. Hat sich der Wochendurchschnitt nach drei Wochen nicht bewegt, senke dein Ziel um 100 bis 200 kcal.'],
      ['Soll ich Sportkalorien zusätzlich essen?', 'In der Aktivitätsstufe steckt dein regelmäßiges Training schon drin. Hast du „kaum aktiv“ gewählt und machst dann Sport, iss vorsichtshalber nur etwa die Hälfte zurück. Uhren und Geräte schätzen oft zu hoch.']],
    sources: [SRC.mifflin, SRC.hall, SRC.lichtman],
    cta: ['Du kennst dein Defizit? Dann halt es ein.', 'CalTracker setzt dein Tagesziel und zählt für dich mit. Suche, Barcode-Scanner und manuelles Eintragen sind gratis.'],
  },
};

export const goaldate = {
  en: {
    path: '/tools/weight-loss-date-calculator/', emoji: '🗓️', short: 'Weight Loss Date Calculator',
    title: 'Weight Loss Date Calculator: When Will You Hit Your Goal?',
    desc: 'Find the date you will reach your goal weight, or the calories you need to hit it by a fixed day. Accounts for your metabolism slowing as you lose.',
    h1: 'Weight Loss Date Calculator',
    lede: 'See when you will reach your goal weight, or how much you can eat to be there on a fixed date. It recalculates your energy use for every day, because a lighter body burns less.',
    card: 'The date you reach your goal weight, or the calories you need to make a fixed date.',
    t: { mode: 'I want to know', modes: [['def', 'My date'], ['date', 'My calories']], def: 'Daily deficit at the start', defs: [[250, '250 kcal (gentle)'], [500, '500 kcal (standard)'], [750, '750 kcal (ambitious)'], [1000, '1,000 kcal (very high)']], date: 'I want to be there by' },
    T: { loc: 'en-US', eat: 'Eat per day (kcal)', weeks: 'Weeks', when: 'Goal reached', level: 'You level off at', curve: 'Your weight over time',
      legend: 'Solid line: realistic forecast. Dotted line: the simple 7,700 kcal rule. Dashed green line: your goal.',
      sum: 'That is {r} per week on average. The simple rule would promise your goal {l} days earlier. Once you are there, your maintenance is about {m} kcal a day.',
      up: 'This calculator is for losing weight, so your goal has to be below your current weight.', under: 'This goal would put you below a BMI of 18.5, which counts as underweight. Please pick a higher goal or talk to a doctor.',
      soon: 'Please pick a date at least a week away.', impossible: 'That is not possible by then, not even without eating. Please pick a later date.',
      plateau: 'With these calories your weight would settle at around {w}, above your goal. Choose a bigger deficit or move more.',
      low: 'This is below {x} kcal a day, a common lower limit without medical supervision. A later date is the better plan.', fast: 'This is more than 1% of your body weight per week. At that pace you are likely to lose muscle too. A later date is easier to keep up.' },
    body: `      <h2>Why most goal date calculators are too optimistic</h2>
      <p>The usual math divides the total by the deficit: 10 kg × 7,700 kcal ÷ 500 kcal = 154 days. That assumes you burn the same on the last day as on the first. You do not. Every kilogram you lose lowers your energy use a little, so a fixed calorie target creates a smaller deficit each week.</p>
      <p>This calculator goes through your diet day by day. It works out your energy use at your current weight, subtracts what you eat, updates your weight, and repeats until you reach your goal.</p>
      <h2>What that does to the timeline</h2>
${table(['Person', 'Goal', 'Simple rule', 'Day by day'], [['Man, 35, 178 cm, 85 kg (187 lb)', '−5 kg', '77 days', '83 days'], ['Man, 35, 178 cm, 85 kg (187 lb)', '−10 kg', '154 days', '180 days'], ['Man, 40, 180 cm, 95 kg (209 lb)', '−15 kg', '231 days', '287 days'], ['Woman, 32, 166 cm, 72 kg (159 lb)', '−8 kg (400 kcal deficit)', '154 days', '180 days']])}
      <p>For a few kilograms it hardly matters. For bigger goals you need weeks more than the simple rule says, and that is normal. It is no sign that your metabolism is "broken".</p>
      <h2>How to use the date</h2>
      <ol>
        <li><strong>Start with "My date"</strong> and a 500 kcal deficit. Look at the date and ask yourself if you can eat like that until then.</li>
        <li><strong>Have a wedding or a vacation in mind?</strong> Switch to "My calories" and enter the day. If the result is too low, move the goal instead of starving for it.</li>
        <li><strong>Plan breaks.</strong> Holidays and sick weeks will happen. Adding two weeks to the result makes the plan more honest.</li>
        <li><strong>Update it monthly.</strong> Enter your new weight every four weeks. The forecast gets better with every real number.</li>
      </ol>
      <h2>What the forecast cannot know</h2>
      <p>The model assumes you eat the same amount every day and move as much as before. In the first two weeks you often lose faster, because water goes along with stored carbs. Later it may be slower, for example because people move less without noticing when they diet. Treat the date as the middle of a range.</p>
      <p>Not sure which deficit fits you? Compare them in the <a href="/tools/calorie-deficit-calculator/">calorie deficit calculator</a> first.</p>`,
    faq: [['How long does it take to lose 10 kg (22 lb)?', 'With a 500 kcal deficit at the start, about five and a half to six months. The simple 7,700 kcal rule says five, but your energy use drops as you get lighter.'],
      ['How much weight can I lose in a month?', 'Most people lose 1.5 to 3 kg (3 to 6 lb) a month with a 400 to 700 kcal deficit. The first month is often faster because of water.'],
      ['Why does my weight loss slow down?', 'A lighter body needs less energy, so the same meals create a smaller deficit. Recalculate your target after every 4 to 5 kg or move a bit more.'],
      ['Is the date exact?', 'No. It is a forecast from average formulas. Real energy use differs by around 10% between similar people. Log your weight and recalculate once a month.']],
    sources: [SRC.hall, SRC.niddk, SRC.mifflin],
    cta: ['Watch the line go down for real', 'Log your weight and meals in CalTracker and see your trend next to your goal. Weight and calorie tracking are free.'],
  },
  de: {
    path: '/de/tools/abnehm-rechner/', emoji: '🗓️', short: 'Abnehm-Rechner mit Zieldatum',
    title: 'Abnehm-Rechner: Wann erreiche ich mein Wunschgewicht?',
    desc: 'Abnehm-Rechner mit Zieldatum: wie lange du bis zum Wunschgewicht brauchst oder wie viel du bis zu einem festen Tag essen kannst. Gratis, ohne Anmeldung.',
    h1: 'Abnehm-Rechner: Wie lange dauert es?',
    lede: 'Finde heraus, wann du dein Wunschgewicht erreichst oder wie viel du essen kannst, um es bis zu einem festen Tag zu schaffen. Der Rechner berücksichtigt, dass ein leichterer Körper weniger verbraucht.',
    card: 'Wann du dein Wunschgewicht erreichst oder wie viel du bis zu einem festen Datum essen kannst.',
    t: { mode: 'Ich will wissen', modes: [['def', 'Mein Datum'], ['date', 'Meine Kalorien']], def: 'Tägliches Defizit am Anfang', defs: [[250, '250 kcal (sanft)'], [500, '500 kcal (Standard)'], [750, '750 kcal (ehrgeizig)'], [1000, '1.000 kcal (sehr hoch)']], date: 'Bis wann willst du es schaffen?' },
    T: { loc: 'de-DE', eat: 'So viel isst du (kcal/Tag)', weeks: 'Wochen', when: 'Ziel erreicht', level: 'Hier bleibst du stehen', curve: 'Dein Gewicht im Verlauf',
      legend: 'Durchgezogen: realistische Prognose. Gepunktet: die einfache 7.700-kcal-Regel. Grün gestrichelt: dein Ziel.',
      sum: 'Das sind im Schnitt {r} pro Woche. Die einfache Regel würde dir das Ziel {l} Tage früher versprechen. Am Ziel liegt dein Kalorienbedarf bei rund {m} kcal am Tag.',
      up: 'Dieser Rechner ist fürs Abnehmen gedacht. Dein Ziel muss also unter deinem jetzigen Gewicht liegen.', under: 'Mit diesem Ziel läge dein BMI unter 18,5, das gilt als Untergewicht. Wähl bitte ein höheres Ziel oder sprich mit einer Ärztin oder einem Arzt.',
      soon: 'Wähl bitte ein Datum, das mindestens eine Woche entfernt ist.', impossible: 'Das geht sich bis dahin nicht aus, selbst ganz ohne Essen. Wähl bitte ein späteres Datum.',
      plateau: 'Mit diesen Kalorien bleibt dein Gewicht bei etwa {w} stehen, also über deinem Ziel. Wähl ein größeres Defizit oder beweg dich mehr.',
      low: 'Das sind weniger als {x} kcal am Tag, die übliche Untergrenze ohne ärztliche Begleitung. Ein späteres Datum ist der bessere Plan.', fast: 'Das ist mehr als 1 % deines Körpergewichts pro Woche. In dem Tempo verlierst du wahrscheinlich auch Muskeln. Mit einem späteren Datum hältst du leichter durch.' },
    body: `      <h2>Warum viele Abnehm-Rechner zu optimistisch sind</h2>
      <p>Die übliche Rechnung teilt alles durch das Defizit: 10 kg × 7.700 kcal ÷ 500 kcal = 154 Tage. Sie tut so, als würdest du am letzten Tag genauso viel verbrauchen wie am ersten. Das stimmt nicht. Mit jedem Kilo sinkt dein Verbrauch ein wenig, und bei gleichem Essen wird das Defizit von Woche zu Woche kleiner.</p>
      <p>Dieser Rechner geht deshalb Tag für Tag durch: Er berechnet den Verbrauch bei deinem aktuellen Gewicht, zieht dein Essen ab, passt das Gewicht an und wiederholt das bis zum Ziel.</p>
      <h2>Was das für die Dauer bedeutet</h2>
${table(['Person', 'Ziel', 'Einfache Regel', 'Tag für Tag'], [['Mann, 35, 178 cm, 85 kg', '−5 kg', '77 Tage', '83 Tage'], ['Mann, 35, 178 cm, 85 kg', '−10 kg', '154 Tage', '180 Tage'], ['Mann, 40, 180 cm, 95 kg', '−15 kg', '231 Tage', '287 Tage'], ['Frau, 32, 166 cm, 72 kg', '−8 kg (400 kcal Defizit)', '154 Tage', '180 Tage']])}
      <p>Bei ein paar Kilo fällt es kaum auf. Bei größeren Zielen brauchst du Wochen länger, und das ist normal. Dein Stoffwechsel ist deswegen nicht „eingeschlafen“.</p>
      <h2>So nutzt du das Datum</h2>
      <ol>
        <li><strong>Starte mit „Mein Datum“</strong> und 500 kcal Defizit. Frag dich dann, ob du bis dahin wirklich so essen kannst.</li>
        <li><strong>Hochzeit oder Urlaub im Kopf?</strong> Wechsle zu „Meine Kalorien“ und gib den Tag ein. Ist das Ergebnis zu niedrig, verschieb lieber das Ziel, als dafür zu hungern.</li>
        <li><strong>Plane Pausen ein.</strong> Feiertage und kranke Wochen kommen sicher. Zwei Wochen extra machen den Plan ehrlicher.</li>
        <li><strong>Rechne jeden Monat neu.</strong> Trag alle vier Wochen dein neues Gewicht ein. Mit jeder echten Zahl wird die Prognose besser.</li>
      </ol>
      <h2>Was die Prognose nicht wissen kann</h2>
      <p>Der Rechner nimmt an, dass du jeden Tag gleich viel isst und dich gleich viel bewegst. In den ersten zwei Wochen geht es oft schneller, weil mit den Kohlenhydratspeichern auch Wasser verschwindet. Später kann es langsamer gehen, etwa weil man sich in einer Diät unbemerkt weniger bewegt. Sieh das Datum als Mitte eines Zeitraums.</p>
      <p>Du weißt noch nicht, welches Defizit zu dir passt? Vergleiche sie zuerst im <a href="/de/tools/kaloriendefizit-rechner/">Kaloriendefizit-Rechner</a>.</p>`,
    faq: [['Wie lange dauert es, 10 Kilo abzunehmen?', 'Mit 500 kcal Defizit am Anfang etwa fünfeinhalb bis sechs Monate. Die einfache 7.700-kcal-Regel sagt fünf, aber dein Verbrauch sinkt mit dem Gewicht.'],
      ['Wie viel kann ich in einem Monat abnehmen?', 'Die meisten nehmen mit 400 bis 700 kcal Defizit 1,5 bis 3 kg im Monat ab. Im ersten Monat ist es oft mehr, weil Wasser dabei ist.'],
      ['Warum nehme ich immer langsamer ab?', 'Ein leichterer Körper braucht weniger Energie. Mit demselben Essen wird dein Defizit also kleiner. Berechne dein Ziel alle 4 bis 5 Kilo neu oder beweg dich etwas mehr.'],
      ['Ist das Datum genau?', 'Nein, es ist eine Prognose aus Durchschnittsformeln. Der echte Verbrauch weicht zwischen ähnlichen Menschen um etwa 10 % ab. Trag dein Gewicht ein und rechne einmal im Monat neu.']],
    sources: [SRC.hall, SRC.niddk, SRC.mifflin],
    cta: ['Sieh zu, wie die Linie sinkt', 'Trag Gewicht und Mahlzeiten in CalTracker ein und sieh deinen Verlauf neben deinem Ziel. Beides ist gratis.'],
  },
};

const ACT = [1.2, 1.375, 1.55, 1.725];
export const tdee = {
  altPath: '/tools/calorie-calculator/',
  de: {
    path: '/de/tools/kalorienrechner/', emoji: '🔥', short: 'Kalorienrechner',
    title: 'Kalorienrechner: Grundumsatz und Gesamtumsatz berechnen',
    desc: 'Kalorienbedarf berechnen: Grundumsatz, Gesamtumsatz, dein Ziel zum Abnehmen oder Zunehmen und passende Makros. Kostenlos und ohne Anmeldung.',
    h1: 'Kalorienrechner: dein Kalorienbedarf pro Tag',
    lede: 'Berechne deinen Grundumsatz, deinen Gesamtumsatz und wie viel du essen solltest, um abzunehmen, dein Gewicht zu halten oder zuzunehmen.',
    card: 'Grundumsatz, Gesamtumsatz, dein Tagesziel und passende Makros auf einen Blick.',
    t: { goal: 'Dein Ziel', goals: [['lose', 'Abnehmen'], ['maintain', 'Halten'], ['gain', 'Zunehmen']], pace: 'Tempo', paces: [[250, 'Sanft (250 kcal am Tag)'], [500, 'Standard (500 kcal am Tag)'], [750, 'Zügig (750 kcal am Tag)']] },
    T: { bmr: 'Grundumsatz (kcal)', tdee: 'Gesamtumsatz (kcal)', target: 'Dein Tagesziel (kcal)', macros: 'Makro-Vorschlag (30 % Eiweiß, 50 % Kohlenhydrate, 20 % Fett)', protein: 'Eiweiß', carbs: 'Kohlenhydrate', fat: 'Fett',
      low: 'Das liegt unter {x} kcal am Tag, der üblichen Untergrenze ohne ärztliche Begleitung. Wähl ein sanfteres Tempo.',
      note_lose: 'Ein Startwert: Wiege dich zwei bis drei Wochen und passe dein Ziel dann um 100 bis 200 kcal an.', note_maintain: 'Mit dieser Menge bleibt dein Gewicht im Schnitt gleich.', note_gain: 'Für Muskelaufbau reicht meist ein kleiner Überschuss, zusammen mit Krafttraining und genug Eiweiß.' },
    body: `      <h2>Grundumsatz und Gesamtumsatz: der Unterschied</h2>
      <p><strong>Grundumsatz</strong> ist die Energie, die dein Körper in völliger Ruhe braucht, also für Atmung, Herz, Gehirn und Körperwärme. <strong>Gesamtumsatz</strong> ist alles zusammen: Grundumsatz, Alltag und Sport. Isst du genau so viel, bleibt dein Gewicht gleich. Auf diese Zahl kommt es beim Kalorienzählen an.</p>
      <h2>Die Formel dahinter</h2>
      <p>Der Rechner nutzt die Mifflin-St-Jeor-Formel, eine der genauesten für den Alltag. Dieselbe Formel steckt auch in der CalTracker-App.</p>
      <div class="formula"><strong>Männer:</strong> 10 × Gewicht (kg) + 6,25 × Größe (cm) − 5 × Alter + 5<br><strong>Frauen:</strong> 10 × Gewicht (kg) + 6,25 × Größe (cm) − 5 × Alter − 161<br><strong>Gesamtumsatz:</strong> Grundumsatz × Aktivitätsfaktor (1,2 bis 1,9)</div>
      <h2>Kalorienbedarf: Tabelle mit Beispielen</h2>
${table(['Person', 'Grundumsatz', 'Kaum aktiv', 'Leicht aktiv', 'Mäßig aktiv', 'Sehr aktiv'], [[165, 60, 'f', 30], [170, 70, 'f', 30], [165, 70, 'f', 50], [175, 75, 'm', 30], [180, 85, 'm', 30], [180, 85, 'm', 50]].map((p) => [`${p[2] === 'm' ? 'Mann' : 'Frau'}, ${p[3]}, ${p[0]} cm, ${p[1]} kg`, n('de', bmr(p)), ...ACT.map((a) => n('de', bmr(p) * a))]))}
      <p>Alle Werte in kcal pro Tag.</p>
      <h2>Die richtige Aktivität wählen</h2>
      <p>Hier passieren die meisten Fehler. Wer im Büro sitzt und drei Mal pro Woche eine Stunde trainiert, ist „leicht aktiv“ und nicht „sehr aktiv“. Bist du unsicher, nimm die niedrigere Stufe. Nach zwei bis drei Wochen zeigt dir die Waage, ob sie passt.</p>
      <h2>Vom Kalorienbedarf zum Ziel</h2>
      <ul>
        <li><strong>Abnehmen:</strong> 250 bis 500 kcal unter dem Gesamtumsatz. Vergleiche die Stufen im <a href="/de/tools/kaloriendefizit-rechner/">Kaloriendefizit-Rechner</a>.</li>
        <li><strong>Halten:</strong> im Schnitt genau deinen Gesamtumsatz. Einzelne Tage dürfen abweichen.</li>
        <li><strong>Zunehmen:</strong> 250 bis 500 kcal darüber, mit Krafttraining und <a href="/de/tools/eiweissbedarf-rechner/">genug Eiweiß</a>.</li>
      </ul>`,
    faq: [['Wie viele Kalorien brauche ich am Tag?', 'Das hängt von Größe, Gewicht, Alter, Geschlecht und Bewegung ab. Eine leicht aktive Frau mit 60 bis 70 kg liegt meist bei 1.800 bis 2.000 kcal, ein leicht aktiver Mann mit 75 bis 85 kg bei 2.300 bis 2.500 kcal.'],
      ['Wie genau ist der Kalorienrechner?', 'Die Formel trifft den Grundumsatz bei den meisten auf etwa 10 % genau. Der unsichere Teil ist die Aktivität. Nimm das Ergebnis als Startwert und passe es nach deinem Gewichtsverlauf an.'],
      ['Darf ich weniger als meinen Grundumsatz essen?', 'Kurzfristig ist das bei gesunden Erwachsenen nicht automatisch gefährlich, auf Dauer wird es aber schwer, genug Nährstoffe zu bekommen. Unter 1.200 kcal (Frauen) oder 1.500 kcal (Männer) solltest du nur mit ärztlicher Begleitung gehen.'],
      ['Wie oft sollte ich neu rechnen?', 'Immer, wenn sich dein Gewicht um 4 bis 5 kg oder deine Aktivität deutlich geändert hat.']],
    sources: [SRC.mifflin, SRC.hall],
    cta: ['Dein Kalorienbedarf, automatisch mitgezählt', 'CalTracker berechnet dein Ziel und zieht jede Mahlzeit ab. Suche, Barcode-Scanner und manuelles Eintragen sind gratis.'],
  },
};
