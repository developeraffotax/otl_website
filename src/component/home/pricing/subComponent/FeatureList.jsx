import React from "react";
import check from "@/assets/home/pricing/check.svg";

function FeatureList({ features }) {
  return (
    <ul className="w-full space-y-3 text-[15px] leading-snug text-gray-700">
      {features.map((feature, index) => (
        <li key={index} className="flex flex-row items-start gap-2.5">
          <img src={check.src} width={20} height={20} alt="" className="w-5 h-5 shrink-0" />
          <p className="text-start">{feature}</p>
        </li>
      ))}
    </ul>
  );
}

export default FeatureList;
