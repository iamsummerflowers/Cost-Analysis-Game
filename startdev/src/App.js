import React from 'react';
import './App.css';

import { useState } from "react";
import { Link } from 'react-router-dom';

import {defaultConfig} from './Data/defaultConfig';

import Navbar from './Header/Navbar.js';

import Hero from './Main/Hero.js';
import About from './Main/About.js';
import Testimonials from './Main/Testimonials.js';
import Events from './Main/Events.js';
import Media from './Main/Media.js';
import Contact from './Main/Contact.js';
import ThemeSwitcher from './Main/ThemeSwitcher.js';


import Footer from './Footer/Footer.js';


function App() {
      const [currentRoute, setCurrentRoute] = React.useState('home');
      const [content, setContent] = React.useState(defaultConfig);
      

      
      const renderRoute = () => {
        if (currentRoute === 'events') {
          return <Events content={content} isPage={true} />;
        } else if (currentRoute === 'media') {
          return <Media content={content} isPage={true} />;
        } else {
          return (
            <>
              <Hero content={content} />
              <About content={content} />
              <Testimonials content={content} />
              <Events content={content} />
              <Media content={content} />
              <Contact content={content} />
            </>
          );
        }
      };
      
      return (
        <div className="bg-main min-h-full">
          <Navbar content={content} currentRoute={currentRoute} setCurrentRoute={setCurrentRoute} />
          <main>
            {renderRoute()}
          </main>
          <Footer content={content} />
          <ThemeSwitcher />
        </div>
  );
}

export default App;
