import Image from "next/image";
import curve from "@/assets/home/hero/curveLine.svg";
import Cards from "./subcompo/Cards";

const OurTeam = () => {
  return (
    <section className="w-full bg-linear-to-r from-blue-50 via-blue-50 to-white px-4 md:px-16 xl:px-44 pt-10 pb-4 md:pt-14 md:pb-6">
      <div className="mb-8 md:mb-10 flex w-full flex-col items-center justify-center">
        <h2 className="section-title text-custom-bg text-center">Meet Our Team</h2>
        <Image src={curve} alt="" className="mt-2 h-auto w-44 md:w-60" />
      </div>
      <Cards />
    </section>
  );
};

export default OurTeam;
