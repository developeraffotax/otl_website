import React from "react";

const Card = ({ specifications, description }) => {
  return (
    // Three across on every screen size, so the padding and type shrink on phones.
    <div className="bg-custom-bg rounded-lg h-full text-center px-2 py-4 sm:p-6 sm:pt-4 text-white shadow-md overflow-hidden w-full max-w-sm">
      <p className="text-2xl sm:text-3xl md:text-5xl font-bold">{specifications}</p>
      <p className="text-xs sm:text-base leading-snug mt-1 sm:mt-0">{description}</p>
    </div>
  );
};

export default Card;
