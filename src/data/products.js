// 这是一个自动生成占位图的函数，以后换成真实图片只要把整个链接换掉即可
const img = (text) => `https://placehold.co/800x800/e2e8f0/475569?text=${encodeURIComponent(text)}`;

export const categories = [
  {
    slug: 'baffle-big-bags',
    name: 'Baffle Big Bags',
    description: 'FIBCs with internal baffles that keep a square shape during filling and transport, maximizing container utilization.',
    products: [
      {
        slug: '4-panel-baffle',
        title: '4-Panel Baffle Big Bag',
        shortDescription: 'Four-panel construction for superior shape retention.',
        image: img('4-Panel Baffle Bag'),
        description: 'The 4-panel baffle design prevents bulging, keeps the bag square, and improves stacking efficiency in containers and warehouses. Ideal for free-flowing powders and granules.',
        specs: [
          { label: 'Construction', value: '4-panel with baffles' },
          { label: 'Safe Working Load', value: 'Up to 2,000 kg' },
          { label: 'Safety Factor', value: '5:1 / 6:1' }
        ],
        features: ['Shape retention during filling', 'Improved container utilization', 'Optional liners and spouts']
      },
      {
        slug: 'circular-baffle',
        title: 'Circular Baffle Big Bag',
        shortDescription: 'Round baffle bag for stable handling of fine powders.',
        image: img('Circular Baffle Bag'),
        description: 'A circular baffle FIBC engineered for excellent stability and clean discharge of fine and cohesive powders.',
        specs: [
          { label: 'Shape', value: 'Circular with baffles' },
          { label: 'Safe Working Load', value: 'Up to 1,500 kg' }
        ],
        features: ['Bulge-free handling', 'Smooth discharge', 'Custom spout configurations']
      }
    ]
  },
  {
    slug: 'type-c-conductive-big-bags',
    name: 'Type C Conductive Big Bags',
    description: 'Conductive FIBCs with interwoven conductive threads that must be grounded during filling and discharge.',
    products: [
      {
        slug: 'type-c-fibc',
        title: 'Type C Conductive FIBC',
        shortDescription: 'Grounded conductive FIBC for safe handling of flammable powders.',
        image: img('Type C Conductive'),
        description: 'Type C conductive big bags feature interwoven conductive threads connected to grounding points. They safely dissipate static when properly grounded.',
        specs: [
          { label: 'Type', value: 'Type C (conductive)' },
          { label: 'Grounding', value: 'Required during use' },
          { label: 'Safe Working Load', value: 'Up to 2,000 kg' }
        ],
        features: ['Interwoven conductive threads', 'Clear grounding points', 'Suitable for solvents']
      }
    ]
  },
  {
    slug: 'sling-bags',
    name: 'Sling Bags',
    description: 'Sling-style FIBCs with reinforced lifting straps for heavy and awkward loads.',
    products: [
      {
        slug: 'heavy-duty-sling',
        title: 'Heavy-Duty Sling Bag',
        shortDescription: 'Reinforced sling bag for demanding lifting operations.',
        image: img('Heavy Duty Sling Bag'),
        description: 'Built with high-strength sling straps and reinforced stitching, this bag is designed for heavy and awkward loads in construction.',
        specs: [
          { label: 'Style', value: 'Sling' },
          { label: 'Safe Working Load', value: 'Up to 2,500 kg' }
        ],
        features: ['High-strength sling straps', 'Reinforced stitching', 'Heavy-load capability']
      }
    ]
  }
];
