// Deutsche Startseite = englische index.html mit übersetzten Texten.
// Fehlt ein englischer Text (weil er geändert wurde), bricht der Bau ab: dann hier nachziehen.
const DE = [
  ['CalTracker – AI Calorie Counter & Macro Tracker App', 'KI Kalorienzähler mit Foto: Kalorien zählen | CalTracker'],
  ['Count calories instantly with AI. Snap a photo to track macros, weight & water and get your meals rated. Free AI calorie counter app for Android & iOS.', 'Kalorien zählen per Foto: CalTracker schätzt Kalorien und Makros, scannt Barcodes und trackt Gewicht und Wasser. Gratis für iPhone und Android.'],
  ['Count calories instantly with AI. Snap a photo of your food, track macros, weight & water, and let AI rate your meals. Free on Android & iOS.', 'Kalorien zählen per Foto: CalTracker schätzt Kalorien und Makros, scannt Barcodes und trackt Gewicht und Wasser. Gratis für iPhone und Android.'],
  ['CalTracker – Snap a photo. Get calories. AI calorie counter and macro tracker.', 'CalTracker – Foto machen, Kalorien kennen. KI-Kalorienzähler und Makro-Tracker.'],
  ['"CalTracker: AI Calorie Counter"', '"CalTracker: KI Kalorienzähler"'],
  ['AI-powered calorie counter and macro tracker. Snap a photo of your food to instantly log calories, protein, carbs and fat, track weight, water and steps, and get your meals rated by AI.', 'Kalorienzähler und Makro-Tracker mit KI. Foto vom Essen machen und Kalorien, Eiweiß, Kohlenhydrate und Fett eintragen, dazu Gewicht, Wasser und Schritte tracken und Mahlzeiten bewerten lassen.'],
  // Navigation und Kopf
  ['>Features</a>', '>Funktionen</a>'], ['>Free Tools</a>', '>Gratis-Rechner</a>'], ['aria-label="Toggle theme"', 'aria-label="Hell oder dunkel"'],
  ['class="nav-cta">Download</a>', 'class="nav-cta">App holen</a>'],
  ['Available on Android &amp; iOS', 'Für Android &amp; iOS'],
  ['Track calories.<br>Skip the <span class="accent">math.</span>', 'Kalorien zählen.<br>Ohne <span class="accent">Rechnen.</span>'],
  ['Snap a photo of your meal and get calories, macros, weight and steps — no manual logging, no guesswork, all in one clean app.', 'Der KI-Kalorienzähler mit Foto: Mahlzeit fotografieren, Kalorien und Makros sehen. Gewicht, Wasser und Schritte sind in derselben übersichtlichen App dabei.'],
  ['<small>Download on</small><strong>Google Play</strong>', '<small>Jetzt bei</small><strong>Google Play</strong>'], ['<small>Get it on</small>', '<small>Jetzt bei</small>'], ['<small>Download on</small>', '<small>Laden im</small>'],
  ['CalTracker AI food scanner detecting the foods in a meal photo', 'KI-Scanner von CalTracker erkennt Lebensmittel auf einem Foto'],
  ['CalTracker progress screen with calories burned, steps, workouts and weight', 'Fortschritt in CalTracker mit verbrannten Kalorien, Schritten, Workouts und Gewicht'],
  ['CalTracker AI calorie counter home screen showing daily calories and macros', 'Startbildschirm des Kalorienzählers CalTracker mit Kalorien und Makros des Tages'],
  ['Ways to log food', 'Wege zum Eintragen'], ['Photo scanning', 'Fotoerkennung'], ['<div class="stat-number">AI</div>', '<div class="stat-number">KI</div>'],
  ['Search, quick add &amp; history', 'Suche, Schnelleintrag &amp; Verlauf'], ['<div class="stat-number">Free</div>', '<div class="stat-number">Gratis</div>'], ['Search &amp; barcode scanner', 'Suche &amp; Barcode-Scanner'],
  // Vorschau
  ['>App Preview<', '>App-Vorschau<'], ['See CalTracker in action', 'So sieht CalTracker aus'], ['A clean, intuitive interface that makes nutrition tracking feel effortless.', 'Übersichtlich und einfach, damit das Eintragen nicht zur Arbeit wird.'],
  ['CalTracker home screen with calorie and macro dashboard', 'Startbildschirm von CalTracker mit Kalorien und Makros'], ['>Home Dashboard<', '>Startbildschirm<'],
  ['AI food scanner recognising a meal and estimating calories', 'KI-Scanner erkennt eine Mahlzeit und schätzt die Kalorien'], ['>AI Food Scanner</div>', '>KI-Scanner</div>'],
  ['Weekly calorie and macro statistics and progress charts', 'Wochenstatistik mit Kalorien, Makros und Verlauf'], ['>Statistics<', '>Statistik<'],
  ['AI daily meal evaluation and nutrition score', 'Tagesbewertung der Mahlzeiten durch die KI'], ['>AI Meal Rating<', '>KI-Bewertung<'],
  ['Meal history log of tracked calories and macros', 'Verlauf der eingetragenen Mahlzeiten mit Kalorien und Makros'], ['>Meal History<', '>Verlauf<'],
  ['Weight history chart with BMI gauge and goal trend', 'Gewichtsverlauf mit BMI und Ziel'], ['>Weight Tracking<', '>Gewicht<'],
  // Funktionen
  ['<div class="section-tag">Features</div>', '<div class="section-tag">Funktionen</div>'], ['Made for everyday logging', 'Gemacht für jeden Tag'], ['Faster logging, smarter scans and more ways to keep an eye on your progress.', 'Schneller eintragen, besser scannen und den Fortschritt im Blick behalten.'],
  ['Home screen widgets', 'Widgets für den Startbildschirm'], ['Calories, macros, activity, water, weight, streak and quick actions right on your home screen — on iOS and Android.', 'Kalorien, Makros, Aktivität, Wasser, Gewicht, Streak und Schnellzugriffe direkt am Startbildschirm, auf iOS und Android.'],
  ['Scans run in the background', 'Scans laufen im Hintergrund'], ["Snap your meal and put the phone away. The AI finishes the analysis in the background and notifies you when it's ready.", 'Foto machen und Handy weglegen. Die KI rechnet im Hintergrund fertig und meldet sich, wenn das Ergebnis da ist.'],
  ['Add details by voice', 'Details einsprechen'], ['Dictate extras like “half portion, no sauce” straight into the AI scanner for more accurate results.', 'Sprich Zusätze wie „halbe Portion, ohne Soße“ direkt in den KI-Scanner. Das Ergebnis wird genauer.'],
  ['Nutrition details per food', 'Nährwerte zu jedem Lebensmittel'], ['Tap any detected item to see its full nutrient breakdown, how confident the AI is and where the values come from.', 'Tippe auf ein erkanntes Lebensmittel und sieh alle Nährwerte, wie sicher die KI ist und woher die Werte kommen.'],
  ['Instant search, even offline', 'Sofort-Suche, auch offline'], ['Results appear as you type from an on-device food index for your region — and keep working without a connection.', 'Treffer erscheinen schon beim Tippen, aus einem Verzeichnis für deine Region direkt am Handy. Das klappt auch ohne Internet.'],
  ['Weight trends your way', 'Gewichtsverlauf nach Wahl'], ['Filter your weight chart by 7 days, 30 days, 90 days or all time, and see every goal-weight change on the date you made it.', 'Zeig dein Gewicht über 7, 30 oder 90 Tage oder den ganzen Zeitraum, mit jeder Änderung deines Zielgewichts am richtigen Tag.'],
  ['>In Detail<', '>Im Detail<'], ['Designed to be simple', 'Einfach gehalten'],
  ['Just snap a pic', 'Einfach fotografieren'], ["Point your camera at any meal. CalTracker's AI detects individual food items, estimates portions, and calculates calories and macros — all in seconds.", 'Halt die Kamera auf deine Mahlzeit. Die KI von CalTracker erkennt die einzelnen Lebensmittel, schätzt die Mengen und berechnet Kalorien und Makros.'],
  ['Detects multiple items in one photo', 'Erkennt mehrere Lebensmittel auf einem Foto'], ['Shows confidence percentage per item', 'Zeigt, wie sicher die Erkennung ist'], ['Full macro breakdown (P / C / F)', 'Alle Makros: Eiweiß, Kohlenhydrate, Fett'], ['Select or deselect items before logging', 'Lebensmittel vor dem Eintragen an- und abwählen'], ['Keeps analyzing in the background', 'Rechnet im Hintergrund weiter'],
  ['AI food scanner estimating calories from a food photo', 'KI-Scanner schätzt Kalorien aus einem Foto'],
  ['Track your progress', 'Sieh deinen Fortschritt'], ["See today's activity at a glance — calories burned from steps and workouts, step count with goals, and your weight trend over time.", 'Deine Aktivität auf einen Blick: verbrannte Kalorien aus Schritten und Workouts, Schritte mit Tagesziel und dein Gewichtsverlauf.'],
  ['Calories burned from steps + workouts', 'Verbrannte Kalorien aus Schritten und Workouts'], ['Step counter with daily goal', 'Schrittzähler mit Tagesziel'], ['Weight trend by 7D, 30D, 90D or all time', 'Gewicht über 7, 30, 90 Tage oder insgesamt'], ['Health Connect & Apple Health sync', 'Verbindung mit Health Connect und Apple Health'],
  ['Calorie and macro statistics and progress tracking', 'Statistik zu Kalorien, Makros und Fortschritt'],
  ['Let AI rate your meals', 'Lass deinen Tag bewerten'], ['Get a personalized daily nutrition score from 0 to 100. See your energy balance, individual meal scores, and detailed category breakdowns.', 'Die KI gibt deinem Tag eine Note von 0 bis 100. Du siehst deine Energiebilanz, Noten für einzelne Mahlzeiten und die Gründe dahinter.'],
  ['Overall score with AI explanation', 'Gesamtnote mit Erklärung'], ['Energy balance (consumed − burned = net)', 'Energiebilanz (gegessen − verbrannt = netto)'], ['Individual meal scores', 'Noten für einzelne Mahlzeiten'], ['Macros, Timing & Quality breakdown', 'Makros, Zeitpunkt und Qualität im Detail'],
  ['AI meal evaluation giving a daily nutrition score', 'KI-Bewertung mit Tagesnote'],
  ['Compare your meals', 'Vergleiche deine Tage'], ['Browse your full history with daily summaries. See averages, days on target, total meals, and compare your macro intake day by day.', 'Blättere durch deinen Verlauf mit Zusammenfassung pro Tag: Durchschnitt, Tage im Ziel, Mahlzeiten und Makros im Vergleich.'],
  ['Average calories per day', 'Durchschnittliche Kalorien pro Tag'], ['Days on target counter', 'Tage im Ziel'], ['Daily AI score per entry', 'KI-Note für jeden Tag'], ['Color-coded calorie progress', 'Kalorien farbig markiert'],
  ['Meal history showing previously tracked meals and calories', 'Verlauf mit früheren Mahlzeiten und Kalorien'],
  // Schritte
  ['>Get Started<', '>So geht es los<'], ['Ready in 3 steps', 'Startklar in 3 Schritten'], ['<h3>Download</h3>', '<h3>Laden</h3>'],
  ['Get CalTracker free on Android or iOS. Quick sign-up, then start tracking.', 'Hol dir CalTracker gratis für Android oder iOS. Kurz anmelden, dann geht es los.'],
  ['Set your goals', 'Ziel festlegen'], ['Enter your weight, target, and activity level. CalTracker calculates your daily targets.', 'Gib Gewicht, Ziel und Aktivität ein. CalTracker berechnet deine Werte für jeden Tag.'],
  ['<h3>Start tracking</h3>', '<h3>Eintragen</h3>'], ['Log meals with AI, scan barcodes, track water and weight. Watch your progress grow.', 'Trag Mahlzeiten per Foto, Barcode oder Suche ein, dazu Wasser und Gewicht, und sieh zu, wie du vorankommst.'],
  // FAQ
  ['Frequently asked questions', 'Häufige Fragen'], ['Everything you need to know about the AI calorie counter.', 'Alles Wichtige über den KI-Kalorienzähler.'],
  ['Is CalTracker free?', 'Ist CalTracker kostenlos?'],
  ['Yes. CalTracker is free to download and includes a free forever plan with full calorie and macro tracking, water and weight tracking, and 10 lifetime AI food scans. An optional Pro subscription adds more AI features, such as a full daily AI evaluation and micronutrient tracking.', 'Ja. Der Download ist gratis, und Kalorien, Makros, Barcode-Scanner, Wasser und Gewicht bleiben dauerhaft kostenlos. Dazu bekommst du insgesamt 10 KI-Scans. Mit dem freiwilligen Pro-Abo kommen mehr KI-Funktionen dazu, etwa die volle Tagesbewertung und Vitamine und Mineralstoffe.'],
  ['How does the AI food scanner work?', 'Wie funktioniert das Kalorienzählen per Foto?'],
  ["Just snap a photo of your meal. CalTracker's AI recognises the food and instantly estimates the calories, protein, carbs and fat, then logs them to your daily diary &mdash; so you don't have to search databases or weigh everything by hand.", 'Du fotografierst deine Mahlzeit. Die KI erkennt die Lebensmittel und schätzt Kalorien, Eiweiß, Kohlenhydrate und Fett. Du prüfst das Ergebnis kurz und trägst es ein, ohne zu suchen oder alles abzuwiegen.'],
  ["Just snap a photo of your meal. CalTracker's AI recognises the food and instantly estimates the calories, protein, carbs and fat, then logs them to your daily diary so you don't have to search databases or weigh everything by hand.", 'Du fotografierst deine Mahlzeit. Die KI erkennt die Lebensmittel und schätzt Kalorien, Eiweiß, Kohlenhydrate und Fett. Du prüfst das Ergebnis kurz und trägst es ein, ohne zu suchen oder alles abzuwiegen.'],
  ['How accurate is an AI calorie counter?', 'Wie genau ist ein KI-Kalorienzähler?'],
  ['AI calorie counters give fast, close estimates that are ideal for tracking trends and staying in a calorie deficit or surplus. CalTracker lets you review and fine-tune every entry, so your log gets more accurate the more you use it.', 'Er liefert schnelle Schätzungen, die meist 10 bis 25 % vom echten Wert abweichen. Fürs Abnehmen und für Trends reicht das. In CalTracker kannst du jeden Eintrag prüfen und anpassen.'],
  ['What can I track with CalTracker?', 'Was kann ich mit CalTracker tracken?'],
  ['Calories, protein, carbs and fat (macros), body weight, water intake, steps and activity, daily streaks, and a weekly overview of your progress. An AI daily evaluation even scores your day and suggests how to improve.', 'Kalorien, Eiweiß, Kohlenhydrate und Fett, Gewicht, Wasser, Schritte und Workouts, deinen Streak und eine Wochenübersicht. Die KI bewertet auf Wunsch deinen Tag und sagt, was du verbessern kannst.'],
  ['You can track calories, protein, carbs and fat (macros), body weight, water intake, steps and activity, daily streaks, and a weekly overview of your progress. An AI daily evaluation scores your day and suggests how to improve.', 'Kalorien, Eiweiß, Kohlenhydrate und Fett, Gewicht, Wasser, Schritte und Workouts, deinen Streak und eine Wochenübersicht. Die KI bewertet auf Wunsch deinen Tag und sagt, was du verbessern kannst.'],
  ['Is CalTracker available for iPhone and Android?', 'Gibt es CalTracker für iPhone und Android?'],
  ['Yes. CalTracker is available on both the App Store for iPhone and Google Play for Android, with cloud sync so your data stays up to date across devices.', 'Ja, im App Store fürs iPhone und bei Google Play für Android. Deine Daten werden automatisch abgeglichen und sind auf jedem Gerät aktuell.'],
  // Download und Fuß
  ['Get CalTracker</h2>', 'Hol dir CalTracker</h2>'], ['Available on Android and iOS.', 'Für Android und iOS.'],
  ['AI-powered calorie & nutrition tracking. Build healthier habits that actually stick.', 'Kalorien und Nährwerte mit KI tracken. Für Gewohnheiten, die bleiben.'],
  ['<h4>Product</h4>', '<h4>Produkt</h4>'], ['<h4>Free Tools</h4>', '<h4>Gratis-Rechner</h4>'], ['<h4>Guides</h4>', '<h4>Ratgeber</h4>'], ['<h4>Legal</h4>', '<h4>Rechtliches</h4>'],
  ['>Privacy Policy<', '>Datenschutz (Englisch)<'], ['>Terms of Service<', '>Nutzungsbedingungen (Englisch)<'], ['>Delete Account<', '>Konto löschen<'], ['>Data Deletion<', '>Datenlöschung<'], ['All rights reserved.', 'Alle Rechte vorbehalten.'],
  // Einwilligung (wie auf den englischen Seiten, nur deutsch)
  ['aria-label="Cookie consent"', 'aria-label="Cookie-Zustimmung"'],
  ['We use cookies for statistics (Google Analytics) and marketing (TikTok, Google Ads) to improve our advertising. Details in the <a href="privacy-policy.html">privacy policy</a>.', 'Wir nutzen Cookies für Statistik (Google Analytics) und Marketing (TikTok, Google Ads), um unsere Werbung zu verbessern. Details in der <a href="privacy-policy.html">Datenschutzerklärung</a>.'],
  ['>Decline<', '>Ablehnen<'], ['>Accept<', '>Akzeptieren<'],
  // Technik
  ['<html lang="en">', '<html lang="de">'], ['content="en_US"', 'content="de_DE"'],
  ['<link rel="canonical" href="https://caltracker.eu/">', '<link rel="canonical" href="https://caltracker.eu/de/">'],
  ['<meta property="og:url" content="https://caltracker.eu/">', '<meta property="og:url" content="https://caltracker.eu/de/">'],
  ['href="/de/" hreflang="de" title="Deutsche Version">DE</a>', 'href="/" hreflang="en" title="English version">EN</a>'],
  ['href="blog/"', 'href="/de/blog/"'], ['href="tools/"', 'href="/de/tools/"'],
  ['"@type": "FAQPage",', '"@type": "FAQPage",\n        "inLanguage": "de",'],
];

