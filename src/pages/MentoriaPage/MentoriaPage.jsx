import Acompanhamento from '../../images/acompanhamento.webp'
import CompartilheExperiencia from '../../images/compartilhe-experiencia.webp'
import MentoriaCarreira from '../../images/mentoria-carreira-emprego.webp'
import { activities } from '../../constants/activities'
import InfoCard from '../../components/infoCard/infoCard'
import m from './MentoriaPage.module.scss'

const mentoriaInfo = [
  {
    image: MentoriaCarreira,
    activityId: 'mentoria-carreira',
    title: activities['mentoria-carreira'],
    paragraphs: [
      'Orientação sobre currículo, entrevistas e primeiros passos no mercado de trabalho.',
    ],
  },
  {
    image: CompartilheExperiencia,
    activityId: 'compartilhe-experiencia',
    title: activities['compartilhe-experiencia'],
    paragraphs: ['Oriente jovens e profissionais iniciantes em sua área.'],
  },
  {
    image: Acompanhamento,
    activityId: 'acompanhamento',
    title: activities['acompanhamento'],
    paragraphs: [
      'Participe como guia em jornadas de aprendizado e desenvolvimento.',
    ],
  },
]

export default function MentoriaPage() {
  return (
    <section className={m.page}>
      <title>Mentoria | Projeto Connect</title>
      <h1>Mentoria</h1>

      <div className={m.cards}>
        {mentoriaInfo.map((item) => (
          <InfoCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  )
}
