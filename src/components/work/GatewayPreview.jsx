import { blockedDetail, events, policy, session } from '../../data/previews/gateway.js'

const count = (v) => events.filter((e) => e.verdict === v).length
const totals = [
  { label: 'Events', value: events.length },
  { label: 'Allowed', value: count('allowed') },
  { label: 'Flagged', value: count('flagged') },
  { label: 'Blocked', value: count('blocked') },
]

function ToolList({ title, tools }) {
  return (
    <div>
      <p className="text-xs text-text-muted">{title}</p>
      <ul className="mt-2 flex flex-col gap-1 font-mono text-[12px] text-text-body">
        {tools.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  )
}

export default function GatewayPreview() {
  return (
    <div className="@container flex h-full flex-col">
      <div className="flex items-center justify-between gap-6 border-b border-line px-6 py-4">
        <p className="font-mono text-[13px] text-text-high">{session.title}</p>
        <p className="flex items-center gap-2 text-[13px] font-medium text-status-ready">
          <span className="pip size-[7px] bg-status-ready" />
          {session.state}
        </p>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1fr_11rem] @2xl:grid-cols-[1fr_13rem]">
        <div className="flex min-w-0 flex-col p-5">
          <p className="text-[13px] font-medium text-text-high">Event log</p>
          <ol className="mt-3 rounded-control border border-line bg-bg-deep py-1 font-mono text-[11.5px] leading-[1.4] text-text-muted @2xl:text-[12px]">
            {events.map((e, i) => (
              <li
                key={i}
                data-verdict={e.verdict}
                className="gw-row grid grid-cols-[3.9rem_1fr_auto] gap-x-3 px-3 py-1 @2xl:grid-cols-[3.9rem_5.75rem_1fr_auto] @2xl:py-[7px]"
              >
                <span className="tabular-nums">{e.time}</span>
                {/* Narrow: type above detail. Wide: one line, four columns. */}
                <span className="min-w-0 @2xl:contents">
                  <span className="block">{e.type}</span>
                  <span className="block min-w-0 truncate">{e.detail}</span>
                </span>
                <span className="font-medium">{e.verdict}</span>
              </li>
            ))}
          </ol>

          <div className="mt-4 rounded-control border border-status-blocked p-4">
            <p className="text-[13px] font-medium text-status-blocked-text">{blockedDetail.title}</p>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
              <dt className="text-text-muted">Source</dt>
              <dd className="font-mono text-text-body">{blockedDetail.source}</dd>
              <dt className="text-text-muted">Rule</dt>
              <dd className="font-mono text-text-body">{blockedDetail.rule}</dd>
            </dl>
            <p className="mt-2 text-[13px] leading-snug text-text-body">{blockedDetail.explanation}</p>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-l border-line p-5">
          <p className="text-[13px] font-medium text-text-high">Session policy</p>
          <ToolList title="Allowed tools" tools={policy.allowed} />
          <ToolList title="Denied tools" tools={policy.denied} />
          <div className="mt-auto">
            <p className="text-xs text-text-muted">Session summary</p>
            <dl className="mt-2">
              {totals.map((t) => (
                <div
                  key={t.label}
                  className="flex items-baseline justify-between border-t border-line py-1.5 text-[13px]"
                >
                  <dt className="text-text-body">{t.label}</dt>
                  <dd className="font-display text-[15px] text-text-high tabular-nums">{t.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}
