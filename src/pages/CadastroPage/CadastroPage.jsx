import { Field, Form, FormPage } from '../../components/Form/Form'
import { useForm } from '../../hooks/useForm'
import { api } from '../../services/api'

export default function CadastroPage() {
  const form = useForm(async (data, element) => {
    await api('POST', 'empresas', data)
    element.reset()
  })
  const { fields } = form

  return (
    <FormPage
      intro="Conte quem é a sua empresa. Os dados ficam visíveis só para a equipe do projeto."
      title="Cadastrar empresa"
    >
      <Form
        form={form}
        submitLabel="Cadastrar empresa"
        success="Empresa cadastrada. Obrigado por participar!"
      >
        <Field
          autoComplete="organization"
          error={fields.name}
          label="Nome da empresa"
          maxLength={150}
          name="name"
        />
        <Field
          error={fields.cnpj}
          label="CNPJ"
          maxLength={18}
          name="cnpj"
          placeholder="00.000.000/0000-00"
        />
        <Field
          autoComplete="name"
          error={fields.contactName}
          label="Pessoa de contato"
          maxLength={100}
          name="contactName"
        />
        <Field
          autoComplete="email"
          error={fields.email}
          label="E-mail"
          name="email"
          type="email"
        />
        <Field
          autoComplete="tel"
          error={fields.phone}
          label="Telefone com DDD"
          maxLength={20}
          name="phone"
          type="tel"
        />
        <Field
          error={fields.city}
          label="Cidade"
          maxLength={100}
          name="city"
        />
        <Field
          as="textarea"
          error={fields.message}
          label="Como a empresa quer ajudar?"
          maxLength={1000}
          name="message"
          optional
        />
      </Form>
    </FormPage>
  )
}
