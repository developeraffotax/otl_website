import Sections from "./Section/Sections";
import React from "react";

const HowItWork = ({ data }) => {
  if (!data || data.length === 0) return null;

  const { heading, description, sections } = data[0];

  return (
    <section className="w-full px-4 md:px-16 xl:px-44 py-10 md:py-12 2xl:py-24 bg-linear-to-r from-blue-50 via-blue-50 to-white flex flex-col justify-center items-center gap-3">
      <div className="container mx-auto">
        {/* Heading */}
        <h2 className="section-title text-custom-bg text-center mb-4 md:mb-8">
          {heading}
        </h2>
        <p className="text-center">{description}</p>

        {/* Sections */}
        <Sections data={sections} />
      </div>
    </section>
  );
};

export default HowItWork;
