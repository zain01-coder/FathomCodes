import { chart, recommended, selectedTrack } from '../../data/previews/popularity.js'

// One series, so no legend. Recessive gridlines, a Low / Score / High axis,
// and the selected track marked under its bar.
const axis = [
  { label: 'High', at: 0 },
  { label: 'Score', at: 50 },
  { label: 'Low', at: 100 },
]

export default function PopularityPreview() {
  return (
    <div className="@container flex h-full flex-col">
      <div className="flex items-baseline justify-between gap-6 border-b border-line px-6 py-4">
        <p className="text-[15px] font-medium text-text-high">{chart.title}</p>
        <p className="text-[13px] text-text-muted">{chart.caption}</p>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1fr_12rem] @2xl:grid-cols-[1fr_15rem]">
        <div className="flex min-w-0 flex-col p-6">
          <div className="grid flex-1 grid-cols-[2.5rem_1fr] gap-x-3">
            <div className="relative text-xs text-text-muted">
              {axis.map((a) => (
                <span
                  key={a.label}
                  className="absolute right-0 -translate-y-1/2"
                  style={{ top: `${a.at}%` }}
                >
                  {a.label}
                </span>
              ))}
            </div>
            <div className="relative">
              {axis.map((a) => (
                <span
                  key={a.label}
                  className="absolute inset-x-0 border-t border-line"
                  style={{ top: `${a.at}%` }}
                />
              ))}
              <ul className="absolute inset-0 flex items-end gap-1.5">
                {chart.bars.map((v, i) => (
                  <li key={i} className="relative flex h-full flex-1 items-end">
                    <span
                      className={`w-full rounded-t-control ${
                        v >= chart.highlightFrom ? 'bg-accent' : 'bg-bg-raised'
                      }`}
                      style={{ height: `${v}%` }}
                    />
                    {i === chart.selected && (
                      <span className="absolute inset-x-0 -bottom-2.5 h-[2px] bg-accent-light" />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 rounded-control border border-line bg-bg-deep px-4 py-3">
            <p className="flex items-baseline justify-between gap-3 text-[13px]">
              <span className="text-text-muted">Selected track</span>
              <span className="truncate">
                <span className="font-medium text-text-high">{selectedTrack.title}</span>
                <span className="text-text-muted"> · {selectedTrack.artist}</span>
              </span>
            </p>
            <dl className="mt-3 grid grid-cols-4 gap-3 border-t border-line pt-3">
              {selectedTrack.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs text-text-muted">{f.label}</dt>
                  <dd className="mt-1 font-display text-[15px] whitespace-nowrap text-text-high tabular-nums">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="border-l border-line p-5">
          <p className="text-[13px] font-medium text-text-high">Recommended next</p>
          <ol className="mt-3">
            {recommended.map((t, i) => (
              <li
                key={t.title}
                className="grid grid-cols-[1.25rem_1fr_auto] items-baseline gap-x-2 border-t border-line py-3"
              >
                <span className="font-display text-[15px] text-text-muted tabular-nums">{i + 1}</span>
                <span className="min-w-0">
                  <span className="block truncate text-[13px] text-text-high">{t.title}</span>
                  <span className="block truncate text-xs text-text-muted">{t.artist}</span>
                </span>
                <span className="text-[13px] text-text-body tabular-nums">{t.score}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
