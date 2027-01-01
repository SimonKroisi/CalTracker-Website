import { table, n, SRC } from '../html.mjs';
import { walk } from '../tools/energy.mjs';
const mac = (k, s) => [k * s[0] / 4, k * s[1] / 4, k * s[2] / 9];
const STY = [[.3, .5, .2], [.35, .4, .25], [.35, .25, .4], [.25, .05, .7]];

export const macros = {
  en: {
    path: '/tools/macro-calculator/', emoji: '🥗', short: 'Macro Calculator',
    title: 'Macro Calculator: Protein, Carbs & Fat in Grams',
    desc: 'Free macro calculator: turn your daily calories into grams of protein, carbs and fat, per day and per meal. Balanced, high protein, low carb or keto.',
    h1: 'Macro Calculator',
    lede: 'Turn your daily calories into grams of protein, carbs and fat. Pick a style, see the split per day and per meal, and check if your protein is high enough for your weight.',
    card: 'Your calories as grams of protein, carbs and fat, per day and per meal, in five styles.',
    t: { kcal: 'Calories per day', kcalHint: 'Not sure? Use the <a href="/tools/calorie-calculator/">calorie calculator</a> first.', style: 'Style', meals: 'Meals per day',
      styles: [['balanced', 'Balanced (30 / 50 / 20)'], ['high', 'High protein (35 / 40 / 25)'], ['training', 'Strength training (1.8 g protein per kg)'], ['lowcarb', 'Low carb (35 / 25 / 40)'], ['keto', 'Keto (25 / 5 / 70)']] },
    T: { names: ['Protein', 'Carbs', 'Fat'], h0: '', h1: 'Share', h2: 'Calories', h3: 'Per meal ({n})', needW: 'This style is based on your body weight. Please enter it above.', perkg: 'That is {x} of protein.', lowP: 'This is below the general recommendation of 0.8 g per kg. A higher protein style fits better.', highP: 'This is more than most people benefit from. You can shift some of it to carbs or fat.', over: 'Your calories are too low for this style: protein and fat alone already use them up.' },
    body: `      <h2>What are macros?</h2>
      <p>Macronutrients are the three parts of food that deliver energy: protein, carbohydrates and fat. Counting macros means you look at where your calories come from as well as how many there are.</p>
${table(['Macro', 'Energy', 'What it does', 'Good sources'], [['Protein', '4 kcal per g', 'Builds and keeps muscle, fills you up', 'Meat, fish, eggs, dairy, tofu, lentils'], ['Carbs', '4 kcal per g', 'Fuel for training and your brain', 'Oats, rice, potatoes, fruit, bread'], ['Fat', '9 kcal per g', 'Hormones, cell walls, vitamin uptake', 'Olive oil, nuts, avocado, oily fish']])}
      <h2>How the calculation works</h2>
      <p>Each style gives every macro a share of your calories. Dividing by 4 or 9 turns that share into grams.</p>
      <div class="formula">2,000 kcal × 30% ÷ 4 = 150 g protein<br>2,000 kcal × 50% ÷ 4 = 250 g carbs<br>2,000 kcal × 20% ÷ 9 = 44 g fat</div>
      <p>"Strength training" works differently. It sets protein by your body weight (1.8 g per kg, 0.8 g per lb), keeps fat at 0.8 g per kg or more, and fills the rest with carbs.</p>
      <h2>Macros for common calorie targets</h2>
${table(['Calories', 'Balanced', 'High protein', 'Low carb', 'Keto'], [1500, 1800, 2000, 2200, 2500, 3000].map((k) => [`${n('en', k)} kcal`, ...STY.map((s) => mac(k, s).map(Math.round).join(' / '))]))}
      <p>Grams of protein / carbs / fat per day.</p>
      <h2>Which style should you pick?</h2>
      <ul>
        <li><strong>Balanced</strong> is the best start if you have never counted macros. It is also the default in the CalTracker app.</li>
        <li><strong>High protein</strong> helps in a calorie deficit, because protein keeps you full and protects muscle.</li>
        <li><strong>Strength training</strong> fits if you lift three or more times a week.</li>
        <li><strong>Low carb and keto</strong> are a matter of taste. With equal calories and protein, they do not burn more fat than other splits. Talk to a doctor before keto if you have diabetes or take blood pressure medication.</li>
      </ul>
      <h2>How strict do you need to be?</h2>
      <p>Less than you think. Hit your calories, get your protein within about 10 g, and let carbs and fat land where they land. Nobody's progress depends on 4 g of fat.</p>`,
    faq: [['How do I calculate my macros?', 'Start with your daily calories, give each macro a share (for example 30% protein, 50% carbs, 20% fat), then divide protein and carb calories by 4 and fat calories by 9.'],
      ['What is the best macro split for weight loss?', 'The one you can stick to, as long as you are in a calorie deficit. A protein share of 30% or more makes it easier, because it keeps you full and helps you keep muscle.'],
      ['Should I count calories or macros?', 'Calories decide if you gain or lose weight. Macros influence hunger, training and how much of the change is muscle. Calories plus protein is a good middle way.'],
      ['Do I need to count fiber or alcohol?', 'Alcohol has 7 kcal per gram and belongs to none of the three macros, so count its calories. Fiber is part of the carbs on most US labels and listed separately on EU labels.']],
    sources: [SRC.issn, SRC.morton],
    cta: ['Your macros, tracked with every meal', 'CalTracker shows protein, carbs and fat next to your calories and adds them up for you. Macro tracking is free.'],
  },
  de: {
    path: '/de/tools/makro-rechner/', emoji: '🥗', short: 'Makro-Rechner',
    title: 'Makro-Rechner: Eiweiß, Kohlenhydrate und Fett in Gramm',
    desc: 'Makros berechnen: aus deinen Kalorien werden Gramm Eiweiß, Kohlenhydrate und Fett, pro Tag und pro Mahlzeit. Ausgewogen, High Protein, Low Carb, Keto.',
    h1: 'Makro-Rechner',
    lede: 'Mach aus deinen Kalorien Gramm Eiweiß, Kohlenhydrate und Fett. Wähl einen Stil, sieh die Mengen pro Tag und pro Mahlzeit und prüf, ob dein Eiweiß zu deinem Gewicht passt.',
    card: 'Aus Kalorien werden Gramm Eiweiß, Kohlenhydrate und Fett, pro Tag und pro Mahlzeit.',
    t: { kcal: 'Kalorien pro Tag', kcalHint: 'Unsicher? Starte mit dem <a href="/de/tools/kalorienrechner/">Kalorienrechner</a>.', style: 'Stil', meals: 'Mahlzeiten pro Tag',
      styles: [['balanced', 'Ausgewogen (30 / 50 / 20)'], ['high', 'High Protein (35 / 40 / 25)'], ['training', 'Krafttraining (1,8 g Eiweiß pro kg)'], ['lowcarb', 'Low Carb (35 / 25 / 40)'], ['keto', 'Keto (25 / 5 / 70)']] },
    T: { names: ['Eiweiß', 'Kohlenhydrate', 'Fett'], h0: '', h1: 'Anteil', h2: 'Kalorien', h3: 'Pro Mahlzeit ({n})', needW: 'Dieser Stil richtet sich nach deinem Körpergewicht. Trag es bitte oben ein.', perkg: 'Das sind {x} Eiweiß.', lowP: 'Damit liegst du unter der allgemeinen Empfehlung von 0,8 g pro kg. Ein Stil mit mehr Eiweiß passt besser.', highP: 'Das ist mehr, als den meisten etwas bringt. Du kannst einen Teil auf Kohlenhydrate oder Fett verschieben.', over: 'Deine Kalorien reichen für diesen Stil nicht: Eiweiß und Fett verbrauchen sie schon allein.' },
    body: `      <h2>Was sind Makros?</h2>
      <p>Makronährstoffe sind die drei Bestandteile im Essen, die Energie liefern: Eiweiß, Kohlenhydrate und Fett. Wer Makros zählt, schaut neben der Menge der Kalorien auch darauf, woher sie kommen.</p>
${table(['Makro', 'Energie', 'Wofür', 'Gute Quellen'], [['Eiweiß', '4 kcal pro g', 'Baut Muskeln auf und erhält sie, macht satt', 'Fleisch, Fisch, Eier, Topfen/Quark, Tofu, Linsen'], ['Kohlenhydrate', '4 kcal pro g', 'Energie fürs Training und fürs Gehirn', 'Haferflocken, Reis, Kartoffeln, Obst, Brot'], ['Fett', '9 kcal pro g', 'Hormone, Zellen, Aufnahme von Vitaminen', 'Olivenöl, Nüsse, Avocado, fetter Fisch']])}
      <h2>So wird gerechnet</h2>
      <p>Jeder Stil gibt jedem Makro einen Anteil an deinen Kalorien. Geteilt durch 4 oder 9 werden daraus Gramm.</p>
      <div class="formula">2.000 kcal × 30 % ÷ 4 = 150 g Eiweiß<br>2.000 kcal × 50 % ÷ 4 = 250 g Kohlenhydrate<br>2.000 kcal × 20 % ÷ 9 = 44 g Fett</div>
      <p>Der Stil „Krafttraining“ rechnet anders: Er richtet das Eiweiß nach deinem Körpergewicht (1,8 g pro kg), lässt das Fett bei mindestens 0,8 g pro kg und füllt den Rest mit Kohlenhydraten auf.</p>
      <h2>Makros für gängige Kalorienziele</h2>
${table(['Kalorien', 'Ausgewogen', 'High Protein', 'Low Carb', 'Keto'], [1500, 1800, 2000, 2200, 2500, 3000].map((k) => [`${n('de', k)} kcal`, ...STY.map((s) => mac(k, s).map(Math.round).join(' / '))]))}
      <p>Gramm Eiweiß / Kohlenhydrate / Fett pro Tag.</p>
      <h2>Welcher Stil passt zu dir?</h2>
      <ul>
        <li><strong>Ausgewogen</strong> ist der beste Start, wenn du noch nie Makros gezählt hast. So ist auch die CalTracker-App voreingestellt.</li>
        <li><strong>High Protein</strong> hilft im Kaloriendefizit, weil Eiweiß satt macht und die Muskeln schützt.</li>
        <li><strong>Krafttraining</strong> passt, wenn du drei Mal pro Woche oder öfter Gewichte hebst.</li>
        <li><strong>Low Carb und Keto</strong> sind Geschmackssache. Bei gleichen Kalorien und gleichem Eiweiß verbrennst du damit nicht mehr Fett. Sprich vor Keto mit deiner Ärztin oder deinem Arzt, wenn du Diabetes hast oder Blutdruckmittel nimmst.</li>
      </ul>
      <h2>Wie genau musst du sein?</h2>
      <p>Lockerer, als du denkst. Triff deine Kalorien, komm beim Eiweiß auf etwa 10 g heran und lass den Rest laufen. An 4 g Fett scheitert niemand.</p>`,
    faq: [['Wie berechne ich meine Makros?', 'Nimm deine Kalorien pro Tag, gib jedem Makro einen Anteil (zum Beispiel 30 % Eiweiß, 50 % Kohlenhydrate, 20 % Fett) und teile die Kalorien aus Eiweiß und Kohlenhydraten durch 4, die aus Fett durch 9.'],
      ['Welche Makroverteilung ist beim Abnehmen am besten?', 'Die, die du durchhältst, solange du im Kaloriendefizit bist. Mit mindestens 30 % Eiweiß fällt es leichter, weil du länger satt bleibst und Muskeln behältst.'],
      ['Kalorien oder Makros zählen?', 'Die Kalorien entscheiden, ob du zu- oder abnimmst. Die Makros beeinflussen Hunger, Training und wie viel davon Muskeln sind. Kalorien plus Eiweiß ist ein guter Mittelweg.'],
      ['Wohin gehört Alkohol?', 'Alkohol hat 7 kcal pro Gramm und zählt zu keinem der drei Makros. Trag deshalb einfach seine Kalorien ein.']],
    sources: [SRC.issn, SRC.morton],
    cta: ['Deine Makros, bei jeder Mahlzeit mitgezählt', 'CalTracker zeigt Eiweiß, Kohlenhydrate und Fett neben den Kalorien und rechnet alles zusammen. Makros tracken ist gratis.'],
  },
};

