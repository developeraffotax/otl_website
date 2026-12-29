import GetStartedNow from "@/component/shared/button/GetStartedNow";
import QuoteForm from "@/component/shared/form/QuoteForm";
import curveLine from "@/assets/home/hero/curveLine.svg";
import Card from "./subComponent/Card";

const Hero = () => {
  return (
    <div className="relative bg-linear-to-r from-blue-50 via-blue-50 to-transparent px-4 md:px-16 xl:px-44 pt-8 pb-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 flex justify-center flex-col overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
        {/* left text */}
        <div className="w-full md:w-2/3 lg:w-1/2">
          <h1 className="text-custom-bg text-3xl md:text-4xl xl:text-5xl 2xl:text-6xl font-bold tracking-tight leading-tight mb-4">
            We Deliver
            <span className="text-custom-text "> Professional Accounting </span>
            and Tax Services to Businesses across the
            <span className="text-custom-text "> UK.</span>
          </h1>

          {/* Curved line SVG */}
          <img
            src={curveLine.src}
            width={curveLine.width}
            height={curveLine.height}
            alt=""
            className="my-3 md:my-5 w-2/3 h-auto"
          />

          <p className="text-gray-600 text-base md:text-lg leading-relaxed md:mb-8 w-full">
            Online tax returns for every UK business shape From self-employed
            and sole traders to limited companies, partnerships, landlords and
            start-ups, we file fast, claim every allowance and keep you 100%
            HMRC compliant. Affordable fixed-fee packages, no hidden costs,
            unlimited support. Grow your business while our UK accountants
            handle the numbers.
          </p>
          {/* On phones the quote form sits straight below, so the button is hidden there */}
          <GetStartedNow />
        </div>

        {/* form: this card is the only border, QuoteForm draws none of its own */}
        <div className="w-full md:w-2/3 lg:w-[46%] 2xl:w-5/12 bg-white rounded-2xl shadow-xl p-5 sm:p-6 md:p-8">
          <h2 className="text-custom-bg text-2xl md:text-3xl font-bold mb-5 md:mb-6">
            Quick <span className="text-custom-text"> Quote </span>
          </h2>
          <QuoteForm />
        </div>
      </div>

      <Card />
    </div>
  );
};

export default Hero;
