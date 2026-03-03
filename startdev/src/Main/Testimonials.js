import React from 'react';
import '../App.css';


import {defaultConfig} from '../Data/defaultConfig';

import Card from '../UIE/Card.js';
import SectionTitle from '../UIE/SectionTitle.js';


function Testimonials({ config = defaultConfig}) {
      const [activeIndex, setActiveIndex] = React.useState(0);
      
      return (
        <section id="testimonials" className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle subtitle="What our clients say about working with us">
              Testimonials
            </SectionTitle>
            
            <div className="grid md:grid-cols-2 gap-8">
              {config.testimonials.map((testimonial, index) => (
                <Card key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-display font-bold flex-shrink-0">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="text-main text-lg mb-4 italic">
                        "{testimonial.quote}"
                      </p>
                      <p className="font-display font-semibold text-main">
                        {testimonial.name}
                      </p>
                      <p className="text-muted text-sm">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
  );
}

export default Testimonials;