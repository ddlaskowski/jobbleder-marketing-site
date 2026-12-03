import Link from "next/link"
import site from "@/components/site/site.module.css"
import styles from "./ehfAnnouncement.module.css"

export default function EhfAnnouncement() {
  return <section id="ehf-home-announcement" aria-labelledby="ehf-announcement-title" className={styles.announcement}>
    <div className={styles.copy}>
      <p className={styles.badge}>Kommer til Jobbleder</p>
      <h2 id="ehf-announcement-title">EHF-fakturering kommer til Jobbleder</h2>
      <p className={styles.intro}>Vi forbereder Jobbleder for fremtidens fakturering.</p>
      <p>Med de nye kravene til elektronisk fakturering fra 2027 blir det stadig viktigere for håndverkere og små bedrifter å ha gode digitale arbeidsverktøy.</p>
      <p>Vi jobber med å gjøre EHF-fakturering til en naturlig del av Jobbleder – fra utført arbeid til ferdig faktura.</p>
    </div>
    <div className={styles.actions}>
      <Link href="/ehf-faktura" className={`${site.button} ${styles.primary}`}>Les mer om EHF-fakturering</Link>
      <Link href="/blogg/nye-krav-til-e-fakturering-2027" className={`${site.textLink} ${styles.secondary}`}>Les om de nye fakturakravene</Link>
      <p className={styles.availability}>EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.</p>
    </div>
  </section>
}
