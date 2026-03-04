import React from 'react';
import '../App.css';

import {defaultConfig} from '../Data/defaultConfig.js';

import Card from '../UIE/Card.js';
import SectionTitle from '../UIE/SectionTitle.js';

function LevelSelect({ config = defaultConfig}) {

        return (
      <section id="about" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle={config.about.mission}>
            About Us
          </SectionTitle>
          
          <p className="text-center text-muted text-lg max-w-3xl mx-auto mb-16">
            {config.about.description}
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {config.about.features.map((feature, index) => (
              <Card key={index} className={`animate-fade-in-up animate-delay-${(index + 1) * 100}`}>
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="font-display text-xl font-semibold text-main mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
        );
}

export default LevelSelect;