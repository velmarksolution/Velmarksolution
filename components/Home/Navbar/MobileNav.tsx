import Link from "next/link";
import { navLinks } from "@/constant/constant";
import { CgClose } from "react-icons/cg";
import React from "react";

type Props = {
  showNav: boolean;
  closeNav: () => void;
};

const MobileNav = ({closeNav,showNav}:Props) => {
  const navOpen = showNav ? "translate-x-0" : "translate-x-[-100%]";
  return (
    <div>
      {/* Overlay */}
      <div className={`fixed ${navOpen} inset-0 transform transition-all duration-500 z-[1002] bg-black opacity-70 w-full h-screen `}
      onClick={closeNav}></div>
      {/* Mobile Navbar */}
      <div className={`text-white ${navOpen} fixed justify-center flex flex-col h-full transform transition-all 
      duration-500 delay-300 w-[80%] sm:w-[60%] bg-black space-y-6 z-[1050]`} role="navigation" aria-label="Mobile navigation menu">
      {navLinks.map((link) => {
        return (
          <Link key={link.id} href={link.url}>
            <p className="text-white w-fit text-xl ml-12 border-b-[1.5px] border-white sm:text-[30px]">{link.label}</p>
          </Link>
        );
      })}
      {/* Close icon*/}
      <CgClose onClick={closeNav} 
      className="absolute top-5 right-5 sm:w-8 sm:h-8 w-6 h-6 cursor-pointer" />
      </div>
    </div>
  )
}
export default MobileNav