const PW = [50, 60, 70, 80, 90, 100];
export const protein = {
  en: {
    path: '/tools/protein-calculator/', emoji: '🥩', short: 'Protein Calculator',
    title: 'Protein Calculator: How Much Protein Do You Need a Day?',
    desc: 'Free protein calculator by body weight and goal: daily grams for health, muscle gain or fat loss, split per meal, with real food portions.',
    h1: 'Protein Calculator',
    lede: 'Enter your weight and goal to see how much protein you need per day and per meal, and what that looks like on a plate.',
    card: 'Daily protein for your weight and goal, per meal and as real food portions.',
    t: { goal: 'Goal', goals: [['0.8-0.8', 'Stay healthy, little exercise'], ['1.2-1.6', 'Regular exercise, stay fit'], ['1.6-2.2', 'Build muscle'], ['1.6-2.4', 'Lose fat, keep muscle'], ['1.0-1.2', 'Healthy aging (65+)']], meals: 'Meals per day' },
    T: { day: 'Protein per day', meal: 'Per meal ({n} meals)', kcal: 'Calories from protein', food: 'One meal, for example', amount: 'Amount for {g} g protein',
      foods: [['Chicken breast, cooked', .307, ''], ['Salmon, cooked', .236, ''], ['Eggs, boiled', 7, 'eggs'], ['Greek yogurt, nonfat', .103, ''], ['Firm tofu', .155, ''], ['Lentils, cooked', .091, '']],
      note: 'Aim for the lower end on easy days and the upper end when you train hard or eat in a deficit.', heavy: 'With a lot of body fat, your goal weight is the better basis, because fat tissue needs hardly any protein.' },
    body: `      <h2>How much protein do you need per day?</h2>
      <p>The general recommendation for adults is about 0.8 g per kilogram of body weight (0.36 g per pound). It covers the needs of nearly everyone who is healthy and does not train much. For building or keeping muscle, studies point to more.</p>
${table(['Goal', 'Per kg', 'Per lb', 'Why'], [['Stay healthy', '0.8 g', '0.36 g', 'Covers basic needs (EFSA: 0.83 g)'], ['Regular exercise', '1.2–1.6 g', '0.55–0.73 g', 'Repair and adaptation'], ['Build muscle', '1.6–2.2 g', '0.73–1.0 g', 'Gains level off around 1.6 g on average'], ['Lose fat', '1.6–2.4 g', '0.73–1.1 g', 'Keeps you full and protects muscle'], ['65 and older', '1.0–1.2 g', '0.45–0.55 g', 'Slows age-related muscle loss']])}
      <h2>Protein by body weight</h2>
${table(['Weight', 'Healthy', 'Exercise', 'Build muscle'], PW.map((w) => [`${w} kg (${Math.round(w * 2.2046)} lb)`, `${Math.round(w * .8)} g`, `${Math.round(w * 1.2)}–${Math.round(w * 1.6)} g`, `${Math.round(w * 1.6)}–${Math.round(w * 2.2)} g`]))}
      <h2>Does more protein build more muscle?</h2>
      <p>Only up to a point. A 2018 analysis of 49 studies with 1,863 people found that extra protein helped strength training, and that the benefit for muscle mass stopped at around 1.6 g per kilogram on average. The range up to 2.2 g is a safety margin, because some people need more than the average.</p>
      <h2>How to spread it over the day</h2>
      <p>Your daily total matters most. Three to five meals with 20–40 g each are a practical way to get there. The common problem is breakfast: coffee and toast bring 5 g, so dinner has to do all the work. Adding yogurt, eggs or cottage cheese in the morning fixes it.</p>
      <h2>Is a lot of protein dangerous?</h2>
      <p>For healthy people, the amounts on this page are considered safe. If you have kidney disease, follow your doctor's number instead of a calculator's.</p>
      <p>Want to see how protein fits with carbs and fat? Use the <a href="/tools/macro-calculator/">macro calculator</a>.</p>`,
    faq: [['How much protein do I need to build muscle?', 'About 1.6 to 2.2 g per kg of body weight a day (0.7 to 1 g per lb), together with strength training. For 80 kg (176 lb) that is 128 to 176 g.'],
      ['Should I use my current weight or my goal weight?', 'Use your current weight if it is in a normal range. With a lot of body fat, your goal weight gives a more realistic number.'],
      ['Can my body use more than 30 g of protein at once?', 'Yes. Your body digests larger amounts too, it just takes longer. 20 to 40 g per meal is a practical guide and not a hard limit.'],
      ['Do I need protein powder?', 'No. It is convenient when a meal falls short, but food works just as well.']],
    sources: [SRC.morton, SRC.issn, SRC.efsaProtein, SRC.espen],
    cta: ['See your protein add up', 'CalTracker counts protein with every meal you log and shows what is left for today. Free on iPhone and Android.'],
  },
  de: {
    path: '/de/tools/eiweissbedarf-rechner/', emoji: '🥩', short: 'Eiweißbedarf-Rechner',
    title: 'Eiweißbedarf berechnen: Wie viel Eiweiß am Tag?',
    desc: 'Eiweißbedarf-Rechner nach Körpergewicht und Ziel: Gramm pro Tag für Gesundheit, Muskelaufbau oder Abnehmen, aufgeteilt auf Mahlzeiten und Lebensmittel.',
    h1: 'Eiweißbedarf-Rechner',
    lede: 'Gib Gewicht und Ziel ein und sieh, wie viel Eiweiß du pro Tag und pro Mahlzeit brauchst und wie das auf dem Teller aussieht.',
    card: 'Dein Eiweiß pro Tag nach Gewicht und Ziel, pro Mahlzeit und als echte Portionen.',
    t: { goal: 'Ziel', goals: [['0.8-0.8', 'Gesund bleiben, wenig Sport'], ['1.2-1.6', 'Regelmäßig Sport, fit bleiben'], ['1.6-2.2', 'Muskeln aufbauen'], ['1.6-2.4', 'Abnehmen und Muskeln behalten'], ['1.0-1.2', 'Gesund älter werden (ab 65)']], meals: 'Mahlzeiten pro Tag' },
    T: { day: 'Eiweiß pro Tag', meal: 'Pro Mahlzeit (bei {n})', kcal: 'Kalorien aus Eiweiß', food: 'Eine Mahlzeit, zum Beispiel', amount: 'Menge für {g} g Eiweiß',
      foods: [['Hühnerbrust, gegart', .307, ''], ['Lachs, gegart', .236, ''], ['Eier, gekocht', 7, 'Eier'], ['Magertopfen / Magerquark', .119, ''], ['Tofu', .155, ''], ['Linsen, gekocht', .091, '']],
      note: 'Nimm an ruhigen Tagen eher den unteren Wert und den oberen, wenn du hart trainierst oder im Defizit isst.', heavy: 'Bei hohem Körperfett ist dein Zielgewicht die bessere Grundlage, weil Fettgewebe kaum Eiweiß braucht.' },
    body: `      <h2>Wie viel Eiweiß brauchst du am Tag?</h2>
      <p>Die Deutsche Gesellschaft für Ernährung empfiehlt Erwachsenen 0,8 g pro Kilo Körpergewicht und ab 65 Jahren 1,0 g. Damit ist versorgt, wer gesund ist und wenig trainiert. Für den Aufbau und Erhalt von Muskeln sprechen Studien für mehr.</p>
${table(['Ziel', 'Pro kg Körpergewicht', 'Warum'], [['Gesund bleiben', '0,8 g', 'Deckt den Grundbedarf'], ['Regelmäßig Sport', '1,2–1,6 g', 'Reparatur und Anpassung'], ['Muskelaufbau', '1,6–2,2 g', 'Ab etwa 1,6 g bringt mehr im Schnitt kaum noch etwas'], ['Abnehmen', '1,6–2,4 g', 'Macht satt und schützt die Muskeln'], ['Ab 65 Jahren', '1,0–1,2 g', 'Bremst den Muskelabbau im Alter']])}
      <h2>Eiweißbedarf nach Körpergewicht</h2>
${table(['Gewicht', 'Gesund bleiben', 'Sport', 'Muskelaufbau'], PW.map((w) => [`${w} kg`, `${Math.round(w * .8)} g`, `${Math.round(w * 1.2)}–${Math.round(w * 1.6)} g`, `${Math.round(w * 1.6)}–${Math.round(w * 2.2)} g`]))}
      <h2>Bringt mehr Eiweiß mehr Muskeln?</h2>
      <p>Nur bis zu einem Punkt. Eine Auswertung von 49 Studien mit 1.863 Personen aus dem Jahr 2018 zeigt: Zusätzliches Eiweiß hilft beim Krafttraining, aber für die Muskelmasse war im Schnitt bei etwa 1,6 g pro Kilo Schluss. Der Bereich bis 2,2 g ist ein Puffer, weil manche mehr brauchen als der Durchschnitt.</p>
      <h2>So verteilst du es über den Tag</h2>
      <p>Am wichtigsten ist die Summe. Drei bis fünf Mahlzeiten mit je 20 bis 40 g sind ein praktischer Weg dorthin. Meistens hakt es beim Frühstück: Kaffee und eine Marmeladesemmel liefern rund 6 g, und das Abendessen muss alles nachholen. Mit Topfen (Quark), Skyr oder Eiern am Morgen löst sich das.</p>
      <h2>Ist viel Eiweiß schädlich?</h2>
      <p>Für gesunde Menschen gelten die Mengen auf dieser Seite als unbedenklich. Bei einer Nierenerkrankung zählt der Wert deiner Ärztin oder deines Arztes und nicht der eines Rechners.</p>
      <p>Wie Eiweiß zu Kohlenhydraten und Fett passt, zeigt dir der <a href="/de/tools/makro-rechner/">Makro-Rechner</a>.</p>`,
    faq: [['Wie viel Eiweiß brauche ich für den Muskelaufbau?', 'Etwa 1,6 bis 2,2 g pro Kilo Körpergewicht am Tag, zusammen mit Krafttraining. Bei 80 kg sind das 128 bis 176 g.'],
      ['Zählt mein aktuelles Gewicht oder mein Zielgewicht?', 'Bei normalem Gewicht das aktuelle. Mit viel Körperfett liefert das Zielgewicht einen realistischeren Wert.'],
      ['Kann der Körper nur 30 g Eiweiß auf einmal aufnehmen?', 'Nein. Auch größere Mengen werden verwertet, es dauert nur länger. 20 bis 40 g pro Mahlzeit sind eine praktische Richtschnur und keine Grenze.'],
      ['Brauche ich Eiweißpulver?', 'Nein. Es ist bequem, wenn eine Mahlzeit zu wenig liefert. Mit normalem Essen klappt es genauso.']],
    sources: [SRC.dge, SRC.morton, SRC.issn, SRC.espen],
    cta: ['Sieh, wie dein Eiweiß zusammenkommt', 'CalTracker zählt das Eiweiß bei jeder Mahlzeit mit und zeigt, was heute noch fehlt. Gratis für iPhone und Android.'],
  },
};

