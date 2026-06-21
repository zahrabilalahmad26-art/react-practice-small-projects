import { useState, useCallback, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [character, setCharacter] = useState(false);
  const [password, setPassword] = useState("");

  const ref=useRef(null);

const pass=useCallback(()=>{
   let tot="";
    let char="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(number) char +="0123456789";
    if(character) char +="`~!@#$%^&*()_{}[]|\:";
  for (let i = 0; i < length; i++) { 
    const str=Math.floor(Math.random() * char.length + 1)
    tot +=char.charAt(str)
   setPassword(tot);
  }
    

},[length,number,character,setPassword])

const pcopy=useCallback(()=>{
  ref.current?.select();
  window.navigator.clipboard.writeText(password)
},[password])

useEffect(()=>{
  pass()
},[length,number,character,pass])
  return (
    < >
      <div className="h-screen w-full bg-gray-900 text-white flex items-center justify-center">

        <div className='h-[150px] w-full bg-gray-500 text-white '>Password Generator
          <div className='flex h-[70px]'>
            <input placeholder='Password'value={password} type='text' ref={ref} className='text-orange-500 bg-white h-[50px] w-[70%] p-4 ml-[40px]' />
            <button className='text-white bg-blue-500 h-[50px] w-[20%]' onClick={pcopy}>Copy</button>
          </div>
          <div className='flex ml-[40px] gap-[20px]'>
            <input type='range' min={6} max={60} value={length} onChange={(e)=>{setLength(e.target.value)}} className='w-[300px] accent-[#ff8c00]' />
            <p className='text-orange-500 '>Length :{length}</p>
            <input type='checkbox' defaultChecked={number} id='num' onChange={()=>{setNumber((prev)=> !prev)}} className='' />
            <p className='text-orange-500 '>Numbers</p>
            <input type='checkbox'defaultChecked={character} id='ch' onChange={()=>{setCharacter((prev)=> !prev)}}  className='' />
            <p className='text-orange-500 '>Characters</p>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
