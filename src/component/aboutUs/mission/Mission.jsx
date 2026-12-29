import React from "react";
import mission from "@/assets/aboutUs/mission.svg";
import Image from "next/image";

const Mission = () => {
  return (
    <div className="flex flex-col md:flex-row relative bg-linear-to-r from-blue-50 via-blue-50 to-transparent px-4 md:px-16 xl:px-44 py-8 md:py-10 overflow-hidden items-center md:justify-between gap-6 md:gap-8 lg:gap-12">
      <div className="relative flex flex-col w-full md:flex-1 md:min-w-0 2xl:max-w-3xl justify-center">
        <h2 className="section-title text-custom-bg mb-3 md:mb-4">Our Mission</h2>
        <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
          We exist to take the “ugh” out of your books. Our UK-based crew pairs
          friendly humans with the smartest cloud tech—Xero, QuickBooks and a
          few secret shortcuts—to give you spot-on numbers, bank-level security
          and next-step advice in plain English. From first invoice to year-end
          close, we’re the extra teammate who keeps everything tidy, timely and
          ready for growth.
        </p>
      </div>
      <Image src={mission} alt="" className="w-full max-w-md h-auto md:w-[44%] md:max-w-[30rem] 2xl:max-w-[34rem] shrink-0" />
    </div>
  );
};

export default Mission;
