import { isPlaceholder } from '../../data/contact.js'

// Text from a case study file. [Bracketed] values are placeholders: they
// render muted and carry data-placeholder so they are easy to find.
export default function Copy({ as: Tag = 'p', value, className = '', ...rest }) {
  const placeholder = typeof value === 'string' && isPlaceholder(value)
  return (
    <Tag {...rest} className={className} data-placeholder={placeholder || undefined}>
      {value}
    </Tag>
  )
}
