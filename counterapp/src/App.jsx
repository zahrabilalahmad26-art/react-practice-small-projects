import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const addv=()=>{
    setCount(count +1);
  };



  const removev=()=>{
    if(count>0){
    setCount(count-1);};
  };

  const clearv=()=>{
    setCount(0);
  }
    return (
    <>
    <p>Count value {count}</p>
    <button onClick={addv}>Add</button><br></br>
    <button onClick={removev}>Remove</button><br></br>
    <button onClick={clearv}>Clear</button>
    </>
  )
}

export default App
