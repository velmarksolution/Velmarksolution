'use client'
import React, { useState, useEffect } from "react";
import Image from "next/image";

const Doc = () => {
  const [currentImage, setCurrentImage] = useState(0);
  
  const certificates = [
    { src: "/IMG_1376.jpg", alt: "VM-S Series Certificate" },
    { src: "/IMG_1377.jpg", alt: "VM-G Series Certificate" },
    { src: "/IMG_1378.jpg", alt: "VM-C Series Certificate" }
  ];

  // Auto slideshow effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % certificates.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [certificates.length]);

  return (
    <div className="relative w-full h-screen flex justify-center flex-col bg-black overflow-hidden">
      <div className="w-[90%] md:w-[80%] mx-auto flex items-center gap-10 z-20">
        {/* Text Content */}
        <div className="text-left max-w-xl">
          <p className="text-xl lg:text-2xl font-medium text-white mb-4">
            ใบรับรองคุณภาพฟิล์ม ทั้ง 3 รุ่น VM-S, G, C- SERIES
          </p>
          <p className="text-xs sm:text-sm md:text-base font-medium text-gray-300 leading-relaxed">
            ฟิล์มของเราได้รับการทดสอบและรับรองผลโดย คณะพลังงานสิ่งแวดล้อมและวัสดุ มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี
            ผ่านมาตรฐาน ISO 9050 และ ISO 15099 ซึ่งเป็นมาตรฐานสากลด้านประสิทธิภาพการป้องกันความร้อนและการถ่ายเทแสง
            ด้วยคุณสมบัติที่ได้รับการรับรองจากสถาบันที่น่าเชื่อถือ ฟิล์มของเราจึงมั่นใจได้ว่าให้ทั้งความสบาย ประหยัดพลังงาน และปกป้องคุณภาพชีวิตของคุณ
          </p>
          
          {/* Certificate Navigation Dots */}
          <div className="flex gap-2 mt-6">
            {certificates.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentImage === index ? 'bg-white' : 'bg-gray-500 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
          
          {/* Series Labels */}
          <div className="mt-4">
            <p className="text-sm text-gray-400">
              ปัจจุบันแสดง: <span className="text-white font-semibold">
                {currentImage === 0 ? 'VM-S Series' : 
                 currentImage === 1 ? 'VM-G Series' : 'VM-C Series'}
              </span>
            </p>
          </div>
        </div>

        {/* Certificate Images with Slideshow */}
        <div className="hidden md:block absolute left-[60%] -translate-x-1/2 top-1/2 -translate-y-1/2 z-10">
          <div className="relative w-[1000px] lg:w-[1200px] xl:w-[1400px] h-[800px] overflow-hidden rounded-lg shadow-2xl">
            {certificates.map((cert, index) => (
              <Image
                key={index}
                src={cert.src}
                alt={cert.alt}
                fill
                className={`object-contain transition-all duration-1000 ${
                  currentImage === index 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 translate-x-full absolute top-0 left-0'
                }`}
              />
            ))}
            
            {/* Manual Navigation Arrows */}
            <button
              onClick={() => setCurrentImage((prev) => prev === 0 ? certificates.length - 1 : prev - 1)}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button
              onClick={() => setCurrentImage((prev) => (prev + 1) % certificates.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Image Display */}
      <div className="md:hidden mt-8 px-4">
        <div className="relative">
          <Image
            src={certificates[currentImage].src}
            alt={certificates[currentImage].alt}
            height={800}
            width={600}
            priority
            className="w-full h-auto rounded-lg shadow-lg"
          />
          
          {/* Mobile Navigation */}
          <div className="flex justify-center gap-2 mt-4">
            {certificates.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentImage === index ? 'bg-white' : 'bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-40 z-0"></div>
    </div>
  );
};

export default Doc;