import { education, sectionTitles } from '../data/portfolio'
import { Detail, MetaRow, Section, TechList, Tick, Timeline } from './Section'

export function Education() {
  return (
    <Section id="education" title={sectionTitles.education}>
      <Timeline>
        {education.map((edu) => (
          <article key={edu.degree}>
            <h3 className="relative text-xl font-bold leading-snug text-ink">
              <Tick />
              {edu.degree}
            </h3>
            {/* The degree-awarding body gets the emphasis; the college sits beneath it. */}
            <p className="text-xl leading-snug text-ink">{edu.institution}</p>
            {edu.college && <p className="mt-1 text-sm italic leading-relaxed text-muted">{edu.college}</p>}
            <MetaRow left={edu.period} right={edu.location} />

            <dl className="mt-4 space-y-3 sm:space-y-2">
              <Detail label="Grade">
                {edu.grade}
                {edu.honours && <> &middot; {edu.honours}</>}
              </Detail>
              {edu.thesis && <Detail label="Thesis">{edu.thesis}</Detail>}
              {edu.supervisor && <Detail label="Supervisor">{edu.supervisor}</Detail>}
              <Detail label="Coursework">
                <div className="sm:pt-0.5">
                  <TechList items={edu.coursework} label="Coursework" />
                </div>
              </Detail>
            </dl>
          </article>
        ))}
      </Timeline>
    </Section>
  )
}
