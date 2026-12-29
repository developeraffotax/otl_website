import ValueImage from "@/assets/aboutUs/value.svg";
import Image from "next/image";

const Value = () => {
  return (
    <div className="flex flex-col md:flex-row relative bg-linear-to-r from-blue-50 via-blue-50 to-transparent px-4 md:px-16 xl:px-44 py-8 md:py-10 overflow-hidden items-center md:justify-between gap-6 md:gap-8 lg:gap-12">
      <Image src={ValueImage} alt="" className="w-full max-w-md h-auto md:w-[44%] md:max-w-[30rem] 2xl:max-w-[34rem] shrink-0" />
      <div className="relative flex flex-col w-full md:flex-1 md:min-w-0 2xl:max-w-3xl justify-center">
        <h2 className="section-title text-custom-bg mb-3 md:mb-4">Our Vision</h2>
        <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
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
