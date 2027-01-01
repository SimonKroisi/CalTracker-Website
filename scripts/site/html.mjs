// Kleine Helfer für die Seitentexte.
export const table = (head, rows) => `      <div class="table-wrap"><table>
        <tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>
${rows.map((r) => `        <tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('\n')}
      </table></div>`;
export const n = (l, v, d = 0) => v.toLocaleString(l === 'de' ? 'de-DE' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const SRC = {
  mifflin: ['Mifflin MD et al. (1990): A new predictive equation for resting energy expenditure. Am J Clin Nutr', 'https://doi.org/10.1093/ajcn/51.2.241'],
  hall: ['Hall KD et al. (2011): Quantification of the effect of energy imbalance on bodyweight. The Lancet', 'https://doi.org/10.1016/S0140-6736(11)60812-X'],
  morton: ['Morton RW et al. (2018): Protein supplementation and resistance training, meta-analysis. Br J Sports Med', 'https://doi.org/10.1136/bjsports-2017-097608'],
  issn: ['Jäger R et al. (2017): ISSN position stand on protein and exercise. J Int Soc Sports Nutr', 'https://doi.org/10.1186/s12970-017-0177-8'],
  efsaProtein: ['EFSA (2012): Dietary reference values for protein', 'https://doi.org/10.2903/j.efsa.2012.2557'],
  espen: ['Deutz NEP et al. (2014): Protein intake and exercise in older adults, ESPEN expert group. Clin Nutr', 'https://doi.org/10.1016/j.clnu.2014.04.007'],
  efsaCaffeine: ['EFSA (2015): Scientific opinion on the safety of caffeine', 'https://doi.org/10.2903/j.efsa.2015.4102'],
  efsaTopic: ['EFSA: Caffeine', 'https://www.efsa.europa.eu/en/topics/topic/caffeine'],
  drake: ['Drake C et al. (2013): Caffeine effects on sleep taken 0, 3, or 6 hours before bed. J Clin Sleep Med', 'https://doi.org/10.5664/jcsm.3170'],
  tre: ['Liu D et al. (2022): Calorie restriction with or without time-restricted eating in weight loss. N Engl J Med', 'https://doi.org/10.1056/NEJMoa2114833'],
  lichtman: ['Lichtman SW et al. (1992): Discrepancy between self-reported and actual caloric intake. N Engl J Med', 'https://doi.org/10.1056/NEJM199212313272701'],
  compendium: ['Compendium of Physical Activities: Walking', 'https://pacompendium.com/walking/'],
  niddk: ['NIDDK: Body Weight Planner', 'https://www.niddk.nih.gov/bwp'],
  bls: ['Max Rubner-Institut: Bundeslebensmittelschlüssel (BLS) 4.0, CC BY 4.0', 'https://blsdb.de/'],
  usda: ['USDA FoodData Central', 'https://fdc.nal.usda.gov/'],
  dge: ['DGE: Referenzwerte für Protein', 'https://www.dge.de/wissenschaft/referenzwerte/protein/'],
};
