import { StrictMode, useState, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import Pick from './pick'
import Types from './types'
import Send from './send'
import Paste from './paste'
import Edit from './edit'
import Print from './print'

// Each [data-demo] slot on the guide page gets its demo, with a Replay button
// that remounts it at the story boundary (kit.md, Explicit replay).
const DEMOS: Record<string, ComponentType> = { pick: Pick, types: Types, send: Send, paste: Paste, edit: Edit, print: Print }

function Replayable({ Demo, label }: { Demo: ComponentType; label: string }) {
  const [run, setRun] = useState(0)
  return (
    <div className="g-wrap">
      <button type="button" className="g-replay" onClick={() => setRun((n) => n + 1)} aria-label={`${label} 데모 다시 보기`}>다시 보기</button>
      <Demo key={run} />
    </div>
  )
}

export function mountAll(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-demo]').forEach((el) => {
    const Demo = DEMOS[el.dataset.demo!]
    if (!Demo || el.dataset.mounted) return
    el.dataset.mounted = '1'
    createRoot(el).render(<StrictMode><Replayable Demo={Demo} label={el.dataset.label || ''} /></StrictMode>)
  })
}
mountAll()
