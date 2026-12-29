import Card from "./Card";

const data = [
  {
    key: 1,
    specifications: "15+",
    description: "Years of Experience",
  },
  {
    key: 2,
    specifications: "1000+",
    description: "Happy Clients",
  },
  {
    key: 3,
    specifications: "ACCA",
    description: "Qualified Accountants",
  },
];

// One navy band with the three figures side by side on every screen size.
const Cards = () => {
  return (
    <dl className="mt-10 md:mt-12 grid grid-cols-3 divide-x divide-white/15 rounded-2xl bg-custom-bg py-5 md:py-7 text-center text-white shadow-lg">
      {data.map((item) => (
        <Card key={item.key} specifications={item.specifications} description={item.description} />
      ))}
    </dl>
  );
};

export default Cards;
