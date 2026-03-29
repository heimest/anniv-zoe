import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import styles from './GuestBook.module.css'

export const CARD_COLORS = [
  '#ff6b9d',
  '#ff9f43',
  '#a855f7',
  '#00d2d3',
  '#ff6348',
  '#ffd32a',
  '#7c3aed',
]

export interface Message {
  id: string
  name: string
  text: string
  created_at: string
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('fr-FR', {
    day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit',
  })
}

export default function GuestBook() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    /* Chargement initial */
    supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setMessages(data)
        setLoading(false)
      })

    /* Écoute en temps réel : nouveaux messages sans recharger la page */
    const channel = supabase
      .channel('messages')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, payload => {
        setMessages(prev => [payload.new as Message, ...prev])
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'messages' }, payload => {
        setMessages(prev => prev.filter(m => m.id !== payload.old.id))
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [])

  const handleDelete = async (id: string) => {
    // Mise à jour immédiate de l'UI sans attendre Supabase
    setMessages(prev => prev.filter(m => m.id !== id))
    await supabase.from('messages').delete().eq('id', id)
  }

  return (
    <section className={styles.section} id="guestbook">
      <h2 className={styles.title}>Les messages pour Zoé 💌</h2>

      <div className={styles.addBtnWrapper}>
        <Link to="/message" className={styles.addBtn}>
          ✍️ Laisser un message
        </Link>
      </div>

      <div className={styles.messageList}>
        {loading ? (
          <p className={styles.emptyState}>Chargement... ✨</p>
        ) : messages.length === 0 ? (
          <p className={styles.emptyState}>Sois le premier à laisser un message ! 🌟</p>
        ) : (
          messages.map((msg, index) => {
            const color = CARD_COLORS[index % CARD_COLORS.length]
            return (
              <article
                key={msg.id}
                className={styles.messageCard}
                style={{ '--card-color': color } as React.CSSProperties}
              >
                <p className={styles.cardName}>✍️ {msg.name}</p>
                <p className={styles.cardMessage}>{msg.text}</p>
                <p className={styles.cardDate}>{formatDate(msg.created_at)}</p>
                <button
                  className={styles.deleteBtn}
                  onClick={() => handleDelete(msg.id)}
                  aria-label={`Supprimer le message de ${msg.name}`}
                  title="Supprimer"
                >
                  ✕
                </button>
              </article>
            )
          })
        )}
      </div>
    </section>
  )
}
