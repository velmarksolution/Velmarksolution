import React from "react";
import Image from "next/image";

const Structure = () => {
  return (
    <div className="relative w-full min-h-screen flex justify-center flex-col bg-black bg2_clip py-8 md:py-16">
      <div className="w-[95%] md:w-[90%] lg:w-[80%] mx-auto flex flex-col gap-12 md:gap-16">
        
        {/* LAYER FILM SECTION */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-2 lg:gap-10 pt-40">
          {/* ข้อความ Layer Film */}
          <div className="w-full lg:flex-1 text-center lg:text-left">
            <h1 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6">
              LAYER FILM
            </h1>
            <ul className="space-y-2 md:space-y-3 text-center lg:text-left max-w-lg mx-auto lg:mx-0">
              <li className="text-gray-300 text-base md:text-lg lg:text-xl flex items-start justify-center lg:justify-start">
                <span className="mr-2">•</span>
                <span>Silicone Release Film (ชั้นล่างสุด)</span>
              </li>
              <li className="text-gray-300 text-base md:text-lg lg:text-xl flex items-start justify-center lg:justify-start">
                <span className="mr-2">•</span>
                <span>UV-Cut PSA</span>
              </li>
              <li className="text-gray-300 text-base md:text-lg lg:text-xl flex items-start justify-center lg:justify-start">
                <span className="mr-2">•</span>
                <span>Sputter Film</span>
              </li>
              <li className="text-gray-300 text-base md:text-lg lg:text-xl flex items-start justify-center lg:justify-start">
                <span className="mr-2">•</span>
                <span>Adhesive</span>
              </li>
              <li className="text-gray-300 text-base md:text-lg lg:text-xl flex items-start justify-center lg:justify-start">
                <span className="mr-2">•</span>
                <span>Optical Grade PET Film</span>
              </li>
              <li className="text-gray-300 text-base md:text-lg lg:text-xl flex items-start justify-center lg:justify-start">
                <span className="mr-2">•</span>
                <span>Clear Hard-Coating (ชั้นบนสุด)</span>
              </li>
            </ul>
          </div>

          {/* รูป Layer Film */}
          <div className="w-full lg:flex-1 flex justify-center lg:justify-end">
            <div className="w-full max-w-[280px] md:max-w-[320px] lg:max-w-[350px] aspect-auto">
              <Image
                src="/IMG_0721.PNG"
                alt="Layer Film Structure"
                width={280} height={320}
                className="w-full h-auto object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* INTERNAL STRUCTURE SECTION */}
        <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 lg:gap-10">
          {/* ข้อความ Internal Structure */}
          <div className="w-full lg:flex-1 text-center lg:text-left">
            <h1 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6">
              Internal Structure
            </h1>
            <ul className="space-y-2 md:space-y-3 text-center lg:text-left max-w-lg mx-auto lg:mx-0">
              <li className="text-gray-300 text-base md:text-lg lg:text-xl flex items-start justify-center lg:justify-start">
                <span className="mr-2">•</span>
                <span>Multilayer Optical Film (MOF) 200+ Layers</span>
              </li>
              <li className="text-gray-300 text-base md:text-lg lg:text-xl flex items-start justify-center lg:justify-start">
                <span className="mr-2">•</span>
                <span>PSA Adhesive</span>
              </li>
              <li className="text-gray-300 text-base md:text-lg lg:text-xl flex items-start justify-center lg:justify-start">
                <span className="mr-2">•</span>
                <span>Liner</span>
              </li>
              <li className="text-gray-300 text-base md:text-lg lg:text-xl flex items-start justify-center lg:justify-start">
                <span className="mr-2">•</span>
                <span>Hard Coat (ทั้งสองด้านของฟิล์ม)</span>
              </li>
            </ul>
          </div>

          {/* รูป Internal Structure */}
          <div className="w-full lg:flex-1 flex justify-center lg:justify-start">
            <div className="w-full max-w-[280px] md:max-w-[320px] lg:max-w-[350px] aspect-auto pt-20">
              <Image
                src="/St.png"
                alt="Internal Structure"
                width={280} height={320}
                className="w-full h-auto object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Structure;