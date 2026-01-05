import React from 'react'
import cup from '../assets/cup.png'

const ItemCard = (props) => {
    console.log(props.item,"item card props");
  return (
    <div key={props.key} className='   rounded-lg   '>
        <div id="itemImg container" className=' w-60 h-80  rounded-lg overflow-hidden relative '>
        <div className='w-15 h-15 absolute bottom-10 left-0  bg-gray-300 rounded-full flex justify-center items-center' >
           <div className='absolute -top-5 left-3 text-sm capitalize'>small</div> 
           <h3 className='  text-md '>{props.item.small}</h3>
        </div>
            <img src={cup} alt="cup" />
        <div className='w-15 h-15 absolute bottom-10 right-0 bg-gray-300 rounded-full flex justify-center items-center' >
            <div className='absolute -top-5 left-3 text-sm capitalize'>medium</div>
            <h3 className='  text-md '>{props.item.medium}</h3>
        </div>
        </div>
        <div id="item details" className=' w-full h-20 bg-white rounded-b-lg  flex flex-col justify-center items-center '>
            <h2 className=' text-xl font-semibold text-[#333333] capitalize '>{props.item.name}</h2>
        </div>
      
    </div>
  )
}

export default ItemCard
