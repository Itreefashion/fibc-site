const img = () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><rect width="100%" height="100%" fill="#cbd5e1" /></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const news = [
  {
    slug: 'choose-type-c-type-d',
    title: 'How to Choose Between Type C and Type D Conductive FIBCs',
    date: 'May 10, 2024',
    excerpt: 'Grounding requirements, dust conditions, and material compatibility all influence the right choice. This guide breaks down the key decision points.',
    content: 'Type C and Type D FIBCs are both designed for safe handling of flammable powders, but they work differently. Type C requires grounding during filling and discharging, while Type D uses special static-dissipative yarns that do not require grounding. Choosing the right one depends on your site\'s grounding capabilities and the specific dust environment.',
    image: img()
  },
  {
    slug: 'baffle-bags-container-utilization',
    title: 'Why Baffle Bags Improve Container Utilization',
    date: 'April 28, 2024',
    excerpt: 'Baffle construction keeps FIBCs square, reducing wasted space and improving load stability during ocean freight.',
    content: 'Standard circular or 4-panel bags can bulge when filled, wasting valuable container space. Baffle bags feature internal fabric panels that maintain a square shape, allowing you to maximize every inch of your shipping container and improve stack stability.',
    image: img()
  },
  {
    slug: 'uv-stabilization-outdoor-storage',
    title: 'UV Stabilization for Outdoor Bulk Bag Storage',
    date: 'April 15, 2024',
    excerpt: 'Understanding UV stabilizer levels and exposure limits helps prevent premature fabric degradation in outdoor storage.',
    content: 'If your FIBCs are stored outdoors, UV degradation is a major risk. UV-stabilized bags are treated with additives that protect the polypropylene fabric from sunlight. Learn about the different levels of UV protection and how to choose the right one for your climate.',
    image: img()
  },
  {
    slug: 'food-grade-fibc-regulations',
    title: 'Understanding Food-Grade FIBC Regulations',
    date: 'March 22, 2024',
    excerpt: 'FDA and EU regulations dictate strict requirements for bulk bags used in food and beverage applications.',
    content: 'When transporting food ingredients, packaging must comply with strict safety standards. We explore the differences between FDA and EU food contact regulations, and what to look for in a food-grade FIBC.',
    image: img()
  },
  {
    slug: 'un-certified-bulk-bags',
    title: 'What Does UN Certification Mean for Bulk Bags?',
    date: 'March 5, 2024',
    excerpt: 'UN certified FIBCs are required for transporting dangerous goods. Here is what the certification process involves.',
    content: 'For hazardous materials, standard FIBCs are not enough. UN certified bags undergo rigorous drop, stack, and tear testing to ensure they can safely transport dangerous goods globally.',
    image: img()
  },
  {
    slug: 'reducing-carbon-footprint',
    title: 'How Reusable FIBCs Reduce Your Carbon Footprint',
    date: 'February 18, 2024',
    excerpt: 'Switching from single-use packaging to reusable bulk bags can significantly lower your environmental impact.',
    content: 'Sustainability is becoming a key factor in supply chain decisions. Reusable FIBCs not only reduce waste but also lower the overall carbon footprint of your logistics operations compared to rigid packaging.',
    image: img()
  }
];
