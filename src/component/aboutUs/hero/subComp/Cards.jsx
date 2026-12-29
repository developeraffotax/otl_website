import React from "react";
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

const Cards = () => {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6 justify-items-center mt-6 md:mt-8 lg:mt-10">
      {data.map((item) => (
        <Card
          key={item.key}
          specifications={item.specifications}
          description={item.description}
        />
      ))}
    </div>
  );
};

export default Cards;
