import React, { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Home from './pages/Home.jsx'
import Simulator from './pages/Simulator.jsx'
import Imoveis from './pages/Imoveis.jsx'

export default function App(){
  const [route, setRoute] = useState('home')

  let Page = Home
  if(route === 'simulator') Page = Simulator
  if(route === 'imoveis') Page = Imoveis

  return (
    <div className="d-flex" style={{minHeight: '100vh'}}>
      <Sidebar onNavigate={setRoute} />
      <div className="flex-grow-1 p-3 bg-light">
        <div className="container-fluid">
          <Page />
        </div>
      </div>
    </div>
  )
}
