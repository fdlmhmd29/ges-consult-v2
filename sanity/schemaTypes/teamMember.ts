import { defineField, defineType } from 'sanity'

export const teamMember = defineType({
  name: 'teamMember',
  title: 'Team Member',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
    }),
    defineField({
      name: 'position',
      title: 'Position/Title',
      type: 'object',
      fields: [
        { name: 'id', title: 'Indonesian', type: 'string' },
        { name: 'en', title: 'English', type: 'string' },
        { name: 'zh', title: 'Chinese', type: 'string' },
        { name: 'ko', title: 'Korean', type: 'string' },
        { name: 'ja', title: 'Japanese', type: 'string' },
      ],
    }),
    defineField({
      name: 'bio',
      title: 'Biography',
      type: 'object',
      fields: [
        { name: 'id', title: 'Indonesian', type: 'text' },
        { name: 'en', title: 'English', type: 'text' },
        { name: 'zh', title: 'Chinese', type: 'text' },
        { name: 'ko', title: 'Korean', type: 'text' },
        { name: 'ja', title: 'Japanese', type: 'text' },
      ],
    }),
    defineField({
      name: 'expertise',
      title: 'Area of Expertise',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
    }),
  ],
})
