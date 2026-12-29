import React from "react";
import ContactUsBtn from "@/component/shared/button/ContactUsBtn";

const Hero = ({ data }) => {
  return (
    <div className="relative bg-linear-to-r from-blue-50 via-blue-50 to-transparent px-4 md:px-16 xl:px-44 py-8 md:py-16 overflow-hidden">
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
        {/* left text: w-full keeps it inside the screen when the row stacks on phones */}
        <div className="w-full lg:flex-1 max-w-xl">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight mb-4 md:mb-6 text-custom-text text-center md:text-start">
            {data.title}
          </h1>

          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
            {data.paragraph1}
          </p>

          {data.paragraph2 && (
            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
              {data.paragraph2}
            </p>
          )}

          {data.pointers && data.pointers.length > 0 && (
            <ul className="text-gray-600 text-sm md:text-base leading-relaxed mb-8 space-y-2">
              {data.pointers.map((pointer, index) => (
                <li key={index} className="flex items-start gap-2">
                  <img
                    src={pointer.img?.src || pointer.img}
                    alt=""
                    className="w-5 h-5 mt-0.5 shrink-0"
                  />
                  <span>{pointer.point}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-2 flex justify-center md:justify-start">
            <ContactUsBtn />
          </div>
        </div>

        {/* image */}
        <div className="w-full lg:flex-1 max-w-md lg:max-w-lg">
          <img
            src={data.image.src}
            width={data.image.width}
            height={data.image.height}
            alt=""
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
