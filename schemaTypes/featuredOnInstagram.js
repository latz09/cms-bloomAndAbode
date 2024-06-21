export default {
  name: 'featuredOnInstagram',
  type: 'document',
  title: 'Featured On Instagram',
  fields: [
    {
      name: 'posts',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Title',
              type: 'string',
            },
            {
              name: 'image',
              title: 'Image',
              type: 'image',
            },
            {
              name: 'link',
              title: 'Link',
              type: 'url',
            },
            {
              name: 'date',
              title: 'Date',
              type: 'datetime', // Adding a datetime field to track when posts are created
            },
          ],
        },
      ],
    },
  ],
} 