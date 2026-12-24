import { useState } from 'react'

const STORAGE_KEY = 'projeto-connect:participacoes'

function readAll() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

// Ainda não há back-end: a escolha fica guardada só neste navegador.
export function useParticipation(id) {
  const [isParticipating, setIsParticipating] = useState(() =>
    readAll().includes(id)
  )

  const toggle = () => {
    const next = !isParticipating
    const others = readAll().filter((item) => item !== id)
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(next ? [...others, id] : others)
      )
    } catch {
      // Armazenamento bloqueado: vale só até recarregar a página.
    }
    setIsParticipating(next)
  }

  return { isParticipating, toggle }
}
