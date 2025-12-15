import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './components/navigation/Nav.jsx'
import { Outlet } from 'react-router-dom'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Nav />
        <main className="app-container" style={{ padding: 16 }}>
      <Outlet />
    </main>


    
    </>
  )
}

export default App
