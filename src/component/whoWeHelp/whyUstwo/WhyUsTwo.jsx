import React from "react";
import Image from "next/image";
import Points from "./pointers/Points";
const WhyUsTwo = ({ data }) => {
  if (!data || data.length === 0) return null;

  const section = data[0];

  return (
    <div className="w-full px-4 md:px-16 xl:px-44 py-8 md:py-12 bg-linear-to-r from-blue-50 via-blue-50 to-white flex flex-col-reverse lg:flex-row items-center justify-evenly gap-6 lg:gap-10">
      <Image src={section.img} alt="" className="w-full max-w-md h-auto lg:w-auto lg:max-w-full" />
      <div className="w-full lg:w-1/2 2xl:w-1/3 flex flex-col justify-center">
        <h2 className="text-2xl md:text-4xl font-semibold text-custom-bg">
          {section.heading}{" "}
          <span className="text-custom-text">{section.highlightedHeading}</span>{" "}
          {section.headingAfter}{" "}
        </h2>
        <div className="my-3">
          <p>{section.paragraph}</p>
          <p>{section.paragraphtwo}</p>
          <Points data={section.pointers} />
          <p> {section.paragraphThree} </p>
        </div>
      </div>
    </div>
  );
};

export default WhyUsTwo;
