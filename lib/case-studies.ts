// Case studies shown on /case-studies. Copy is condensed from the PromoShop
// case-study decks (PromoShopInfo_Case_Studies_050522 pp. 3, 4, 6, 10 and
// IntrotoPS-2023-Capabilities pp. 31, 37). Images live in public/case-studies.

export interface CaseStudyImage {
  src: string
  alt: string
  /** Product cut-outs on transparent/white backgrounds sit on a light
   *  plinth; full-bleed photography fills the frame. */
  cutout?: boolean
  /** Optional looping silent video shown in place of the image; `src` is
   *  then its poster frame (also used as the thumbnail). */
  video?: string
}

export interface CaseStudyStat {
  value: string
  label: string
}

export interface CaseStudy {
  slug: string
  client: string
  /** Short label for the jump-nav pills and the floating progress bar;
   *  falls back to `client`. */
  navLabel?: string
  title: string
  category: string
  /** Brand accent used for the section's glow and highlights. */
  accent: string
  images: CaseStudyImage[]
  /** Optional interactive 3D model (GLB) that can be spun in place.
   *  Generated with Higgsfield (Multi-Image to 3D) from the deck photos;
   *  textures re-encoded to 1024px JPEG to keep each file around 2 MB. */
  model?: { src: string; alt: string; /** Starting camera angle, e.g. "20deg 75deg". */ orbit?: string }
  /** Challenge / idea / result beats; a study can use `body` instead. */
  challenge?: string
  idea?: string
  result?: string
  /** Free-form paragraphs shown in place of the beats. */
  body?: string[]
  /** Bold closing line shown under `body`. */
  closer?: string
  /** Short highlight shown as a pill under the closer, e.g. a minimum order. */
  highlight?: string
  stats?: CaseStudyStat[]
  inside?: string[]
  /** Optional call-to-action button shown under the video. */
  cta?: { label: string; href: string }
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "holiday-kitting",
    client: "GrowCo",
    title: "Personal, Down to the Name.",
    navLabel: "Kitting",
    category: "Holiday Kitting",
    accent: "#c9a227",
    images: [
      {
        src: "/case-studies/holiday-kitting-poster.jpg",
        video: "/case-studies/holiday-kitting.mp4",
        alt: "Video of the GrowCo holiday kit: a tumbler personalized with an employee's name, branded gloves and a Christmas party gift bag with a name tag",
      },
    ],
    body: [
      "A great gift says \"we thought of you.\" A great gift with your name on it says it louder. For this holiday kitting project, every employee received a custom tumbler personalized with their first name and last initial, paired with branded gloves to keep them warm through the season.",
      "Each set was packed into a holiday-themed gift bag and finished with a personalized name tag on the front, so every kit arrived ready to hand out, no sorting, no guesswork.",
      "We handled it all, from personalizing every item to matching, packing and tagging each kit by name, so the team didn't have to lift a finger.",
    ],
    closer: "Personalized gifts, packed and ready. Let's build your next kit.",
    cta: { label: "View all of our kitting options", href: "/kitting" },
  },
  {
    slug: "custom-journals",
    client: "Custom Journals",
    navLabel: "Custom Journals",
    title: "More Than a Notebook.",
    category: "Custom Journals",
    accent: "#8c9aa8",
    images: [
      {
        src: "/case-studies/custom-journals-poster.jpg",
        video: "/case-studies/custom-journals.mp4",
        alt: "Video of a custom Wagoneer journal: a blind-embossed soft-touch cover, full-colour photo pages and a logo on every lined page",
      },
    ],
    body: [
      "A journal gets opened every day, carried into every meeting, and kept long after the event is over. That makes it one of the most personal places your brand can live.",
      "Our custom journals are built from the cover in. The soft-touch cover is blind embossed with your logo, a tone-on-tone detail that feels premium the moment it's in hand. Inside, the first pages become a showcase, with full-colour custom photography that tells your brand's story before a single word is written. And every lined page carries a subtle brand mark at the bottom, so your logo stays present on every page without getting in the way.",
      "Every page, every detail, made yours.",
    ],
    closer: "Custom journals, designed from cover to last page. Let's build yours.",
    cta: { label: "Start your custom journal now", href: "/custom-journals" },
  },
  {
    slug: "custom-hats",
    client: "Custom Hats",
    title: "Retail Look. Your Logo.",
    category: "Custom Headwear",
    accent: "#e2552b",
    images: [
      {
        src: "/case-studies/custom-hats-poster.jpg",
        video: "/case-studies/custom-hats.mp4",
        alt: "Video of a fully custom cap: a custom front patch, side-panel embroidery and branded inner seam tape",
      },
    ],
    body: [
      "The best branded hats don't look like promo. They look like something you'd pick up at a pro shop or a premium retail store, because that's exactly the standard we design them to.",
      "We take retail-inspired styles and customize every detail. A custom front patch replaces the stock logo. Embroidery on the side panel adds a second touch of your brand. A custom tag hangs from the snapback, and even the inside seam tape carries your own phrasing, a detail most people only discover once the hat is on their head.",
      "Every angle, inside and out, built around your brand.",
    ],
    closer: "Fully custom hats, retail quality. Let's design yours.",
    cta: { label: "Start your custom hat order", href: "/custom-hats" },
  },
  {
    slug: "versailles",
    client: "Ovation TV · Versailles",
    title: "Versailles Media Mailer",
    navLabel: "Mailers",
    category: "Launch kit",
    accent: "#8a1f24",
    images: [
      {
        src: "/case-studies/versailles-poster.jpg",
        video: "/case-studies/versailles.mp4",
        alt: "Video of the Versailles keepsake box opening to reveal the sealed envelope, saber USB, journal and wax stamp",
      },
    ],
    challenge: "Launch BBC's Versailles in the US with a pre-launch kit for media buyers.",
    idea: "A 3D mailer with the feel of the French royal court: a sublimated leather-and-wood keepsake box sealed with the King's crown.",
    inside: ["Saber USB with teaser trailer", "Leather journal", "Crown wax-seal stamp", "Wax sticks", "Wax-sealed flyers"],
    cta: { label: "View all our mailer options", href: "/mailers" },
  },
  {
    slug: "maserati",
    client: "Maserati",
    title: "Fully Custom Retail Apparel",
    navLabel: "Custom Apparel",
    category: "Custom Apparel",
    accent: "#1f3a6e",
    images: [
      {
        src: "/case-studies/maserati-apparel-poster.jpg",
        video: "/case-studies/maserati-apparel.mp4",
        alt: "Video of the custom Maserati apparel line: tees, hoodies and quarter-zips with the trident logo",
      },
    ],
    challenge: "Maserati's corporate dealer store needed apparel that matched the brand. It had to feel premium, not promotional.",
    idea: "We built a fully custom clothing line from the ground up, with custom fits, fabrics and colourways. Every piece was finished with custom woven neck labels, printed care tags, branded hang tags and packaging. It's every detail you'd expect from a retail label, built for Maserati.",
    stats: [{ value: "12", label: "custom apparel pieces" }],
    cta: { label: "Explore our custom apparel options", href: "/custom-apparel" },
  },
  {
    slug: "custom-sneakers",
    client: "Custom Sneakers",
    title: "Your Brand. Their Kicks.",
    navLabel: "Custom Shoes",
    category: "Custom Footwear",
    accent: "#1f4fbf",
    images: [
      {
        src: "/case-studies/custom-sneakers-poster.jpg",
        video: "/case-studies/custom-sneakers.mp4",
        alt: "Video of custom branded sneakers: printed Vans slip-ons and a custom Nike Air Force 1",
      },
    ],
    body: [
      "Nobody throws away a great pair of sneakers. They wear them, show them off, and get asked where they got them. That's exactly why custom footwear is one of the most powerful branded items out there.",
      "We take retail favorites from Nike, Adidas, New Balance, Converse, Vans, Jordan and more, and make them completely yours. Custom colors, logos, artwork and details, built on shoes people already love.",
    ],
    closer: "Any brand. Any design. Let's build your pair.",
    highlight: "Minimums as low as 1!",
    cta: { label: "Start your custom shoe project", href: "/custom-shoes" },
  },
  {
    slug: "natgeo-sharkfest",
    client: "National Geographic",
    title: "Sharkfest ‘Finny’ Pack",
    navLabel: "Mailers",
    category: "Press mailer",
    accent: "#e8b400",
    images: [
      {
        src: "/case-studies/natgeo-sharkfest-poster.jpg",
        video: "/case-studies/natgeo-sharkfest.mp4",
        alt: "Video of the Sharkfest press box opening to reveal the shark finny pack, Shark book and fish snacks",
      },
    ],
    challenge: "Make the annual SHARKFEST press mailer feel new again.",
    idea: "Fanny packs are back, so we made a shark-shaped ‘finny’ pack, loaded with press materials, a bamboo USB and fish-themed snacks.",
    stats: [{ value: "350", label: "writers, bloggers & critics" }],
    cta: { label: "View all our mailer options", href: "/mailers" },
  },
  {
    slug: "mopar",
    client: "Mopar",
    title: "Toolbox Fridge & BBQ Tools",
    category: "Dealer promotion",
    accent: "#1d5fd6",
    images: [
      {
        src: "/case-studies/mopar-poster.jpg",
        video: "/case-studies/mopar.mp4",
        alt: "Video of the custom Mopar toolbox fridge, stocked with drinks, with the Mopar BBQ tool set",
      },
    ],
    challenge: "Bring more customers into Mopar Canada dealerships for summer servicing.",
    idea: "“The experts for your vehicle. The tools for your summer.” Custom BBQ sets, plus a raffle for a limited-edition toolbox fridge.",
    result: "Mopar's biggest promotion of the year.",
    cta: { label: "Start your custom creative project", href: "/custom-project" },
    stats: [
      { value: "1.5×", label: "the expected order" },
      { value: "150", label: "fridges raffled" },
      { value: "300+", label: "sold individually" },
    ],
  },
]
