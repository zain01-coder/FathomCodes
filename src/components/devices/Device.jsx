// Device frames for case study screenshots. The laptop reuses the Work
// section's .laptop-* styles (16:10 screen); the phone is built from the
// same tokens, border and shadow (9:19.5 screen). With `tilt`, the frame sits
// slightly turned and straightens on hover or keyboard focus of the frame or
// of a .device-trigger around it. No tilt on phones or with reduced motion.
//
// image: { device, src, alt, width, height }. An empty src shows the empty
// frame with "Screenshot coming soon".

function Screen({ image, eager }) {
  if (!image?.src) {
    return <span className="device-empty">Screenshot coming soon</span>
  }
  return (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width || undefined}
      height={image.height || undefined}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className="device-shot"
    />
  )
}

export function Laptop({ image, eager = false, tilt = false, className = '' }) {
  return (
    <div className={`laptop-device ${tilt ? 'device-tilt' : ''} ${className}`}>
      <div className="laptop device-body">
        <div className="laptop-lid">
          <div className="laptop-screen">
            <Screen image={image} eager={eager} />
          </div>
        </div>
        <div className="laptop-base" aria-hidden="true" />
      </div>
    </div>
  )
}

export function Phone({ image, eager = false, tilt = false, className = '' }) {
  return (
    <div className={`phone-device ${tilt ? 'device-tilt' : ''} ${className}`}>
      <div className="phone-body device-body">
        <div className="phone-screen">
          <Screen image={image} eager={eager} />
        </div>
      </div>
    </div>
  )
}

export default function Device({ image, ...props }) {
  return image?.device === 'phone' ? <Phone image={image} {...props} /> : <Laptop image={image} {...props} />
}
