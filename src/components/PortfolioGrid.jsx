import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const PortfolioGrid = () => {
  const projects = [
    {
      title: 'Fintech Dashboard',
      category: 'Web Application',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      color: 'from-blue-500/80 to-indigo-600/80'
    },
    {
      title: 'Eco-Commerce App',
      category: 'Mobile Platform',
      image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      color: 'from-green-500/80 to-emerald-600/80'
    },
    {
      title: 'AI Medical Portal',
      category: 'SaaS Platform',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      color: 'from-purple-500/80 to-fuchsia-600/80'
    },
    {
      title: 'Luxury Retail',
      category: 'E-Commerce',
      image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      color: 'from-orange-500/80 to-red-600/80'
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-dark-900 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-primary-600 dark:text-primary-400 font-semibold tracking-wide uppercase text-sm mb-3">Selected Work</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white">Recent Case Studies</h3>
          </div>
          <a href="/portfolio" className="mt-6 md:mt-0 text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 flex items-center group">
            View All Projects 
            <ArrowUpRight className="ml-1 w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="group relative rounded-3xl overflow-hidden aspect-4/3 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className={`absolute inset-0 bg-linear-to-br ${project.color} opacity-0 group-hover:opacity-90 transition-opacity duration-500 flex flex-col justify-between p-8 md:p-12`}>
                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white/80 font-medium mb-2 uppercase tracking-wider text-sm">{project.category}</p>
                  <h4 className="text-3xl font-bold text-white">{project.title}</h4>
                </div>
                <div className="self-end transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  <div className="h-14 w-14 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform">
                    <ArrowUpRight className="text-gray-900 w-6 h-6" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioGrid;
