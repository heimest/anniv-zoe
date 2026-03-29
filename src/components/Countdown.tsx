import { useState, useEffect } from 'react'
import styles from './Countdown.module.css'

/* Cible : 16h00 aujourd'hui */
const TARGET = new Date(new Date().setHours(16, 0, 0, 0))

/** Calcule le temps restant en heures, minutes, secondes */
function getTimeLeft(): { hours: number; minutes: number; seconds: number; done: boolean } {
  const diff = TARGET.getTime() - Date.now()
  if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0, done: true }

  const totalSeconds = Math.floor(diff / 1000)
  const hours   = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return { hours, minutes, seconds, done: false }
}

/** Formate un entier sur 2 chiffres */
const pad = (n: number) => String(n).padStart(2, '0')

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    // Mise à jour chaque seconde
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft())
    }, 1000)

    // Nettoyage à la destruction du composant
    return () => clearInterval(interval)
  }, [])

  return (
    <section className={styles.section} id="countdown">
      <h2 className={styles.title}>Ton cadeau n'est pas encore arrivé. Reviens dans...</h2>

      {timeLeft.done ? (
        /* ===== Compte à rebours terminé ===== */
        <div className={styles.revealed}>
          <span className={styles.stars} aria-hidden="true">⭐</span>
          <p className={styles.revealedMsg}>
            🎁 C'est l'heure Zoé !<br />Va voir ta boîte mail !
          </p>
          <span className={styles.stars} aria-hidden="true">🌟</span>
        </div>
      ) : (
        /* ===== Compte à rebours actif ===== */
        <div className={styles.cards} role="timer" aria-live="polite">
          <div className={styles.card}>
            <span className={styles.number}>{pad(timeLeft.hours)}</span>
            <span className={styles.label}>Heures</span>
          </div>
          <div className={styles.card}>
            <span className={styles.number}>{pad(timeLeft.minutes)}</span>
            <span className={styles.label}>Minutes</span>
          </div>
          <div className={styles.card}>
            <span className={styles.number}>{pad(timeLeft.seconds)}</span>
            <span className={styles.label}>Secondes</span>
          </div>
        </div>
      )}
    </section>
  )
}
