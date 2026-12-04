import { defineField, defineType } from 'sanity'

export const project = defineType({
  name: 'project',
  title: 'Project / Portfolio',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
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
        source: 'title.id',
      },
    }),
    defineField({
      name: 'description',
      title: 'Project Description',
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
      name: 'image',
      title: 'Project Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'client',
      title: 'Client Name',
      type: 'string',
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'number',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'object',
      fields: [
        { name: 'id', title: 'Indonesian', type: 'string' },
        { name: 'en', title: 'English', type: 'string' },
      ],
    }),
    defineField({
      name: 'outcomes',
      title: 'Project Outcomes/Results',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'id', title: 'Indonesian', type: 'string' },
            { name: 'en', title: 'English', type: 'string' },
          ],
        },
      ],
    }),
  ],
})
