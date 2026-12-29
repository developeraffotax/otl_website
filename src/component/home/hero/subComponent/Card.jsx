import quickbooks from "@/assets/home/hero/OnlineTaxation/imageTwo.svg";
import freeagent from "@/assets/home/hero/OnlineTaxation/imagethree.svg";
import xero from "@/assets/home/hero/OnlineTaxation/imageFour.svg";

const logos = [
  { img: quickbooks, alt: "QuickBooks", className: "w-14 h-14 md:w-auto md:h-auto" },
  { img: freeagent, alt: "FreeAgent", className: "w-24 h-auto md:w-auto" },
  { img: xero, alt: "Xero", className: "w-14 h-14 md:w-auto md:h-auto" },
];

const Card = () => {
  return (
    <div className="rounded-2xl bg-custom-bg flex flex-col md:flex-row text-gray-100 justify-between items-center gap-4 px-6 md:px-16 py-6 md:py-8 mt-6 mb-2 md:my-8">
      <h2 className="text-xl md:text-3xl text-center md:text-start">
        We specialize in the following sections
      </h2>
      <div className="flex flex-row items-center gap-3 md:gap-2">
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
