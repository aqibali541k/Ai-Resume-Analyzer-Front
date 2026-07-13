import React from 'react';
import { Monitor, Smartphone, Globe, PenTool, Database, Shield } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      title: 'Web Application Development',
      description: 'Custom React, Vue, and Next.js applications tailored to your specific business requirements with robust architectures.',
      icon: <Monitor className="w-6 h-6" />,
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    },
    {
      title: 'Mobile App Design',
      description: 'Native and cross-platform mobile experiences that users love, optimized for iOS and Android ecosystems.',
      icon: <Smartphone className="w-6 h-6" />,
      color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
    },
    {
      title: 'E-Commerce Solutions',
      description: 'Scalable Shopify and custom headless e-commerce platforms designed to maximize conversions and user retention.',
      icon: <Globe className="w-6 h-6" />,
      color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
    },
    {
      title: 'UI/UX Design',
      description: 'Data-driven user interfaces and intuitive experiences that connect your brand with your target audience.',
      icon: <PenTool className="w-6 h-6" />,
      color: 'bg-pink-500/10 text-pink-600 dark:text-pink-400',
    },
    {
      title: 'Backend Infrastructure',
      description: 'Secure, scalable cloud architectures using Node.js, Python, AWS, and serverless technologies.',
      icon: <Database className="w-6 h-6" />,
      color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
    },
    {
      title: 'Security Auditing',
      description: 'Comprehensive vulnerability assessments and security fortifications for mission-critical applications.',
      icon: <Shield className="w-6 h-6" />,
      color: 'bg-green-500/10 text-green-600 dark:text-green-400',
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-dark-900 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-600 dark:text-primary-400 font-semibold tracking-wide uppercase text-sm mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Services that drive results</h3>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            We combine strategic thinking with engineering excellence to deliver digital solutions that solve complex challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-2xl bg-gray-50 dark:bg-dark-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 hover:shadow-xl transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${service.color} group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
