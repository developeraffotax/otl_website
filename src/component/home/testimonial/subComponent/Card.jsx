import Image from "next/image";

const Card = ({ item, isActive, onClick }) => {
  return (
    <button
      type="button"
      aria-label={`Show the review from ${item.name.replace(/^[_\s]+/, "")}`}
      aria-pressed={isActive}
      className="flex flex-col items-center cursor-pointer"
      onClick={onClick}
    >
      <div
        className={`w-16 h-16 rounded-full overflow-hidden border-2 transition-all ${
          isActive
            ? "border-blue-500 scale-110"
            : "border-transparent opacity-70 hover:opacity-100"
        }`}
      >
        <Image
          src={item.img}
          alt=""
          width={64}
          height={64}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Always rendered so the row height does not change with the selection */}
      <span className={`w-8 h-1 rounded-full mt-2 ${isActive ? "bg-blue-500" : "bg-transparent"}`} />
    </button>
  );
};

export default Card;
