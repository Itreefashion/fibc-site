const img = (text) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="100%" height="100%" fill="#1e293b" /><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#f59e0b" font-family="Arial, sans-serif" font-size="28" font-weight="bold">${text}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const industries = [
  {
    slug: 'agriculture',
    name: 'Agriculture',
    description: 'Breathable and heavy-duty bulk bags for grains, seeds, fertilizers, and agricultural produce.',
    image: img('Agriculture Industry'),
    detailText: 'FIBC bulk bags are essential in modern agriculture for storing and transporting grains, seeds, animal feed, and fertilizers. We provide UV-stabilized and ventilated mesh bags to keep your agricultural products fresh and safe during outdoor storage.'
  },
  {
    slug: 'chemicals',
    name: 'Chemicals',
    description: 'Anti-static, conductive, and moisture-barrier bags for safe chemical powder handling.',
    image: img('Chemicals Industry'),
    detailText: 'Handling chemical powders requires strict safety and quality standards. Our Type C conductive and Type D anti-static FIBCs prevent static buildup, while our aluminum foil-lined bags provide an absolute moisture barrier for sensitive chemical compounds.'
  },
  {
    slug: 'construction',
    name: 'Construction',
    description: 'Heavy-duty sling bags and washout bags for sand, cement, aggregates, and site waste.',
    image: img('Construction Industry'),
    detailText: 'Construction sites demand rugged packaging. Our heavy-duty sling bags and standard FIBCs are designed to withstand high Safe Working Loads (SWL) for transporting sand, gravel, and cement. We also offer specialized concrete washout bags for environmental compliance.'
  },
  {
    slug: 'food-beverage',
    name: 'Food & Beverage',
    description: 'Food-grade certified bags for sugar, flour, starch, coffee beans, and food ingredients.',
    image: img('Food & Beverage Industry'),
    detailText: 'We manufacture food-grade FIBCs that comply with FDA and EU food contact regulations. Ideal for sugar, flour, malt, and coffee beans, our bags feature dust-proof seams and optional inner liners to maintain strict hygiene standards.'
  },
  {
    slug: 'mining',
    name: 'Mining & Minerals',
    description: 'Abrasion-resistant jumbo bags for ores, minerals, and heavy mining aggregates.',
    image: img('Mining Industry'),
    detailText: 'For the mining industry, we provide high-strength jumbo bags with reinforced corners and heavy denier fabric. These bags are engineered to handle abrasive minerals, ores, and mining waste under the toughest conditions.'
  },
  {
    slug: 'pharmaceuticals',
    name: 'Pharmaceuticals',
    description: 'High-barrier, clean-room compatible bags for active ingredients and medical powders.',
    image: img('Pharmaceuticals Industry'),
    detailText: 'Pharmaceutical ingredients require the highest level of protection. Our high-barrier foil-lined bulk bags and UN-certified packaging ensure that Active Pharmaceutical Ingredients (APIs) remain uncontaminated and protected from moisture and oxygen.'
  }
];
