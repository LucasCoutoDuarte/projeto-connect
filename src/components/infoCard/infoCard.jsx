import { Check } from 'lucide-react'
import { useParticipation } from '../../hooks/useParticipation'
import S from './infoCard.module.scss'

function ParticipateButton({ title }) {
  const { isParticipating, toggle } = useParticipation(title)

  return (
    <button
      aria-label={`Quero participar: ${title}`}
      aria-pressed={isParticipating}
      className={`${S.button} ${isParticipating ? S.buttonActive : ''}`}
      onClick={toggle}
      type="button"
    >
      {isParticipating && <Check aria-hidden="true" size={16} />}
      {isParticipating ? 'Interesse marcado' : 'Quero participar'}
    </button>
  )
}

export default function InfoCard({
  image,
  title,
  paragraphs,
  canParticipate = false,
}) {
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
      {canParticipate && <ParticipateButton title={title} />}
    </article>
  )
}
