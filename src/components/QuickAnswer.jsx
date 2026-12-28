import { textAccent } from '../lib/accentContrast'

// One question a parent would ask, answered in plain text. See src/lib/quickAnswers.js.
export default function QuickAnswer({ item, accent }) {
  return (
    <section data-testid="quick-answer" className="bg-ink-deep px-6 lg:px-24 pt-14 pb-10">
      <div className="max-w-[1440px] mx-auto border-l-4 pl-6" style={{ borderColor: accent }}>
        <h2 className="font-body font-bold text-[21px] leading-[1.35] m-0" style={{ color: textAccent(accent) }}>
          {item.q}
        </h2>
        <p className="font-body text-[16px] leading-[1.7] text-mist-300 mt-2.5 mb-0 max-w-[820px]">{item.a}</p>
      </div>
    </section>
  )
}
