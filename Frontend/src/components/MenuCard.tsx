import React from 'react'
import ItemCard from '../components/ItemCard'
import { fetchTable } from '../utils/apiCall'
import { useEffect, useState } from 'react'

const MenuCard = ({ color, data, name }) => {
  const [items, setItems] = useState([])

  useEffect(() => {
    fetchTable(data).then(setItems).finally(() => {
      console.log("MenuCard Data:", items);
    });
  }, [])
  return (
    <div 
      className="w-full  px-5  "
      style={{ backgroundColor: color }}
    >
      {/* Title */}
      <div id="title" className="">
        <h1 className=" font-bold text-center border-b 
                       text-[#333333] font-serif capitalize">
          {name}
        </h1>
      </div>

      {/* Grid Container */}
      <div
        id="cards-container"
        className="
          
          
          justify-center
          justify-items-center
          py-2.5
        "
      >
        {items?.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default MenuCard
