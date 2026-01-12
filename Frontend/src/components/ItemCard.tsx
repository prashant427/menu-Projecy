import React from 'react'
import cup from '../assets/cup.png'
import { fetchTable } from '../utils/apiCall'
import { useEffect, useState } from 'react'

const ItemCard = (props) => {
    const [ice_coffee, setIceCoffee] = useState([])
    
    useEffect(() => {
        fetchTable("cold_coffe_item").then(setIceCoffee).finally(() => {
          console.log("Ice Coffee Data:", ice_coffee);
        });
      }, [])


  return (
    <div key={props.key} className='   rounded-lg   '>
        <div id="itemImg_container" className='    rounded-lg  relative '>
        <div className='w-15 h-15 circle absolute bottom-10 left  bg-gray-300 rounded-full flex justify-center items-center' >
           <div className='absolute -top-5 left-3 text-center text-sm capitalize'>small</div> 
           <h3 className='  text-md '>{props.item.smallSize}</h3>
        </div>
            <img className='h-full' src={cup} alt="cup" />
        <div className='w-15 h-15 circle absolute bottom-10 right bg-gray-300 rounded-full flex justify-center items-center' >
            <div className='absolute -top-5 left-3 text-center text-sm capitalize'>medium</div>
            <h3 className='  text-md '>{props.item.mediumSize}</h3>
        </div>
        </div>
        <div id="item_details" className=' w-full  rounded-b-lg  flex flex-col justify-center items-center '>
            <h2 className=' font-semibold item_text text-center text-[#333333] capitalize '>{props.item.name}</h2>
        </div>
      
    </div>
  )
}

export default ItemCard
