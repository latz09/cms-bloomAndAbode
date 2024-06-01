export default {
    name: 'recentFavoritePosts',
    type: 'document',
    title: 'Recent Favorite Blog Posts',
    fields: [
      {
        name: 'selectedPosts',
        type: 'array',
        title: 'Select Blog Posts',
        of: [{ type: 'reference', to: [{type: 'blogPost'}] }], // Allows multiple blog posts to be selected
      },
    ],
  }

// {
//     name: 'selectedPosts',
//     type: 'array',
//     title: 'Select Blog Posts',
//     of: [{ type: 'reference', to: [{ type: 'blogPost' }] }],
//     description: 'Select the blog posts to be featured.',
//     validation: Rule => Rule.unique()
// },
