import React from "react";
import Image from "next/image";
import curve from "@/assets/home/hero/curveLine.svg";
import Cards from "./subcompo/Cards";

const OurTeam = () => {
  return (
    <div className="w-full px-4 md:px-16 xl:px-44 py-12 md:py-16 z-50 bg-linear-to-r from-blue-50 via-blue-50 to-white ">
      <div className="mb-8 md:mb-12 flex flex-col justify-center items-center w-full">
        <h2 className="section-title text-custom-bg text-center">
          Meet Our Team
        </h2>
        <Image src={curve} alt="" className="mt-2 w-44 md:w-60 h-auto" />
      </div>
      <Cards />
    </div>
  );
};

export default OurTeam;
