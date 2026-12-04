import { defineField, defineType } from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({
      name: 'heroTitle',
      title: 'Hero Section Title',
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
      name: 'heroSubtitle',
      title: 'Hero Section Subtitle',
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
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'stats',
      title: 'Statistics',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'number', title: 'Number', type: 'string' },
            {
              name: 'label',
              title: 'Label',
              type: 'object',
              fields: [
                { name: 'id', title: 'Indonesian', type: 'string' },
                { name: 'en', title: 'English', type: 'string' },
              ],
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'ctaButtonText',
      title: 'CTA Button Text',
      type: 'object',
      fields: [
        { name: 'id', title: 'Indonesian', type: 'string' },
        { name: 'en', title: 'English', type: 'string' },
      ],
    }),
  ],
})
