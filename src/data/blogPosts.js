// Newest post first. To add a post, copy an entry and change every field.
// Block types: { h }, { p }, { list }, { table: { head, rows } }.
// Inside p, use { text, to } for a link to another page of this site.
export const blogPosts = [
  {
    slug: 'website-budget-small-business-lucknow',
    title: 'How Much Should a Small Business in Lucknow Spend on a Website?',
    seoTitle: 'Small Business Website Budget: A Lucknow Guide',
    description:
      'Do you need an ₹8,000 landing page or a ₹60,000 online store? How to choose the right website budget for a shop, clinic, coaching centre or brand in Lucknow.',
    date: '2026-12-26',
    relatedService: 'website-development',
    relatedText: 'See website prices and packages',
    blocks: [
      {
        p: [
          'Most small businesses in Lucknow should plan for Rs. 15,000 to Rs. 25,000. That pays for a 5-7 page website with your services, photos, location and an enquiry form. You can spend less if you only need one page, and you will spend more if you want to sell online.'
        ]
      },
      {
        p: [
          'The prices in this guide are our own at Aspire MediaTech Solutions. Other companies will quote differently, so use the numbers to compare what you are getting, not only what you are paying.'
        ]
      },
      { h: 'Start with what the website has to do' },
      {
        p: [
          'Before you ask anyone for a price, finish this sentence: "When someone opens my website, I want them to..." The answer usually decides the budget.'
        ]
      },
      {
        table: {
          head: ['You want visitors to', 'What you need', 'Our price', 'Time'],
          rows: [
            ['Call or WhatsApp about one offer', 'Landing page', 'Rs. 8,000 - Rs. 12,000', '3-5 days'],
            ['Compare your services and trust you', 'Business website, 5-7 pages', 'Rs. 15,000 - Rs. 25,000', '7-10 days'],
            ['Buy a few products online', 'WooCommerce or Shopify store', 'Rs. 12,000 - Rs. 25,000', '5-8 days'],
            ['Buy from a store with its own features', 'E-commerce website', 'Rs. 30,000 - Rs. 60,000', '14-21 days'],
            ['Log in and use a system', 'Custom web application', 'Rs. 50,000 and up', '3-6 weeks']
          ]
        }
      },
      { h: 'What this looks like for four local businesses' },
      {
        p: [
          'These are examples to help you place yourself, not real clients.'
        ]
      },
      {
        list: [
          'A dental clinic in Gomti Nagar needs patients to see its treatments, doctors, timings and location. A 5-7 page business website covers this. Online booking can wait until phone calls become hard to manage.',
          'A coaching centre running admissions for one batch needs a single landing page with the course, the fee, the start date and a form. If it teaches many courses, a business website is the better choice.',
          'A chikankari seller who already gets orders on Instagram needs a store that takes payments. Shopify or WooCommerce is enough to start.',
          'A distributor whose dealers place repeat orders needs logins and separate price lists. That is a custom web application, and it should be planned carefully before anyone starts building.'
        ]
      },
      { h: 'The costs that come after launch' },
      {
        p: [
          'A website has running costs, and many quotes leave them out. Ask about each of these before you pay an advance:'
        ]
      },
      {
        list: [
          'Domain name: your web address, renewed every year. Make sure it is registered in your name and not the agency\'s.',
          'Hosting: the server your website runs on. Ask for the renewal price, because it is often higher than the first-year offer.',
          'Platform fee: Shopify charges a monthly subscription. WooCommerce has no subscription, but you arrange the hosting yourself.',
          'Payment gateway: companies like Razorpay deduct a fee from each online payment.',
          'Changes: find out who updates prices and photos later, and what that costs.'
        ]
      },
      { h: 'Where you can save, and where you should not' },
      {
        p: [
          'You can save by writing the first draft of your own text, taking clear photos on your phone in daylight, and starting with fewer pages. Pages can be added later without rebuilding the site.'
        ]
      },
      {
        p: [
          'Do not save on the mobile version. Open the agency\'s earlier work on your own phone, on mobile data, and see how long it takes to load. Also check that the site has basic SEO, which means a separate title and description for every page. Without that, Google has little to go on when it decides what each page is about.'
        ]
      },
      { h: 'Six questions to ask before you pay' },
      {
        list: [
          'How many pages are included, and what does an extra page cost?',
          'Will the domain and hosting accounts be in my name?',
          'How many rounds of changes do I get?',
          'Is on-page SEO included, or is it separate?',
          'What will I pay in the second year?',
          'If we stop working together, do I get the website files and logins?'
        ]
      },
      {
        p: [
          'Get the answers in writing, even if it is a WhatsApp message. If two quotes are far apart, these six answers usually explain the difference.'
        ]
      },
      { h: 'If your budget is under Rs. 10,000' },
      {
        p: [
          'Set up your Google Business Profile first. It is free, and it puts your name, photos, timings and phone number on Google Maps. Then add a simple landing page you can share on WhatsApp and Instagram. When enquiries start coming in, move up to a full business website.'
        ]
      },
      { h: 'Next step' },
      {
        p: [
          'Our ',
          { text: 'website development cost in Lucknow', to: '/services/website-development' },
          ' page lists what each package includes. If you are not sure which one fits, ',
          { text: 'tell us what you want the website to do', to: '/contact' },
          ' and we will suggest the smallest option that does the job. You can also visit us at Felix Square, near Lulu Mall.'
        ]
      }
    ]
  }
];

export const getBlogPost = (slug) => blogPosts.find((p) => p.slug === slug);

export const formatDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${d} ${months[m - 1]} ${y}`;
};
