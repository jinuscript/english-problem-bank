import { Bar, Button, Popover, Stage, Text, Window, type Act } from '../kit'
import { PrintIcon, TOOL } from './common'
import './print.css'

// 6. 학습지로 출력하기. Beats: 학습지 출력 is pressed and the print dialog
// opens; 교사용 is chosen; PDF 저장 · 인쇄 is pressed, the dialog closes and
// the printed page rises beside the sheet, answers under each question.
// Plays once; the still is the payoff: the page out.
// Real strings: the sheet title, the two buttons, the dialog heading, its four
// choices and two buttons, the page's title and its answer.

type Mode = 'student' | 'teacher' | 'key' | 'both'
type S = { open: boolean; mode: Mode; printed: boolean }
const initial: S = { open: false, mode: 'both', printed: false }
const poster: S = { open: false, mode: 'teacher', printed: true }

const MODES: { id: Mode; label: string }[] = [
  { id: 'student', label: '학생용 · 문제만' },
  { id: 'teacher', label: '교사용 · 정답과 해설 포함' },
  { id: 'key', label: '정답지만' },
  { id: 'both', label: '학생용 + 정답지' },
]

async function script(a: Act<S>) {
  await a.wait(700)
  a.mark('open')
  await a.click({ at: 'print', x: 0.75, y: 0.7 })
  await a.set({ open: true })
  await a.wait(800)
  a.mark('choose')
  await a.click({ at: 'teacher', x: 0.06, y: 0.5 })
  await a.set({ mode: 'teacher' })
  await a.wait(700)
  a.mark('go')
  await a.click({ at: 'go', x: 0.85, y: 0.7 })
  await a.set({ open: false, printed: true })
  await a.move({ at: 'sheet', x: 0.1, y: 0.8 })
  await a.wait(2800)
}

export default function Print() {
  return (
    <Stage width={640} height={380} compact={{ below: 560, width: 358, height: 330 }} theme="dark" initial={initial} poster={poster} script={script} play="once" cursor={{ at: { wide: { x: 420, y: 330 }, compact: { x: 300, y: 300 } }, ripple: true }} className="g pr">
      {(s) => (
        <>
          <Window title={TOOL} className="g-win pr-win" receded={s.printed}>
            <div className="pr-body" data-target="sheet">
              <Text className="g-h">The Talent Show 시험지</Text>
              <div className="pr-acts">
                <Button className="g-btn2">정답 모두 보기</Button>
                <Button className="g-btn pr-print" data-target="print" icon={<PrintIcon size={14} strokeWidth={2} />}>학습지 출력</Button>
              </div>
              <div className="pr-paper">
                {[0, 1].map((i) => (
                  <div key={i} className="pr-q">
                    <Bar w={[210, 180][i]} h={8} />
                    <div className="pr-qc"><Bar w={130} h={6} /><Bar w={150} h={6} /><Bar w={110} h={6} /></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pr-scrim" data-on={s.open || undefined} />
          </Window>
          <Popover show={s.open} origin="center" className="pr-dlg">
            <Text className="pr-dh">학습지 출력</Text>
            <Text className="pr-dk">출력할 내용</Text>
            <div className="pr-radios">
              {MODES.map((m) => (
                <span key={m.id} className="pr-radio" data-on={s.mode === m.id || undefined} data-target={m.id === 'teacher' ? 'teacher' : undefined} data-cursor={m.id === 'teacher' ? 'pointer' : undefined}>
                  <i className="pr-dot" />
                  <Text>{m.label}</Text>
                </span>
              ))}
            </div>
            <div className="pr-dact">
              <Button className="g-btn2">닫기</Button>
              <Button className="g-btn" data-target="go">PDF 저장 · 인쇄</Button>
            </div>
          </Popover>
          <div className="pr-page" data-on={s.printed || undefined} aria-hidden={!s.printed}>
            <Text className="pr-pt">The Talent Show</Text>
            <div className="pr-name"><Bar w={44} h={5} /><Bar w={44} h={5} /></div>
            {[0, 1].map((i) => (
              <div key={i} className="pr-pq">
                <Bar w={[130, 112][i]} h={6} />
                <Bar w={96} h={5} /><Bar w={110} h={5} />
                <div className="pr-pa">{i === 0 ? <Text className="pr-pav">정답 ②</Text> : <Bar w={70} h={5} />}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </Stage>
  )
}
