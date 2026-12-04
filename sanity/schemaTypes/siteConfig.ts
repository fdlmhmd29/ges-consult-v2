import { defineField, defineType } from 'sanity'

export const siteConfig = defineType({
  name: 'siteConfig',
  title: 'Site Configuration',
  type: 'document',
  fields: [
    defineField({
      name: 'companyName',
      title: 'Company Name',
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
      name: 'tagline',
      title: 'Company Tagline',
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
      title: 'Company Description',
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
      name: 'email',
      title: 'Contact Email',
      type: 'string',
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
    }),
    defineField({
      name: 'address',
      title: 'Office Address',
      type: 'string',
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp Number',
      type: 'string',
    }),
  ],
})
