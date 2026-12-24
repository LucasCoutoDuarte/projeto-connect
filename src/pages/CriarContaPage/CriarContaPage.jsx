import { Link, useLocation } from 'react-router-dom'
import { Field, Form, FormPage } from '../../components/Form/Form'
import { useAuth } from '../../contexts/auth'
import { useAfterLogin } from '../../hooks/useAfterLogin'
import { useForm } from '../../hooks/useForm'

export default function CriarContaPage() {
  const { signup } = useAuth()
  const { state } = useLocation()
  const afterLogin = useAfterLogin()
  const form = useForm(async (data) => {
    await signup(data)
    await afterLogin()
  })

  return (
    <FormPage
      intro="Ao participar de uma atividade, seu nome e e-mail ficam visíveis para a equipe do projeto."
      title="Criar conta"
    >
      <Form form={form} submitLabel="Criar conta">
        <Field
          autoComplete="name"
          error={form.fields.name}
          label="Nome"
          maxLength={100}
          name="name"
        />
        <Field
          autoComplete="email"
          error={form.fields.email}
          label="E-mail"
          name="email"
          type="email"
        />
        <Field
          autoComplete="new-password"
          error={form.fields.password}
          hint="Pelo menos 8 caracteres."
          label="Senha"
          minLength={8}
          name="password"
          type="password"
        />
      </Form>
      <p>
        Já tem conta?{' '}
        <Link state={state} to="/entrar">
          Entrar
        </Link>
      </p>
    </FormPage>
  )
}
