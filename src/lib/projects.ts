import githuoLawImage from "../assets/work/githuo-law.webp";
import mosiNaturalsImage from "../assets/work/mosi-naturals.webp";
import mtaaniWifiImage from "../assets/work/mtaani-wifi.webp";
import primeWatchesImage from "../assets/work/prime-watches.webp";
import robertsCollectionsImage from "../assets/work/roberts-collections.webp";
import thediAdvisorsImage from "../assets/work/thedi-advisors.webp";

export type Project = {
  slug: string;
  name: string;
  category: string;
  /** Case-study page heading. */
  headline: string;
  /** Card text and meta description. */
  summary: string;
  /** Intro under the case-study heading. */
  lead: string;
  tags: string[];
  /** Screenshot of the live site, 1200x750. */
  image: string;
  url: string;
  /** Shown in the browser frame and after "Visit". Use a name if the address is not presentable. */
  domain: string;
  location: string;
  languages: string;
  brief: string;
  built: string[];
  live: string;
  /** Shown large in the home-page preview. */
  featured?: boolean;
};

/** The home page shows the featured project and the first three others. */
export const projects: Project[] = [
  {
    slug: "prime-watches",
    name: "Prime Watches",
    category: "Retail: watches",
    headline: "A watch shop that takes its orders on WhatsApp",
    summary:
      "An online store for a Nairobi CBD watch shop, with WhatsApp ordering and payment on delivery.",
    lead: "Shoppers browse the full range with real prices, send their pick to the shop on WhatsApp, and pay once the watch is in their hands.",
    tags: ["Online store", "WhatsApp ordering", "Pay on delivery"],
    image: primeWatchesImage,
    url: "https://primewatches.co.ke/",
    domain: "primewatches.co.ke",
    location: "Nairobi, Kenya",
    languages: "English",
    brief:
      "Prime Watches sells affordable watches from a shop in Nairobi’s CBD. Its site has to show real stock at real prices, then hand the customer over to the shop on WhatsApp, where the order is agreed and paid for on delivery.",
    built: [
      "A catalogue customers can browse by brand, by type of watch, or by price, including a section for watches under KES 4,000.",
      "WhatsApp ordering from the product listing, so the shop knows exactly which watch the customer is asking about.",
      "A three-step guide to ordering and paying by M-Pesa or cash on delivery.",
      "Pages for watch repairs, delivery, returns and directions to the shop, plus a blog of watch guides.",
    ],
    live: "The store is live at primewatches.co.ke. Customers can choose a watch online, order it on WhatsApp and pay when it arrives, or collect it from the shop.",
  },
  {
    slug: "thedi-advisors",
    name: "Thedi Advisors",
    category: "Finance: planning and coaching",
    headline: "A financial advisor’s website that sells her services online",
    summary:
      "A website for a Nairobi financial advisor, selling planning packages, masterclasses and a budget tracker through M-Pesa.",
    lead: "Clients can book a planning package, watch a recorded masterclass or download a budget tracker, and pay for it with M-Pesa on the site.",
    tags: ["M-Pesa payments", "Online classes", "Digital downloads"],
    image: thediAdvisorsImage,
    url: "https://www.thediadvisors.co.ke/",
    domain: "thediadvisors.co.ke",
    location: "Nairobi, Kenya",
    languages: "English",
    brief:
      "Thedi Advisors offers financial planning to individuals, couples, businesses, companies and chamas. The site needed to set out what each group can buy, take payment online, and give people who aren’t ready to buy an easy first step.",
    built: [
      "Planning packages for individuals, businesses, companies and chamas, with prices, M-Pesa checkout and the option to gift a voucher.",
      "A masterclass library where visitors watch a free preview, then pay to unlock the full recording.",
      "A budget tracker in Excel that customers can preview, pay for with M-Pesa and download straight away.",
      "A booking link for a free discovery call, plus client reviews and a guide to savings, investment and insurance options.",
    ],
    live: "The site is live at thediadvisors.co.ke, where clients can book a free call, choose a package or buy a masterclass.",
  },
  {
    slug: "mtaani-wifi",
    name: "Mtaani Wi-Fi",
    category: "Software: Wi-Fi billing",
    headline: "Billing software that sells Wi‑Fi by the hour",
    summary:
      "A billing portal that sells Wi-Fi by the hour, day, week or month, paid for with M-Pesa.",
    lead: "Customers pick a plan, pay with M-Pesa and get online. If they lose the connection, their payment code gets them back on.",
    tags: ["Billing system", "M-Pesa payments", "Self-service reconnect"],
    image: mtaaniWifiImage,
    url: "https://wifi-portal-production-f060.up.railway.app/plans",
    domain: "Mtaani Wi-Fi portal",
    location: "Kenya",
    languages: "English",
    brief:
      "Mtaani Wi-Fi sells internet access in small amounts, from KES 10 for an hour. Sales that size only work if customers can choose, pay and reconnect by themselves, from the phone they want to get online with.",
    built: [
      "A plans page with seven unlimited packages, from one hour to 30 days, each with its price up front.",
      "M-Pesa payment in a single step: choose a plan, enter a phone number and pay.",
      "A reconnect option that uses the M-Pesa code to restore a package that has been paid for and hasn’t expired.",
      "A support number at the top of the page for anyone who has paid but can’t get online.",
    ],
    live: "The portal is live and selling plans from KES 10 for an hour to KES 600 for 30 days.",
  },
  {
    slug: "roberts-collections",
    name: "Roberts Collections",
    category: "Retail: watches and repairs",
    headline: "A watch store and its repair service, on one site",
    summary:
      "An online watch store in Nairobi with delivery across Kenya and a watch repair service.",
    lead: "Shoppers can search more than 200 watches, buy spare parts, or send a repair to the watchmakers for a quote.",
    tags: ["Online store", "Repair quotes", "Blog"],
    image: robertsCollectionsImage,
    url: "https://robertscollections.co.ke/",
    domain: "robertscollections.co.ke",
    location: "Nairobi, Kenya",
    languages: "English",
    brief:
      "Roberts Collections sells watches and also repairs them. The site needed to help shoppers narrow down a large catalogue, and give people with a watch to fix their own clear route to a quote.",
    built: [
      "A catalogue of more than 200 watches, with filters for gender, price and brand.",
      "A page for each watch brand, along with a cart, checkout and customer order history.",
      "A repairs section that sells straps, batteries and glass, and takes requests for repair quotes over WhatsApp.",
      "A blog of buying guides, care tips and brand comparisons.",
    ],
    live: "The store is live at robertscollections.co.ke, selling watches with delivery across Kenya and taking repair enquiries from the same site.",
  },
  {
    slug: "mosi-naturals",
    name: "Mosi Naturals",
    category: "Beauty: skin and hair care",
    headline: "An online store for a Kenyan natural beauty brand",
    summary: "An online store for a Kenyan natural skin and hair care brand.",
    lead: "The whole range of oils and serums in one shop, with the brand’s story, ingredients and offers alongside it.",
    tags: ["Online store", "Product categories", "Offers"],
    image: mosiNaturalsImage,
    url: "https://mosinaturals.com/",
    domain: "mosinaturals.com",
    location: "Kenya",
    languages: "English",
    brief:
      "Mosi Naturals makes botanical oils and serums for skin, hair, beards and nails. The brand needed one place to sell the range, explain what each product is for, and tell the story behind it.",
    built: [
      "A storefront with product search and categories for skincare, haircare, body care, beard care and more.",
      "Product listings that lead with benefits and price, with a cart, wishlist and customer accounts.",
      "An offers section where the brand can feature its current promotions.",
      "Brand pages covering its story, ingredients and sustainability, plus FAQs, a blog and an affiliate application.",
    ],
    live: "The store is live at mosinaturals.com, with the full range on sale and WhatsApp on hand for customer questions.",
  },
  {
    slug: "githuo-law",
    featured: true,
    name: "Githuo & Company Advocates",
    category: "Legal: property and immigration",
    headline: "A Malindi law firm’s website in English and Italian",
    summary:
      "A website for a property and immigration law firm in Malindi, in English and Italian.",
    lead: "Nine legal services explained in plain language, for clients on the Kenyan coast and those buying from overseas.",
    tags: ["Bilingual website", "Consultation enquiries", "Legal articles"],
    image: githuoLawImage,
    url: "https://githuolaw.co.ke/",
    domain: "githuolaw.co.ke",
    location: "Malindi, Kenya",
    languages: "English and Italian",
    brief:
      "Githuo & Company Advocates helps Kenyan and international clients buy, sell and inherit property on the Kenyan coast. Many of those clients live abroad, so the site has to explain Kenyan property law in plain language, in English and in Italian.",
    built: [
      "The site in two languages, with an English and Italian switch in the header.",
      "A page for each of the firm’s nine services, from land searches and title transfers to residence permits.",
      "An insights section for articles on Kenyan property law, with a newsletter sign-up.",
      "Consultation enquiries by form, phone or WhatsApp, supported by a buying guide, fees page and FAQ.",
    ],
    live: "The site is live at githuolaw.co.ke. Clients in Kenya and overseas can read up on their matter and ask for a consultation in either language.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** The next three projects after this one, wrapping round to the start. */
export function getOtherProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return [...projects.slice(index + 1), ...projects.slice(0, index)].slice(0, 3);
}
