import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import Hero from '../components/Hero'
import { Kicker, SectionHeading, PrimaryAction, GhostAction, CtaBand, InverseAction } from '../components/blocks'
import { simpleBreadcrumb } from '../lib/schema'
import { ACCENTS } from '../lib/pageAccents'
import { onAccent } from '../lib/accentContrast'

// Spring Recital teaser (Chanel 2026-12-23). The Holiday Remix 2026 page (gold, flyer,
// tickets, show order PDF + QR) was retired after the 19 December show; its history is in git.
// Back on the site's own look: the five-accent stripe hero and the default red, no holiday art.
// Only "May 2027" is known. Add the date, venue and tickets here once the studio confirms them,
// and add an eventSchema() to the JSON-LD at the same time (it needs a real date).
const ACCENT = ACCENTS.red
const SPRING_REGISTER_URL = 'https://studio.capitalcoredance.com/register/classes'

const RECITAL_JSON_LD = [simpleBreadcrumb('Recital', '/recital')]

export default function Recital() {
  return (
    <div className="min-h-screen flex flex-col bg-ink-base">
      <SEO
        title="Spring Recital 2027 | Capital Core Dance Studio"
        description="The Capital Core Dance Studio Spring Recital is coming in May 2027. Date, location and ticket details are coming soon. Spring 2027 class registration is open."
        canonical="/recital"
        jsonLd={RECITAL_JSON_LD}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 min-w-0">

      <Hero
        variant="stripe"
        eyebrow="Coming May 2027"
        title={['Spring', [{ text: 'Recital', accent: ACCENT }]]}
        tagline="Our dancers take the stage this spring"
        body="Our Spring Recital is coming in May 2027. Date, location and ticket details are coming soon."
        photoSrc="/card-recital.jpg"
        photoAlt="Young dancers performing together on stage under blue stage lights."
        photoObjectPosition="center 60%"
        accent={ACCENT}
        actions={
          <>
            <PrimaryAction accent={ACCENT} href={SPRING_REGISTER_URL} data-testid="recital-register">Register for spring classes</PrimaryAction>
            <GhostAction to="/contact">Ask us a question</GhostAction>
          </>
        }
      />

      <section className="bg-ink-deep px-6 lg:px-24 py-16 lg:py-20" aria-label="About the Spring Recital">
        <div className="max-w-[1440px] mx-auto">
          <Kicker accent={ACCENT}>Spring Recital 2027</Kicker>
          <SectionHeading className="text-white mb-6">Details coming soon</SectionHeading>
          <p data-testid="recital-coming-soon" className="font-body text-mist-300 text-[17px] leading-relaxed max-w-[60ch] m-0">
            Every class works toward the recital, so the spring session is the time to join.
            Register for Spring 2027 classes now, and we will share the recital date, location
            and tickets here and by email as soon as they are set.
          </p>
        </div>
      </section>

      <CtaBand
        accent={ACCENT}
        headline="Questions about the recital?"
        body="Reach out and we will get back to you."
        action={
          <div className="flex flex-col sm:flex-row gap-3" style={{ color: onAccent(ACCENT) }}>
            <InverseAction to="/contact">Contact us</InverseAction>
          </div>
        }
      />

      </main>
      <Footer />
    </div>
  )
}
