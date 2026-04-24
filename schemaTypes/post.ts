import { defineType, defineField } from 'sanity'

export const post = defineType({
  name: 'post',
  type: 'document',
  title: 'Post',

  fields: [
    defineField({ name: 'title', type: 'string' }),

    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title' }
    }),

    defineField({ name: 'excerpt', type: 'text' }),

    defineField({ name: 'content', type: 'array', of: [{ type: 'block' }] }),

    defineField({
      name: 'coverImage',
      type: 'image',
      options: { hotspot: true }
    }),

    defineField({
      name: 'imageAlt',
      type: 'string'
    }),

    defineField({
      name: 'category',
      type: 'string'
    }),

    defineField({
      name: 'tags',
      type: 'array',
      of: [{ type: 'string' }]
    }),

    defineField({
      name: 'publishedAt',
      type: 'datetime'
    }),

    defineField({
      name: 'readTime',
      type: 'number'
    })
  ]
})