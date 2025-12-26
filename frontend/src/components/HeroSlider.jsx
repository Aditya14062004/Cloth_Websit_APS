import React, { useEffect, useState } from "react";
import { sliderData } from "../assets/sliderData";
import { useNavigate } from "react-router-dom";

const HeroSlider = () => {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % sliderData.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const slide = sliderData[index];

  return (
    <div className="w-full max-w-7xl mx-auto mt-15 rounded-xl overflow-hidden shadow-lg h-[420px]">
      <div className="grid md:grid-cols-2 bg-[#3b3532] text-white relative">

        {/* LEFT CONTENT */}
        <div className="p-10 flex flex-col justify-center gap-6">
          <span className="text-sm opacity-70">
            0{index + 1} — 04
          </span>

          <h1 className="text-3xl md:text-4xl font-serif leading-tight">
            {slide.title}
          </h1>

          <p className="text-sm opacity-80 max-w-md">
            {slide.desc}
          </p>

          <button
            onClick={() => navigate(slide.route)}
            className="w-fit border border-white px-6 py-2 rounded-full hover:bg-white hover:text-black transition">
            Explore {slide.tag}
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-[420px]">

          {/* DOTS ABOVE IMAGE */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 z-10">
            {sliderData.map((_, i) => (
              <span
                key={i}
                onClick={() => setIndex(i)}
                className={`w-3 h-3 rounded-full cursor-pointer transition ${
                  index === i
                    ? "bg-[#9F051C]"
                    : "bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>

          <img
            src={slide.image}
            alt={slide.tag}
            className="w-full h-full object-cover"
          />

          <button
            onClick={() => navigate(slide.route)}
            className="absolute top-6 right-6 border border-white text-white px-5 py-2 rounded-full hover:bg-white hover:text-black transition"
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;