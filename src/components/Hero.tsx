import styles from './Hero.module.css'

/* Données des confettis : position X, couleur, durée de chute, délai */
const CONFETTI = [
  { left: '5%',  color: '#ff6b9d', duration: '3.2s', delay: '0s'    },
  { left: '10%', color: '#ff9f43', duration: '2.8s', delay: '0.4s'  },
  { left: '18%', color: '#ffd32a', duration: '3.5s', delay: '0.8s'  },
  { left: '25%', color: '#a855f7', duration: '2.6s', delay: '0.2s'  },
  { left: '33%', color: '#00d2d3', duration: '3.8s', delay: '1s'    },
  { left: '40%', color: '#ff6348', duration: '2.9s', delay: '0.6s'  },
  { left: '48%', color: '#ff6b9d', duration: '3.1s', delay: '1.2s'  },
  { left: '55%', color: '#ffd32a', duration: '2.7s', delay: '0.3s'  },
  { left: '63%', color: '#7c3aed', duration: '3.6s', delay: '0.9s'  },
  { left: '70%', color: '#ff9f43', duration: '2.5s', delay: '0.1s'  },
  { left: '78%', color: '#00d2d3', duration: '3.3s', delay: '0.7s'  },
  { left: '85%', color: '#ff6b9d', duration: '2.8s', delay: '1.4s'  },
  { left: '92%', color: '#a855f7', duration: '3.7s', delay: '0.5s'  },
  { left: '15%', color: '#ffd32a', duration: '4s',   delay: '1.6s'  },
  { left: '50%', color: '#ff6348', duration: '3s',   delay: '1.8s'  },
  { left: '72%', color: '#7c3aed', duration: '2.4s', delay: '0.8s'  },
  { left: '28%', color: '#ff9f43', duration: '3.9s', delay: '2s'    },
  { left: '60%', color: '#ff6b9d', duration: '2.6s', delay: '1.1s'  },
  { left: '88%', color: '#ffd32a', duration: '3.4s', delay: '0.4s'  },
  { left: '42%', color: '#00d2d3', duration: '3.2s', delay: '1.5s'  },
]

export default function Hero() {
  const scrollToCountdown = () => {
    document.getElementById('countdown')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={styles.hero} id="hero">
      {/* Arrière-plan décoratif : grand "25" */}
      <span className={styles.bigNumber} aria-hidden="true">25</span>

      {/* Confettis CSS */}
      <div className={styles.confettiWrapper} aria-hidden="true">
        {CONFETTI.map((c, i) => (
          <span
            key={i}
            className={styles.confetti}
            style={{
              left: c.left,
              backgroundColor: c.color,
              '--duration': c.duration,
              '--delay': c.delay,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Contenu principal */}
      <div className={styles.content}>
        <h1 className={styles.title}>
          Joyeux Anniversaire<br />Zoé ! 🎉
        </h1>
        <p className={styles.subtitle}>Aujourd'hui tu as 25 ans ! ✨</p>
        <span className={styles.badge}>🎂 25 ans de bonheur 🎂</span>
      </div>

      {/* Flèche de scroll */}
      <button
        className={styles.scrollArrow}
        onClick={scrollToCountdown}
        aria-label="Faire défiler vers le bas"
      >
        ⬇️
      </button>
    </section>
  )
}
