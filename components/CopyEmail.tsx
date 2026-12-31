'use client'

import { useEffect, useState } from 'react'

interface Props {
  email: string
  labels: { copy: string; copied: string; failed: string }
}

export function CopyEmail({ email, labels }: Props) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 4000)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <>
      <button type="button" className="button" onClick={copy}>
        {labels.copy}
      </button>
      <span role="status" className="copy-status">
        {status === 'idle' ? '' : labels[status]}
      </span>
    </>
  )
}
