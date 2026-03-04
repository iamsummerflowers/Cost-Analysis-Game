    export const LEVELS_DATA = [
      {
        id: 1,
        name: 'Foundation Basics',
        difficulty: 'Beginner',
        description: 'Learn basic area and quantity calculations for a simple concrete slab.',
        learningGoals: ['Calculate areas from dimensions', 'Count discrete items', 'Apply basic units'],
        scopeImage: 'slab',
        specs: {
          title: 'Garage Slab Foundation',
          dimensions: '24\' x 24\' (576 SF)',
          thickness: '4 inches',
          notes: ['Simple rectangular slab', 'No slopes or steps', 'Standard 3000 PSI concrete']
        },
        takeoffItems: [
          { id: 'slab_area', name: 'Slab Area', expectedQty: 576, expectedUnit: 'SF', tolerance: 5 },
          { id: 'concrete_vol', name: 'Concrete Volume', expectedQty: 7.11, expectedUnit: 'CY', tolerance: 10 }
        ],
        requiredMaterials: [
          { materialId: 'concrete_3000', expectedQty: 7.5, tolerance: 15 }
        ],
        hints: ['Area = Length × Width', '576 SF × (4/12) ft ÷ 27 = CY'],
        maxScore: 100
      },
      {
        id: 2,
        name: 'Waste Factors',
        difficulty: 'Beginner',
        description: 'Apply waste factors and packaging rounding to material estimates.',
        learningGoals: ['Apply waste percentages', 'Round to package sizes', 'Understand material loss'],
        scopeImage: 'framing',
        specs: {
          title: 'Interior Wall Framing',
          dimensions: '80 LF of interior walls',
          height: '8 feet',
          notes: ['2x4 framing @ 16" O.C.', 'Include 10% waste for framing', 'Nails sold in boxes of 1000']
        },
        takeoffItems: [
          { id: 'wall_length', name: 'Wall Linear Feet', expectedQty: 80, expectedUnit: 'LF', tolerance: 0 },
          { id: 'stud_count', name: 'Studs Required', expectedQty: 66, expectedUnit: 'EA', tolerance: 10 }
        ],
        requiredMaterials: [
          { materialId: 'stud_2x4x8', expectedQty: 73, tolerance: 15 },
          { materialId: 'nails_framing', expectedQty: 2, tolerance: 50 }
        ],
        hints: ['Studs = LF × 0.75 + waste', 'Round up to whole units'],
        maxScore: 100
      },
      {
        id: 3,
        name: 'Assembly Mapping',
        difficulty: 'Intermediate',
        description: 'Use assemblies to generate complete bills of materials.',
        learningGoals: ['Map assemblies to components', 'Track multiple material types', 'Apply assembly waste factors'],
        scopeImage: 'house',
        specs: {
          title: 'Small Addition',
          dimensions: '12\' x 16\' (192 SF floor)',
          walls: '56 LF exterior walls (2x6), 32 LF interior walls (2x4)',
          notes: ['Use assembly calculations', 'Apply default waste factors', 'Include all fasteners']
        },
        takeoffItems: [
          { id: 'ext_wall', name: 'Exterior Wall LF', expectedQty: 56, expectedUnit: 'LF', tolerance: 0 },
          { id: 'int_wall', name: 'Interior Wall LF', expectedQty: 32, expectedUnit: 'LF', tolerance: 0 },
          { id: 'floor_area', name: 'Floor Area', expectedQty: 192, expectedUnit: 'SF', tolerance: 0 }
        ],
        requiredMaterials: [
          { materialId: 'stud_2x6x8', expectedQty: 47, tolerance: 15 },
          { materialId: 'stud_2x4x8', expectedQty: 27, tolerance: 15 },
          { materialId: 'nails_framing', expectedQty: 3, tolerance: 50 }
        ],
        hints: ['Run each wall type through its assembly', 'Sum all material requirements'],
        maxScore: 100
      },
      {
        id: 4,
        name: 'Material Substitutions',
        difficulty: 'Intermediate',
        description: 'Handle material substitutions and alternates.',
        learningGoals: ['Evaluate alternate materials', 'Compare costs', 'Document substitutions'],
        scopeImage: 'roof',
        specs: {
          title: 'Roof Replacement',
          dimensions: '1,800 SF roof area',
          pitch: '6:12 pitch',
          notes: ['Client prefers architectural shingles', 'Can substitute 30# felt for 15#', 'Ice & water shield at eaves (120 LF)']
        },
        takeoffItems: [
          { id: 'roof_area', name: 'Roof Area', expectedQty: 1800, expectedUnit: 'SF', tolerance: 0 },
          { id: 'eave_length', name: 'Eave Length', expectedQty: 120, expectedUnit: 'LF', tolerance: 0 }
        ],
        requiredMaterials: [
          { materialId: 'shingles_arch', expectedQty: 69, tolerance: 15 },
          { materialId: 'felt_15', expectedQty: 10, tolerance: 20 },
          { materialId: 'ice_water', expectedQty: 4, tolerance: 25 }
        ],
        hints: ['3 bundles per 100 SF + waste', 'Each roll covers specific area'],
        maxScore: 100
      },
      {
        id: 5,
        name: 'Spec Overrides',
        difficulty: 'Advanced',
        description: 'Apply specification overrides that change standard assemblies.',
        learningGoals: ['Read and interpret specifications', 'Override default values', 'Document spec compliance'],
        scopeImage: 'commercial',
        specs: {
          title: 'Commercial Office Build-out',
          dimensions: '2,400 SF office space',
          walls: '320 LF partition walls',
          notes: [
            'SPEC: Use 4000 PSI concrete (override 3000)',
            'SPEC: 12" O.C. stud spacing (override 16" O.C.)',
            'SPEC: 5/8" drywall (fire-rated)',
            'Apply 15% waste factor (override defaults)'
          ]
        },
        takeoffItems: [
          { id: 'wall_lf', name: 'Partition Walls', expectedQty: 320, expectedUnit: 'LF', tolerance: 0 },
          { id: 'drywall_sf', name: 'Drywall Area (both sides)', expectedQty: 5120, expectedUnit: 'SF', tolerance: 5 }
        ],
        requiredMaterials: [
          { materialId: 'stud_2x4x8', expectedQty: 368, tolerance: 15 },
          { materialId: 'drywall_4x8', expectedQty: 184, tolerance: 15 }
        ],
        hints: ['12" O.C. = 1 stud per LF', 'Both sides of walls need drywall'],
        maxScore: 100
      },
      {
        id: 6,
        name: 'Industrial Systems',
        difficulty: 'Advanced',
        description: 'Estimate specialized industrial electrical and mechanical systems.',
        learningGoals: ['Handle specialized materials', 'Complex assembly calculations', 'Higher indirect costs', 'Equipment coordination'],
        scopeImage: 'industrial',
        specs: {
          title: 'Industrial Furnace Installation',
          dimensions: 'Furnace unit: 8\' x 6\' x 10\' high',
          electrical: '480V, 3-phase power service',
          notes: [
            'Natural gas supply with regulator',
            'Dedicated electrical panel and wiring',
            'Concrete foundation pad (4" thick)',
            'Steel support frame and ductwork',
            'Safety controls and instrumentation',
            'High indirect costs: crane rental, site supervision, permits'
          ]
        },
        takeoffItems: [
          { id: 'foundation_area', name: 'Foundation Pad Area', expectedQty: 60, expectedUnit: 'SF', tolerance: 10 },
          { id: 'concrete_vol', name: 'Concrete Volume', expectedQty: 0.74, expectedUnit: 'CY', tolerance: 15 },
          { id: 'electrical_lf', name: 'Electrical Conduit', expectedQty: 150, expectedUnit: 'LF', tolerance: 20 },
          { id: 'ductwork_lf', name: 'Ductwork Install', expectedQty: 80, expectedUnit: 'LF', tolerance: 15 }
        ],
        requiredMaterials: [
          { materialId: 'concrete_4000', expectedQty: 1, tolerance: 20 },
          { materialId: 'rebar_5', expectedQty: 30, tolerance: 25 },
          { materialId: 'anchor_concrete', expectedQty: 1, tolerance: 30 }
        ],
        hints: [
          'Foundation: 8\' × 6\' × (4"/12) ÷ 27 = CY',
          'Industrial work has 20-25% indirect costs',
          'Account for specialized labor and equipment'
        ],
        requiresAssumptions: true,
        maxScore: 100
      },
      {
        id: 7,
        name: 'Ambiguous Scope',
        difficulty: 'Advanced',
        description: 'Handle incomplete information and document assumptions.',
        learningGoals: ['Identify missing information', 'Make reasonable assumptions', 'Document uncertainties'],
        scopeImage: 'renovation',
        specs: {
          title: 'Kitchen Renovation',
          dimensions: '~200 SF kitchen',
          notes: [
            'Plans show approximate dimensions only',
            'Ceiling height not specified',
            'Existing conditions unknown',
            'Paint color selections pending',
            'Document all assumptions made'
          ]
        },
        takeoffItems: [
          { id: 'wall_area', name: 'Wall Paint Area', expectedQty: 400, expectedUnit: 'SF', tolerance: 20 },
          { id: 'ceiling_area', name: 'Ceiling Area', expectedQty: 200, expectedUnit: 'SF', tolerance: 15 }
        ],
        requiredMaterials: [
          { materialId: 'paint_interior', expectedQty: 4, tolerance: 25 },
          { materialId: 'drywall_4x8', expectedQty: 8, tolerance: 30 }
        ],
        hints: ['Assume 8\' ceiling if not specified', 'Add contingency for unknowns'],
        requiresAssumptions: true,
        maxScore: 100
      }
    ];

