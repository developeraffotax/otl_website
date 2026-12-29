import Image from "next/image";

const Card = ({ img, position, name }) => {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* 291 x 356 is the portraits' own shape. The slight zoom hides the rounded corners drawn into the files. */}
      <div className="aspect-[291/356] overflow-hidden bg-neutral-900">
        <Image
          src={img}
          alt={name}
          width={291}
          height={356}
          sizes="(min-width: 768px) 25vw, 50vw"
          className="h-full w-full scale-105 object-cover transition duration-500 group-hover:scale-110"
        />
      </div>
      <div className="px-3 py-3.5 text-center sm:px-4 sm:py-4">
        <h3 className="text-base md:text-lg font-semibold leading-snug text-custom-bg">{name}</h3>
        <p className="mt-0.5 text-sm font-medium text-custom-text">{position}</p>
      </div>
    </article>
  );
};

export default Card;
