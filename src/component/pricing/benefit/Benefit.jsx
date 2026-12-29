import benefit from "@/assets/pricing/benefit.svg";
import Image from "next/image";
import Cards from "./subComp/Cards";

const Benefit = () => {
  return (
    <div className="w-full px-4 md:px-16 xl:px-44 py-12 md:py-16 lg:py-20 z-50 bg-linear-to-r from-blue-50 via-blue-50 to-white items-center justify-between gap-8 lg:gap-12 flex flex-col lg:flex-row">
      <div className="w-full md:w-2/3 lg:w-5/12 text-center md:text-start">
        <h2 className="section-title text-custom-bg mb-5 md:mb-8">
          What <span className="text-custom-text">Benefits</span> Will
          You Get
        </h2>
        <Cards />
      </div>
      <Image src={benefit} alt="" className="w-full max-w-sm h-auto lg:w-auto lg:max-w-full" />
    </div>
  );
};

export default Benefit;
