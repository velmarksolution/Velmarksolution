import React from "react"
import Image from "next/image";

const Hero = () => {
  return (
    <div className="relative w-full min-h-screen flex justify-center items-center bg-black bg1_clip py-8">
      <div className="w-[90%] md:w-[85%] lg:w-[80%] mx-auto">
        
        {/* Desktop Layout */}
        <div className="hidden lg:flex items-center gap-10">
          {/* Text Section */}
          <div className="text-left max-w-xl flex-shrink-0">
            <h1 className="text-5xl text-white font-bold leading-[3.5rem] mb-4">
              VELMARK<br />
            </h1>
            <h1 className="text-4xl text-white font-bold leading-[3.5rem] mb-4">
              PROTECTION FILM
            </h1>

            <p className="text-xl font-medium text-white mb-2">
              Innovative Nano Ceramic UV Technology
            </p>
            <p className="text-base font-medium text-gray-300">
              ฟิล์มคุณภาพสูง ผลิตด้วยเทคโนโลยีล่าสุด ลิขสิทธิ์เฉพาะของแบรนด์
              โดยใช้อณูพิเศษของนาโนเซรามิกมาสร้างชั้นฟิล์ม ทำให้ฟิล์มมีประสิทธิภาพในการลดความร้อน
              และไม่รบกวนสัญญาณอิเล็กทรอนิกส์ทุกประเภท เช่น สัญญาณ GPS , WIFI , RFID
              จาก Easy Pass และ M Pass เป็นต้น.
            </p>
          </div>

          {/* Image Section - Desktop */}
          <div className="relative flex-1 h-[600px] overflow-hidden">
            <Image
              src="/IMG_0873.jpeg"
              alt="top"
              width={600} height={24}
              className="absolute top-[10%] right-[-60px] w-[300px] h-[300px] rounded-full border-8 border-gray-700 object-cover shadow-lg"
            />
            <Image
              src="/IMG_0690.jpg"
              alt="bottom"
              width={600} height={24}
              className="absolute top-[40%] right-[20px] w-[350px] h-[350px] rounded-full border-8 border-gray-700 object-cover shadow-lg"
            />
            <Image
              src="/IMG_0875.jpeg"
              alt="overlay"
              width={600} height={24}
              className="absolute top-[28%] right-[260px] w-[180px] h-[180px] rounded-full border-8 border-gray-700 object-cover shadow-lg"
            />
          </div>
        </div>

        {/* Mobile & Tablet Layout */}
        <div className="lg:hidden">
          {/* Text Section - Mobile */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl text-white font-bold leading-[2.5rem] md:leading-[3.5rem] mb-4">
              VELMARK<br />
            </h1>
            <h1 className="text-2xl md:text-3xl text-white font-bold leading-[2.5rem] md:leading-[3.5rem] mb-4">
              PROTECTION FILM
            </h1>

            <p className="text-lg md:text-xl font-medium text-white mb-2">
              Innovative Nano Ceramic UV Technology
            </p>
            <p className="text-sm md:text-base font-medium text-gray-300 px-4">
              ฟิล์มคุณภาพสูง ผลิตด้วยเทคโนโลยีล่าสุด ลิขสิทธิ์เฉพาะของแบรนด์
              โดยใช้อณูพิเศษของนาโนเซรามิกมาสร้างชั้นฟิล์ม ทำให้ฟิล์มมีประสิทธิภาพในการลดความร้อน
              และไม่รบกวนสัญญาณอิเล็กทรอนิกส์ทุกประเภท เช่น สัญญาณ GPS , WIFI , RFID
              จาก Easy Pass และ M Pass เป็นต้น.
            </p>
          </div>

          {/* Image Section - Mobile */}
          <div className="relative h-[400px] md:h-[500px] overflow-hidden">
            {/* Main center image */}
            <Image
              src="/IMG_0690.jpg"
              alt="main"
              fill
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] md:w-[300px] md:h-[300px] rounded-full border-6 md:border-8 border-gray-700 object-cover shadow-lg z-10"
            />
            
            {/* Top right image */}
            <Image
              src="/IMG_0873.jpeg"
              alt="top"
              fill
              className="absolute top-[5%] right-[-30px] md:right-[-20px] w-[140px] h-[140px] md:w-[180px] md:h-[180px] rounded-full border-4 md:border-6 border-gray-700 object-cover shadow-lg opacity-90"
            />
            
            {/* Bottom left image */}
            <Image
              src="/IMG_0875.jpeg"
              alt="bottom"
              fill
              className="absolute bottom-[5%] left-[-30px] md:left-[-20px] w-[140px] h-[140px] md:w-[180px] md:h-[180px] rounded-full border-4 md:border-6 border-gray-700 object-cover shadow-lg opacity-90"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero