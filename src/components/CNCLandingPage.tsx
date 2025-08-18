"use client";

import React from "react";
import { Asterisk, Flag, MoveRight} from "lucide-react";
import Marquee3D from "./Marquee3D";
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)

const Header: React.FC = () => {
  return (
    <header className="w-full px-4 py-4 flex justify-between items-center text-xs font-medium text-gray-600">
      <div className="flex items-center space-x-2 gap-1">
        <Asterisk width={12} height={12} /> Forge
      </div>

      <div className="flex items-center space-x-2 gap-1">
        <Flag width={12} height={12} /> Canada, Montreal
      </div>

      <nav className="hidden md:flex items-center space-x-6">
        <a href="#" className="hover:text-gray-900 transition-colors">
          Manufacture
        </a>
        <a href="#" className="hover:text-gray-900 transition-colors">
          Tool library
        </a>
        <a href="#" className="hover:text-gray-900 transition-colors">
          Get in touch
        </a>
      </nav>

      <div className="flex items-center space-x-2">
        <span>Eng</span>
        <span>/</span>
        <span>Fra</span>
      </div>
    </header>
  );
};

const CNCLandingPage: React.FC = () => {
  const headingRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

useEffect(() => {
    const tl = gsap.timeline({
      defaults: { duration: 1, ease: "power3.out" },
      scrollTrigger: {
        trigger: headingRef.current, // trigger the whole section
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    })

    // Animate heading first
    tl.fromTo(
      headingRef.current,
      { opacity: 0, y: 50, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2 }
    )
      // then paragraph
      .fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0 },
        "-=0.6" // overlaps slightly
      )
      // then button
      .fromTo(
        buttonRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0 },
        "-=0.4"
      )
      // finally stats
      .fromTo(
        statsRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0 },
        "-=0.3"
      )
  }, [])

  return (
    <div className="bg-[radial-gradient(circle,_#d1d5db_1px,_transparent_1px)] [background-size:24px_24px]">
      <Header />

      <div className="flex justify-center text-center mt-10" ref={headingRef}>
        <h1 className="text-4xl lg:text-6xl font-medium text-gray-900 leading-tight">
          Precision{" "}
          <span className="italic font-medium bg-gradient-to-r from-gray-500 via-gray-500 to-gray-300 bg-clip-text text-transparent drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
            CNC
          </span>{" "}
          Parts
          <br />
          Shipped as Fast as
          <br />
          Tomorrow
        </h1>
      </div>

       <Marquee3D urls={["/model.glb", "/model2.glb", "/model3.glb", "/model4.glb", "/model5.glb"]} />

      <div className="flex justify-center text-center mt-6" ref={textRef}>
        <p className="text-xs lg:text-xs font-medium text-gray-900">
          Upload your CAD file, and we'll take care
          <br />
          of machining, finishing, and shipping—accurate
          <br />
          parts delivered fast, no stress
        </p>
      </div>

      <div className="flex justify-center mt-6"  ref={buttonRef}>
        <button className="flex items-center gap-2 relative bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors uppercase">
          <MoveRight /> Upload your design
        </button>
      </div>

      <main className="container mx-auto px-4 py-8" ref={statsRef}>
        <div className="flex justify-between text-xs font-medium">
          <div>
            <div>12+ YEARS OF DELIVERING</div>
            <div>PERFECT DETAILS</div>
          </div>

          <div className="text-right">
            <div>OVER 100,000 PARTS</div>
            <div>MANUFACTURED</div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CNCLandingPage;