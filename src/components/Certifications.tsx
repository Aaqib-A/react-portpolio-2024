import { certifications, sectionTitles } from '../data/portfolio'
import { CardLink } from './CardLink'
import { ArrowIcon } from './icons'
import { MetaRow, Section } from './Section'

export function Certifications() {
  return (
    <Section id="certifications" title={sectionTitles.certifications}>
      <div className="grid gap-4 md:grid-cols-2">
        {certifications.map((cert) => (
          <CardLink
            key={cert.url}
            href={cert.url}
            className="group flex flex-col rounded-xl border border-line bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-xl hover:shadow-brand/10"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-medium leading-snug text-ink transition-colors group-hover:text-accent">{cert.name}</h3>
              <ArrowIcon className="mt-1 size-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
            </div>
            <MetaRow left={cert.issuer} right={cert.date} />
            {cert.credentialId && (
              <div className="mt-auto pt-4">
                <p className="flex flex-col items-start gap-1.5 border-t border-line pt-3 text-left">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-muted">Credential ID</span>
                  <code className="rounded-md border border-accent/15 bg-brand-soft px-2 py-0.5 font-mono text-xs break-all text-accent">
                    {cert.credentialId}
                  </code>
                </p>
              </div>
            )}
          </CardLink>
        ))}
      </div>
    </Section>
  )
}
