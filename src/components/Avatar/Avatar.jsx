import { useState } from 'react'
import a from './Avatar.module.scss'

function getInitials(name) {
  const parts = name.trim().split(/\s+/)
  return (parts[0][0] + (parts.length > 1 ? parts.at(-1)[0] : '')).toUpperCase()
}

// Decorativo: o nome da pessoa sempre aparece em texto ao lado.
export default function Avatar({ name, src, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <span aria-hidden="true" className={`${a.avatar} ${className}`}>
        {getInitials(name)}
      </span>
    )
  }

  return (
    <img
      alt=""
      className={`${a.avatar} ${className}`}
      onError={() => setFailed(true)}
      src={src}
    />
  )
}
