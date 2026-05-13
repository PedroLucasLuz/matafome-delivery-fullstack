import { useState } from 'react'
import { Link } from 'react-router-dom'

function Carrinho() {
  const [itens, setItens] = useState(() => {
    const salvo = localStorage.getItem('carrinhoMataFome')
    return salvo ? JSON.parse(salvo) : []
  })

  const total = itens.reduce((acc, item) => acc + (item.price * item.quantidade), 0)

  const removerItem = (id) => {
    const novosItens = itens.filter(item => item.id !== id)
    setItens(novosItens)
    localStorage.setItem('carrinhoMataFome', JSON.stringify(novosItens))
  }

  const limparCarrinho = () => {
    setItens([])
    localStorage.removeItem('carrinhoMataFome')
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <Link to="/" className="text-orange-600 font-bold hover:underline flex items-center gap-2">
          ← Voltar ao Cardápio
        </Link>
        <h1 className="text-3xl font-black text-gray-800 mt-6 mb-8 italic">Seu Pedido</h1>
        {itens.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl text-center shadow-sm border border-gray-100">
            <p className="text-gray-500 text-lg">Seu carrinho está vazio.</p>
            <p className="text-gray-400 text-sm mt-2">Que tal escolher um X-Burger agora? 🍔</p>
          </div>
        ) : (
          <div className="space-y-4">
            {itens.map(item => (
              <div key={item.id} className="bg-white p-6 rounded-3xl shadow-sm flex justify-between items-center border border-gray-100 group">
                <div className="flex items-center gap-4">
                  <img src={item.image} className="w-20 h-20 rounded-2xl object-cover shadow-sm" alt={item.name} />
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.quantidade}x R$ {item.price}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-orange-600">R$ {(item.quantidade * item.price).toFixed(2)}</p>
                  <button
                    onClick={() => removerItem(item.id)}
                    className="text-red-400 text-xs mt-2 hover:text-red-600 transition-colors"
                  >
                    Remover
                  </button>
                </div>
              </div>
            ))}
            <div className="bg-orange-600 p-8 rounded-3xl text-white shadow-xl mt-8">
              <div className="flex justify-between items-center text-2xl font-black">
                <span>Total:</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>

              <button className="w-full mt-6 bg-white text-orange-600 py-4 rounded-2xl font-black text-lg hover:bg-gray-100 transition-all uppercase tracking-tighter shadow-lg">
                Finalizar no MataFome
              </button>

              <button
                onClick={limparCarrinho}
                className="w-full mt-4 text-orange-200 text-sm font-medium hover:text-white transition-colors"
              >
                Esvaziar Carrinho
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Carrinho