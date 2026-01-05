    import React from 'react'
    import cup from '../assets/soda.jpeg'
    const SodaCard = (props) => {
        console.log(props.item,"soda card props");
    return (
        
            <div key={props.key} className='lg:w-[20%]  xs:w-full h-[10%] rounded-lg   '>
                <div className='w-full  flex  justify-between items-center   '>
                    <div className='      '>
                    <h3 className=' text-center capitalize mb-3 text-xs'>fruty</h3>
                    <div className='flex gap-1  '>
                    <div className='w-10 h-10 bg-gray-400 rounded-full mt-1 mb-1 relative flex items-center justify-center '>
                        <h3 className='absolute -top-5  text-xs capitalize'>small</h3>
                        <p className='text-xs'>{props.item.small}</p>
                    </div>
                    <div className='w-10 h-10  bg-gray-400   rounded-full mt-1 mb-1 relative flex items-center justify-center '>
                        <h3 className='absolute -top-5  text-xs capitalize'>medium</h3>
                        <p className='text-xs'>{props.item.medium}</p>
                    </div>
                    </div>
                    </div>

                    <div className='  top-0 right-4  '>
                    <h3 className=' text-center capitalize mb-3 text-xs'>fruty soda</h3>
                    <div className='flex gap-1  '>
                    <div className='w-10 h-10 bg-gray-400 rounded-full mt-1 mb-1 relative flex items-center justify-center '>
                        <h3 className='absolute -top-5  text-xs capitalize'>small</h3>
                        <p className='text-xs'>{props.item.sodaSmall}</p>
                    </div>
                    <div className='w-10 h-10  bg-gray-400   rounded-full mt-1 mb-1 relative flex items-center justify-center '>
                        <h3 className='absolute -top-5  text-xs capitalize'>medium</h3>
                        <p className='text-xs'>{props.item.sodaMedium}</p>
                    </div>
                    </div>
                    </div>

                </div>
            <div id="itemImg container" className='w-full rounded-lg overflow-hidden relative  '>
                {/* <div className='      '>
                    <h3 className=' text-center capitalize mb-3 text-xs'>fruty</h3>
                    <div className='flex gap-1  '>
                    <div className='w-10 h-10 bg-gray-300 rounded-full mt-1 mb-1 relative '>
                        <h3 className='absolute -top-5  text-xs capitalize'>small</h3>
                    </div>
                    <div className='w-10 h-10  bg-gray-700   rounded-full mt-1 mb-1 relative '>
                        <h3 className='absolute -top-5  text-xs capitalize'>medium</h3>
                    </div>
                    </div>

                </div>
                <div className='absolute  top-0 right-4  '>
                    <h3 className=' text-center capitalize mb-3 text-xs'>fruty soda</h3>
                    <div className='flex gap-1  '>
                    <div className='w-10 h-10 bg-gray-300 rounded-full mt-1 mb-1 relative '>
                        <h3 className='absolute -top-5  text-xs capitalize'>small</h3>
                    </div>
                    <div className='w-10 h-10  bg-gray-700   rounded-full mt-1 mb-1 relative '>
                        <h3 className='absolute -top-5  text-xs capitalize'>medium</h3>
                    </div>
                    </div>

                </div> */}
                <img src={cup} alt="cup" className=' w-full h-full object-cover '/>
            </div>
            <div id="item details" className=' w-full h-[30%] bg-white rounded-b-lg  flex flex-col justify-center items-center '>
                <h2 className=' text-xl font-semibold capitalize text-[#333333] '>{props.item.name}</h2>

            </div>
        </div>
    
        
    )
    }

    export default SodaCard
