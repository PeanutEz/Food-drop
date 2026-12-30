import { describe, expect, it } from 'vitest'
import { addPick, emptyMenu, getDayKey, parseMenu, removePick, type TodayMenu } from './menu'

const known = new Set(['pho', 'xoi'])

describe('getDayKey', () => {
  it('đổi ngày lúc 5 giờ sáng', () => {
    expect(getDayKey(new Date(2026, 0, 2, 4, 59))).toBe('2026-01-01')
    expect(getDayKey(new Date(2026, 0, 2, 5, 0))).toBe('2026-01-02')
    expect(getDayKey(new Date(2026, 0, 1, 0, 30))).toBe('2025-12-31')
  })
})

describe('parseMenu', () => {
  const menu: TodayMenu = {
    day: '2026-01-01',
    picks: [
      { meal: 'evening', id: 'pho' },
      { meal: 'morning', id: 'xoi' },
    ],
  }

  it('đọc lại đúng thực đơn cùng ngày', () => {
    expect(parseMenu(JSON.stringify(menu), '2026-01-01', known)).toEqual(menu)
  })

  it('để trống khi sang ngày mới', () => {
    expect(parseMenu(JSON.stringify(menu), '2026-01-02', known)).toEqual(emptyMenu('2026-01-02'))
  })

  it('bỏ món không còn trong dữ liệu và buổi lạ', () => {
    const raw = JSON.stringify({
      day: 'd',
      picks: [null, { meal: 'noon', id: 'gone' }, { meal: 'brunch', id: 'pho' }, { meal: 'noon', id: 'xoi' }],
    })
    expect(parseMenu(raw, 'd', known)).toEqual({ day: 'd', picks: [{ meal: 'noon', id: 'xoi' }] })
  })

  it.each([null, '', 'không phải json', 'null', '[]', '{"day":"d"}', '{"day":"d","picks":{"noon-food":"pho"}}'])(
    'chịu được giá trị lạ: %s',
    (raw) => {
      expect(parseMenu(raw, 'd', known)).toEqual(emptyMenu('d'))
    },
  )
})

describe('addPick', () => {
  it('đưa món mới lên đầu, không ghi trùng món trong cùng buổi', () => {
    let menu = addPick(emptyMenu('d1'), 'd1', { meal: 'noon', id: 'pho' })
    menu = addPick(menu, 'd1', { meal: 'noon', id: 'xoi' })
    menu = addPick(menu, 'd1', { meal: 'evening', id: 'pho' })
    menu = addPick(menu, 'd1', { meal: 'noon', id: 'pho' })
    expect(menu.picks).toEqual([
      { meal: 'noon', id: 'pho' },
      { meal: 'evening', id: 'pho' },
      { meal: 'noon', id: 'xoi' },
    ])
  })

  it('bỏ thực đơn cũ khi chốt món vào ngày mới', () => {
    const old = addPick(emptyMenu('d1'), 'd1', { meal: 'noon', id: 'pho' })
    expect(addPick(old, 'd2', { meal: 'morning', id: 'xoi' })).toEqual({
      day: 'd2',
      picks: [{ meal: 'morning', id: 'xoi' }],
    })
  })
})

describe('removePick', () => {
  it('chỉ xoá đúng món của đúng buổi', () => {
    const menu: TodayMenu = {
      day: 'd1',
      picks: [
        { meal: 'noon', id: 'pho' },
        { meal: 'evening', id: 'pho' },
        { meal: 'noon', id: 'xoi' },
      ],
    }
    expect(removePick(menu, 'd1', { meal: 'noon', id: 'pho' }).picks).toEqual([
      { meal: 'evening', id: 'pho' },
      { meal: 'noon', id: 'xoi' },
    ])
  })
})
