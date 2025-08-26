import React from "react"

const Contact = () => {
  return (
    <div className="relative w-full h-screen flex justify-center flex-col bg-black bg1_clip">
      <div className="w-[90%] md:w-[80%] mx-auto flex flex-col md:flex-row items-center gap-10">
        <div>
          <img src="/map.jpg" alt="map" className="w-full max-w-[800px] h-auto rounded-md shadow-md"/>
        </div>
        <div>
        <h1 className="text-white font-bold text-3xl">VELMARK SOLUTION LIMITED PARTNERSHIP</h1>
          <p className="mt-5 fort-semibold text-gray-300 text-sm">
            ห้างหุ้นส่วนจำกัด เวลมาร์ค โซลูชั่น
            8/209 ซอยพหลโยธิน 73 ถนนพหลโยธิน แขวงสนามบิน 
            เขตดอนเมือง กรุงเทพฯ 10210
          </p>
          <p className="mt-5 fort-semibold text-gray-300 text-sm">Tel. 092-280-9879</p>
          <p className="mt-5 fort-semibold text-gray-300 text-sm">Email. velmark.solution@gmail.com</p>
        
           {/* social link */}
          <div className="flex items-center text-white space-x-4 mt-6">
            <a href="https://www.facebook.com/share/1bxLB3KVrT/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">
              <div className="  flex items-center justify-center rounded-full">
                <img className="w-12 h-12" src="/facebook.png" alt="facebook" />
              </div>
            </a>
            <a href="https://line.me/R/ti/p/@239kdkwv" target="_blank" rel="noopener noreferrer">
              <div className=" flex items-center justify-center rounded-full">
                <img className="w-12 h-12" src="/line.png" alt="facebook" />
              </div>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <div className=" bg-white flex items-center justify-center rounded-full">
                <img className="w-12 h-12" src="/mark.png" alt="facebook" />
              </div>
            </a>
          </div>

        </div>
      </div>
    </div>
  )
}
export default Contact