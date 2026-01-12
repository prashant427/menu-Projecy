import './App.css'
import Navbar from './components/Navbar'
import MenuCard from './components/MenuCard'
import MenuLinner from './components/menuLinner'
import { useEffect, useState } from 'react'

const screens = ["cold", "non", "fruity"];

function App () {

  const [currentScreen, setCurrentScreen] = useState(0)

  

  // screen loop every 20 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScreen(prev => (prev + 1) % screens.length)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className='w-full h-screen bg-[#EBDDD0]'>
      <Navbar />

      {screens[currentScreen] === "cold" && (
        <MenuCard data="cold_coffe_item" name="iced coffee" />
      )}

      {screens[currentScreen] === "non" && (
        <MenuCard data="non_coffee_item" name="non coffee"  />
      )}

      
      {screens[currentScreen] === "fruity" && (
        <MenuLinner data="fruty_soda" color="#EBDDD0" name="fruity & soda" />
      )}

    </div>
  )
}

export default App
