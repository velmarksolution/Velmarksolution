import React from "react"
import Image from "next/image"

const Hero = () => {
  return (
    <div className="relative w-full h-screen flex justify-center flex-col bg-black bg1_clip">
      <div className="w-[90%] md:w-[80%] mx-auto flex items-center gap-10 ">
        {/* text */}
        <div className="text-left max-w-xl ">
          <h1 className="text-3xl md:text-4xl text-white lg:text-5xl font-bold leading-[2.5rem] md:leading-[3.5rem] mb-4">
            VELMARK<br />
            PROTECTION FILM
          </h1>

          <p className="text-xl font-medium text-white mb-2">
            Innovative Nano Ceramic UV Technology
          </p>
          <p className="text-xs sm:text-sm md:text-base font-medium text-gray-300 ">
            ฟิล์มคุณภาพสูง ผลิตด้วยเทคโนโลยีล่าสุด ลิขสิทธิ์เฉพาะของแบรนด์
            โดยใช้อณูพิเศษของนาโนเซรามิกมาสร้างชั้นฟิล์ม ทำให้ฟิล์มมีประสิทธิภาพในการลดความร้อน
            และไม่รบกวนสัญญาณอิเล็กทรอนิกส์ทุกประเภท เช่น สัญญาณ GPS , WIFI , RFID
            จาก Easy Pass และ M Pass เป็นต้น.
          </p>
        </div>

        {/* Image */}
        <div className=" relative w-full h-screen bg-black overflow-hidden hidden lg:block">
          {/*อยู่ขอบขวาเกินนิดหน่อย */}
          <img
            src="/IMG_0873.jpeg"
            alt="top"
            className="absolute top-[10%] right-[-60px] w-[300px] h-[300px] rounded-full border-8 border-gray-700 object-cover shadow-lg"
          />

          {/* ซ้ายแบบอยู่ในจอ */}
          <img
            src="/IMG_0690.jpg"
            alt="bottom"
            className="absolute top-[40%] right-[20px] w-[350px] h-[350px] rounded-full border-8 border-gray-700 object-cover shadow-lg"
          />

          {/* อยู่บนซ้ายของวงล่าง */}
          <img
            src="/IMG_0875.jpeg"
            alt="overlay"
            className="absolute top-[28%] right-[260px] w-[180px] h-[180px] rounded-full border-8 border-gray-700 object-cover shadow-lg"
          />
        </div>



      </div>
    </div>
  )
}

export default Hero
