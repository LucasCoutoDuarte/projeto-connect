import { Link } from 'react-router-dom'
import a from './AvisoPage.module.scss'

export default function AvisoPage({ title, text }) {
  return (
    <section className={a.aviso}>
      <title>{`${title} | Projeto Connect`}</title>
      <h1>{title}</h1>
      <p>{text}</p>
      <Link className={a.link} to="/">
        Voltar para o início
      </Link>
    </section>
  )
}
