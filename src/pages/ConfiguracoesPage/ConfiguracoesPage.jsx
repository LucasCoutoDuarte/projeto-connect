import { Field, Form, FormPage } from '../../components/Form/Form'
import { useAuth } from '../../contexts/auth'
import { useForm } from '../../hooks/useForm'
import { api } from '../../services/api'

function ProfileForm() {
  const { updateProfile, user } = useAuth()
  const form = useForm((data) =>
    updateProfile({ ...data, interests: data.interests.split(',') })
  )

  return (
    <Form form={form} submitLabel="Salvar perfil" success="Perfil salvo.">
      <Field
        autoComplete="name"
        defaultValue={user.name}
        error={form.fields.name}
        label="Nome"
        maxLength={100}
        name="name"
      />
      <Field
        defaultValue={user.city}
        error={form.fields.city}
        label="Cidade"
        maxLength={100}
        name="city"
        optional
      />
      <Field
        as="textarea"
        defaultValue={user.bio}
        error={form.fields.bio}
        label="Sobre você"
        maxLength={500}
        name="bio"
        optional
      />
      <Field
        defaultValue={user.interests.join(', ')}
        error={form.fields.interests}
        hint="Separe por vírgulas. Exemplo: Educação, Tecnologia."
        label="Áreas de interesse"
        name="interests"
        optional
      />
    </Form>
  )
}

function PasswordForm() {
  const form = useForm(async (data, element) => {
    await api('PUT', 'conta/senha', data)
    element.reset()
  })

  return (
    <Form
      form={form}
      submitLabel="Trocar senha"
      success="Senha trocada. As sessões em outros aparelhos foram encerradas."
    >
      <Field
        autoComplete="current-password"
        error={form.fields.currentPassword}
        label="Senha atual"
        name="currentPassword"
        type="password"
      />
      <Field
        autoComplete="new-password"
        error={form.fields.newPassword}
        hint="Pelo menos 8 caracteres."
        label="Nova senha"
        minLength={8}
        name="newPassword"
        type="password"
      />
    </Form>
  )
}

function DeleteForm() {
  const { deleteAccount } = useAuth()
  const form = useForm(deleteAccount)

  return (
    <Form danger form={form} submitLabel="Excluir minha conta">
      <Field
        autoComplete="current-password"
        error={form.fields.password}
        hint="A conta e as inscrições são apagadas e não podem ser recuperadas."
        label="Confirme sua senha"
        name="password"
        type="password"
      />
    </Form>
  )
}

export default function ConfiguracoesPage() {
  return (
    <FormPage title="Configurações de conta">
      <ProfileForm />
      <h2>Senha</h2>
      <PasswordForm />
      <h2>Excluir conta</h2>
      <DeleteForm />
    </FormPage>
  )
}
