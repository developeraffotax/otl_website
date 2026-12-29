import aboutUsHero from "@/assets/aboutUs/aboutUsHeroImg.svg";
import Image from "next/image";
import StarO from "@/assets/aboutUs/abouthero/StarO.svg";
import StarB from "@/assets/aboutUs/abouthero/StarB.svg";
import Frame from "@/assets/aboutUs/abouthero/Frame.svg";
import Cards from "./subComp/Cards";

const Hero = () => {
  return (
    <div className="relative bg-linear-to-r from-blue-50 via-blue-50 to-transparent px-4 md:px-16 xl:px-44 pt-8 pb-8 md:pt-10 md:pb-10 overflow-hidden">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-6 md:gap-8 lg:gap-12">
        <div className="relative flex flex-col gap-5 md:gap-6 w-full lg:w-1/2 justify-center">
          <div className="flex flex-col">
            <Image src={StarO} alt="" className="mx-6" />
            <Image src={StarB} alt="" />
            <h1 className="page-title text-custom-bg mb-4">
              About Us
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              We plug your sales, bills and receipts into Xero or QuickBooks,
              hit save, and hand you tidy, up-to-the-minute numbers you can
              actually use. No more Sunday-night receipt hunts or HMRC
              headaches—just automated, compliant books and friendly advice when
              you need it. From start-ups to six-figure crews, we tailor every
              click so you stay in control and cash-confident. Cloud
              bookkeeping, minus the clouds.
            </p>
          </div>
          <div className="border border-gray-200 p-5 md:p-6 w-full sm:w-fit bg-white shadow-sm rounded-xl">
            <div className="flex flex-row items-center gap-2 mb-2">
              <Image src={Frame} alt="" />
              <h2 className="text-lg font-semibold text-custom-bg leading-relaxed">HMRC Authorised</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Authorised by HMRC & Companies House
            </p>
          </div>
        </div>
        <Image
          src={aboutUsHero}
          alt="The Online Taxation team"
          priority
          className="w-full max-w-md h-auto lg:w-[46%] lg:max-w-[630px] rounded-2xl"
        />
      </div>
      <Cards />
    </div>
  );
};

export default Hero;
