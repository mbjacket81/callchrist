// Central settings. Edit these values instead of hunting through templates.
export const SITE = {
  name: 'CallChrist',
  url: 'https://callchrist.com',
  tagline: 'Calling on Christ in hard moments',
  description:
    'Scripture and prayers for the hard moments of life: anxiety, grief, fear, loneliness, and more. Find a verse and a prayer you can pray right now.',
  translation: 'KJV',
  translationName: 'King James Version (public domain)',

  // Paste your email provider's form action URL here (MailerLite, Buttondown, etc.).
  // Leave empty to show the form in "coming soon" mode.
  newsletterAction: '',

  // SendFox embed form ID (the data-form value from SendFox's embed code).
  // When set, this is used instead of newsletterAction.
  sendfoxFormId: 'm78p98',

  // Google Tag Manager container ID. GA4 is configured inside GTM.
  gtmId: 'GTM-5JRSSV4Q',

  // Cloudflare Web Analytics token (Dashboard > Analytics & Logs > Web Analytics).
  cfAnalyticsToken: '',

  // Seasonal moments featured on the homepage. Change these (and the heading) each season,
  // or set featured to [] to hide the section.
  featuredHeading: 'For the new year',
  featured: ['new-year', 'starting-over', 'breaking-a-habit', 'lonely-after-holidays', 'grief-during-holidays'],

  // Optional donation link (Stripe Payment Link, Buy Me a Coffee, etc.).
  donateUrl: '',
};
