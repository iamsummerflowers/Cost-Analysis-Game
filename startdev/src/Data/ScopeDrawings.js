    export const ScopeDrawings = {
      slab: () => (
        <svg viewBox="0 0 400 300" className="w-fit h-full">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#grid)"/>
          
            {/* main slab outline */}
          <rect x="80" y="60" width="240" height="180" fill="none" stroke="red" strokeWidth="2"/>

          {/* horizontal dimension line */}
          <line x1="80" y1="250" x2="320" y2="250" stroke="pink" strokeWidth="1"/>
          
           {/* side boundary dimension lines */}
          <line x1="80" y1="245" x2="80" y2="255" stroke="pink" strokeWidth="1"/>
          <line x1="320" y1="245" x2="320" y2="255" stroke="pink" strokeWidth="1"/>

          {/* horizontal dimension */}
          <text x="200" y="270" textAnchor="middle" fill="pink" fontSize="12">24'-0"</text>

          {/* vertical dimension line */}
          <line x1="330" y1="60" x2="330" y2="240" stroke="yellow" strokeWidth="1"/>
          <line x1="345" y1="60" x2="345" y2="240" stroke="currentColor" strokeWidth="2"/>

           {/* side boundary dimension lines */}
          <line x1="325" y1="60" x2="335" y2="60" stroke="yellow" strokeWidth="1"/>
          <line x1="325" y1="240" x2="335" y2="240" stroke="yellow" strokeWidth="1"/>

          {/* vertical dimension */}
          <text x="360" y="155" textAnchor="middle" fill="yellow" fontSize="12" transform="rotate(90, 360, 155)">24'-0"</text>
          
          <text x="200" y="155" textAnchor="middle" fill="red" fontSize="14" fontWeight="bold">576 SF</text>
          <text x="200" y="175" textAnchor="middle" fill="red" fontSize="10">4" CONC. SLAB</text>
        </svg>
      ),
      framing: () => (
        <svg viewBox="0 0 400 300" className="w-full h-full">
          <defs>
            <pattern id="grid2" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#grid2)"/>
          <rect x="50" y="40" width="300" height="200" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5"/>
          {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(i => (
            <rect key={i} x={55 + i*16} y="50" width="4" height="180" fill="currentColor" opacity="0.6"/>
          ))}
          <rect x="50" y="40" width="300" height="8" fill="currentColor" opacity="0.8"/>
          <rect x="50" y="232" width="300" height="8" fill="currentColor" opacity="0.8"/>
          <text x="200" y="270" textAnchor="middle" fill="currentColor" fontSize="12">80 LF @ 16" O.C.</text>
          <text x="200" y="25" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="bold">INTERIOR WALL ELEVATION</text>
        </svg>
      ),
      house: () => (
        <svg viewBox="0 0 400 300" className="w-full h-full">
          <defs>
            <pattern id="grid3" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#grid3)"/>
          <rect x="100" y="80" width="200" height="160" fill="none" stroke="currentColor" strokeWidth="2"/>
          <line x1="100" y1="160" x2="300" y2="160" stroke="currentColor" strokeWidth="1" strokeDasharray="4,4"/>
          <line x1="200" y1="80" x2="200" y2="240" stroke="currentColor" strokeWidth="1" strokeDasharray="4,4"/>
          <text x="150" y="125" textAnchor="middle" fill="currentColor" fontSize="10">12' x 8'</text>
          <text x="250" y="125" textAnchor="middle" fill="currentColor" fontSize="10">12' x 8'</text>
          <text x="150" y="205" textAnchor="middle" fill="currentColor" fontSize="10">12' x 8'</text>
          <text x="250" y="205" textAnchor="middle" fill="currentColor" fontSize="10">12' x 8'</text>
          <text x="200" y="265" textAnchor="middle" fill="currentColor" fontSize="12">16'-0" x 12'-0" ADDITION</text>
          <text x="200" y="60" textAnchor="middle" fill="currentColor" fontSize="10">EXT: 2x6 | INT: 2x4</text>
        </svg>
      ),
      roof: () => (
        <svg viewBox="0 0 400 300" className="w-full h-full">
          <defs>
            <pattern id="grid4" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#grid4)"/>
          <polygon points="200,40 50,150 350,150" fill="none" stroke="currentColor" strokeWidth="2"/>
          <line x1="50" y1="150" x2="50" y2="250" stroke="currentColor" strokeWidth="2"/>
          <line x1="350" y1="150" x2="350" y2="250" stroke="currentColor" strokeWidth="2"/>
          <line x1="50" y1="250" x2="350" y2="250" stroke="currentColor" strokeWidth="2"/>
          <text x="200" y="110" textAnchor="middle" fill="currentColor" fontSize="12">1,800 SF ROOF</text>
          <text x="200" y="130" textAnchor="middle" fill="currentColor" fontSize="10">6:12 PITCH</text>
          <line x1="30" y1="150" x2="30" y2="170" stroke="currentColor" strokeWidth="1"/>
          <text x="25" y="185" textAnchor="middle" fill="currentColor" fontSize="9">EAVE</text>
          <text x="200" y="280" textAnchor="middle" fill="currentColor" fontSize="10">120 LF EAVE LENGTH</text>
        </svg>
      ),
      commercial: () => (
        <svg viewBox="0 0 400 300" className="w-full h-full">
          <defs>
            <pattern id="grid5" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#grid5)"/>
          <rect x="50" y="50" width="300" height="200" fill="none" stroke="currentColor" strokeWidth="2"/>
          <line x1="150" y1="50" x2="150" y2="250" stroke="currentColor" strokeWidth="1"/>
          <line x1="250" y1="50" x2="250" y2="250" stroke="currentColor" strokeWidth="1"/>
          <line x1="50" y1="150" x2="350" y2="150" stroke="currentColor" strokeWidth="1"/>
          <text x="100" y="105" textAnchor="middle" fill="currentColor" fontSize="9">OFFICE 1</text>
          <text x="200" y="105" textAnchor="middle" fill="currentColor" fontSize="9">OFFICE 2</text>
          <text x="300" y="105" textAnchor="middle" fill="currentColor" fontSize="9">OFFICE 3</text>
          <text x="100" y="205" textAnchor="middle" fill="currentColor" fontSize="9">CONF</text>
          <text x="200" y="205" textAnchor="middle" fill="currentColor" fontSize="9">BREAK</text>
          <text x="300" y="205" textAnchor="middle" fill="currentColor" fontSize="9">STORAGE</text>
          <text x="200" y="280" textAnchor="middle" fill="currentColor" fontSize="10">2,400 SF OFFICE | 320 LF PARTITIONS</text>
        </svg>
      ),
      renovation: () => (
        <svg viewBox="0 0 400 300" className="w-full h-full">
          <defs>
            <pattern id="grid6" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#grid6)"/>
          <rect x="80" y="60" width="240" height="180" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8,4"/>
          <text x="200" y="30" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="bold">SKETCH - NOT TO SCALE</text>
          <text x="200" y="140" textAnchor="middle" fill="currentColor" fontSize="14">KITCHEN</text>
          <text x="200" y="160" textAnchor="middle" fill="currentColor" fontSize="11">~200 SF</text>
          <text x="200" y="180" textAnchor="middle" fill="currentColor" fontSize="9" opacity="0.7">(APPROX. DIMENSIONS)</text>
          <rect x="280" y="120" width="40" height="60" fill="none" stroke="currentColor" strokeWidth="1"/>
          <text x="300" y="155" textAnchor="middle" fill="currentColor" fontSize="8">SINK</text>
          <text x="200" y="270" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.7">? CEILING HEIGHT | ? EXISTING CONDITIONS</text>
        </svg>
      ),
      industrial: () => (
        <svg viewBox="0 0 400 300" className="w-full h-full">
          <defs>
            <pattern id="grid7" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#grid7)"/>
          {/* Furnace unit */}
          <rect x="120" y="50" width="160" height="140" fill="none" stroke="currentColor" strokeWidth="2.5"/>
          {/* Door */}
          <circle cx="140" cy="120" r="12" fill="none" stroke="currentColor" strokeWidth="1.5"/>
          {/* Vents */}
          <rect x="170" y="60" width="8" height="30" fill="currentColor" opacity="0.6"/>
          <rect x="190" y="60" width="8" height="30" fill="currentColor" opacity="0.6"/>
          <rect x="210" y="60" width="8" height="30" fill="currentColor" opacity="0.6"/>
          {/* Ductwork */}
          <line x1="200" y1="190" x2="200" y2="240" stroke="currentColor" strokeWidth="2"/>
          <rect x="190" y="240" width="20" height="15" fill="none" stroke="currentColor" strokeWidth="1.5"/>
          {/* Foundation pad */}
          <rect x="100" y="200" width="200" height="25" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="2"/>
          <line x1="90" y1="225" x2="310" y2="225" stroke="currentColor" strokeWidth="1"/>
          <line x1="90" y1="220" x2="90" y2="230" stroke="currentColor" strokeWidth="1"/>
          <line x1="310" y1="220" x2="310" y2="230" stroke="currentColor" strokeWidth="1"/>
          {/* Electrical connections */}
          <line x1="280" y1="100" x2="330" y2="100" stroke="currentColor" strokeWidth="2" strokeDasharray="4,4"/>
          <circle cx="335" cy="100" r="5" fill="none" stroke="currentColor" strokeWidth="1.5"/>
          <text x="340" y="105" fill="currentColor" fontSize="9">480V</text>
          {/* Gas line */}
          <line x1="115" y1="140" x2="60" y2="140" stroke="currentColor" strokeWidth="2"/>
          <circle cx="55" cy="140" r="4" fill="none" stroke="currentColor" strokeWidth="1"/>
          <text x="35" y="145" fill="currentColor" fontSize="9">GAS</text>
          {/* Dimensions */}
          <line x1="100" y1="195" x2="300" y2="195" stroke="currentColor" strokeWidth="1" opacity="0.5"/>
          <text x="200" y="185" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="bold">8'-0"</text>
          <line x1="115" y1="50" x2="115" y2="200" stroke="currentColor" strokeWidth="1" opacity="0.5"/>
          <text x="100" y="125" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="bold">6'-0"</text>
          <text x="200" y="270" textAnchor="middle" fill="currentColor" fontSize="10">INDUSTRIAL FURNACE INSTALLATION</text>
        </svg>
      )
    };

