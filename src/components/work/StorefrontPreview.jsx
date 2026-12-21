import { products, recentOrders, shop, summary } from '../../data/previews/storefront.js'

// Simple product drawings, palette only. No photos.
const drawings = {
  mug: (
    <>
      <rect x="18" y="22" width="22" height="24" rx="2" className="fill-accent-mid" />
      <path d="M40 27h4a5 5 0 0 1 0 10h-4" fill="none" strokeWidth="3" className="stroke-accent-mid" />
    </>
  ),
  apron: (
    <>
      <path d="M22 18h16l2 8 6 4-4 20H18l-4-20 6-4z" className="fill-accent-mid" />
      <path d="M22 18c0-6 16-6 16 0" fill="none" strokeWidth="2" className="stroke-accent" />
    </>
  ),
  kettle: (
    <>
      <path d="M17 46l3-20h20l3 20z" className="fill-accent-mid" />
      <path d="M40 31l10-8" fill="none" strokeWidth="3" className="stroke-accent-mid" />
      <rect x="25" y="20" width="10" height="6" rx="1" className="fill-accent" />
    </>
  ),
}

const orderStatus = {
  processing: 'bg-status-preparing',
  shipped: 'bg-status-ready',
}

function Row({ label, amount, strong }) {
  return (
    <p
      className={`flex justify-between gap-3 text-[13px] ${
        strong ? 'font-semibold text-text-high' : 'text-text-body'
      }`}
    >
      <span>{label}</span>
      <span className="tabular-nums">{amount}</span>
    </p>
  )
}

export default function StorefrontPreview() {
  return (
    <div className="@container flex h-full flex-col">
      <div className="flex items-center justify-between gap-6 border-b border-line px-6 py-4">
        <p className="font-display text-[19px] leading-none text-text-high">{shop.name}</p>
        <ul className="hidden gap-5 text-[13px] text-text-muted @lg:flex">
          {shop.categories.map((c) => (
            <li
              key={c}
              className={c === shop.activeCategory ? 'border-b border-accent-light text-text-high' : ''}
            >
              {c}
            </li>
          ))}
        </ul>
        <p className="text-[13px] text-text-body">
          Cart <span className="text-text-high tabular-nums">{shop.cartCount}</span>
        </p>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1fr_12rem] @2xl:grid-cols-[1fr_15rem]">
        <div className="flex flex-col p-6">
          <p className="flex items-baseline justify-between text-[13px]">
            <span className="font-medium text-text-high">{shop.activeCategory}</span>
            <span className="text-text-muted">{products.length} products</span>
          </p>
          <ul className="mt-4 grid grid-cols-3 gap-3">
            {products.map((p) => (
              <li key={p.name}>
                <div className="flex aspect-[4/5] items-center justify-center rounded-control bg-bg-raised">
                  <svg viewBox="0 0 60 60" className="w-3/4" aria-hidden="true">
                    {drawings[p.shape]}
                  </svg>
                </div>
                <p className="mt-2 text-[13px] leading-snug text-text-high">{p.name}</p>
                <p className="mt-1 font-display text-[15px] text-text-body tabular-nums">{p.price}</p>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <p className="text-[13px] font-medium text-text-high">Your orders</p>
            <ul className="mt-2">
              {recentOrders.map((o) => (
                <li
                  key={o.id}
                  className="flex items-center justify-between gap-3 border-t border-line py-2.5 text-[13px]"
                >
                  <span className="text-text-high tabular-nums">{o.id}</span>
                  <span className="text-text-muted">{o.date}</span>
                  <span className="flex items-center gap-2 text-text-body">
                    <span className={`pip size-[7px] ${orderStatus[o.status]}`} />
                    {o.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-l border-line p-5">
          <p className="mb-2 text-[13px] font-medium text-text-high">Order summary</p>
          {summary.lines.map((l) => (
            <Row key={l.label} {...l} />
          ))}
          <div className="my-2 border-t border-line" />
          <Row label="Subtotal" amount={summary.subtotal} />
          <Row label="Shipping" amount={summary.shipping} />
          <Row label="Total" amount={summary.total} strong />
          <span className="btn-primary mt-4 h-10 w-full justify-center text-[14px]">
            <span>Pay now</span>
          </span>
          <p className="mt-1 text-center text-xs text-text-muted">{summary.payment}</p>
        </div>
      </div>
    </div>
  )
}
