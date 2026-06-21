import Header from "./components/Header.jsx"
import Footer from "./components/Footer.jsx"
import { useEffect, useState } from "react"

function App() {
  const [cards, setCards] = useState([]);

  const fetchdata = async () => {
    let a = await fetch("https://jsonplaceholder.typicode.com/posts");
    let data = await a.json();
    setCards(data);
    console.log(data);
  }
  useEffect(() => {
    fetchdata()
  }, [])
  return (
    <>
      <Header />

      <div className="grid grid-cols-3 gap-4">
        {cards.map((card) => {
          return(
          <div key={card.id}className='w-[300px] h-[300px] m-[20px] border-2 border-pink-500 text-black'>
            <h3 className='font-bold'>{card.title}</h3>
            <p className='text-sm'>{card.body}</p>
          </div>
          )
        })}
      </div>

      <Footer />
    </>
  )
}

export default App
