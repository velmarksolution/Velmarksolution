import Image from "next/image";

const Bg  = () => {
  return (
    <div className="relative w-full min-h-screen flex bg-black overflow-hidden">
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/IMG_1709.jpg"
          alt="S-Class Mercedes"
          fill
          className="w-full h-full object-cover opacity-30 
                     sm:object-center md:object-center lg:object-center
                     object-center"
        />  
      </div>
      
      {/* Content Container - เพิ่มพื้นที่สำหรับเนื้อหา */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center 
                      px-4 sm:px-6 md:px-8 lg:px-12
                      py-8 sm:py-12 md:py-16">
        {/* เพิ่มเนื้อหาที่นี่ */}
        <div className="text-center text-white">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Service Feedback
          </h1>
          <p className="text-base sm:text-lg md:text-xl opacity-80 max-w-2xl">
            Experience luxury redefined
          </p>
        </div>
      </div>
    </div>
  )
}

export default Bg 