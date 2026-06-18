import { Routes, Route, NavLink } from 'react-router-dom'
import {
  Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8, Q9, Q10, Q11, Q12,
  AdminSelecionado, AdminDesligado, BrasilSelecionado, FormPreenchido,
} from './pages.jsx'

const menu = [
  { to: '/q1', label: 'Q1 - Pergunta/Resposta' },
  { to: '/q2', label: 'Q2 - Inline Event' },
  { to: '/q3', label: 'Q3 - Função de Evento' },
  { to: '/q4', label: 'Q4 - Desvantagens Inline' },
  { to: '/q5', label: 'Q5 - Checkbox Admin' },
  { to: '/q6', label: 'Q6 - Países' },
  { to: '/q7', label: 'Q7 - Produtos (Faker)' },
  { to: '/q8', label: 'Q8 - Categorias de Pratos' },
  { to: '/q9', label: 'Q9 - Formulário useState' },
  { to: '/q10', label: 'Q10 - Form + Validações' },
  { to: '/q11', label: 'Q11 - react-hook-form' },
  { to: '/q12', label: 'Q12 - RHF + Validações' },
  // Parte 4 - Ex2, Ex3, Ex4
  { to: '/admin-selecionado', label: 'Administrador Selecionado' },
  { to: '/admin-desligado', label: 'Administrador Desligado' },
  { to: '/brasil', label: 'Brasil Selecionado' },
  { to: '/form-preenchido', label: 'Formulário Preenchido' },
]

export default function App() {
  return (
    <div style={{ display: 'flex', fontFamily: 'system-ui, sans-serif' }}>
      <nav style={nav}>
        {menu.map((m) => (
          <NavLink
            key={m.to}
            to={m.to}
            style={({ isActive }) => ({
              ...link,
              background: isActive ? '#e0e7ff' : 'transparent',
              fontWeight: isActive ? 700 : 400,
            })}
          >
            {m.label}
          </NavLink>
        ))}
      </nav>

      <main style={{ padding: 24, flex: 1 }}>
        <Routes>
          <Route path="/" element={<h2>Selecione uma questão no menu</h2>} />
          <Route path="/q1" element={<Q1 />} />
          <Route path="/q2" element={<Q2 />} />
          <Route path="/q3" element={<Q3 />} />
          <Route path="/q4" element={<Q4 />} />
          <Route path="/q5" element={<Q5 />} />
          <Route path="/q6" element={<Q6 />} />
          <Route path="/q7" element={<Q7 />} />
          <Route path="/q8" element={<Q8 />} />
          <Route path="/q9" element={<Q9 />} />
          <Route path="/q10" element={<Q10 />} />
          <Route path="/q11" element={<Q11 />} />
          <Route path="/q12" element={<Q12 />} />
          <Route path="/admin-selecionado" element={<AdminSelecionado />} />
          <Route path="/admin-desligado" element={<AdminDesligado />} />
          <Route path="/brasil" element={<BrasilSelecionado />} />
          <Route path="/form-preenchido" element={<FormPreenchido />} />
        </Routes>
      </main>
    </div>
  )
}

const nav = {
  width: 230,
  minHeight: '100vh',
  borderRight: '1px solid #e5e7eb',
  padding: 12,
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
  background: '#fafafa',
}

const link = {
  padding: '8px 10px',
  borderRadius: 6,
  textDecoration: 'none',
  color: '#1f2937',
  fontSize: 14,
}
