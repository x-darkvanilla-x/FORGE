"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface DetailCardProps {
  title: string;
  material: string;
  loadCapacity?: string;
  threads?: string;
  bearingType?: string;
  holeSize?: string;
  vibrationDamping?: string;
  mountingStyle?: string;
  pinCount?: string;
  waterproofRating?: string;
  locking?: string;
  imageUrl: string;
  onClick: () => void;
}

const DetailCard: React.FC<DetailCardProps> = ({
  title,
  material,
  loadCapacity,
  threads,
  bearingType,
  holeSize,
  vibrationDamping,
  mountingStyle,
  pinCount,
  waterproofRating,
  locking,
  imageUrl,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className=" relative bg-gray-100 rounded-lg p-6 cursor-pointer hover:shadow-lg transition-all duration-300 hover:bg-gray-50 group"
    >
      {/* Card Header */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <div className="text-gray-400 group-hover:text-gray-600 transition-colors">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>

      {/* Specifications */}
      <div className="space-y-2 mb-6 text-xs">
        <div className="flex">
          <span className="text-gray-600 mr-2">Material:</span>
          <span className="text-gray-900 font-small">{material}</span>
        </div>

        {loadCapacity && (
          <div className="flex">
            <span className="text-gray-600 mr-2">Load Capacity:</span>
            <span className="text-gray-900 font-medium">{loadCapacity}</span>
          </div>
        )}

        {threads && (
          <div className="flex">
            <span className="text-gray-600 mr-2">Threads:</span>
            <span className="text-gray-900 font-medium">{threads}</span>
          </div>
        )}

        {bearingType && (
          <div className="flex">
            <span className="text-gray-600 mr-2">Bearing Type:</span>
            <span className="text-gray-900 font-medium">{bearingType}</span>
          </div>
        )}

        {holeSize && (
          <div className="flex">
            <span className="text-gray-600 mr-2">Hole Diameter:</span>
            <span className="text-gray-900 font-medium">{holeSize}</span>
          </div>
        )}

        {vibrationDamping && (
          <div className="flex">
            <span className="text-gray-600 mr-2">Vibration Damping:</span>
            <span className="text-gray-900 font-medium">
              {vibrationDamping}
            </span>
          </div>
        )}

        {mountingStyle && (
          <div className="flex">
            <span className="text-gray-600 mr-2">Mounting Style:</span>
            <span className="text-gray-900 font-medium">{mountingStyle}</span>
          </div>
        )}

        {pinCount && (
          <div className="flex">
            <span className="text-gray-600 mr-2">Pin Count:</span>
            <span className="text-gray-900 font-medium">{pinCount}</span>
          </div>
        )}

        {waterproofRating && (
          <div className="flex">
            <span className="text-gray-600 mr-2">Waterproof Rating:</span>
            <span className="text-gray-900 font-medium">
              {waterproofRating}
            </span>
          </div>
        )}

        {locking && (
          <div className="flex">
            <span className="text-gray-600 mr-2">Locking:</span>
            <span className="text-gray-900 font-medium">{locking}</span>
          </div>
        )}
      </div>

      <div className="flex justify-center">
        <img src={imageUrl} alt={title} className="h-80 w-80 object-contain" />
      </div>

      <span className="absolute top-1 left-1 w-1 h-1 rounded-full bg-gray-500"></span>
      <span className="absolute top-1 right-1 w-1 h-1 rounded-full bg-gray-500"></span>
      <span className="absolute bottom-1 left-1 w-1 h-1 rounded-full bg-gray-500"></span>
      <span className="absolute bottom-1 right-1 w-1 h-1 rounded-full bg-gray-500"></span>
    </div>
  );
};

const PopularDetailsSection: React.FC = () => {

  const titleRef = useRef<HTMLDivElement>(null)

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
}, [])

  const handleCardClick = (title: string) => {
    console.log(`Clicked on ${title}`);
  };

  const products = [
    {
      title: "Spherical Joint",
      material: "Steel, Stainless Steel",
      loadCapacity: "Up to 10,000 N",
      threads: "M8 to M50",
      bearingType: "Ball or Plain",
      imageUrl: "../image_1.png",
    },
    {
      title: "Mounting Plate",
      material: "Steel, Aluminum",
      holeSize: "6 mm to 12 mm",
      vibrationDamping: "Rubber inserts",
      mountingStyle: "Horizontal, Vertical",
      imageUrl: "../image_2.png",
    },
    {
      title: "Multi-Pin Enclosure",
      material: "Plastic, Metal",
      pinCount: "2 to 50+ Pins",
      waterproofRating: "IP66/67",
      locking: "Screw or Clip",
      imageUrl: "../image_3.png",
    },
  ];

  return (
    <section className="py-16 px-4 bg-[radial-gradient(circle,_#d1d5db_1px,_transparent_1px)] [background-size:24px_24px]">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="relative inline-flex items-center bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium mb-6">
            Manufacture
            <span className="absolute top-1/2 left-1 w-1 h-1 rounded-full bg-white -translate-y-1/2"></span>
            <span className="absolute top-1/2 right-1 w-1 h-1 rounded-full bg-white -translate-y-1/2"></span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight" ref={titleRef}>
            The Most Popular
            <br />
            <span className="italic font-medium bg-gradient-to-r from-gray-500 via-gray-500 to-gray-300 bg-clip-text text-transparent drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
              Details
            </span>{" "}
            We Produce
          </h2>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {products.map((product, index) => (
            <DetailCard
              key={index}
              title={product.title}
              material={product.material}
              loadCapacity={product.loadCapacity}
              threads={product.threads}
              bearingType={product.bearingType}
              holeSize={product.holeSize}
              vibrationDamping={product.vibrationDamping}
              mountingStyle={product.mountingStyle}
              pinCount={product.pinCount}
              waterproofRating={product.waterproofRating}
              locking={product.locking}
              imageUrl={product.imageUrl}
              onClick={() => handleCardClick(product.title)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDetailsSection;