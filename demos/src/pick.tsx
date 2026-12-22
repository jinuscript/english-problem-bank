import { Bar, Button, Popover, Segmented, Stage, Text, Window, type Act } from '../kit'
import { Badges, IC, SearchIcon, TOOL } from './common'
import './pick.css'

// 1. 지문 고르기. Beats: the 중1 list is showing; a card is pressed and its
// preview opens over the list; "이 지문으로 만들기" is pressed; the preview
// closes and the card is marked chosen. Plays once; the still is the preview.
// Real strings: the heading, the grade filter, three card titles and the
// chosen card's grammar, the preview's title and its two buttons.

type S = { open: boolean; chosen: boolean }
const initial: S = { open: false, chosen: false }
const poster: S = { open: true, chosen: false }

const CARDS = [
  { kind: '본문', title: 'The Smiling Axolotl' },
  { kind: '본문', title: 'The Last Ten Seconds' },
  { kind: '대화문', title: 'Life in Space', focus: '조동사 can', target: 'card' },
] as const

async function script(a: Act<S>) {
  await a.wait(700)
  a.mark('press')
  await a.click({ at: 'card', x: 0.78, y: 0.62 })
  await a.set({ open: true })
  await a.wait(1500)
  a.mark('make')
  await a.click({ at: 'make', x: 0.62, y: 0.7 })
  await a.set({ open: false, chosen: true })
  await a.move({ at: 'card', x: 0.6, y: 1.25 })
  await a.wait(2600)
}

export default function Pick() {
  return (
    <Stage width={640} height={320} compact={{ below: 560, width: 358, height: 320 }} theme="dark" initial={initial} poster={poster} script={script} play="once" cursor={{ at: { wide: { x: 560, y: 290 }, compact: { x: 320, y: 296 } }, ripple: true }} className="g pk">
      {(s) => (
        <>
          <Window title={TOOL} className="g-win pk-win">
            <div className="pk-body">
              <Text className="g-h">어떤 지문으로 만들까요?</Text>
              <div className="pk-tools">
                <span className="pk-search"><SearchIcon {...IC} /><Bar w={96} h={6} /></span>
                <Segmented className="pk-seg" items={['전체', '중1', '중2', '중3']} value={1} />
              </div>
              <div className="pk-deck">
                {CARDS.map((c, i) => (
                  <div key={i} className="pk-card" data-target={'target' in c ? c.target : undefined} data-cursor={'target' in c ? 'pointer' : undefined} data-chosen={('target' in c && s.chosen) || undefined}>
                    <div className="pk-top">
                      <Badges kind={c.kind} grade="중1" />
                      <span className="pk-stamp" />
                    </div>
                    <Text className="pk-t">{c.title}</Text>
                    <div className="pk-sum">
                      {'focus' in c ? <Text className="pk-f">{c.focus}</Text> : <Bar w={i ? 74 : 92} h={6} className="pk-fbar" />}
                      <Bar w={i === 1 ? 128 : 140} h={6} /><Bar w={i === 2 ? 96 : 110} h={6} />
                    </div>
                  </div>
                ))}
                {[0, 1, 2].map((i) => (
                  <div key={'r' + i} className="pk-card pk-card--fill">
                    <div className="pk-top"><Bar w={30} h={14} r={5} /><Bar w={24} h={14} r={5} /></div>
                    <Bar w={[118, 96, 132][i]} h={8} />
                  </div>
                ))}
              </div>
            </div>
            <div className="pk-scrim" data-on={s.open || undefined} />
          </Window>
          <Popover show={s.open} origin="center" className="pk-dlg">
            <Badges kind="대화문" grade="중1" />
            <Text className="pk-dt">Life in Space</Text>
            <Text className="pk-f">조동사 can</Text>
            <div className="pk-lines">
              <Bar w="100%" h={6} /><Bar w="92%" h={6} /><Bar w="64%" h={6} />
            </div>
            <div className="pk-act">
              <Button className="g-btn2">닫기</Button>
              <Button className="g-btn" data-target="make">이 지문으로 만들기</Button>
            </div>
          </Popover>
        </>
      )}
    </Stage>
  )
}
