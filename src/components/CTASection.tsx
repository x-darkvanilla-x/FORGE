"use client"

import { Star } from 'lucide-react';
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)

const CTASection: React.FC = () => {

  const starRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      defaults: { duration: 1, ease: "power3.out" },
    });

    tl.fromTo(
      starRef.current,
      { opacity: 0, scale: 0.5, y: -20 },
      { opacity: 1, scale: 1, y: 0 }
    )
      .fromTo(
        headingRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0 },
        "-=0.5"
      )
      .fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0 },
        "-=0.4"
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, scale: 0.9, y: 20 },
        { opacity: 1, scale: 1, y: 0 },
        "-=0.3"
      );
  }, []);

  return (
    <section className="bg-[#1B46D6] py-16 px-4">
      <div className="container mx-auto text-center">
        {/* Star Icon */}
        <div ref={starRef}  className="mb-8 flex justify-center">
          <Star width={40} height={40} color='white' />
        </div>

        {/* Main Heading */}
        <h2  ref={headingRef} className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
          Ready to Bring Your Detail to Life?
        </h2>

        {/* Subtext */}
        <p ref={textRef} className="text-white/90 text-base md:text-lg lg:text-l max-w-2xl mx-auto mb-8 leading-relaxed">
          From prototypes to production runs — our CNC machining platform is built for 
          speed, precision, and scale. Share your project with us, and we'll turn your 
          ideas into real, production-ready details.
        </p>

        {/* CTA Button */}
        <button  ref={buttonRef} className="bg-white text-[#1B46D6] px-8 py-3 rounded-md font-semibold text-base hover:bg-gray-50 transition-colors duration-200 shadow-lg ">
          GET IN TOUCH
        </button>
      </div>
    </section>
  );
};

export default CTASection;