import type { Access, CollectionConfig } from 'payload'

const adminOnly: Access = ({ req }) => req.user?.collection === 'admins'

export const Waitlist: CollectionConfig = {
  slug: 'waitlist',
  labels: { singular: 'Waitlist signup', plural: 'Waitlist signups' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'audience', 'createdAt'],
  },
  access: {
    create: ({ req }) => req.context?.waitlistForm === true,
    read: adminOnly,
    update: () => false,
    delete: adminOnly,
  },
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
      hooks: {
        beforeValidate: [({ value }) => typeof value === 'string' ? value.trim().toLowerCase() : value],
      },
    },
    {
      name: 'audience',
      type: 'select',
      required: true,
      options: [
        { label: 'Chatter', value: 'chatter' },
        { label: 'Agency', value: 'agency' },
      ],
    },
    {
      name: 'confirmedAdult',
      label: 'Confirmed age 18 or older',
      type: 'checkbox',
      required: true,
      validate: (value) => value === true || 'You must confirm you are 18 or older.',
    },
  ],
  indexes: [{ fields: ['email', 'audience'], unique: true }],
}
