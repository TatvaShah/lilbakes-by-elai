import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "LilbakesbyElai",
  tagline: "Ube macapuno cakes, custom birthday cakes and homemade sweet treats in Brampton.",
  category: "Homemade cakes and treats",
  schemaType: "Bakery",
  area: "Brampton, ON",
  siteUrl: "https://lilbakes-by-elai-ca.vercel.app",

  theme: {
    preset: "bakery-pastel",
    colors: { accent: "#d85a7f" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Home baking in Brampton",
    headline: "Ube macapuno cakes and custom cakes",
    subhead: "LilbakesbyElai is a home baker turning a love of baking into sweet little treats, including Ube Macapuno cake, custom birthday cakes, chiffon cakes and chunky cookies. Message to order.",
    primaryCta: { label: "Order by Instagram DM", href: "https://ig.me/m/lilbakesbyelai" },
    images: [
      { src: "/images/post-4.jpg", alt: "A purple ube macapuno cake with ube crumbs and coconut on top by LilbakesbyElai", width: 1168, height: 1360 },
      { src: "/images/post-2.jpg", alt: "A dinosaur themed birthday cake with green leaves and dinosaur toppers by LilbakesbyElai", width: 1080, height: 1440 },
      { src: "/images/post-11.jpg", alt: "A spread of New York style chunky cookies by LilbakesbyElai", width: 1290, height: 1720 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Ube Macapuno cake",
    "Custom birthday cakes",
    "Chiffon cakes and chunky cookies",
    "Christmas pre orders opened November 24 with limited slots",
  ],

  about: {
    title: "Welcome to LilbakesbyElai",
    body: [
      "LilbakesbyElai is a home baker, in the bio's words just a girl turning her love for baking into sweet little treats. Recent posts include the Ube Macapuno cake, soft ube chiffon cake with sweet, chewy macapuno, a dino themed birthday cake, a heart cake and NYC style chunky cookies.",
      "Christmas pre orders opened November 24 with limited slots. Send a message to order or to reserve your Christmas cake.",
    ],
    image: { src: "/images/post-4.jpg", alt: "A purple ube macapuno cake with ube crumbs and coconut on top by LilbakesbyElai", width: 1168, height: 1360 },
  },

  menu: {
    label: "Menu",
    title: "Cakes and sweet treats",
    variant: "list",
    showPrices: false,
    priceNote: "Message for current pricing and availability. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Cakes",
        items: [
          { name: "Ube Macapuno cake", description: "Soft, fluffy ube chiffon cake with sweet, chewy macapuno. Christmas pre orders opened November 24 with limited slots." },
          { name: "Custom birthday cakes", description: "A dino cake and a heart cake have been shown." },
          { name: "Chiffon cakes" },
        ],
      },
      {
        title: "Treats",
        items: [
          { name: "NYC style chunky cookies", description: "Shown in recent posts." },
          { name: "Homemade sweet treats" },
        ],
      },
    ],
    footnote: "Message to order or to reserve your Christmas cake.",
  },

  gallery: {
    title: "Recent bakes",
    items: [
      { src: "/images/post-4.jpg", width: 1168, height: 1360, alt: "A purple ube macapuno cake with ube crumbs and coconut on top by LilbakesbyElai", caption: "An Ube Macapuno cake", href: "https://www.instagram.com/p/DfiC6UGh_JP/" },
      { src: "/images/post-2.jpg", width: 1080, height: 1440, alt: "A dinosaur themed birthday cake with green leaves and dinosaur toppers by LilbakesbyElai", caption: "A dino themed birthday cake", href: "https://www.instagram.com/p/DgaViinpUMu/" },
      { src: "/images/post-11.jpg", width: 1290, height: 1720, alt: "A spread of New York style chunky cookies by LilbakesbyElai", caption: "NYC style chunky cookies", href: "https://www.instagram.com/p/DeCw9W3mmpH/" },
      { src: "/images/post-6.jpg", width: 480, height: 853, alt: "A pink heart shaped cake with a pale green top and Happy Birthday writing by LilbakesbyElai", caption: "A pink heart cake", href: "https://www.instagram.com/reel/DfPk6J9Rbg5/" },
      { src: "/images/post-10.jpg", width: 480, height: 852, alt: "A purple ube cake with white piped borders by LilbakesbyElai", caption: "An Ube Macapuno cake", href: "https://www.instagram.com/reel/De5ekIrNjvF/" },
      { src: "/images/post-8.jpg", width: 480, height: 852, alt: "A box of chunky cookies topped with Oreos by LilbakesbyElai", caption: "Chunky Oreo cookies", href: "https://www.instagram.com/reel/DfAYZrmO_lJ/" },
      { src: "/images/post-3.jpg", width: 1216, height: 1296, alt: "The Christmas pre order flyer for the Ube Macapuno cake by LilbakesbyElai", caption: "Christmas pre orders", href: "https://www.instagram.com/p/DgJqNSjNXBl/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "lilbakesbyelai",
    embeds: ["https://www.instagram.com/p/DfiC6UGh_JP/", "https://www.instagram.com/p/DgaViinpUMu/", "https://www.instagram.com/p/DeCw9W3mmpH/"],
  },

  order: {
    label: "How to order",
    title: "Order a cake",
    intro: "Send a message to order or to reserve your Christmas cake. Christmas pre orders opened November 24 with limited slots.",
    headerCtaLabel: "DM to order",
    dmMessage: "Hi LilbakesbyElai! I would like to place an order.\nDate needed:\nCake or treats:\nSize and flavour:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/lilbakesbyelai" },
    ],
    note: "Brampton, ON. Limited Christmas pre order slots.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Send a message on Instagram." },
    { q: "Are Christmas pre orders open?", a: "Pre orders opened November 24 with limited slots. Message to ask about availability." },
    { q: "What do you make?", a: "Ube Macapuno cake, custom birthday cakes, chiffon cakes, chunky cookies and homemade sweet treats." },
  ],

  contact: {
    title: "Contact",
    area: "Brampton, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/lilbakesbyelai/" },
    ],
  },

  seo: {
    title: "LilbakesbyElai | Ube cakes and custom cakes in Brampton",
    description: "Home baker in Brampton making Ube Macapuno cake, custom birthday cakes, chiffon cakes and chunky cookies. Message to order.",
    keywords: ["LilbakesbyElai", "ube macapuno cake", "Brampton custom cakes", "ube cake Brampton"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
