import AulasTech from '../../images/aulas-tecnologia.webp'
import EsporteInclusao from '../../images/esporte-inclusao.webp'
import MutiraoReciclagem from '../../images/mutirao-reciclagem.webp'
import { activities } from '../../constants/activities'
import InfoCard from '../../components/infoCard/infoCard'
import v from './VolutariadoPage.module.scss'

const voluntariadoInfo = [
  {
    image: MutiraoReciclagem,
    activityId: 'mutirao-reciclagem',
    title: activities['mutirao-reciclagem'],
    paragraphs: [
      'Coletar materiais recicláveis e orientar sobre descarte consciente.',
    ],
  },
  {
    image: AulasTech,
    activityId: 'aulas-tecnologia',
    title: activities['aulas-tecnologia'],
    paragraphs: [
      'Ensinar noções básicas de informática, internet segura e programação. Preparar jovens para o mercado de trabalho digital.',
    ],
  },
  {
    image: EsporteInclusao,
    activityId: 'esporte-inclusao',
    title: activities['esporte-inclusao'],
    paragraphs: [
      'Organizar treinos e jogos que incentivem a participação de todos. Promover disciplina, saúde e trabalho em equipe entre jovens.',
    ],
  },
]

export default function VolutariadoPage() {
  return (
    <section className={v.page}>
      <title>Voluntariado | Projeto Connect</title>
      <h1>Voluntariado</h1>

      <div className={v.cards}>
        {voluntariadoInfo.map((item) => (
          <InfoCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  )
}
