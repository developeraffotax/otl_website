"use client";

import React, { useState } from "react";
import Cards from "./card/Cards";

const Quiz = ({ data }) => {
  const [openIndex, setOpenIndex] = useState(0);

  if (!data || data.length === 0) return null;

  return (
    <section className="flex flex-col items-center px-4 md:px-16 xl:px-44 py-10 md:py-20 bg-linear-to-r from-blue-50 via-blue-50 to-white">
      {/* Header */}
      {/* Sized by its text, so it never wraps awkwardly or spills out of its border */}
      <h2 className="flex flex-wrap justify-center items-center gap-x-3 gap-y-2 p-3 mb-8 md:mb-10 border border-gray-400 shadow rounded-2xl text-lg sm:text-2xl md:text-3xl font-semibold text-gray-800">
        <span className="bg-custom-bg text-white px-4 md:px-5 py-2 rounded-lg">
          Frequently
        </span>
        <span className="pr-2">Asked Questions</span>
      </h2>

      {/* Accordion Items */}
      <Cards data={data} openIndex={openIndex} setOpenIndex={setOpenIndex} />
    </section>
  );
};

export default Quiz;
