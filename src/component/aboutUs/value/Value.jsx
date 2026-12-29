import ValueImage from "@/assets/aboutUs/value.svg";
import Image from "next/image";

const Value = () => {
  return (
    <div className="flex flex-col lg:flex-row relative bg-linear-to-r from-blue-50 via-blue-50 to-transparent px-4 md:px-16 xl:px-44 py-8 md:py-12 overflow-hidden items-center justify-evenly gap-6 lg:gap-10">
      <Image src={ValueImage} alt="" className="w-full max-w-md h-auto lg:w-auto lg:max-w-full" />
      <div className="relative flex flex-col w-full xl:w-1/2 justify-center">
        <h2 className="text-2xl lg:text-3xl font-bold mb-3 md:mb-4">Our Vision</h2>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
          We want every UK business owner to feel as confident about their
          numbers as they do about their craft. That means accounting that is
          clear, digital and always up to date, with an accountant who knows
          your name and answers in plain English. Whatever HMRC changes next,
          our clients are ready for it before the deadline, not after.
        </p>
      </div>
    </div>
  );
};

export default Value;
