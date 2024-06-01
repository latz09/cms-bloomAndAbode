// export default {
//   name: 'featuredContent',
//   type: 'document',
//   title: 'Featured Content',
//   fields: [
//     {
//       name: 'category',
//       type: 'string',
//       title: 'Category',
//       options: {
//         list: [
//           {title: 'Home', value: 'Home'},
//           {title: 'Garden', value: 'Garden'},
//           {title: 'Outdoor Living', value: 'Outdoor-Living'},
//           {title: 'Parenting', value: 'Parenting'},
//         ],
//       },
//       validation: (Rule) => Rule.required(),
//     },
//     {
//       name: 'title',
//       type: 'string',
//       title: 'Title',
//     },
//     {
//       name: 'image',
//       type: 'image',
//       title: 'Image',
//       options: {hotspot: true},
//     },
//     {
//       name: 'slug',
//       type: 'slug',
//       title: 'Slug',
//       options: {
//         source: 'title',
//         maxLength: 96,
//         slugify: (input) => input.toLowerCase().replace(/\s+/g, '-').slice(0, 96),
//       },
//     },
//   ],
// }
// schemas/featuredBlogPost.js

export default {
    name: 'featuredBlogPost',
    type: 'document',
    title: 'Featured Blog Post',
    fields: [
      {
        name: 'selectedPost',
        type: 'reference',
        title: 'Select Blog Post',
        to: [{type: 'blogPost'}], // Ensure this is the correct type identifier for your blog posts
        description: 'Select the blog post to be featured.',
      },
      {
        name: 'category',
        type: 'string',
        title: 'Category',
        options: {
          list: [
            {title: 'Landing', value: 'landing'},
            {title: 'Home', value: 'home'},
            {title: 'Garden', value: 'garden'},
            {title: 'Outdoor Living', value: 'outdoor-living'},
            {title: 'Parenting', value: 'parenting'}
          ],
        },
        description: 'Select the category for the featured post.',
      }
    ]
  }
  