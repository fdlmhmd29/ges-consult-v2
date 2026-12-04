import { defineField, defineType } from 'sanity'

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Service Name',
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
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: {
        source: 'name.id',
      },
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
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
      name: 'content',
      title: 'Full Content',
      type: 'object',
      fields: [
        { name: 'id', title: 'Indonesian', type: 'array', of: [{ type: 'block' }] },
        { name: 'en', title: 'English', type: 'array', of: [{ type: 'block' }] },
        { name: 'zh', title: 'Chinese', type: 'array', of: [{ type: 'block' }] },
        { name: 'ko', title: 'Korean', type: 'array', of: [{ type: 'block' }] },
        { name: 'ja', title: 'Japanese', type: 'array', of: [{ type: 'block' }] },
      ],
    }),
    defineField({
      name: 'icon',
      title: 'Icon/Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'features',
      title: 'Features/Benefits',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'id', title: 'Indonesian', type: 'string' },
            { name: 'en', title: 'English', type: 'string' },
            { name: 'zh', title: 'Chinese', type: 'string' },
            { name: 'ko', title: 'Korean', type: 'string' },
            { name: 'ja', title: 'Japanese', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
    }),
  ],
})
