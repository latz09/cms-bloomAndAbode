export default {
  name: 'blogPost',
  type: 'document',
  title: 'Blog Post',
  fields: [
    {
      name: 'category',
      type: 'string',
      title: 'Category',
      options: {
        list: [
          {title: 'Home', value: 'Home'},
          {title: 'Garden', value: 'Garden'},
          {title: 'Outdoor Living', value: 'Outdoor-Living'},
          {title: 'Parenting', value: 'Parenting'},
        ],
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'title',
      type: 'string',
      title: 'Title',
      description:
        'Do not use any "special" characters in the title. Only use letters, numbers, and spaces.',
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: {
        source: 'title',
        maxLength: 96,
        slugify: (input) => input.toLowerCase().replace(/\s+/g, '-').slice(0, 96),
      },
    },
    {
      name: 'image',
      type: 'image',
      title: 'Image',
      options: {hotspot: true},
    },
    {
      name: 'mainImageCredit',
      type: 'string',
      title: 'Main Image Credit',
    },
    {
      name: 'date',
      type: 'datetime',
      title: 'Date',
    },
    {
      name: 'seoSummary',
      type: 'text',
      title: 'SEO Optimized Summary',
      description:
        'a concise and compelling summary of the pages content, utilizing keywords naturally within a sentence or two.',
      rows: 5, // Adjusts the height of the text box to make it smaller.
    },
    {
      name: 'mainOpening',
      type: 'text',
      title: 'Main Opening',
    },
    {
      name: 'subOpening',
      type: 'text',
      title: 'Sub Opening',
    },
    {
      name: 'items',
      type: 'array',
      title: 'Items',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              type: 'string',
              title: 'Title',
            },
            {
              name: 'image',
              type: 'image',
              title: 'Image',
              options: {hotspot: true},
            },
            {
              name: 'imageCredit',
              type: 'string',
              title: 'Image Credit',
            },
            {
              name: 'price',
              type: 'string',
              title: 'Price',
            },
            {
              name: 'blurb',
              type: 'text',
              title: 'Blurb',
            },
            {
              name: 'affiliateLink',
              type: 'url',
              title: 'Affiliate Link',
            },
          ],
        },
      ],
    },
    {
      name: 'closing',
      type: 'text',
      title: 'Closing',
    },
    {
      name: 'questions',
      type: 'array',
      title: 'FAQ Questions',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'question',
              type: 'string',
              title: 'Question',
            },
            {
              name: 'answer',
              type: 'text',
              title: 'Answer',
            },
          ],
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'image',
    },
  },
}
