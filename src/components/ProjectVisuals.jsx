import { Monitor, Server, Cpu, Power, FileText, Search, Wrench } from 'lucide-react'

const frame = 'flex h-56 items-center justify-center overflow-hidden bg-forest p-5 sm:h-64'

/** Dashboard -> Hono API -> Python controller -> device, drawn from the resume's described flow. */
export function RemoteVisual() {
  const nodes = [[Monitor, 'React dashboard'], [Server, 'Hono REST API'], [Cpu, 'Python controller'], [Power, 'Device']]
  return (
    <div className={frame}>
      <div className="flex w-full max-w-md flex-col gap-2">
        {nodes.map(([Icon, label], i) => (
          <div key={label}>
            <div className="flex items-center gap-3 rounded-lg border border-cream/15 bg-cream/5 px-4 py-2 text-sm text-cream">
              <Icon size={16} className="text-[#BCC98A]" />{label}
              {i === 3 && (
                <span className="ml-auto flex h-5 w-9 items-center rounded-full bg-olive p-0.5"><span className="ml-auto h-4 w-4 rounded-full bg-cream" /></span>
              )}
            </div>
            {i < 3 && <div className="ml-6 h-2 w-px bg-olive" />}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Grid of meter tiles with a prominent 300+ count. */
export function EnergyVisual() {
  return (
    <div className={`${frame} gap-6`}>
      <div className="grid grid-cols-10 gap-1.5">
        {Array.from({ length: 50 }).map((_, i) => (
          <span key={i} className={`h-3 w-3 rounded-sm ${i % 7 === 3 ? 'bg-cream/25' : 'bg-olive'}`} />
        ))}
      </div>
      <div className="text-cream">
        <p className="font-display text-5xl font-semibold leading-none">300+</p>
        <p className="mt-2 text-sm text-cream/70">energy meters</p>
      </div>
    </div>
  )
}

/** Audit -> gaps -> modules, matching the TTDC work steps. */
export function TtdcVisual() {
  const steps = [[Search, 'Audit portal'], [FileText, 'Find gaps'], [Wrench, 'Build modules']]
  return (
    <div className={`${frame} gap-3`}>
      {steps.map(([Icon, label], i) => (
        <div key={label} className="flex items-center gap-3">
          <div className="flex w-24 flex-col items-center gap-2 rounded-xl border border-cream/15 bg-cream/5 px-2 py-4 text-center text-xs text-cream sm:w-28">
            <Icon size={22} className="text-[#BCC98A]" />{label}
          </div>
          {i < 2 && <span className="h-px w-4 bg-olive sm:w-6" />}
        </div>
      ))}
    </div>
  )
}

export const visuals = { remote: RemoteVisual, energy: EnergyVisual, ttdc: TtdcVisual }
