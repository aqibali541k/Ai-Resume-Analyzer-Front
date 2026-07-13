import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="py-24 bg-primary-600 dark:bg-primary-900 text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[400px] h-[400px] rounded-full bg-white/10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[600px] h-[600px] rounded-full bg-indigo-500/20 blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-primary-100 font-semibold tracking-wide uppercase text-sm mb-3">Client Feedback</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6">Don't just take our word for it</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((item, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl relative">
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/10" />
              <div className="flex text-yellow-400 mb-6">
                {[1,2,3,4,5].map(star => (
                  <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                ))}
              </div>
              <p className="text-lg leading-relaxed mb-8">
                {idx === 0 && "Nexus transformed our digital presence completely. Their architectural approach to our React application improved performance by 40%."}
                {idx === 1 && "Working with the Nexus team felt like an extension of our own company. They truly understand what it takes to build a product that scales."}
                {idx === 2 && "The design system they built for us is nothing short of spectacular. We've seen a massive increase in conversion rates since the redesign."}
              </p>
              <div className="flex items-center">
                <img 
                  className="w-12 h-12 rounded-full mr-4 border-2 border-white/20" 
                  src={`https://i.pravatar.cc/150?img=${idx + 10}`} 
                  alt="Avatar" 
                />
                <div>
                  <h5 className="font-bold">
                    {idx === 0 && "Alex Sterling"}
                    {idx === 1 && "Samantha Ray"}
                    {idx === 2 && "Marcus Johnson"}
                  </h5>
                  <p className="text-sm text-primary-200">
                    {idx === 0 && "CTO, TechFlow"}
                    {idx === 1 && "Founder, Elevate"}
                    {idx === 2 && "VP Product, Horizon"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
