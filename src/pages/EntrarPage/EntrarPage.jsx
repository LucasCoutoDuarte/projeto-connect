import { Link, useLocation } from 'react-router-dom'
import { Field, Form, FormPage } from '../../components/Form/Form'
import { useAuth } from '../../contexts/auth'
import { useAfterLogin } from '../../hooks/useAfterLogin'
import { useForm } from '../../hooks/useForm'

export default function EntrarPage() {
  const { login } = useAuth()
  const { state } = useLocation()
  const afterLogin = useAfterLogin()
  const form = useForm(async (data) => {
    await login(data)
    await afterLogin()
  })

  return (
    <FormPage
      intro={state?.activityId && 'Entre na sua conta para participar.'}
      title="Entrar"
    >
      <Form form={form} submitLabel="Entrar">
        <Field
          autoComplete="email"
          error={form.fields.email}
          label="E-mail"
          name="email"
          type="email"
        />
        <Field
          autoComplete="current-password"
          error={form.fields.password}
          label="Senha"
          name="password"
          type="password"
        />
      </Form>
      <p>
        Ainda não tem conta?{' '}
        <Link state={state} to="/criar-conta">
          Criar conta
        </Link>
      </p>
    </FormPage>
  )
}
