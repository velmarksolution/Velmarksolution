import React from "react";
import Image from "next/image";

const C_series = () => {
  const specs = [
    {
      model: 'VM-C10',
      thickness: '2 mil',
      vlt: '7%',
      uv: '99%',
      irr: '88%',
      shgc: '0.35',
      tser: '85%',
      color: '#121414',
      textColor: 'text-white'
    },
    {
      model: 'VM-C20',
      thickness: '2 mil',
      vlt: '18%',
      uv: '99%',
      irr: '87%',
      shgc: '0.36',
      tser: '76%',
      color: '#1f2626',
      textColor: 'text-white'
    },
    {
      model: 'VM-C40',
      thickness: '2 mil',
      vlt: '37%',
      uv: '99%',
      irr: '83%',
      shgc: '0.42',
      tser: '72%',
      color: '#5d6666',
      textColor: 'text-white'
    },
    {
      model: 'VM-C70',
      thickness: '2 mil',
      vlt: '62%',
      uv: '99%',
      irr: '83%',
      shgc: '0.45',
      tser: '60%',
      color: '#8a9b9b',
      textColor: 'text-white'
    }
  ];

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Car Image */}
      <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 z-10">
        <div className="relative w-[600px] lg:w-[800px] xl:w-[900px] h-[400px]">
          <Image
            src="/IMG_0875.jpeg"
            alt="S-Class Mercedes"
            fill
            className="object-contain opacity-80"
            priority
          />
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 z-20">
        <div className="flex flex-col items-start">
          {/* Title */}
          <div className="mb-8">
            <h1 className="text-white text-4xl lg:text-6xl xl:text-7xl font-bold">
              C-Class
            </h1>
          </div>

          {/* Content Container - Left Aligned */}
          <div className="flex flex-row gap-8 lg:gap-12 justify-star">
            {/* Model Boxes */}
            <div className="flex flex-col space-y-12">
              {specs.map((spec, idx) => (
                <div 
                  key={idx} 
                  className={`w-full lg:w-[280px] xl:w-[320px] h-32 lg:h-36 ${spec.color} rounded-lg shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-xl`}
                  style={{ background: spec.color }}
                >
                  <p className={`${spec.textColor} text-xl lg:text-2xl font-bold tracking-wide drop-shadow-lg`}>
                    {spec.model}
                  </p>
                </div>
              ))}
            </div>

            {/* Specifications */}
            <div className="flex flex-col space-y-7 gap-5">
              {specs.map((spec, i) => (
                <div key={i} className="h-32 lg:h-36 flex flex-col justify-center">
                  <ul className="text-gray-300 text-sm lg:text-base space-y-1 leading-relaxed">
                    <li className="flex items-center">
                      <span className="text-gray-400 mr-2">•</span>
                      <span>ความหนา {spec.thickness}</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-gray-400 mr-2">•</span>
                      <span>แสงส่องผ่าน (VLT): <span className="text-white font-semibold">{spec.vlt}</span></span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-gray-400 mr-2">•</span>
                      <span>ป้องกันแสง UV: <span className="text-white font-semibold">{spec.uv}</span></span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-gray-400 mr-2">•</span>
                      <span>ป้องกันอินฟาเรด (IRR): <span className="text-white font-semibold">{spec.irr}</span></span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-gray-400 mr-2">•</span>
                      <span>ค่า SHGC: <span className="text-white font-semibold">{spec.shgc}</span></span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-gray-400 mr-2">•</span>
                      <span>ลดความร้อนจากแสงแดด(TSER): <span className="text-white font-semibold">{spec.tser}</span></span>
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default C_series;