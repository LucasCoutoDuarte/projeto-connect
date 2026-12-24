import InstitutoConectaJovem from '../../images/instituto-conecta-jovem.webp'
import InstitutoGrandeFamilia from '../../images/instituto-grande-familia.webp'
import ProjetoFuturoNaEscola from '../../images/projeto-futuro-escola.webp'
import InfoCard from '../../components/infoCard/infoCard'
import d from './DoacaoPage.module.scss'

const doacaoInfo = [
  {
    image: InstitutoGrandeFamilia,
    title: 'Instituto Grande Família',
    paragraphs: [
      'Contribua com alimentos não perecíveis e ajude famílias em situação de vulnerabilidade.',
    ],
  },
  {
    image: ProjetoFuturoNaEscola,
    title: 'Projeto Futuro na Escola',
    paragraphs: [
      'Doe livros, cadernos, lápis, mochilas e canetas para ajudar jovens a continuarem seus estudos com mais estrutura.',
    ],
  },
  {
    image: InstitutoConectaJovem,
    title: 'Instituto Conecta Jovem',
    paragraphs: [
      'Doe computadores usados, tablets ou celulares em bom estado para permitir que jovens tenham acesso ao mundo digital e novas oportunidades.',
    ],
  },
]

export default function DoacaoPage() {
  return (
    <section className={d.page}>
      <title>Doação | Projeto Connect</title>
      <h1>Doação</h1>

      <div className={d.cards}>
        {doacaoInfo.map((item) => (
          <InfoCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  )
}
