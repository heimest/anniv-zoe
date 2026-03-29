import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { CARD_COLORS } from './GuestBook'
import styles from './GuestBookForm.module.css'

export default function GuestBookForm() {
  const [name, setName]     = useState('')
  const [text, setText]     = useState('')
  const [sent, setSent]     = useState(false)
  const [error, setError]   = useState('')
  const navigate            = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !text.trim()) return

    const { error } = await supabase.from('messages').insert({
      name: name.trim(),
      text: text.trim(),
    })

    if (error) {
      setError("Une erreur s'est produite, réessaie.")
      return
    }

    setSent(true)
    setTimeout(() => navigate('/'), 2500)
  }

  const accentColor = CARD_COLORS[new Date().getMinutes() % CARD_COLORS.length]

  return (
    <div className={styles.page}>
      <div className={styles.bg} aria-hidden="true" />
      <Link to="/" className={styles.backLink}>← Retour</Link>

      <div className={styles.card} style={{ '--accent': accentColor } as React.CSSProperties}>
        {sent ? (
          <div className={styles.confirmation}>
            <span className={styles.confIcon}>🎉</span>
            <p className={styles.confTitle}>Message envoyé !</p>
            <p className={styles.confSub}>Zoé va être ravie 💌</p>
            <p className={styles.confRedirect}>Retour en cours...</p>
          </div>
        ) : (
          <>
            <h1 className={styles.title}>Laisse un message à Zoé ✨</h1>
            <form className={styles.form} onSubmit={handleSubmit}>
              <label className={styles.label}>
                Ton prénom
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Sophie, Lucas..."
                  value={name}
                  onChange={e => setName(e.target.value)}
                  maxLength={50}
                  required
                  autoFocus
                />
              </label>
              <label className={styles.label}>
                Ton message
                <textarea
                  className={styles.textarea}
                  placeholder="Joyeux anniversaire Zoé ! ..."
                  value={text}
                  onChange={e => setText(e.target.value)}
                  maxLength={400}
                  required
                />
                <span className={styles.charCount}>{text.length}/400</span>
              </label>
              {error && <p className={styles.error}>{error}</p>}
              <button type="submit" className={styles.submit}>
                Envoyer 💌
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
