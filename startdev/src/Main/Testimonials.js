import React from 'react';
import '../App.css';


import {THEMES} from '../Data/Themes.js';
import {Icons} from '../Data/Icons.js';


function Testimonials({ theme }) {
      const [activeIndex, setActiveIndex] = React.useState(0);
      
      return (
      <section className="py-20 px-4" style={{ background: theme.surface }}>
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center font-mono" style={{ color: theme.text }}>
            What Estimators Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Sarah M.', role: 'Junior Estimator', quote: 'Finally understand waste factors! The assembly mapping exercises were eye-opening.' },
              { name: 'Mike R.', role: 'Cost Engineer', quote: 'Great for training new team members. The scoring system provides objective metrics.' },
              { name: 'Lisa K.', role: 'PM', quote: 'Helped me understand what goes into material estimates. Better project conversations now.' }
            ].map((t, i) => (
              <div key={i} className="p-6 rounded-xl" style={{ background: theme.bg }}>
                <div className="flex items-center gap-1 mb-4" style={{ color: theme.warning }}>
                  {[...Array(5)].map((_, j) => <Icons.Star key={j} />)}
                </div>
                <p className="mb-4 italic" style={{ color: theme.textMuted }}>"{t.quote}"</p>
                <div>
                  <div className="font-semibold" style={{ color: theme.text }}>{t.name}</div>
                  <div className="text-sm" style={{ color: theme.textMuted }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}

export default Testimonials;