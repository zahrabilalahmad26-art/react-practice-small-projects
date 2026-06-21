import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function Buttons({setColor}){
   const colors = [
    "red",
    "green",
    "blue",
    "purple",
    "pink",
    "gray",
    "yellow",
    "olive",
    "brown",
    "orange"
  ]
  return(
    <>
         {colors.map((ele) => {
        return (
          <button
          key={ele}
            className="text-white px-3 py-2 rounded"
            style={{ backgroundColor: ele }}
            onClick={() => setColor(ele)}
          >
            {ele}
          </button>
        )
      })}
    </>
  )
 
}
function App() {
  const [color, setColor] = useState("black")

  return (
    <>
      <div className="w-full h-screen " style={{ backgroundColor: color }}>
        <div className="h-10 w-[80%] flex flex-wrap fixed justify-center bottom-12 gap-3 bg-white ml-10">
        <Buttons setColor={setColor} />
        </div>
      </div>
    </>
  )
}

export default App
