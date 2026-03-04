    export const ASSEMBLIES = {
      wall_2x4: {
        id: 'wall_2x4',
        name: '2x4 Framed Wall',
        inputUnit: 'LF',
        description: 'Standard 2x4 wall framing at 16" O.C.',
        components: [
          { materialId: 'stud_2x4x8', qtyPer: 0.75, unit: 'EA', description: 'Studs @ 16" O.C.' },
          { materialId: 'stud_2x4x10', qtyPer: 0.25, unit: 'EA', description: 'Plates (top/bottom)' },
          { materialId: 'nails_framing', qtyPer: 0.02, unit: 'BOX', description: 'Framing nails' }
        ],
        defaultWaste: 10
      },
      wall_2x6: {
        id: 'wall_2x6',
        name: '2x6 Framed Wall',
        inputUnit: 'LF',
        description: 'Exterior 2x6 wall framing at 16" O.C.',
        components: [
          { materialId: 'stud_2x6x8', qtyPer: 0.75, unit: 'EA', description: 'Studs @ 16" O.C.' },
          { materialId: 'stud_2x4x10', qtyPer: 0.3, unit: 'EA', description: 'Plates (top/bottom)' },
          { materialId: 'nails_framing', qtyPer: 0.025, unit: 'BOX', description: 'Framing nails' }
        ],
        defaultWaste: 10
      },
      slab_4inch: {
        id: 'slab_4inch',
        name: '4" Concrete Slab',
        inputUnit: 'SF',
        description: '4" thick concrete slab on grade',
        components: [
          { materialId: 'concrete_3000', qtyPer: 0.0123, unit: 'CY', description: '4" depth' },
          { materialId: 'rebar_4', qtyPer: 0.5, unit: 'LF', description: '#4 @ 18" O.C. both ways' }
        ],
        defaultWaste: 5
      },
      roofing_asphalt: {
        id: 'roofing_asphalt',
        name: 'Asphalt Shingle Roofing',
        inputUnit: 'SF',
        description: 'Complete asphalt shingle roofing system',
        components: [
          { materialId: 'shingles_arch', qtyPer: 0.0333, unit: 'BUNDLE', description: '3 bundles per 100 SF' },
          { materialId: 'felt_15', qtyPer: 0.005, unit: 'ROLL', description: 'Underlayment' },
          { materialId: 'nails_framing', qtyPer: 0.01, unit: 'BOX', description: 'Roofing nails' }
        ],
        defaultWaste: 15
      },
      drywall_walls: {
        id: 'drywall_walls',
        name: 'Drywall - Walls',
        inputUnit: 'SF',
        description: '1/2" drywall on walls',
        components: [
          { materialId: 'drywall_4x8', qtyPer: 0.03125, unit: 'EA', description: '4x8 sheets' },
          { materialId: 'screws_drywall', qtyPer: 0.01, unit: 'BOX', description: 'Drywall screws' }
        ],
        defaultWaste: 10
      },
      paint_walls: {
        id: 'paint_walls',
        name: 'Interior Wall Paint',
        inputUnit: 'SF',
        description: '2-coat interior paint system',
        components: [
          { materialId: 'paint_interior', qtyPer: 0.005, unit: 'GAL', description: '400 SF per gallon, 2 coats' }
        ],
        defaultWaste: 5
      }
    };

