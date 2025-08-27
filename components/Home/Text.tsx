import React from "react";
import Image from "next/image";

const Data = () => {
  return (
    <div className="relative w-full min-h-screen flex justify-center items-center bg-black">
      <div className="w-[90%] md:w-[80%] mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
        
        {/* box Text */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <p className="text-gray-300 text-lg md:text-xl">• กรองแสง ปกป้องอความร้อน</p>
          <p className="text-gray-300 text-lg md:text-xl">• ลดแสงจ้า ถนอมสายตา</p>
          <p className="text-gray-300 text-lg md:text-xl">• ป้องกันรังสี UV ให้ความเป็นส่วนตัว</p>
          <p className="text-gray-300 text-lg md:text-xl">• สัญญาณ wifi ไม่ถูกลดทอน</p>
          <p className="text-gray-300 text-lg md:text-xl">• ลดความร้อน</p>
          <p className="text-gray-300 text-lg md:text-xl">• เพิ่มความเป็นส่วนตัว</p>
          <p className="text-gray-300 text-lg md:text-xl">• ไม่มีขั้นต่ำ</p>
          <p className="text-gray-300 text-lg md:text-xl">• รับประกัน 8 ปี</p>
        </div>

        {/* box Grid icon */}
        <div className="w-full md:w-1/2 grid grid-cols-2 sm:grid-cols-3 gap-6 justify-items-center">
          <Image src={"/IMG_0845.PNG"} alt="car" className="w-18 sm:w-24 h-auto object-contain" width={180} height={24}/>
          <Image src={"/IMG_0844.PNG"} alt="car" className="w-18 sm:w-24 h-auto object-contain" width={180} height={24}/>
          <Image src={"/IWFA.jpg"} alt="car" className="w-18 sm:w-24 h-auto object-contain" width={180} height={24}/>
          <Image src={"/IMG_7535.JPG"} alt="car" className="w-18 sm:w-24 h-auto object-contain" width={180} height={24}/>
          <Image src={"/EP.png"} alt="car" className="w-18 sm:w-20 h-auto object-contain" width={180} height={24}/>
          <Image src={"/IMG_0883.PNG"} alt="car" className="w-18 sm:w-24 h-auto object-contain" width={180} height={24}/>
          <Image src={"/IMG_0884.PNG"} alt="car" className="w-18 sm:w-24 h-auto object-contain" width={180} height={24}/>
          <Image src={"/IMG_1730.PNG"} alt="car" className="w-18 sm:w-24 h-auto object-contain" width={180} height={24}/>
        </div>
      </div>
    </div>
  )
}
export default Data
