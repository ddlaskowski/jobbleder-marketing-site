import type { BlogProcessDiagramBlock } from "@/content/blogPosts"
import styles from "./processDiagram.module.css"

export default function ProcessDiagram({ id, label, flows, caption }: BlogProcessDiagramBlock) {
  return <figure className={styles.figure} data-diagram={id} aria-labelledby={`${id}-label`}>
    <p id={`${id}-label`} className={styles.label}>{label}</p>
    <div className={flows.length > 1 ? styles.parallel : styles.single}>
      {flows.map(flow => <div key={flow.title} className={styles.flow}>
        <p className={styles.title}>{flow.title}</p>
        <ol role="list" className={styles.steps}>{flow.steps.map((step, i) => <li key={step}>
          <span className={`${styles.step} ${flow.emphasizeLast && i === flow.steps.length - 1 ? styles.future : ""}`}>{step}</span>
          {i < flow.steps.length - 1 && <span className={styles.arrow} aria-hidden="true">↓</span>}
        </li>)}</ol>
      </div>)}
    </div>
    <figcaption>{caption}</figcaption>
  </figure>
}
