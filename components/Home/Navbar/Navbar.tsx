"use client";
import Link from "next/link"
import Image from "next/image";
import { navLinks } from "@/constant/constant";
import { HiBars3BottomRight } from "react-icons/hi2";
import { useEffect, useState } from "react";

type Props ={
    openNav: () => void;
}

const Navbar = ({openNav}:Props) => {

    const [navBg,setNavBg]=useState(false);

    useEffect(()=>{
        const handler =()=>{
            if(window.scrollY >= 90) setNavBg(true);
            else setNavBg(false);
        };

        window.addEventListener("scroll",handler);

        return () => {
            window.removeEventListener("scroll",handler);
        }
    },[])

  return (
    <div className={`transition-all ${
        navBg ? " bg-black shadow-md":'fixed' 
        } duration-200 h-[14vh] z-[100] fixed w-full bg-black pt-4`}>
        <div className="flex justify-between items-center h-full sm:w-[80%] w-[90%] mx-auto">
            {/* Logo*/}
            <div><Link href="/"><Image src="/IMG_0855.PNG" alt="Velmark Logo" width={100} height={50} priority /> </Link></div>
            {/* NavbarLink*/}
            <div className="hidden lg:flex items-center space-x-10">
                {navLinks.map((link) => {
                    return (
                        <Link 
                        href={link.url} 
                        key={link.id} 
                        className="text-white hover:text-gray-500 font-semibold transition-all duration-200"
                        >
                            <p className="text-xl">{link.label}</p>
                        </Link>
                    );
                })}
            </div>
            {/* Button*/}
            <div className="flex items-center space-x-4">
                <a href="/contact" className="rounded-md px-3.5 py-2 m-1 overflow-hidden relative group cursor-pointer border-2 font-medium border-white text-white">
                <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-rose-800 top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
                <span className="relative text-white transition duration-300 group-hover:text-white ease text-xl">Contact</span>
                </a>

                {/* Menu */}
                <HiBars3BottomRight onClick={openNav} 
                className="w-8 h-8 cursor-pointer text-white lg:hidden " 
                aria-label="Open mobile navigation"/>
            </div>
        </div>
    </div>
  )
}
export default Navbar