import { table, SRC } from '../html.mjs';
const W = 'rgba(255,255,255,'; // Weiß mit Deckkraft, wie in den vorhandenen Titelbildern
const bg = `<circle cx="24" cy="116" r="54" fill="${W}0.08)"/><circle cx="300" cy="12" r="46" fill="${W}0.08)"/>`;
const txt = (x, y, s, size, fill = '#fff', w = 800) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="${size}" font-weight="${w}" fill="${fill}">${s}</text>`;
export const covers = { W, bg, txt };

export const mfp = {
  lang: 'en', path: '/blog/myfitnesspal-alternatives/', tag: 'Comparison', short: 'MyFitnessPal alternatives, compared',
  title: 'MyFitnessPal Alternatives: 8 Apps Compared (2027)',
  desc: 'Looking for a MyFitnessPal alternative? Eight calorie trackers compared by price, free barcode scanner and who each one suits. Checked January 2027.',
  h1: 'MyFitnessPal Alternatives: 8 Apps Compared (2027)',
  card: 'The barcode scanner is behind a paywall, and Premium costs $79.99 a year. Eight alternatives compared by price, free features and who each one suits.',
  cover: ['comparison', `${bg}<g><rect x="76" y="36" width="44" height="64" rx="10" fill="${W}0.22)"/><rect x="138" y="26" width="44" height="74" rx="10" fill="#fff"/><rect x="200" y="36" width="44" height="64" rx="10" fill="${W}0.22)"/><path d="M150 64l8 8 14-16" fill="none" stroke="#1565C0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M90 60l16 16m0-16l-16 16M214 60l16 16m0-16l-16 16" stroke="${W}0.7)" stroke-width="4" stroke-linecap="round"/></g>`],
  tldr: '<strong>TL;DR:</strong> <strong>Cronometer</strong> is the best free replacement if you want a barcode scanner and detailed nutrients. <strong>FatSecret</strong> is the closest free all-rounder. <strong>CalTracker</strong> (our own app) suits you if you want free barcode scanning plus optional photo logging for €39.99 a year. <strong>MacroFactor</strong> is worth paying for if you lift, and <strong>YAZIO</strong> is strong in Europe.',
  body: `    <p>Most people who look for a MyFitnessPal alternative have the same story. They used it for years, opened it one day to scan a yogurt, and hit a paywall. In the US App Store, barcode scanning, meal scanning, custom macro goals and ad-free use are listed as Premium features, and Premium costs $19.99 a month or $79.99 a year.</p>
    <p>One disclosure: <strong>we build CalTracker</strong>, one of the apps below. We say where the others are better. Prices come from the official App Store listings and the vendors' own sites and were checked in January 2027.</p>
    <h2>The comparison at a glance</h2>
