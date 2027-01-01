import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

// The studio picture, from the media library.
const STUDIO_IMAGE = 'recording-studio'

export const metadata: Metadata = {
  title: 'Recording Studios',
  description: 'Explore our recording studios and find the space that suits your podcast.',
}

export default async function ClinicsPage() {
  const payload = await getPayload({ config })
  const studios = (
    await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 0, limit: 20 })
  ).docs
  const picture = (
    await payload.find({
      collection: 'media',
      where: { filename: { contains: STUDIO_IMAGE } },
      limit: 1,
    })
  ).docs[0]

  return (
    <div className="pb-6">
      <PageTitle
        title="Recording Studios"
        intro="Explore our recording studios and find the space that suits your podcast. Check the available details and book a recording session."
        image={imageFrom(picture)}
      />
      {studios.length === 0 ? (
        <Notice tone="warning" label="Coming soon" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">Our studios are coming soon</p>
          <p>Studio details and booking availability will appear here shortly.</p>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {studios.map((studio) => (
            <li key={studio.id} className="grid">
              <FramedCard
                title={studio.name}
                href={`/studios/${studio.slug}`}
                accent="coral"
                headingLevel="h2"
              >
                <p className="font-semibold">{formatWhen(studio)}</p>
                <p>{studio.summary}</p>
                <ButtonLink href={`/studios/${studio.slug}`} className="w-fit">
                  View studio details
                </ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
