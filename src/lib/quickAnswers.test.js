import { QUICK_ANSWERS } from './quickAnswers'
import { FAQS } from './faqs'
import { SCHEDULE } from './schedule'

test('the preschool answer names every Tiny Core class on the schedule', () => {
  const tiny = SCHEDULE.flatMap((d) => d.classes).filter((c) => c.program === 'tiny-core')
  expect(tiny.length).toBeGreaterThan(0)
  for (const c of tiny) expect(QUICK_ANSWERS.preschool.a).toContain(`${c.name} on`)
  expect(QUICK_ANSWERS.preschool.a).toContain('$65')
})

test('majorette is only offered when it is on the schedule', () => {
  const running = SCHEDULE.flatMap((d) => d.classes).some((c) => c.infoKey === 'Majorette')
  expect(/not running/.test(QUICK_ANSWERS.majorette.a)).toBe(!running)
})

test('the FAQ opens with these answers', () => {
  expect(FAQS[0].items.map((i) => i.q)).toEqual(Object.values(QUICK_ANSWERS).map((i) => i.q))
})
