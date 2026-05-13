import { useState } from 'react'

function ProductCard({ produto, aoAdicionar }) {
  const [quantidade, setQuantidade] = useState(1)
  const [alerta, setAlerta] = useState(false)

  const handleAdd = () => {
    aoAdicionar(produto, quantidade)
    setAlerta(true)
    setTimeout(() => setAlerta(false), 3000)
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all overflow-hidden border border-gray-100 flex flex-col relative">

      {alerta && (
        <div className="absolute top-0 left-0 w-full h-full bg-orange-600/95 backdrop-blur-md z-20 flex flex-col items-center justify-center text-white p-4 text-center animate-fade-in-up">
           <div className="bg-white/20 p-4 rounded-full mb-2">
               <span className="text-4xl">🍔</span>
           </div>
          <p className="font-black text-2xl tracking-tighter">BOA ESCOLHA!</p>
          <p className="text-sm font-medium opacity-90">
            {quantidade}x {produto.name} no carrinho
          </p>
        </div>
      )}
      <div className="relative">
        <img src={produto.image} alt={produto.name} className="w-full h-56 object-cover" />
        <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-orange-600 font-bold shadow-sm">
          R$ {produto.price}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-800">{produto.name}</h3>
        <p className="text-gray-500 mt-2 text-sm line-clamp-2 flex-grow">{produto.description}</p>
        <div className="mt-6 flex gap-2">
          <input
            type="number"
            min="1"
            value={quantidade}
            onChange={(e) => setQuantidade(parseInt(e.target.value) || 1)}
            className="w-16 bg-gray-100 border-none rounded-xl text-center font-bold text-gray-800 focus:ring-2 focus:ring-orange-500"
          />
          <button
            onClick={handleAdd}
            className="flex-grow bg-gray-900 text-white py-3 rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-lg active:scale-95"
          >
            Adicionar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard