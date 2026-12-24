import { useEffect, useState } from 'react'
import { activities } from '../../constants/activities'
import { api } from '../../services/api'
import p from './PainelPage.module.scss'

const formatDate = (date) => new Date(date).toLocaleDateString('pt-BR')

function Table({ columns, empty, rows, title }) {
  return (
    <section className={p.block}>
      <h2>{title}</h2>
      {rows.length === 0 ? (
        <p>{empty}</p>
      ) : (
        <div className={p.scroll}>
          <table>
            <thead>
              <tr>
                {columns.map(([label]) => (
                  <th key={label} scope="col">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.cnpj ?? `${row.email}-${row.activityId}`}>
                  {columns.map(([label, read]) => (
                    <td key={label}>{read(row)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

const participationColumns = [
  ['Data', (row) => formatDate(row.createdAt)],
  ['Atividade', (row) => activities[row.activityId] ?? row.activityId],
  ['Nome', (row) => row.name],
  ['E-mail', (row) => row.email],
]

const companyColumns = [
  ['Data', (row) => formatDate(row.createdAt)],
  ['Empresa', (row) => row.name],
  ['CNPJ', (row) => row.cnpj],
  ['Contato', (row) => row.contactName],
  ['E-mail', (row) => row.email],
  ['Telefone', (row) => row.phone],
  ['Cidade', (row) => row.city],
  ['Mensagem', (row) => row.message],
]

export default function PainelPage() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api('GET', 'painel').then(setData, (reason) => setError(reason.message))
  }, [])

  return (
    <div className={p.page}>
      <title>Painel | Projeto Connect</title>
      <h1>Painel</h1>
      {error && <p role="alert">{error}</p>}
      {data && (
        <>
          <Table
            columns={participationColumns}
            empty="Ninguém se inscreveu ainda."
            rows={data.participations}
            title="Inscrições"
          />
          <Table
            columns={companyColumns}
            empty="Nenhuma empresa cadastrada ainda."
            rows={data.companies}
            title="Empresas"
          />
        </>
      )}
    </div>
  )
}
