import { useEffect, useRef } from 'react'
import Device from '../devices/Device.jsx'
import Copy from './Copy.jsx'

// Larger view of one screenshot, in a native <dialog>: Escape closes it
// (browser default), so does a click anywhere outside the frame and caption.
// Focus goes to Close on open and back to the screen that opened it on close.
export default function ImageViewer({ view, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (view && dialog && !dialog.open) dialog.showModal()
  }, [view])

  const close = () => ref.current?.close()

  const onClick = (e) => {
    if (!e.target.closest('[data-viewer-keep]')) close()
  }

  const phone = view?.image.device === 'phone'

  return (
    <dialog
      ref={ref}
      className="viewer"
      aria-label={view ? `Screenshot: ${view.label || view.image.alt}` : 'Screenshot'}
      onClose={onClose}
      onClick={onClick}
    >
      {view && (
        <>
          <button
            type="button"
            onClick={close}
            className="viewer-close absolute top-6 right-6 h-10 px-4 text-[15px] font-medium"
          >
            Close
          </button>
          <figure className="viewer-figure flex flex-col items-center">
            <div data-viewer-keep className={phone ? 'viewer-phone' : 'viewer-laptop'}>
              <Device image={view.image} eager tilt={false} />
            </div>
            {view.label && (
              <figcaption data-viewer-keep className="mt-6 max-w-[40rem] text-center">
                <Copy as="span" value={view.label} className="text-[15px] leading-[1.6] text-text-body" />
              </figcaption>
            )}
          </figure>
        </>
      )}
    </dialog>
  )
}
