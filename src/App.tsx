import { useState } from "react"
import type { Cep } from "./types/Cep"
import api from "./services/api"
import "./App.css"

function App() {
  const [cep, setCep] = useState<string>("")
  const [endereco, setEndereco] = useState<Cep | null>(null)
  const [erro, setErro] = useState<string>("")

  async function BuscarDados() {
    try {
      setErro("")
      setEndereco(null)

      const cleanCep = cep.replace(/\D/g, "")

      if (cleanCep.length !== 8) {
        setErro("CEP deve ter 8 dígitos.")
        return
      }

      const response = await api.get(`/${cleanCep}/json`)

      if (response.data.erro) {
        setErro("CEP não encontrado.")
        return
      }

      setEndereco(response.data)
    } catch {
      setErro("Erro ao consultar o CEP.")
    }
  }

  return (
    <div className="container">
      <h1 className="titulo">Busca CEP</h1>

      <div className="input-area">
        <input
          value={cep}
          onChange={e => setCep(e.target.value)}
          className="input"
          placeholder="Digite o CEP"
        />
        <button className="botao" onClick={BuscarDados}>
          Consultar
        </button>
      </div>

      {erro && <p className="erro">{erro}</p>}

      {endereco && (
        <div className="card">
          <p><strong>Rua:</strong> {endereco.logradouro}</p>
          <p><strong>Bairro:</strong> {endereco.bairro}</p>
          <p><strong>Cidade:</strong> {endereco.localidade}</p>
          <p><strong>Sigla:</strong> {endereco.uf}</p>
        </div>
      )}
    </div>
  )
}

export default App
