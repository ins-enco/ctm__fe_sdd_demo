import styles from './Footer.module.css'

const FOOTER_LINKS = ['Imprint', 'Privacy policy', 'Terms of service', 'T & C']

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.disclaimer}>
        <p>
          CFDs are complex instruments and come with a high risk of losing money rapidly
          due to leverage. Between 74–89% of retail investor accounts lose money when
          trading CFDs. You should consider whether you understand how CFDs work and
          whether you can afford to take the high risk of losing your money.
        </p>
        <p>
          CTM GmbH is registered and regulated. Trading financial instruments carries
          significant risk. Past performance is not indicative of future results. All
          information provided is for informational purposes only and does not constitute
          investment advice.
        </p>
      </div>
      <nav aria-label="Footer navigation">
        <ul className={styles.links}>
          {FOOTER_LINKS.map((link) => (
            <li key={link}>
              <button
                type="button"
                className={styles.link}
                onClick={(e) => e.preventDefault()}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  )
}
