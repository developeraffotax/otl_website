import Card from "./Card";
import React from "react";

const Cards = ({ cardsData }) => {
  if (!cardsData || cardsData.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full">
      {cardsData.map((card, index) => (
        <Card key={index} card={card} />
      ))}
    </div>
  );
};

export default Cards;
