import React from "react";
import circleSolid from "@/assets/home/pricing/circleSolid.svg";

function HighlightsList({ highlights }) {
  return (
    <ul className="flex flex-col md:flex-row md:flex-wrap justify-center w-fit mt-4 mb-8 md:mb-10 gap-3 md:gap-x-10">
      {highlights.map((highlight, index) => (
        <li key={index} className="flex flex-row items-center gap-2">
          <img src={circleSolid.src} width={circleSolid.width} height={circleSolid.height} alt="" className="shrink-0" />
          {highlight}
        </li>
      ))}
    </ul>
  );
}

export default HighlightsList;
