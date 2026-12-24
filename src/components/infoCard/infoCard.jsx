import { Check } from 'lucide-react'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/auth'
import S from './infoCard.module.scss'

function ParticipateButton({ activityId, title }) {
  const { isLoading, participations, setParticipation, user } = useAuth()
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState('')
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isParticipating = participations.includes(activityId)

  const toggle = async () => {
    if (!user) {
      navigate('/entrar', { state: { activityId, from: pathname } })
      return
    }
    setIsSending(true)
    setError('')
    try {
      await setParticipation(activityId, !isParticipating)
    } catch (reason) {
      setError(reason.message)
    }
    setIsSending(false)
  }

  return (
    <>
      <button
        aria-label={`Quero participar: ${title}`}
        aria-pressed={isParticipating}
        className={`${S.button} ${isParticipating ? S.buttonActive : ''}`}
        disabled={isLoading || isSending}
        onClick={toggle}
        type="button"
      >
        {isParticipating && <Check aria-hidden="true" size={16} />}
        {isParticipating ? 'Inscrição feita' : 'Quero participar'}
      </button>
      {error && <p role="alert">{error}</p>}
    </>
  )
}

export default function InfoCard({ activityId, image, title, paragraphs }) {
  return (
    <article className={S.article}>
      {/* Imagem decorativa: o título e o texto já descrevem o cartão. */}
      <img alt="" height="164" src={image} width="357" />
      <div className={S.text}>
        <h2>{title}</h2>
        {paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      {activityId && <ParticipateButton activityId={activityId} title={title} />}
    </article>
  )
}
