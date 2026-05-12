import { useState } from 'react'
import './App.css'
import Header from '../components/header.tsx'
import Menu from '../components/menu.tsx'
import Home from '../components/home.tsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Menu />
      <Home />
      <section id="center">
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>
    </>
  )
}

export default App
