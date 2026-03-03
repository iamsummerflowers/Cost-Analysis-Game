import React from 'react';
import '../App.css';

import {defaultConfig} from '../Data/defaultConfig';

import Button from '../UIE/Button.js';
import Card from '../UIE/Card.js';
import SectionTitle from '../UIE/SectionTitle.js';
// import Modal from '../UIE/Modal.js';


function Contact({ config = defaultConfig}) {

      const [formData, setFormData] = React.useState({ name: '', email: '', message: '' });
      const [errors, setErrors] = React.useState({});
      const [submitted, setSubmitted] = React.useState(false);
      const [isSubmitting, setIsSubmitting] = React.useState(false);
      
      const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
          newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          newErrors.email = 'Please enter a valid email';
        }
        if (!formData.message.trim()) newErrors.message = 'Message is required';
        return newErrors;
      };
      
      const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length === 0) {
          setIsSubmitting(true);
          setTimeout(() => {
            setSubmitted(true);
            setIsSubmitting(false);
          }, 1000);
        } else {
          setErrors(newErrors);
        }
      };
      
      const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
          setErrors(prev => ({ ...prev, [name]: '' }));
        }
      };
      
      return (
        <section id="contact" className="py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle subtitle="Ready to start your project? Let's talk.">
              Get In Touch
            </SectionTitle>
            
            {submitted ? (
              <Card className="text-center py-12 animate-fade-in-up">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="font-display text-2xl font-semibold text-main mb-2">
                  Thank you!
                </h3>
                <p className="text-muted">
                  We've received your message and will get back to you within 24 hours.
                </p>
                <Button 
                  variant="secondary" 
                  className="mt-6"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', message: '' });
                  }}
                >
                  Send Another Message
                </Button>
              </Card>
            ) : (
              <Card hover={false} className="animate-fade-in-up">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-main font-medium mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-main border rounded-xl text-main placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all ${errors.name ? 'border-danger' : 'border-main'}`}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="text-danger text-sm mt-1">{errors.name}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-main font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-main border rounded-xl text-main placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all ${errors.email ? 'border-danger' : 'border-main'}`}
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                      <p className="text-danger text-sm mt-1">{errors.email}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-main font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className={`w-full px-4 py-3 bg-main border rounded-xl text-main placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none ${errors.message ? 'border-danger' : 'border-main'}`}
                      placeholder="Tell us about your project..."
                    />
                    {errors.message && (
                      <p className="text-danger text-sm mt-1">{errors.message}</p>
                    )}
                  </div>
                  
                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </Card>
            )}
          </div>
        </section>
  );
}

export default Contact;