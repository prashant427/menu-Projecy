import React from 'react'
import ItemCard from '../components/ItemCard'

const MenuCard = ({ data, color }) => {
    console.log(data,"menu card data");
  return (
    <div className={`w-full h-full`} style={{ backgroundColor: color }}>
      <div id="title">
        <h1 className='text-4xl font-bold text-center border-b  mt-10 mb-5 text-[#333333] font-serif capitalize'>iced Coffee</h1>
      </div>

      <div id="cards container" className='w-full  h-auto flex justify-center flex-wrap gap-7 p-5 '>
        {data && data.map( ( item ) => (
            <ItemCard key={item.id} item={item} />
        ) )}
      </div>
    </div>
  )
}



export default MenuCard
