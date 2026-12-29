import aboutUsHero from "@/assets/aboutUs/aboutUsHeroImg.svg";
import Image from "next/image";
import StarO from "@/assets/aboutUs/abouthero/StarO.svg";
import StarB from "@/assets/aboutUs/abouthero/StarB.svg";
import Frame from "@/assets/aboutUs/abouthero/Frame.svg";
import Cards from "./subComp/Cards";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-blue-50 via-blue-50 to-white px-4 md:px-16 xl:px-44 pt-8 pb-6 md:pt-12 md:pb-8">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] lg:gap-16">
        <div>
          <div aria-hidden="true" className="mb-1 flex flex-col">
            <Image src={StarO} alt="" className="mx-6" />
            <Image src={StarB} alt="" />
          </div>
          <h1 className="page-title text-custom-bg">
            About <span className="text-custom-text">Us</span>
          </h1>
          <p className="mt-4 text-gray-600 text-base md:text-lg leading-relaxed">
            We plug your sales, bills and receipts into Xero or QuickBooks,
            hit save, and hand you tidy, up-to-the-minute numbers you can
            actually use. No more Sunday-night receipt hunts or HMRC
            headaches—just automated, compliant books and friendly advice when
            you need it. From start-ups to six-figure crews, we tailor every
            click so you stay in control and cash-confident. Cloud
            bookkeeping, minus the clouds.
          </p>

          <div className="mt-6 inline-flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 pr-6 shadow-sm">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50">
              <Image src={Frame} alt="" className="h-7 w-auto" />
            </span>
            <div>
              <p className="font-semibold text-custom-bg">HMRC Authorised</p>
              <p className="text-sm text-gray-600">Authorised by HMRC & Companies House</p>
            </div>
          </div>
        </div>

        {/* The photo sits on two offset blocks, the same idea as the Vision and Mission pictures */}
        <div className="relative mx-auto w-full max-w-md lg:mr-0 lg:max-w-[34rem]">
          <span aria-hidden="true" className="absolute -bottom-3 -right-3 h-2/3 w-2/3 rounded-3xl bg-custom-bg md:-bottom-4 md:-right-4" />
          <span aria-hidden="true" className="absolute -left-3 -top-3 h-24 w-24 rounded-2xl bg-custom-text md:-left-4 md:-top-4 md:h-28 md:w-28" />
          <Image
            src={aboutUsHero}
            alt="The Online Taxation team"
            priority
            className="relative h-auto w-full rounded-3xl shadow-xl"
          />
        </div>
      </div>

      <Cards />
    </section>
  );
};

export default Hero;
