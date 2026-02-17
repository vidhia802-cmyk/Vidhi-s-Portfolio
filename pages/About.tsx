
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="page-transition max-w-7xl mx-auto px-6 md:px-12 py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        {/* Left Column: Image */}
        <div className="relative group overflow-hidden">
          <div className="aspect-[3/4] bg-neutral-100 overflow-hidden shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000" 
              alt="Vidhi" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              onLoad={(e) => {
                // In a real environment, we'd use the uploaded image. 
                // Since this is code, I'm setting up the structure to hold the image data.
              }}
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000";
              }}
            />
          </div>
          <div className="absolute inset-0 border border-black/5 pointer-events-none"></div>
        </div>

        {/* Right Column: Bio */}
        <div className="space-y-12 py-4">
          <header className="space-y-4">
            <h2 className="text-sm font-medium tracking-[0.2em] uppercase text-brand-gray">About Me</h2>
            <h1 className="text-5xl md:text-6xl font-serif leading-tight">
              Curiosity-driven <span className="italic">Design</span> & Storytelling.
            </h1>
          </header>

          <div className="space-y-6 text-lg text-brand-gray leading-relaxed font-light">
            <p>
              Hello! I am Vidhi, a 4th semester Communication Design student from UID, currently fueled by equal parts of caffeine and curiosity.
            </p>
            <p>
              When I’m not staring at my laptop screen trying out a new medium, you’ll find me travelling to places I’ve never been, sitting in a cafe probably talking to a stranger or doing something stupid to embarrass myself.
            </p>
            <p>
              My goal is to stay versatile, and maybe eventually figure out what my 'favorite' thing is. (spoiler: it’s probably whatever I’m working on right now.) So let’s build something together, or at least grab a coffee and talk about it.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-black/5">
            <div>
              <h4 className="font-medium text-black mb-4 uppercase text-xs tracking-widest">Education</h4>
              <p className="text-sm text-brand-gray">
                Communication Design<br />
                Unitedworld Institute of Design (UID)<br />
                Semester 4
              </p>
            </div>
            <div>
              <h4 className="font-medium text-black mb-4 uppercase text-xs tracking-widest">Interests</h4>
              <ul className="text-sm text-brand-gray space-y-2">
                <li>Visual Branding</li>
                <li>Digital Mediums</li>
                <li>Travel Photography</li>
                <li>Human Connection</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
