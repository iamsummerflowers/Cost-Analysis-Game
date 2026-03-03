import React from 'react';
import '../App.css';

import {defaultConfig} from '../Data/defaultConfig';

// import Button from '../UIE/Button.js';
// import Card from '../UIE/Card.js';
// import SectionTitle from '../UIE/SectionTitle.js';
// import Modal from '../UIE/Modal.js';




function Footer({ config = defaultConfig}) {
    return (
      <footer className="bg-surface border-t border-main py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <h3 className="font-display text-2xl font-bold text-primary mb-4">
                {config.brand_name}
              </h3>
              <p className="text-muted mb-6">
                {config.footer.tagline}
              </p>
              <div className="flex gap-4">
                {config.footer.socials.map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    className="w-10 h-10 rounded-full bg-main border border-main flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-display font-semibold text-main mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {config.navigation.map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-muted hover:text-primary transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-display font-semibold text-main mb-4">Legal</h4>
              <ul className="space-y-2">
                {config.footer.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-muted hover:text-primary transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-main text-center text-muted text-sm">
            © {new Date().getFullYear()} {config.brand_name}. All rights reserved.
          </div>
        </div>
      </footer>
    );
  }
  
  export default Footer;