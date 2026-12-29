// One figure in the stats band. The label is the term and the figure its value,
// shown the other way up so the figure leads.
const Card = ({ specifications, description }) => {
  return (
    <div className="flex flex-col-reverse justify-end px-2 sm:px-4">
      <dt className="mt-1 text-xs sm:text-sm md:text-base leading-snug text-blue-100">{description}</dt>
      <dd className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight whitespace-nowrap">{specifications}</dd>
    </div>
  );
};

export default Card;
