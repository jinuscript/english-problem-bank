import { Bar, Button, Collapse, Stage, Text, Window, type Act } from '../kit'
import { TOOL } from './common'
import './edit.css'

// 5. 확인하고 고치기. Beats: 정답 보기 is pressed and the answer opens under
// the question; choice ④ is clicked, its words selected, and new words typed
// over them; the edit settles into the sheet. Plays once; the still is the
// payoff: the answer open and the edited choice in place.
// Real strings: the question, choices ② and ④, the button, the answer.

const OLD = '학교 동아리를 만드는 절차'
const NEW = '남은 빵을 이웃과 나누는 방법'

type S = { open: boolean; edit: 'off' | 'sel' | 'typing' | 'done'; t4: string }
const initial: S = { open: false, edit: 'off', t4: '' }
const poster: S = { open: true, edit: 'done', t4: NEW }

async function script(a: Act<S>) {
  await a.wait(700)
  a.mark('reveal')
  await a.click({ at: 'reveal', x: 0.9, y: 0.7 })
  await a.set({ open: true })
  await a.wait(1300)
  a.mark('edit')
  await a.click({ at: 'c4', x: 0.6, y: 0.55 })
  await a.set({ edit: 'sel' })
  await a.wait(600)
  await a.set({ edit: 'typing' })
  await a.type('t4', NEW, { interval: 70 })
  await a.wait(500)
  await a.move({ at: 'c4', x: 1.4, y: 2.2 })
  await a.set({ edit: 'done' })
  await a.wait(2600)
}

function Choice({ n, children, wide }: { n: string; children?: React.ReactNode; wide?: number }) {
  return (
    <li className="ed-ch">
      <span className="ed-n">{n}</span>
      {children ?? <Bar w={wide ?? 150} h={7} />}
    </li>
  )
}

export default function Edit() {
  return (
    <Stage width={640} height={430} compact={{ below: 560, width: 358, height: 352 }} theme="dark" initial={initial} poster={poster} script={script} play="once" cursor={{ at: { wide: { x: 520, y: 330 }, compact: { x: 300, y: 320 } }, ripple: true }} className="g ed">
      {(s) => (
        <Window title={TOOL} className="g-win ed-win">
          <div className="ed-body">
            <div className="ed-paper">
              <div className="ed-q">
                <span className="ed-qn">1.</span>
                <Text className="ed-qt">윗글의 주제로 가장 알맞은 것은?</Text>
              </div>
              <ol className="ed-chs">
                <Choice n="①" wide={140} />
                <Choice n="②"><Text className="ed-ct">음식 낭비를 줄이기 위한 작은 실천</Text></Choice>
                <Choice n="③" wide={120} />
                <Choice n="④">
                  <span className="ed-edit" data-target="c4" data-cursor="ibeam" data-state={s.edit}>
                    <span className="ed-old" data-on={s.edit === 'off' || s.edit === 'sel' || undefined}>{OLD}</span>
                    <span className="ed-new">{s.t4}<i className="ed-caret" data-on={s.edit === 'typing' || undefined} /></span>
                  </span>
                </Choice>
                <Choice n="⑤" wide={130} />
              </ol>
              <div className="ed-bar">
                <Button className="g-btn2 ed-rev" data-target="reveal">{s.open ? '정답 숨기기' : '정답 보기'}</Button>
              </div>
              <Collapse open={s.open}>
                <div className="ed-ans">
                  <span className="ed-al">정답</span>
                  <span className="ed-av">②</span>
                  <span className="ed-al">해설</span>
                  <span className="ed-ex"><Bar w={220} h={6} /><Bar w={150} h={6} /></span>
                </div>
              </Collapse>
            </div>
          </div>
        </Window>
      )}
    </Stage>
  )
}