const KG = [50, 60, 70, 80, 90, 100, 110], ST = [3000, 5000, 7500, 10000, 12000, 15000, 20000];
const stepTable = (l) => table([l === 'de' ? 'Schritte' : 'Steps', ...KG.map((k) => (l === 'de' ? `${k} kg` : `${k} kg / ${Math.round(k * 2.2046)} lb`))], ST.map((s) => [n(l, s), ...KG.map((k) => n(l, Math.round(walk(s, k, 172, 'x', 4.8).gross / 5) * 5))]));
const PACES = [3.2, 4.8, 5.6, 6.4];
export const steps = {
  en: {
    path: '/tools/steps-to-calories-calculator/', emoji: '👟', short: 'Steps to Calories Calculator',
    title: 'Steps to Calories Calculator: What 10,000 Steps Burn',
    desc: 'How many calories do your steps burn? Calculator by weight, height and pace, with distance and time, plus a chart from 3,000 to 20,000 steps.',
    h1: 'Steps to Calories Calculator',
    lede: 'See how many calories your steps burn based on your weight, height and pace. You also get the distance and the time it takes.',
    card: 'Calories, distance and time for any number of steps, based on your body and pace.',
    t: { steps: 'Steps', pace: 'Pace', paces: [[3.2, 'Slow stroll (3.2 km/h, 2 mph)'], [4.8, 'Normal walk (4.8 km/h, 3 mph)'], [5.6, 'Brisk walk (5.6 km/h, 3.5 mph)'], [6.4, 'Very brisk (6.4 km/h, 4 mph)']] },
    T: { gross: 'Burned in total', net: 'Extra compared to sitting', dist: 'Distance', h1: 'Steps', h2: 'Total', h3: 'Extra', h4: 'Distance', h5: 'Time', note: 'Walking time: about {t}. For weight loss, "extra" is the honest number, because you would have burned the rest on the couch.' },
    body: `      <h2>How many calories do 10,000 steps burn?</h2>
      <p>For most adults between 300 and 500 kcal in total. A person of 70 kg (154 lb) burns about ${Math.round(walk(10000, 70, 172, 'x', 4.8).gross / 10) * 10} kcal at a normal pace. Around ${Math.round(walk(10000, 70, 172, 'x', 4.8).net / 10) * 10} of those are on top of what the body uses at rest anyway.</p>
      <h2>Steps to calories chart</h2>
${stepTable('en')}
      <p>Total kcal at a normal pace (4.8 km/h, 3 mph) for a height of 172 cm (5'8").</p>
      <h2>Total or extra calories?</h2>
      <p>Most charts show the total, and that is why walking looks better than it is. Your body also burns energy while you sit. If you want to know how much your walk adds to your calorie budget, use the "extra" number. It is roughly two thirds of the total.</p>
      <h2>How the calculator works</h2>
      <ol>
        <li><strong>Steps to distance:</strong> your step length is about 41.5% of your height (41.3% for women).</li>
        <li><strong>Distance to time:</strong> distance divided by the pace you picked.</li>
        <li><strong>Time to calories:</strong> the walking equation of the American College of Sports Medicine gives oxygen use from speed and weight. One liter of oxygen equals about 5 kcal.</li>
      </ol>
      <div class="formula">Oxygen (ml per kg per minute) = 3.5 + 0.1 × speed (m per minute)</div>
      <p>Hills, stairs, sand and a backpack are not included and can add a lot. Running burns more per step, so this calculator is only meant for walking.</p>
      <h2>Do 10,000 steps help you lose weight?</h2>
      <p>They help, mostly because they are easy to repeat. Say you walk 5,000 steps more per day than before. At 70 kg that is around ${Math.round(walk(5000, 70, 172, 'x', 4.8).net / 10) * 10} extra kcal a day, or about half a kilogram of fat in a month if you do not eat more. Food is still the bigger lever. The <a href="/tools/calorie-deficit-calculator/">calorie deficit calculator</a> shows how both add up.</p>`,
    faq: [['How many calories does one step burn?', 'About 0.03 to 0.05 kcal. Heavier and taller people burn more per step.'],
      ['How far is 10,000 steps?', 'Around 7 km or 4.4 miles for a height of 172 cm (5\'8"). It takes about an hour and a half at a normal pace.'],
      ['Do I burn more if I walk faster?', 'Per minute yes, per step only a little. The distance matters more than the pace. Walking faster mainly saves time and trains your heart more.'],
      ['Why does my watch show a different number?', 'Watches use heart rate and their own formulas, and some add your resting energy. Differences of 20 to 30% are common.']],
    sources: [SRC.compendium],
    cta: ['Your steps and your meals in one place', 'CalTracker reads your steps from Apple Health or Health Connect and shows them next to your calories. Free.'],
  },
  de: {
    path: '/de/tools/schritte-kalorien-rechner/', emoji: '👟', short: 'Schritte-Kalorien-Rechner',
    title: 'Schritte in Kalorien umrechnen: Rechner und Tabelle',
    desc: 'Wie viele Kalorien verbrauchen deine Schritte? Rechner nach Gewicht, Größe und Tempo mit Strecke und Dauer, plus Tabelle von 3.000 bis 20.000 Schritten.',
    h1: 'Schritte-Kalorien-Rechner',
    lede: 'Sieh, wie viele Kalorien du mit deinen Schritten verbrauchst, passend zu Gewicht, Größe und Tempo. Dazu bekommst du die Strecke und die Dauer.',
    card: 'Kalorien, Strecke und Dauer für deine Schritte, passend zu Körper und Tempo.',
    t: { steps: 'Schritte', pace: 'Tempo', paces: [[3.2, 'Gemütlich (3,2 km/h)'], [4.8, 'Normal (4,8 km/h)'], [5.6, 'Zügig (5,6 km/h)'], [6.4, 'Sehr zügig (6,4 km/h)']] },
    T: { gross: 'Insgesamt verbraucht', net: 'Mehr als im Sitzen', dist: 'Strecke', h1: 'Schritte', h2: 'Insgesamt', h3: 'Zusätzlich', h4: 'Strecke', h5: 'Dauer', note: 'Gehzeit: etwa {t}. Beim Abnehmen zählt ehrlicherweise der zusätzliche Wert, denn den Rest hättest du auch auf der Couch verbraucht.' },
    body: `      <h2>Wie viele Kalorien verbrennen 10.000 Schritte?</h2>
      <p>Bei den meisten Erwachsenen 300 bis 500 kcal insgesamt. Mit 70 kg sind es bei normalem Tempo rund ${Math.round(walk(10000, 70, 172, 'x', 4.8).gross / 10) * 10} kcal. Davon kommen etwa ${Math.round(walk(10000, 70, 172, 'x', 4.8).net / 10) * 10} kcal zu dem dazu, was dein Körper ohnehin in Ruhe verbraucht.</p>
      <h2>Tabelle: Kalorienverbrauch nach Schritten und Gewicht</h2>
${stepTable('de')}
      <p>Kalorien insgesamt bei normalem Tempo (4,8 km/h) und 172 cm Körpergröße.</p>
      <h2>Insgesamt oder zusätzlich?</h2>
      <p>Die meisten Tabellen zeigen den gesamten Verbrauch. Darum wirkt Gehen dort besser, als es ist, denn auch im Sitzen verbrauchst du Energie. Willst du wissen, was dein Spaziergang für dein Kalorienbudget bringt, nimm den zusätzlichen Wert. Er macht ungefähr zwei Drittel aus.</p>
      <h2>So rechnet der Rechner</h2>
      <ol>
        <li><strong>Schritte zu Strecke:</strong> Deine Schrittlänge beträgt etwa 41,5 % deiner Größe (bei Frauen 41,3 %).</li>
        <li><strong>Strecke zu Zeit:</strong> Strecke geteilt durch das gewählte Tempo.</li>
        <li><strong>Zeit zu Kalorien:</strong> Die Geh-Formel des American College of Sports Medicine berechnet den Sauerstoffverbrauch aus Tempo und Gewicht. Ein Liter Sauerstoff entspricht rund 5 kcal.</li>
      </ol>
      <div class="formula">Sauerstoff (ml pro kg und Minute) = 3,5 + 0,1 × Tempo (m pro Minute)</div>
      <p>Berge, Stiegen, Sand und ein Rucksack sind nicht eingerechnet und können viel ausmachen. Laufen verbraucht pro Schritt mehr, deshalb gilt der Rechner nur fürs Gehen.</p>
      <h2>Helfen 10.000 Schritte beim Abnehmen?</h2>
      <p>Ja, vor allem, weil man sie leicht jeden Tag schafft. Ein Beispiel: Du gehst täglich 5.000 Schritte mehr als bisher. Bei 70 kg sind das rund ${Math.round(walk(5000, 70, 172, 'x', 4.8).net / 10) * 10} kcal zusätzlich am Tag, also etwa ein halbes Kilo Fett im Monat, wenn du nicht mehr isst. Der größere Hebel bleibt das Essen. Wie beides zusammenspielt, zeigt der <a href="/de/tools/kaloriendefizit-rechner/">Kaloriendefizit-Rechner</a>.</p>`,
    faq: [['Wie viele Kalorien verbrennt ein Schritt?', 'Etwa 0,03 bis 0,05 kcal. Je schwerer und größer du bist, desto mehr.'],
      ['Wie viele Kilometer sind 10.000 Schritte?', 'Bei 172 cm Größe rund 7 km. In normalem Tempo dauert das etwa eineinhalb Stunden.'],
      ['Verbrenne ich mehr, wenn ich schneller gehe?', 'Pro Minute ja, pro Schritt nur wenig. Die Strecke zählt mehr als das Tempo. Schneller gehen spart vor allem Zeit und fordert dein Herz mehr.'],
      ['Warum zeigt meine Uhr etwas anderes an?', 'Uhren nutzen den Puls und eigene Formeln, manche rechnen den Ruheverbrauch dazu. Unterschiede von 20 bis 30 % sind normal.']],
    sources: [SRC.compendium],
    cta: ['Schritte und Mahlzeiten an einem Ort', 'CalTracker liest deine Schritte aus Apple Health oder Health Connect und zeigt sie neben deinen Kalorien. Gratis.'],
  },
};
