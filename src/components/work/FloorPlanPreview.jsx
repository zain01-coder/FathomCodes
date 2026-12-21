import { floor, readyOrders, statuses, tables } from '../../data/previews/floorPlan.js'

// Status → table fill and edge. Status colors stay inside this preview.
const statusStyle = {
  free: 'border-line bg-bg-raised',
  seated: 'border-status-new bg-status-new/20',
  ordering: 'border-status-preparing bg-status-preparing/15',
  pay: 'border-status-ready bg-status-ready/15',
}

const occupied = tables.filter((t) => t.status !== 'free').length

function Table({ n, shape, status }) {
  return (
    <li className="flex items-center justify-center">
      <span
        className={`flex size-12 items-center justify-center border font-display text-[17px] tabular-nums @2xl:size-14 ${
          shape === 'round' ? 'rounded-full' : 'rounded-control'
        } ${statusStyle[status]} ${status === 'free' ? 'text-text-muted' : 'text-text-high'}`}
      >
        {n}
      </span>
    </li>
  )
}

export default function FloorPlanPreview() {
  return (
    <div className="@container flex h-full flex-col">
      <div className="flex items-baseline justify-between gap-6 border-b border-line px-6 py-4">
        <p className="text-[15px] font-medium text-text-high">{floor.title}</p>
        <p className="text-[13px] text-text-muted">{floor.service}</p>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1fr_11rem] @2xl:grid-cols-[1fr_14rem]">
        <div className="flex min-h-0 flex-col p-6">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-text-muted">
            {statuses.map((s) => (
              <li key={s.key} className="flex items-center gap-2">
                <span className={`size-2.5 rounded-control border ${statusStyle[s.key]}`} />
                {s.label}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-1 flex-col rounded-control border border-line bg-bg-deep">
            <p className="border-b border-line px-4 py-2 text-xs text-text-muted">Kitchen pass</p>
            <ul className="grid flex-1 grid-cols-4 content-evenly gap-y-4 px-2">
              {tables.map((t) => (
                <Table key={t.n} {...t} />
              ))}
            </ul>
            <p className="border-t border-line px-4 py-2 text-xs text-text-muted">Entrance</p>
          </div>
        </div>

        <div className="flex flex-col border-l border-line p-5">
          <p className="flex items-baseline justify-between text-[13px] font-medium text-text-high">
            Ready for service
            <span className="font-display text-[15px] font-normal text-text-muted tabular-nums">
              {readyOrders.length}
            </span>
          </p>
          <ul className="mt-3">
            {readyOrders.map((o) => (
              <li key={o.id} className="border-t border-line py-3">
                <p className="flex items-baseline justify-between gap-3 text-[13px]">
                  <span className="font-medium text-text-high">
                    #{o.id} · Table {o.table}
                  </span>
                  <span className="text-xs whitespace-nowrap text-text-muted tabular-nums">
                    {o.wait}
                  </span>
                </p>
                <p className="mt-1 text-[13px] leading-snug text-text-body">{o.items}</p>
              </li>
            ))}
          </ul>
          <p className="mt-auto border-t border-line pt-3 text-xs text-text-muted">
            <span className="font-display text-[15px] text-text-high tabular-nums">{occupied}</span>{' '}
            of {tables.length} tables occupied
          </p>
        </div>
      </div>
    </div>
  )
}
