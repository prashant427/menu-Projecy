import React, { useEffect, useState } from "react";
import SodaCard from "../components/SodaCard";
import { fetchTable } from "../utils/apiCall";

const MenuLinner = ({ data, color = "#C9D6D5", name }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchTable(data).then(setItems);
  }, [data]);

  return (
    <div
      className="w-full min-h-screen py-5"
      style={{ backgroundColor: color }}
    >
      {/* Title */}
      <div id="title">
        <h1 className="text-4xl font-bold text-center border-b  mb-8 text-[#333333] font-serif capitalize">
          {name}
        </h1>
      </div>

      {/* GRID CONTAINER */}
      <div
        id="cards-container"
        className="

          grid
          place-items-center

          /* Portrait */
          grid-cols-2

          /* Landscape / wide */
          lg:grid-cols-4
        "
      >
        {items.map((item) => (
          <SodaCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default MenuLinner;
