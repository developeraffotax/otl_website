import React from "react";

const Card = ({ specifications, description }) => {
  return (
    // Three across on every screen size, so the padding and type shrink on phones.
    <div className="bg-custom-bg rounded-xl h-full text-center px-2 py-4 sm:px-4 sm:py-5 text-white shadow-md overflow-hidden w-full">
      <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight whitespace-nowrap">{specifications}</p>
      <p className="text-xs sm:text-sm md:text-base leading-snug mt-1">{description}</p>
    </div>
  );
};

export default Card;
