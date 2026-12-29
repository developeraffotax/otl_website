import React from "react";
import Image from "next/image";

const PointDis = ({ pointer }) => {
  return (
    <li className="flex gap-3 text-left items-start">
      <Image src={pointer.img} alt="" className="shrink-0 mt-0.5" />
      <div>
        <h3 className="font-semibold">{pointer.heading}</h3>
        <p>{pointer.point}</p>
      </div>
    </li>
  );
};

export default PointDis;
