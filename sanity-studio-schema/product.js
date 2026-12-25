// This file defines the "product" content type for your OWN separate Sanity
// Studio project (created with `npm create sanity@latest` — see README.md →
// "Connect Sanity CMS"). It is NOT part of the Next.js build; copy it into
// that project's schemaTypes folder.
//
// It uses defineField/defineType from the 'sanity' package, which that
// separate Studio project already has installed.
import { defineField, defineType } from 'sanity'

export const productType = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Product Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'price',
      title: 'Price (Rs.)',
      type: 'number',
      validation: (rule) => rule.required().positive(),
    }),
    defineField({
      name: 'compareAtPrice',
      title: 'Compare-at Price (Rs.) — shown crossed out, for discounts',
      type: 'number',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'New Arrivals', value: 'new-arrivals' },
          { title: 'Summer Collection', value: 'summer-collection' },
          { title: 'Winter Collection', value: 'winter-collection' },
          { title: 'Formal Wear', value: 'formal' },
          { title: 'Casual Wear', value: 'casual' },
          { title: 'Party Wear', value: 'party-wear' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'sizes',
      title: 'Available Sizes',
      type: 'array',
      of: [{ type: 'string' }],
      options: { list: ['S', 'M', 'L', 'XL', 'XXL'] },
    }),
    defineField({
      name: 'colors',
      title: 'Colours',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', title: 'Colour Name', type: 'string' },
            { name: 'hex', title: 'Hex Code', type: 'string', description: 'e.g. #c48a7a' },
          ],
        },
      ],
    }),
    defineField({ name: 'fabric', title: 'Fabric', type: 'string' }),
    defineField({ name: 'description', title: 'Short Description', type: 'text', rows: 3 }),
    defineField({
      name: 'details',
      title: 'Product Details (bullet points)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'stock',
      title: 'Stock Quantity',
      type: 'number',
      description: 'Set to 0 to show "Out of Stock" on the site. Leave empty if you don\'t track stock.',
    }),
    defineField({
      name: 'featured',
      title: 'Show in Customer Favourites',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: 'name', media: 'images.0', subtitle: 'category' },
  },
})

export const schemaTypes = [productType]
