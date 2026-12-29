import React from "react";
import circleSolid from "@/assets/home/pricing/circleSolid.svg";

function HighlightsList({ highlights }) {
  return (
    <ul className="flex flex-col md:flex-row justify-evenly w-fit md:w-3/4 my-4 md:my-6 gap-3 md:gap-4">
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
