export type BlogCategory = "Care Guides" | "Heritage" | "Sustainability" | "Timber Guides" | "Studio Notes";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  image: string;
  date: string;
  readTime: string;
  author: string;
  featured?: boolean;
  /** Body as headed sections of plain paragraphs. */
  body: { heading?: string; paragraphs: string[] }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "care-for-teak-wood-sculptures",
    title: "How to Care for Teak Wood Sculptures",
    excerpt:
      "Dusting, waxing and humidity: a simple seasonal ritual that keeps hand-carved teak glowing for generations.",
    category: "Care Guides",
    image: "/category/Wooden_Ganesha_Shelf_Display.png",
    date: "October 2026",
    readTime: "5 Min Read",
    author: "TimberCraft Master Guild",
    featured: true,
    body: [
      {
        paragraphs: [
          "Authentic seasoned hardwood artifacts carry a living warmth that endures across generations. Every grain line and chisel relief responds to its surroundings, ageing into a deep golden patina when cared for properly.",
          "In our studios, timber is seasoned naturally for over twenty-four months to reach dimensional equilibrium before a chisel touches it. At home, your job is simply to keep that balance.",
        ],
      },
      {
        heading: "Weekly: dust gently",
        paragraphs: [
          "Use a soft, dry natural-bristle brush to lift dust out of carved recesses. Avoid microfibre cloths on fine detail — they snag on delicate edges such as fingers, crowns and flutes.",
        ],
      },
      {
        heading: "Every three months: feed the wood",
        paragraphs: [
          "Apply a pea-sized amount of pure beeswax or our botanical finishing balm with a lint-free cloth, following the grain. Let it rest for twenty minutes, then buff to a soft sheen.",
        ],
      },
      {
        heading: "Always: mind the climate",
        paragraphs: [
          "Keep pieces away from direct sunlight, air-conditioning vents and radiators. A stable 40–60% relative humidity prevents hairline checks. Never use water, chemical sprays or silicone polishes.",
        ],
      },
    ],
  },
  {
    slug: "traditional-indian-woodcarving-heritage",
    title: "The Living Heritage of Indian Woodcarving",
    excerpt:
      "From temple chariots to household shrines — how centuries-old carving schools still shape every piece we make.",
    category: "Heritage",
    image: "/category/Wooden_Krishna_Lifestyle_Shot.png",
    date: "September 2026",
    readTime: "7 Min Read",
    author: "Raghavan Achari",
    body: [
      {
        paragraphs: [
          "India's carving traditions are regional, familial and astonishingly precise. Iconographic proportions — the tala system — were passed from master to apprentice for centuries before they were ever written down.",
          "Our master carvers come from three such lineages. Each brings a distinct vocabulary of ornament, posture and expression to the workshop bench.",
        ],
      },
      {
        heading: "Proportion as devotion",
        paragraphs: [
          "A deity's face, hands and ornaments follow strict ratios. Getting them right is not decoration; it is what makes a murti fit for worship.",
        ],
      },
      {
        heading: "Keeping the craft alive",
        paragraphs: [
          "Every TimberCraft commission funds apprentice stipends, ensuring the next generation inherits both the tools and the knowledge.",
        ],
      },
    ],
  },
  {
    slug: "art-of-sustainable-timber-harvesting",
    title: "The Art of Sustainable Timber Harvesting",
    excerpt:
      "Why we only work with certified plantations and reclaimed stock — and what that means for the piece in your home.",
    category: "Sustainability",
    image: "/category/Wooden_Elephant_Lifestyle.png",
    date: "August 2026",
    readTime: "6 Min Read",
    author: "TimberCraft Studio",
    body: [
      {
        paragraphs: [
          "Great carving begins long before the studio — in forests managed for the next hundred years, not the next quarter.",
          "Our teak and rosewood come from FSC®-certified plantations and verified reclaimed sources. For every log we use, we fund the planting of ten saplings with our forestry partners.",
        ],
      },
      {
        heading: "Zero-waste workshop",
        paragraphs: [
          "Offcuts become keychains, coasters and kindling; sawdust is composted or pressed into incense bases. Nothing good is wasted.",
        ],
      },
    ],
  },
  {
    slug: "hardwood-species-guide",
    title: "A Collector's Guide to Hardwood Species",
    excerpt:
      "Teak, rosewood, sandalwood, walnut — how grain, hardness and fragrance shape a carving's character.",
    category: "Timber Guides",
    image: "/category/Wooden_Lakshmi_Lifestyle.png",
    date: "July 2026",
    readTime: "8 Min Read",
    author: "TimberCraft Master Guild",
    body: [
      {
        paragraphs: [
          "Choosing a timber is choosing a personality. Each species carves, ages and smells differently, and the right one depends on where the piece will live.",
        ],
      },
      {
        heading: "Burma Teak",
        paragraphs: [
          "Naturally oily and weather resistant, teak ages to a honeyed gold. Ideal for idols, outdoor-adjacent pieces and anything that will be handled daily.",
        ],
      },
      {
        heading: "Rosewood (Sheesham)",
        paragraphs: [
          "Dense with dramatic dark streaks, rosewood holds crisp detail and takes a deep polish — our choice for animals and wall reliefs.",
        ],
      },
      {
        heading: "Sandalwood",
        paragraphs: [
          "Fine-grained and fragrant for decades, sandalwood is reserved for small sacred pieces where intimacy and scent matter most.",
        ],
      },
      {
        heading: "American Black Walnut",
        paragraphs: [
          "Chocolate-toned and food-safe once oiled, walnut is our favourite for boards, trays and contemporary home objects.",
        ],
      },
    ],
  },
  {
    slug: "inside-the-carving-studio",
    title: "A Day Inside the Carving Studio",
    excerpt:
      "Sharpening at dawn, roughing-out by noon, detail work under raking light — a walk through our workshop rhythm.",
    category: "Studio Notes",
    image: "/category/Wooden_Chopping_Board_Overhead.png",
    date: "June 2026",
    readTime: "4 Min Read",
    author: "TimberCraft Studio",
    body: [
      {
        paragraphs: [
          "The studio wakes at six. Before any carving, every artisan spends half an hour honing chisels on water stones — a sharp edge is the difference between cutting fibres and crushing them.",
          "Roughing-out happens in the cool morning; detail work waits for the steady afternoon light that falls across the benches at a low angle, revealing every facet.",
        ],
      },
    ],
  },
  {
    slug: "choosing-the-right-idol-for-your-home",
    title: "Choosing the Right Idol for Your Home Shrine",
    excerpt:
      "Size, posture, timber and placement — practical guidance for selecting a murti that feels right in your space.",
    category: "Care Guides",
    image: "/category/Wooden_Ganesha_Shelf_Display.png",
    date: "May 2026",
    readTime: "5 Min Read",
    author: "Raghavan Achari",
    body: [
      {
        paragraphs: [
          "A home shrine is personal. Start with the space: measure the niche or shelf and allow at least five centimetres of breathing room on every side.",
          "Seated postures suit compact shrines; standing forms work beautifully on consoles and in entryways. If you are unsure, our carvers are happy to advise over a video call.",
        ],
      },
    ],
  },
];

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Care Guides",
  "Heritage",
  "Sustainability",
  "Timber Guides",
  "Studio Notes",
];

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