${table(['App', 'Best for', 'Barcode scanner for free', 'Paid plan (US list price)'], [
    ['<strong>Cronometer</strong>', 'Vitamins, minerals, accurate data', 'Yes', '$10.99/mo, $59.99/yr'],
    ['<strong>FatSecret</strong>', 'A classic free diary', 'Yes', 'Optional, $38.99–59.99/yr'],
    ['<strong>CalTracker</strong> (ours)', 'Free barcode plus photo logging', 'Yes', '€4.99/mo, €39.99/yr'],
    ['<strong>YAZIO</strong>', 'European food, fasting', 'Reports differ', '$23.90–47.90/yr'],
    ['<strong>Lose It!</strong>', 'Simple weight loss focus', 'No longer, as of July 2026', '$39.99–79.99/yr'],
    ['<strong>MacroFactor</strong>', 'Lifters who want coaching', 'No free plan', '$11.99/mo, $71.99/yr'],
    ['<strong>Cal AI</strong>', 'Photo logging only', 'No free plan', '$9.99/mo, $29.99/yr'],
    ['<strong>OpenNutriTracker</strong>', 'Privacy, no company behind it', 'Yes', 'Free and open source'],
  ])}
    <p>Ranges mean the store lists several prices for the same plan, usually because of promotions.</p>
    <h2>1. Cronometer: best free replacement</h2>
    <p>Cronometer tracks more than 80 nutrients from curated databases, so you get fewer wrong entries than in a diary filled by users. The barcode scanner is free. The downsides: the free version shows ads, the interface is dense, and reviews from Germany mention gaps with local products.</p>
    <p><strong>Pick it if</strong> accuracy and micronutrients matter more to you than speed.</p>
    <h2>2. FatSecret: closest to the old MyFitnessPal</h2>
    <p>Food diary, barcode scanner, recipes, community. FatSecret still works the way MyFitnessPal did before the paywall. It looks dated and shows ads, but you can use it for years without paying.</p>
    <p><strong>Pick it if</strong> you want the familiar diary and nothing new to learn.</p>
    <h2>3. CalTracker: free barcode scanner, photo logging when you want it</h2>
    <p>This is our app, so judge for yourself. Free: search, barcode scanner, saved meals, macros, weight, water, steps and workouts, widgets, sharing with friends, and no limit on entries. You also get ten AI photo scans to try. Pro adds photo logging under fair use, micronutrients, a fasting timer and a full daily evaluation.</p>
    <p><strong>Where it loses:</strong> the food database is smaller than MyFitnessPal's, there are no recipes or meal plans, no web version, and you need an account.</p>
    <p><strong>Pick it if</strong> you want a clean app where the basics stay free.</p>
    <h2>4. YAZIO: strong in Europe</h2>
    <p>YAZIO comes from Germany and knows European supermarkets well. It has a fasting tracker and many recipes. What is free has changed over time and differs by region, so check the barcode scanner in the free version before you move your habits. We compared the two in detail in <a href="/blog/myfitnesspal-vs-yazio/">MyFitnessPal vs YAZIO</a>.</p>
    <h2>5. Lose It!: simple, but the free version shrank</h2>
    <p>Lose It! is friendly and focused on weight loss. Like MyFitnessPal, it has moved features such as barcode scanning into the paid plan. If you are leaving because of that, you would run into the same wall.</p>
    <h2>6. MacroFactor: the one worth paying for if you lift</h2>
    <p>MacroFactor works out your real energy use from your weight and food log and adjusts your targets every week. There is no free version, only a trial. For people who train seriously and log every day, it is the most useful paid app on this list.</p>
    <h2>7. Cal AI: the photo app owned by MyFitnessPal</h2>
    <p>If you want to get away from the company as well as the app, note that MyFitnessPal bought Cal AI in March 2026. It is fast and built around photos. More in <a href="/blog/cal-ai-vs-myfitnesspal/">Cal AI vs MyFitnessPal</a>.</p>
    <h2>8. OpenNutriTracker: free, open and minimal</h2>
    <p>An open source app that uses Open Food Facts and keeps your diary on your phone. You get no cloud sync and fewer features, and in return nobody sells you anything.</p>
    <h2>How to switch without losing your habit</h2>
    <ol>
      <li><strong>Test the barcode scanner on ten products from your kitchen.</strong> That tells you more than any review. A database is only good if it knows what you eat.</li>
      <li><strong>Save your regular meals first.</strong> Most people rotate through 15 to 20 meals. Once they are in, logging takes seconds.</li>
      <li><strong>Take your numbers along.</strong> Write down your calorie target, or recalculate it with the <a href="/tools/calorie-calculator/">TDEE calculator</a>.</li>
      <li><strong>Run both apps for three days.</strong> If the new one annoys you by then, try the next.</li>
    </ol>`,
  faq: [['Is there a free alternative to MyFitnessPal with a barcode scanner?', 'Yes. Cronometer, FatSecret, CalTracker and OpenNutriTracker all let you scan barcodes without paying, as of January 2027.'],
    ['Why did MyFitnessPal make the barcode scanner paid?', 'The company moved it to Premium in 2022. It remains a Premium feature in the App Store listing as of January 2027.'],
    ['Which alternative has the biggest food database?', 'MyFitnessPal still has the largest database, but many entries are added by users and contain errors. Cronometer has fewer entries that are checked more carefully.'],
    ['Can I move my MyFitnessPal history to another app?', 'Usually not directly. Most people start fresh with their weight and target and only save their regular meals again, which takes about a week of normal logging.']],
  sources: [['MyFitnessPal on the App Store', 'https://apps.apple.com/us/app/myfitnesspal-calorie-counter/id341232718'], ['Cronometer on the App Store', 'https://apps.apple.com/us/app/cronometer-calorie-counter/id1145935738'], ['FatSecret on the App Store', 'https://apps.apple.com/us/app/calorie-counter-by-fatsecret/id347184248'], ['MacroFactor', 'https://macrofactor.com/'], ['OpenNutriTracker on GitHub', 'https://github.com/simonoppowa/OpenNutriTracker']],
  cta: ['A barcode scanner that stays free', 'CalTracker keeps search, barcode scanning and macros free. Scan ten products from your kitchen and see if it knows them.'],
  reads: ['calorie-tracker-without', 'myfitnesspal-vs-yazio', 'cal-ai-vs'], tools: ['calorie-calculator', 'macro', 'deficit'],
};

export const nosub = {
  lang: 'en', path: '/blog/calorie-tracker-without-subscription/', alt: { lang: 'de', path: '/de/blog/kalorienzaehler-app-kostenlos-ohne-abo/' }, tag: 'Guide', short: 'Calorie trackers without a subscription',
  title: 'Calorie Tracker Without a Subscription: What Is Free?',
  desc: 'Which calorie trackers work without a subscription? What you really need to track, what apps put behind a paywall, and five ways to do it for free.',
  h1: 'Calorie Tracker Without a Subscription: What You Can Really Use for Free',
  card: 'You do not need to pay to count calories. What belongs in a free app, what is usually behind a paywall, and five options that work long term.',
  cover: ['guide', `${bg}<rect x="98" y="30" width="124" height="74" rx="14" fill="${W}0.22)"/><rect x="98" y="46" width="124" height="14" fill="${W}0.4)"/><circle cx="160" cy="72" r="27" fill="#fff"/>${txt(160, 80, '0 €', 20, '#2E7D32')}`],
  tldr: '<strong>TL;DR:</strong> Counting calories needs four things: food search, a barcode scanner, saved meals and a daily total. <strong>Cronometer</strong>, <strong>FatSecret</strong>, <strong>CalTracker</strong> (ours) and the open source <strong>OpenNutriTracker</strong> offer all of them without a subscription, as of January 2027. AI photo logging is the one thing that almost always costs money.',
  body: `    <p>Search for a calorie counter and nearly everything is called "free". Then you install it, answer 25 questions, and land on a page with a price. Here is how to see beforehand what you can use without paying.</p>
    <p>We build one of the apps named here, <strong>CalTracker</strong>. So we stick to things you can check yourself in a few minutes.</p>
    <h2>What you need, and what is nice to have</h2>
