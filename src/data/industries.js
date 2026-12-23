const img = () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="100%" height="100%" fill="#1e293b" /></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const industries = [
  {
    slug: 'agriculture',
    name: 'Agriculture',
    description: 'Breathable and heavy-duty bulk bags for grains, seeds, fertilizers, and agricultural produce.',
    image: '/images/agriculture.jpg',
    detailText: 'FIBC bulk bags are essential in modern agriculture for storing and transporting grains, seeds, animal feed, and fertilizers. We provide UV-stabilized and ventilated mesh bags to keep your agricultural products fresh and safe during outdoor storage. Our food-grade and heavy-duty options ensure zero contamination and maximum protection against moisture.'
  },
  {
    slug: 'chemical-plastic',
    name: 'Chemical and Plastic',
    description: 'Anti-static, conductive, and moisture-barrier bags for safe chemical and plastic handling.',
    image: '/images/plastic.jpg',
    detailText: 'Handling chemical powders and plastic pellets requires strict safety and quality standards. Our Type C conductive and Type D anti-static FIBCs prevent static buildup, while our aluminum foil-lined bags provide an absolute moisture barrier for sensitive compounds. Engineered for safety, our bags meet rigorous industrial regulations.'
  },
  {
    slug: 'construction',
    name: 'Construction',
    description: 'Heavy-duty sling bags and washout bags for sand, cement, aggregates, and site waste.',
    image: '/images/construction.jpg',
    detailText: 'Construction sites demand rugged packaging. Our heavy-duty sling bags and standard FIBCs are designed to withstand high Safe Working Loads (SWL) for transporting sand, gravel, and cement. We also offer specialized concrete washout bags to help you maintain environmental compliance on site.'
  },
  {
    slug: 'forage',
    name: 'Forage',
    description: 'Ventilated and durable bags designed for silage, hay, and animal feed storage.',
    image: '/images/forage.jpg',
    detailText: 'For the forage and livestock industry, proper ventilation and moisture control are critical. Our breathable mesh FIBCs are ideal for storing and transporting hay, silage, and other animal feeds. The durable construction prevents tearing while allowing optimal airflow to keep forage fresh and mold-free.'
  },
  {
    slug: 'mining-minerals',
    name: 'Mining and Minerals',
    description: 'Abrasion-resistant jumbo bags for ores, minerals, and heavy mining aggregates.',
    image: '/images/mining.jpg',
    detailText: 'For the mining industry, we provide high-strength jumbo bags with reinforced corners and heavy denier fabric. These bags are engineered to handle abrasive minerals, ores, and mining waste under the toughest conditions, ensuring safe transport from the mine to the processing plant.'
  },
  {
    slug: 'recycling',
    name: 'Recycling',
    description: 'Durable collection bags for plastic waste, scrap metal, and recyclable materials.',
    image: '/images/recycling.jpg',
    detailText: 'The recycling industry relies on durable and reusable packaging to collect and transport waste materials. Our heavy-duty FIBCs are perfect for gathering plastic waste, scrap metal, and paper. With high UV resistance for outdoor collection points and strong lifting loops for heavy loads, our bags help streamline your recycling operations.'
  }
];
