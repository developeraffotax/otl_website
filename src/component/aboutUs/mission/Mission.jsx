import React from "react";
import mission from "@/assets/aboutUs/mission.svg";
import Image from "next/image";

const Mission = () => {
  return (
    <div className="flex flex-col lg:flex-row relative bg-linear-to-r from-blue-50 via-blue-50 to-transparent px-4 md:px-16 xl:px-44 py-8 md:py-12 overflow-hidden items-center justify-evenly gap-6 lg:gap-10">
      <div className="relative flex flex-col w-full xl:w-1/2 justify-center">
        <h2 className="text-2xl lg:text-3xl font-bold mb-3 md:mb-4">Our Mission</h2>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
          We exist to take the “ugh” out of your books. Our UK-based crew pairs
          friendly humans with the smartest cloud tech—Xero, QuickBooks and a
          few secret shortcuts—to give you spot-on numbers, bank-level security
          and next-step advice in plain English. From first invoice to year-end
          close, we’re the extra teammate who keeps everything tidy, timely and
          ready for growth.
        </p>
      </div>
      <Image src={mission} alt="" className="w-full max-w-md h-auto lg:w-auto lg:max-w-full" />
    </div>
  );
};

export default Mission;
