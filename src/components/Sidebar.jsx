import React from 'react'

export default function Sidebar({ onNavigate }){
  return (
    <aside className="sidebar d-flex flex-column p-3 text-white">
      <div className="d-flex align-items-center mb-3">
        <div className="fs-4 fw-bold">AngoCasa</div>
      </div>

      <button className="btn btn-dark text-warning mb-2 text-start" onClick={() => onNavigate('home')}>
        🏠 <span className="ms-2">Início</span>
      </button>

      <button className="btn btn-dark text-warning mb-2 text-start" onClick={() => onNavigate('imoveis')}>
        🛋️ <span className="ms-2">Imóveis</span>
      </button>

      <button className="btn btn-dark text-warning mb-2 text-start" onClick={() => onNavigate('simulator')}>
        📊 <span className="ms-2">Simulador</span>
      </button>

      <div className="mt-auto">
        <button className="btn btn-outline-light w-100 mb-2" onClick={() => alert('Definições (placeholder)')}>⚙️ Definições</button>
        <button className="btn btn-outline-light w-100" onClick={() => alert('Sair (placeholder)')}>🔒 Sair</button>
      </div>
    </aside>
  )
}
