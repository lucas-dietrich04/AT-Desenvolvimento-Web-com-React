import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { faker } from '@faker-js/faker'
import Faq from './Faq.jsx'

const box = { fontFamily: 'system-ui, sans-serif', maxWidth: 560 }
const input = { padding: 8, border: '1px solid #ccc', borderRadius: 6, width: '100%', marginTop: 4 }
const label = { display: 'block', marginTop: 12, fontWeight: 600 }
const erro = { color: '#dc2626', fontSize: 13, marginTop: 4 }

/* ===================== PARTE 1 ===================== */

// Q1 - componente Faq com pergunta/resposta
export function Q1() {
  return (
    <div style={box}>
      <h2>Questão 1 — Componente Pergunta/Resposta</h2>
      <Faq
        pergunta="Qual a diferença entre props e state no React?"
        resposta="Props são dados passados de um componente pai para um filho e são imutáveis dentro do filho. State é o estado interno do componente, gerenciado por ele mesmo e que pode mudar ao longo do tempo."
      />
    </div>
  )
}

// Q2 - inline event
export function Q2() {
  return (
    <div style={box}>
      <h2>Questão 2 — Inline Event</h2>
      <p>O tratamento do evento é escrito diretamente no JSX.</p>
      <button onClick={() => alert('Botão clicado (inline event)!')}>
        Clique aqui
      </button>
    </div>
  )
}

// Q3 - função de tratamento de eventos
export function Q3() {
  function tratarClique() {
    alert('Botão clicado (função de tratamento)!')
  }

  return (
    <div style={box}>
      <h2>Questão 3 — Função de Tratamento de Eventos</h2>
      <p>O evento chama uma função separada.</p>
      <button onClick={tratarClique}>Clique aqui</button>
    </div>
  )
}

// Q4 - Faq com a pergunta sobre desvantagens do inline event
export function Q4() {
  return (
    <div style={box}>
      <h2>Questão 4 — Desvantagens do Inline Event</h2>
      <Faq
        pergunta="Quais são as desvantagens de implementar um inline event?"
        resposta="Inline events misturam a lógica de tratamento com o JSX (marcação), o que reduz a legibilidade e a organização do código. A cada renderização do componente uma nova função é criada, o que pode prejudicar a performance, principalmente em listas grandes. Além disso, dificultam o reuso da mesma lógica em vários elementos e tornam a manutenção e os testes mais trabalhosos."
      />
    </div>
  )
}

/* ===================== PARTE 2 ===================== */

// Q5 - checkbox Administrador (aceita valor inicial p/ Parte 4)
export function Q5({ inicial = false }) {
  const [admin, setAdmin] = useState(inicial)

  return (
    <div style={box}>
      <h2>Questão 5 — Checkbox Administrador</h2>
      <label>
        <input
          type="checkbox"
          checked={admin}
          onChange={(e) => setAdmin(e.target.checked)}
        />{' '}
        Administrador
      </label>
      <p>
        {admin
          ? 'O usuário atual é Administrador'
          : 'O usuário atual é Colaborador'}
      </p>
    </div>
  )
}

const PAISES_FALLBACK = [
  { nome: 'Afghanistan', code: 'AFG' }, { nome: 'Albania', code: 'ALB' },
  { nome: 'Algeria', code: 'DZA' }, { nome: 'Argentina', code: 'ARG' },
  { nome: 'Australia', code: 'AUS' }, { nome: 'Austria', code: 'AUT' },
  { nome: 'Belgium', code: 'BEL' }, { nome: 'Bolivia', code: 'BOL' },
  { nome: 'Brazil', code: 'BRA' }, { nome: 'Canada', code: 'CAN' },
  { nome: 'Chile', code: 'CHL' }, { nome: 'China', code: 'CHN' },
  { nome: 'Colombia', code: 'COL' }, { nome: 'Cuba', code: 'CUB' },
  { nome: 'Denmark', code: 'DNK' }, { nome: 'Ecuador', code: 'ECU' },
  { nome: 'Egypt', code: 'EGY' }, { nome: 'Finland', code: 'FIN' },
  { nome: 'France', code: 'FRA' }, { nome: 'Germany', code: 'DEU' },
  { nome: 'Greece', code: 'GRC' }, { nome: 'Hungary', code: 'HUN' },
  { nome: 'India', code: 'IND' }, { nome: 'Indonesia', code: 'IDN' },
  { nome: 'Iran', code: 'IRN' }, { nome: 'Iraq', code: 'IRQ' },
  { nome: 'Ireland', code: 'IRL' }, { nome: 'Israel', code: 'ISR' },
  { nome: 'Italy', code: 'ITA' }, { nome: 'Japan', code: 'JPN' },
  { nome: 'Jordan', code: 'JOR' }, { nome: 'Kenya', code: 'KEN' },
  { nome: 'Mexico', code: 'MEX' }, { nome: 'Morocco', code: 'MAR' },
  { nome: 'Netherlands', code: 'NLD' }, { nome: 'New Zealand', code: 'NZL' },
  { nome: 'Nigeria', code: 'NGA' }, { nome: 'Norway', code: 'NOR' },
  { nome: 'Pakistan', code: 'PAK' }, { nome: 'Paraguay', code: 'PRY' },
  { nome: 'Peru', code: 'PER' }, { nome: 'Philippines', code: 'PHL' },
  { nome: 'Poland', code: 'POL' }, { nome: 'Portugal', code: 'PRT' },
  { nome: 'Romania', code: 'ROU' }, { nome: 'Russia', code: 'RUS' },
  { nome: 'Saudi Arabia', code: 'SAU' }, { nome: 'South Africa', code: 'ZAF' },
  { nome: 'South Korea', code: 'KOR' }, { nome: 'Spain', code: 'ESP' },
  { nome: 'Sweden', code: 'SWE' }, { nome: 'Switzerland', code: 'CHE' },
  { nome: 'Turkey', code: 'TUR' }, { nome: 'Ukraine', code: 'UKR' },
  { nome: 'United Kingdom', code: 'GBR' }, { nome: 'United States', code: 'USA' },
  { nome: 'Uruguay', code: 'URY' }, { nome: 'Venezuela', code: 'VEN' },
  { nome: 'Vietnam', code: 'VNM' },
]

