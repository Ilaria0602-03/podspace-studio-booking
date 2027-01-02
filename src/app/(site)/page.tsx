// The home page helps users discover recording studios and book a podcast session.
// Its content comes from records managed in /admin, including the home page title and intro,
// studio details, and the pricing rule in the Site facts global.
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { Hero } from '@/components/site/Hero'
import { Notice } from '@/components/site/Notice'
import { Badge } from '@/components/ui/badge'
import { SITE_NAME } from '@/content/campus-cycle'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

// Read the database on every visit, never once while the site is built: editors' changes then show
// at once, and the build needs no database.
export const dynamic = 'force-dynamic'

// The home page's picture, from the media library. To use another one, upload it in /admin and put
// its file name here.
const HOME_IMAGE = 'workshop-tools'

export default async function HomePage() {
  const payload = await getPayload({ config })
  // One after the other, not all at once: simple to read, and quick enough for a page this small.
  const home = (
    await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })
  ).docs[0]
  const picture = (
    await payload.find({
      collection: 'media',
      where: { filename: { contains: HOME_IMAGE } },
      limit: 1,
    })
  ).docs[0]
  // The newest recording studio: the one a user can book now.
  const clinic = (
    await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 0, limit: 1 })
  ).docs[0]
  // The facts several pages share, such as the pricing rule (src/globals/SiteFacts.ts).
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })

  return (
    <div className="grid gap-section pt-6 sm:pt-10">
      <Hero
        title={home?.title ?? SITE_NAME}
        text={home?.intro}
        image={imageFrom(picture)}
        actions={
          <ButtonLink href={clinic ? `/studios/${clinic.slug}` : '/studios'} size="lg">
            Explore studios
          </ButtonLink>
        }
      />

      <section aria-labelledby="studios" className="grid gap-block">
        <div className="framed grid content-start gap-4 p-6 offset-coral sm:p-8">
          <Badge tone="coral">Find your sound</Badge>
          <h2 id="studios" className="text-2xl">
            Featured recording studio
          </h2>
          {clinic ? (
            <>
              <p className="font-semibold">
                {clinic.name} · {formatWhen(clinic)}
              </p>
              <p>{clinic.summary}</p>
              <ButtonLink href={`/studios/${clinic.slug}`} className="w-fit">
                Book a time slot
              </ButtonLink>
            </>
          ) : (
            <>
              <p className="font-semibold">Our recording studios are coming soon</p>
              <p>Studio details and booking availability will appear here shortly.</p>
            </>
          )}
        </div>
        {facts.pricingRule && (
          <Notice>
            <p>{facts.pricingRule}</p>
          </Notice>
        )}
      </section>
    </div>
  )
}
