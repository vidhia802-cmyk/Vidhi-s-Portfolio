
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="min-h-[80vh] flex flex-col justify-center px-6 md:px-12 max-w-7xl mx-auto py-24">
        <div className="max-w-4xl space-y-8">
          <span className="inline-block text-sm font-medium tracking-[0.2em] uppercase text-brand-gray opacity-0 animate-fade-in [animation-fill-mode:forwards]">
            Visual Designer & Creative
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-medium leading-[1.1] tracking-tight opacity-0 animate-slide-up [animation-fill-mode:forwards] [animation-delay:200ms]">
            Hello, <br />
            I'm <span className="italic">Vidhi</span>.
          </h1>
          <p className="text-xl md:text-2xl text-brand-gray font-light max-w-2xl opacity-0 animate-slide-up [animation-fill-mode:forwards] [animation-delay:400ms]">
            Crafting digital experiences that balance elegance with purpose. 
            Focused on minimalist design and human connection.
          </p>
          <div className="pt-8 opacity-0 animate-slide-up [animation-fill-mode:forwards] [animation-delay:600ms]">
            <Link 
              to="/work" 
              className="group inline-flex items-center space-x-4 text-lg font-medium border-b border-black pb-2 hover:opacity-60 transition-all"
            >
              <span>Explore my work</span>
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-32 bg-white border-y border-black/5">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="space-y-12">
            <span className="text-4xl text-black/20 font-serif italic">"</span>
            <blockquote className="text-3xl md:text-5xl font-serif italic leading-relaxed text-black/80 max-w-4xl mx-auto">
              Design is a formal response to a strategic question. Good design is obvious. Great design is transparent.
            </blockquote>
            <cite className="block text-sm font-medium tracking-widest uppercase text-brand-gray mt-8 not-italic">
              &mdash; Minimalist Ethos
            </cite>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
