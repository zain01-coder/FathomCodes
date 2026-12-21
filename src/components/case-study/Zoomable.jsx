import Device from '../devices/Device.jsx'

// A device frame that opens the image viewer when clicked. Empty frames
// ("Screenshot coming soon") have nothing to enlarge, so they stay plain.
export default function Zoomable({ image, label, onOpen, className = '' }) {
  if (!image?.src || !onOpen) {
    return <Device image={image} className={className} />
  }
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={`View larger: ${label || image.alt}`}
      onClick={(e) => onOpen(image, label, e.currentTarget)}
      className="device-trigger block w-full cursor-zoom-in text-left"
    >
      <Device image={image} className={className} />
    </button>
  )
}
