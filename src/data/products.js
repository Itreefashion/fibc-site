// 自动生成深色底图的代码（以后有实拍图换成真实链接即可）
const img = (text) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="100%" height="100%" fill="#1e293b" /><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#f59e0b" font-family="Arial, sans-serif" font-size="28" font-weight="bold">${text}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const categories = [
  {
    slug: 'baffle-big-bags',
    name: 'Baffle Big Bags',
    description: 'FIBCs with internal baffles that keep a square shape during filling and transport.',
    image: img('Baffle Big Bags'), // 新增了图片字段
    content: `
      <h2 class="text-3xl font-display font-bold uppercase mb-6">About Baffle Big Bags</h2>
      <p class="mb-4 text-lg">Baffle big bags are designed with internal fabric panels to maintain a square shape during filling and transport. This prevents bulging and maximizes container space.</p>
      <p class="mb-6">They are ideal for free-flowing powders and granules. We offer 4-panel and circular baffle designs to suit different handling requirements.</p>
      <img src="https://placehold.co/1000x500/e2e8f0/475569?text=Baffle+Bag+Detail" class="w-full my-8 border border-slate-200" />
      <h3 class="text-2xl font-display font-bold uppercase mb-4">Key Features</h3>
      <ul class="list-disc pl-6 mb-6 space-y-2">
        <li>Shape retention during filling</li>
        <li>Improved container utilization</li>
        <li>Optional liners and filling spouts</li>
      </ul>
    `
  },
  {
    slug: 'type-c-conductive-big-bags',
    name: 'Type C Conductive Big Bags',
    description: 'Conductive FIBCs with interwoven conductive threads.',
    image: img('Type C Conductive'), // 新增了图片字段
    content: `
      <h2 class="text-3xl font-display font-bold uppercase mb-6">Type C Conductive FIBCs</h2>
      <p class="mb-4 text-lg">Type C bags safely dissipate static when properly grounded during use. They feature interwoven conductive threads connected to grounding points.</p>
      <p class="mb-6">These bags are essential for handling flammable powders and solvents in hazardous environments.</p>
      <img src="https://placehold.co/1000x500/e2e8f0/475569?text=Type+C+Detail" class="w-full my-8 border border-slate-200" />
    `
  },
  {
    slug: 'sling-bags',
    name: 'Sling Bags',
    description: 'Sling-style FIBCs with reinforced lifting straps for heavy loads.',
    image: img('Sling Bags'), // 新增了图片字段
    content: `
      <h2 class="text-3xl font-display font-bold uppercase mb-6">Heavy-Duty Sling Bags</h2>
      <p class="mb-4 text-lg">Built with high-strength sling straps for demanding lifting operations.</p>
      <p class="mb-6">Designed for heavy and awkward loads in construction and industrial handling.</p>
      <img src="https://placehold.co/1000x500/e2e8f0/475569?text=Sling+Bag+Detail" class="w-full my-8 border border-slate-200" />
    `
  }
];
