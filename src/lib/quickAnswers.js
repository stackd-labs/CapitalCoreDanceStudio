import { SCHEDULE } from './schedule'
import { ADULT_PRICING, classLengthMinutes, monthlyPriceForMinutes } from './tuition'

// Direct answers to what parents type into Google or ask an AI tool. Used on the page that
// owns each topic and at the top of the FAQ. Class facts come from the schedule, so an
// answer cannot advertise a class that is not running.
const ROWS = SCHEDULE.flatMap(({ day, classes }) => classes.map((c) => ({ ...c, day })))
const list = (parts) => (parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`)
const when = (c) => `${c.name} on ${c.day}s, ${c.time}`
const price = (c) => monthlyPriceForMinutes(classLengthMinutes(c))

const tiny = ROWS.filter((c) => c.program === 'tiny-core')
const adult = ROWS.filter((c) => c.program === 'adult-core')
const majorette = ROWS.find((c) => c.infoKey === 'Majorette')
const WHERE = 'Capital Core Dance Studio, 13110 Midlothian Turnpike, Midlothian, VA'

export const QUICK_ANSWERS = {
  preschool: {
    q: 'Where can my 3-year-old take dance classes in Midlothian, VA?',
    a: `At ${WHERE}. Our Tiny Core classes are for ages 2 to 5: ${list(tiny.map(when))}. Each class is ${price(tiny[0])} a month, no experience is needed, and the first class is free.`,
  },
  adults: {
    q: 'Are there adult dance classes in Midlothian, VA for beginners?',
    a: `Yes. Capital Core Dance Studio teaches adults 16 and up, and beginners are welcome. This spring the class is ${list(adult.map(when))}. It is ${price(adult[0])} a month or $${ADULT_PRICING.dropIn} to drop in, and your first class is free.`,
  },
  majorette: {
    q: 'Is there a majorette class near Richmond, VA?',
    a: majorette
      ? `Yes. Capital Core Dance Studio in Midlothian teaches majorette for ${majorette.ages.toLowerCase()} on ${majorette.day}s, ${majorette.time}. All skill levels are welcome.`
      : 'Capital Core Dance Studio in Midlothian teaches majorette for ages 6 to 17, but the class is not running in Spring 2027. Contact us and we will let you know about the next session.',
  },
  birthdays: {
    q: 'Where can I have a kids dance birthday party in Midlothian, VA?',
    a: `At ${WHERE}. Private 90-minute parties are for ages 2 to 17, start at $199 for up to 10 children, and include an instructor, music, activities, setup and cleanup. A $50 deposit holds the date.`,
  },
}
