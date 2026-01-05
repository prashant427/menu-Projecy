import React from 'react'
import SodaCard from '../components/SodaCard'

const MenuLinner = ( { data, color } ) => {
    console.log(data,"fruty and soda data");
  return (
    <div className='w-full h-full bg-[#C9D6D5] py-10 '>
        <div id="title">
        <h1 className='text-4xl font-bold text-center border-b  mt-10 mb-5 text-[#333333] font-serif capitalize'>fruty and soda</h1>
      </div>
      <div className='w-full  flex justify-center flex-wrap gap-10 px-10 *: '>
        {data && data.map( ( item ) => (
            <SodaCard key={item.id} item={item} />
        ) )}
      </div>
    </div>
  )
}

export default MenuLinner
