import Image from "next/image";

const Card = ({ img, name, description }) => {
  return (
    // A row on phones (icon beside the text) and a centred column from md up.
    <div className="bg-white border rounded-2xl border-gray-300 shadow-md p-4 md:p-6 hover:shadow-lg transition-shadow duration-300 flex flex-row md:flex-col items-center gap-4 md:gap-0 text-left md:text-center">
      <div className="w-12 h-12 md:w-14 md:h-14 md:mb-4 relative shrink-0">
        <Image src={img} alt="" fill sizes="56px" className="object-contain" />
      </div>
      <div className="min-w-0">
        <h3 className="text-lg font-semibold text-gray-800 md:mb-2">{name}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default Card;
