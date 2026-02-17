
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: '1',
    title: 'Visual Narrative',
    category: 'Illustration',
    imageUrl: 'C:\\Users\\Vidhi\\Pictures\\Screenshots\\1.png',
    placeholder: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000',
    span: 'col-span-1 md:col-span-2'
  },
  {
    id: '2',
    title: 'Trance Identity',
    category: 'Branding',
    imageUrl: 'C:\\Users\\Vidhi\\Downloads\\trance thumbail.png',
    placeholder: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&q=80&w=1000',
    span: 'col-span-1'
  }
];

const Work: React.FC = () => {
  return (
    <div className="page-transition max-w-7xl mx-auto px-6 md:px-12 py-24">
      <header className="mb-20 space-y-6">
        <h2 className="text-sm font-medium tracking-[0.2em] uppercase text-brand-gray">Selected Work</h2>
        <h1 className="text-5xl md:text-7xl font-serif max-w-3xl leading-[1.1]">
          A collection of projects defined by <span className="italic">clarity</span>.
        </h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className={`${project.span} group relative flex flex-col space-y-4`}
          >
            <div className="relative overflow-hidden bg-neutral-100 aspect-[16/10] md:aspect-auto md:h-[600px]">
              <img 
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = project.placeholder;
                }}
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                  <ArrowUpRight className="text-black" size={24} />
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-start pt-2">
              <div>
                <h3 className="text-2xl font-serif font-medium group-hover:italic transition-all">
                  {project.title}
                </h3>
                <p className="text-sm text-brand-gray font-medium tracking-widest uppercase mt-1">
                  {project.category}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Bento Placeholder for Future Work */}
        <div className="col-span-1 bg-black text-white p-12 flex flex-col justify-between items-start">
          <p className="text-xl font-light opacity-60">Interested in working together on your next project?</p>
          <a href="#/contact" className="text-3xl font-serif italic border-b border-white/30 pb-2 hover:border-white transition-all">
            Let's talk.
          </a>
        </div>
      </div>
    </div>
  );
};

export default Work;
