import { useId } from 'react'
import f from './Form.module.scss'

export function Field({
  as = 'input',
  error,
  hint,
  label,
  optional = false,
  ...props
}) {
  const Control = as
  const id = useId()
  const hintId = `${id}-dica`
  const errorId = `${id}-erro`
  const describedBy = [hint && hintId, error && errorId]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={f.field}>
      <label htmlFor={id}>
        {label}
        {optional && <span className={f.optional}> (opcional)</span>}
      </label>
      <Control
        aria-describedby={describedBy || undefined}
        aria-invalid={Boolean(error)}
        id={id}
        required={!optional}
        {...props}
      />
      {hint && (
        <p className={f.hint} id={hintId}>
          {hint}
        </p>
      )}
      {error && (
        <p className={f.fieldError} id={errorId}>
          {error}
        </p>
      )}
    </div>
  )
}

export function Form({ children, danger, form, submitLabel, success }) {
  return (
    <form className={f.form} onSubmit={form.onSubmit}>
      {children}
      <div aria-live="polite">
        {form.status === 'error' && <p className={f.error}>{form.message}</p>}
        {form.status === 'done' && success && (
          <p className={f.success}>{success}</p>
        )}
      </div>
      <button
        className={`${f.submit} ${danger ? f.danger : ''}`}
        disabled={form.isSending}
        type="submit"
      >
        {form.isSending ? 'Enviando…' : submitLabel}
      </button>
    </form>
  )
}

export function FormPage({ children, intro, title }) {
  return (
    <section className={f.page}>
      <title>{`${title} | Projeto Connect`}</title>
      <h1>{title}</h1>
      {intro && <p className={f.intro}>{intro}</p>}
      {children}
    </section>
  )
}
