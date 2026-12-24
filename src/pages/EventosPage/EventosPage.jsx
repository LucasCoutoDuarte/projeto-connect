import CarreiraPrimeiroEmprego from '../../images/carreira-primeiro-emprego.webp'
import EmpoderamentoJovem from '../../images/empoderando-jovens-futuro.webp'
import TecnologiaTransforma from '../../images/tecnologia-que-transforma.webp'
import InfoCard from '../../components/infoCard/infoCard'
import e from './EventosPage.module.scss'

const eventosInfo = [
  {
    image: EmpoderamentoJovem,
    title: 'Empoderando Jovens para o Futuro',
    paragraphs: [
      'Atividade: Palestra motivacional sobre liderança jovem e transformação social.',
      'Impacto: Inspirar adolescentes a se tornarem agentes de mudança em suas comunidades.',
    ],
  },
  {
    image: TecnologiaTransforma,
    title: 'Tecnologia que Transforma',
    paragraphs: [
      'Atividade: Workshop de introdução à programação e inovação digital.',
      'Impacto: Preparar jovens para o mercado de trabalho através da tecnologia.',
    ],
  },
  {
    image: CarreiraPrimeiroEmprego,
    title: 'Carreira e Primeiro Emprego',
    paragraphs: [
      'Atividade: Palestra com profissionais de RH sobre como preparar currículo, entrevistas e postura no mercado.',
      'Impacto: Ajudar jovens a conquistar oportunidades de trabalho.',
    ],
  },
]

export default function EventosPage() {
  return (
    <section className={e.page}>
      <title>{'Eventos & Palestras | Projeto Connect'}</title>
      <h1>Eventos &amp; Palestras</h1>

      <div className={e.cards}>
        {eventosInfo.map((item) => (
          <InfoCard canParticipate key={item.title} {...item} />
        ))}
      </div>
    </section>
  )
}
