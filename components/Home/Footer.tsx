import React from "react"
import Image from "next/image"

const Footer = () => {
  return (
    <div className="pt-16 pb-16 bg-gray-950">
        <div className="w-[80%] mx-auto items-center grid-cols-1 sm:grid-cols-2 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* part 1st */}
            <div>
                <div className="text-white fort-bold text-3xl">VELMARK SOLUTION LIMITED PARTNERSHIP</div>
                <p className="mt-5 fort-semibold text-gray-300 text-sm">
                    ห้างหุ้นส่วนจำกัด เวลมาร์ค โซลูชั่น

                    8/209 ซอยพหลโยธิน 73 ถนนพหลโยธิน แขวงสนามบิน 
                    เขตดอนเมือง กรุงเทพฯ 10210
                </p>

                {/* social link */}
                <div className="flex items-center text-white space-x-4 mt-6">
                    <a href="https://www.facebook.com/share/1bxLB3KVrT/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">
                        <div className="flex items-center justify-center rounded-full">
                            <img className="w-8 h-8" src="/facebook.png" alt="facebook" width={8} height={8} />
                        </div>
                    </a>
                    <a href="https://line.me/R/ti/p/@239kdkwv" target="_blank" rel="noopener noreferrer">
                        <div className="w-8 h-8 flex items-center justify-center rounded-full">
                            <Image className="w-8 h-8" src="/line.png" alt="line" width={8} height={8} />
                        </div>
                    </a>
                </div>
            </div>

            {/* part 2st */}
            <div className="space-y-5">
                <h1 className="text-lg text-white fort-bold">Get in touch</h1>
                <div className="mt-6">
                    <h1 className="text-sm text-white">Our Mobile Number</h1>
                    <h1 className="text-base fort-bold text-white mt-1">092-280-9879</h1>
                </div>

                <div className="mt-6">
                    <h1 className="text-sm text-white">Our Address</h1>
                    <h1 className="text-base fort-bold text-white mt-1">velmark.solution@gmail.com</h1>
                </div>
            </div>
        </div>
    </div>
  )
}
export default Footer