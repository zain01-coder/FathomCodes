import { useEffect, useRef, useState } from 'react'
import ProjectTypeField from './ProjectTypeField.jsx'
import { budgets } from '../../data/budgets.js'
import { submitContact } from '../../lib/submitContact.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const initialValues = {
  name: '',
  email: '',
  projectType: 'web-app',
  budget: '',
  details: '',
  website: '', // honeypot
}

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email.'
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!values.details.trim()) errors.details = 'Please tell us a little about the project.'
  return errors
}

// Error text sits under its field. The element is always rendered so the
// polite live region is in place before a message arrives.
function FieldError({ id, message }) {
  return (
    <p id={id} aria-live="polite" className="field-error">
      {message}
    </p>
  )
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const fieldRefs = { name: useRef(null), email: useRef(null), details: useRef(null) }
  const successRef = useRef(null)

  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  const update = (field) => (e) => {
    const next = e.target.value
    setValues((v) => ({ ...v, [field]: next }))
    if (errors[field]) setErrors((errs) => ({ ...errs, [field]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (status === 'sending') return

    const found = validate(values)
    setErrors(found)
    const first = ['name', 'email', 'details'].find((f) => found[f])
    if (first) {
      fieldRefs[first].current?.focus()
      return
    }

    // Honeypot filled: almost certainly a bot. Show success, send nothing.
    if (values.website) {
      setStatus('success')
      return
    }

    setStatus('sending')
    try {
      const { website: _honeypot, ...payload } = values
      const result = await submitContact({
        ...payload,
        name: payload.name.trim(),
        email: payload.email.trim(),
        details: payload.details.trim(),
      })
      setStatus(result?.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="py-10">
        <p
          ref={successRef}
          tabIndex={-1}
          role="status"
          className="text-[32px] leading-[1.15] font-semibold tracking-[-0.02em] text-text-high focus:outline-none"
        >
          Message sent.
        </p>
        <p className="mt-3 text-[17px] leading-[1.6] text-text-body">
          Thanks. We'll read it and get back to you.
        </p>
      </div>
    )
  }

  const sending = status === 'sending'
  const fieldProps = (field) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    onChange: update(field),
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
  })

  return (
    <form noValidate onSubmit={handleSubmit} className="contact-form flex flex-col gap-6">
      <div className="grid gap-6 xl:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">Name</label>
          <input
            ref={fieldRefs.name}
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className="field"
            {...fieldProps('name')}
          />
          <FieldError id="contact-name-error" message={errors.name} />
        </div>
        <div>
          <label htmlFor="contact-email" className="field-label">Email</label>
          <input
            ref={fieldRefs.email}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            className="field"
            {...fieldProps('email')}
          />
          <FieldError id="contact-email-error" message={errors.email} />
        </div>
      </div>

      <ProjectTypeField
        value={values.projectType}
        onChange={(projectType) => setValues((v) => ({ ...v, projectType }))}
      />

      <div>
        <label htmlFor="contact-budget" className="field-label">Budget range</label>
        <div className="select-wrap">
          <select
            className="field"
            data-empty={values.budget === '' ? '' : undefined}
            {...fieldProps('budget')}
          >
            <option value="">Select a range</option>
            {budgets.map((b) => (
              <option key={b.value} value={b.value}>{b.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-details" className="field-label">Project details</label>
        <textarea
          ref={fieldRefs.details}
          rows={5}
          placeholder="What are you building, and what should it do?"
          className="field resize-y"
          {...fieldProps('details')}
        />
        <FieldError id="contact-details-error" message={errors.details} />
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it */}
      <div aria-hidden="true" className="honeypot">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={update('website')}
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={sending}
          className="btn-primary h-12 w-full justify-center px-6 text-[15px] lg:w-auto"
        >
          <span key={sending ? 'sending' : 'idle'} data-enter="fade">
            {sending ? 'Sending…' : 'Send Message'}
          </span>
        </button>
        <p aria-live="polite" className="field-error mt-4">
          {status === 'error' && 'Something went wrong. Please try again or email us directly.'}
        </p>
      </div>
    </form>
  )
}
