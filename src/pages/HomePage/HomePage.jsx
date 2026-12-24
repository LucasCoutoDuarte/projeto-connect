import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ImageHome from '../../images/imgHome.webp'
import h from './HomePage.module.scss'

const stats = [
  { number: '500+', text: 'Empresas Voluntárias' },
  { number: '1,2 mil+', text: 'Projetos Realizados' },
  { number: '50 mil+', text: 'Vidas Impactadas' },
]

export default function HomePage() {
  return (
    <div className={h.home}>
      <title>Projeto Connect</title>
      <div className={h.HomePageContainer}>
        <section className={h.HomeLeft}>
          <div className={h.elements}>
            <div className={h.text}>
              <h1>Projetos sociais que transformam</h1>
              <p>
                Conectamos sua empresa com projetos sociais impactantes. Juntos,
                criamos mudanças reais na comunidade.
              </p>
            </div>

            <Link className={h.BtnHome} to="/cadastro">
              Cadastrar empresa
              <ArrowRight />
            </Link>
          </div>

          <div className={h.statsContainer}>
            {stats.map((item) => (
              <div className={h.stats} key={item.text}>
                <p className={h.number}>{item.number}</p>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <div className={h.imageHome}>
          <img
            alt="Mãos segurando um globo cercado por bonecos de papel coloridos de mãos dadas."
            fetchPriority="high"
            height="859"
            src={ImageHome}
            width="697"
          />
        </div>
      </div>
    </div>
  )
}
