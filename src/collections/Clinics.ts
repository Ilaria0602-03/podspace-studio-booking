import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug, preventDependentDeletion } from '../lib/modelIntegrity'
import { day, slug, startTime } from './fields'

// A recording studio: its details and bookable time slots.
export const Clinics: CollectionConfig = {
  slug: 'clinics',
  labels: { singular: 'Recording Studio', plural: 'Recording Studios' },
  admin: {
    useAsTitle: 'name',
  },
  access: publicContent,
  hooks: {
    beforeChange: [checkUniqueSlug],
    beforeDelete: [
      preventDependentDeletion(
        'timeSlots',
        'clinic',
        "This studio still has time slots. Open Time Slots and move each one to another studio or delete it (move or delete a slot's bookings first). Then delete the studio.",
      ),
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    slug,
    day,
    startTime,
    {
      name: 'endTime',
      type: 'text',
      required: true,
      admin: {
        description: 'Use the 24-hour clock, for example 17:00.',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      admin: {
        description:
          'If your course gave you a personal code for warm-up 4, put it in this summary.',
      },
    },
    // Add new studio fields here, above the time slots list, so they also show above it in /admin.
    {
      name: 'capacity',
      type: 'number',
      min: 1,
      admin: { description: 'Maximum number of people in the studio.' },
    },
    {
      name: 'hourlyPrice',
      type: 'number',
      min: 0,
      admin: { description: 'Price per hour in euros.' },
    },
    {
      name: 'equipment',
      type: 'relationship',
      relationTo: 'equipment',
      hasMany: true,
    },
    // The reverse side (a join) of the one-to-many: one studio has many time slots. The link is stored
    // once, in each time slot's "clinic" field.
    {
      name: 'timeSlots',
      type: 'join',
      collection: 'timeSlots',
      on: 'clinic',
    },
  ],
}
