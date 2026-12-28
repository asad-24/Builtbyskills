export type TrackOverview = {
  slug: string
  title: string
  image: string
  summary: string
  mentorship?: string
  project: string
  modules: { title: string; topics: string[] }[]
}

export const aiCourseCopy = {
  "digital-marketing": {
    title: "AI-Powered Performance Marketing & Meta Ads Specialist",
    shortTitle: "AI Performance Marketing",
    summary: "Master Meta Ads, Google Ads, AI-driven campaign optimization, advanced audience targeting, retargeting, and profitable scaling strategies.",
    mentorship: "Free Fiverr Mentorship Included",
  },
  "graphic-design": {
    title: "AI-Powered Advanced Graphic Design",
    shortTitle: "AI Graphic Design",
    summary: "Master AI-driven design, prompt engineering, creative automation, professional branding, and next-generation visual content creation.",
    mentorship: "Free Fiverr Mentorship Included",
  },
} as const

export const trackOverviews: TrackOverview[] = [
  {
    slug: "amazon", title: "Amazon Success Course", image: "/img/courses/amazon.webp",
    summary: "Build practical marketplace skills, from product research and sourcing to listings, fulfillment, and day-to-day seller operations.",
    project: "Prepare a product research report, an optimized listing, and a seller operations checklist for your portfolio.",
    modules: [
      { title: "Marketplace foundations", topics: ["Amazon business models and seller workflows", "Seller Central navigation and account health", "Understanding marketplace fees and product margins"] },
      { title: "Product research & sourcing", topics: ["Demand, competition, and product selection", "Supplier research and sourcing fundamentals", "Costing, profitability, and inventory planning"] },
      { title: "Listings & fulfillment", topics: ["Keyword research, product titles, and listing content", "Product imagery and listing optimization", "FBA and FBM workflows, shipments, and order management"] },
      { title: "Seller operations & client work", topics: ["Performance reporting and account handling", "Customer service and operational checklists", "Packaging Amazon virtual assistant services"] },
    ],
  },
  {
    slug: "digital-marketing", ...aiCourseCopy["digital-marketing"], image: "/img/courses/digital-marketing.webp",
    project: "Develop a performance marketing portfolio with a Meta Ads and Google Ads campaign plan, AI-assisted creatives, a conversion tracking framework, and a client-ready ROAS and scaling report.",
    modules: [
      { title: "Performance strategy & Meta Ads specialization", topics: ["Performance marketing objectives, customer journeys, and campaign briefs", "Facebook and Instagram advertising in Meta Ads Manager", "Advanced audience research, segmentation, and targeting", "Creative strategy, placements, and campaign structure"] },
      { title: "Google Ads & conversion tracking", topics: ["Google Ads search campaigns, keyword intent, and ad messaging", "Conversion tracking, Meta Pixel, and event measurement", "Reading attribution reports and measuring campaign performance"] },
      { title: "AI-powered campaigns & marketing automation", topics: ["AI-driven advertising strategies and prompt engineering for ad creatives", "AI-assisted audience insights, creative testing, and campaign optimization", "Marketing automation, lead nurturing, and campaign workflows"] },
      { title: "Retargeting, ROAS optimization & profitable scaling", topics: ["Retargeting audiences and customer journey campaigns", "ROAS, acquisition costs, and performance reporting", "Budget optimization, testing frameworks, and profitable scaling strategies"] },
      { title: "Freelancing & free Fiverr mentorship", topics: ["Package Meta Ads and performance marketing services", "Create a Fiverr profile, focused gigs, and a campaign portfolio", "Client outreach, proposals, and professional reporting"] },
    ],
  },
  {
    slug: "ebay", title: "eBay Complete Course", image: "/img/courses/ebay.webp",
    summary: "Learn the workflows behind a well-managed eBay business, including sourcing, product listings, shipping, customer service, and seller performance.",
    project: "Create a product sourcing shortlist, sample marketplace listings, and an order management workflow.",
    modules: [
      { title: "Seller foundations", topics: ["Marketplace navigation and store setup", "Seller standards and account management", "Fees, pricing, and profit calculations"] },
      { title: "Product research & sourcing", topics: ["Researching demand and competing listings", "Evaluating suppliers and product opportunities", "Inventory and pricing decisions"] },
      { title: "Listings & order management", topics: ["Titles, item specifics, photography, and descriptions", "Listing optimization and store organization", "Order processing, shipping, and tracking"] },
      { title: "Customer experience & growth", topics: ["Buyer communication and returns workflows", "Seller performance and sales reporting", "Preparing an eBay virtual assistant service offer"] },
    ],
  },
  {
    slug: "graphic-design", ...aiCourseCopy["graphic-design"], image: "/img/courses/graphic-design.webp",
    project: "Build a professional brand identity and a coordinated AI-assisted visual content campaign, including a prompt library, an automated creative workflow, and a portfolio case study for freelance clients.",
    modules: [
      { title: "Creative AI & prompt engineering", topics: ["AI-powered graphic design and generative AI tools", "Prompt engineering for creative direction and visual exploration", "Refining generated visuals for quality, consistency, and responsible use"] },
      { title: "Advanced branding & visual communication", topics: ["Composition, visual hierarchy, typography, and color systems", "Professional branding, logo concepts, and brand identity systems", "Translating client briefs into clear visual communication"] },
      { title: "AI-assisted content creation", topics: ["Generative AI workflows for next-generation visual content", "Photoshop AI features, retouching, and image compositing", "Illustrator vector artwork, social media creatives, and campaign assets"] },
      { title: "Creative workflow automation & portfolio", topics: ["Automate repetitive creative tasks and adapt content across formats", "Combine AI tools with professional design workflows", "Present portfolio case studies and prepare client-ready deliverables"] },
      { title: "Freelancing & free Fiverr mentorship", topics: ["Package AI-assisted design and branding services", "Build a Fiverr profile, focused gigs, and a professional portfolio", "Client communication, feedback, and freelance project delivery"] },
    ],
  },
  {
    slug: "shopify", title: "Shopify Complete Course", image: "/img/courses/shopify.webp",
    summary: "Learn how to build and manage an online store, with practical guidance on product research, storefront design, operations, and launch planning.",
    project: "Build a demonstration storefront with product pages, collections, store policies, and a launch checklist.",
    modules: [
      { title: "Ecommerce & product strategy", topics: ["Store models and customer research", "Product selection and competitor analysis", "Pricing, margins, and sourcing fundamentals"] },
      { title: "Store setup & design", topics: ["Shopify navigation and store configuration", "Themes, branding, and mobile-friendly layouts", "Product pages, collections, and navigation"] },
      { title: "Operations & launch", topics: ["Payment and shipping configuration", "Store policies and order management", "Testing the customer journey before launch"] },
      { title: "Marketing & store improvement", topics: ["Traffic sources and advertising fundamentals", "Conversion basics and store analytics", "Presenting a store project to potential clients"] },
    ],
  },
]

// Admin-created course slugs include a unique suffix; skill slugs use short names.
export function getTrackOverview(slug: string): TrackOverview | undefined {
  const normalized = slug.toLowerCase()
  const key = /^(graphic-design|graphic-designing)(-|$)/.test(normalized)
    ? "graphic-design"
    : /^(digital-marketing|meta-ads)(-|$)/.test(normalized) ? "digital-marketing" : normalized
  return trackOverviews.find(track => key === track.slug || key.startsWith(`${track.slug}-`))
}

export function getTrackDetailsHref(slug: string) {
  return `/courses/${getTrackOverview(slug)?.slug ?? encodeURIComponent(slug)}`
}
