import React from "react";
import Image from "next/image";
import curve from "@/assets/home/hero/curveLine.svg";
import Cards from "./subcompo/Cards";

const OurTeam = () => {
  return (
    <div className="w-full px-4 md:px-16 xl:px-44 py-10 md:py-20 z-50 bg-linear-to-r from-blue-50 via-blue-50 to-white ">
      <div className="mb-8 md:mb-12 flex flex-col justify-center items-center w-full md:w-1/3">
        <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-gray-900 text-center">
          Meet Our Team
        </h2>
        <Image src={curve} alt="" className="mt-2 w-2/3 md:w-full h-auto" />
      </div>
      <Cards />
    </div>
  );
};

export default OurTeam;
