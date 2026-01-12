import React from "react";
import cup from "../assets/soda.png";
import "../soda.css";

const SodaCard = ({ item }) => {
  return (
    <div
      id="soda_container"
      className="
      

        aspect-[3/1]        
      "
    >
      {/* TOP PRICE SECTION */}
      <div className=" flex justify-between text-xs">
        {/* FRUITY */}
        <div className="flex flex-col items-center gap-2">
          <h3 className="capitalize choose_text">fruity</h3>
          <div className="flex gap-3">
            <div className="price-circle">
              <span className="label">S</span>
              <span>{item.frutySmall}</span>
            </div>
            <div className="price-circle">
              <span className="label">M</span>
              <span>{item.frutyMedium}</span>
            </div>
          </div>
        </div>

        {/* FRUITY SODA */}
        <div className="flex flex-col items-center gap-2">
          <h3 className="capitalize choose_text">soda</h3>
          <div className="flex gap-3">
            <div className="price-circle">
              <span className="label">S</span>
              <span>{item.sodaSmall}</span>
            </div>
            <div className="price-circle">
              <span className="label">M</span>
              <span>{item.sodaMedium}</span>
            </div>
          </div>
        </div>
      </div>

      {/* IMAGE */}
      <div id="image_contanior" className="flex-1 flex items-center justify-center ">
        <img
          src={cup}
          alt="soda"
          className="w-full h-full object-contain"
        />
      </div>

      {/* ITEM NAME */}
      <div className=" flex justify-center items-center">
        <h3 id="item_name" className="text-lg font-semibold capitalize text-[#333333] text-center">
          {item.name}
        </h3>
      </div>
    </div>
  );
};

export default SodaCard;
