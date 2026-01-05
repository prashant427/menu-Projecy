
import './App.css'
import Navbar from './components/Navbar'
import MenuCard from './components/MenuCard'
import MenuLinner from './components/menuLinner'
import {  useEffect, useState } from 'react'

function App() {
  const [ice_coffee, setIceCoffee] = useState([])
  const [non_coffee, setNonCoffee] = useState([])
  const [fruty_soda, setFrutySoda] =  useState([])
  useEffect(() => {
    fetch('http://localhost:3001/ice_coffee')
      .then(response => response.json())
      .then(data => { console.log(data,"ice coffee data"); setIceCoffee(data); })
      .catch(error => console.error('Error fetching data:', error))
  }, [])

  useEffect(() => {
    fetch('http://localhost:3001/non_coffee')
      .then(response => response.json())
      .then(data => setNonCoffee(data))
      .catch(error => console.error('Error fetching data:', error))
  }, [])

  useEffect(() => {
    fetch('http://localhost:3001/fruty_soda')
      .then(response => response.json())
      .then(data => setFrutySoda(data))
      .catch(error => console.error('Error fetching data:', error))
  }, [])

  return (
    <div id="main" className='mx-auto w-full min-h-screen flex flex-col '>
      <Navbar />
      <MenuCard data={ice_coffee} color="#EBDDD0" />
      <MenuCard data={non_coffee}  color="#D6E4E5" />
      <MenuLinner data={fruty_soda}  color="#EBDDD0" />
      <div id="addon" className='w-full  bg-gray-800 flex flex-wrap justify-center gap-10  mt-10  p-10'>
        <div id="addon">
          <h1 className='capitalize text-white text-6xl font-bold'>add ons</h1>
        </div>
        <div id="addon details" className='w-1/3 text-white flex flex-wrap  gap-5 text-lg'>
          <p>NATA  5$</p>
          <p>CARSHED OREO 10$</p>
          <p>COFFEE JELLY 8$</p>
          <p>EXTRA COFFEE 12$</p>
          <p>UPSIZE LARGE 20$</p>
        </div>
      </div>

    </div>
  )
}

export default App
