"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { images } from "@/_lib/utils";


function DisplayGadget() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="relative w-full h-[500px] overflow-hidden">
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            index === current
              ? "opacity-100 scale-100"
              : "opacity-0 scale-105 pointer-events-none"
          }`}
        >
          {/* Image background */}
          <Image
            src={image.src}
            alt={image.title}
            fill
            priority={index === 0}
            className="object-cover"
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-start p-8 text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              {image.title}
            </h2>
            <p className="text-lg md:text-2xl max-w-2xl">{image.description}</p>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-purple-700 bg-opacity-60 text-white p-2 rounded-full hover:bg-opacity-90 transition"
        onClick={prevSlide}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-purple-700 bg-opacity-60 text-white p-2 rounded-full hover:bg-opacity-90 transition"
        onClick={nextSlide}
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <span
            key={index}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              index === current ? "bg-white" : "bg-gray-400"
            }`}
            onClick={() => setCurrent(index)}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default DisplayGadget;
