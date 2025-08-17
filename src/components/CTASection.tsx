import { Star } from 'lucide-react';
import React from 'react';

const CTASection: React.FC = () => {
  return (
    <section className="bg-[#1B46D6] py-16 px-4">
      <div className="container mx-auto text-center">
        {/* Star Icon */}
        <div className="mb-8 flex justify-center">
          <Star width={40} height={40} color='white' />
        </div>

        {/* Main Heading */}
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
          Ready to Bring Your Detail to Life?
        </h2>

        {/* Subtext */}
        <p className="text-white/90 text-base md:text-lg lg:text-l max-w-2xl mx-auto mb-8 leading-relaxed">
          From prototypes to production runs — our CNC machining platform is built for 
          speed, precision, and scale. Share your project with us, and we'll turn your 
          ideas into real, production-ready details.
        </p>

        {/* CTA Button */}
        <button className="bg-white text-[#1B46D6] px-8 py-3 rounded-md font-semibold text-base hover:bg-gray-50 transition-colors duration-200 shadow-lg ">
          GET IN TOUCH
        </button>
      </div>
    </section>
  );
};

export default CTASection;