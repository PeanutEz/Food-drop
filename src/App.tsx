import { useEffect, useMemo, useState } from 'react'
import { setAudioMuted } from './audio/tick'
import { Chest } from './components/Chest'
import { Decor } from './components/Decor'
import { ignoreEnterRepeat } from './components/ignoreEnterRepeat'
import { MuteButton } from './components/MuteButton'
import { OptionPicker } from './components/OptionPicker'
import { ResultScroll } from './components/ResultScroll'
import { SpinStrip } from './components/SpinStrip'
import { COUNTRIES, COUNTRY_IDS, MEAL_IDS, MEALS } from './data/config'
import { FOODS } from './data/foods'
import type { Food } from './data/types'
import { useSpin } from './hooks/useSpin'
import { useStoredState } from './hooks/useStoredState'
import { getMealByTime } from './logic/meal'
import { getPool } from './logic/random'

const SOUND_OPTIONS = ['on', 'off'] as const

export function App() {
  const [meal, setMeal] = useState(() => getMealByTime(new Date()))
  const [country, setCountry] = useStoredState('fooddrop:country', COUNTRY_IDS, COUNTRY_IDS[0])
  const [sound, setSound] = useStoredState('fooddrop:sound', SOUND_OPTIONS, 'on')
  const [accepted, setAccepted] = useState<Food | null>(null)
  const { phase, spin, open, skip, close } = useSpin()

  const pool = useMemo(() => getPool(FOODS, country, meal), [country, meal])
  const spinning = phase === 'spinning'
  const muted = sound === 'off'

  useEffect(() => setAudioMuted(muted), [muted])

  return (
    <>
      <Decor />
      <main className="mx-auto flex min-h-dvh max-w-4xl flex-col items-center justify-center gap-6 px-4 pt-10 pb-8 sm:gap-8">
        <h1 className="px-10 text-center font-title text-3xl font-black text-balance sm:text-5xl">
          Hôm nay ăn gì?
        </h1>

        <div className="flex w-full max-w-md flex-col gap-5">
          <OptionPicker
            legend="Chọn buổi"
            name="meal"
            options={MEAL_IDS}
            labels={MEALS}
            value={meal}
            disabled={spinning}
            onChange={setMeal}
          />
          <OptionPicker
            legend="Chọn nước"
            name="country"
            options={COUNTRY_IDS}
            labels={COUNTRIES}
            value={country}
            disabled={spinning}
            onChange={setCountry}
          />
        </div>

        <div className="stage grid h-52 w-full grid-cols-1 place-items-center md:h-56">
          {phase !== 'idle' && spin ? <SpinStrip spin={spin} spinning={spinning} /> : <Chest />}
        </div>

        <div className="actions grid w-full max-w-md grid-cols-[1fr_auto_1fr] items-center gap-4">
          <button
            type="button"
            disabled={pool.length === 0}
            onKeyDown={ignoreEnterRepeat}
            onClick={(event) => {
              if (!spinning) open(pool)
              // detail > 1 là cú bấm thứ hai của double-click, không tính là muốn bỏ qua.
              else if (event.detail <= 1) skip()
            }}
            className="button button-primary col-start-2 min-w-44 font-title text-xl"
          >
            {spinning ? 'Bỏ qua' : 'Mở hòm'}
          </button>
          <MuteButton muted={muted} onToggle={() => setSound(muted ? 'on' : 'off')} />
        </div>

        <p role="status" className="min-h-7 text-center text-lg">
          {pool.length === 0 ? (
            'Buổi này chưa có món. Chọn buổi hoặc nước khác.'
          ) : accepted ? (
            <>
              Đã chốt: <strong>{accepted.name}</strong>
              {accepted.localName ? (
                <span lang={COUNTRIES[accepted.country].localLang} className="ml-2 inline-block font-han text-gold">
                  {accepted.localName}
                </span>
              ) : null}
            </>
          ) : null}
        </p>
      </main>

      {phase === 'revealed' && spin ? (
        <ResultScroll
          key={spin.id}
          food={spin.winner}
          onRespin={() => open(pool)}
          onAccept={() => {
            setAccepted(spin.winner)
            close()
          }}
          onDismiss={close}
        />
      ) : null}
    </>
  )
}
