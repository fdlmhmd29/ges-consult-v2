import { defineField, defineType } from 'sanity'

export const certification = defineType({
  name: 'certification',
  title: 'Certification / Legality Document',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Certification Name',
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
      name: 'description',
      title: 'Description',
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
      name: 'issuer',
      title: 'Issued By',
      type: 'string',
    }),
    defineField({
      name: 'issueDate',
      title: 'Issue Date',
      type: 'date',
    }),
    defineField({
      name: 'expiryDate',
      title: 'Expiry Date',
      type: 'date',
    }),
    defineField({
      name: 'certificateNumber',
      title: 'Certificate Number',
      type: 'string',
    }),
    defineField({
      name: 'document',
      title: 'Document/Image',
      type: 'image',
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
      name: 'order',
      title: 'Display Order',
      type: 'number',
    }),
  ],
})
