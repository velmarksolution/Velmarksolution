import React from "react";

const Structure = () => {
  return (
    <div className="relative w-full h-screen flex justify-center flex-col bg-black bg2_clip">
      <div className="w-[90%] md:w-[80%] mx-auto flex flex-col gap-8 ">
        
        {/*LAYER FILM */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* ข้อความบน */}
          <div className="text-left max-w-xl">
            <h1 className="text-white text-3xl md:text-4xl font-bold mb-6">LAYER FILM</h1>
            <ul className="space-y-2">
              <li className="text-gray-300 text-lg md:text-xl">• Silicone Release Film (ชั้นล่างสุด)</li>
              <li className="text-gray-300 text-lg md:text-xl">• UV-Cut PSA</li>
              <li className="text-gray-300 text-lg md:text-xl">• Sputter Film</li>
              <li className="text-gray-300 text-lg md:text-xl">• Adhesive</li>
              <li className="text-gray-300 text-lg md:text-xl">• Optical Grade PET Film</li>
              <li className="text-gray-300 text-lg md:text-xl">• Clear Hard-Coating (ชั้นบนสุด)</li>
            </ul>
          </div>

          {/* รูป Layer Film */}
          <div className="flex-1 flex justify-center md:justify-end">
            <img
              src="/IMG_0721.PNG"
              alt="Layer Film"
              className="w-[300px] md:w-[350px] hidden lg:block"
            />
          </div>
        </div>

        {/* 🔹 SECTION 2: INTERNAL STRUCTURE */}
        <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-10">
          {/* ข้อความล่าง */}
          <div className="flex-1">
            <h1 className="text-white text-3xl md:text-4xl font-bold mb-6">Internal Structure</h1>
            <ul className="space-y-2">
              <li className="text-gray-300 text-lg md:text-xl">• Multilayer Optical Film (MOF) 200+ Layers</li>
              <li className="text-gray-300 text-lg md:text-xl">• PSA Adhesive</li>
              <li className="text-gray-300 text-lg md:text-xl">• Liner</li>
              <li className="text-gray-300 text-lg md:text-xl">• Hard Coat (ทั้งสองด้านของฟิล์ม)</li>
            </ul>
          </div>

          {/* รูป  Structure */}
          <div className="flex-1 flex justify-center md:justify-start">
            <img
              src="/structure.png"
              alt="Internal Structure"
              className="w-[300px] md:w-[350px] rounded-xl hidden lg:block"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Structure;
