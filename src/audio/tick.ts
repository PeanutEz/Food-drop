import type { Food, Kind, Rarity } from '../data/types'

interface Note {
  /** Tần số (Hz). */
  pitch: number
  /** Trượt tới tần số này trong suốt nốt. */
  slideTo?: number
  /** Giây, tính từ lúc bắt đầu tiếng. */
  at: number
  length: number
  volume: number
  type: OscillatorType
}

const melody = (pitches: number[], gap: number, length: number, volume: number, type: OscillatorType, from = 0) =>
  pitches.map((pitch, index): Note => ({ pitch, at: from + index * gap, length, volume, type }))

// Thang ngũ cung; mỗi bậc một âm sắc riêng để nghe là biết, không cần nhìn.
const REVEAL: Record<Rarity, Note[]> = {
  // Hai tiếng mộc ngắn.
  common: melody([523, 659], 0.12, 0.25, 0.18, 'triangle'),
  // Đàn gảy đi lên.
  good: [...melody([523, 659, 784, 1047], 0.08, 0.35, 0.16, 'triangle'), ...melody([1568], 0, 0.5, 0.06, 'sine', 0.32)],
  // Chuông ngân, từng tiếng có bội âm.
  special: [
    ...melody([784, 988, 1175, 1568], 0.15, 1.1, 0.12, 'sine'),
    ...melody([1576, 1984, 2358, 3144], 0.15, 0.6, 0.04, 'sine'),
  ],
  // Chiêng trầm, kèn khải hoàn rồi chuông lấp lánh.
  legendary: [
    ...melody([98, 99.5, 147], 0, 2.2, 0.16, 'sine'),
    ...melody([392, 523, 659, 784], 0.11, 0.3, 0.07, 'square', 0.15),
    ...melody([1047, 1319, 1568], 0, 1.2, 0.09, 'triangle', 0.62),
    ...melody([2093, 2637, 3136, 2637, 3136, 4186], 0.09, 0.3, 0.05, 'sine', 0.8),
  ],
}

/** Tiếng báo riêng theo loại, phát trước tiếng của độ hiếm. */
const INTRO: Record<Kind, { notes: Note[]; length: number }> = {
  food: { notes: [], length: 0 },
  // Nước rót sủi bọt: các nốt trượt nhanh lên.
  drink: {
    notes: [300, 380, 340, 460, 420, 560].map((pitch, index): Note => ({
      pitch,
      slideTo: pitch * 2.2,
      at: index * 0.07,
      length: 0.09,
      volume: 0.14,
      type: 'sine',
    })),
    length: 0.45,
  },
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

function playNote({ pitch, slideTo, at, length, volume, type }: Note) {
  if (muted || context?.state !== 'running') return
  const start = context.currentTime + at
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.type = type
  oscillator.frequency.setValueAtTime(pitch, start)
  if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + length)
  gain.gain.setValueAtTime(volume, start)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)
  oscillator.connect(gain).connect(context.destination)
  oscillator.start(start)
  oscillator.stop(start + length)
}

/** Tiếng gõ mõ ngắn khi một thẻ lướt qua vạch. */
export function playTick() {
  playNote({ pitch: 1150, at: 0, length: 0.035, volume: 0.12, type: 'triangle' })
}

export function playReveal({ kind, rarity }: Food) {
  const intro = INTRO[kind]
  // Lượt đầu tiên AudioContext có thể chưa kịp chạy, nên chờ resume xong mới phát.
  context
    ?.resume()
    .then(() => {
      intro.notes.forEach(playNote)
      REVEAL[rarity].forEach((note) => playNote({ ...note, at: note.at + intro.length }))
    })
    .catch(() => {})
}
