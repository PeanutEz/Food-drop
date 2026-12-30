import type { Rarity } from '../data/types'

// Thang ngũ cung; bậc càng hiếm càng nhiều nốt.
const REVEAL_NOTES: Record<Rarity, number[]> = {
  common: [523, 659],
  good: [523, 659, 784],
  special: [523, 659, 784, 1047],
  legendary: [523, 659, 784, 880, 1047, 1319],
}

let context: AudioContext | null = null
let muted = false

export function setAudioMuted(value: boolean) {
  muted = value
}

/** Phải gọi trong lúc xử lý thao tác bấm, vì trình duyệt chặn âm thanh tự phát. */
export function unlockAudio() {
  try {
    context ??= new AudioContext()
    // Safari iOS còn có trạng thái 'interrupted' sau cuộc gọi hoặc khoá màn hình.
    if (context.state !== 'running') void context.resume().catch(() => {})
  } catch {
    // Trình duyệt không hỗ trợ Web Audio: app vẫn chạy, chỉ không có tiếng.
  }
}

function playNote(frequency: number, delay: number, length: number, volume: number, type: OscillatorType) {
  if (muted || context?.state !== 'running') return
  const start = context.currentTime + delay
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.type = type
  oscillator.frequency.value = frequency
  gain.gain.setValueAtTime(volume, start)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)
  oscillator.connect(gain).connect(context.destination)
  oscillator.start(start)
  oscillator.stop(start + length)
}

/** Tiếng gõ mõ ngắn khi một thẻ lướt qua vạch. */
export function playTick() {
  playNote(1150, 0, 0.035, 0.12, 'triangle')
}

export function playReveal(rarity: Rarity) {
  // Lượt đầu tiên AudioContext có thể chưa kịp chạy, nên chờ resume xong mới phát.
  context
    ?.resume()
    .then(() =>
      REVEAL_NOTES[rarity].forEach((note, index) => playNote(note, index * 0.09, 0.7, 0.14, 'sine')),
    )
    .catch(() => {})
}