${table(['Feature', 'Do you need it?', 'Usually free?'], [
    ['Food search', 'Yes', 'Yes'], ['Barcode scanner', 'Yes, saves the most time', 'Depends on the app'], ['Saved meals', 'Yes, you eat the same things often', 'Mostly'], ['Calories and macros per day', 'Yes', 'Yes, custom macro goals often cost extra'],
    ['Weight log', 'Yes, it shows if your target is right', 'Yes'], ['AI photo logging', 'Convenient, not necessary', 'Rarely, or only a few scans'], ['Micronutrients', 'Only with a specific goal', 'In Cronometer'], ['Meal plans and recipes', 'A matter of taste', 'Rarely'],
  ])}
    <p>If the first five rows are free, you can lose weight with that app without ever paying.</p>
    <h2>Why AI photos are almost never free</h2>
    <p>A search in a database costs the provider next to nothing. An AI photo analysis runs on rented servers and costs money every time. An app that offers unlimited AI for free earns its money somewhere else, through ads, your data, or a limit you discover later. In CalTracker you get ten scans to try. After that, photos are part of Pro and everything else stays free.</p>
    <h2>Five ways to count without a subscription</h2>
    <h3>Cronometer</h3>
    <p>Free barcode scanner and by far the most nutrients. You pay with ads and a fuller screen.</p>
    <h3>FatSecret</h3>
    <p>The classic diary with barcode scanner, recipes and community. Premium is optional.</p>
    <h3>CalTracker</h3>
    <p>Our app. Search, barcode scanner, macros, saved meals, weight, water, steps, widgets and friends are free, with no limit on entries. You need an account, and there are no recipes.</p>
    <h3>OpenNutriTracker</h3>
    <p>Open source, no ads, no account. Fewer features and no sync between devices.</p>
    <h3>A spreadsheet</h3>
    <p>It sounds old-fashioned, but it works if you eat similar things often. List your 20 regular meals with their calories once and add them up each day. The first hour is tedious. After that it costs you two minutes.</p>
    <h2>How to spot a fake "free" app</h2>
    <ul>
      <li><strong>Look at the in-app purchases</strong> in the store listing. Weekly subscriptions are a warning sign: $6.99 a week is over $360 a year.</li>
      <li><strong>Close the paywall.</strong> If there is no X and no "continue for free" after the questions, there is no free version, only a trial.</li>
      <li><strong>Read the newest reviews</strong>, sorted by date. When an app moves features behind a paywall, you see it there first.</li>
      <li><strong>Scan one product on day one.</strong> Some apps give you the scanner for a few days and then lock it.</li>
    </ul>
    <h2>When paying makes sense</h2>
    <p>If an app saves you five minutes a day, $40 a year is a fair price. Paying is also fine if photo logging is what keeps you going. Use the free version for two weeks first. If you log on ten of fourteen days, you know the habit sticks. If not, a subscription would not have fixed it.</p>
    <p>If you start a trial, set a reminder for the day before it ends. On iPhone and Android you can cancel right after starting and still use the remaining days.</p>
    <h2>Start with your number</h2>
    <p>Before you choose an app, find out how much you should eat. The <a href="/tools/calorie-calculator/">calorie calculator</a> and the <a href="/tools/calorie-deficit-calculator/">calorie deficit calculator</a> work in the browser, without signing up. You can enter the result in any app.</p>`,
  faq: [['Is there a completely free calorie counter?', 'Yes. OpenNutriTracker is free and open source. Cronometer, FatSecret and CalTracker have free versions you can use permanently, with paid extras.'],
    ['Which calorie tracker has a free barcode scanner?', 'Cronometer, FatSecret, CalTracker and OpenNutriTracker, as of January 2027. MyFitnessPal lists barcode scanning as a Premium feature.'],
    ['Is CalTracker free?', 'Yes, without a time limit. Search, barcode scanner, macros, weight, water and steps are free, plus ten AI scans in total. Pro costs €4.99 a month or €39.99 a year.'],
    ['Do I need an app to count calories?', 'No. A list with your regular meals or a spreadsheet works too. An app mainly saves you from looking things up.']],
  sources: [['MyFitnessPal on the App Store', 'https://apps.apple.com/us/app/myfitnesspal-calorie-counter/id341232718'], ['Cronometer on the App Store', 'https://apps.apple.com/us/app/cronometer-calorie-counter/id1145935738'], ['OpenNutriTracker on GitHub', 'https://github.com/simonoppowa/OpenNutriTracker']],
  cta: ['Free, without a countdown', 'Search, barcode scanner, macros and weight in CalTracker cost nothing, and there is no trial that runs out.'],
  reads: ['myfitnesspal-alternatives', 'without-a-scale', 'best-ai'], tools: ['calorie-calculator', 'deficit', 'macro'],
};

export const raw = {
  lang: 'en', path: '/blog/weigh-food-raw-or-cooked/', tag: 'Guide', short: 'Should you weigh food raw or cooked?',
  title: 'Weigh Food Raw or Cooked? The Simple Rule for Calories',
  desc: 'Should you weigh food raw or cooked when counting calories? Raw is more reliable. Here is why, a chart for rice, pasta and meat, and what to do with leftovers.',
  h1: 'Should You Weigh Food Raw or Cooked?',
  card: 'The same chicken has 109 or 145 kcal per 100 g, depending on when you weigh it. The rule that prevents the mistake, plus a chart.',
  cover: ['guide', `${bg}<path d="M84 92h60v8a8 8 0 0 1-8 8H92a8 8 0 0 1-8-8z" fill="${W}0.35)"/><path d="M84 92a30 22 0 0 1 60 0z" fill="#fff"/><path d="M176 92h60v8a8 8 0 0 1-8 8h-44a8 8 0 0 1-8-8z" fill="${W}0.35)"/><path d="M176 92a30 44 0 0 1 60 0z" fill="#fff"/>${txt(114, 62, '100 g', 13)}${txt(206, 40, '300 g', 13)}<path d="M152 78h14m-5-5l5 5-5 5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`],
  tldr: '<strong>TL;DR:</strong> Weigh raw when you can, because labels almost always mean the raw or dry product. Cooked works just as well <strong>if you also pick a "cooked" entry</strong>. The mistake is mixing the two: with rice you would be off by a factor of three.',
  body: `    <p>You cook 100 g of rice and end up with 300 g on your plate. Which number goes into your diary? Both can be right, as long as the weight and the entry match.</p>
    <h2>What happens when you cook</h2>
    <p>Water moves, calories mostly stay. Rice, pasta and lentils soak up water. Meat and fish lose it. The energy in the food hardly changes, but it spreads over a different weight.</p>
${table(['Food', 'Raw, per 100 g', 'Cooked, per 100 g', '100 g raw becomes'], [['White rice', '351 kcal', '117 kcal', '300 g'], ['Pasta', '346 kcal', '146 kcal', '237 g'], ['Red lentils', '334 kcal', '113 kcal', '296 g'], ['Chicken breast', '109 kcal', '145 kcal', '71 g'], ['Ground beef', '224 kcal', '303 kcal', '72 g'], ['Salmon', '180 kcal', '208 kcal', '84 g']])}
    <p>For other foods and your exact amount, use the <a href="/tools/raw-to-cooked-calculator/">raw to cooked calculator</a>.</p>
    <h2>How big the mistake gets</h2>
    <p>Say you have 250 g of cooked rice on your plate. That is about 290 kcal. If you log it with the values from the package, which are for dry rice, your diary says almost 880. You eat too little for weeks and wonder why you are so hungry.</p>
    <p>With meat it goes the other way. 150 g of cooked chicken breast has about 220 kcal and 46 g of protein. Log it as raw and you see only 164 kcal and 33 g of protein. The protein error is the bigger problem here, because you think you are missing 13 g.</p>
    <h2>Why raw is more reliable</h2>
    <ul>
      <li><strong>The package means raw.</strong> Unless it says "cooked" or "as prepared", the values are for the product as sold.</li>
      <li><strong>Cooking time does not matter.</strong> Soft pasta holds more water than al dente, and a well-done steak has lost more than a rare one. The raw weight is the same every time.</li>
      <li><strong>It is easier for recipes.</strong> Everything goes into the pot raw, so you log everything raw.</li>
    </ul>
    <h2>When weighing cooked is better</h2>
    <p>Sometimes you have no choice: leftovers, a canteen, meal prep from Sunday, food someone else cooked. That is fine. Just choose an entry that says "cooked", "boiled" or "grilled".</p>
    <h2>Cooking for several people: the pot trick</h2>
    <ol>
      <li>Weigh the dry ingredients, for example 400 g of pasta.</li>
      <li>Cook, drain and weigh everything once, for example 950 g.</li>
      <li>Weigh your plate, for example 285 g. That is 30% of the pot.</li>
      <li>Log 30% of the dry weight: 120 g of pasta.</li>
    </ol>
    <p>This works for sauces, stews and casseroles too. It helps to know how much your empty pot weighs. Write it on a note inside the cupboard.</p>
    <h2>Oil, marinade and breading</h2>
    <p>These cause bigger errors than raw versus cooked. A tablespoon of oil has about 120 kcal. Not all of it ends up on your plate, but most does when you fry vegetables or potatoes. Log the oil you put into the pan and divide it among the portions.</p>
    <h2>How precise do you have to be?</h2>
    <p>Less precise than this article sounds. If your portions vary by 20 g, nothing happens. The factor of three with rice is what you want to avoid. Decide on raw or cooked per food and stick to it.</p>`,
  faq: [['Do nutrition labels refer to raw or cooked weight?', 'Almost always to the product as sold, so raw or dry. If values for the prepared food are given, the label says "cooked" or "as prepared".'],
    ['Should I weigh chicken raw or cooked?', 'Raw is more reliable. If it is already cooked, use an entry for cooked chicken breast with about 145 kcal and 31 g of protein per 100 g.'],
    ['Should I weigh rice before or after cooking?', 'Before, if you can. 100 g of dry rice has 351 kcal and turns into about 300 g of cooked rice with 117 kcal per 100 g.'],
    ['Does frozen meat weigh more?', 'Slightly, because of ice and water. Weigh it frozen if the label refers to the frozen product. Otherwise thaw it and pour off the liquid first.']],
  sources: [SRC.bls, SRC.usda],
  cta: ['Raw or cooked: pick the entry that fits', 'CalTracker has separate entries for raw and cooked staples. Search and logging are free, and staples work offline.'],
  reads: ['without-a-scale', 'eating-out', 'mifflin'], tools: ['raw-to-cooked', 'protein', 'calorie-calculator'],
};

