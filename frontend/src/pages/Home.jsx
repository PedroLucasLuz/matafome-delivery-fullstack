import { useState, useEffect } from 'react'
import axios from 'axios'
import Navbar from '../components/Navbar'
import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'

function Home() {
  const [produtos, setProdutos] = useState([])
  const [loading, setLoading] = useState(true)
  const [carrinho, setCarrinho] = useState(() => {
    const salvo = localStorage.getItem('carrinhoMataFome')
    return salvo ? JSON.parse(salvo) : []
  })

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/products/')
      .then(res => { setProdutos(res.data); setLoading(false); })
      .catch(() => setLoading(false))
  }, [])

  useEffect(() => {
    localStorage.setItem('carrinhoMataFome', JSON.stringify(carrinho))
  }, [carrinho])

    const adicionarAoCarrinho = (produto, quantidadeEscolhida) => {
      setCarrinho(prev => {
        const existe = prev.find(i => i.id === produto.id)
        if (existe) {
          return prev.map(i =>
            i.id === produto.id
              ? {...i, quantidade: i.quantidade + quantidadeEscolhida}
              : i
          )
        }
        return [...prev, { ...produto, quantidade: quantidadeEscolhida }]
      })
    }

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-orange-600">Carregando MataFome...</div>

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar quantidadeNoCarrinho={carrinho.reduce((acc, i) => acc + (i.quantidade || 0), 0)} />
      <main className="max-w-6xl mx-auto p-8 flex-grow">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-8">
          O que vamos pedir hoje?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {produtos.map(p => (
            <ProductCard key={p.id} produto={p} aoAdicionar={adicionarAoCarrinho} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Home