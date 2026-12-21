import { services, serviceList } from '../data/services.js'

// Four service panels. Copy and optional illustrations come from
// data/services.js. The card is a container: with an image it puts text left
// and picture right once it is wide enough, otherwise the picture sits below
// the text. Without an image the text uses the full width.
function ServiceCard({ item, index }) {
  const titleId = `service-${index}-title`
  const { image, related } = item

  return (
    <li className="@container">
      <article
        aria-labelledby={titleId}
        className={`svc-card grid h-full gap-8 p-6 md:p-10 ${
          image ? '@md:grid-cols-[minmax(0,1fr)_38%] @md:gap-10' : ''
        }`}
      >
        <div className="flex flex-col">
          <h3
            id={titleId}
            className="text-[26px] leading-[1.1] font-semibold tracking-[-0.02em] text-text-high md:text-[28px]"
          >
            {item.title}
          </h3>
          <p className="mt-4 max-w-[30rem] text-base leading-[1.6] text-text-body">
            {item.description}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${item.title} includes`}>
            {item.pills.map((pill) => (
              <li key={pill} className="tag">
                {pill}
              </li>
            ))}
          </ul>

          {related && (
            <p className="mt-auto pt-8">
              <a href={related.href} className="link-draw text-[15px]">
                See related work
                <span className="arrow" aria-hidden="true">→</span>
              </a>
            </p>
          )}
        </div>

        {image && (
          <div className="svc-art aspect-[4/3] @md:aspect-auto @md:min-h-[14rem]">
            <img src={image.src} alt={image.alt ?? ''} loading="lazy" decoding="async" />
          </div>
        )}
      </article>
    </li>
  )
}

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative scroll-mt-16 border-t border-line bg-bg-base"
    >
      <div className="px-6 py-24 md:px-16">
        <header className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-7">
            <p className="text-[15px] font-medium text-accent-light">{services.label}</p>
            <h2
              id="services-title"
              className="mt-6 text-[40px] leading-[1.03] font-semibold tracking-[-0.035em] text-text-high md:text-[56px]"
            >
              {services.heading}
            </h2>
          </div>
          <p className="col-span-12 mt-6 max-w-[30rem] text-[17px] leading-[1.6] font-medium text-text-body md:text-lg lg:col-span-4 lg:col-start-9 lg:mt-0 lg:self-end">
            {services.intro}
          </p>
        </header>

        <ul className="mt-16 grid gap-6 lg:mt-[72px] lg:grid-cols-2">
          {serviceList.map((item, i) => (
            <ServiceCard key={item.title} item={item} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