export const noscale = {
  lang: 'en', path: '/blog/how-to-count-calories-without-a-scale/', tag: 'Guide', short: 'How to count calories without a scale',
  title: 'How to Count Calories Without a Food Scale',
  desc: 'Count calories without a scale: hand portions, household measures with calorie values, and the five foods where a wrong guess really costs you.',
  h1: 'How to Count Calories Without a Food Scale',
  card: 'Hand portions, spoons and cups with real calorie values, and the five foods where guessing goes wrong.',
  cover: ['guide', `${bg}<path d="M132 104V62a7 7 0 0 1 14 0V42a7 7 0 0 1 14 0v-4a7 7 0 0 1 14 0v6a7 7 0 0 1 14 0v34l8-10a7 7 0 0 1 11 9l-19 27z" fill="#fff"/><path d="M146 62v16m14-22v20m14-18v18" stroke="#2E7D32" stroke-width="2" stroke-linecap="round" opacity=".5"/>`],
  tldr: '<strong>TL;DR:</strong> Use your <strong>hand</strong> for meat, carbs and vegetables, a <strong>tablespoon</strong> for oil, nut butter and dressing, and <strong>package sizes</strong> for everything else. You will be off by 15 to 25% on single meals, which is good enough to lose weight if you stay consistent and check your weight.',
  body: `    <p>A kitchen scale is the most accurate way to count. It is also the reason many people stop after a week, because nobody takes a scale to a restaurant or their mother's house. Estimating is a skill, and you can learn it in a few days.</p>
    <h2>Your hand is a measuring cup</h2>
    <p>It is always with you, and bigger people usually have bigger hands and need more food.</p>
${table(['Measure', 'For', 'Roughly', 'Calories'], [['Palm, without fingers', 'Meat, fish, tofu (cooked)', '100–120 g', '150–250 kcal'], ['Closed fist', 'Cooked rice, pasta, potatoes', '150–180 g', '115–260 kcal'], ['Cupped hand', 'Nuts, dried fruit, granola', '30 g', '90–215 kcal'], ['Two open hands', 'Vegetables, salad', '150–200 g', '30–60 kcal'], ['Thumb', 'Butter, cheese, nut butter', '15 g', '55–110 kcal']])}
    <h2>Spoons, slices and pieces</h2>
${table(['Food', 'Amount', 'Calories'], [['Olive oil', '1 tablespoon (13.5 g)', '121 kcal'], ['Butter', '1 tablespoon (14 g)', '105 kcal'], ['Peanut butter', '1 tablespoon (16 g)', '97 kcal'], ['Mayonnaise', '1 tablespoon (14 g)', '105 kcal'], ['Honey', '1 tablespoon (21 g)', '64 kcal'], ['Hazelnut spread', '1 tablespoon (20 g)', '106 kcal'], ['Gouda', '1 slice (20 g)', '76 kcal'], ['Boiled egg', '1 medium (55 g)', '79 kcal'], ['Banana', '1 medium, peeled (120 g)', '95 kcal'], ['Apple', '1 medium (150 g)', '87 kcal'], ['Avocado', '1 whole, edible part (140 g)', '185 kcal'], ['Walnuts', '1 handful (30 g)', '216 kcal'], ['Croissant', '1 piece (60 g)', '256 kcal']])}
    <p>A tablespoon means level, not heaped. With peanut butter a heaped spoon is easily double.</p>
    <h2>Five foods where guessing goes wrong</h2>
    <ol>
      <li><strong>Oil and butter.</strong> "A splash" is often two tablespoons, so 240 kcal you do not see. Use a spoon instead of pouring from the bottle.</li>
      <li><strong>Nuts.</strong> Eating from the bag, 30 g quickly turns into 90 g and 600 kcal. Put a handful in a bowl.</li>
      <li><strong>Granola.</strong> A full bowl is closer to 100 g than to the 45 g serving on the package.</li>
      <li><strong>Cheese.</strong> A piece the size of a matchbox is about 30 g and 110 kcal.</li>
      <li><strong>Drinks.</strong> Juice, soft drinks and milk coffees are easy to forget and have 100 to 250 kcal each.</li>
    </ol>
    <p>If you get these five about right, the rest matters little. 50 g more or less of broccoli changes nothing.</p>
    <h2>Use the package</h2>
    <p>If a 500 g pack of pasta is enough for four plates, each has 125 g dry. Half a 200 g tub of cream cheese is 100 g. Dividing packages is often as accurate as a scale and needs no equipment. A barcode scanner already knows the total weight of the pack.</p>
    <h2>And photos?</h2>
    <p>AI photo estimates are typically 10 to 25% off, so about as good as a trained eye, only faster. They see the plate but not the oil in the pan. Add that yourself. Details are in <a href="/blog/how-accurate-are-ai-calorie-counters/">How accurate are AI calorie counters?</a></p>
    <h2>Train your eye in three days</h2>
    <p>Borrow a scale for a long weekend. Before each meal, guess the weight, write it down, then weigh. Most people misjudge the same two or three foods every time. Once you know yours, you can give the scale back.</p>
    <h2>How to tell if it works</h2>
    <p>Your weight corrects your estimates. Set a target with the <a href="/tools/calorie-deficit-calculator/">calorie deficit calculator</a>, estimate for three weeks and compare the weekly averages. If nothing moves, you are guessing too low. Lower the target by 150 kcal and keep estimating the same way. A steady error is harmless, because your target absorbs it.</p>`,
  faq: [['Can I lose weight without weighing my food?', 'Yes. What counts is that you estimate the same way every day and adjust your target to what the scale in the bathroom shows.'],
    ['How much is 100 g of meat without a scale?', 'About the size and thickness of your palm without the fingers, after cooking.'],
    ['How much is a portion of rice by hand?', 'A closed fist of cooked rice is about 150 to 180 g, so 175 to 210 kcal.'],
    ['Is a food scale worth it?', 'For two or three days, definitely, because it trains your eye. Long term it makes sense if you want to get very lean or your weight does not move despite estimating.']],
  sources: [SRC.bls, SRC.usda],
  cta: ['Estimate, log, done', 'CalTracker knows pieces, slices and tablespoons for everyday foods, so you can log without grams. Free on iPhone and Android.'],
  reads: ['raw-or-cooked', 'eating-out', 'how-accurate'], tools: ['deficit', 'raw-to-cooked', 'protein'],
};
