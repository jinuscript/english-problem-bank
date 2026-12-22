import { Check } from '../kit'
import type { ReactNode } from 'react'
import './look.css'

/** The tool's own name, as its window title. */
export const TOOL = '영어 문제 생성기'

/** Kind and grade badges, as on the tool's passage cards. */
export function Badges({ kind, grade }: { kind: '본문' | '대화문'; grade: '중1' | '중2' | '중3' }) {
  return (
    <span className="g-bdg">
      <span className="g-k" data-k={kind}>{kind}</span>
      <span className="g-gr" data-g={grade}>{grade}</span>
    </span>
  )
}

/** A question-type toggle: the tool's chip with its check disc. */
export function Chip({ on, target, wideOnly, children }: { on: boolean; target?: string; wideOnly?: boolean; children: ReactNode }) {
  return (
    <span className="g-chip" data-on={on || undefined} data-wide-only={wideOnly || undefined} data-target={target} data-cursor={target ? 'pointer' : undefined}>
      <Check on={on} size={16} />
      {children}
    </span>
  )
}

/** Icons come from one set (lucide), one size and stroke throughout. */
export { Copy as CopyIcon, Check as TickIcon, ArrowUp as SendIcon, Search as SearchIcon, Printer as PrintIcon } from 'lucide-react'
export const IC = { size: 15, strokeWidth: 2 } as const
