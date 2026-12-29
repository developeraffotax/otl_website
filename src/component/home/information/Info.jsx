import React from "react";
import Cards from "./Card/Cards";

const Info = () => {
  return (
    <section className="w-full px-4 md:px-16 xl:px-44 py-10 md:py-12 z-50 bg-linear-to-r from-blue-50 via-blue-50 to-white items-center justify-evenly">
      <div className="max-w-5xl mx-auto md:px-4">
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            For More Information
          </h2>
          <p className="text-gray-600">Speak To Our Friendly Team</p>
        </div>
        <Cards />
      </div>
    </section>
  );
};

export default Info;
