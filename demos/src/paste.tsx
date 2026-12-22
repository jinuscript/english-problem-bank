import { Bar, Button, Stage, States, Text, Toast, Window, type Act } from '../kit'
import { CopyIcon, IC, TOOL, TickIcon } from './common'
import './paste.css'

// 4. AI의 답 붙여 넣기. Beats: the AI's answer is on screen and its copy
// button is pressed; the tool's window is clicked and comes forward; ⌘V fills
// the answer box; 시험지로 정리 is pressed and the tool says the sheet is made.
// Plays once; the still is the payoff: the pasted answer and the toast.
// Real strings: the answer's first sentence, the copy label, the card's
// heading, the pasted line, the button, the toast.

const LINE = '{"analysis": {"topic": "재능 발표회'

type S = { front: 'ai' | 'app'; copied: boolean; pasted: boolean; done: boolean }
const initial: S = { front: 'ai', copied: false, pasted: false, done: false }
const poster: S = { front: 'app', copied: true, pasted: true, done: true }

async function script(a: Act<S>) {
  // Phone column: only the tool's window fits, so the story starts at the paste
  if (a.layout === 'compact') {
    await a.snap({ front: 'app', copied: true })
    await a.wait(700)
    await a.click({ at: 'box', x: 0.7, y: 0.55 })
    a.mark('paste')
    await a.key('cmd+v')
    await a.set({ pasted: true })
    await a.wait(900)
    a.mark('go')
    await a.click({ at: 'go', x: 0.8, y: 0.6 })
    await a.set({ done: true })
    await a.move({ at: 'go', x: 0.9, y: 1.6 })
    await a.wait(2800)
    return
  }
  await a.wait(700)
  a.mark('copy')
  await a.click({ at: 'copyAns', x: 0.7, y: 0.6 })
  await a.set({ copied: true })
  await a.wait(800)
  a.mark('switch')
  await a.click({ at: 'box', x: 0.7, y: 0.55 })
  await a.set({ front: 'app' })
  await a.wait(350)
  a.mark('paste')
  await a.key('cmd+v')
  await a.set({ pasted: true })
  await a.wait(900)
  a.mark('go')
  await a.click({ at: 'go', x: 0.8, y: 0.6 })
  await a.set({ done: true })
  await a.move({ at: 'go', x: 0.9, y: 1.6 })
  await a.wait(2800)
}

export default function Paste() {
  return (
    <Stage width={640} height={360} compact={{ below: 560, width: 358, height: 330 }} theme="dark" initial={initial} poster={poster} script={script} play="once" keys="bottom-left" cursor={{ at: { wide: { x: 180, y: 320 }, compact: { x: 300, y: 300 } }, ripple: true }} className="g pa">
      {(s) => (
        <>
          <Window title="AI 대화창" className="g-win pa-ai" receded={s.front !== 'ai'} data-front={s.front === 'ai' || undefined}>
            <div className="pa-aib">
              <div className="pa-me"><Bar w={150} h={6} /></div>
              <Text className="pa-say">좋아요. 요청하신 형식에 맞춰 문제를 만들었어요.</Text>
              <div className="pa-code">
                <div className="pa-codeh">
                  <Text className="pa-codet">json</Text>
                  <Button className="pa-cbtn" variant="ghost" size="small" data-target="copyAns" icon={<States value={s.copied ? 'tick' : 'copy'} states={{ copy: <CopyIcon size={13} strokeWidth={2} />, tick: <TickIcon size={13} strokeWidth={2} /> }} />}>{s.copied ? '복사됨' : '복사'}</Button>
                </div>
                <div className="pa-lines"><Bar w={170} h={6} /><Bar w={230} h={6} /><Bar w={200} h={6} /><Bar w={120} h={6} /></div>
              </div>
            </div>
          </Window>
          <Window title={TOOL} className="g-win pa-app" receded={s.front !== 'app'} data-front={s.front === 'app' || undefined}>
            <div className="pa-appb">
              <div className="g-card pa-card">
                <Text className="g-h">AI의 답을 붙여 넣어 주세요</Text>
                <div className="pa-box" data-target="box" data-cursor="ibeam" data-focus={s.front === 'app' || undefined}>
                  <div className="pa-pasted" data-on={s.pasted || undefined}>
                    <Text className="pa-mono">{LINE}</Text>
                    <Bar w={210} h={6} /><Bar w={160} h={6} />
                  </div>
                  <Text className="pa-ph" data-on={!s.pasted || undefined}>AI가 보낸 답 전체를 붙여 넣으세요</Text>
                </div>
                <Button className="g-btn pa-go" data-target="go">시험지로 정리</Button>
              </div>
            </div>
          </Window>
          <Toast show={s.done} className="g-toast pa-toast" icon={<TickIcon {...IC} />}>9문항 시험지가 완성됐어요</Toast>
        </>
      )}
    </Stage>
  )
}
