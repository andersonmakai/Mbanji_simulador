import React from 'react'

const items = [
  { title: 'Sofá 3 lugares', price: 150000, img: 'https://images.unsplash.com/photo-1582571348210-1a4f7d4d2b8f?q=80&w=800&auto=format&fit=crop' },
  { title: 'Tapete moderno', price: 80000, img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop' }
]

const fmt = (v) => new Intl.NumberFormat('pt-AO').format(v) + ' Kz'

export default function Imoveis(){
  return (
    <div>
      <div className="py-3">
        <h1 className="h4">Imóveis (móveis)</h1>
        <p className="text-muted">Apenas móveis e artigos de decoração.</p>
      </div>

      <div className="row g-3">
        {items.map(it => (
          <div className="col-12 col-md-6 col-lg-3" key={it.title}>
            <div className="card h-100">
              <img src={it.img} className="card-img-top" alt={it.title} style={{height:160, objectFit:'cover'}} />
              <div className="card-body d-flex flex-column">
                <h6 className="card-title">{it.title}</h6>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <div className="fw-bold">{fmt(it.price)}</div>
                  <button className="btn btn-outline-secondary btn-sm">Ver</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
