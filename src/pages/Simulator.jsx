import React, { useState } from 'react'

const fmt = (n) => isNaN(n) ? '—' : new Intl.NumberFormat('pt-AO').format(n) + ' Kz'

function Info({ text }) {
  const [open, setOpen] = useState(false)
  return (
    <span className="ms-2 info-inline">
      <button className="btn btn-sm btn-outline-secondary p-0 px-1" onClick={()=>setOpen(!open)} aria-label="info">!</button>
      {open && <div className="info-bubble p-2 shadow-sm">{text}</div>}
    </span>
  )
}

export default function Simulator(){
  const [valor, setValor] = useState('')
  const [entrada, setEntrada] = useState('')
  const [salario, setSalario] = useState('')
  const [taxaAnual, setTaxaAnual] = useState(15)
  const [anos, setAnos] = useState('')
  const [resultado, setResultado] = useState(null)
  const [tabela, setTabela] = useState([])

  const calcular = () => {
    const v = Number(valor) || 0
    const e = Number(entrada) || 0
    const s = Number(salario) || 0
    const taxa = Number(taxaAnual) || 0
    const prazoAnos = (anos && Number(anos)) ? Number(anos) : 20
    const meses = prazoAnos * 12
    const principal = Math.max(0, v - e)
    const i = taxa/100/12

    let parcela = 0
    if (i === 0) parcela = principal / meses
    else {
      const f = Math.pow(1+i, meses)
      parcela = principal * (i * f) / (f - 1)
    }
    const totalPago = parcela * meses
    const totalJuros = totalPago - principal
    const viavel = s > 0 ? (parcela <= (s * 0.30)) : null
    const salarioMin = parcela / 0.30

    // amortization table (cards) - cap to 240 entries for performance
    let saldo = principal
    const rows = []
    for (let k=1; k<=meses && k<=240; k++) {
      const jurosParc = saldo * i
      const amort = parcela - jurosParc
      saldo = Math.max(0, saldo - amort)
      rows.push({ parcela: k, valor: parcela, saldo })
    }

    setResultado({ principal, parcela, meses, totalPago, totalJuros, viavel, salarioMin })
    setTabela(rows)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const Chart = ({ principal, totalJuros }) => {
    const total = principal + totalJuros
    const pW = total ? Math.round((principal/total) * 100) : 0
    const jW = total ? 100 - pW : 0
    return (
      <div className="chart-card p-2">
        <div className="small text-muted">Distribuição (principal × juros)</div>
        <div className="d-flex gap-2 align-items-center mt-2">
          <div style={{flex:1, height:18, background:'#eee', borderRadius:9, overflow:'hidden'}}>
            <div style={{width: pW + '%', background: '#0ea5a4', height:'100%'}}></div>
            <div style={{width: jW + '%', background: '#f59e0b', height:'100%', marginLeft: '-' + jW + '%'}}></div>
          </div>
          <div className="small text-muted">{pW}%</div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="py-2">
        <h2 className="h4">Simulador de Crédito</h2>
        <p className="text-muted">Campos começam vazios. Taxa padrão 15% a.a. Clique em ! para ajuda rápida.</p>
      </div>

      <div className="row g-3 align-items-end">
        <div className="col-12 col-md-6">
          <label className="form-label">Valor do imóvel (Kz)<Info text="Preço total do imóvel que pretende comprar." /></label>
          <input type="number" className="form-control" value={valor} onChange={e=>setValor(e.target.value)} placeholder="Ex: 10000000" />
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label">Entrada (Kz)<Info text="Valor que você dará de entrada, reduz o montante financiado." /></label>
          <input type="number" className="form-control" value={entrada} onChange={e=>setEntrada(e.target.value)} placeholder="Ex: 1500000" />
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label">Teu salário mensal (Kz)<Info text="Seu rendimento mensal líquido." /></label>
          <input type="number" className="form-control" value={salario} onChange={e=>setSalario(e.target.value)} placeholder="Ex: 500000" />
        </div>

        <div className="col-6 col-md-3">
          <label className="form-label">Porcentagem do banco (%)<Info text="Taxa de juros anual cobrada pelo banco." /></label>
          <input type="number" className="form-control" value={taxaAnual} onChange={e=>setTaxaAnual(e.target.value)} />
        </div>

        <div className="col-6 col-md-3">
          <label className="form-label">Tempo para pagar (anos) — opcional<Info text="Prazo do financiamento em anos. Se vazio, usa 20 anos." /></label>
          <input type="number" className="form-control" value={anos} onChange={e=>setAnos(e.target.value)} placeholder="Ex: 20" />
        </div>

        <div className="col-12 col-md-3">
          <button className="btn btn-warning w-100" onClick={calcular}>Calcular</button>
        </div>
      </div>

      {resultado && (
        <div className="mt-4">
          <div className="row g-3">
            <div className="col-6 col-md-3">
              <div className="card p-3">
                <small className="text-muted">Valor financiado</small>
                <div className="h6 mt-2">{fmt(resultado.principal)}</div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="card p-3">
                <small className="text-muted">Prestação mensal</small>
                <div className="h6 mt-2">{fmt(resultado.parcela)}</div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="card p-3">
                <small className="text-muted">Nº de parcelas</small>
                <div className="h6 mt-2">{resultado.meses}</div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="card p-3">
                <small className="text-muted">Total pago</small>
                <div className="h6 mt-2">{fmt(resultado.totalPago)}</div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="card p-3">
                <small className="text-muted">Total de juros</small>
                <div className="h6 mt-2">{fmt(resultado.totalJuros)}</div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="card p-3">
                <small className="text-muted">Viabilidade (30% salário)</small>
                <div className={"h6 mt-2 " + (resultado.viavel ? 'text-success' : 'text-danger')}>
                  {resultado.viavel === null ? '—' : (resultado.viavel ? '✅ Viável' : '⚠️ Não viável')}
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="card p-3">
                <small className="text-muted">Salário mínimo necessário</small>
                <div className="h6 mt-2">{fmt(resultado.salarioMin)}</div>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="chart-card p-2">
                <div className="small text-muted">Distribuição (principal × juros)</div>
                <div className="d-flex gap-2 align-items-center mt-2">
                  <div style={{flex:1, height:18, background:'#eee', borderRadius:9, overflow:'hidden'}}>
                    <!-- visual bar handled in React -->
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h5 className="mt-4">Tabela de Amortização</h5>
          <div className="d-flex gap-2 overflow-auto py-2">
            {tabela.map(row => (
              <div key={row.parcela} className="card p-2 min-vw-100" style={{minWidth:180}}>
                <div className="small text-muted">Parcela {row.parcela}</div>
                <div className="fw-bold">{fmt(row.valor)}</div>
                <div className="small text-muted">Saldo: {fmt(row.saldo)}</div>
              </div>
            ))}
          </div>

          <div className="card p-3 mt-3">
            <h6>Resumo Final</h6>
            <div className="d-flex gap-3 flex-wrap">
              <div>Total pago: <strong>{fmt(resultado.totalPago)}</strong></div>
              <div>Total juros: <strong>{fmt(resultado.totalJuros)}</strong></div>
              <div>Última parcela (valor aproximado): <strong>{fmt(resultado.parcela)}</strong></div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
