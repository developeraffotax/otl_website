import benefit from "@/assets/pricing/benefit.svg";
import Image from "next/image";
import Cards from "./subComp/Cards";

const Benefit = () => {
  return (
    <div className="w-full px-4 md:px-16 xl:px-44 py-10 md:py-18 xl:pb-36 z-50 bg-linear-to-r from-blue-50 via-blue-50 to-white items-center justify-evenly gap-6 flex flex-col lg:flex-row">
      <div className="w-full md:w-2/3 lg:w-1/3 text-center md:text-start">
        <h2 className="text-3xl md:text-4xl lg:text-6xl mb-4 md:mb-6">
          What <span className="text-custom-text font-bold">Benefits</span> Will
          You Get
        </h2>
        <Cards />
      </div>
      <Image src={benefit} alt="" className="w-full max-w-sm h-auto lg:w-auto lg:max-w-full" />
    </div>
  );
};

export default Benefit;
