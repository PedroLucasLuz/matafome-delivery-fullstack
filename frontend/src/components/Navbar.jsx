import { Link } from 'react-router-dom'

function Navbar({ quantidadeNoCarrinho }) {
  return (
    <nav className="bg-white shadow-sm p-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-black  italic"><span className="text-orange-600">Mata</span>Fome</h1>
        <Link to="/carrinho" className="bg-orange-600 text-white px-6 py-2 rounded-full font-bold flex items-center gap-2 hover:bg-orange-700 transition-all">
            🛒 {quantidadeNoCarrinho || 0} itens
        </Link>
      </div>
    </nav>
  )
}

export default Navbar