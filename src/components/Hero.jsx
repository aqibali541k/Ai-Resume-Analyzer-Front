import React from 'react';
import { ArrowRight, Zap, Target, Layout } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden z-10 flex items-center min-h-[90vh]">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] rounded-full bg-primary-400/20 dark:bg-primary-900/40 blur-[100px] opacity-70 animate-pulse pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] rounded-full bg-indigo-400/20 dark:bg-indigo-900/40 blur-[100px] opacity-70 animate-pulse pointer-events-none" style={{ animationDelay: '2s' }} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center px-4 py-2 rounded-full glass mb-8 animate-fade-in-up">
            <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2 -ml-1 animate-ping"></span>
            <span className="flex h-2 w-2 rounded-full bg-green-500 absolute mr-2 -ml-1"></span>
            <span className="text-sm font-medium text-gray-800 dark:text-gray-200 ml-1">Available for new projects</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tight mb-8 leading-tight">
            We build digital products that <span className="text-gradient inline-block">drive growth.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Nexus is a full-service digital agency crafting premium web experiences, SaaS platforms, and enterprise solutions for tomorrow's leading brands.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a 
              href="/portfolio" 
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold text-lg hover:bg-primary-600 dark:hover:bg-primary-400 dark:hover:text-white transition-all shadow-lg hover:shadow-primary-500/30 flex items-center justify-center group"
            >
              View Our Work
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="/contact" 
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white dark:bg-dark-800 text-gray-900 dark:text-white font-semibold text-lg border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-md transition-all flex items-center justify-center"
            >
              Let's Talk
            </a>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto border-t border-gray-100 dark:border-gray-800 pt-12">
          <div className="flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Lightning Fast</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Performance-optimized React & Astro architecture score perfect vitals.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
              <Layout className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Premium Design</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Bespoke UI patterns, glassmorphism, and meticulously crafted animations.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-xl bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 flex items-center justify-center mb-4">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Conversion Focused</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Data-driven user experiences designed to maximize your ROI.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
