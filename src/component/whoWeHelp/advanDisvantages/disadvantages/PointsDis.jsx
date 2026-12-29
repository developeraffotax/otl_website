import React from "react";
import PointDis from "./PointDis";

const PointsDis = ({ data }) => {
  if (!data || data.length === 0) return null;

  const section = data[0];

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-custom-text">
        {section.heading}
      </h2>
      <ul className="flex flex-col gap-4">
        {section.pointers?.map((pointer, index) => (
          <PointDis key={index} pointer={pointer} />
        ))}
      </ul>
    </div>
  );
};

export default PointsDis;
