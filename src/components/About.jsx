import Principle from './about/Principle.jsx'
import TeamMember from './about/TeamMember.jsx'
import { about, principles } from '../data/principles.js'
import { team } from '../data/team.js'

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative scroll-mt-16 border-t border-line bg-bg-base"
    >
      <div className="px-6 py-24 md:px-16">
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-6">
            <p className="text-[15px] font-medium text-accent-light">{about.label}</p>
            <h2
              id="about-title"
              className="mt-6 text-[48px] leading-[1.03] font-semibold tracking-[-0.035em] text-text-high md:text-[68px]"
            >
              {about.headingLines.map((line, i) => (
                <span key={line} className="block">
                  {line}
                  {i < about.headingLines.length - 1 && ' '}
                </span>
              ))}
            </h2>
            <p className="mt-8 max-w-[540px] text-[19px] leading-[1.6] text-text-body">{about.intro}</p>
          </div>

          <ol
            aria-label="How we work"
            style={{ '--n': principles.length }}
            className="principles relative col-span-12 mt-16 lg:col-span-5 lg:col-start-8 lg:mt-11"
          >
            {principles.map((p, i) => (
              <Principle key={p.number} principle={p} index={i} />
            ))}
          </ol>
        </div>

        <div className="mt-16 border-t border-line pt-6 lg:mt-26">
          <p className="text-[15px] text-text-muted">The team</p>
          <div className="team-grid mt-10 grid grid-cols-1 gap-16 lg:grid-cols-3 lg:gap-8">
            {team.map((member, i) => (
              <TeamMember key={member.id} member={member} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
