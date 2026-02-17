
import React, { useState } from 'react';
import { Mail, Phone, Instagram, Linkedin, Twitter, ExternalLink, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thanks for reaching out! I'll get back to you soon.");
  };

  const socials = [
    { name: 'Instagram', icon: <Instagram size={18} />, url: 'https://instagram.com' },
    { name: 'LinkedIn', icon: <Linkedin size={18} />, url: 'https://linkedin.com' },
    { name: 'Twitter (X)', icon: <Twitter size={18} />, url: 'https://twitter.com' },
    { name: 'Behance', icon: <ExternalLink size={18} />, url: 'https://behance.net' },
    { name: 'Email', icon: <Mail size={18} />, url: 'mailto:vidhi@example.com' },
    { name: 'Phone', icon: <Phone size={18} />, url: 'tel:+123456789' }
  ];

  return (
    <div className="page-transition max-w-7xl mx-auto px-6 md:px-12 py-24 flex flex-col items-center">
      <div className="max-w-2xl w-full text-center space-y-8 mb-20">
        <h2 className="text-sm font-medium tracking-[0.2em] uppercase text-brand-gray">Contact</h2>
        <h1 className="text-5xl md:text-7xl font-serif">
          Let's create something <span className="italic">extraordinary</span>.
        </h1>
        <p className="text-xl text-brand-gray font-light">
          Available for freelance opportunities and creative collaborations. 
          Drop a message or reach out via social channels.
        </p>
      </div>

      <div className="w-full max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="relative group">
              <label className="text-xs uppercase tracking-widest font-bold text-black mb-2 block">Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-transparent border-b border-black/10 py-4 focus:border-black outline-none transition-all placeholder:text-black/20"
                placeholder="Your full name"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="relative group">
              <label className="text-xs uppercase tracking-widest font-bold text-black mb-2 block">Email</label>
              <input 
                type="email" 
                required
                className="w-full bg-transparent border-b border-black/10 py-4 focus:border-black outline-none transition-all placeholder:text-black/20"
                placeholder="hello@company.com"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>
          <div className="relative group">
            <label className="text-xs uppercase tracking-widest font-bold text-black mb-2 block">Message</label>
            <textarea 
              rows={4} 
              required
              className="w-full bg-transparent border-b border-black/10 py-4 focus:border-black outline-none transition-all resize-none placeholder:text-black/20"
              placeholder="Tell me about your project..."
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            ></textarea>
          </div>
          
          <button 
            type="submit" 
            className="group flex items-center space-x-4 px-12 py-5 bg-black text-white text-sm font-medium uppercase tracking-widest hover:bg-neutral-800 transition-all rounded-full mx-auto"
          >
            <span>Send Message</span>
            <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </form>

        <div className="mt-32 pt-16 border-t border-black/5 flex flex-wrap justify-center gap-x-12 gap-y-6">
          {socials.map((social) => (
            <a 
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-sm font-medium hover:text-brand-gray transition-colors"
            >
              <span className="opacity-50">{social.icon}</span>
              <span>{social.name}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;
