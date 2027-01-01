import { useEffect, useMemo, useState } from 'react'
import { setAudioMuted } from './audio/tick'
import { Chest } from './components/Chest'
import { CountryDialog } from './components/CountryDialog'
import { Decor } from './components/Decor'
import { KindPicker } from './components/KindPicker'
import { ignoreEnterRepeat } from './components/ignoreEnterRepeat'
import { MealPicker } from './components/MealPicker'
import { MuteButton } from './components/MuteButton'
import { PickList } from './components/PickList'
import { ResultScroll } from './components/ResultScroll'
import { Roof } from './components/Roof'
import { SpinStrip } from './components/SpinStrip'
import { COUNTRIES, COUNTRY_IDS, EN_LANG, KINDS, MEALS, PINYIN_LANG, ZH_LANG } from './data/config'
import { useFitHeight } from './hooks/useFitHeight'
import { FOODS } from './data/foods'
import type { Kind } from './data/types'
import { useSpin } from './hooks/useSpin'
import { useStoredState } from './hooks/useStoredState'
import { useTodayMenu } from './hooks/useTodayMenu'
import { getMealByTime } from './logic/meal'
import { getPool } from './logic/random'

const SOUND_OPTIONS = ['on', 'off'] as const

export function App() {
  const [meal, setMeal] = useState(() => getMealByTime(new Date()))
  const [kind, setKind] = useState<Kind>('food')
  const [savedCountry, setSavedCountry] = useStoredState('fooddrop:country', COUNTRY_IDS, null)
  const [changingCountry, setChangingCountry] = useState(false)
  // Hòm nảy lên khi đổi danh sách món, còn vừa vào trang hoặc quay xong thì rơi xuống.
  const [poolChanged, setPoolChanged] = useState(false)
  const [sound, setSound] = useStoredState('fooddrop:sound', SOUND_OPTIONS, 'on')
  const { phase, spin, open, skip, close } = useSpin()
  const { picks, getPick, pick, unpick } = useTodayMenu()

  const country = savedCountry ?? COUNTRY_IDS[0]
  const pool = useMemo(() => getPool(FOODS, country, meal, kind), [country, meal, kind])
  const spinning = phase === 'spinning'
  const muted = sound === 'off'
  const picked = getPick(meal, kind)

  useEffect(() => setAudioMuted(muted), [muted])

  // Tải trước ảnh của buổi đang chọn để dải thẻ không bị trống lúc quay.
  const pageRef = useFitHeight<HTMLDivElement>()

  useEffect(() => {
    if (!savedCountry) return
    for (const food of pool) if (food.image) new Image().src = food.image
  }, [pool, savedCountry])

  return (
    <>
      <Decor />
      <div ref={pageRef} className="mx-auto flex w-full min-h-dvh max-w-3xl flex-col big:max-w-6xl px-3 pt-3 pb-4 sm:px-8 wide:max-w-5xl">
        <header className="page-header relative z-20 flex items-center justify-between">
          <button
            type="button"
            disabled={spinning}
            onClick={() => setChangingCountry(true)}
            className="country-chip"
          >
            <span className="font-semibold">{COUNTRIES[country].label}</span>
            <span className="underline underline-offset-4">Đổi nước</span>
          </button>
          <MuteButton muted={muted} onToggle={() => setSound(muted ? 'on' : 'off')} />
        </header>

        <main className="my-auto pt-3">
          <div className="pointer-events-none relative z-10 -mx-2 sm:-mx-8 big:-mt-15 wide:mt-0">
            <Roof />
          </div>
          <div className="pavilion">
            <h1 className="plaque">Hôm nay ăn gì?</h1>

            <div className="controls">
              <MealPicker
                value={meal}
                disabled={spinning}
                getPick={getPick}
                onChange={(next) => {
                  setMeal(next)
                  setPoolChanged(true)
                }}
              />
              <KindPicker
                value={kind}
                disabled={spinning}
                onChange={(next) => {
                  setKind(next)
                  setPoolChanged(true)
                }}
              />
            </div>

            <div className="play">
              <div className="stage grid h-70 w-full grid-cols-1 place-items-center big:h-84">
                {phase !== 'idle' && spin ? (
                  <SpinStrip spin={spin} spinning={spinning} />
                ) : (
                  <Chest key={`${country}-${meal}-${kind}`} hop={poolChanged} />
                )}
            </div>

            <div className="actions">
              <button
                type="button"
                disabled={pool.length === 0}
                onKeyDown={ignoreEnterRepeat}
                onClick={(event) => {
                  if (!spinning) {
                    setPoolChanged(false)
                    open(pool)
                  }
                  // detail > 1 là cú bấm thứ hai của double-click, không tính là muốn bỏ qua.
                  else if (event.detail <= 1) skip()
                }}
                data-idle={phase === 'idle' && pool.length > 0}
                className="button button-primary min-w-56 font-title text-3xl big:min-w-72 big:text-4xl"
              >
                {spinning ? 'Bỏ qua' : 'Mở hòm'}
              </button>
            </div>

            <p role="status" className="min-h-12 text-center big:min-h-14 big:text-xl">
              <span key={`${meal}-${kind}-${picked?.id}`} className="fade-in block">
                {pool.length === 0 ? (
                  'Buổi này chưa có món. Chọn buổi hoặc nước khác.'
                ) : picked ? (
                  <>
                    {KINDS[kind].label} buổi {MEALS[meal].label.toLowerCase()}: <strong>{picked.name}</strong>
                    <span lang={EN_LANG} className="ml-2 inline-block">
                      {picked.enName}
                    </span>
                    <span lang={ZH_LANG} className="ml-2 inline-block font-han text-lg font-bold text-vermilion">
                      {picked.zhName}
                    </span>{' '}
                    <span lang={PINYIN_LANG} className="inline-block font-han">
                      ({picked.pinyin})
                    </span>
                    <br />
                    Mở hòm lần nữa nếu muốn đổi món.
                  </>
                ) : (
                  `Chưa chốt ${KINDS[kind].label.toLowerCase()} cho buổi ${MEALS[meal].label.toLowerCase()}.`
                )}
              </span>
            </p>

            </div>

            <div className="picks-slot">
              <PickList picks={picks} disabled={spinning} onDelete={unpick} />
            </div>
          </div>
          <div className="pavilion-base" />
        </main>

        <footer className="mt-3 text-center">
          <a href="./nguon-anh.html" className="credit-link">
            Nguồn ảnh món ăn
          </a>
        </footer>
      </div>

      {phase === 'revealed' && spin ? (
        <ResultScroll
          key={spin.id}
          food={spin.winner}
          onRespin={() => open(pool)}
          onAccept={() => {
            pick(meal, spin.winner)
            close()
          }}
          onDismiss={close}
        />
      ) : null}

      {!savedCountry || changingCountry ? (
        <CountryDialog
          current={country}
          closable={savedCountry !== null}
          onSelect={(next) => {
            setSavedCountry(next)
            setPoolChanged(true)
            setChangingCountry(false)
          }}
          onDismiss={() => {
            setSavedCountry(country)
            setChangingCountry(false)
          }}
        />
      ) : null}
    </>
  )
}
