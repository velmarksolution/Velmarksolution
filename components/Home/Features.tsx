import React from "react";

const Features = () => {
  return (
    <div className="relative w-full h-screen flex items-center justify-center ">
      <div className="relative z-10 w-[90%] md:w-[80%] mx-auto flex flex-col lg:flex-row items-start justify-between gap-10">
        
        {/* ซ้าย: กล่องข้อความ */}
        <div className="flex flex-col space-y-16 max-w-xl ">
          {/* กล่องบน */}
          <div className="text-left">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-black leading-[2.5rem] md:leading-[3.5rem] mb-4">
              UV 400 blocks 100% of UV rays.
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-black">
              เทคโนโลยีการจัดเรียงอนุภาคเซรามิคระดับนาโน
              ทำให้ฟิล์มมีประสิทธิภาพสูงสุดในการลดความร้อนและสะท้อนรังสีอุลตร้าไวโอเลต
              (UV) ในช่วงที่กว้างกว่าฟิล์มทั่วไป สามารถป้องกันรังสี UVA และ UVB ซึ่งเป็น
              สาเหตุของมะเร็งผิวหนังและริ้วรอยก่อนวัยช่วยปกป้องดวงตาจากดวงอาทิตย์ซึ่ง
              เป็นเหตุของอาการตาบ้าและจอประสทดตาเสื่อมช่วยลดอาการเคืองตา ตาล้าและ
              ตาพร่ามัวขณะขับรถ
            </p>
          </div>

          {/* กล่องล่าง */}
          <div className="text-left ">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-black leading-[2.5rem] md:leading-[3.5rem] mb-4">
              Nanotechnology
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-black ">• ไม่มีส่วนผสมของโลหะ</p>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-black ">• ป้องกันความร้อนได้สูงมาก</p>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-black ">• เนื้อฟิล์มีความคงทน</p>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-black ">• ไม่รบกวนสัญญาณอิเล็กทรอนิกส์</p>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-black ">• ไม่ลดทอนวิสัยในการมอง</p>
          </div>
        </div>

        {/* ขวา: รูปภาพแนวตั้ง */}
        <div className="w-full lg:w-[900px] h-[500px] overflow-hidden rounded-lg shadow-lg items-center hidden lg:block">
          <img
            src="/IMG_0874.jpeg"
            alt="car"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Features;
