import OrdersScreen from './OrdersScreen.jsx'

// Split by hand so each line can rise from its own mask.
const headlineLines = ['We build', 'digital products', 'for ambitious', 'businesses.']

const stack = ['Django', 'React', 'PostgreSQL', 'FastAPI', 'Docker']

export default function Hero() {
  return (
    <>
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div className="grid lg:grid-cols-[46%_1fr] xl:grid-cols-[42%_1fr]">
          {/* Copy */}
          <div className="px-6 pt-16 pb-16 md:px-16 md:pt-24 lg:pr-6 lg:pb-24">
            <p
              data-enter="fade"
              style={{ '--d': '60ms' }}
              className="text-[15px] font-medium text-accent-light"
            >
              0 fathoms
            </p>

            <h1
              id="hero-title"
              className="mt-6 font-sans text-[40px] leading-[1.03] font-semibold tracking-[-0.035em] text-text-high md:text-[60px] lg:text-[52px] xl:text-[72px]"
            >
              {headlineLines.map((line, i) => (
                <span key={line} className="line-mask">
                  <span data-enter="line" style={{ '--d': `${100 + i * 60}ms` }}>
                    {line}
                    {i < headlineLines.length - 1 ? ' ' : ''}
                  </span>
                </span>
              ))}
            </h1>

            <p
              data-enter="up"
              style={{ '--d': '320ms' }}
              className="mt-6 max-w-[30rem] font-sans text-[17px] leading-[1.6] font-medium text-text-body md:text-lg"
            >
              A small, hands-on development studio turning complex ideas into reliable digital
              experiences. Direct communication, thoughtful engineering and a focus on getting
              things shipped.
            </p>

            <div
              data-enter="up"
              style={{ '--d': '380ms' }}
              className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6"
            >
              <a href="#contact" className="btn-primary h-12 px-6 text-[15px]">
                <span>Start a project</span>
              </a>
              <a href="#work" className="link-draw text-[15px]">
                View our work <span className="arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Product screen: runs off the right edge, cut off by the strip below */}
          <div className="relative h-[420px] md:h-[560px] lg:h-auto">
            <div
              className="absolute top-0 left-6 md:left-16 lg:top-24 lg:left-6 xl:left-10"
            >
              <div
                data-enter="screen"
                style={{ '--d': '420ms' }}
                className="w-[760px] md:w-[1000px]"
              >
                <OrdersScreen />
              </div>
            </div>
          </div>
        </div>
      </section>

      
    </>
  )
}
