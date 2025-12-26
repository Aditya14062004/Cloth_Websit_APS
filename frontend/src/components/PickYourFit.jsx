import React from "react";
import { assets } from "../assets/assets";

const PickYourFit = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">

      {/* Heading */}
      <h2 className="text-4xl font-semibold text-gray-800 mb-20">
        Pick Your Fit
      </h2>

      {/* Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* FORMALS (Large Card) */}
        <div className="lg:col-span-2 bg-[#e6dfd6] rounded-2xl overflow-hidden h-[405px] w-[950px] flex items-center justify-center">
          <img
            src={assets.manFirst}
            alt="Formals"
            className="w-full h-full object-contain"
          />
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col gap-16 ml-45 h-[405px] w-[250px]">

          {/* CAPS */}
          <div className="bg-gray-200 rounded-2xl overflow-hidden flex items-center justify-center h-1/2">
            <img
              src={assets.capFirst}
              alt="Caps"
              className="w-full h-full object-contain"
            />
          </div>

          {/* SHOES */}
          <div className="bg-gray-200 rounded-2xl overflow-hidden flex items-center justify-center h-1/2">
            <img
              src={assets.shoeFirst}
              alt="Shoes"
              className="w-full h-full object-contain"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default PickYourFit;