// Q6 - dropdown de países (restcountries) - aceita país inicial p/ Parte 4
export function Q6({ paisInicial = '' }) {
  const [paises, setPaises] = useState([])
  const [selecionado, setSelecionado] = useState('')

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name,cca3')
      .then((r) => {
        if (!r.ok) throw new Error('API indisponivel')
        return r.json()
      })
      .then((data) => {
        const lista = data
          .map((p) => ({ nome: p.name.common, code: p.cca3 }))
          .sort((a, b) => a.nome.localeCompare(b.nome))
        setPaises(lista)
        if (paisInicial) {
          const achado = lista.find((p) => p.nome === paisInicial)
          if (achado) setSelecionado(achado.code)
        }
      })
      .catch(() => {
        setPaises(PAISES_FALLBACK)
        if (paisInicial) {
          const achado = PAISES_FALLBACK.find((p) => p.nome === paisInicial)
          if (achado) setSelecionado(achado.code)
        }
      })
  }, [paisInicial])

  return (
    <div style={box}>
      <h2>Questão 6 — Países do Mundo</h2>
      <select
        style={input}
        value={selecionado}
        onChange={(e) => setSelecionado(e.target.value)}
      >
        <option value="">Selecione um país</option>
        {paises.map((p) => (
          <option key={p.code} value={p.code}>
            {p.nome}
          </option>
        ))}
      </select>
    </div>
  )
}

// Q7 - filtro de 100 produtos gerados pelo Faker
export function Q7() {
  // gera os 100 nomes uma única vez
  const [produtos] = useState(() =>
    Array.from({ length: 100 }, () => faker.commerce.productName())
  )
  const [busca, setBusca] = useState('')

  const filtrados = produtos.filter((p) =>
    p.toLowerCase().startsWith(busca.toLowerCase())
  )

  return (
    <div style={box}>
      <h2>Questão 7 — Filtro de Produtos (Faker)</h2>
      <input
        style={input}
        placeholder="Digite para filtrar..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />
      <ul>
        {filtrados.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </div>
  )
}

// Q8 - categorias de pratos (themealdb): descrição + imagem
export function Q8() {
  const [categorias, setCategorias] = useState([])
  const [selecionada, setSelecionada] = useState('')

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
      .then((r) => r.json())
      .then((data) => setCategorias(data.categories))
  }, [])

  const cat = categorias.find((c) => c.strCategory === selecionada)

  return (
    <div style={box}>
      <h2>Questão 8 — Categorias de Pratos</h2>
      <select
        style={input}
        value={selecionada}
        onChange={(e) => setSelecionada(e.target.value)}
      >
        <option value="">Selecione uma categoria</option>
        {categorias.map((c) => (
          <option key={c.idCategory} value={c.strCategory}>
            {c.strCategory}
          </option>
        ))}
      </select>

      {cat && (
        <div style={{ marginTop: 16 }}>
          <img src={cat.strCategoryThumb} alt={cat.strCategory} width={120} />
          <p>{cat.strCategoryDescription}</p>
        </div>
      )}
    </div>
  )
}

/* ===================== PARTE 3 ===================== */

