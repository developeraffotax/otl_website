import React from "react";
import Image from "next/image";

const Card = ({ card }) => {
  // Destructure from 'card' prop
  const { img, heading, description } = card;

  return (
    <div className="bg-custom-bg border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center h-full">
      {/* Image */}
      <div className="mb-4 overflow-hidden rounded-xl w-16 lg:w-1/3 h-auto flex ">
        <Image src={img} alt="" className="object-cover w-full h-auto" />
      </div>

      {/* Content */}
      <div className="flex-grow w-full">
        <h3 className="text-lg font-bold text-white mb-2">{heading}</h3>
        <p className="text-white text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default Card;
