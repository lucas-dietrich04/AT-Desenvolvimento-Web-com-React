import { useState } from 'react'

// Parte 1 - Exercício 1
// Recebe as props "pergunta" e "resposta".
// A pergunta fica numa DIV visível; a resposta numa DIV oculta
// que o botão mostra/oculta.
export default function Faq({ pergunta, resposta }) {
  const [aberto, setAberto] = useState(false)

  return (
    <div style={card}>
      <div style={perguntaStyle}>{pergunta}</div>

      <button style={botao} onClick={() => setAberto(!aberto)}>
        {aberto ? '− Ocultar resposta' : '+ Mostrar resposta'}
      </button>

      {/* DIV da resposta: existe sempre, mas fica oculta via display:none */}
      <div style={{ ...respostaStyle, display: aberto ? 'block' : 'none' }}>
        {resposta}
      </div>
    </div>
  )
}

const card = {
  maxWidth: 560,
  border: '1px solid #e2e6ea',
  borderRadius: 12,
  padding: 20,
  boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
  fontFamily: 'system-ui, sans-serif',
  background: '#fff',
}

const perguntaStyle = {
  fontSize: 18,
  fontWeight: 600,
  color: '#1f2937',
  marginBottom: 14,
}

const botao = {
  background: '#4f46e5',
  color: '#fff',
  border: 'none',
  borderRadius: 8,
  padding: '8px 16px',
  fontSize: 14,
  fontWeight: 600,
  cursor: 'pointer',
}

const respostaStyle = {
  marginTop: 14,
  padding: 14,
  background: '#f3f4f6',
  borderRadius: 8,
  color: '#374151',
  lineHeight: 1.5,
}
