import type { Language } from "@/contexts/language";
import { getContent } from "@/resources/content";
import { interviews } from "@/resources/interviews";
import { Reveal } from "./Reveal";
import styles from "./landing.module.css";
import page from "./interviews.module.css";

export function Interviews({ language }: { language: Language }) {
  const copy = interviews[language];
  const { person, about } = getContent(language);
  const mailLink = `mailto:${person.email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(copy.body)}`;

  return (
    <div className={`${styles.root} ${page.interviews}`}>
      <section className={page.intro}>
        <h1 className={`${styles.pageTitle} ${page.title}`}>{copy.heading}</h1>
        <div>
          <p className={page.lead}>{copy.intro}</p>
          <p>{copy.bio}</p>
          <p className={page.terms}>
            <strong>{copy.singlePrice}</strong> {copy.terms}
          </p>
          <div className={page.actions}>
            <a className={styles.action} href={about.calendar.link}>
              {copy.book}
              <span className={styles.arrow}>→</span>
            </a>
            <a className={styles.textLink} href={copy.pdf}>
              {copy.sample}
            </a>
          </div>
        </div>
      </section>
      <section className={page.row}>
        <Reveal as="h2" className={styles.heading}>
          {copy.question}
        </Reveal>
        <Reveal>
          <p className={page.lead}>{copy.exercise}</p>
          <p>{copy.evidence}</p>
        </Reveal>
      </section>
      <section className={page.row}>
        <Reveal>
          <h2 className={styles.heading}>{copy.agencies}</h2>
          <p>{copy.agencyText}</p>
        </Reveal>
        <Reveal index={1}>
          <h2 className={styles.heading}>{copy.teams}</h2>
          <p>{copy.teamText}</p>
        </Reveal>
      </section>
      <section className={page.row} id="pricing">
        <Reveal as="h2" className={`${styles.pageTitle} ${page.title}`}>
          {copy.pricing}
        </Reveal>
        <div>
          <Reveal>
            <h3 className={styles.subhead}>{copy.single}</h3>
            <strong>{copy.singlePrice}</strong>
            <p>{copy.singleText}</p>
          </Reveal>
          <Reveal>
            <h3 className={styles.subhead}>{copy.role}</h3>
            <strong>{copy.rolePrice}</strong>
            <p>{copy.roleText}</p>
          </Reveal>
          <p>{copy.note}</p>
        </div>
      </section>
      <section className={page.contact} id="contact">
        <h2 className={styles.heading}>{copy.ask}</h2>
        <p>{copy.details}</p>
        <div className={page.actions}>
          <a className={styles.action} href={mailLink}>
            {copy.send}
            <span className={styles.arrow}>→</span>
          </a>
          <a className={styles.textLink} href={about.calendar.link}>
            {copy.book}
          </a>
        </div>
      </section>
    </div>
  );
}
