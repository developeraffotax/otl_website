import quickbooks from "@/assets/home/hero/OnlineTaxation/imageTwo.svg";
import freeagent from "@/assets/home/hero/OnlineTaxation/imagethree.svg";
import xero from "@/assets/home/hero/OnlineTaxation/imageFour.svg";

const logos = [
  { img: quickbooks, alt: "QuickBooks", className: "w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20" },
  { img: freeagent, alt: "FreeAgent", className: "w-24 h-auto md:w-32 lg:w-40" },
  { img: xero, alt: "Xero", className: "w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20" },
];

const Card = () => {
  return (
    <div className="rounded-2xl bg-custom-bg flex flex-col md:flex-row text-gray-100 justify-between items-center gap-4 md:gap-8 px-6 md:px-10 lg:px-14 py-6 md:py-7 mt-8 md:mt-12 lg:mt-14">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-center md:text-start">
        We specialize in the following sections
      </h2>
      <div className="flex flex-row items-center gap-3 md:gap-4 shrink-0">
        {logos.map((logo) => (
          <img
            key={logo.alt}
            src={logo.img.src}
            width={logo.img.width}
            height={logo.img.height}
            alt={logo.alt}
            className={logo.className}
          />
        ))}
      </div>
    </div>
  );
};

export default Card;
