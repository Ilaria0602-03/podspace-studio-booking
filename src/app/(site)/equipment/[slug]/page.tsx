import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

const findEquipment = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'equipment',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    joins: { studios: { limit: 100 } },
  })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const equipment = await findEquipment((await params).slug)
  return equipment ? { title: equipment.name } : {}
}

export default async function EquipmentPage({ params }: Props) {
  const equipment = await findEquipment((await params).slug)
  if (!equipment) notFound()

  const studios = (equipment.studios?.docs ?? []).filter((studio) => typeof studio === 'object')

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title={equipment.name} intro={equipment.description} />
      <section aria-labelledby="studios" className="grid gap-3 px-6 sm:px-10 lg:px-14">
        <h2 id="studios" className="text-2xl">
          {studios.length === 0
            ? 'No studio has this yet'
            : `Recording studios with ${equipment.name}`}
        </h2>
        <ul className="grid gap-1">
          {studios.map((studio) => (
            <li key={studio.id}>
              <Link href={`/studios/${studio.slug}`}>{studio.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
