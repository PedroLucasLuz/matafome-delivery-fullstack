import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [erro, setErro] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const resposta = await axios.post('http://127.0.0.1:8000/api/token/', {
        username,
        password
      })

      localStorage.setItem('access_token', resposta.data.access)
      localStorage.setItem('refresh_token', resposta.data.refresh)

      navigate('/')
    } catch (err) {
      setErro('Usuário ou senha inválidos!')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md border border-gray-100">
        <h2 className="text-3xl font-black italic mb-6 text-center">
          <span className="text-orange-600">Mata</span>Fome Login
        </h2>

        {erro && <p className="text-red-500 text-center mb-4 font-bold">{erro}</p>}

        <input
          type="text" placeholder="Seu usuário"
          className="w-full p-4 mb-4 border rounded-2xl outline-none focus:border-orange-600 transition-all"
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password" placeholder="Sua senha"
          className="w-full p-4 mb-6 border rounded-2xl outline-none focus:border-orange-600 transition-all"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="w-full bg-orange-600 text-white p-4 rounded-2xl font-bold hover:bg-orange-700 transition-all">
          Entrar no Sistema
        </button>
      </form>
    </div>
  )
}

export default Login