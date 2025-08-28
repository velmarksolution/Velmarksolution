import React from "react";
import Image from "next/image";

const Features = () => {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center py-8 lg:py-0">
      <div className="relative z-10 w-[95%] md:w-[90%] lg:w-[80%] mx-auto flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-10">
        
        {/* ซ้าย: กล่องข้อความ */}
        <div className="flex flex-col space-y-8 lg:space-y-16 max-w-xl w-full lg:w-auto">
          {/* กล่องบน */}
          <div className="text-left">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-black leading-tight sm:leading-[2.5rem] md:leading-[3.5rem] mb-4">
              UV 400 blocks 100% of UV rays.
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-medium text-black leading-relaxed">
              เทคโนโลยีการจัดเรียงอนุภาคเซรามิคระดับนาโน
              ทำให้ฟิล์มมีประสิทธิภาพสูงสุดในการลดความร้อนและสะท้อนรังสีอุลตร้าไวโอเลต
              (UV) ในช่วงที่กว้างกว่าฟิล์มทั่วไป สามารถป้องกันรังสี UVA และ UVB ซึ่งเป็น
              สาเหตุของมะเร็งผิวหนังและริ้วรอยก่อนวัยช่วยปกป้องดวงตาจากดวงอาทิตย์ซึ่ง
              เป็นเหตุของอาการตาบ้าและจอประสาทตาเสื่อมช่วยลดอาการเคืองตา ตาล้าและ
              ตาพร่ามัวขณะขับรถ
            </p>
          </div>

          {/* กล่องล่าง */}
          <div className="text-left">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-black leading-tight sm:leading-[2.5rem] md:leading-[3.5rem] mb-4">
              Nanotechnology
            </h1>
            <div className="space-y-2">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-medium text-black">• ไม่มีส่วนผสมของโลหะ</p>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-medium text-black">• ป้องกันความร้อนได้สูงมาก</p>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-medium text-black">• เนื้อฟิล์มีความคงทน</p>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-medium text-black">• ไม่รบกวนสัญญาณอิเล็กทรอนิกส์</p>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-medium text-black">• ไม่ลดทอนวิสัยในการมอง</p>
            </div>
          </div>
        </div>

        {/* ขวา: รูปภาพ - แสดงในทุกขนาดหน้าจอ */}
        <div className="w-full lg:w-[900px] h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden rounded-lg shadow-lg">
          <Image
            src="/IMG_0874.jpeg"
            alt="car"
            width={900} height={300}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Features;