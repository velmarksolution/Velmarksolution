import React from "react"
import Image from "next/image"

const About = () => {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center bg-black text-white px-4 pt-32 sm:pt-40 md:pt-48">
      <div className="w-full max-w-4xl"> 
        {/* Header กลางบน */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-wide sm:tracking-widest leading-tight">
            VELMARK SOLUTION
          </h1>
          <h2 className="text-base sm:text-lg md:text-xl tracking-wide sm:tracking-widest mt-2">
            PROTECTION FILM
          </h2>
        </div>

        {/* รองหัวข้อ */}
        <div className="text-center mt-8 sm:mt-16 mb-8 sm:mb-12">
          <h3 className="text-lg sm:text-xl md:text-2xl font-semibold leading-relaxed">
            มาตรฐานและการรับรองคุณภาพ
          </h3>
        </div>

        {/* Grid ของไอคอน + คำอธิบาย */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 max-w-6xl mx-auto">
          {/* SGS */}
          <div className="flex flex-col items-center text-center bg-gray-900 bg-opacity-30 p-4 sm:p-6 rounded-lg">
            <Image 
              src="/IMG_0845.PNG" 
              alt="SGS" 
              width={60} height={24}
              className="w-16 sm:w-20 h-auto mb-3 sm:mb-4 object-contain" 
            />
            <p className="font-bold text-base sm:text-lg mb-2">SGS Certified</p>
            <p className="text-sm sm:text-base leading-relaxed text-gray-300">
              ผ่านการทดสอบด้านคุณภาพ ประสิทธิภาพ และความทนทาน โดย SGS ซึ่งเป็นองค์กรตรวจสอบและรับรองมาตรฐานระดับสากล
            </p>
          </div>

          {/* ISO */}
          <div className="flex flex-col items-center text-center bg-gray-900 bg-opacity-30 p-4 sm:p-6 rounded-lg">
            <Image 
              src="/IMG_0844.PNG" 
              alt="ISO" 
              width={60} height={24}
              className="w-16 sm:w-20 h-auto mb-3 sm:mb-4 object-contain" 
            />
            <p className="font-bold text-base sm:text-lg mb-2">ISO 9001:2008 Certified</p>
            <p className="text-sm sm:text-base leading-relaxed text-gray-300">
              ได้รับการรับรองมาตรฐาน ISO 9001:2008 สำหรับอุตสาหกรรมแผ่นฟิล์มป้องกันแสง พร้อมประเมินการรับรองคุณภาพ
            </p>
          </div>

          {/* IWFA */}
          <div className="flex flex-col items-center text-center bg-gray-900 bg-opacity-30 p-4 sm:p-6 rounded-lg">
            <Image 
              src="/IWFA.jpg" 
              alt="IWFA" 
              width={60} height={24}
              className="w-16 sm:w-20 h-auto mb-3 sm:mb-4 object-contain" 
            />
            <p className="font-bold text-base sm:text-lg mb-2">IWFA Member</p>
            <p className="text-sm sm:text-base leading-relaxed text-gray-300">
              เป็นสมาชิกที่ได้รับการรับรองของสมาคมฟิล์มกรองแสงระดับนานาชาติ (International Window Film Association)
            </p>
          </div>

          {/* RFID */}
          <div className="flex flex-col items-center text-center bg-gray-900 bg-opacity-30 p-4 sm:p-6 rounded-lg">
            <Image 
              src="/EP.png" 
              alt="RFID" 
              width={60} height={24}
              className="w-16 sm:w-20 h-auto mb-3 sm:mb-4 object-contain" 
            />
            <p className="font-bold text-base sm:text-lg mb-2">RFID</p>
            <p className="text-sm sm:text-base leading-relaxed text-gray-300">
              ไม่รบกวนสัญญาณ RFID สำหรับ M Pass และ Easy pass
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About