export function homeDe(src, { tools, posts }) {
  // Ausgeblendete Abschnitte der englischen Seite nicht mitnehmen.
  let s = src.replace(/<!--(?! (?:\/)?site:)[\s\S]*?-->\n?/g, '');
  s = s.replace(/  <meta name="keywords"[^>]*>\n/, '');
  const at = s.indexOf('<body>');
  for (const [en, de] of DE) {
    if (!s.includes(en)) throw new Error(`Deutsche Startseite: Text nicht gefunden: ${en.slice(0, 90)}`);
    s = s.split(en).join(de);
  }
  s = s.replace(/( *<!-- site:footer-tools -->\n)[\s\S]*?( *<!-- \/site:footer-tools -->)/, () => tools).replace(/( *<!-- site:footer-posts -->\n)[\s\S]*?( *<!-- \/site:footer-posts -->)/, () => posts);
  // Die Seite liegt eine Ebene tiefer: alle Datei-Pfade ab der Wurzel.
  s = s.replace(/(src|href)="(?!https?:|\/|#|mailto:|data:)([^"]+)"/g, '$1="/$2"')
    .replace(/srcset="([^"]+)"/g, (_, v) => `srcset="${v.split(',').map((x) => x.trim().replace(/^(?!\/|https?:)/, '/')).join(', ')}"`);
  return s.replace('<!DOCTYPE html>\n', '<!DOCTYPE html>\n<!-- Erzeugt von scripts/site/build.mjs aus index.html und scripts/site/home-de.mjs. Nicht hier bearbeiten. -->\n');
}
