import { useState } from 'react'

// Envia os campos do formulário e guarda o andamento, os erros e o sucesso.
export function useForm(submit) {
  const [state, setState] = useState({ status: 'idle', fields: {} })

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setState({ status: 'sending', fields: {} })
    try {
      await submit(data, form)
      setState({ status: 'done', fields: {} })
    } catch (error) {
      setState({
        status: 'error',
        message: error.message,
        fields: error.fields ?? {},
      })
      const [first] = Object.keys(error.fields ?? {})
      if (first) form.elements[first]?.focus()
    }
  }

  return { ...state, isSending: state.status === 'sending', onSubmit }
}
