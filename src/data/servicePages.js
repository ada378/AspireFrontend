import catalogData from './catalogData.json';

// One indexable page per core service. Prices, timelines and features come from
// catalogData.json, so updating the catalogue updates these pages too.
const items = (catId, filter = () => true) =>
  catalogData.categories.find((c) => c.id === catId).items.filter(filter);

export const servicePages = [
  {
    slug: 'website-development',
    navLabel: 'Website Development',
    summary: 'Landing pages, business websites and web apps, from Rs. 8,000.',
    title: 'Website Development Cost in Lucknow | From ₹8,000',
    description:
      'Website development cost in Lucknow: landing page from ₹8,000, business website from ₹15,000, online store from ₹30,000. See what each price includes.',
    h1: 'Website Development in Lucknow: Cost and Packages',
    intro: [
      'Aspire MediaTech Solutions builds landing pages, business websites, online stores and custom web applications from our office at Felix Square, near Lulu Mall, Lucknow.',
      'If you need a page for one offer or campaign, a landing page is enough. A 5-7 page business website suits a company that wants to explain its services and collect enquiries. For logins, dashboards or your own workflow, you need a custom web application.'
    ],
    pricesHeading: 'Website development cost in Lucknow',
    sections: [
      {
        heading: 'What changes the cost of a website',
        points: [
          ['Number of pages', 'A single landing page costs less than a 5-7 page business website because there is less to design and write.'],
          ['Selling online', 'A cart, payment gateway, shipping rules and order dashboard add work, so online stores start higher.'],
          ['Custom features', 'Logins, user roles, dashboards and links to other software need custom development, which starts at Rs. 50,000.'],
          ['Ready platform or custom build', 'Shopify and WooCommerce stores reuse an existing platform, so they cost less than a store built from scratch.']
        ]
      },
      {
        heading: 'Costs to plan for after launch',
        text: 'Every website also needs a domain name and hosting, which renew regularly. Shopify charges its own monthly fee. Ask us which of these apply to your project so your quote has no gaps.'
      }
    ],
    items: items('web-development'),
    faqs: [
      {
        q: 'How much does a website cost in Lucknow?',
        a: 'With us, a basic landing page is Rs. 8,000 - Rs. 12,000 and a 5-7 page business website is Rs. 15,000 - Rs. 25,000. E-commerce websites are Rs. 30,000 - Rs. 60,000, and custom web applications start at Rs. 50,000.'
      },
      {
        q: 'How long does it take to build a website?',
        a: 'A landing page takes 3-5 days, a business website 7-10 days and an e-commerce website 14-21 days. Custom web applications take 3-6 weeks.'
      },
      {
        q: 'Is SEO included with the website?',
        a: 'Basic SEO optimization is included with landing pages. The business website package includes on-page SEO and Google Analytics setup.'
      }
    ]
  },
  {
    slug: 'mobile-app-development',
    navLabel: 'Mobile App Development',
    summary: 'Android and cross-platform apps, from Rs. 20,000.',
    title: 'Mobile App Development in Lucknow | Android & iOS',
    description:
      'Android and iOS app development in Lucknow: e-commerce, food delivery, booking and enterprise apps. Prices from ₹20,000 with clear timelines.',
    h1: 'Mobile App Development Company in Lucknow',
    intro: [
      'We design and build Android and cross-platform mobile apps for businesses in Lucknow and across India, from a first Android app to multi-panel delivery and booking platforms.',
      'The price depends mostly on how many user roles the app has. An app used only by your customers costs less than one that also needs a delivery partner app and a restaurant or admin panel.'
    ],
    items: [...items('app-development'), ...items('app-addons-bundles', (i) => i.type === 'Bundle' || /UI\/UX/.test(i.title))],
    faqs: [
      {
        q: 'How much does app development cost in Lucknow?',
        a: 'With us, a basic Android app is Rs. 20,000 - Rs. 35,000, an e-commerce app Rs. 50,000 - Rs. 90,000 and a food delivery app Rs. 80,000 - Rs. 1,50,000. Custom enterprise apps start at Rs. 1,50,000.'
      },
      {
        q: 'How long does it take to build an app?',
        a: 'A basic Android app takes 10-15 days, an e-commerce app 20-30 days and a food delivery app 4-6 weeks.'
      },
      {
        q: 'Do you offer app maintenance?',
        a: 'Yes. App maintenance is Rs. 5,000 - Rs. 10,000 per month and covers OS version updates, bug fixes and server monitoring.'
      }
    ]
  },
  {
    slug: 'ecommerce-development',
    navLabel: 'E-Commerce Development',
    summary: 'Shopify, WooCommerce and custom online stores, from Rs. 12,000.',
    title: 'Shopify Website Developer in Lucknow | From ₹15,000',
    description:
      'Shopify website developer in Lucknow. Store setup from ₹15,000 in 5-8 days with theme, products, payments and shipping. WooCommerce and custom stores too.',
    h1: 'Shopify & E-Commerce Website Developer in Lucknow',
    intro: [
      'We set up online stores on Shopify and WooCommerce, build custom e-commerce websites, and design listings and brand stores for Amazon and Flipkart sellers.',
      'Shopify and WooCommerce are the quicker way to start selling. A custom store makes sense when you need features those platforms do not offer. Our store bundles combine setup with product listings and ads.'
    ],
    sections: [
      {
        heading: 'Shopify, WooCommerce or a custom store?',
        points: [
          ['Shopify', 'Rs. 15,000 - Rs. 25,000, ready in 5-8 days. Hosting is included in the monthly fee you pay Shopify. Good if you want to sell quickly and manage the store yourself.'],
          ['WooCommerce', 'Rs. 12,000 - Rs. 20,000, ready in 5-7 days. It runs on WordPress, so you arrange hosting but pay no platform subscription. Good if you already have a WordPress site.'],
          ['Custom store', 'Rs. 30,000 - Rs. 60,000, ready in 14-21 days. Good when you need features the ready platforms do not offer.']
        ]
      },
      {
        heading: 'What our Shopify store setup includes',
        text: 'We customize a premium theme, upload your products and arrange them into collections, set up payments and shipping, and add conversion apps. The store works on mobile phones from day one.'
      }
    ],
    items: [
      ...items('web-development', (i) => /E-Commerce|Shopify|WooCommerce/.test(i.title)),
      ...items('ecommerce-bundles')
    ],
    faqs: [
      {
        q: 'What does a Shopify or WooCommerce store cost?',
        a: 'Shopify store setup is Rs. 15,000 - Rs. 25,000 and takes 5-8 days. WooCommerce setup is Rs. 12,000 - Rs. 20,000 and takes 5-7 days.'
      },
      {
        q: 'Which payment gateways can you integrate?',
        a: 'Our e-commerce websites support Razorpay and Stripe. Cashfree is also available through our payment gateway integration service.'
      },
      {
        q: 'Do you help with Amazon and Flipkart?',
        a: 'Yes. We offer Amazon A+ content at Rs. 3,000 per product, Amazon brand store design at Rs. 8,000 - Rs. 15,000, and ads setup and management for Amazon and Flipkart.'
      }
    ]
  },
  {
    slug: 'seo-services',
    navLabel: 'SEO Services',
    summary: 'Monthly SEO for your website and Google Business Profile, Rs. 10,000 per month.',
    title: 'SEO Services in Lucknow | ₹10,000 per Month | Aspire',
    description:
      'SEO services in Lucknow for ₹10,000 per month: keyword research, on-page and technical SEO, Google Business Profile and a monthly report.',
    h1: 'SEO Services in Lucknow',
    intro: [
      'SEO helps your website appear on Google when people nearby search for what you sell. Aspire MediaTech Solutions offers a monthly SEO plan for Rs. 10,000, run from our office near Lulu Mall, Lucknow.',
      'We fix the technical problems that keep pages out of Google, match each page to what your customers search for, and improve your Google Business Profile so you can be found on Maps too. Unlike ads, you do not pay for each click, but results take longer to build.'
    ],
    pricesHeading: 'SEO services price in Lucknow',
    sections: [
      {
        heading: 'How our SEO work goes',
        points: [
          ['Find the right searches', 'We look for what your customers type into Google, starting with searches from people who are ready to buy in your area.'],
          ['Fix the website', 'We correct titles, headings, speed and indexing problems so Google can read every page.'],
          ['Improve your Google Business Profile', 'Complete, accurate details help people nearby find you on Google Maps.'],
          ['Report every month', 'You see what was done and how the website is performing on Google.']
        ]
      },
      {
        heading: 'Is SEO right for your business?',
        text: 'SEO suits you if customers already search for your product or service and you can wait a few months for results. If you need enquiries this week, start with Google Ads and add SEO alongside.'
      }
    ],
    items: [
      ...items('digital-ads', (i) => /SEO/.test(i.title)),
      ...items('ecommerce-bundles', (i) => /SEO/.test(i.title)),
      ...items('app-addons-bundles', (i) => /ASO/.test(i.title))
    ],
    faqs: [
      {
        q: 'How much do SEO services cost in Lucknow?',
        a: 'Our SEO Monthly Plan is Rs. 10,000 per month. SEO for product listings and app store optimization are separate services at Rs. 5,000 per month each.'
      },
      {
        q: 'How long does SEO take to show results?',
        a: 'SEO usually takes a few months. It depends on your competition, the current state of your website and how new it is.'
      },
      {
        q: 'Do you guarantee the first position on Google?',
        a: 'No. Google decides the rankings, so nobody can honestly guarantee a position. We show you the work done and how your website is performing in a monthly report.'
      },
      {
        q: 'Should I choose SEO or Google Ads?',
        a: 'Google Ads can bring visitors as soon as a campaign is running, but they stop when you stop paying. SEO takes longer and keeps working for longer. Many businesses start with ads and build SEO alongside.'
      }
    ]
  },
  {
    slug: 'google-meta-ads',
    navLabel: 'Google & Meta Ads',
    summary: 'Google, Facebook and Instagram ads managed monthly, from Rs. 5,000 per month.',
    title: 'Google Ads & Meta Ads Agency in Lucknow | Aspire',
    description:
      'Google Ads, Facebook and Instagram ads management in Lucknow. One-time setup from ₹3,000 and monthly management from ₹5,000 with reports.',
    h1: 'Google Ads & Meta Ads Management in Lucknow',
    intro: [
      'We set up and manage ad campaigns on Google, Facebook, Instagram, Amazon and Flipkart for businesses in Lucknow and across India.',
      'Google Search ads reach people who are already looking for what you sell. Facebook and Instagram ads introduce your business to people who are not searching yet. You can take a one-time setup and run the ads yourself, or have us manage them every month.'
    ],
    items: items('digital-ads', (i) => !/SEO/.test(i.title)),
    faqs: [
      {
        q: 'What do you charge for Google Ads management?',
        a: 'Google Ads setup is a one-time Rs. 4,000. Monthly management is Rs. 6,000, and full management with optimization is Rs. 10,000 per month.'
      },
      {
        q: 'What do you charge for Facebook and Instagram ads?',
        a: 'Basic Meta Ads setup is a one-time Rs. 3,000. Managing one campaign is Rs. 5,000 per month, three campaigns Rs. 8,000 per month, and full management with creatives Rs. 12,000 per month.'
      },
      {
        q: 'Can you run ads for my online store?',
        a: 'Yes. We offer Meta Ads for e-commerce at Rs. 10,000 per month, Google Shopping Ads at Rs. 8,000 per month, and a full e-commerce ads bundle at Rs. 20,000 per month.'
      }
    ]
  },
  {
    slug: 'video-editing-graphic-design',
    navLabel: 'Video Editing & Graphic Design',
    summary: 'Reels, ad films, logos and social posts. Reels from Rs. 800.',
    title: 'Video Editing Services in Lucknow | Reels from ₹800',
    description:
      'Video and reel editing services in Lucknow: Instagram reels from ₹800, YouTube videos from ₹2,000, 8 reels a month for ₹8,000. Graphic design too.',
    h1: 'Video & Reel Editing Services in Lucknow',
    intro: [
      'We edit Instagram reels, YouTube videos and ad films for businesses in Lucknow. The same team also designs logos, brand kits, banners and social media posts.',
      'You can order a single video or design, or choose a monthly package if you post regularly.'
    ],
    pricesHeading: 'Video editing and graphic design prices',
    sections: [
      {
        heading: 'Which video do you need?',
        points: [
          ['Short reel or story', 'Under 60 seconds, for Instagram Reels and YouTube Shorts, with captions, transitions and trending audio.'],
          ['YouTube video', '5-10 minutes, with B-roll, noise reduction and a thumbnail concept.'],
          ['Promotional or ad video', 'Built around a hook and a clear call to action, with motion graphics, for paid campaigns.'],
          ['Monthly reels package', '8 vertical reels a month for Rs. 8,000, with help on scripts and hooks. This works out to Rs. 1,000 per reel.']
        ]
      }
    ],
    items: items('creative-video'),
    faqs: [
      {
        q: 'How much does reel editing cost?',
        a: 'A short reel or story under 60 seconds is Rs. 800 - Rs. 1,500 per video. A monthly package of 8 reels is Rs. 8,000.'
      },
      {
        q: 'What do I get with a logo design?',
        a: 'Logo design is Rs. 2,000 - Rs. 5,000. It includes 3 concept directions, vector and transparent PNG files, and full commercial copyright.'
      },
      {
        q: 'Do you have a monthly social media design package?',
        a: 'Yes. For Rs. 5,000 per month you get 15 custom branded social media posts, plus story templates and carousel slides.'
      }
    ]
  }
];

export const getServicePage = (slug) => servicePages.find((s) => s.slug === slug);