// Q9 - formulário com useState (aceita valores iniciais p/ Parte 4)
export function Q9({ inicial = { nome: '', email: '', telefone: '' } }) {
  const [dados, setDados] = useState(inicial)
  const [json, setJson] = useState(null)

  const onChange = (e) =>
    setDados({ ...dados, [e.target.name]: e.target.value })

  const submit = () => setJson(JSON.stringify(dados, null, 2))

  return (
    <div style={box}>
      <h2>Questão 9 — Formulário (useState)</h2>
      <label style={label}>Nome</label>
      <input style={input} name="nome" value={dados.nome} onChange={onChange} />
      <label style={label}>Email</label>
      <input style={input} name="email" value={dados.email} onChange={onChange} />
      <label style={label}>Telefone</label>
      <input style={input} name="telefone" value={dados.telefone} onChange={onChange} />

      <button style={{ marginTop: 16 }} onClick={submit}>
        Enviar
      </button>

      {json && <pre>{json}</pre>}
    </div>
  )
}

// Q10 - formulário com useState + validações
export function Q10() {
  const [dados, setDados] = useState({ nome: '', email: '', telefone: '' })
  const [erros, setErros] = useState({})
  const [json, setJson] = useState(null)

  const onChange = (e) =>
    setDados({ ...dados, [e.target.name]: e.target.value })

  const submit = () => {
    const e = {}
    if (!dados.nome.trim()) e.nome = 'Nome é obrigatório'
    if (!dados.email.trim()) e.email = 'Email é obrigatório'
    if (dados.telefone && !/^\d+$/.test(dados.telefone))
      e.telefone = 'Telefone deve ser numérico'

    setErros(e)
    if (Object.keys(e).length === 0) setJson(JSON.stringify(dados, null, 2))
    else setJson(null)
  }

  return (
    <div style={box}>
      <h2>Questão 10 — Formulário com Validações (useState)</h2>
      <label style={label}>Nome *</label>
      <input style={input} name="nome" value={dados.nome} onChange={onChange} />
      {erros.nome && <div style={erro}>{erros.nome}</div>}

      <label style={label}>Email *</label>
      <input style={input} name="email" value={dados.email} onChange={onChange} />
      {erros.email && <div style={erro}>{erros.email}</div>}

      <label style={label}>Telefone</label>
      <input style={input} name="telefone" value={dados.telefone} onChange={onChange} />
      {erros.telefone && <div style={erro}>{erros.telefone}</div>}

      <button style={{ marginTop: 16 }} onClick={submit}>
        Enviar
      </button>

      {json && <pre>{json}</pre>}
    </div>
  )
}

// Q11 - formulário da Q9 usando react-hook-form
export function Q11() {
  const { register, handleSubmit } = useForm()
  const [json, setJson] = useState(null)

  const onSubmit = (data) => setJson(JSON.stringify(data, null, 2))

  return (
    <div style={box}>
      <h2>Questão 11 — Formulário (react-hook-form)</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label style={label}>Nome</label>
        <input style={input} {...register('nome')} />

        <label style={label}>Email</label>
        <input style={input} {...register('email')} />

        <label style={label}>Telefone</label>
        <input style={input} {...register('telefone')} />

        <button style={{ marginTop: 16 }} type="submit">
          Enviar
        </button>
      </form>

      {json && <pre>{json}</pre>}
    </div>
  )
}

// Q12 - formulário da Q10 com react-hook-form + validações
export function Q12() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const [json, setJson] = useState(null)

  const onSubmit = (data) => setJson(JSON.stringify(data, null, 2))

  return (
    <div style={box}>
      <h2>Questão 12 — react-hook-form com Validações</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label style={label}>Nome *</label>
        <input style={input} {...register('nome', { required: 'Nome é obrigatório' })} />
        {errors.nome && <div style={erro}>{errors.nome.message}</div>}

        <label style={label}>Email *</label>
        <input style={input} {...register('email', { required: 'Email é obrigatório' })} />
        {errors.email && <div style={erro}>{errors.email.message}</div>}

        <label style={label}>Telefone</label>
        <input
          style={input}
          {...register('telefone', {
            pattern: { value: /^\d+$/, message: 'Telefone deve ser numérico' },
          })}
        />
        {errors.telefone && <div style={erro}>{errors.telefone.message}</div>}

        <button style={{ marginTop: 16 }} type="submit">
          Enviar
        </button>
      </form>

      {json && <pre>{json}</pre>}
    </div>
  )
}

/* ============ PARTE 4 — variações via rota ============ */

export const AdminSelecionado = () => <Q5 inicial={true} />
export const AdminDesligado = () => <Q5 inicial={false} />
export const BrasilSelecionado = () => <Q6 paisInicial="Brazil" />
export const FormPreenchido = () => (
  <Q9 inicial={{ nome: 'Lucas', email: 'lucas@email.com', telefone: '48999999999' }} />
)
