import { Bar, Button, Collapse, Stage, States, Stream, Text, Window, type Act } from '../kit'
import { CopyIcon, IC, SendIcon, TOOL, TickIcon } from './common'
import './send.css'

// 3. 요청문을 AI에게 보내기. Beats: 요청문 복사 is pressed and says it copied;
// the AI window is clicked and comes forward; ⌘V puts the request in its
// composer; it is sent and lands in the thread; the AI starts answering.
// Plays once; the still is the payoff: the request sent and the answer coming.
// Real strings: the card's heading and button, the AI window's title, the
// request's first line, the answer's first sentence. The rest is lines.

const FIRST = '다음 지문으로 시험 문제를 만들어 주세요.'
const ANSWER = '좋아요. 요청하신 형식에 맞춰 문제를 만들었어요.'
const WORDS = ANSWER.split(' ').length

type S = { front: 'app' | 'ai'; copied: boolean; pasted: boolean; sent: boolean; phase: 'idle' | 'thinking' | 'answer'; words: number; code: boolean }
const initial: S = { front: 'app', copied: false, pasted: false, sent: false, phase: 'idle', words: 0, code: false }
const poster: S = { front: 'ai', copied: true, pasted: false, sent: true, phase: 'answer', words: WORDS, code: true }

async function script(a: Act<S>) {
  await a.wait(700)
  a.mark('copy')
  await a.click({ at: 'copy', x: 0.72, y: 0.62 })
  await a.set({ copied: true })
  await a.wait(800)
  a.mark('switch')
  await a.click({ at: 'composer', x: 0.82, y: 0.5 })
  await a.set({ front: 'ai' })
  await a.wait(350)
  a.mark('paste')
  await a.key('cmd+v')
  await a.set({ pasted: true })
  await a.wait(900)
  a.mark('send')
  await a.click({ at: 'send', x: 0.5, y: 0.5 })
  await a.set({ sent: true, pasted: false })
  await a.move({ at: 'composer', x: 0.55, y: 1.7 })
  await a.set({ phase: 'thinking' })
  await a.wait(900)
  a.mark('answer')
  await a.set({ phase: 'answer' })
  for (let i = 1; i <= WORDS; i++) {
    a.put({ words: i })
    await a.wait(70)
  }
  await a.wait(200)
  await a.set({ code: true })
  await a.wait(2600)
}

export default function Send() {
  return (
    <Stage width={640} height={340} compact={{ below: 560, width: 358, height: 380 }} theme="dark" initial={initial} poster={poster} script={script} play="once" keys="bottom-left" cursor={{ at: { wide: { x: 200, y: 300 }, compact: { x: 180, y: 350 } }, ripple: true }} className="g sd">
      {(s) => (
        <>
          <Window title={TOOL} className="g-win sd-app" receded={s.front !== 'app'} data-front={s.front === 'app' || undefined}>
            <div className="sd-appb">
              <div className="g-card sd-card">
                <Text className="g-h">AI에게 요청문을 보내 주세요</Text>
                <Text className="g-d">복사한 요청문을 AI 대화창에 붙여 넣고 보내세요.</Text>
                <Button className="g-btn sd-copy" data-target="copy" icon={<States value={s.copied ? 'tick' : 'copy'} states={{ copy: <CopyIcon {...IC} />, tick: <TickIcon {...IC} /> }} />}>{s.copied ? '복사했어요' : '요청문 복사'}</Button>
              </div>
            </div>
          </Window>
          <Window title="AI 대화창" className="g-win sd-ai" receded={s.front !== 'ai'} data-front={s.front === 'ai' || undefined}>
            <div className="sd-aib">
              <div className="sd-thread">
                <Text className="sd-hello" data-on={!s.sent || undefined}>무엇을 도와드릴까요?</Text>
                <Collapse open={s.sent} reveal="drop" from="below">
                  <div className="sd-mewrap">
                    <div className="sd-me">
                      <Text className="sd-first">{FIRST}</Text>
                    </div>
                  </div>
                </Collapse>
                <Collapse open={s.phase === 'thinking'}>
                  <Text className="sd-thinking">답을 쓰는 중</Text>
                </Collapse>
                <Collapse open={s.phase === 'answer'}>
                  <div className="sd-ans">
                    <Stream className="sd-stream" text={ANSWER} count={s.words} />
                    <div className="sd-code" data-on={s.code || undefined}>
                      <Text className="sd-codet">json</Text>
                      <div className="sd-lines"><Bar w={150} h={6} /><Bar w={200} h={6} /></div>
                    </div>
                  </div>
                </Collapse>
              </div>
              <div className="sd-comp" data-target="composer" data-cursor="ibeam" data-focus={s.front === 'ai' || undefined}>
                <div className="sd-draft" data-on={s.pasted || undefined}>
                  <Text className="sd-first">{FIRST}</Text>
                  <Bar w={160} h={6} />
                </div>
                <Text className="sd-ph" data-on={!s.pasted || undefined}>메시지를 입력하세요</Text>
                <span className="sd-send" data-target="send" data-cursor="pointer" data-on={s.pasted || undefined}><SendIcon {...IC} /></span>
              </div>
            </div>
          </Window>
        </>
      )}
    </Stage>
  )
}
