import { Badges, Chip, TOOL } from './common'
import { Button, Stage, Text, Window, type Act } from '../kit'
import './types.css'

// 2. 문제 유형 고르기. Beats: the default types are on and the button says 7
// questions; 빈칸 추론 is turned on and the count rolls to 8; 요약문 완성 is
// turned on and it rolls to 9; the button is pressed. Plays once; the still
// is the payoff, both new chips on and 9 on the button.
// Real strings: the heading, the chosen passage, the two group labels, the
// chips, the button.

type S = { blank: boolean; sum: boolean }
const initial: S = { blank: false, sum: false }
const poster: S = { blank: true, sum: true }

async function script(a: Act<S>) {
  await a.wait(700)
  a.mark('blank')
  await a.click({ at: 'blank', x: 0.8, y: 0.62 })
  await a.set({ blank: true })
  await a.wait(500)
  a.mark('sum')
  await a.click({ at: 'sum', x: 0.8, y: 0.62 })
  await a.set({ sum: true })
  await a.wait(700)
  a.mark('go')
  await a.click({ at: 'go', x: 0.84, y: 0.62 })
  await a.move({ at: 'go', x: 0.9, y: 1.9 })
  await a.wait(2400)
}

export default function Types() {
  return (
    <Stage width={640} height={320} compact={{ below: 560, width: 358, height: 320 }} theme="dark" initial={initial} poster={poster} script={script} play="once" cursor={{ at: { wide: { x: 600, y: 120 }, compact: { x: 330, y: 120 } }, ripple: true }} className="g ty">
      {(s) => {
        const n = 7 + (s.blank ? 1 : 0) + (s.sum ? 1 : 0)
        return (
          <Window title={TOOL} className="g-win ty-win">
            <div className="ty-body">
              <div className="ty-head">
                <Text className="g-h">어떤 문제를 낼까요?</Text>
                <span className="ty-ctx"><Badges kind="대화문" grade="중1" /><Text className="ty-ctxt">The Talent Show</Text></span>
              </div>
              <div className="ty-group">
                <Text className="ty-lbl">읽기 객관식</Text>
                <div className="ty-chips">
                  <Chip on wideOnly>주제·요지</Chip>
                  <Chip on>내용 일치·불일치</Chip>
                  <Chip on={s.blank} target="blank">빈칸 추론</Chip>
                  <Chip on>문장 넣기</Chip>
                  <Chip on wideOnly>지문 속 어법</Chip>
                </div>
              </div>
              <div className="ty-group">
                <Text className="ty-lbl">쓰기</Text>
                <div className="ty-chips">
                  <Chip on wideOnly>단어 배열</Chip>
                  <Chip on>문장 전환</Chip>
                  <Chip on>조건 영작</Chip>
                  <Chip on={s.sum} target="sum">요약문 완성</Chip>
                  <Chip on={false} wideOnly>틀린 부분 고쳐 쓰기</Chip>
                </div>
              </div>
              <div className="ty-nav">
                <Button className="g-btn2 ty-prev">이전</Button>
                <Button className="g-btn ty-go" data-target="go">{`${n}문항으로 문제 만들기`}</Button>
              </div>
            </div>
          </Window>
        )
      }}
    </Stage>
  )
}
