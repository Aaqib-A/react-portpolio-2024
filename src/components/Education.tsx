import type { ReactNode } from 'react'
import { education, sectionTitles } from '../data/portfolio'
import { MetaRow, Section, TechList, Tick, Timeline } from './Section'

/** One labelled row of an entry's details. The label sits in its own column from `sm` up. */
function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="sm:grid sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-x-4">
      <dt className="text-sm italic text-highlight">{label}</dt>
      <dd className="mt-1 text-[0.9375rem] leading-relaxed text-soft sm:mt-0">{children}</dd>
    </div>
  )
}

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
