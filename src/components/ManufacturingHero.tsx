"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface ServiceItemProps {
  number: string;
  title: string;
  icon: string;
}

const ServiceItem: React.FC<ServiceItemProps> = ({ number, title, icon }) => (
  <div className="service-item flex items-center space-x-4 py-1 border-t-1 border-gray-300">
    <div className="flex items-center space-x-3">
      <span className="text-sm font-medium text-gray-900">{number}</span>
      <span className="text-base font-medium text-gray-900">{title}</span>
    </div>
    <div className="ml-auto text-xl">{icon}</div>
  </div>
);

const ManufacturingHero: React.FC = () => {

  const titleRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)

useEffect(() => {
  if (titleRef.current) {
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current, // element to watch
          start: "top 80%",          // when top of element is 80% from top of viewport
          toggleActions: "play none none reverse", 
          // play when in view, reverse when scrolled back
        }
      }
    )
  }

   if (servicesRef.current) {
    gsap.fromTo(
      servicesRef.current.children, // 👈 all child ServiceItems
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: servicesRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    )
  }
}, [])

  
  const services = [
    { number: "01.", title: "Custom Brackets", icon: "🔧" },
    { number: "02.", title: "Steel Adapters", icon: "⚙️" },
    { number: "03.", title: "Motor Mounts", icon: "🔩" },
    { number: "04.", title: "Enclosures", icon: "📦" },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[radial-gradient(circle,_#d1d5db_1px,_transparent_1px)] [background-size:24px_24px]">
      <div className="container mx-auto px-4 py-8 lg:py-16">
        <div className="flex flex-col lg:flex-row justify-between items-stretch lg:gap-10 gap-10">
          <div className="space-y-8">
            <div>
              <button className="relative bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
                About
                <span className="absolute top-1/2 left-1 w-1 h-1 rounded-full bg-white -translate-y-1/2"></span>
                <span className="absolute top-1/2 right-1 w-1 h-1 rounded-full bg-white -translate-y-1/2"></span>
              </button>
            </div>

            <div ref={titleRef}>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Revolutionizing
                <br />
                Manufacturing with
                <br />
                Speed and{" "}
                <span className="italic font-medium bg-gradient-to-r from-gray-500 via-gray-500 to-gray-300 bg-clip-text text-transparent drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
                  Precision
                </span>
              </h1>
            </div>

            <div className="space-y-2" ref={servicesRef}>
              {services.map((service, index) => (
                <ServiceItem
                  key={index}
                  number={service.number}
                  title={service.title}
                  icon={service.icon}
                />
              ))}
            </div>

            <div className="relative">
              <div className="relative w-full aspect-[10/3] bg-gradient-to-br from-blue-100 to-gray-200 rounded-lg overflow-hidden">
                <img
                  src="../cnc_image.webp"
                  alt="components"
                  className="w-full h-auto"
                />

                <span className="absolute top-1 left-1 w-1 h-1 rounded-full bg-white"></span>
                <span className="absolute top-1 right-1 w-1 h-1 rounded-full bg-white"></span>
                <span className="absolute bottom-1 left-1 w-1 h-1 rounded-full bg-white"></span>
                <span className="absolute bottom-1 right-1 w-1 h-1 rounded-full bg-white"></span>
              </div>
            </div>
          </div>

          <div className="relative max-w-100 flex justify-between flex-col lg:border-l-1 border-gray-200 lg:px-4">
            <div>
              <div className="mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#1B46D6] rounded-lg flex items-center justify-center">
                    <span className="text-white text-xl font-bold">AS</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Ayrton Senna
                    </h3>
                    <p className="text-sm text-gray-600">
                      CEO & Senior Partner at Forge
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  At Forge, we believe that getting custom CNC parts should be
                  fast, reliable, and effortless. That's why we built a fully
                  streamlined system that turns your CAD files into
                  production-ready parts—delivered in as fast as one day.
                  Whether you're prototyping or scaling, we remove the friction
                  from manufacturing so you can focus on building what matters.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  We operate high-performance CNC machines backed by in-house
                  automation and a trusted network of suppliers. From one-off
                  prototypes to small production runs, our system is built to
                  deliver precise, high-quality parts with speed. You can also
                  reserve your own dedicated CNC machine through our RM
                  (Reserved Machines) offering—your own production line, without
                  the overhead.
                </p>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-xs text-gray-500 uppercase tracking-wider">
                EVERY DETAIL MATTERS — WE CRAFT EACH PART WITH CARE, ACCURACY,
                AND PRECISION FOR OPTIMAL PERFORMANCE.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManufacturingHero;