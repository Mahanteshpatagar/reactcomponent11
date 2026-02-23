import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header.jsx'
import Contanir from './components/Contanir.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='main'>
        <Header/>
        <Contanir/>
      </div>
     
    </>
  )
}

export default App
