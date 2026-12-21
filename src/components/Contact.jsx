import ContactForm from './contact/ContactForm.jsx'
import { contact, directContacts } from '../data/contact.js'

// A row is a link only once its value is real (see data/contact.js).
// Also used by the case study contact call to action.
export function ContactRow({ item, index }) {
  const Tag = item.href ? 'a' : 'div'
  const linkProps = item.href
    ? { href: item.href, ...(item.id === 'whatsapp' ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }
    : {}

  return (
    <li style={{ '--i': index }} className="relative">
      <span aria-hidden="true" className="contact-rule" />
      <Tag {...linkProps} className="contact-row flex flex-col gap-1 py-6">
        <span className="text-[14px] font-semibold text-accent-light">{item.label}</span>
        <span className="contact-value text-[24px] leading-[1.3] font-medium tracking-[-0.01em] text-text-high">
          {item.value}
        </span>
      </Tag>
    </li>
  )
}

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative scroll-mt-16 border-t border-line bg-bg-base"
    >
      <div className="px-6 py-24 md:px-16">
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-5">
            <div>
              <p className="text-[15px] font-medium text-accent-light">{contact.label}</p>
              <h2
                id="contact-title"
                className="mt-6 text-[40px] leading-[1.03] font-semibold tracking-[-0.035em] text-text-high md:text-[68px] lg:text-[46px] xl:text-[60px] min-[1360px]:text-[68px]"
              >
                {contact.headingLines.map((line, i) => (
                  <span key={line} className="block">
                    {line}
                    {i < contact.headingLines.length - 1 && ' '}
                  </span>
                ))}
              </h2>
              <p className="mt-8 max-w-[430px] text-[19px] leading-[1.6] text-text-body">
                {contact.intro}
              </p>
            </div>

            <ul
              aria-label="Direct contact"
              style={{ '--n': directContacts.length }}
              className="contact-rows relative mt-16"
            >
              {directContacts.map((item, i) => (
                <ContactRow key={item.id} item={item} index={i} />
              ))}
            </ul>
          </div>

          <div
            className="contact-panel col-span-12 mt-16 rounded-panel border border-line bg-bg-section p-6 md:p-10 lg:col-span-6 lg:col-start-7 lg:mt-0"
          >
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
