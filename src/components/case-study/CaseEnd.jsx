import { ContactRow } from '../Contact.jsx'
import { contact, directContacts } from '../../data/contact.js'

// Full-width row to the next case study. Hover: the row steps one surface
// lighter, the arrow turns accent and slides.
export function NextProject({ next }) {
  if (!next) return null
  return (
    <nav aria-label="Next project" className="border-t border-line">
      <a
        href={`/work/${next.slug}`}
        className="cs-next grid grid-cols-[1fr_auto] items-end gap-6 px-6 py-16 md:px-16 md:py-24"
      >
        <span>
          <span className="block text-[15px] text-text-muted">Next project</span>
          <span className="mt-4 block font-display text-[36px] leading-[1.1] font-medium text-text-high md:text-[56px]">
            {next.name}
          </span>
        </span>
        <span aria-hidden="true" className="cs-next-arrow font-display text-[36px] leading-[1.1] md:text-[56px]">
          →
        </span>
      </a>
    </nav>
  )
}

// Contact call to action: the Contact section's heading, intro and direct
// rows, with the site's one button leading to the form on the home page.
export function CaseCta() {
  return (
    <section aria-labelledby="cs-contact-title" className="border-t border-line bg-bg-base">
      <div className="grid grid-cols-12 gap-x-6 px-6 py-24 md:px-16">
        <div className="col-span-12 lg:col-span-6">
          <h2
            id="cs-contact-title"
            className="text-[40px] leading-[1.03] font-semibold tracking-[-0.035em] text-text-high md:text-[56px]"
          >
            {contact.headingLines.join(' ')}
          </h2>
          <p className="mt-8 max-w-[430px] text-[19px] leading-[1.6] text-text-body">{contact.intro}</p>
          <a href="/#contact" className="btn-primary mt-10 h-12 px-6 text-[15px]">
            <span>Start a project</span>
          </a>
        </div>
        <ul aria-label="Direct contact" className="contact-rows relative col-span-12 mt-16 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:self-end">
          {directContacts.map((item, i) => (
            <ContactRow key={item.id} item={item} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
