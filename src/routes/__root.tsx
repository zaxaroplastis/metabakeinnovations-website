import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

const siteUrl = 'https://metabakeinnovations.com'
const socialImage = `${siteUrl}/chocolate-fudge-gyros-hero.jpg`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },

      // Main SEO
      {
        title:
          'MetaBake Innovations | Zero-Waste Desserts & Chocolate Fudge Gyros',
      },
      {
        name: 'description',
        content:
          'MetaBake Innovations develops sustainable dessert concepts, transforming bakery surplus into premium experiences including My Way Chocolate Fudge Gyros.',
      },
      {
        name: 'keywords',
        content:
          'MetaBake Innovations, Chocolate Fudge Gyros, My Way Desserts, zero waste desserts, sustainable desserts, circular economy food, upcycled bakery surplus, dessert innovation, foodtech, customizable desserts',
      },
      {
        name: 'author',
        content: 'MetaBake Innovations Ltd',
      },
      {
        name: 'robots',
        content:
          'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      },

      // Open Graph – LinkedIn, Facebook, WhatsApp
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:site_name',
        content: 'MetaBake Innovations',
      },
      {
        property: 'og:title',
        content:
          'MetaBake Innovations – From Waste to Taste',
      },
      {
        property: 'og:description',
        content:
          'Discover My Way Chocolate Fudge Gyros and a zero-waste dessert platform transforming bakery surplus into premium, scalable dessert experiences.',
      },
      {
        property: 'og:url',
        content: siteUrl,
      },
      {
        property: 'og:image',
        content: socialImage,
      },
      {
        property: 'og:image:alt',
        content:
          'My Way Chocolate Fudge Gyros by MetaBake Innovations',
      },
      {
        property: 'og:locale',
        content: 'en_GB',
      },

      // X / Twitter
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content:
          'MetaBake Innovations – From Waste to Taste',
      },
      {
        name: 'twitter:description',
        content:
          'Zero-waste dessert innovation featuring My Way Chocolate Fudge Gyros and scalable experiential dessert formats.',
      },
      {
        name: 'twitter:image',
        content: socialImage,
      },
    ],

    links: [
      {
        rel: 'canonical',
        href: `${siteUrl}/`,
      },
      {
        rel: 'icon',
        href: '/favicon.ico',
      },
      {
        rel: 'sitemap',
        type: 'application/xml',
        href: '/sitemap.xml',
      },
    ],

    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'MetaBake Innovations Ltd',
          alternateName: 'MetaBake Innovations',
          url: siteUrl,
          logo: `${siteUrl}/metabake-logo.png`,
          email: 'info@metabakeinnovations.com',
          founder: {
            '@type': 'Person',
            name: 'Konstantinos Foutsitzis',
          },
          description:
            'Food innovation and R&D company developing sustainable, zero-waste dessert concepts using upcycled bakery surplus.',
          brand: {
            '@type': 'Brand',
            name: 'My Way – Tailor Made Desserts',
          },
          knowsAbout: [
            'Zero-waste desserts',
            'Bakery surplus upcycling',
            'Chocolate Fudge Gyros',
            'Circular economy food innovation',
            'Experiential dessert retail',
            'Frozen dessert distribution',
          ],
        }),
      },
    ],
  }),

  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>

      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
