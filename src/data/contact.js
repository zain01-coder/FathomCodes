// Contact section copy and direct contact details.
// PLACEHOLDERS: replace the bracketed email and WhatsApp values with the real
// ones. While a value is still in [brackets] its row is plain text; once it is
// real, the row becomes a link (mailto: / wa.me) on its own.
export const contact = {
  label: '5 fathoms',
  headingLines: ['Have Something', 'in Mind?'],
  intro: "Tell us what you're planning. Let's figure out how to build it.",
}

export const email = '[hello@yourdomain.com]'
export const whatsapp = '[+00 000 0000000]'

export const isPlaceholder = (value) => /^\[.*\]$/.test(value.trim())

export const directContacts = [
  {
    id: 'email',
    label: 'Email',
    value: email,
    href: isPlaceholder(email) ? null : `mailto:${email}`,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: whatsapp,
    href: isPlaceholder(whatsapp) ? null : `https://wa.me/${whatsapp.replace(/\D/g, '')}`,
  },
]

// Footer "Contact" column. Email and WhatsApp reuse the values above, so
// one edit here updates both the Contact section and the footer.
// PLACEHOLDERS: LinkedIn and GitHub point to "#" until the real profile URLs exist.
export const footerContacts = [
  { id: 'email', label: email, href: directContacts[0].href },
  { id: 'whatsapp', label: `WhatsApp ${whatsapp}`, href: directContacts[1].href, external: true },
  { id: 'linkedin', label: 'LinkedIn', href: '#' },
  { id: 'github', label: 'GitHub', href: '#' },
]

export const projectTypes = [
  { value: 'web-app', label: 'Web app' },
  { value: 'business-website', label: 'Business website' },
  { value: 'ai-integration', label: 'AI integration' },
  { value: 'other', label: 'Other' },
]
