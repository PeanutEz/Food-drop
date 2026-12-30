import { useEffect, useReducer } from 'react'
import { playReveal, unlockAudio } from '../audio/tick'
import type { Food } from '../data/types'
import { pickFood } from '../logic/random'
import { buildStrip, getSpinDuration, getStopRatio } from '../logic/strip'

/** Nghỉ một nhịp để người chơi kịp thấy thẻ dừng dưới vạch. */
const LANDING_PAUSE_MS = 500

export interface Spin {
  id: number
  winner: Food
  strip: Food[]
  stopRatio: number
  durationMs: number
}

interface State {
  phase: 'idle' | 'spinning' | 'revealed'
  /** Lượt gần nhất, giữ lại sau khi đóng popup để không lặp món. */
  spin: Spin | null
}

type Action =
  | { type: 'start'; spin: Spin; instant: boolean }
  | { type: 'reveal' }
  | { type: 'close' }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'start':
      return { phase: action.instant ? 'revealed' : 'spinning', spin: action.spin }
    case 'reveal':
      return { ...state, phase: 'revealed' }
    case 'close':
      return { ...state, phase: 'idle' }
  }
}

export function useSpin() {
  const [{ phase, spin }, dispatch] = useReducer(reducer, { phase: 'idle', spin: null })

  useEffect(() => {
    if (phase !== 'spinning' || !spin) return
    const timer = setTimeout(() => {
      playReveal(spin.winner.rarity)
      dispatch({ type: 'reveal' })
    }, spin.durationMs + LANDING_PAUSE_MS)
    return () => clearTimeout(timer)
  }, [phase, spin])

  function open(pool: readonly Food[]) {
    const winner = pickFood(pool, spin ? [spin.winner.id] : [], Math.random)
    if (!winner) return
    unlockAudio()
    const instant = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    dispatch({
      type: 'start',
      instant,
      spin: {
        id: (spin?.id ?? 0) + 1,
        winner,
        strip: buildStrip(pool, winner, Math.random),
        stopRatio: getStopRatio(Math.random),
        durationMs: getSpinDuration(Math.random),
      },
    })
    if (instant) playReveal(winner.rarity)
  }

  function skip() {
    if (phase !== 'spinning' || !spin) return
    playReveal(spin.winner.rarity)
    dispatch({ type: 'reveal' })
  }

  function close() {
    dispatch({ type: 'close' })
  }

  return { phase, spin, open, skip, close }
}
